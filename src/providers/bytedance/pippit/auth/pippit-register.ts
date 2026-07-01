/**
 * Pippit 注册流程
 *
 * 实现 RegisterCapability 接口，通过临时邮箱完成注册：
 * Step 1: 获取初始 cookies（www.pippit.ai，需代理）
 * Step 2: 区域检测（login-row.www.capcut.com，直连，非致命）
 * Step 3: 发送验证码（www.pippit.ai，需代理）
 * Step 4: 验证验证码（www.pippit.ai，需代理）
 * Step 5: 注册+自动登录（www.pippit.ai，需代理）
 * Step 6: 使用登录 session 创建 AK（www.pippit.ai，需代理）
 *
 * 注意：验证码依赖外部传入 RegisterOptions.waitForCode，
 * 或通过 PippitRegisterOptions.verificationCode 提供预获取的验证码。
 * AK 创建使用登录产生的 session cookies 认证，而非 Bearer Token。
 * 所有需要代理的步骤通过独立的 proxiedHttpClient 处理。
 */

import { HttpClient } from '../../../../utils/http-client.js'
import { createLogger, type Logger } from '../../../../core/logger.js'
import { RegisterError } from '../../../../core/errors.js'
import type { RegisterCapability, RegisterOptions, RegisterResult } from '../../../../auth/register.js'
import type { PippitRegisterOptions } from '../types.js'
import { xorEncode } from '../../utils/xor.js'
import { DEFAULT_USER_AGENT } from '../../constants.js'
import {
  PIPPIT_LOGIN_BASE,
  PIPPIT_BASE_URL,
  PIPPIT_AID,
  PIPPIT_LOGIN_PATHS,
  PIPPIT_DEFAULT_HEADERS,
  API_PATHS,
} from '../constants.js'

export class PippitRegister implements RegisterCapability {
  /** 直连 HttpClient（仅用于区域检测） */
  private directClient: HttpClient
  /** 带代理的 HttpClient（用于注册流程主链路） */
  private proxiedClient: HttpClient
  private proxy: string
  private logger: Logger

  constructor(proxy: string, options?: { logHandler?: (level: string, message: string, meta?: Record<string, unknown>) => void; logLevel?: string }) {
    this.proxy = proxy
    this.logger = createLogger({
      logHandler: options?.logHandler,
      logLevel: options?.logLevel as 'debug' | 'info' | 'warn' | 'error' | 'silent' | undefined,
      environment: 'development',
    })

    // 直连客户端：仅用于区域检测（login-row.www.capcut.com 无需代理）
    this.directClient = new HttpClient({
      defaultHeaders: {
        'User-Agent': DEFAULT_USER_AGENT,
        'Accept': 'application/json, text/plain, */*',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.5',
        'Origin': 'https://www.pippit.ai',
        'Referer': 'https://www.pippit.ai/',
      },
      timeout: 30000,
    })

    // 带代理客户端：用于所有需要代理的步骤（www.pippit.ai）
    this.proxiedClient = new HttpClient({
      proxy: this.proxy,
      defaultHeaders: {
        'User-Agent': DEFAULT_USER_AGENT,
        'Accept': 'application/json, text/plain, */*',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.5',
        'Origin': 'https://www.pippit.ai',
        'Referer': 'https://www.pippit.ai/',
      },
      timeout: 30000,
    })
  }

  async register(options: RegisterOptions & PippitRegisterOptions): Promise<RegisterResult> {
    const { email, password } = options

    // 构造验证码获取方式
    const waitForCode = options.verificationCode
      ? async () => options.verificationCode!
      : options.waitForCode

    // Step 1: 获取初始 cookies（通过代理访问 www.pippit.ai）
    this.logger.log('info', 'Step 1: 获取初始 cookies')
    try {
      const resp = await this.proxiedClient.request('https://www.pippit.ai/', { method: 'GET' })
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
    } catch (error) {
      throw new RegisterError({
        message: `访问 pippit.ai 失败: ${(error as Error).message}`,
        stage: 'init',
        provider: 'pippit',
        cause: error as Error,
      })
    }

    // 提取 verifyFp（s_v_web_id）用于后续步骤的查询参数
    const allCookies = this.proxiedClient.getCookieSnapshot()
    const verifyFp = allCookies.get('s_v_web_id') ?? ''

    // Step 2: 区域检测（直连 login-row.www.capcut.com，非致命）
    this.logger.log('info', 'Step 2: 区域检测')
    const regionParams = new URLSearchParams({
      aid: PIPPIT_AID,
      account_sdk_source: 'web',
      sdk_version: '2.1.10-tiktok',
      language: 'zh-Hant-TW',
      timezone_name: 'Asia/Shanghai',
      browser_language: 'zh-CN',
      browser_name: 'Mozilla',
      browser_platform: 'Win32',
      browser_version: DEFAULT_USER_AGENT.replace('Mozilla/', ''),
      cookie_enabled: 'true',
      screen_height: '1080',
      screen_width: '1920',
      mix_mode: '1',
    })
    try {
      const resp = await this.directClient.request(
        `${PIPPIT_LOGIN_BASE}${PIPPIT_LOGIN_PATHS.REGION}?${regionParams}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: 'type=2',
        },
      )
      const data = await resp.json() as { message?: string; data?: { country_code?: string } }
      if (data.message === 'success') {
        this.logger.log('info', `区域: ${data.data?.country_code ?? 'unknown'}`)
      }
    } catch (error) {
      this.logger.log('warn', `区域检测失败（非致命）: ${(error as Error).message}`)
    }

    // 从直连客户端提取区域检测设置的 passport_csrf_token
    const directCookies = this.directClient.getCookieSnapshot()
    const csrfToken = directCookies.get('passport_csrf_token') ?? directCookies.get('passport_csrf_token_default') ?? ''
    if (csrfToken) {
      this.logger.log('info', `CSRF Token: ✅`)
    }

    // 构建公共查询参数（简化版，与示例一致）
    const commonParams = new URLSearchParams({
      aid: PIPPIT_AID,
      account_sdk_source: 'web',
      sdk_version: '2.1.10-tiktok',
      language: 'zh-Hant-TW',
    })
    // 补充 verifyFp
    if (verifyFp) {
      commonParams.set('verifyFp', verifyFp)
    }

    // CSRF 请求头
    const csrfHeader: Record<string, string> = csrfToken
      ? { 'x-tt-passport-csrf-token': csrfToken }
      : {}

    // XOR 编码 email 和 password
    const emailEnc = xorEncode(email)
    const pwdEnc = password ? xorEncode(password) : ''

    // Step 3: 发送验证码（通过代理访问 www.pippit.ai）
    this.logger.log('info', 'Step 3: 发送验证码')
    let emailTicket = ''
    try {
      const sendCodeBody = `mix_mode=1&email=${emailEnc}&password=${pwdEnc}&type=34&fixed_mix_mode=1`

      const resp = await this.proxiedClient.request(
        `${PIPPIT_BASE_URL}${PIPPIT_LOGIN_PATHS.SEND_CODE}?${commonParams}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Referer': `${PIPPIT_BASE_URL}/zh-tw/login?iframe=1`,
            ...csrfHeader,
          },
          body: sendCodeBody,
        },
      )
      const data = await resp.json() as { message?: string; data?: { email_ticket?: string } }
      if (data.message !== 'success') {
        throw new RegisterError({
          message: `发送验证码失败: ${data.message ?? 'unknown'}`,
          stage: 'send_code',
          provider: 'pippit',
        })
      }
      emailTicket = data.data?.email_ticket ?? ''
      this.logger.log('info', '验证码已发送', { emailTicket: emailTicket ? '✅' : '❌' })
    } catch (error) {
      if (error instanceof RegisterError) throw error
      throw new RegisterError({
        message: `发送验证码请求失败: ${(error as Error).message}`,
        stage: 'send_code',
        provider: 'pippit',
        cause: error as Error,
      })
    }

    // Step 4: 等待并验证验证码（通过代理访问 www.pippit.ai）
    this.logger.log('info', 'Step 4: 验证验证码')
    let verificationCode: string
    try {
      verificationCode = await waitForCode()
    } catch (error) {
      throw new RegisterError({
        message: `获取验证码失败: ${(error as Error).message}`,
        stage: 'wait_code',
        provider: 'pippit',
        cause: error as Error,
      })
    }

    try {
      const codeEnc = xorEncode(verificationCode)
      const codeVerifyBody = `mix_mode=1&email=${emailEnc}&code=${codeEnc}&type=34&fixed_mix_mode=1`

      const resp = await this.proxiedClient.request(
        `${PIPPIT_BASE_URL}${PIPPIT_LOGIN_PATHS.CODE_VERIFY}?${commonParams}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Referer': `${PIPPIT_BASE_URL}/zh-tw/login?iframe=1`,
            ...csrfHeader,
          },
          body: codeVerifyBody,
        },
      )
      const data = await resp.json() as { message?: string; data?: { email_ticket?: string } }
      if (data.message !== 'success') {
        throw new RegisterError({
          message: `验证码验证失败: ${data.message ?? '验证码错误'}`,
          stage: 'code_verify',
          provider: 'pippit',
        })
      }
      // email_ticket 优先从 code_verify 响应获取，其次 fallback 到 send_code 响应
      emailTicket = data.data?.email_ticket ?? emailTicket
      this.logger.log('info', '验证码验证成功', { emailTicket: emailTicket ? '✅' : '❌' })
    } catch (error) {
      if (error instanceof RegisterError) throw error
      throw new RegisterError({
        message: `验证验证码请求失败: ${(error as Error).message}`,
        stage: 'code_verify',
        provider: 'pippit',
        cause: error as Error,
      })
    }

    // Step 5: 注册+自动登录（通过代理访问 www.pippit.ai）
    // 注意：请求体格式参照示例脚本，含 email_ticket / birthday / force_user_region / biz_param
    this.logger.log('info', 'Step 5: 注册+自动登录')
    try {
      const registerBody = new URLSearchParams({
        mix_mode: '1',
        email: emailEnc,
        code: xorEncode(verificationCode),
        password: pwdEnc,
        type: '34',
        email_ticket: emailTicket,
        birthday: '2005-02-01',
        force_user_region: 'HK',
        biz_param: '{}',
        fixed_mix_mode: '1',
      }).toString()

      const resp = await this.proxiedClient.request(
        `${PIPPIT_BASE_URL}${PIPPIT_LOGIN_PATHS.REGISTER_VERIFY_LOGIN}?${commonParams}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Referer': `${PIPPIT_BASE_URL}/zh-tw/login?iframe=1`,
            ...csrfHeader,
          },
          body: registerBody,
        },
      )
      const data = await resp.json() as {
        message?: string
        data?: { screen_name?: string; email?: string; [key: string]: unknown }
      }

      if (data.message !== 'success') {
        throw new RegisterError({
          message: `注册+登录失败: ${data.message ?? 'unknown'}`,
          stage: 'register_login',
          provider: 'pippit',
        })
      }

      this.logger.log('info', `注册+登录成功: ${data.data?.screen_name ?? data.data?.email ?? 'unknown'}`)

      // 提取 sessionid
      const cookies = this.proxiedClient.getCookieSnapshot()
      const sessionId = cookies.get('sessionid')

      if (!sessionId) {
        throw new RegisterError({
          message: '注册成功但未获取到 sessionid',
          stage: 'extract_session',
          provider: 'pippit',
        })
      }

      // Step 6: 使用登录 session cookies 创建 AK
      this.logger.log('info', 'Step 6: 创建 AK')
      let akToken = ''
      try {
        const cookieStr = Array.from(cookies.entries())
          .map(([k, v]) => `${k}=${v}`)
          .join('; ')
        const apiHttpClient = new HttpClient({
          proxy: this.proxy,
          defaultHeaders: {
            'User-Agent': DEFAULT_USER_AGENT,
            'Content-Type': 'application/json',
            'Origin': PIPPIT_BASE_URL,
            'Referer': `${PIPPIT_BASE_URL}/home?`,
            'Cookie': cookieStr,
            ...PIPPIT_DEFAULT_HEADERS,
          },
          timeout: 30000,
        })
        // 参照示例脚本：expired_at 为 Unix 时间戳，响应字段为 data.ak
        const expiredAt = Math.floor(Date.now() / 1000) + 365 * 86400
        const akResp = await apiHttpClient.bareRequest(
          `${PIPPIT_BASE_URL}${API_PATHS.GENERATE_AK}`,
          { method: 'POST', body: JSON.stringify({ token_name: 'apikey', expired_at: expiredAt }) },
        )
        const akData = await akResp.json() as { ret?: string; data?: { ak?: string; token_id?: string }; errmsg?: string }
        if (akData.ret === '0' && akData.data?.ak) {
          akToken = akData.data.ak
          this.logger.log('info', `AK 创建成功: ${akData.data.token_id ?? ''}`)
        } else {
          this.logger.log('warn', `AK 创建失败: ret=${akData.ret}, errmsg=${akData.errmsg ?? 'unknown'}`)
        }
      } catch (error) {
        this.logger.log('warn', `AK 创建失败（非致命）: ${(error as Error).message}`)
      }

      return {
        email,
        password: password ?? '',
        accessToken: sessionId,
        refreshToken: '',
        idToken: akToken,
        sourceType: 'pippit',
        createdAt: new Date().toISOString(),
      }
    } catch (error) {
      if (error instanceof RegisterError) throw error
      throw new RegisterError({
        message: `注册+登录请求失败: ${(error as Error).message}`,
        stage: 'register_login',
        provider: 'pippit',
        cause: error as Error,
      })
    }
  }
}

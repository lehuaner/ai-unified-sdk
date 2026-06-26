import { HttpClient } from '../../../utils/http-client.js'
import { createLogger, type Logger } from '../../../core/logger.js'
import { RegisterError, AuthenticationError } from '../../../core/errors.js'
import type { RegisterCapability, RegisterOptions, RegisterResult } from '../../../auth/register.js'
import type { ByteDanceConfig } from '../types.js'
import { LOGIN_BASE, DREAMINA_AID, DEFAULT_USER_AGENT } from '../constants.js'
import { xorEncode } from '../utils/xor.js'

/**
 * ByteDance 邮箱登录实现（Dreamina 平台）
 *
 * 实现 RegisterCapability 接口，通过邮箱 + 密码完成 Dreamina 登录，
 * 成功后提取 sessionid 作为 accessToken 返回。
 *
 * 注意：ByteDance 邮箱登录需要 password 字段，已在 RegisterOptions 中声明为可选。
 */
export class ByteDanceRegister implements RegisterCapability {
  private config: ByteDanceConfig
  private logger: Logger

  constructor(config: ByteDanceConfig) {
    this.config = config
    this.logger = createLogger({
      logHandler: config.logHandler,
      logLevel: config.logLevel,
      environment: config.environment,
    })
  }

  async register(options: RegisterOptions): Promise<RegisterResult> {
    const { email, password } = options

    if (!password) {
      throw new RegisterError({
        message: 'ByteDance 邮箱登录需要 password 字段',
        stage: 'validation',
        provider: 'bytedance',
      })
    }

    const httpClient = new HttpClient({
      proxy: options.proxy ?? this.config.proxy,
      defaultHeaders: {
        'User-Agent': DEFAULT_USER_AGENT,
        'Accept': 'application/json, text/plain, */*',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.5',
        'Origin': 'https://dreamina.capcut.com',
        'Referer': 'https://dreamina.capcut.com/',
      },
      timeout: this.config.timeout ?? 30000,
    })

    // Step 1: GET dreamina.capcut.com to get initial cookies (ttwid etc.)
    // 使用 request() 而非 bareRequest()，因为需要 Cookie 管理
    this.logger.log('info', 'Step 1: 访问 dreamina.capcut.com 获取初始 cookies')
    try {
      const resp = await httpClient.request('https://dreamina.capcut.com/ai-tool/home?need_login=true', { method: 'GET' })
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
    } catch (error) {
      throw new RegisterError({
        message: `访问首页失败: ${(error as Error).message}`,
        stage: 'init',
        provider: 'bytedance',
        cause: error as Error,
      })
    }

    // Step 2: Region detection
    this.logger.log('info', 'Step 2: 区域检测')
    const regionParams = new URLSearchParams({
      aid: DREAMINA_AID,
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
      const resp = await httpClient.request(`${LOGIN_BASE}/passport/web/region/?${regionParams}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'type=2',
      })
      const data = await resp.json() as { message?: string; data?: { country_code?: string } }
      if (data.message === 'success') {
        this.logger.log('info', `区域: ${data.data?.country_code ?? 'unknown'}`)
      }
    } catch (error) {
      this.logger.log('warn', `区域检测失败（非致命）: ${(error as Error).message}`)
    }

    // Step 3: Email login with XOR 5 encoded credentials
    this.logger.log('info', `Step 3: 邮箱登录 ${email}`)
    const emailEncoded = xorEncode(email)
    const pwdEncoded = xorEncode(password)

    const loginParams = new URLSearchParams({
      aid: DREAMINA_AID,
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
    })
    const loginBody = `mix_mode=1&email=${emailEncoded}&password=${pwdEncoded}&fixed_mix_mode=1`

    try {
      const resp = await httpClient.request(`${LOGIN_BASE}/passport/web/email/login/?${loginParams}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: loginBody,
      })
      const data = await resp.json() as {
        message?: string
        data?: { screen_name?: string; email?: string; [key: string]: unknown }
      }

      if (data.message !== 'success') {
        throw new AuthenticationError({
          message: `邮箱登录失败: ${data.message ?? 'unknown'}`,
          authType: 'password_login_failed',
          provider: 'bytedance',
        })
      }

      this.logger.log('info', `登录成功: ${data.data?.screen_name ?? data.data?.email ?? 'unknown'}`)

      // Step 4: Extract sessionid from cookies
      const cookies = httpClient.getCookieSnapshot()
      const sessionId = cookies.get('sessionid')

      if (!sessionId) {
        throw new RegisterError({
          message: '登录成功但未获取到 sessionid',
          stage: 'extract_session',
          provider: 'bytedance',
        })
      }

      // 映射到 RegisterResult 接口
      return {
        email,
        password,
        accessToken: sessionId,
        refreshToken: '',
        idToken: '',
        sourceType: 'bytedance-dreamina',
        createdAt: new Date().toISOString(),
      }
    } catch (error) {
      if (error instanceof AuthenticationError || error instanceof RegisterError) throw error
      throw new RegisterError({
        message: `邮箱登录请求失败: ${(error as Error).message}`,
        stage: 'login',
        provider: 'bytedance',
        cause: error as Error,
      })
    }
  }
}

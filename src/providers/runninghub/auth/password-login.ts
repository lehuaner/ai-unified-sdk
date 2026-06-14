/**
 * RunningHub 密码登录能力实现
 *
 * 支持 CN 版（手机号）和国际版（邮箱）两种登录方式
 *
 * 流程：
 * 1. 密码登录 (pwdLogin) - 密码需哈希处理
 *    CN: POST /uc/pwdLogin
 *    国际版: POST /uc/abroad/pwdLogin
 */

import { AuthenticationError } from '../../../core/errors.js'
import { createLogger, type Logger } from '../../../core/logger.js'
import { hashPassword } from '../utils/password.js'

/** 登录区域 */
export type RHRegion = 'cn' | 'abroad'

export interface RHPasswordLoginOptions {
  /** 登录区域：cn=国内版(手机号), abroad=国际版(邮箱)。不传则使用构造时的默认值 */
  region?: RHRegion
  /** 手机号（CN 版） */
  mobile?: string
  /** 邮箱（国际版） */
  email?: string
  /** 密码（明文，内部会哈希处理） */
  password: string
}

export interface RHPasswordLoginResult {
  /** 访问令牌 */
  accessToken: string
  /** 刷新令牌 */
  refreshToken: string
  /** 过期时间（毫秒） */
  expiresIn: number
  /** 用户标识 */
  identify: string
  /** 是否首次登录 */
  firstLogin: boolean
  /** API Key（登录后自动获取） */
  apiKey: string
}

export interface RHPasswordLoginClientOptions {
  proxy?: string
  logLevel?: 'debug' | 'info' | 'warn' | 'error' | 'silent'
  logHandler?: (level: string, message: string, meta: Record<string, unknown>) => void
  /** 默认登录区域，每次调用 login() 时可通过 options.region 覆盖 */
  region?: RHRegion
}

/** 区域配置 */
interface RegionConfig {
  baseUrl: string
  loginPath: string
  cookiePrefix: string
  buildBody: (options: RHPasswordLoginOptions, hashedPassword: string) => Record<string, unknown>
  getAccount: (options: RHPasswordLoginOptions) => string
}

const REGION_CONFIGS: Record<RHRegion, RegionConfig> = {
  cn: {
    baseUrl: 'https://www.runninghub.cn',
    loginPath: '/uc/pwdLogin',
    cookiePrefix: '183559298e888165ed7493cc9bde965d',
    buildBody: (options, hashedPassword) => ({
      password: hashedPassword,
      serviceAgreement: true,
      mobile: options.mobile,
      channel: null,
      inviteCode: null,
    }),
    getAccount: (options) => options.mobile ?? '',
  },
  abroad: {
    baseUrl: 'https://www.runninghub.ai',
    loginPath: '/uc/abroad/pwdLogin',
    cookiePrefix: 'ef8abc11ed7bb3f79918144f9ccf3dae',
    buildBody: (options, hashedPassword) => ({
      email: options.email,
      password: hashedPassword,
    }),
    getAccount: (options) => options.email ?? '',
  },
}

export class RHPasswordLogin {
  private readonly logger: Logger
  private readonly defaultRegion: RHRegion
  private cookies = new Map<string, string>()

  constructor(options?: RHPasswordLoginClientOptions) {
    this.defaultRegion = options?.region ?? 'cn'
    this.logger = createLogger({
      logHandler: options?.logHandler,
      logLevel: options?.logLevel,
    })
    this.initTrackingCookies()
  }

  private log(level: string, message: string, meta?: Record<string, unknown>): void {
    this.logger.log(level, message, meta)
  }

  private initTrackingCookies(): void {
    const now = Math.floor(Date.now() / 1000)
    const randomHex = () => Math.floor(Math.random() * 0xFFFFFFFF).toString(16).padStart(8, '0')
    const randomId = () => {
      const s4 = () => Math.floor(Math.random() * 0x10000).toString(16).padStart(4, '0')
      return `${s4()}${s4()}-${s4()}-${s4()}-${s4()}-${s4()}${s4()}${s4()}`
    }

    // 为两个区域都初始化 cookies
    for (const prefix of ['183559298e888165ed7493cc9bde965d', 'ef8abc11ed7bb3f79918144f9ccf3dae']) {
      this.cookies.set(`Hm_lvt_${prefix}`, String(now))
      this.cookies.set(`Hm_lpvt_${prefix}`, String(now))
    }
    this.cookies.set('HMACCOUNT', randomHex().toUpperCase() + randomHex().toUpperCase())
    this.cookies.set('AGL_USER_ID', randomId())
    this.cookies.set('_gcl_au', `1.${Math.floor(Math.random() * 99999999)}.${now}`)
    this.cookies.set('_ga', `GA1.1.${Math.floor(Math.random() * 999999999)}.${now}`)
    this.cookies.set('rh_cpu_menu_show', 'true')
    this.cookies.set('i18n_redirected', 'zh')
    this.cookies.set('userId', 'null')
    this.cookies.set('_ga_M7HK0PR04Z', `GS2.1.s${now}$o1$g0$t${now}$j45$l0$h${randomHex()}`)
  }

  private buildCookieHeader(): string {
    const parts: string[] = []
    for (const [name, value] of this.cookies) {
      parts.push(`${name}=${value}`)
    }
    return parts.join('; ')
  }

  private collectCookies(response: Response): void {
    const setCookieHeaders = response.headers.getSetCookie?.() ?? []
    for (const sc of setCookieHeaders) {
      const [nameValue] = sc.split(';')
      if (!nameValue) continue
      const eqIndex = nameValue.indexOf('=')
      if (eqIndex === -1) continue
      const name = nameValue.substring(0, eqIndex).trim()
      const value = nameValue.substring(eqIndex + 1).trim()
      this.cookies.set(name, value)
    }
  }

  /**
   * 密码登录
   * @param options 登录参数，region 可选，不传则使用构造时的默认区域
   */
  async login(options: RHPasswordLoginOptions): Promise<RHPasswordLoginResult> {
    const region = options.region ?? this.defaultRegion
    const config = REGION_CONFIGS[region]
    const account = config.getAccount(options)
    const regionLabel = region === 'cn' ? 'CN版手机号' : '国际版邮箱'

    this.log('info', `${regionLabel}密码登录开始`, { region, account })

    try {
      const result = await this.pwdLogin(options, region)

      // 登录成功后获取 API Key
      let apiKey = ''
      try {
        apiKey = await this.getApiKey(result.accessToken, region)
        this.log('info', 'API Key 获取成功', { apiKeyPrefix: apiKey.substring(0, 8) + '...' })
      } catch (error) {
        this.log('warn', 'API Key 获取失败，返回空', {
          error: error instanceof Error ? error.message : String(error),
        })
      }

      this.log('info', `${regionLabel}密码登录成功`, {
        region,
        account,
        identify: result.identify,
        firstLogin: result.firstLogin,
        hasApiKey: !!apiKey,
      })

      return { ...result, apiKey }
    } catch (error) {
      this.log('error', `${regionLabel}密码登录失败`, {
        region,
        account,
        error: error instanceof Error ? error.message : String(error),
      })
      if (error instanceof AuthenticationError) throw error
      throw new AuthenticationError({
        message: `${regionLabel}密码登录失败: ${error instanceof Error ? error.message : String(error)}`,
        authType: 'password_login_failed',
        provider: 'runninghub',
      })
    }
  }

  /**
   * 密码登录
   */
  private async pwdLogin(options: RHPasswordLoginOptions, region: RHRegion): Promise<RHPasswordLoginResult> {
    const config = REGION_CONFIGS[region]
    const hashedPassword = hashPassword(options.password)
    const body = config.buildBody(options, hashedPassword)
    const cookieHeader = this.buildCookieHeader()
    const url = `${config.baseUrl}${config.loginPath}`

    const resp = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/plain, */*',
        'Origin': config.baseUrl,
        'Referer': `${config.baseUrl}/`,
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36',
        'Accept-Language': 'zh-CN,zh;q=0.9',
        'Authorization': 'Bearer null',
        'user-language': 'zh_CN',
        'sec-ch-ua': '"Google Chrome";v="149", "Chromium";v="149", "Not)A;Brand";v="24"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-site': 'same-origin',
        'sec-fetch-mode': 'cors',
        'sec-fetch-dest': 'empty',
        'priority': 'u=1, i',
        ...(cookieHeader ? { 'Cookie': cookieHeader } : {}),
      },
      body: JSON.stringify(body),
    })

    this.collectCookies(resp)

    if (!resp.ok) {
      throw new AuthenticationError({
        message: `密码登录请求失败: HTTP ${resp.status}`,
        authType: 'password_login_failed',
        provider: 'runninghub',
      })
    }

    const data = await resp.json() as {
      code: number
      msg: string
      data?: {
        access_token: string
        refresh_token: string
        expire_in: string
        identify: string
        firstLogin: boolean
        inviteCodeUsed: unknown
      }
      errorMessages: unknown
    }

    if (data.code !== 0) {
      const errorMsg = data.msg || 'Unknown error'
      let authType: 'invalid_password' | 'password_login_failed' = 'password_login_failed'

      if (errorMsg.includes('PASSWORD_INVALID') || errorMsg.includes('password') || errorMsg.includes('密码')) {
        authType = 'invalid_password'
      }

      throw new AuthenticationError({
        message: `密码登录失败: ${errorMsg}`,
        authType,
        provider: 'runninghub',
      })
    }

    if (!data.data) {
      throw new AuthenticationError({
        message: '密码登录响应数据为空',
        authType: 'password_login_failed',
        provider: 'runninghub',
      })
    }

    return {
      accessToken: data.data.access_token,
      refreshToken: data.data.refresh_token,
      expiresIn: parseInt(data.data.expire_in, 10) || 2592000000,
      identify: data.data.identify,
      firstLogin: data.data.firstLogin,
    }
  }

  /**
   * 获取 API Key
   * POST /uc/apiKey/get
   */
  private async getApiKey(accessToken: string, region: RHRegion): Promise<string> {
    const config = REGION_CONFIGS[region]

    // 从 JWT 中解码获取 userId (sub 字段)
    const payload = this.decodeJwtPayload(accessToken)
    const userId = payload?.sub ?? ''

    if (!userId) {
      throw new Error('无法从 Token 中获取 userId')
    }

    const resp = await fetch(`${config.baseUrl}/uc/apiKey/get`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/plain, */*',
        'Origin': config.baseUrl,
        'Referer': `${config.baseUrl}/`,
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36',
        'Authorization': `Bearer ${accessToken}`,
        'user-language': 'zh_CN',
      },
      body: JSON.stringify({ userId }),
    })

    if (!resp.ok) {
      throw new Error(`获取 API Key 失败: HTTP ${resp.status}`)
    }

    const data = await resp.json() as {
      code: number
      msg: string
      data?: {
        sharedApi?: { apiKey?: string }
        normalApiKey?: string
      }
    }

    if (data.code !== 0 || !data.data) {
      throw new Error(`获取 API Key 失败: ${data.msg}`)
    }

    // 优先使用 normalApiKey，其次 sharedApi.apiKey
    return data.data.normalApiKey ?? data.data.sharedApi?.apiKey ?? ''
  }

  /**
   * 解码 JWT Payload
   */
  private decodeJwtPayload(token: string): Record<string, unknown> | null {
    try {
      const parts = token.split('.')
      if (parts.length !== 3) return null
      const payload = Buffer.from(parts[1], 'base64url').toString('utf-8')
      return JSON.parse(payload) as Record<string, unknown>
    } catch {
      return null
    }
  }
}

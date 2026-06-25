import { AuthenticationError } from '../../../core/errors.js'
import { createLogger, type Logger, type LoggerOptions } from '../../../core/logger.js'
import { HttpClient } from '../../../utils/http-client.js'
import { hashPassword } from '../utils/password.js'
import {
  RUNNINGHUB_BASE_URL_CN,
  RUNNINGHUB_BASE_URL_ABROAD,
  DEFAULT_USER_AGENT,
  TRACKING_COOKIE_PREFIXES,
  TRACKING_COOKIE_GA_PREFIX,
} from '../constants.js'

export type RHRegion = 'cn' | 'abroad'

export interface RHPasswordLoginOptions {
  region?: RHRegion
  mobile?: string
  email?: string
  password: string
}

export interface RHPasswordLoginResult {
  accessToken: string
  refreshToken: string
  expiresIn: number
  identify: string
  firstLogin: boolean
  apiKey?: string
}

export interface RHPasswordLoginClientOptions extends LoggerOptions {
  proxy?: string
  region?: RHRegion
}

interface RegionConfig {
  baseUrl: string
  loginPath: string
  cookiePrefix: string
  buildBody: (options: RHPasswordLoginOptions, hashedPassword: string) => Record<string, unknown>
  getAccount: (options: RHPasswordLoginOptions) => string
}

const REGION_CONFIGS: Record<RHRegion, RegionConfig> = {
  cn: {
    baseUrl: RUNNINGHUB_BASE_URL_CN,
    loginPath: '/uc/pwdLogin',
    cookiePrefix: TRACKING_COOKIE_PREFIXES[0],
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
    baseUrl: RUNNINGHUB_BASE_URL_ABROAD,
    loginPath: '/uc/abroad/pwdLogin',
    cookiePrefix: TRACKING_COOKIE_PREFIXES[1],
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
  /** 复用 HttpClient 的 Cookie 管理（替代手动 cookies Map） */
  private readonly httpClient: HttpClient

  constructor(options?: RHPasswordLoginClientOptions) {
    this.defaultRegion = options?.region ?? 'cn'
    this.logger = createLogger({
      logHandler: options?.logHandler,
      logLevel: options?.logLevel,
      environment: options?.environment,
    })
    // 密码登录需要 Cookie 管理，使用 HttpClient.request()（自动收集/发送 Cookie）
    // retry 设为 0 以保持与原裸 fetch 一致的行为（不自动重试）
    this.httpClient = new HttpClient({
      proxy: options?.proxy,
      retry: 0,
    })
    this.initTrackingCookies()
  }

  private initTrackingCookies(): void {
    const now = Math.floor(Date.now() / 1000)
    const randomHex = () => Math.floor(Math.random() * 0xFFFFFFFF).toString(16).padStart(8, '0')
    const randomId = () => {
      const s4 = () => Math.floor(Math.random() * 0x10000).toString(16).padStart(4, '0')
      return `${s4()}${s4()}-${s4()}-${s4()}-${s4()}-${s4()}${s4()}${s4()}`
    }

    // 通过 HttpClient.setCookie 写入 Cookie jar，后续请求由 HttpClient 自动发送
    for (const prefix of TRACKING_COOKIE_PREFIXES) {
      this.httpClient.setCookie(`Hm_lvt_${prefix}`, String(now))
      this.httpClient.setCookie(`Hm_lpvt_${prefix}`, String(now))
    }
    this.httpClient.setCookie('HMACCOUNT', randomHex().toUpperCase() + randomHex().toUpperCase())
    this.httpClient.setCookie('AGL_USER_ID', randomId())
    this.httpClient.setCookie('_gcl_au', `1.${Math.floor(Math.random() * 99999999)}.${now}`)
    this.httpClient.setCookie('_ga', `GA1.1.${Math.floor(Math.random() * 999999999)}.${now}`)
    this.httpClient.setCookie('rh_cpu_menu_show', 'true')
    this.httpClient.setCookie('i18n_redirected', 'zh')
    this.httpClient.setCookie('userId', 'null')
    this.httpClient.setCookie(`${TRACKING_COOKIE_GA_PREFIX}`, `GS2.1.s${now}$o1$g0$t${now}$j45$l0$h${randomHex()}`)
  }

  async login(options: RHPasswordLoginOptions): Promise<RHPasswordLoginResult> {
    const region = options.region ?? this.defaultRegion
    const config = REGION_CONFIGS[region]
    const account = config.getAccount(options)
    const regionLabel = region === 'cn' ? 'CN版手机号' : '国际版邮箱'

    this.logger.log('info', `${regionLabel}密码登录开始`, { region, account })

    try {
      const result = await this.pwdLogin(options, region)

      let apiKey = ''
      try {
        apiKey = await this.getApiKey(result.accessToken, region)
        this.logger.log('info', 'API Key 获取成功', { apiKeyPrefix: apiKey.substring(0, 8) + '...' })
      } catch (error) {
        this.logger.log('warn', 'API Key 获取失败，返回空', {
          error: error instanceof Error ? error.message : String(error),
        })
      }

      this.logger.log('info', `${regionLabel}密码登录成功`, {
        region,
        account,
        identify: result.identify,
        firstLogin: result.firstLogin,
        hasApiKey: !!apiKey,
      })

      return { ...result, apiKey }
    } catch (error) {
      this.logger.log('error', `${regionLabel}密码登录失败`, {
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

  private async pwdLogin(options: RHPasswordLoginOptions, region: RHRegion): Promise<RHPasswordLoginResult> {
    const config = REGION_CONFIGS[region]
    const hashedPassword = hashPassword(options.password)
    const body = config.buildBody(options, hashedPassword)
    const url = `${config.baseUrl}${config.loginPath}`

    // 通过 HttpClient.request() 发送请求，Cookie 由 HttpClient 自动管理（发送 + 收集）
    // 不再需要手动构建 Cookie 头和收集 Set-Cookie
    const resp = await this.httpClient.request(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/plain, */*',
        'Origin': config.baseUrl,
        'Referer': `${config.baseUrl}/`,
        'User-Agent': DEFAULT_USER_AGENT,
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
      },
      body: JSON.stringify(body),
    })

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

  private async getApiKey(accessToken: string, region: RHRegion): Promise<string> {
    const config = REGION_CONFIGS[region]

    const payload = this.decodeJwtPayload(accessToken)
    const userId = payload?.sub ?? ''

    if (!userId) {
      throw new Error('无法从 Token 中获取 userId')
    }

    // 通过 HttpClient.request() 发送请求，Cookie 由 HttpClient 自动管理
    const resp = await this.httpClient.request(`${config.baseUrl}/uc/apiKey/get`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/plain, */*',
        'Origin': config.baseUrl,
        'Referer': `${config.baseUrl}/`,
        'User-Agent': DEFAULT_USER_AGENT,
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

    return data.data.normalApiKey ?? data.data.sharedApi?.apiKey ?? ''
  }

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

/**
 * ChatGPT 密码登录能力实现
 *
 * 流程（对齐 Python examples/chatgpt/services/account_service.py _login_with_password）：
 * 1. 生成 PKCE (code_verifier + code_challenge)
 * 2. OAuth authorize（设置会话 Cookie）
 * 3. 密码验证（需要 sentinel token）
 * 4. 从 continue_url 获取 authorization code
 * 5. 用 authorization code + code_verifier 换取 token 三件套
 */

import type { PasswordLoginCapability, PasswordLoginOptions, PasswordLoginResult } from '../../../auth/password-login.js'
import { AuthenticationError } from '../../../core/errors.js'
import { HttpClient } from '../../../utils/http-client.js'
import { generatePKCE } from '../utils/pkce.js'
import { buildSentinelToken } from '../utils/sentinel.js'
import { newUuid } from '../../../utils/uuid.js'
import {
  DEFAULT_USER_AGENT,
  DEFAULT_SEC_CH_UA,
  DEFAULT_SEC_CH_UA_MOBILE,
  DEFAULT_SEC_CH_UA_PLATFORM,
} from '../constants.js'

/** Auth0 基础 URL */
const AUTH_BASE = 'https://auth.openai.com'

/** Platform OAuth 配置 */
const PLATFORM_BASE = 'https://platform.openai.com'
const PLATFORM_OAUTH_CLIENT_ID = 'app_2SKx67EdpoN0G6j64rFvigXD'
const PLATFORM_OAUTH_REDIRECT_URI = `${PLATFORM_BASE}/auth/callback`
const PLATFORM_OAUTH_AUDIENCE = 'https://api.openai.com/v1'
const PLATFORM_AUTH0_CLIENT = 'eyJuYW1lIjoiYXV0aDAtc3BhLWpzIiwidmVyc2lvbiI6IjEuMjEuMCJ9'

/** 日志级别 */
type LogLevel = 'debug' | 'info' | 'warn' | 'error'

/** 日志回调 */
type LogHandler = (level: LogLevel, message: string, meta?: Record<string, unknown>) => void

/** ChatGPT 密码登录配置 */
export interface ChatGPTPasswordLoginOptions {
  /** 代理 */
  proxy?: string
  /** 日志回调 */
  logHandler?: LogHandler
  /** 日志级别，默认 info */
  logLevel?: LogLevel
}

/** ChatGPT 密码登录能力实现 */
export class ChatGPTPasswordLogin implements PasswordLoginCapability {
  private proxy?: string
  private logHandler?: LogHandler
  private logLevel: LogLevel

  constructor(options?: ChatGPTPasswordLoginOptions) {
    this.proxy = options?.proxy
    this.logHandler = options?.logHandler
    this.logLevel = options?.logLevel ?? 'info'
  }

  /** 日志输出 */
  private log(level: LogLevel, message: string, meta?: Record<string, unknown>): void {
    if (!this.logHandler) return
    const levels: LogLevel[] = ['debug', 'info', 'warn', 'error']
    if (levels.indexOf(level) < levels.indexOf(this.logLevel)) return
    this.logHandler(level, message, meta)
  }

  /** 脱敏请求头 */
  private sanitizeHeaders(headers: Record<string, string>): Record<string, string> {
    const sanitized: Record<string, string> = {}
    for (const [key, value] of Object.entries(headers)) {
      const lower = key.toLowerCase()
      if (lower === 'authorization') {
        sanitized[key] = value.length > 20 ? value.substring(0, 20) + '...' : value
      } else if (lower === 'cookie') {
        sanitized[key] = value.split(';').map(c => c.split('=')[0]?.trim()).filter(Boolean).join('; ')
      } else if (lower === 'openai-sentinel-token') {
        sanitized[key] = value.length > 30 ? value.substring(0, 30) + '...' : value
      } else {
        sanitized[key] = value
      }
    }
    return sanitized
  }

  async login(options: PasswordLoginOptions): Promise<PasswordLoginResult> {
    const proxy = options.proxy ?? this.proxy
    const client = new HttpClient({
      proxy,
      retry: { retries: 3, retryDelay: 'exponential' },
      onLog: this.logHandler ? (level, message, meta) => this.log(level, message, meta) : undefined,
    })
    const deviceId = newUuid()

    // 预设设备 ID Cookie
    client.setCookie('oai-did', deviceId)

    this.log('info', '密码登录开始', { email: options.email, deviceId })

    try {
      const { email, password } = options

      // 1. 生成 PKCE
      const pkce = await generatePKCE()
      this.log('debug', 'PKCE 生成完成')

      // 2. OAuth authorize（设置会话 Cookie）
      await this.platformAuthorize(client, email, pkce.codeChallenge, deviceId)

      // 3. 密码验证（需要 sentinel token）
      const verifyResult = await this.passwordVerify(client, email, password, deviceId, proxy)

      let authCode: string
      let sourceType: 'password' | 'password+otp'

      if (verifyResult.authCode) {
        // 密码验证直接通过，获取到授权码
        authCode = verifyResult.authCode
        sourceType = 'password'
      } else if (verifyResult.needOtp) {
        // 密码验证通过，但需要 OTP 验证
        if (!options.otpCodeProvider) {
          throw new AuthenticationError({
            message: '密码验证通过，但需要邮箱验证码登录，请提供 otpCodeProvider',
            authType: 'need_verification_code',
            provider: 'chatgpt',
          })
        }

        this.log('info', '密码验证通过，等待 OTP 验证码', { email })
        const otpCode = await options.otpCodeProvider()
        this.log('debug', '获取到 OTP 验证码', { codeLength: otpCode.length })

        authCode = await this.validateOtp(client, otpCode)
        sourceType = 'password+otp'
      } else {
        throw new AuthenticationError({
          message: '密码验证后未获取到授权码，也无需 OTP',
          authType: 'no_auth_code',
          provider: 'chatgpt',
        })
      }

      // 4. 用 authorization code + code_verifier 换取 token
      const tokens = await this.exchangeTokens(client, authCode, pkce.codeVerifier)

      this.log('info', '密码登录成功', {
        email,
        sourceType,
        accessTokenPrefix: tokens.access_token?.substring(0, 20) ?? '',
      })

      return {
        accessToken: tokens.access_token ?? '',
        refreshToken: tokens.refresh_token ?? '',
        idToken: tokens.id_token ?? '',
        sourceType,
        email,
      }
    } catch (error) {
      this.log('error', '密码登录失败', {
        email: options.email,
        error: error instanceof Error ? error.message : String(error),
        errorType: error instanceof AuthenticationError ? error.authType : 'unknown',
      })
      if (error instanceof AuthenticationError) throw error
      throw new AuthenticationError({
        message: `密码登录失败: ${error instanceof Error ? error.message : String(error)}`,
        authType: 'password_login_failed',
        provider: 'chatgpt',
      })
    }
  }

  /** 步骤 1: OAuth authorize（设置会话 Cookie） */
  private async platformAuthorize(
    client: HttpClient,
    email: string,
    codeChallenge: string,
    deviceId: string,
  ): Promise<void> {
    const params = new URLSearchParams({
      issuer: AUTH_BASE,
      client_id: PLATFORM_OAUTH_CLIENT_ID,
      audience: PLATFORM_OAUTH_AUDIENCE,
      redirect_uri: PLATFORM_OAUTH_REDIRECT_URI,
      device_id: deviceId,
      screen_hint: 'login_or_signup',
      max_age: '0',
      login_hint: email,
      scope: 'openid profile email offline_access',
      response_type: 'code',
      response_mode: 'query',
      state: this.randomToken(32),
      nonce: this.randomToken(32),
      code_challenge: codeChallenge,
      code_challenge_method: 'S256',
      auth0Client: PLATFORM_AUTH0_CLIENT,
    })

    const headers = this.buildNavigateHeaders(`${PLATFORM_BASE}/`)
    headers.set('oai-device-id', deviceId)

    const url = `${AUTH_BASE}/api/accounts/authorize?${params.toString()}`
    this.log('debug', 'OAuth authorize 请求', {
      url: url.substring(0, 100) + '...',
      headers: this.sanitizeHeaders(Object.fromEntries(headers.entries())),
    })

    const response = await client.request(url, { headers: Object.fromEntries(headers.entries()) })

    this.log('debug', 'OAuth authorize 响应', {
      status: response.status,
      cookies: Object.fromEntries(client.getCookieSnapshot()),
    })

    if (!response.ok && response.status !== 302) {
      const body = await response.text().catch(() => '')

      this.log('error', 'OAuth authorize 失败', {
        status: response.status,
        body: body.substring(0, 500),
      })

      // 检测错误页面
      if (body.includes('/error') && body.includes('payload=')) {
        throw new AuthenticationError({
          message: `authorize 重定向到错误页面`,
          authType: 'authorize_error',
          provider: 'chatgpt',
        })
      }

      throw new AuthenticationError({
        message: `platform_authorize 失败: HTTP ${response.status} - ${body.substring(0, 300)}`,
        authType: 'authorize_failed',
        provider: 'chatgpt',
      })
    }
  }

  /** 步骤 2: 密码验证 */
  private async passwordVerify(
    client: HttpClient,
    _email: string,
    password: string,
    deviceId: string,
    proxy?: string,
  ): Promise<{ authCode: string | null; needOtp: boolean }> {
    const headers = this.buildJsonHeaders(`${AUTH_BASE}/email-verification`)
    headers.set('oai-device-id', deviceId)
    Object.entries(this.makeTraceHeaders()).forEach(([k, v]) => headers.set(k, v))

    // 获取 sentinel token
    try {
      this.log('debug', '请求 sentinel token', { deviceId, flow: 'password_verify' })
      const { sentinelHeaderValue, oaiScValue } = await buildSentinelToken(deviceId, 'password_verify', proxy)
      headers.set('openai-sentinel-token', sentinelHeaderValue)
      if (oaiScValue) {
        client.setCookie('oai-sc', oaiScValue)
      }
      this.log('debug', 'sentinel token 获取成功', {
        sentinelPrefix: sentinelHeaderValue.substring(0, 30) + '...',
        oaiSc: oaiScValue ? oaiScValue.substring(0, 10) + '...' : '',
      })
    } catch (error) {
      this.log('warn', 'sentinel token 获取失败，继续登录', {
        error: error instanceof Error ? error.message : String(error),
      })
    }

    const reqHeaders = Object.fromEntries(headers.entries())
    this.log('debug', '密码验证请求', {
      url: `${AUTH_BASE}/api/accounts/password/verify`,
      headers: this.sanitizeHeaders(reqHeaders),
      cookies: Object.fromEntries(client.getCookieSnapshot()),
    })

    const response = await client.request(
      `${AUTH_BASE}/api/accounts/password/verify`,
      {
        method: 'POST',
        headers: reqHeaders,
        body: JSON.stringify({ password }),
      },
    )

    const data = await response.json().catch(() => ({})) as Record<string, unknown>

    this.log('debug', '密码验证响应', {
      status: response.status,
      ok: response.ok,
      data: JSON.stringify(data).substring(0, 500),
      cookies: Object.fromEntries(client.getCookieSnapshot()),
    })

    if (!response.ok) {
      const errorObj = data.error as Record<string, string> | undefined
      const errorCode = errorObj?.code ?? ''
      const errorMsg = errorObj?.message ?? ''

      this.log('error', '密码验证失败', {
        status: response.status,
        errorCode,
        errorMsg,
        fullResponse: JSON.stringify(data).substring(0, 500),
      })

      if (errorCode === 'unsupported_country_region_territory') {
        throw new AuthenticationError({
          message: '不支持的国家/地区',
          authType: 'unsupported_region',
          provider: 'chatgpt',
        })
      }

      if (errorCode === 'invalid_state') {
        throw new AuthenticationError({
          message: `登录会话状态无效 (invalid_state): ${errorMsg}`,
          authType: 'invalid_state',
          provider: 'chatgpt',
        })
      }

      if (errorMsg.includes('Invalid credentials') || errorMsg.toLowerCase().includes('wrong password')) {
        throw new AuthenticationError({
          message: '密码错误',
          authType: 'invalid_password',
          provider: 'chatgpt',
        })
      }

      throw new AuthenticationError({
        message: `密码验证失败: HTTP ${response.status} - ${JSON.stringify(data).substring(0, 300)}`,
        authType: 'password_login_failed',
        provider: 'chatgpt',
      })
    }

    // 从 continue_url 提取 authorization code
    const continueUrl = String(data.continue_url ?? '').trim()
    const authCode = this.extractAuthCode(continueUrl)

    if (!authCode) {
      // 检查是否需要邮箱 OTP 验证
      const pageInfo = data.page as Record<string, string> | undefined
      const pageType = pageInfo?.type ?? ''

      this.log('debug', '密码验证后未获取到授权码', {
        continueUrl: continueUrl.substring(0, 200),
        pageType,
      })

      if (pageType === 'email_otp_verification') {
        this.log('info', '密码验证通过，需要 OTP 验证')
        return { authCode: null, needOtp: true }
      }

      throw new AuthenticationError({
        message: `密码验证后未获取到授权码: ${JSON.stringify(data).substring(0, 300)}`,
        authType: 'no_auth_code',
        provider: 'chatgpt',
      })
    }

    this.log('debug', '获取到授权码', { authCodePrefix: authCode.substring(0, 10) + '...' })
    return { authCode, needOtp: false }
  }

  /** 步骤 2.5: OTP 验证码验证（密码验证后触发） */
  private async validateOtp(client: HttpClient, otpCode: string): Promise<string> {
    const headers = this.buildJsonHeaders(`${AUTH_BASE}/email-verification`)
    Object.entries(this.makeTraceHeaders()).forEach(([k, v]) => headers.set(k, v))

    const reqHeaders = Object.fromEntries(headers.entries())
    this.log('debug', 'OTP 验证请求', {
      url: `${AUTH_BASE}/api/accounts/email-otp/validate`,
      headers: this.sanitizeHeaders(reqHeaders),
      cookies: Object.fromEntries(client.getCookieSnapshot()),
    })

    const response = await client.request(
      `${AUTH_BASE}/api/accounts/email-otp/validate`,
      {
        method: 'POST',
        headers: reqHeaders,
        body: JSON.stringify({ code: otpCode }),
      },
    )

    const data = await response.json().catch(() => ({})) as Record<string, unknown>

    this.log('debug', 'OTP 验证响应', {
      status: response.status,
      ok: response.ok,
      pageType: (data.page as Record<string, string>)?.type ?? '',
      data: JSON.stringify(data).substring(0, 500),
    })

    if (!response.ok) {
      const errorObj = data.error as Record<string, string> | undefined
      const errorMsg = errorObj?.message ?? ''

      this.log('error', 'OTP 验证失败', {
        status: response.status,
        errorMsg,
        fullResponse: JSON.stringify(data).substring(0, 500),
      })

      if (errorMsg.includes('invalid') || errorMsg.includes('expired') || errorMsg.includes('Incorrect')) {
        throw new AuthenticationError({
          message: `OTP 验证码无效或已过期: ${errorMsg}`,
          authType: 'invalid_password',
          provider: 'chatgpt',
        })
      }

      throw new AuthenticationError({
        message: `OTP 验证失败: HTTP ${response.status} - ${JSON.stringify(data).substring(0, 300)}`,
        authType: 'password_login_failed',
        provider: 'chatgpt',
      })
    }

    // 从 continue_url 提取 authorization code
    const continueUrl = String(data.continue_url ?? '').trim()
    const authCode = this.extractAuthCode(continueUrl)

    if (!authCode) {
      const pageInfo = data.page as Record<string, string> | undefined
      const pageType = pageInfo?.type ?? ''

      this.log('warn', 'OTP 验证后未获取到授权码', {
        continueUrl: continueUrl.substring(0, 200),
        pageType,
        fullResponse: JSON.stringify(data).substring(0, 500),
      })

      throw new AuthenticationError({
        message: `OTP 验证后未获取到授权码: page.type=${pageType}, ${JSON.stringify(data).substring(0, 300)}`,
        authType: 'no_auth_code',
        provider: 'chatgpt',
      })
    }

    this.log('debug', 'OTP 验证成功，获取到授权码', { authCodePrefix: authCode.substring(0, 10) + '...' })
    return authCode
  }

  /** 步骤 3: 用 authorization code + code_verifier 换取 token */
  private async exchangeTokens(
    client: HttpClient,
    authCode: string,
    codeVerifier: string,
  ): Promise<Record<string, string>> {
    const headers = new Headers()
    headers.set('accept', '*/*')
    headers.set('accept-language', 'zh-CN,zh;q=0.9')
    headers.set('auth0-client', PLATFORM_AUTH0_CLIENT)
    headers.set('cache-control', 'no-cache')
    headers.set('content-type', 'application/json')
    headers.set('origin', PLATFORM_BASE)
    headers.set('pragma', 'no-cache')
    headers.set('priority', 'u=1, i')
    headers.set('referer', `${PLATFORM_BASE}/`)
    headers.set('sec-ch-ua', DEFAULT_SEC_CH_UA)
    headers.set('sec-ch-ua-mobile', DEFAULT_SEC_CH_UA_MOBILE)
    headers.set('sec-ch-ua-platform', DEFAULT_SEC_CH_UA_PLATFORM)
    headers.set('sec-fetch-dest', 'empty')
    headers.set('sec-fetch-mode', 'cors')
    headers.set('sec-fetch-site', 'same-site')
    headers.set('user-agent', DEFAULT_USER_AGENT)

    this.log('debug', 'Token 交换请求', {
      url: `${AUTH_BASE}/api/accounts/oauth/token`,
      authCodePrefix: authCode.substring(0, 10) + '...',
    })

    const response = await client.request(
      `${AUTH_BASE}/api/accounts/oauth/token`,
      {
        method: 'POST',
        headers: Object.fromEntries(headers.entries()),
        body: JSON.stringify({
          client_id: PLATFORM_OAUTH_CLIENT_ID,
          code_verifier: codeVerifier,
          grant_type: 'authorization_code',
          code: authCode,
          redirect_uri: PLATFORM_OAUTH_REDIRECT_URI,
        }),
      },
    )

    if (!response.ok) {
      const body = await response.text().catch(() => '')
      this.log('error', 'Token 交换失败', {
        status: response.status,
        body: body.substring(0, 500),
      })
      throw new AuthenticationError({
        message: `token 交换失败: HTTP ${response.status} - ${body.substring(0, 300)}`,
        authType: 'token_exchange_failed',
        provider: 'chatgpt',
      })
    }

    const tokens = await response.json() as Record<string, string>
    this.log('debug', 'Token 交换成功', {
      hasAccessToken: !!tokens.access_token,
      hasRefreshToken: !!tokens.refresh_token,
      hasIdToken: !!tokens.id_token,
    })

    return tokens
  }

  /** 构造 JSON 请求头 */
  private buildJsonHeaders(referer: string): Headers {
    const headers = new Headers()
    headers.set('accept', 'application/json')
    headers.set('accept-language', 'zh-CN,zh;q=0.9')
    headers.set('content-type', 'application/json')
    headers.set('origin', AUTH_BASE)
    headers.set('priority', 'u=1, i')
    headers.set('sec-ch-ua', DEFAULT_SEC_CH_UA)
    headers.set('sec-ch-ua-mobile', DEFAULT_SEC_CH_UA_MOBILE)
    headers.set('sec-ch-ua-platform', DEFAULT_SEC_CH_UA_PLATFORM)
    headers.set('sec-fetch-dest', 'empty')
    headers.set('sec-fetch-mode', 'cors')
    headers.set('sec-fetch-site', 'same-origin')
    headers.set('user-agent', DEFAULT_USER_AGENT)
    headers.set('referer', referer)
    return headers
  }

  /** 构造导航请求头 */
  private buildNavigateHeaders(referer: string): Headers {
    const headers = new Headers()
    headers.set('accept', 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8')
    headers.set('accept-language', 'zh-CN,zh;q=0.9,en;q=0.8')
    headers.set('cache-control', 'max-age=0')
    headers.set('sec-ch-ua', DEFAULT_SEC_CH_UA)
    headers.set('sec-ch-ua-mobile', DEFAULT_SEC_CH_UA_MOBILE)
    headers.set('sec-ch-ua-platform', DEFAULT_SEC_CH_UA_PLATFORM)
    headers.set('sec-fetch-dest', 'document')
    headers.set('sec-fetch-mode', 'navigate')
    headers.set('sec-fetch-site', 'cross-site')
    headers.set('sec-fetch-user', '?1')
    headers.set('upgrade-insecure-requests', '1')
    headers.set('user-agent', DEFAULT_USER_AGENT)
    headers.set('referer', referer)
    return headers
  }

  /** 生成 trace 请求头 */
  private makeTraceHeaders(): Record<string, string> {
    const traceId = BigInt(Math.floor(Math.random() * Number.MAX_SAFE_INTEGER)).toString()
    const parentId = BigInt(Math.floor(Math.random() * Number.MAX_SAFE_INTEGER)).toString(16).padStart(16, '0')
    return {
      'traceparent': `00-${newUuid().replace(/-/g, '')}-${parentId}-01`,
      'tracestate': 'dd=s:1;o:rum',
      'x-datadog-origin': 'rum',
      'x-datadog-parent-id': parentId,
      'x-datadog-sampling-priority': '1',
      'x-datadog-trace-id': traceId,
    }
  }

  /** 从 continue_url 提取授权码 */
  private extractAuthCode(url: string): string | null {
    try {
      const params = new URL(url).searchParams
      return params.get('code')
    } catch {
      return null
    }
  }

  private randomToken(length: number): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
    return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  }
}

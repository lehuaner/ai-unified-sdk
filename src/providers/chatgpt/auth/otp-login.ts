/**
 * ChatGPT OTP 邮箱验证码登录能力实现
 *
 * 流程（基于抓包分析 "直接OTP登录"）：
 * 1. GET  chatgpt.com/api/auth/providers     → 获取认证提供商
 * 2. GET  chatgpt.com/api/auth/csrf          → 获取 CSRF Token
 * 3. POST chatgpt.com/api/auth/signin/openai → 获取 authorize URL（含 state）
 * 4. GET  auth.openai.com/api/accounts/authorize → 302 到 email-verification，设置会话 Cookie
 * 5. POST auth.openai.com/api/accounts/email-otp/validate → 提交 OTP 验证码
 * 6. 访问 continue_url（chatgpt.com/api/auth/callback/openai?code=...&state=...）→ 设置 session cookie
 * 7. GET  chatgpt.com/api/auth/session → 获取 access token
 */

import type { OtpLoginCapability, OtpLoginOptions, OtpLoginResult } from '../../../auth/otp-login.js'
import { AuthenticationError } from '../../../core/errors.js'
import { HttpClient } from '../../../utils/http-client.js'
import { newUuid } from '../../../utils/uuid.js'
import {
  DEFAULT_USER_AGENT,
  DEFAULT_SEC_CH_UA,
  DEFAULT_SEC_CH_UA_MOBILE,
  DEFAULT_SEC_CH_UA_PLATFORM,
} from '../constants.js'

/** Auth0 基础 URL */
const AUTH_BASE = 'https://auth.openai.com'

/** 日志级别 */
type LogLevel = 'debug' | 'info' | 'warn' | 'error'

/** 日志回调 */
type LogHandler = (level: LogLevel, message: string, meta?: Record<string, unknown>) => void

/** ChatGPT OTP 登录配置 */
export interface ChatGPTOtpLoginOptions {
  /** 代理 */
  proxy?: string
  /** 日志回调 */
  logHandler?: LogHandler
  /** 日志级别，默认 info */
  logLevel?: LogLevel
}

/** ChatGPT OTP 邮箱验证码登录能力实现 */
export class ChatGPTOtpLogin implements OtpLoginCapability {
  private proxy?: string
  private logHandler?: LogHandler
  private logLevel: LogLevel

  constructor(options?: ChatGPTOtpLoginOptions) {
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

  async loginWithOtp(options: OtpLoginOptions): Promise<OtpLoginResult> {
    const proxy = options.proxy ?? this.proxy
    const client = new HttpClient({
      proxy,
      retry: { retries: 3, retryDelay: 'exponential' },
      onLog: this.logHandler ? (level, message, meta) => this.log(level, message, meta) : undefined,
    })
    const deviceId = newUuid()

    // 预设设备 ID Cookie
    client.setCookie('oai-did', deviceId)

    this.log('info', 'OTP 登录开始', { email: options.email, deviceId })

    try {
      const { email, otpCodeProvider } = options

      // 1. 获取认证提供商
      await this.getProviders(client)

      // 2. 获取 CSRF Token
      const csrfToken = await this.getCsrfToken(client)

      // 3. 发起 OpenAI 登录，获取 authorize URL
      const authorizeUrl = await this.initiateSignin(client, email, csrfToken, deviceId)

      // 4. OAuth authorize（设置会话 Cookie）
      await this.authorize(client, authorizeUrl, deviceId)

      // 5. 请求 OTP 验证码提供者
      this.log('info', '等待 OTP 验证码', { email })
      const otpCode = await otpCodeProvider()
      this.log('debug', '获取到 OTP 验证码', { codeLength: otpCode.length })

      // 6. 提交 OTP 验证码
      const callbackUrl = await this.validateOtp(client, otpCode)

      // 7. 访问回调 URL，获取 session cookie
      await this.handleCallback(client, callbackUrl)

      // 8. 获取 session token
      const tokens = await this.getSession(client)

      this.log('info', 'OTP 登录成功', {
        email,
        sourceType: 'otp',
        accessTokenPrefix: tokens.accessToken?.substring(0, 20) ?? '',
      })

      return {
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
        idToken: tokens.idToken,
        sourceType: 'otp',
        email,
      }
    } catch (error) {
      this.log('error', 'OTP 登录失败', {
        email: options.email,
        error: error instanceof Error ? error.message : String(error),
        errorType: error instanceof AuthenticationError ? error.authType : 'unknown',
      })
      if (error instanceof AuthenticationError) throw error
      throw new AuthenticationError({
        message: `OTP 登录失败: ${error instanceof Error ? error.message : String(error)}`,
        authType: 'password_login_failed',
        provider: 'chatgpt',
      })
    }
  }

  /** 步骤 1: 获取认证提供商 */
  private async getProviders(client: HttpClient): Promise<void> {
    const url = 'https://chatgpt.com/api/auth/providers'
    this.log('debug', '获取认证提供商', { url })

    const response = await client.request(url, {
      headers: { 'accept': 'application/json', 'user-agent': DEFAULT_USER_AGENT },
    })

    if (!response.ok) {
      throw new AuthenticationError({
        message: `获取认证提供商失败: HTTP ${response.status}`,
        authType: 'authorize_failed',
        provider: 'chatgpt',
      })
    }
  }

  /** 步骤 2: 获取 CSRF Token */
  private async getCsrfToken(client: HttpClient): Promise<string> {
    const url = 'https://chatgpt.com/api/auth/csrf'
    this.log('debug', '获取 CSRF Token')

    const response = await client.request(url, {
      headers: { 'accept': 'application/json', 'user-agent': DEFAULT_USER_AGENT },
    })

    if (!response.ok) {
      throw new AuthenticationError({
        message: `获取 CSRF Token 失败: HTTP ${response.status}`,
        authType: 'authorize_failed',
        provider: 'chatgpt',
      })
    }

    const data = await response.json() as { csrfToken?: string }
    const csrfToken = data.csrfToken
    if (!csrfToken) {
      throw new AuthenticationError({
        message: 'CSRF Token 为空',
        authType: 'authorize_failed',
        provider: 'chatgpt',
      })
    }

    this.log('debug', '获取 CSRF Token 成功')
    return csrfToken
  }

  /** 步骤 3: 发起 OpenAI 登录 */
  private async initiateSignin(
    client: HttpClient,
    email: string,
    csrfToken: string,
    deviceId: string,
  ): Promise<string> {
    const params = new URLSearchParams({
      prompt: 'login',
      'ext-passkey-client-capabilities': '11111',
      'ext-oai-did': deviceId,
      'auth_session_logging_id': newUuid(),
      screen_hint: 'login_or_signup',
      login_hint: email,
    })

    const url = `https://chatgpt.com/api/auth/signin/openai?${params.toString()}`
    this.log('debug', '发起 OpenAI 登录', { url: url.substring(0, 100) + '...' })

    const response = await client.request(url, {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'content-type': 'application/x-www-form-urlencoded',
        'user-agent': DEFAULT_USER_AGENT,
        'origin': 'https://chatgpt.com',
        'referer': 'https://chatgpt.com/',
      },
      body: new URLSearchParams({
        callbackUrl: 'https://chatgpt.com/',
        csrfToken,
        json: 'true',
      }).toString(),
    })

    if (!response.ok) {
      const body = await response.text().catch(() => '')
      throw new AuthenticationError({
        message: `发起登录失败: HTTP ${response.status} - ${body.substring(0, 300)}`,
        authType: 'authorize_failed',
        provider: 'chatgpt',
      })
    }

    const data = await response.json() as { url?: string }
    const authorizeUrl = data.url
    if (!authorizeUrl) {
      throw new AuthenticationError({
        message: '未获取到 authorize URL',
        authType: 'authorize_failed',
        provider: 'chatgpt',
      })
    }

    this.log('debug', '获取到 authorize URL')
    return authorizeUrl
  }

  /** 步骤 4: OAuth authorize */
  private async authorize(client: HttpClient, authorizeUrl: string, deviceId: string): Promise<void> {
    this.log('debug', 'OAuth authorize 请求')

    const headers: Record<string, string> = {
      'accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'accept-language': 'zh-CN,zh;q=0.9',
      'user-agent': DEFAULT_USER_AGENT,
      'referer': 'https://chatgpt.com/',
      'oai-device-id': deviceId,
      'sec-ch-ua': DEFAULT_SEC_CH_UA,
      'sec-ch-ua-mobile': DEFAULT_SEC_CH_UA_MOBILE,
      'sec-ch-ua-platform': DEFAULT_SEC_CH_UA_PLATFORM,
      'sec-fetch-dest': 'document',
      'sec-fetch-mode': 'navigate',
      'sec-fetch-site': 'cross-site',
      'upgrade-insecure-requests': '1',
    }

    const response = await client.request(authorizeUrl, { headers })

    this.log('debug', 'OAuth authorize 响应', {
      status: response.status,
      cookies: Object.fromEntries(client.getCookieSnapshot()),
    })

    if (!response.ok && response.status !== 302) {
      const body = await response.text().catch(() => '')
      throw new AuthenticationError({
        message: `authorize 失败: HTTP ${response.status} - ${body.substring(0, 300)}`,
        authType: 'authorize_failed',
        provider: 'chatgpt',
      })
    }
  }

  /** 步骤 5: 提交 OTP 验证码 */
  private async validateOtp(client: HttpClient, otpCode: string): Promise<string> {
    const url = `${AUTH_BASE}/api/accounts/email-otp/validate`
    const headers: Record<string, string> = {
      'accept': 'application/json',
      'accept-language': 'zh-CN,zh;q=0.9',
      'content-type': 'application/json',
      'origin': AUTH_BASE,
      'referer': `${AUTH_BASE}/email-verification`,
      'user-agent': DEFAULT_USER_AGENT,
      'sec-ch-ua': DEFAULT_SEC_CH_UA,
      'sec-ch-ua-mobile': DEFAULT_SEC_CH_UA_MOBILE,
      'sec-ch-ua-platform': DEFAULT_SEC_CH_UA_PLATFORM,
      'sec-fetch-dest': 'empty',
      'sec-fetch-mode': 'cors',
      'sec-fetch-site': 'same-origin',
    }

    this.log('debug', 'OTP 验证请求', {
      url,
      cookies: Object.fromEntries(client.getCookieSnapshot()),
    })

    const response = await client.request(url, {
      method: 'POST',
      headers,
      body: JSON.stringify({ code: otpCode }),
    })

    const data = await response.json().catch(() => ({})) as Record<string, unknown>

    this.log('debug', 'OTP 验证响应', {
      status: response.status,
      ok: response.ok,
      pageType: (data.page as Record<string, string>)?.type ?? '',
    })

    if (!response.ok) {
      const errorObj = data.error as Record<string, string> | undefined
      const errorMsg = errorObj?.message ?? ''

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

    // 从 continue_url 获取回调 URL
    const continueUrl = String(data.continue_url ?? '').trim()
    if (!continueUrl) {
      throw new AuthenticationError({
        message: `OTP 验证后未获取到回调 URL: ${JSON.stringify(data).substring(0, 300)}`,
        authType: 'no_auth_code',
        provider: 'chatgpt',
      })
    }

    this.log('debug', 'OTP 验证成功，获取到回调 URL', { continueUrlPrefix: continueUrl.substring(0, 80) + '...' })
    return continueUrl
  }

  /** 步骤 6: 访问回调 URL，获取 session cookie */
  private async handleCallback(client: HttpClient, callbackUrl: string): Promise<void> {
    this.log('debug', '访问回调 URL', { url: callbackUrl.substring(0, 100) + '...' })

    const headers: Record<string, string> = {
      'accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'accept-language': 'zh-CN,zh;q=0.9',
      'user-agent': DEFAULT_USER_AGENT,
      'referer': `${AUTH_BASE}/`,
      'sec-ch-ua': DEFAULT_SEC_CH_UA,
      'sec-ch-ua-mobile': DEFAULT_SEC_CH_UA_MOBILE,
      'sec-ch-ua-platform': DEFAULT_SEC_CH_UA_PLATFORM,
      'sec-fetch-dest': 'document',
      'sec-fetch-mode': 'navigate',
      'sec-fetch-site': 'cross-site',
      'upgrade-insecure-requests': '1',
    }

    const response = await client.request(callbackUrl, { headers })

    this.log('debug', '回调响应', {
      status: response.status,
      cookies: Object.fromEntries(client.getCookieSnapshot()),
    })

    if (!response.ok && response.status !== 302) {
      const body = await response.text().catch(() => '')
      throw new AuthenticationError({
        message: `回调失败: HTTP ${response.status} - ${body.substring(0, 300)}`,
        authType: 'token_exchange_failed',
        provider: 'chatgpt',
      })
    }
  }

  /** 步骤 7: 获取 session token */
  private async getSession(client: HttpClient): Promise<{ accessToken: string; refreshToken?: string; idToken?: string }> {
    const url = 'https://chatgpt.com/api/auth/session'
    this.log('debug', '获取 session token')

    const response = await client.request(url, {
      headers: {
        'accept': 'application/json',
        'user-agent': DEFAULT_USER_AGENT,
        'referer': 'https://chatgpt.com/',
      },
    })

    if (!response.ok) {
      const body = await response.text().catch(() => '')
      throw new AuthenticationError({
        message: `获取 session 失败: HTTP ${response.status} - ${body.substring(0, 300)}`,
        authType: 'token_exchange_failed',
        provider: 'chatgpt',
      })
    }

    const data = await response.json() as Record<string, unknown>
    const accessToken = data.accessToken as string | undefined
    if (!accessToken) {
      throw new AuthenticationError({
        message: `session 中未找到 accessToken: ${JSON.stringify(data).substring(0, 300)}`,
        authType: 'token_exchange_failed',
        provider: 'chatgpt',
      })
    }

    this.log('debug', '获取 session token 成功', {
      accessTokenPrefix: accessToken.substring(0, 20) + '...',
      hasRefreshToken: !!data.refreshToken,
    })

    return {
      accessToken,
      refreshToken: data.refreshToken as string | undefined,
      idToken: data.idToken as string | undefined,
    }
  }
}

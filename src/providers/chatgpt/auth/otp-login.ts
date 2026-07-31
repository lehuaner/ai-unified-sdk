/**
 * ChatGPT 验证码（OTP）登录能力实现（platform 体系，免密登录 passwordless_otp）
 *
 * 对齐 2026-07-30 抓包（平台验证码登录 / passwordless_otp，目录 042/157/207）：
 *   1. GET  /api/accounts/authorize?...&login_hint=<email>（PKCE + offline_access）建立会话
 *   2. GET  /log-in/password 进入密码页，建立 passwordless 会话上下文
 *       （关键：这一步让后续 send-otp 进入 OTP 模式；若用 authorize/continue 替代，
 *        已知账号会被导向 login_password 而不发码）
 *   3. POST /api/accounts/passwordless/send-otp（空 body，靠会话 cookie）发送验证码到邮箱
 *   4. 等待用户 / 邮箱提供验证码（otpCodeProvider）
 *   5. POST /api/accounts/email-otp/validate（带 sentinel/so-token，flow=email_otp_validate）获取授权码
 *   6. POST /api/accounts/oauth/token 用 code + code_verifier 兑换 token 三件套
 *
 * 注意：此为「验证码登录」，不依赖密码（区别于旧的 password-login）。
 */

import type { LoggerOptions } from '../../../core/logger.js'
import type { OtpLoginCapability, OtpLoginOptions, OtpLoginResult } from '../../../auth/otp-login.js'
import { AuthenticationError } from '../../../core/errors.js'
import { HttpClient } from '../../../utils/http-client.js'
import { generatePKCE } from '../utils/pkce.js'
import { buildSentinelToken, buildSoTokenHeaderValue } from '../utils/sentinel.js'
import { newUuid } from '../../../utils/uuid.js'
import { DEFAULT_USER_AGENT, DEFAULT_SEC_CH_UA, DEFAULT_SEC_CH_UA_MOBILE, DEFAULT_SEC_CH_UA_PLATFORM } from '../constants.js'
import {
  ChatGPTAuthBase,
  AUTH_BASE,
  PLATFORM_BASE,
  PLATFORM_OAUTH_CLIENT_ID,
  PLATFORM_OAUTH_REDIRECT_URI,
  PLATFORM_OAUTH_AUDIENCE,
  PLATFORM_AUTH0_CLIENT,
} from './auth-base.js'

export interface ChatGPTOtpLoginOptions {
  proxy?: string
  logHandler?: LoggerOptions['logHandler']
  logLevel?: LoggerOptions['logLevel']
  environment?: LoggerOptions['environment']
}

export class ChatGPTOtpLogin extends ChatGPTAuthBase implements OtpLoginCapability {
  constructor(options?: ChatGPTOtpLoginOptions) {
    super(options)
  }

  /**
   * 走 platform 体系的验证码登录（passwordless_otp），返回 accessToken / refreshToken / idToken。
   */
  async loginWithOtp(options: OtpLoginOptions): Promise<OtpLoginResult> {
    const proxy = options.proxy ?? this.proxy
    const { client, deviceId } = this.createAuthClient(proxy)
    const email = options.email

    this.logger.log('info', '验证码登录开始', { email, deviceId })

    try {
      const pkce = await generatePKCE()
      this.logger.log('debug', 'PKCE 生成完成')

      // 步骤 0: authorize（GET，URL 查询参数携带 code_challenge 绑定 PKCE 挑战，
      // 建立会话，login_hint=email）。对齐抓包 003。
      await this.platformAuthorize(client, email, pkce.codeChallenge, deviceId)

      // 步骤 1: 进入密码页 /log-in/password，建立 passwordless 会话上下文
      // （对齐抓包 007；这是让 send-otp 进入 OTP 模式的关键前置）。
      await this.platformPasswordPage(client)

      // 步骤 2: 发送验证码到邮箱（POST /passwordless/send-otp，对齐抓包 042）
      await this.sendOtp(client, deviceId, proxy)

      // 步骤 3: 等待验证码
      if (!options.otpCodeProvider) {
        throw new AuthenticationError({
          message: '验证码登录需要提供 otpCodeProvider',
          authType: 'need_verification_code',
          provider: 'chatgpt',
        })
      }
      this.logger.log('info', '等待验证码', { email })
      const otpCode = await options.otpCodeProvider()
      if (!otpCode) {
        throw new AuthenticationError({
          message: '未获取到验证码',
          authType: 'need_verification_code',
          provider: 'chatgpt',
        })
      }

      // 步骤 4: 校验验证码 -> 授权码
      const authCode = await this.validateOtp(client, otpCode, deviceId, proxy)

      // 步骤 5: 兑换 token
      const tokens = await this.exchangeTokens(client, authCode, pkce.codeVerifier)

      this.logger.log('info', '验证码登录成功', {
        email,
        accessTokenPrefix: tokens.access_token?.substring(0, 20) ?? '',
      })

      return {
        accessToken: tokens.access_token ?? '',
        refreshToken: tokens.refresh_token ?? '',
        idToken: tokens.id_token ?? '',
        sourceType: 'otp',
        email,
      }
    } catch (error) {
      this.logger.log('error', '验证码登录失败', {
        email,
        error: error instanceof Error ? error.message : String(error),
        errorType: error instanceof AuthenticationError ? error.authType : 'unknown',
      })
      if (error instanceof AuthenticationError) throw error
      throw new AuthenticationError({
        message: `验证码登录失败: ${error instanceof Error ? error.message : String(error)}`,
        authType: 'otp_login_failed',
        provider: 'chatgpt',
      })
    }
  }

  /**
   * 步骤 0: GET /api/accounts/authorize（PKCE + offline_access，screen_hint=login_or_signup）。
   * 对齐 register.ts 步骤 1：在 URL 查询参数携带 code_challenge 完成 PKCE 挑战绑定，
   * 并建立会话（cookie）。authorize/continue 的 body 不接受 code_challenge 参数。
   */
  private async platformAuthorize(
    client: HttpClient,
    email: string,
    codeChallenge: string,
    deviceId: string,
  ): Promise<void> {
    const authorizeParams = new URLSearchParams({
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
    const authorizeUrl = `${AUTH_BASE}/api/accounts/authorize?${authorizeParams.toString()}`
    this.logger.log('debug', '步骤 0: platform authorize（绑定 PKCE）')

    const response = await client.request(authorizeUrl, {
      headers: this.buildNavigateHeaders(`${PLATFORM_BASE}/`),
    })
    if (!response.ok) {
      const text = await response.text().catch(() => '')
      throw new AuthenticationError({
        message: `authorize 失败: HTTP ${response.status} - ${text.substring(0, 300)}`,
        authType: 'authorize_failed',
        provider: 'chatgpt',
      })
    }
    this.logger.log('debug', '步骤 0: platform authorize 成功（会话已建立）')
  }

  /**
   * 步骤 1: GET /log-in/password 进入密码页，建立 passwordless 会话上下文。
   * 对齐抓包 007：这一步是让后续 POST /passwordless/send-otp 进入 OTP 模式的关键前置。
   * 若跳过此步直接 send-otp，会话未进入 passwordless_login 模式，不会真正发码。
   */
  private async platformPasswordPage(client: HttpClient): Promise<void> {
    this.logger.log('debug', '步骤 1: GET /log-in/password（建立 passwordless 会话）')
    const response = await client.request(`${AUTH_BASE}/log-in/password`, {
      headers: this.buildNavigateHeaders(`${PLATFORM_BASE}/`),
    })
    this.logger.log('debug', 'log-in/password 响应', {
      status: response.status,
      ok: response.ok,
      cookieNames: Array.from(client.getCookieSnapshot().keys()),
    })
    if (!response.ok) {
      const text = await response.text().catch(() => '')
      throw new AuthenticationError({
        message: `进入密码页失败: HTTP ${response.status} - ${text.substring(0, 300)}`,
        authType: 'authorize_failed',
        provider: 'chatgpt',
      })
    }
    this.logger.log('debug', '步骤 1: /log-in/password 成功（passwordless 会话已建立）')
  }

  /**
   * 步骤 2: POST /api/accounts/passwordless/send-otp 发送验证码到邮箱。
   * 对齐抓包 042：空 body，完全靠会话 cookie 识别邮箱，且不需要 sentinel 头。
   * 注意：此端点不同于「注册发码」的 GET /api/accounts/email-otp/send。
   */
  private async sendOtp(client: HttpClient, deviceId: string, _proxy?: string): Promise<void> {
    const headers = this.buildJsonHeaders(`${AUTH_BASE}/log-in/password`)
    headers.set('oai-device-id', deviceId)
    headers.set('x-access-flow-invocation-id', newUuid())
    Object.entries(this.makeTraceHeaders()).forEach(([k, v]) => headers.set(k, v))

    const response = await client.request(`${AUTH_BASE}/api/accounts/passwordless/send-otp`, {
      method: 'POST',
      headers: Object.fromEntries(headers.entries()),
    })

    this.logger.log('debug', 'passwordless/send-otp 响应', { status: response.status, ok: response.ok })

    if (!response.ok) {
      const text = await response.text().catch(() => '')
      throw new AuthenticationError({
        message: `发送验证码失败: HTTP ${response.status} - ${text.substring(0, 300)}`,
        authType: 'otp_send_failed',
        provider: 'chatgpt',
      })
    }
    this.logger.log('debug', 'passwordless/send-otp 成功（验证码已发送）')
  }

  /** 步骤 4: POST /api/accounts/email-otp/validate 校验验证码并取回授权码 */
  private async validateOtp(client: HttpClient, otpCode: string, deviceId: string, proxy?: string): Promise<string> {
    const headers = this.buildJsonHeaders(`${AUTH_BASE}/email-verification`)
    headers.set('oai-device-id', deviceId)
    headers.set('x-access-flow-invocation-id', newUuid())
    Object.entries(this.makeTraceHeaders()).forEach(([k, v]) => headers.set(k, v))

    try {
      this.logger.log('debug', '请求 sentinel token', { deviceId, flow: 'email_otp_validate' })
      const sentinel = await buildSentinelToken(deviceId, 'email_otp_validate', proxy)
      headers.set('openai-sentinel-token', sentinel.sentinelHeaderValue)
      if (sentinel.oaiScValue) client.setCookie('oai-sc', sentinel.oaiScValue)
      const soToken = buildSoTokenHeaderValue(sentinel.soData, sentinel.token, deviceId, 'email_otp_validate')
      if (soToken) headers.set('openai-sentinel-so-token', soToken)
    } catch (error) {
      this.logger.log('warn', 'sentinel token 获取失败，继续校验', {
        error: error instanceof Error ? error.message : String(error),
      })
    }

    const response = await client.request(`${AUTH_BASE}/api/accounts/email-otp/validate`, {
      method: 'POST',
      headers: Object.fromEntries(headers.entries()),
      body: JSON.stringify({ code: otpCode }),
    })

    const data = (await response.json().catch(() => ({}))) as Record<string, unknown>

    if (!response.ok) {
      const errorObj = data.error as { message?: string } | undefined
      const errorMsg = errorObj?.message ?? ''
      if (/invalid|expired|incorrect/i.test(errorMsg)) {
        throw new AuthenticationError({
          message: `验证码无效或已过期: ${errorMsg}`,
          authType: 'invalid_otp',
          provider: 'chatgpt',
        })
      }
      throw new AuthenticationError({
        message: `验证码校验失败: HTTP ${response.status} - ${JSON.stringify(data).substring(0, 300)}`,
        authType: 'otp_login_failed',
        provider: 'chatgpt',
      })
    }

    const continueUrl = String(data.continue_url ?? '').trim()
    const authCode = this.extractAuthCode(continueUrl)
    if (!authCode) {
      throw new AuthenticationError({
        message: `验证码校验后未获取到授权码: ${JSON.stringify(data).substring(0, 300)}`,
        authType: 'no_auth_code',
        provider: 'chatgpt',
      })
    }
    return authCode
  }

  /** 步骤 5: POST /api/accounts/oauth/token 用授权码兑换 token 三件套 */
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

    const response = await client.request(`${AUTH_BASE}/api/accounts/oauth/token`, {
      method: 'POST',
      headers: Object.fromEntries(headers.entries()),
      body: JSON.stringify({
        client_id: PLATFORM_OAUTH_CLIENT_ID,
        code_verifier: codeVerifier,
        grant_type: 'authorization_code',
        code: authCode,
        redirect_uri: PLATFORM_OAUTH_REDIRECT_URI,
      }),
    })

    if (!response.ok) {
      const text = await response.text().catch(() => '')
      throw new AuthenticationError({
        message: `token 交换失败: HTTP ${response.status} - ${text.substring(0, 300)}`,
        authType: 'token_exchange_failed',
        provider: 'chatgpt',
      })
    }
    return (await response.json()) as Record<string, string>
  }
}

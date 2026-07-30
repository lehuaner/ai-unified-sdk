/**
 * ChatGPT 验证码（OTP）登录能力实现（platform 体系）
 *
 * 对齐 2026-07-30 抓包（平台验证码登录 / passwordless_otp）：
 *   1. POST /api/accounts/authorize/continue（username + screen_hint，带 sentinel/so-token）建立会话
 *   2. GET  /api/accounts/email-otp/send 发送验证码到邮箱
 *   3. 等待用户 / 邮箱提供验证码（otpCodeProvider）
 *   4. POST /api/accounts/email-otp/validate（带 sentinel/so-token，flow=email_otp_validate）获取授权码
 *   5. POST /api/accounts/oauth/token 用 code + code_verifier 兑换 token 三件套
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

      // 步骤 1: authorize/continue 建立会话
      await this.platformAuthorizeContinue(client, email, pkce.codeChallenge, deviceId, proxy)

      // 步骤 2: 发送验证码到邮箱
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
   * 步骤 1: POST /api/accounts/authorize/continue 建立会话。
   * 抓包体仅为 { username, screen_hint }；为在无头环境完成 PKCE 绑定，附加 code_challenge。
   */
  private async platformAuthorizeContinue(
    client: HttpClient,
    email: string,
    codeChallenge: string,
    deviceId: string,
    proxy?: string,
  ): Promise<void> {
    const headers = this.buildJsonHeaders(`${AUTH_BASE}/log-in-or-create-account?usernameKind=email`)
    headers.set('oai-device-id', deviceId)
    headers.set('x-access-flow-invocation-id', newUuid())
    Object.entries(this.makeTraceHeaders()).forEach(([k, v]) => headers.set(k, v))

    try {
      this.logger.log('debug', '请求 sentinel token', { deviceId, flow: 'authorize_continue' })
      const sentinel = await buildSentinelToken(deviceId, 'authorize_continue', proxy)
      headers.set('openai-sentinel-token', sentinel.sentinelHeaderValue)
      if (sentinel.oaiScValue) client.setCookie('oai-sc', sentinel.oaiScValue)
      const soToken = buildSoTokenHeaderValue(sentinel.soData, sentinel.token, deviceId, 'authorize_continue')
      if (soToken) headers.set('openai-sentinel-so-token', soToken)
    } catch (error) {
      this.logger.log('warn', 'sentinel token 获取失败，继续登录', {
        error: error instanceof Error ? error.message : String(error),
      })
    }

    const body = JSON.stringify({
      username: { value: email, kind: 'email' },
      screen_hint: 'login_or_signup',
      code_challenge: codeChallenge,
      code_challenge_method: 'S256',
    })

    const response = await client.request(`${AUTH_BASE}/api/accounts/authorize/continue`, {
      method: 'POST',
      headers: Object.fromEntries(headers.entries()),
      body,
    })

    this.logger.log('debug', 'authorize/continue 响应', {
      status: response.status,
      ok: response.ok,
      cookies: Object.fromEntries(client.getCookieSnapshot()),
    })

    if (!response.ok) {
      const text = await response.text().catch(() => '')
      throw new AuthenticationError({
        message: `authorize/continue 失败: HTTP ${response.status} - ${text.substring(0, 300)}`,
        authType: 'authorize_failed',
        provider: 'chatgpt',
      })
    }
  }

  /** 步骤 2: GET /api/accounts/email-otp/send 发送验证码到邮箱 */
  private async sendOtp(client: HttpClient, deviceId: string, proxy?: string): Promise<void> {
    const headers = this.buildNavigateHeaders(`${AUTH_BASE}/log-in-or-create-account?usernameKind=email`)
    headers.set('oai-device-id', deviceId)
    try {
      this.logger.log('debug', '请求 sentinel token', { deviceId, flow: 'email_otp_send' })
      const sentinel = await buildSentinelToken(deviceId, 'email_otp_send', proxy)
      headers.set('openai-sentinel-token', sentinel.sentinelHeaderValue)
      if (sentinel.oaiScValue) client.setCookie('oai-sc', sentinel.oaiScValue)
      const soToken = buildSoTokenHeaderValue(sentinel.soData, sentinel.token, deviceId, 'email_otp_send')
      if (soToken) headers.set('openai-sentinel-so-token', soToken)
    } catch (error) {
      this.logger.log('warn', 'sentinel token 获取失败，继续发送验证码', {
        error: error instanceof Error ? error.message : String(error),
      })
    }

    const response = await client.request(`${AUTH_BASE}/api/accounts/email-otp/send`, {
      method: 'GET',
      headers: Object.fromEntries(headers.entries()),
    })

    this.logger.log('debug', 'email-otp/send 响应', { status: response.status, ok: response.ok })

    if (!response.ok) {
      const text = await response.text().catch(() => '')
      throw new AuthenticationError({
        message: `发送验证码失败: HTTP ${response.status} - ${text.substring(0, 300)}`,
        authType: 'otp_send_failed',
        provider: 'chatgpt',
      })
    }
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

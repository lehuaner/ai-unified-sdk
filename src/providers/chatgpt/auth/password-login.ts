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
import { type LoggerOptions } from '../../../core/logger.js'
import {
  DEFAULT_USER_AGENT,
  DEFAULT_SEC_CH_UA,
  DEFAULT_SEC_CH_UA_MOBILE,
  DEFAULT_SEC_CH_UA_PLATFORM,
} from '../constants.js'
import {
  ChatGPTAuthBase,
  AUTH_BASE,
  PLATFORM_BASE,
  PLATFORM_OAUTH_CLIENT_ID,
  PLATFORM_OAUTH_REDIRECT_URI,
  PLATFORM_OAUTH_AUDIENCE,
  PLATFORM_AUTH0_CLIENT,
} from './auth-base.js'

export interface ChatGPTPasswordLoginOptions {
  proxy?: string
  logHandler?: LoggerOptions['logHandler']
  logLevel?: LoggerOptions['logLevel']
  environment?: LoggerOptions['environment']
}

export class ChatGPTPasswordLogin extends ChatGPTAuthBase implements PasswordLoginCapability {
  constructor(options?: ChatGPTPasswordLoginOptions) {
    super(options)
  }

  async login(options: PasswordLoginOptions): Promise<PasswordLoginResult> {
    const proxy = options.proxy ?? this.proxy
    const { client, deviceId } = this.createAuthClient(proxy)

    this.logger.log('info', '密码登录开始', { email: options.email, deviceId })

    try {
      const { email, password } = options

      // 1. 生成 PKCE
      const pkce = await generatePKCE()
      this.logger.log('debug', 'PKCE 生成完成')

      // 2. OAuth authorize（设置会话 Cookie）
      await this.platformAuthorize(client, email, pkce.codeChallenge, deviceId)

      // 3. 密码验证（需要 sentinel token）
      const verifyResult = await this.passwordVerify(client, email, password, deviceId, proxy)

      let authCode: string
      let sourceType: 'password' | 'password+otp' | 'password+push'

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

        this.logger.log('info', '密码验证通过，等待 OTP 验证码', { email })
        const otpCode = await options.otpCodeProvider()
        this.logger.log('debug', '获取到 OTP 验证码', { codeLength: otpCode.length })

        authCode = await this.validateOtp(client, otpCode)
        sourceType = 'password+otp'
      } else if (verifyResult.needPushAuth) {
        // 密码验证通过，但需要推送认证（用户在手机上确认）
        if (!verifyResult.pushAuthUrl) {
          throw new AuthenticationError({
            message: '推送认证 URL 为空',
            authType: 'invalid_push_auth_url',
            provider: 'chatgpt',
          })
        }

        if (!options.pushAuthApprover) {
          throw new AuthenticationError({
            message: '密码验证通过，但需要在手机上确认登录，请提供 pushAuthApprover',
            authType: 'need_push_auth',
            provider: 'chatgpt',
          })
        }

        this.logger.log('info', '密码验证通过，等待用户在手机上确认', { email })
        await options.pushAuthApprover() // 通知用户去手机上确认

        authCode = await this.waitForPushAuth(client, verifyResult.pushAuthUrl, options.pushAuthTimeoutMs)
        sourceType = 'password+push'
      } else {
        throw new AuthenticationError({
          message: '密码验证后未获取到授权码，也无需 OTP 或推送认证',
          authType: 'no_auth_code',
          provider: 'chatgpt',
        })
      }

      // 4. 用 authorization code + code_verifier 换取 token
      const tokens = await this.exchangeTokens(client, authCode, pkce.codeVerifier)

      this.logger.log('info', '密码登录成功', {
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
      this.logger.log('error', '密码登录失败', {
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
    this.logger.log('debug', 'OAuth authorize 请求', {
      url: url.substring(0, 100) + '...',
      headers: this.sanitizeHeaders(Object.fromEntries(headers.entries())),
    })

    const response = await client.request(url, { headers: Object.fromEntries(headers.entries()) })

    this.logger.log('debug', 'OAuth authorize 响应', {
      status: response.status,
      cookies: Object.fromEntries(client.getCookieSnapshot()),
    })

    if (!response.ok && response.status !== 302) {
      const body = await response.text().catch(() => '')

      this.logger.log('error', 'OAuth authorize 失败', {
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
  ): Promise<{ authCode: string | null; needOtp: boolean; needPushAuth: boolean; pushAuthUrl: string | null }> {
    const headers = this.buildJsonHeaders(`${AUTH_BASE}/email-verification`)
    headers.set('oai-device-id', deviceId)
    Object.entries(this.makeTraceHeaders()).forEach(([k, v]) => headers.set(k, v))

    // 获取 sentinel token
    try {
      this.logger.log('debug', '请求 sentinel token', { deviceId, flow: 'password_verify' })
      const { sentinelHeaderValue, oaiScValue } = await buildSentinelToken(deviceId, 'password_verify', proxy)
      headers.set('openai-sentinel-token', sentinelHeaderValue)
      if (oaiScValue) {
        client.setCookie('oai-sc', oaiScValue)
      }
      this.logger.log('debug', 'sentinel token 获取成功', {
        sentinelPrefix: sentinelHeaderValue.substring(0, 30) + '...',
        oaiSc: oaiScValue ? oaiScValue.substring(0, 10) + '...' : '',
      })
    } catch (error) {
      this.logger.log('warn', 'sentinel token 获取失败，继续登录', {
        error: error instanceof Error ? error.message : String(error),
      })
    }

    const reqHeaders = Object.fromEntries(headers.entries())
    this.logger.log('debug', '密码验证请求', {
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

    this.logger.log('debug', '密码验证响应', {
      status: response.status,
      ok: response.ok,
      data: JSON.stringify(data).substring(0, 500),
      cookies: Object.fromEntries(client.getCookieSnapshot()),
    })

    if (!response.ok) {
      const errorObj = data.error as Record<string, string> | undefined
      const errorCode = errorObj?.code ?? ''
      const errorMsg = errorObj?.message ?? ''

      this.logger.log('error', '密码验证失败', {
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

      this.logger.log('debug', '密码验证后未获取到授权码', {
        continueUrl: continueUrl.substring(0, 200),
        pageType,
      })

      if (pageType === 'email_otp_verification') {
        this.logger.log('info', '密码验证通过，需要 OTP 验证')
        return { authCode: null, needOtp: true, needPushAuth: false, pushAuthUrl: null }
      }

      if (pageType === 'push_auth_verification' && continueUrl) {
        this.logger.log('info', '密码验证通过，需要推送认证（请在手机上确认）')
        return { authCode: null, needOtp: false, needPushAuth: true, pushAuthUrl: continueUrl }
      }

      throw new AuthenticationError({
        message: `密码验证后未获取到授权码: ${JSON.stringify(data).substring(0, 300)}`,
        authType: 'no_auth_code',
        provider: 'chatgpt',
      })
    }

    this.logger.log('debug', '获取到授权码', { authCodePrefix: authCode.substring(0, 10) + '...' })
    return { authCode, needOtp: false, needPushAuth: false, pushAuthUrl: null }
  }

  /** 步骤 2.5: OTP 验证码验证（密码验证后触发） */
  private async validateOtp(client: HttpClient, otpCode: string): Promise<string> {
    const headers = this.buildJsonHeaders(`${AUTH_BASE}/email-verification`)
    Object.entries(this.makeTraceHeaders()).forEach(([k, v]) => headers.set(k, v))

    const reqHeaders = Object.fromEntries(headers.entries())
    this.logger.log('debug', 'OTP 验证请求', {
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

    this.logger.log('debug', 'OTP 验证响应', {
      status: response.status,
      ok: response.ok,
      pageType: (data.page as Record<string, string>)?.type ?? '',
      data: JSON.stringify(data).substring(0, 500),
    })

    if (!response.ok) {
      const errorObj = data.error as Record<string, string> | undefined
      const errorMsg = errorObj?.message ?? ''

      this.logger.log('error', 'OTP 验证失败', {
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

      this.logger.log('warn', 'OTP 验证后未获取到授权码', {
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

    this.logger.log('debug', 'OTP 验证成功，获取到授权码', { authCodePrefix: authCode.substring(0, 10) + '...' })
    return authCode
  }

  /**
   * 构造推送认证请求头（JSON + origin + referer + trace）
   *
   * 统一 status 轮询与 validate 两步的请求头构造。
   * buildJsonHeaders 已默认 origin=AUTH_BASE，无需重复设置。
   */
  private buildPushAuthHeaders(referer: string): Record<string, string> {
    return {
      accept: 'application/json',
      'accept-encoding': 'gzip, deflate, br',
      'accept-language': 'en-US,en;q=0.9',
      'cache-control': 'no-cache',
      connection: 'keep-alive',
      'content-type': 'application/json',
      dnt: '1',
      origin: AUTH_BASE,
      priority: 'u=1, i',
      'sec-gpc': '1',
      'sec-ch-ua': DEFAULT_SEC_CH_UA,
      'sec-ch-ua-arch': '"x86_64"',
      'sec-ch-ua-bitness': '"64"',
      'sec-ch-ua-mobile': DEFAULT_SEC_CH_UA_MOBILE,
      'sec-ch-ua-model': '""',
      'sec-ch-ua-platform': DEFAULT_SEC_CH_UA_PLATFORM,
      'sec-ch-ua-platform-version': '"10.0.0"',
      'sec-fetch-dest': 'empty',
      'sec-fetch-mode': 'cors',
      'sec-fetch-site': 'same-origin',
      'user-agent': DEFAULT_USER_AGENT,
      referer,
      ...this.makeTraceHeaders(),
    }
  }

  /** 步骤 2.6: 推送认证 - 轮询状态并验证
   *
   * 根据抓包数据，推送认证流程为：
   * 1. 从 continue_url 提取 mfa_session_id
   * 2. POST /api/accounts/push-auth/status 轮询状态，直到 status="approved"
   * 3. POST /api/accounts/push-auth/validate 获取带授权码的 continue_url
   */
  private async waitForPushAuth(
    client: HttpClient,
    pushAuthUrl: string,
    timeoutMs = 300000, // 5 分钟超时
  ): Promise<string> {
    // 从 URL 提取 mfa_session_id
    // URL 格式: https://auth.openai.com/push-auth-verification/{mfa_session_id}?mfa_token=...
    const urlMatch = pushAuthUrl.match(/\/push-auth-verification\/([a-f0-9]+)/)
    if (!urlMatch) {
      throw new AuthenticationError({
        message: `无法从推送认证 URL 提取 mfa_session_id: ${pushAuthUrl.substring(0, 100)}`,
        authType: 'invalid_push_auth_url',
        provider: 'chatgpt',
      })
    }
    const mfaSessionId = urlMatch[1]

    const startTime = Date.now()
    const pollInterval = 3000 // 3 秒轮询一次
    const pushAuthHeaders = this.buildPushAuthHeaders(pushAuthUrl)

    this.logger.log('info', '开始轮询等待推送认证确认', {
      mfaSessionId,
      timeout: `${timeoutMs / 1000}s`,
    })

    // 步骤 1: 轮询 /api/accounts/push-auth/status 直到 approved
    while (Date.now() - startTime < timeoutMs) {
      await new Promise(resolve => setTimeout(resolve, pollInterval))

      const response = await client.request(`${AUTH_BASE}/api/accounts/push-auth/status`, {
        method: 'POST',
        headers: pushAuthHeaders,
        body: JSON.stringify({ mfa_session_id: mfaSessionId }),
      })

      const data = await response.json().catch(() => ({})) as Record<string, unknown>
      const status = String(data.status ?? 'unknown')

      this.logger.log('debug', '推送认证状态轮询', {
        status,
        elapsed: `${((Date.now() - startTime) / 1000).toFixed(1)}s`,
      })

      if (status === 'approved') {
        this.logger.log('info', '推送认证已在手机上确认')
        break
      }

      if (status === 'denied' || status === 'expired' || status === 'cancelled') {
        throw new AuthenticationError({
          message: `推送认证被拒绝或已过期: status=${status}`,
          authType: 'push_auth_denied',
          provider: 'chatgpt',
        })
      }
    }

    if (Date.now() - startTime >= timeoutMs) {
      throw new AuthenticationError({
        message: `推送认证超时（${timeoutMs / 1000}秒），用户未在手机上确认`,
        authType: 'push_auth_timeout',
        provider: 'chatgpt',
      })
    }

    // 步骤 2: 调用 /api/accounts/push-auth/validate 获取授权码
    this.logger.log('debug', '调用 push-auth/validate 获取授权码')

    const validateResponse = await client.request(`${AUTH_BASE}/api/accounts/push-auth/validate`, {
      method: 'POST',
      headers: pushAuthHeaders,
      body: JSON.stringify({ mfa_session_id: mfaSessionId }),
    })

    const validateData = await validateResponse.json().catch(() => ({})) as Record<string, unknown>

    this.logger.log('debug', 'push-auth/validate 响应', {
      status: validateResponse.status,
      ok: validateResponse.ok,
      data: JSON.stringify(validateData).substring(0, 500),
    })

    if (!validateResponse.ok) {
      throw new AuthenticationError({
        message: `推送认证验证失败: HTTP ${validateResponse.status} - ${JSON.stringify(validateData).substring(0, 300)}`,
        authType: 'push_auth_validate_failed',
        provider: 'chatgpt',
      })
    }

    // 从 continue_url 提取授权码
    const continueUrl = String(validateData.continue_url ?? '').trim()
    const authCode = this.extractAuthCode(continueUrl)

    if (!authCode) {
      throw new AuthenticationError({
        message: `推送认证验证后未获取到授权码: ${JSON.stringify(validateData).substring(0, 300)}`,
        authType: 'no_auth_code',
        provider: 'chatgpt',
      })
    }

    this.logger.log('info', '推送认证完成，获取到授权码', { authCodePrefix: authCode.substring(0, 10) + '...' })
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

    this.logger.log('debug', 'Token 交换请求', {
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
      this.logger.log('error', 'Token 交换失败', {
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
    this.logger.log('debug', 'Token 交换成功', {
      hasAccessToken: !!tokens.access_token,
      hasRefreshToken: !!tokens.refresh_token,
      hasIdToken: !!tokens.id_token,
    })

    return tokens
  }
}

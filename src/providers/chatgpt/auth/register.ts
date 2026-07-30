import type { RegisterCapability, RegisterOptions, RegisterResult } from '../../../auth/index.js'
import { RegisterError } from '../../../core/errors.js'
import { HttpClient } from '../../../utils/http-client.js'
import { newUuid } from '../../../utils/uuid.js'
import { generatePKCE } from '../utils/pkce.js'
import {
  BASE_URL,
  DEFAULT_USER_AGENT,
  DEFAULT_SEC_CH_UA,
  DEFAULT_SEC_CH_UA_MOBILE,
  DEFAULT_SEC_CH_UA_PLATFORM,
} from '../constants.js'
import { buildSentinelToken, buildSoTokenHeaderValue } from '../utils/sentinel.js'
import {
  ChatGPTAuthBase,
  AUTH_BASE,
  PLATFORM_BASE,
  PLATFORM_OAUTH_CLIENT_ID,
  PLATFORM_OAUTH_REDIRECT_URI,
  PLATFORM_OAUTH_AUDIENCE,
  PLATFORM_AUTH0_CLIENT,
} from './auth-base.js'

/**
 * ChatGPT 注册能力实现 - 基于 passwordless 流程。
 *
 * 实际流程（基于 2026-07-29 抓包）:
 *  1. chatgpt.com signin - 建立平台会话，返回 authorize URL
 *  2. auth.openai.com authorize - 302 重定向到 /email-verification（OTP 自动发送）
 *  3. 等待用户输入验证码
 *  4. validate OTP - 校验验证码（需 openai-sentinel-token + openai-sentinel-so-token）
 *  5. create_account - 创建账号资料（需两个 sentinel 头），返回 continue_url
 *  6. 访问回调 URL + 获取 session token
 *
 * 注意: 步骤 2 可能触发 Cloudflare challenge (403)，生产环境需通过浏览器池解决。
 */
export class ChatGPTRegister extends ChatGPTAuthBase implements RegisterCapability {

  /** 注册入口：根据 registerType 分派到具体分支（chatgpt 网页端 或 platform OAuth 完整注册） */
  async register(options: RegisterOptions): Promise<RegisterResult> {
    if (options.registerType === 'platform') {
      return this.registerPlatform(options)
    }
    return this.registerChatGpt(options)
  }

  /** chatgpt.com 网页端 OTP 注册（原有逻辑，保持不变） */
  private async registerChatGpt(options: RegisterOptions): Promise<RegisterResult> {
    const { client, deviceId } = this.createAuthClient(options.proxy ?? this.proxy)

    const name = this.randomName()
    const birthdate = this.randomBirthdate()

    try {
      const email = options.email
      this.logger.log('info', '注册开始', { email, deviceId })

      // 1. Chatgpt.com signin - 建立平台会话（NextAuth.js 流程）
      this.logger.log('info', '步骤 1/6: 发起 chatgpt.com 会话建立', { email })
      const authorizeUrl = await this.chatgptSignin(client, email, deviceId)
      this.logger.log('info', '步骤 1/6: 会话建立成功')

      // 2. OAuth authorize - 302 重定向到 /email-verification，OTP 自动发送
      this.logger.log('info', '步骤 2/6: 发起 Auth0 授权（OTP 将自动发送）')
      await this.chatgptAuthorize(client, authorizeUrl, deviceId)
      this.logger.log('info', '步骤 2/6: Auth0 授权成功，OTP 已发送')

      const proxy = options.proxy ?? this.proxy

      // 3. 等待验证码 - 由调用者提供
      this.logger.log('info', '步骤 3/6: 等待用户输入验证码')
      const code = await options.waitForCode()
      if (!code) {
        throw new RegisterError({
          message: '未收到验证码',
          stage: 'wait_code',
          provider: 'chatgpt',
        })
      }
      this.logger.log('info', '步骤 3/6: 收到验证码', { codeLength: code.length })

      // 4. Validate OTP - 校验验证码（需 openai-sentinel-token + openai-sentinel-so-token）
      this.logger.log('info', '步骤 4/6: 校验验证码')
      await this.validateOtp(client, code, deviceId, proxy)
      this.logger.log('info', '步骤 4/6: 验证码校验通过')

      // 5. Create account - 创建账号资料 + 获取 continue_url（需两个 sentinel 头）
      this.logger.log('info', '步骤 5/6: 创建账号资料', { name, birthdate })
      const continueUrl = await this.createAccount(
        client,
        name,
        birthdate,
        deviceId,
        proxy,
      )
      this.logger.log('info', '步骤 5/6: 账号资料创建成功')

      // 6. 访问回调 URL + 获取 session token
      this.logger.log('info', '步骤 6/6: 获取 access token')
      await this.handleCallback(client, continueUrl)
      const tokens = await this.getSession(client)
      this.logger.log('info', '步骤 6/6: Token 获取成功')

      this.logger.log('info', '注册完成', {
        email,
        accessTokenPrefix: (tokens.access_token ?? '').substring(0, 20) + '...',
        hasRefreshToken: !!tokens.refresh_token,
      })

      return {
        email,
        accessToken: tokens.access_token ?? '',
        // 浏览器注册流程不返回 refresh_token（被加密在 NextAuth session cookie 中）
        refreshToken: tokens.refresh_token,
        idToken: tokens.id_token,
        sourceType: 'web',
        createdAt: new Date().toISOString(),
      }
    } catch (error) {
      this.logger.log('error', '注册失败', {
        email: options.email,
        error: error instanceof Error ? error.message : String(error),
        stage: error instanceof RegisterError ? error.stage : 'unknown',
      })
      if (error instanceof RegisterError) throw error
      throw new RegisterError({
        message: `注册失败: ${error instanceof Error ? error.message : String(error)}`,
        stage: 'unknown',
        provider: 'chatgpt',
        cause: error instanceof Error ? error : undefined,
      })
    }
  }

  /**
   * platform.openai.com OAuth 完整注册分支（registerType: 'platform'）。
   *
   * 对齐 examples/chatgpt/2026年6月13日/services/register/openai_register.py 的 PlatformRegistrar，
   * 7 步: authorize(PKCE + offline_access) → user/register(设密码) → email-otp/send → 等待 OTP
   * → validate_otp → create_account(取 continue_url 中的 code) → /api/accounts/oauth/token 兑换。
   *
   * 与 chatgpt.com 网页分支不同: 这里 refresh_token 是明文 JSON 字段，可直接落盘用于续期，
   * 且其 access_token 同属 api.openai.com/v1 体系，可直接用于生图能力（ctx.accessToken）。
   */
  private async registerPlatform(options: RegisterOptions): Promise<RegisterResult> {
    const { client, deviceId } = this.createAuthClient(options.proxy ?? this.proxy)
    const email = options.email
    const proxy = options.proxy ?? this.proxy
    const { codeVerifier, codeChallenge } = await generatePKCE()
    const password = (options.password && options.password.length >= 8)
      ? options.password
      : this.randomPassword()
    const name = `${this.randomName()} ${this.randomName()}`
    const birthdate = this.randomBirthdate()

    this.logger.log('info', '平台注册开始（registerType=platform）', { email, deviceId })

    try {
      // 1. authorize（PKCE + offline_access，screen_hint=login_or_signup）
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
      this.logger.log('info', '步骤 1/7: platform authorize')
      const authResp = await client.request(authorizeUrl, {
        headers: this.buildNavigateHeaders(`${PLATFORM_BASE}/`),
      })
      if (!authResp.ok) {
        const body = await authResp.text().catch(() => '')
        throw new RegisterError({
          message: `platform authorize 失败: HTTP ${authResp.status} - ${body.substring(0, 300)}`,
          stage: 'signup_request',
          provider: 'chatgpt',
        })
      }
      this.logger.log('info', '步骤 1/7: platform authorize 成功（会话已建立）')

      // 2. user/register（设密码，带 sentinel flow=username_password_create）
      const regSentinel = await buildSentinelToken(deviceId, 'username_password_create', proxy)
      const regHeaders = this.buildJsonHeaders(`${AUTH_BASE}/create-account/password`)
      regHeaders.set('oai-device-id', deviceId)
      Object.entries(this.makeTraceHeaders()).forEach(([k, v]) => regHeaders.set(k, v))
      regHeaders.set('openai-sentinel-token', regSentinel.sentinelHeaderValue)
      if (regSentinel.oaiScValue) client.setCookie('oai-sc', regSentinel.oaiScValue)
      this.logger.log('info', '步骤 2/7: platform user/register（设密码）')
      const regResp = await client.request(`${AUTH_BASE}/api/accounts/user/register`, {
        method: 'POST',
        headers: regHeaders,
        body: JSON.stringify({ username: email, password }),
      })
      // 真实 API 成功响应: HTTP 200 + { continue_url, page:{type:"email_otp_send"} }（无 status 字段，对齐 2026-07-30 抓包）
      const regData = await regResp.json().catch(() => ({})) as Record<string, unknown>
      if (!regResp.ok) {
        if (regData.error === 'email_verification_required') {
          throw new RegisterError({
            message: 'platform user/register 失败: 需先确认邮箱 (email_verification_required)',
            stage: 'signup_request',
            provider: 'chatgpt',
          })
        }
        throw new RegisterError({
          message: `platform user/register 失败: HTTP ${regResp.status} - ${JSON.stringify(regData).substring(0, 300)}`,
          stage: 'signup_request',
          provider: 'chatgpt',
        })
      }
      this.logger.log('info', '步骤 2/7: platform user/register 成功')

      // 3. email-otp/send（触发 OTP 发送到邮箱，真实 API 返回 302 → /email-verification，HttpClient 跟随后为 200）
      this.logger.log('info', '步骤 3/7: platform email-otp/send')
      const otpResp = await client.request(`${AUTH_BASE}/api/accounts/email-otp/send`, {
        headers: this.buildNavigateHeaders(`${AUTH_BASE}/create-account/password`),
      })
      if (otpResp.status < 200 || otpResp.status >= 400) {
        const body = await otpResp.text().catch(() => '')
        throw new RegisterError({
          message: `platform email-otp/send 失败: HTTP ${otpResp.status} - ${body.substring(0, 300)}`,
          stage: 'verify_email',
          provider: 'chatgpt',
        })
      }
      this.logger.log('info', '步骤 3/7: platform OTP 已发送')

      // 4. 等待 OTP
      this.logger.log('info', '步骤 4/7: 等待 OTP')
      const code = await options.waitForCode()
      if (!code) {
        throw new RegisterError({
          message: '未收到验证码',
          stage: 'wait_code',
          provider: 'chatgpt',
        })
      }
      this.logger.log('info', '步骤 4/7: 收到验证码', { codeLength: code.length })

      // 5. validate_otp（带 sentinel flow=email_otp_validate + openai-sentinel-so-token，对齐 2026-07-30 抓包 303）
      const valHeaders = this.buildJsonHeaders(`${AUTH_BASE}/email-verification`)
      valHeaders.set('oai-device-id', deviceId)
      valHeaders.set('x-access-flow-invocation-id', newUuid())
      Object.entries(this.makeTraceHeaders()).forEach(([k, v]) => valHeaders.set(k, v))
      const valSentinel = await buildSentinelToken(deviceId, 'email_otp_validate', proxy)
      valHeaders.set('openai-sentinel-token', valSentinel.sentinelHeaderValue)
      if (valSentinel.oaiScValue) client.setCookie('oai-sc', valSentinel.oaiScValue)
      const valSoToken = buildSoTokenHeaderValue(valSentinel.soData, valSentinel.token, deviceId, 'email_otp_validate')
      if (valSoToken) valHeaders.set('openai-sentinel-so-token', valSoToken)
      this.logger.log('info', '步骤 5/7: platform validate_otp')
      const valResp = await client.request(`${AUTH_BASE}/api/accounts/email-otp/validate`, {
        method: 'POST',
        headers: valHeaders,
        body: JSON.stringify({ code }),
      })
      const valData = await valResp.json().catch(() => ({})) as Record<string, unknown>
      if (!valResp.ok || valData.error) {
        const body = await valResp.text().catch(() => '')
        throw new RegisterError({
          message: `platform validate_otp 失败: HTTP ${valResp.status} - ${JSON.stringify(valData).substring(0, 300)}`,
          stage: 'verify_email',
          provider: 'chatgpt',
        })
      }
      this.logger.log('info', '步骤 5/7: platform validate_otp 成功')

      // 6. create_account（带 sentinel flow=oauth_create_account + openai-sentinel-so-token，对齐 2026-07-30 抓包 339）
      const accSentinel = await buildSentinelToken(deviceId, 'oauth_create_account', proxy)
      const accHeaders = this.buildJsonHeaders(`${AUTH_BASE}/about-you`)
      accHeaders.set('oai-device-id', deviceId)
      accHeaders.set('x-access-flow-invocation-id', newUuid())
      Object.entries(this.makeTraceHeaders()).forEach(([k, v]) => accHeaders.set(k, v))
      accHeaders.set('openai-sentinel-token', accSentinel.sentinelHeaderValue)
      if (accSentinel.oaiScValue) client.setCookie('oai-sc', accSentinel.oaiScValue)
      const accSoToken = buildSoTokenHeaderValue(accSentinel.soData, accSentinel.token, deviceId, 'oauth_create_account')
      if (accSoToken) accHeaders.set('openai-sentinel-so-token', accSoToken)
      this.logger.log('info', '步骤 6/7: platform create_account', { name, birthdate })
      const accResp = await client.request(`${AUTH_BASE}/api/accounts/create_account`, {
        method: 'POST',
        headers: accHeaders,
        body: JSON.stringify({ name, birthdate }),
      })
      if (accResp.status < 200 || accResp.status >= 400) {
        const body = await accResp.text().catch(() => '')
        throw new RegisterError({
          message: `platform create_account 失败: HTTP ${accResp.status} - ${body.substring(0, 300)}`,
          stage: 'verify_email',
          provider: 'chatgpt',
        })
      }
      const accData = await accResp.json().catch(() => ({})) as { continue_url?: string; error?: string }
      if (accData.error) {
        throw new RegisterError({
          message: `platform create_account 失败: ${JSON.stringify(accData).substring(0, 300)}`,
          stage: 'verify_email',
          provider: 'chatgpt',
        })
      }
      const continueUrl = accData.continue_url ?? ''
      const authCode = this.extractAuthCode(continueUrl)
      if (!authCode) {
        throw new RegisterError({
          message: `platform create_account 未返回含 code 的 continue_url: ${JSON.stringify(accData).substring(0, 300)}`,
          stage: 'verify_email',
          provider: 'chatgpt',
        })
      }
      this.logger.log('info', '步骤 6/7: platform create_account 成功，已提取 code')

      // 7. /api/accounts/oauth/token 兑换 access_token + refresh_token
      const exchHeaders = new Headers()
      exchHeaders.set('accept', '*/*')
      exchHeaders.set('accept-language', 'zh-CN,zh;q=0.9')
      exchHeaders.set('auth0-client', PLATFORM_AUTH0_CLIENT)
      exchHeaders.set('cache-control', 'no-cache')
      exchHeaders.set('content-type', 'application/json')
      exchHeaders.set('origin', PLATFORM_BASE)
      exchHeaders.set('pragma', 'no-cache')
      exchHeaders.set('priority', 'u=1, i')
      exchHeaders.set('referer', `${PLATFORM_BASE}/`)
      exchHeaders.set('sec-ch-ua', DEFAULT_SEC_CH_UA)
      exchHeaders.set('sec-ch-ua-mobile', DEFAULT_SEC_CH_UA_MOBILE)
      exchHeaders.set('sec-ch-ua-platform', DEFAULT_SEC_CH_UA_PLATFORM)
      exchHeaders.set('sec-fetch-dest', 'empty')
      exchHeaders.set('sec-fetch-mode', 'cors')
      exchHeaders.set('sec-fetch-site', 'same-site')
      exchHeaders.set('user-agent', DEFAULT_USER_AGENT)
      this.logger.log('info', '步骤 7/7: platform oauth/token 兑换')
      const exchResp = await client.request(`${AUTH_BASE}/api/accounts/oauth/token`, {
        method: 'POST',
        headers: exchHeaders,
        body: JSON.stringify({
          client_id: PLATFORM_OAUTH_CLIENT_ID,
          code_verifier: codeVerifier,
          grant_type: 'authorization_code',
          code: authCode,
          redirect_uri: PLATFORM_OAUTH_REDIRECT_URI,
        }),
      })
      if (!exchResp.ok) {
        const body = await exchResp.text().catch(() => '')
        throw new RegisterError({
          message: `platform oauth/token 失败: HTTP ${exchResp.status} - ${body.substring(0, 300)}`,
          stage: 'verify_email',
          provider: 'chatgpt',
        })
      }
      const tokens = await exchResp.json() as {
        access_token?: string
        refresh_token?: string
        id_token?: string
      }
      if (!tokens.access_token) {
        throw new RegisterError({
          message: `platform oauth/token 未返回 access_token: ${JSON.stringify(tokens).substring(0, 300)}`,
          stage: 'verify_email',
          provider: 'chatgpt',
        })
      }
      if (!tokens.refresh_token) {
        this.logger.log('warn', 'platform oauth/token 未返回 refresh_token（scope 可能缺少 offline_access）')
      }
      this.logger.log('info', '平台注册成功', {
        email,
        accessTokenPrefix: tokens.access_token.substring(0, 20) + '...',
        hasRefreshToken: !!tokens.refresh_token,
      })

      return {
        email,
        password,
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
        idToken: tokens.id_token,
        sourceType: 'platform',
        createdAt: new Date().toISOString(),
      }
    } catch (error) {
      this.logger.log('error', '平台注册失败', {
        email,
        error: error instanceof Error ? error.message : String(error),
        stage: error instanceof RegisterError ? error.stage : 'unknown',
      })
      if (error instanceof RegisterError) throw error
      throw new RegisterError({
        message: `平台注册失败: ${error instanceof Error ? error.message : String(error)}`,
        stage: 'unknown',
        provider: 'chatgpt',
        cause: error instanceof Error ? error : undefined,
      })
    }
  }

  /** 生成随机密码（>=8 位，仅字母数字，对齐 py _random_password） */
  private randomPassword(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    return Array.from({ length: 16 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  }

  /** 步骤 1: Chatgpt.com signin — 建立平台会话（NextAuth.js 流程） */
  private async chatgptSignin(
    client: HttpClient,
    email: string,
    deviceId: string,
  ): Promise<string> {
    // 1a. 获取认证提供商（建立初始会话 Cookie）
    this.logger.log('debug', 'chatgptSignin 1/3: 获取认证提供商')
    const providersRes = await client.request(`${BASE_URL}/api/auth/providers`, {
      headers: { 'accept': 'application/json', 'user-agent': DEFAULT_USER_AGENT },
    })
    if (!providersRes.ok) {
      throw new RegisterError({
        message: `获取认证提供商失败: HTTP ${providersRes.status}`,
        stage: 'signup_request',
        provider: 'chatgpt',
      })
    }

    // 1b. 获取 CSRF Token
    this.logger.log('debug', 'chatgptSignin 2/3: 获取 CSRF Token')
    const csrfRes = await client.request(`${BASE_URL}/api/auth/csrf`, {
      headers: { 'accept': 'application/json', 'user-agent': DEFAULT_USER_AGENT },
    })
    if (!csrfRes.ok) {
      throw new RegisterError({
        message: `获取 CSRF Token 失败: HTTP ${csrfRes.status}`,
        stage: 'signup_request',
        provider: 'chatgpt',
      })
    }
    const csrfData = await csrfRes.json() as { csrfToken?: string }
    const csrfToken = csrfData.csrfToken
    if (!csrfToken) {
      throw new RegisterError({
        message: 'CSRF Token 为空',
        stage: 'signup_request',
        provider: 'chatgpt',
      })
    }

    // 1c. 发起 signin
    this.logger.log('debug', 'chatgptSignin 3/3: 发起 signin')
    const params = new URLSearchParams({
      prompt: 'login',
      'ext-passkey-client-capabilities': '11111',
      'ext-oai-did': deviceId,
      'auth_session_logging_id': newUuid(),
      screen_hint: 'login_or_signup',
      login_hint: email,
    })
    const signinRes = await client.request(
      `${BASE_URL}/api/auth/signin/openai?${params.toString()}`,
      {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'content-type': 'application/x-www-form-urlencoded',
          'user-agent': DEFAULT_USER_AGENT,
          'origin': BASE_URL,
          'referer': `${BASE_URL}/`,
        },
        body: new URLSearchParams({
          callbackUrl: `${BASE_URL}/`,
          csrfToken,
          json: 'true',
        }).toString(),
      },
    )
    if (!signinRes.ok) {
      const body = await signinRes.text().catch(() => '')
      throw new RegisterError({
        message: `signin 失败: HTTP ${signinRes.status} - ${body.substring(0, 300)}`,
        stage: 'signup_request',
        provider: 'chatgpt',
      })
    }
    const signinData = await signinRes.json() as { url?: string }
    const authorizeUrl = signinData.url
    if (!authorizeUrl) {
      throw new RegisterError({
        message: '未获取到 authorize URL',
        stage: 'signup_request',
        provider: 'chatgpt',
      })
    }
    return authorizeUrl
  }

  /**
   * 步骤 2: OAuth authorize — 访问 signin 返回的授权 URL。
   *
   * 成功时返回 302 重定向到 /email-verification，OTP 自动发送。
   * 可能触发 Cloudflare challenge (403)，生产环境需通过浏览器池解决。
   */
  private async chatgptAuthorize(client: HttpClient, authorizeUrl: string, deviceId: string): Promise<void> {
    this.logger.log('debug', 'OAuth authorize 请求')

    const headers: Record<string, string> = {
      'accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'accept-language': 'zh-CN,zh;q=0.9',
      'user-agent': DEFAULT_USER_AGENT,
      'referer': `${BASE_URL}/`,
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

    this.logger.log('debug', 'OAuth authorize 响应', {
      status: response.status,
    })

    // 302 表示成功重定向到 /email-verification
    // 403 表示 Cloudflare challenge，需要浏览器池解决
    if (!response.ok && response.status !== 302) {
      const body = await response.text().catch(() => '')
      throw new RegisterError({
        message: response.status === 403
          ? `authorize 触发 Cloudflare challenge (403)，需通过浏览器池解决: ${body.substring(0, 200)}`
          : `authorize 失败: HTTP ${response.status} - ${body.substring(0, 300)}`,
        stage: 'signup_request',
        provider: 'chatgpt',
      })
    }
  }

  /**
   * 步骤 4: Validate OTP — 校验验证码。
   *
   * 需同时携带 openai-sentinel-token 和 openai-sentinel-so-token 请求头。
   * flow 标识为 "email_otp_validate"（基于抓包 200_POST email-otp/validate）。
   */
  private async validateOtp(
    client: HttpClient,
    code: string,
    deviceId: string,
    proxy?: string,
  ): Promise<void> {
    const headers = this.buildJsonHeaders(`${AUTH_BASE}/email-verification`)
    headers.set('oai-device-id', deviceId)
    headers.set('x-access-flow-invocation-id', newUuid())
    Object.entries(this.makeTraceHeaders()).forEach(([k, v]) => headers.set(k, v))

    // 获取 sentinel token（validate_otp 必须携带两个 sentinel 头）
    try {
      this.logger.log('debug', '请求 validate_otp sentinel token', { deviceId, flow: 'email_otp_validate' })
      const { sentinelHeaderValue, oaiScValue, soData, token } = await buildSentinelToken(
        deviceId,
        'email_otp_validate',
        proxy,
      )
      headers.set('openai-sentinel-token', sentinelHeaderValue)
      if (oaiScValue) {
        client.setCookie('oai-sc', oaiScValue)
      }
      // 生成 openai-sentinel-so-token 头
      const soTokenValue = buildSoTokenHeaderValue(soData, token, deviceId, 'email_otp_validate')
      if (soTokenValue) {
        headers.set('openai-sentinel-so-token', soTokenValue)
      }
      this.logger.log('debug', 'validate_otp sentinel token 获取成功', {
        hasSoToken: !!soTokenValue,
      })
    } catch (error) {
      this.logger.log('warn', 'validate_otp sentinel token 获取失败，继续尝试', {
        error: error instanceof Error ? error.message : String(error),
      })
    }

    const response = await client.request(
      `${AUTH_BASE}/api/accounts/email-otp/validate`,
      {
        method: 'POST',
        headers: Object.fromEntries(headers.entries()),
        body: JSON.stringify({ code }),
      },
    )

    if (!response.ok) {
      const body = await response.text().catch(() => '')
      throw new RegisterError({
        message: `validate_otp 失败: HTTP ${response.status} - ${body.substring(0, 300)}`,
        stage: 'verify_email',
        provider: 'chatgpt',
      })
    }
  }

  /**
   * 步骤 5: Create account — 返回 continue_url（NextAuth.js callback URL）。
   *
   * 需同时携带 openai-sentinel-token 和 openai-sentinel-so-token 请求头。
   * flow 标识为 "oauth_create_account"（基于抓包 226_POST create_account）。
   */
  private async createAccount(
    client: HttpClient,
    name: string,
    birthdate: string,
    deviceId: string,
    proxy?: string,
  ): Promise<string> {
    const headers = this.buildJsonHeaders(`${AUTH_BASE}/about-you`)
    headers.set('oai-device-id', deviceId)
    headers.set('x-access-flow-invocation-id', newUuid())
    Object.entries(this.makeTraceHeaders()).forEach(([k, v]) => headers.set(k, v))

    // 获取 sentinel token（create_account 必须携带两个 sentinel 头）
    try {
      this.logger.log('debug', '请求 create_account sentinel token', { deviceId, flow: 'oauth_create_account' })
      const { sentinelHeaderValue, oaiScValue, soData, token } = await buildSentinelToken(
        deviceId,
        'oauth_create_account',
        proxy,
      )
      headers.set('openai-sentinel-token', sentinelHeaderValue)
      if (oaiScValue) {
        client.setCookie('oai-sc', oaiScValue)
      }
      // 生成 openai-sentinel-so-token 头
      const soTokenValue = buildSoTokenHeaderValue(soData, token, deviceId, 'oauth_create_account')
      if (soTokenValue) {
        headers.set('openai-sentinel-so-token', soTokenValue)
      }
      this.logger.log('debug', 'create_account sentinel token 获取成功', {
        hasSoToken: !!soTokenValue,
      })
    } catch (error) {
      this.logger.log('warn', 'create_account sentinel token 获取失败，继续创建', {
        error: error instanceof Error ? error.message : String(error),
      })
    }

    const response = await client.request(
      `${AUTH_BASE}/api/accounts/create_account`,
      {
        method: 'POST',
        headers: Object.fromEntries(headers.entries()),
        body: JSON.stringify({ name, birthdate }),
      },
    )

    if (!response.ok && response.status !== 302) {
      const body = await response.text().catch(() => '')
      throw new RegisterError({
        message: `create_account 失败: HTTP ${response.status} - ${body.substring(0, 300)}`,
        stage: 'verify_email',
        provider: 'chatgpt',
      })
    }

    const data = await response.json() as { continue_url?: string; page?: { type?: string } }
    const continueUrl = data.continue_url ?? ''
    if (!continueUrl) {
      throw new RegisterError({
        message: `create_account 未返回 continue_url: ${JSON.stringify(data).substring(0, 300)}`,
        stage: 'verify_email',
        provider: 'chatgpt',
      })
    }
    return continueUrl
  }

  /** 步骤 6a: 访问回调 URL，设置 session cookie */
  private async handleCallback(client: HttpClient, callbackUrl: string): Promise<void> {
    this.logger.log('debug', '访问回调 URL', { url: callbackUrl.substring(0, 100) + '...' })

    const response = await client.request(callbackUrl, {
      headers: {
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
      },
    })

    if (!response.ok && response.status !== 302) {
      const body = await response.text().catch(() => '')
      throw new RegisterError({
        message: `回调失败: HTTP ${response.status} - ${body.substring(0, 300)}`,
        stage: 'verify_email',
        provider: 'chatgpt',
      })
    }

    this.logger.log('debug', '回调成功', {
      status: response.status,
      cookies: Object.fromEntries(client.getCookieSnapshot()),
    })
  }

  /** 步骤 6b: 获取 session token */
  private async getSession(client: HttpClient): Promise<{ access_token: string; refresh_token?: string; id_token?: string }> {
    const response = await client.request(`${BASE_URL}/api/auth/session`, {
      headers: {
        'accept': 'application/json',
        'user-agent': DEFAULT_USER_AGENT,
        'referer': `${BASE_URL}/`,
      },
    })

    if (!response.ok) {
      const body = await response.text().catch(() => '')
      throw new RegisterError({
        message: `获取 session 失败: HTTP ${response.status} - ${body.substring(0, 300)}`,
        stage: 'verify_email',
        provider: 'chatgpt',
      })
    }

    const data = await response.json() as Record<string, unknown>
    const accessToken = data.accessToken as string | undefined
    if (!accessToken) {
      throw new RegisterError({
        message: `session 中未找到 accessToken: ${JSON.stringify(data).substring(0, 300)}`,
        stage: 'verify_email',
        provider: 'chatgpt',
      })
    }

    this.logger.log('debug', '获取 session 成功', {
      accessTokenPrefix: accessToken.substring(0, 20) + '...',
      hasRefreshToken: !!data.refreshToken,
    })

    return {
      access_token: accessToken,
      refresh_token: data.refreshToken as string | undefined,
      id_token: data.idToken as string | undefined,
    }
  }

  /** 生成随机单名（对齐抓包: create_account 请求体 name 字段为单名格式） */
  private randomName(): string {
    const names = ['James', 'Robert', 'John', 'Michael', 'David', 'Mary', 'Emma', 'Olivia', 'Alex', 'Sam', 'Chris', 'Jordan', 'Taylor', 'Casey', 'Riley']
    return names[Math.floor(Math.random() * names.length)]
  }

  private randomBirthdate(): string {
    const year = 1996 + Math.floor(Math.random() * 11)
    const month = 1 + Math.floor(Math.random() * 12)
    const day = 1 + Math.floor(Math.random() * 28)
    return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  }
}

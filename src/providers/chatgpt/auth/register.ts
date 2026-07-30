import type { RegisterCapability, RegisterOptions, RegisterResult } from '../../../auth/index.js'
import { RegisterError } from '../../../core/errors.js'
import { newUuid } from '../../../utils/uuid.js'
import { generatePKCE } from '../utils/pkce.js'
import {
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
 * ChatGPT 注册能力实现 - 基于 platform OAuth 完整注册流程。
 *
 * 仅保留 platform.openai.com 的 OAuth 注册分支（registerType: 'platform'），
 * 该分支可明文获取 refresh_token，且其 access_token 同属 api.openai.com/v1 体系，
 * 可直接用于生图等能力（ctx.accessToken）。
 *
 * 7 步: authorize(PKCE + offline_access) → user/register(设密码) → email-otp/send
 * → 等待 OTP → validate_otp → create_account(取 continue_url 中的 code)
 * → /api/accounts/oauth/token 兑换。
 */
export class ChatGPTRegister extends ChatGPTAuthBase implements RegisterCapability {

  /** 注册入口：当前主分支仅支持 platform OAuth 完整注册 */
  async register(options: RegisterOptions): Promise<RegisterResult> {
    return this.registerPlatform(options)
  }

  /**
   * platform.openai.com OAuth 完整注册分支（registerType: 'platform'）。
   *
   * 对齐 examples/chatgpt/2026年6月13日/services/register/openai_register.py 的 PlatformRegistrar，
   * 7 步: authorize(PKCE + offline_access) → user/register(设密码) → email-otp/send → 等待 OTP
   * → validate_otp → create_account(取 continue_url 中的 code) → /api/accounts/oauth/token 兑换。
   *
   * refresh_token 是明文 JSON 字段，可直接落盘用于续期，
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
          message: `platform validate_otp 失败: HTTP ${valResp.status} - ${body.substring(0, 300)}`,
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

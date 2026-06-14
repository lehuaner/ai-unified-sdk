import type { RegisterCapability, RegisterOptions, RegisterResult } from '../../../auth/index.js'
import type { LogHandler } from '../../../core/config.js'
import { RegisterError } from '../../../core/errors.js'
import { HttpClient } from '../../../utils/http-client.js'
import { generatePKCE } from '../utils/pkce.js'
import { newUuid } from '../../../utils/uuid.js'
import {
  DEFAULT_USER_AGENT,
  DEFAULT_SEC_CH_UA,
  DEFAULT_SEC_CH_UA_MOBILE,
  DEFAULT_SEC_CH_UA_PLATFORM,
} from '../constants.js'

/** 日志优先级映射 */
const LOG_LEVELS: Record<string, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
  silent: 4,
}

/** Auth0 基础 URL */
const AUTH_BASE = 'https://auth.openai.com'

/** Platform OAuth 配置 */
const PLATFORM_BASE = 'https://platform.openai.com'
const PLATFORM_OAUTH_CLIENT_ID = 'app_2SKx67EdpoN0G6j64rFvigXD'
const PLATFORM_OAUTH_REDIRECT_URI = `${PLATFORM_BASE}/auth/callback`
const PLATFORM_OAUTH_AUDIENCE = 'https://api.openai.com/v1'
const PLATFORM_AUTH0_CLIENT = 'eyJuYW1lIjoiYXV0aDAtc3BhLWpzIiwidmVyc2lvbiI6IjEuMjEuMCJ9'

/** ChatGPT 注册能力实现 - 基于 Auth0 注册流程 */
export class ChatGPTRegister implements RegisterCapability {
  private proxy?: string
  private readonly _logHandler?: LogHandler
  private readonly _logLevel: string

  constructor(options?: { proxy?: string; logHandler?: LogHandler; logLevel?: string }) {
    this.proxy = options?.proxy
    this._logHandler = options?.logHandler
    this._logLevel = options?.logLevel ?? 'warn'
  }

  /** 内部日志 */
  private log(level: string, message: string, meta?: Record<string, unknown>): void {
    if (!this._logHandler) return
    const currentPriority = LOG_LEVELS[this._logLevel] ?? 2
    const msgPriority = LOG_LEVELS[level] ?? 0
    if (msgPriority < currentPriority) return
    this._logHandler(level, message, meta ?? {})
  }

  async register(options: RegisterOptions): Promise<RegisterResult> {
    const proxy = options.proxy ?? this.proxy
    const client = new HttpClient({ proxy, retry: { retries: 3, retryDelay: 'exponential' } })
    const deviceId = newUuid()

    // 预设设备 ID Cookie
    client.setCookie('oai-did', deviceId)

    const password = this.randomPassword()
    const [firstName, lastName] = this.randomName()
    const birthdate = this.randomBirthdate()

    try {
      const email = options.email
      this.log('info', '注册开始', { email, deviceId })

      // 1. 生成 PKCE
      this.log('debug', '步骤 1/8: 生成 PKCE')
      const pkce = await generatePKCE()
      this.log('debug', '步骤 1/8: PKCE 生成完成')

      // 2. Platform authorize - 发起 Auth0 授权（设置会话 Cookie）
      this.log('info', '步骤 2/8: 发起 Auth0 授权', { email })
      await this.platformAuthorize(client, email, pkce.codeChallenge, deviceId)
      this.log('info', '步骤 2/8: Auth0 授权成功')

      // 3. Register user - 提交注册（需要会话 Cookie）
      this.log('info', '步骤 3/8: 提交注册信息')
      await this.registerUser(client, email, password, deviceId)
      this.log('info', '步骤 3/8: 注册信息提交成功')

      // 4. Send OTP - 发送验证码
      this.log('info', '步骤 4/8: 发送邮箱验证码')
      await this.sendOtp(client, deviceId)
      this.log('info', '步骤 4/8: 验证码已发送')

      // 5. 等待验证码 - 由调用者提供
      this.log('info', '步骤 5/8: 等待用户输入验证码')
      const code = await options.waitForCode()
      if (!code) {
        throw new RegisterError({
          message: '未收到验证码',
          stage: 'wait_code',
          provider: 'chatgpt',
        })
      }
      this.log('info', '步骤 5/8: 收到验证码', { codeLength: code.length })

      // 6. Validate OTP - 校验验证码
      this.log('info', '步骤 6/8: 校验验证码')
      await this.validateOtp(client, code, deviceId)
      this.log('info', '步骤 6/8: 验证码校验通过')

      // 7. Create account - 创建账号资料
      this.log('info', '步骤 7/8: 创建账号资料', { name: `${firstName} ${lastName}`, birthdate })
      const authCode = await this.createAccount(
        client,
        `${firstName} ${lastName}`,
        birthdate,
        deviceId,
      )
      this.log('info', '步骤 7/8: 账号资料创建成功')

      // 8. Exchange tokens - 换取 token
      this.log('info', '步骤 8/8: 换取 access token')
      const tokens = await this.exchangeTokens(client, authCode, pkce.codeVerifier)
      this.log('info', '步骤 8/8: Token 换取成功')

      this.log('info', '注册完成', {
        email,
        accessTokenPrefix: (tokens.access_token ?? '').substring(0, 20) + '...',
        refreshTokenPrefix: (tokens.refresh_token ?? '').substring(0, 20) + '...',
      })

      return {
        email,
        password,
        accessToken: tokens.access_token ?? '',
        refreshToken: tokens.refresh_token ?? '',
        idToken: tokens.id_token ?? '',
        sourceType: 'web',
        createdAt: new Date().toISOString(),
      }
    } catch (error) {
      this.log('error', '注册失败', {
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

  /** 步骤 1: Platform authorize */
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

    const response = await client.request(
      `${AUTH_BASE}/api/accounts/authorize?${params.toString()}`,
      { headers: Object.fromEntries(headers.entries()) },
    )

    if (!response.ok && response.status !== 302) {
      const body = await response.text().catch(() => '')
      throw new RegisterError({
        message: `platform_authorize 失败: HTTP ${response.status} - ${body.substring(0, 300)}`,
        stage: 'signup_request',
        provider: 'chatgpt',
      })
    }
  }

  /** 步骤 2: Register user */
  private async registerUser(
    client: HttpClient,
    email: string,
    password: string,
    deviceId: string,
  ): Promise<void> {
    const headers = this.buildJsonHeaders(`${AUTH_BASE}/create-account/password`)
    headers.set('oai-device-id', deviceId)
    Object.entries(this.makeTraceHeaders()).forEach(([k, v]) => headers.set(k, v))

    const response = await client.request(
      `${AUTH_BASE}/api/accounts/user/register`,
      {
        method: 'POST',
        headers: Object.fromEntries(headers.entries()),
        body: JSON.stringify({ username: email, password }),
      },
    )

    if (!response.ok) {
      const body = await response.text().catch(() => '')
      throw new RegisterError({
        message: `user_register 失败: HTTP ${response.status} - ${body.substring(0, 300)}`,
        stage: 'signup_request',
        provider: 'chatgpt',
      })
    }
  }

  /** 步骤 3: Send OTP */
  private async sendOtp(client: HttpClient, deviceId: string): Promise<void> {
    const headers = this.buildNavigateHeaders(`${AUTH_BASE}/create-account/password`)
    headers.set('oai-device-id', deviceId)

    const response = await client.request(
      `${AUTH_BASE}/api/accounts/email-otp/send`,
      { headers: Object.fromEntries(headers.entries()) },
    )

    if (!response.ok && response.status !== 302) {
      const body = await response.text().catch(() => '')
      throw new RegisterError({
        message: `send_otp 失败: HTTP ${response.status} - ${body.substring(0, 300)}`,
        stage: 'wait_code',
        provider: 'chatgpt',
      })
    }
  }

  /** 步骤 4: Validate OTP */
  private async validateOtp(client: HttpClient, code: string, deviceId: string): Promise<void> {
    const headers = this.buildJsonHeaders(`${AUTH_BASE}/email-verification`)
    headers.set('oai-device-id', deviceId)
    Object.entries(this.makeTraceHeaders()).forEach(([k, v]) => headers.set(k, v))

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

  /** 步骤 5: Create account */
  private async createAccount(
    client: HttpClient,
    name: string,
    birthdate: string,
    deviceId: string,
  ): Promise<string> {
    const headers = this.buildJsonHeaders(`${AUTH_BASE}/about-you`)
    headers.set('oai-device-id', deviceId)
    Object.entries(this.makeTraceHeaders()).forEach(([k, v]) => headers.set(k, v))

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

    const data = await response.json() as { continue_url?: string }
    const continueUrl = data.continue_url ?? ''
    const authCode = this.extractAuthCode(continueUrl)
    if (!authCode) {
      throw new RegisterError({
        message: `create_account 未返回授权码: ${JSON.stringify(data).substring(0, 300)}`,
        stage: 'verify_email',
        provider: 'chatgpt',
      })
    }
    return authCode
  }

  /** 步骤 6: Exchange tokens */
  private async exchangeTokens(client: HttpClient, authCode: string, codeVerifier: string): Promise<Record<string, string>> {
    const headers = new Headers()
    headers.set('accept', '*/*')
    headers.set('accept-language', 'zh-CN,zh;q=0.9')
    headers.set('auth0-client', PLATFORM_AUTH0_CLIENT)
    headers.set('cache-control', 'no-cache')
    headers.set('content-type', 'application/json')
    headers.set('origin', PLATFORM_BASE)
    headers.set('pragma', 'no-cache')
    headers.set('referer', `${PLATFORM_BASE}/`)
    headers.set('sec-ch-ua', DEFAULT_SEC_CH_UA)
    headers.set('sec-ch-ua-mobile', DEFAULT_SEC_CH_UA_MOBILE)
    headers.set('sec-ch-ua-platform', DEFAULT_SEC_CH_UA_PLATFORM)
    headers.set('sec-fetch-dest', 'empty')
    headers.set('sec-fetch-mode', 'cors')
    headers.set('sec-fetch-site', 'same-site')
    headers.set('user-agent', DEFAULT_USER_AGENT)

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
      throw new RegisterError({
        message: `token 交换失败: HTTP ${response.status} - ${body.substring(0, 300)}`,
        stage: 'verify_email',
        provider: 'chatgpt',
      })
    }

    return await response.json() as Record<string, string>
  }

  /** 构造 JSON 请求头 */
  private buildJsonHeaders(referer: string): Headers {
    const headers = new Headers()
    headers.set('accept', 'application/json')
    headers.set('accept-encoding', 'gzip, deflate, br')
    headers.set('accept-language', 'en-US,en;q=0.9')
    headers.set('cache-control', 'no-cache')
    headers.set('connection', 'keep-alive')
    headers.set('content-type', 'application/json')
    headers.set('dnt', '1')
    headers.set('origin', AUTH_BASE)
    headers.set('priority', 'u=1, i')
    headers.set('sec-gpc', '1')
    headers.set('sec-ch-ua', DEFAULT_SEC_CH_UA)
    headers.set('sec-ch-ua-arch', '"x86_64"')
    headers.set('sec-ch-ua-bitness', '"64"')
    headers.set('sec-ch-ua-mobile', DEFAULT_SEC_CH_UA_MOBILE)
    headers.set('sec-ch-ua-model', '""')
    headers.set('sec-ch-ua-platform', DEFAULT_SEC_CH_UA_PLATFORM)
    headers.set('sec-ch-ua-platform-version', '"10.0.0"')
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
    headers.set('accept-encoding', 'gzip, deflate, br')
    headers.set('accept-language', 'en-US,en;q=0.9')
    headers.set('cache-control', 'max-age=0')
    headers.set('connection', 'keep-alive')
    headers.set('dnt', '1')
    headers.set('sec-gpc', '1')
    headers.set('sec-ch-ua', DEFAULT_SEC_CH_UA)
    headers.set('sec-ch-ua-arch', '"x86_64"')
    headers.set('sec-ch-ua-bitness', '"64"')
    headers.set('sec-ch-ua-mobile', DEFAULT_SEC_CH_UA_MOBILE)
    headers.set('sec-ch-ua-model', '""')
    headers.set('sec-ch-ua-platform', DEFAULT_SEC_CH_UA_PLATFORM)
    headers.set('sec-ch-ua-platform-version', '"10.0.0"')
    headers.set('sec-fetch-dest', 'document')
    headers.set('sec-fetch-mode', 'navigate')
    headers.set('sec-fetch-site', 'same-origin')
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

  private randomPassword(length = 16): string {
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const lower = 'abcdefghijklmnopqrstuvwxyz'
    const digits = '0123456789'
    const special = '!@#$%'
    const all = upper + lower + digits + special
    const required = [
      upper[Math.floor(Math.random() * upper.length)],
      lower[Math.floor(Math.random() * lower.length)],
      digits[Math.floor(Math.random() * digits.length)],
      special[Math.floor(Math.random() * special.length)],
    ]
    const rest = Array.from({ length: Math.max(0, length - 4) }, () =>
      all[Math.floor(Math.random() * all.length)]
    )
    const chars = [...required, ...rest]
    for (let i = chars.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [chars[i], chars[j]] = [chars[j], chars[i]]
    }
    return chars.join('')
  }

  private randomName(): [string, string] {
    const firstNames = ['James', 'Robert', 'John', 'Michael', 'David', 'Mary', 'Emma', 'Olivia']
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller']
    return [
      firstNames[Math.floor(Math.random() * firstNames.length)],
      lastNames[Math.floor(Math.random() * lastNames.length)],
    ]
  }

  private randomBirthdate(): string {
    const year = 1996 + Math.floor(Math.random() * 11)
    const month = 1 + Math.floor(Math.random() * 12)
    const day = 1 + Math.floor(Math.random() * 28)
    return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  }

  private randomToken(length: number): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
    return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  }
}

import type { OAuthLoginCapability, OAuthSession, OAuthTokens } from '../../../auth/index.js'
import { OAuthLoginError } from '../../../core/errors.js'
import { newUuid } from '../../../utils/uuid.js'
import { generatePKCE } from '../utils/pkce.js'
import { BASE_URL, AUTH0_TOKEN_URL, AUTH0_AUTHORIZE_URL, AUTH0_CLIENT_ID } from '../constants.js'
import { createLogger, type Logger, type LoggerOptions } from '../../../core/logger.js'
import { createProxyFetch } from '../../../utils/proxy-fetch.js'

export interface ChatGPTOAuthLoginOptions extends LoggerOptions {
  /** 代理 URL，如 'http://127.0.0.1:7890' */
  proxy?: string
}

export class ChatGPTOAuthLogin implements OAuthLoginCapability {
  private sessions = new Map<string, { codeVerifier: string; codeChallenge: string }>()
  private readonly logger: Logger
  private proxy?: string

  constructor(options?: ChatGPTOAuthLoginOptions) {
    this.proxy = options?.proxy
    this.logger = createLogger(options ?? {})
  }



  async start(options?: { emailHint?: string }): Promise<OAuthSession> {
    const pkce = await generatePKCE()
    const sessionId = newUuid()
    this.sessions.set(sessionId, { codeVerifier: pkce.codeVerifier, codeChallenge: pkce.codeChallenge })
    this.logger.log('debug', 'OAuth 登录会话创建', { sessionId, hasEmailHint: !!options?.emailHint })

    const params = new URLSearchParams({
      response_type: 'code',
      client_id: AUTH0_CLIENT_ID,
      redirect_uri: `${BASE_URL}/api/auth/callback/login-web`,
      scope: 'openid email profile',
      code_challenge: pkce.codeChallenge,
      code_challenge_method: 'S256',
      state: sessionId,
    })
    if (options?.emailHint) params.set('login_hint', options.emailHint)

    return {
      sessionId,
      authorizeUrl: `${AUTH0_AUTHORIZE_URL}?${params.toString()}`,
      expiresIn: 600,
      redirectUriPrefix: `${BASE_URL}/api/auth/callback/login-web`,
    }
  }

  async finish(sessionId: string, callbackUrl: string, proxy?: string): Promise<OAuthTokens> {
    const session = this.sessions.get(sessionId)
    if (!session) throw new OAuthLoginError({ message: '无效的 session ID', provider: 'chatgpt' })
    this.logger.log('debug', 'OAuth 登录完成回调', { sessionId })

    try {
      const url = new URL(callbackUrl)
      const code = url.searchParams.get('code')
      if (!code) throw new OAuthLoginError({ message: '回调 URL 中缺少 code 参数', provider: 'chatgpt' })

      const effectiveProxy = proxy ?? this.proxy
      const fetcher = effectiveProxy
        ? await createProxyFetch(effectiveProxy)
        : fetch

      const tokenResponse = await fetcher(AUTH0_TOKEN_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grant_type: 'authorization_code',
          code,
          redirect_uri: `${BASE_URL}/api/auth/callback/login-web`,
          code_verifier: session.codeVerifier,
          client_id: AUTH0_CLIENT_ID,
        }),
      })

      if (!tokenResponse.ok) {
        throw new OAuthLoginError({
          message: `Token 交换失败: HTTP ${tokenResponse.status}`,
          provider: 'chatgpt',
        })
      }

      const data = await tokenResponse.json() as { access_token?: string; refresh_token?: string; id_token?: string }
      this.logger.log('info', 'OAuth 登录成功', { hasAccessToken: !!data.access_token, hasRefreshToken: !!data.refresh_token })

      return {
        accessToken: data.access_token ?? '',
        refreshToken: data.refresh_token ?? '',
        idToken: data.id_token ?? '',
      }
    } catch (error) {
      this.logger.log('error', 'OAuth 登录失败', { error: error instanceof Error ? error.message : String(error) })
      if (error instanceof OAuthLoginError) throw error
      throw new OAuthLoginError({
        message: `OAuth 登录失败: ${error instanceof Error ? error.message : String(error)}`,
        provider: 'chatgpt',
        cause: error instanceof Error ? error : undefined,
      })
    } finally {
      // 无论成功或失败，都清理 session，避免 Map 无限增长（错误路径下也需删除）
      this.sessions.delete(sessionId)
    }
  }
}

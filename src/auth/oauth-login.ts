/** OAuth 登录能力接口 */
export interface OAuthLoginCapability {
  /** 启动 OAuth 会话，返回授权 URL 供用户打开 */
  start(options?: OAuthStartOptions): Promise<OAuthSession>
  /** 用户完成授权后，用 callback URL/code 换 token */
  finish(sessionId: string, callback: string): Promise<OAuthTokens>
}

/** OAuth 启动选项 */
export interface OAuthStartOptions {
  emailHint?: string
}

/** OAuth 会话 */
export interface OAuthSession {
  sessionId: string
  authorizeUrl: string
  expiresIn: number
  redirectUriPrefix: string
}

/** OAuth Token 三件套 */
export interface OAuthTokens {
  accessToken: string
  refreshToken: string
  idToken: string
}

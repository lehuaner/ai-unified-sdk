/** OAuth 登录能力接口 */
export interface OAuthLoginCapability {
  /**
   * 启动 OAuth 会话，返回授权 URL 供用户打开
   *
   * 注意：部分 Provider（如 ByteDance 即梦扫码登录）需要浏览器交互，
   * start() 仅返回登录页 URL，finish() 可能无法通过纯 HTTP 完成。
   */
  start(options?: OAuthStartOptions): Promise<OAuthSession>
  /**
   * 用户完成授权后，用 callback URL/code 换 token
   *
   * 注意：依赖浏览器交互的 Provider（如 ByteDance 即梦）可能不支持此方法，
   * 调用时会抛出 OAuthLoginError，应改用邮箱登录或浏览器自动化方案。
   *
   * @param proxy 可选代理覆盖，优先级: 方法参数 > 构造函数 > 直连
   */
  finish(sessionId: string, callbackUrl: string, proxy?: string): Promise<OAuthTokens>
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

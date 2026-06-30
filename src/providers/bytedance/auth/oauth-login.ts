import { createLogger, type Logger } from '../../../core/logger.js'
import { OAuthLoginError } from '../../../core/errors.js'
import type { OAuthLoginCapability, OAuthStartOptions, OAuthSession, OAuthTokens } from '../../../auth/oauth-login.js'
import type { ByteDanceConfig, ByteDanceOAuthOptions } from '../types.js'
import { JIMENG_AID } from '../constants.js'

/**
 * ByteDance 扫码登录实现（即梦 / Jimeng 平台）
 *
 * 实现 OAuthLoginCapability 接口。
 *
 * ByteDance 的扫码登录流程与标准 OAuth 不同：
 * - start() 返回登录页 URL，用户需在浏览器中打开并扫码
 * - finish() 在当前实现中不支持自动完成，需要浏览器交互
 *
 * 推荐使用邮箱登录（ByteDanceRegister）或手动提供 sessionid。
 */
export class ByteDanceOAuthLogin implements OAuthLoginCapability {
  private logger: Logger

  constructor(config: ByteDanceConfig) {
    this.logger = createLogger({
      logHandler: config.logHandler,
      logLevel: config.logLevel,
      environment: config.environment,
    })
  }

  /**
   * 启动扫码登录会话
   *
   * 返回即梦登录页 URL，用户需在浏览器中打开此地址并扫码完成登录。
   *
   * @param options - OAuthStartOptions（emailHint 可选）
   * @returns OAuthSession 包含登录页 URL 和会话信息
   */
  async start(options?: OAuthStartOptions): Promise<OAuthSession> {
    const loginUrl = `https://jimeng.jianying.com/passport/web/web_login`
      + `?account_sdk_source=web&aid=${JIMENG_AID}`
      + `&next=${encodeURIComponent('https://jimeng.jianying.com/ai-tool/third-party-callback')}`
      + `&platform_app_id=14942`

    if (options?.emailHint) {
      this.logger.log('info', `扫码登录提示邮箱: ${options.emailHint}`)
    }

    this.logger.log('info', `扫码登录 URL: ${loginUrl}`)

    return {
      sessionId: `bytedance-oauth-${Date.now()}`,
      authorizeUrl: loginUrl,
      expiresIn: 300,
      redirectUriPrefix: 'https://jimeng.jianying.com/ai-tool/third-party-callback',
    }
  }

  /**
   * 完成扫码登录，提取 Token
   *
   * ByteDance 扫码登录需要浏览器交互，无法通过纯 HTTP 回调完成。
   * 当前实现会抛出错误，建议使用邮箱登录（ByteDanceRegister）替代。
   *
   * @param sessionId - 会话 ID（由 start() 返回）
   * @param callback - 回调 URL 或认证码
   * @throws OAuthLoginError 始终抛出，因为需要浏览器交互
   */
  async finish(sessionId: string, _callback: string, _proxy?: string): Promise<OAuthTokens> {
    this.logger.log('warn', `finish() 被调用但 ByteDance 扫码登录需要浏览器交互，sessionId=${sessionId}`)

    throw new OAuthLoginError({
      message: '即梦扫码登录需要浏览器交互，请使用 ByteDanceRegister（邮箱登录）或手动提供 sessionid',
      provider: 'bytedance',
    })
  }

  /**
   * 使用浏览器进行扫码登录（高级方法）
   *
   * 本类不直接实现浏览器扫码流程。
   * 如需扫码登录，请使用 `ByteDanceQrLogin` 类（需注入 BrowserPool）：
   *
   * ```ts
   * const qrLogin = new ByteDanceQrLogin({ browserPool })
   * const session = await qrLogin.startQrLogin()
   * // 展示 session.qrImage 二维码
   * const tokens = await session.wait()
   * ```
   *
   * @param options - ByteDanceOAuthOptions（可选配置）
   * @returns Session ID
   * @throws OAuthLoginError 始终抛出，引导使用 ByteDanceQrLogin
   */
  async loginWithBrowser(_options?: ByteDanceOAuthOptions & { browserPool?: unknown }): Promise<string> {
    throw new OAuthLoginError({
      message: '请使用 ByteDanceQrLogin 类实现扫码登录（需注入 BrowserPool），或使用邮箱登录（ByteDanceRegister）',
      provider: 'bytedance',
    })
  }
}

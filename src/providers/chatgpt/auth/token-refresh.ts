import type { TokenRefreshCapability, TokenRefreshResult } from '../../../auth/index.js'
import { AuthenticationError } from '../../../core/errors.js'
import { createLogger, type Logger, type LoggerOptions } from '../../../core/logger.js'

export interface ChatGPTTokenRefreshOptions extends LoggerOptions {}

export class ChatGPTTokenRefresh implements TokenRefreshCapability {
  private static readonly AUTH0_TOKEN_URL = 'https://auth0.openai.com/oauth/token'
  private static readonly CLIENT_ID = 'DRivsnm2Mu42T3KOpqdtwB3NYviHYzwD'
  private static readonly MAX_RETRIES = 2
  private static readonly RETRY_DELAY_MS = 1000
  private readonly logger: Logger

  constructor(options?: ChatGPTTokenRefreshOptions) {
    this.logger = createLogger(options ?? {})
  }



  async refresh(refreshToken: string): Promise<TokenRefreshResult> {
    this.logger.log('debug', '开始刷新 token')
    return this.refreshWithRetry(refreshToken, ChatGPTTokenRefresh.MAX_RETRIES)
  }

  async refreshBatch(refreshTokens: string[]): Promise<TokenRefreshResult[]> {
    return Promise.all(refreshTokens.map(token => this.refresh(token)))
  }

  /** 带重试的刷新 */
  private async refreshWithRetry(refreshToken: string, retriesLeft: number): Promise<TokenRefreshResult> {
    try {
      const response = await fetch(ChatGPTTokenRefresh.AUTH0_TOKEN_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grant_type: 'refresh_token',
          refresh_token: refreshToken,
          client_id: ChatGPTTokenRefresh.CLIENT_ID,
        }),
      })

      if (!response.ok) {
        const errorBody = await response.text().catch(() => '')
        if (response.status === 400) {
          this.logger.log('warn', 'token 已失效', { status: response.status })
          return {
            accessToken: '',
            success: false,
            error: `token 已失效 (${response.status}): ${errorBody}`,
          }
        }
        if (response.status === 429 && retriesLeft > 0) {
          this.logger.log('warn', 'token 刷新限流，重试', { retriesLeft })
          await this.delay(ChatGPTTokenRefresh.RETRY_DELAY_MS * 2)
          return this.refreshWithRetry(refreshToken, retriesLeft - 1)
        }
        if (response.status >= 500 && retriesLeft > 0) {
          this.logger.log('warn', 'token 刷新服务端错误，重试', { status: response.status, retriesLeft })
          await this.delay(ChatGPTTokenRefresh.RETRY_DELAY_MS)
          return this.refreshWithRetry(refreshToken, retriesLeft - 1)
        }
        return {
          accessToken: '',
          success: false,
          error: `HTTP ${response.status}: ${errorBody}`,
        }
      }

      const data = await response.json() as {
        access_token?: string
        refresh_token?: string
        id_token?: string
        expires_in?: number
        token_type?: string
      }

      if (!data.access_token) {
        return {
          accessToken: '',
          success: false,
          error: '响应中缺少 access_token',
        }
      }

      return {
        accessToken: data.access_token,
        refreshToken: data.refresh_token,
        expiresIn: data.expires_in,
        success: true,
      }
    } catch (error) {
      this.logger.log('error', 'token 刷新网络错误', { error: error instanceof Error ? error.message : String(error), retriesLeft })
      if (retriesLeft > 0 && error instanceof TypeError) {
        // 网络错误可重试
        await this.delay(ChatGPTTokenRefresh.RETRY_DELAY_MS)
        return this.refreshWithRetry(refreshToken, retriesLeft - 1)
      }
      return {
        accessToken: '',
        success: false,
        error: error instanceof Error ? error.message : String(error),
      }
    }
  }

  /** 检查 JWT token 是否已过期 */
  static isTokenExpired(accessToken: string): boolean {
    try {
      const parts = accessToken.split('.')
      if (parts.length !== 3) return true
      const payload = JSON.parse(atob(parts[1])) as { exp?: number }
      if (!payload.exp) return false
      // 提前 60 秒判定过期
      return Date.now() / 1000 > payload.exp - 60
    } catch {
      return true
    }
  }

  /** 从 JWT token 中提取过期时间 */
  static getTokenExpiry(accessToken: string): Date | null {
    try {
      const parts = accessToken.split('.')
      if (parts.length !== 3) return null
      const payload = JSON.parse(atob(parts[1])) as { exp?: number }
      if (!payload.exp) return null
      return new Date(payload.exp * 1000)
    } catch {
      return null
    }
  }

  /** 从 JWT token 中提取 email */
  static getTokenEmail(accessToken: string): string | null {
    try {
      const parts = accessToken.split('.')
      if (parts.length !== 3) return null
      const payload = JSON.parse(atob(parts[1])) as { email?: string }
      return payload.email ?? null
    } catch {
      return null
    }
  }

  /** 自动刷新：如果 token 过期则刷新，否则返回原 token */
  async refreshIfExpired(accessToken: string, refreshToken: string): Promise<string> {
    if (!ChatGPTTokenRefresh.isTokenExpired(accessToken)) return accessToken
    const result = await this.refresh(refreshToken)
    if (!result.success) {
      this.logger.log('error', 'token 自动刷新失败', { error: result.error })
      throw new AuthenticationError({
        message: `Token 自动刷新失败: ${result.error ?? 'unknown'}`,
        authType: 'refresh_failed',
        provider: 'chatgpt',
      })
    }
    return result.accessToken
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }
}

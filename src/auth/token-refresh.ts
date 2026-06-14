/** Token 刷新能力接口 */
export interface TokenRefreshCapability {
  /** 刷新 access_token */
  refresh(refreshToken: string): Promise<TokenRefreshResult>
  /** 批量刷新 */
  refreshBatch(refreshTokens: string[]): Promise<TokenRefreshResult[]>
}

/** Token 刷新结果 */
export interface TokenRefreshResult {
  accessToken: string
  refreshToken?: string
  expiresIn?: number
  success: boolean
  error?: string
}

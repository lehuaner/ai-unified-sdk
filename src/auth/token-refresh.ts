/** Token 刷新能力接口 */
export interface TokenRefreshCapability {
  /**
   * 刷新 access_token
   *
   * @param proxy 可选代理覆盖，优先级: 方法参数 > 构造函数 > 直连
   */
  refresh(refreshToken: string, proxy?: string): Promise<TokenRefreshResult>
  /**
   * 批量刷新
   *
   * @param proxy 可选代理覆盖，优先级: 方法参数 > 构造函数 > 直连
   */
  refreshBatch(refreshTokens: string[], proxy?: string): Promise<TokenRefreshResult[]>
}

/** Token 刷新结果 */
export interface TokenRefreshResult {
  accessToken: string
  refreshToken?: string
  expiresIn?: number
  success: boolean
  error?: string
}

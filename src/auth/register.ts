/** 注册能力接口 */
export interface RegisterCapability {
  /** 执行完整注册流程，返回账号信息 */
  register(options: RegisterOptions): Promise<RegisterResult>
}

/** 注册分支类型 */
export type RegisterType = 'chatgpt' | 'platform'

/** 注册选项 */
export interface RegisterOptions {
  /** 注册邮箱地址 */
  email: string
  /** 验证码提供回调 - SDK 调用此函数获取验证码，调用者负责从邮箱中提取 */
  waitForCode: () => Promise<string>
  /** 代理 */
  proxy?: string
  /** 密码（部分 Provider 邮箱登录需要） */
  password?: string
  /**
   * 注册分支：
   * - `chatgpt`（默认）：chatgpt.com 网页端 OTP 注册，走 NextAuth，refreshToken 加密在 cookie 中（恒为空）
   * - `platform`：platform.openai.com OAuth 完整注册，自带 PKCE + offline_access scope，
   *   通过 /api/accounts/oauth/token 兑换，返回真实 refreshToken（与 accessToken 同属 api.openai.com/v1 体系，可直接用于生图）
   */
  registerType?: RegisterType
}

/** 注册结果 */
export interface RegisterResult {
  email: string
  /** 密码（passwordless 流程下为空，仅密码注册流程返回） */
  password?: string
  accessToken: string
  /**
   * Refresh Token（可选）。
   *
   * 浏览器注册流程（passwordless）走 NextAuth，refresh_token 被加密存储在
   * `__Secure-next-auth.session-token` cookie 中，不通过 `/api/auth/session` 端点暴露。
   * 仅 Auth0 `/oauth/token` 直接交换流程（密码登录）会返回 refresh_token。
   */
  refreshToken?: string
  /** ID Token（可选，同上） */
  idToken?: string
  sourceType: string
  createdAt: string
}

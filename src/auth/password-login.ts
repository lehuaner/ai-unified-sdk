/** 密码登录能力接口 */

/** 密码登录选项 */
export interface PasswordLoginOptions {
  /** 邮箱 */
  email: string
  /** 密码 */
  password: string
  /** 代理 */
  proxy?: string
  /** OTP 验证码提供回调 — 当密码验证后需要 OTP 时调用此函数获取验证码 */
  otpCodeProvider?: () => Promise<string>
  /** 推送认证通知回调 — 当需要用户在手机上确认登录时调用，返回后开始轮询等待确认 */
  pushAuthApprover?: () => Promise<void>
  /** 推送认证轮询超时时间（毫秒），默认 300000（5 分钟） */
  pushAuthTimeoutMs?: number
}

/** 密码登录结果 */
export interface PasswordLoginResult {
  /** 访问令牌 */
  accessToken: string
  /** 刷新令牌 */
  refreshToken: string
  /** ID 令牌 */
  idToken: string
  /** 登录来源 */
  sourceType: 'password' | 'password+otp' | 'password+push'
  /** 邮箱 */
  email: string
}

/** 密码登录能力接口 */
export interface PasswordLoginCapability {
  /** 使用邮箱+密码登录 */
  login(options: PasswordLoginOptions): Promise<PasswordLoginResult>
}

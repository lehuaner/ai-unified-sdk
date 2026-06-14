/** OTP 邮箱验证码登录能力接口 */

/** OTP 登录选项 */
export interface OtpLoginOptions {
  /** 邮箱 */
  email: string
  /** OTP 验证码提供回调 — SDK 发起登录后会等待邮箱收到验证码，调用此函数获取 */
  otpCodeProvider: () => Promise<string>
  /** 代理 */
  proxy?: string
}

/** OTP 登录结果 */
export interface OtpLoginResult {
  /** 访问令牌 */
  accessToken: string
  /** 刷新令牌（直接 OTP 登录走 chatgpt.com NextAuth 流程时可能为空） */
  refreshToken?: string
  /** ID 令牌（直接 OTP 登录走 chatgpt.com NextAuth 流程时可能为空） */
  idToken?: string
  /** 登录来源 */
  sourceType: 'otp'
  /** 邮箱 */
  email: string
}

/** OTP 邮箱验证码登录能力接口 */
export interface OtpLoginCapability {
  /** 使用邮箱+OTP验证码登录 */
  loginWithOtp(options: OtpLoginOptions): Promise<OtpLoginResult>
}

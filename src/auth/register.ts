/** 注册能力接口 */
export interface RegisterCapability {
  /** 执行完整注册流程，返回账号信息 */
  register(options: RegisterOptions): Promise<RegisterResult>
}

/** 注册选项 */
export interface RegisterOptions {
  /** 注册邮箱地址 */
  email: string
  /** 验证码提供回调 - SDK 调用此函数获取验证码，调用者负责从邮箱中提取 */
  waitForCode: () => Promise<string>
  /** 代理 */
  proxy?: string
  /** 密码（部分 Provider 如 ByteDance Dreamina 邮箱登录需要） */
  password?: string
}

/** 注册结果 */
export interface RegisterResult {
  email: string
  password: string
  accessToken: string
  refreshToken: string
  idToken: string
  sourceType: string
  createdAt: string
}

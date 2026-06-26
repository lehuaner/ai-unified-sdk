/**
 * 二维码登录接口定义
 *
 * 适用于即梦等需要扫码登录的平台。
 * 海外站（Dreamina）仅支持邮箱登录，不使用此接口。
 */

/** 二维码登录状态 */
export type QrLoginStatus =
  | 'waiting'    // 等待扫码
  | 'scanned'    // 已扫码，等待确认
  | 'confirmed'  // 已确认登录
  | 'expired'    // 二维码已过期
  | 'cancelled'  // 已取消
  | 'error'      // 异常

/** 二维码登录凭证 */
export interface QrLoginTokens {
  /** session cookies（如 sessionid、sid_tt 等） */
  sessionCookies: Record<string, string>
}

/** 二维码登录会话 */
export interface QrLoginSession {
  /** 会话 ID */
  readonly sessionId: string
  /** 二维码图片（base64 data URI，可直接用于 <img src>） */
  readonly qrImage: string
  /** 二维码原始内容 URL（用于自行渲染或转发） */
  readonly qrUrl: string
  /** 二维码过期时间戳（毫秒） */
  readonly expireAt: number

  /** 获取当前扫码状态（单次查询，不阻塞） */
  getStatus(): Promise<QrLoginStatus>
  /** 阻塞等待扫码完成，返回登录凭证（超时则 reject） */
  wait(timeoutMs?: number): Promise<QrLoginTokens>
  /** 取消登录会话 */
  cancel(): Promise<void>
}

/** 二维码登录能力接口 */
export interface QrLoginCapability {
  /** 启动扫码登录，返回二维码会话 */
  startQrLogin(): Promise<QrLoginSession>
}

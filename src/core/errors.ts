import type { TaskStatus } from './task.js'

/** SDK 统一错误基类 */
export class AISDKError extends Error {
  readonly code: string
  provider?: string
  capability?: string
  traceId?: string
  readonly cause?: Error

  constructor(options: {
    message: string
    code: string
    provider?: string
    capability?: string
    traceId?: string
    cause?: Error
  }) {
    super(options.message)
    this.code = options.code
    this.provider = options.provider
    this.capability = options.capability
    this.traceId = options.traceId
    this.cause = options.cause
  }
}

/** 能力不支持错误 */
export class CapabilityNotSupportedError extends AISDKError {
  constructor(provider: string, capability: string) {
    super({
      message: `Provider "${provider}" does not support capability "${capability}"`,
      code: 'CAPABILITY_NOT_SUPPORTED',
      provider,
      capability,
    })
  }
}

/** 认证错误 */
export class AuthenticationError extends AISDKError {
  readonly authType: 'token_expired' | 'token_revoked' | 'captcha_required' | 'account_banned' | 'refresh_failed' | 'password_login_failed' | 'authorize_error' | 'authorize_failed' | 'unsupported_region' | 'invalid_password' | 'invalid_state' | 'need_verification_code' | 'need_push_auth' | 'invalid_push_auth_url' | 'push_auth_denied' | 'push_auth_timeout' | 'push_auth_validate_failed' | 'no_auth_code' | 'token_exchange_failed' | 'qr_login_failed' | 'qr_timeout'

  constructor(options: {
    message: string
    authType: 'token_expired' | 'token_revoked' | 'captcha_required' | 'account_banned' | 'refresh_failed' | 'password_login_failed' | 'authorize_error' | 'authorize_failed' | 'unsupported_region' | 'invalid_password' | 'invalid_state' | 'need_verification_code' | 'need_push_auth' | 'invalid_push_auth_url' | 'push_auth_denied' | 'push_auth_timeout' | 'push_auth_validate_failed' | 'no_auth_code' | 'token_exchange_failed' | 'qr_login_failed' | 'qr_timeout'
    provider: string
    traceId?: string
  }) {
    super({
      message: options.message,
      code: `AUTH_${options.authType.toUpperCase()}`,
      provider: options.provider,
      traceId: options.traceId,
    })
    this.authType = options.authType
  }
}

/** 网络错误 */
export class NetworkError extends AISDKError {
  readonly retryable: boolean

  constructor(options: {
    message: string
    retryable: boolean
    provider?: string
    traceId?: string
    cause?: Error
  }) {
    super({
      message: options.message,
      code: options.retryable ? 'NETWORK_TEMPORARY' : 'NETWORK_PERMANENT',
      provider: options.provider,
      traceId: options.traceId,
      cause: options.cause,
    })
    this.retryable = options.retryable
  }
}

/** 内容策略违规错误 */
export class ContentPolicyError extends AISDKError {
  constructor(options: { message: string; provider?: string; traceId?: string }) {
    super({
      message: options.message,
      code: 'CONTENT_POLICY_VIOLATION',
      provider: options.provider,
      traceId: options.traceId,
    })
  }
}

/** 任务错误 */
export class TaskError extends AISDKError {
  readonly taskId?: string
  readonly taskStatus?: TaskStatus

  constructor(options: {
    message: string
    code: string
    taskId?: string
    taskStatus?: TaskStatus
    provider?: string
    traceId?: string
  }) {
    super({
      message: options.message,
      code: options.code,
      provider: options.provider,
      traceId: options.traceId,
    })
    this.taskId = options.taskId
    this.taskStatus = options.taskStatus
  }
}

/** 请求参数错误 */
export class InvalidRequestError extends AISDKError {
  constructor(options: { message: string; provider?: string; capability?: string }) {
    super({
      message: options.message,
      code: 'INVALID_REQUEST',
      provider: options.provider,
      capability: options.capability,
    })
  }
}

/** 文件/图片校验错误 */
export class FileValidationError extends AISDKError {
  constructor(options: { message: string; provider?: string }) {
    super({
      message: options.message,
      code: 'FILE_VALIDATION_ERROR',
      provider: options.provider,
    })
  }
}

/** 注册错误 */
export class RegisterError extends AISDKError {
  readonly stage?: string

  constructor(options: { message: string; stage?: string; provider?: string; cause?: Error }) {
    super({
      message: options.message,
      code: 'REGISTER_ERROR',
      provider: options.provider,
      cause: options.cause,
    })
    this.stage = options.stage
  }
}

/** OAuth 登录错误 */
export class OAuthLoginError extends AISDKError {
  constructor(options: { message: string; provider?: string; cause?: Error }) {
    super({
      message: options.message,
      code: 'OAUTH_LOGIN_ERROR',
      provider: options.provider,
      cause: options.cause,
    })
  }
}

/** 轮询超时错误 — 附带最后一次 conversation JSON 作为回退数据 */
export class PollTimeoutError extends AISDKError {
  /** 超时前最后一次获取的 conversation 完整 JSON */
  readonly conversationJson: Record<string, unknown> | null
  /** 轮询的 conversationId */
  readonly conversationId: string
  /** 已等待的秒数 */
  readonly waitedSecs: number

  constructor(options: {
    message: string
    conversationId: string
    waitedSecs: number
    conversationJson?: Record<string, unknown>
    provider?: string
    code?: string
  }) {
    super({
      message: options.message,
      code: options.code ?? 'POLL_TIMEOUT',
      provider: options.provider,
    })
    this.conversationId = options.conversationId
    this.waitedSecs = options.waitedSecs
    this.conversationJson = options.conversationJson ?? null
  }
}

/** 任务已完成但未产出预期结果 — ChatGPT 返回了纯文本而非图片/文件 */
export class TaskCompletedNoResultError extends AISDKError {
  /** 超时前最后一次获取的 conversation 完整 JSON */
  readonly conversationJson: Record<string, unknown> | null
  /** 轮询的 conversationId */
  readonly conversationId: string
  /** assistant 最终文本回复 */
  readonly assistantText: string
  /** assistant 消息的 content_type */
  readonly assistantContentType: string

  constructor(options: {
    message: string
    conversationId: string
    assistantText: string
    assistantContentType: string
    conversationJson?: Record<string, unknown>
    provider?: string
    code?: string
  }) {
    super({
      message: options.message,
      code: options.code ?? 'TASK_COMPLETED_NO_RESULT',
      provider: options.provider,
    })
    this.conversationId = options.conversationId
    this.assistantText = options.assistantText
    this.assistantContentType = options.assistantContentType
    this.conversationJson = options.conversationJson ?? null
  }
}



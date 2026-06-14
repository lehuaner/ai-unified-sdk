import { AISDKError, ContentPolicyError, AuthenticationError, NetworkError } from '../../../core/errors.js'

/** 生成 OpenAI 兼容的错误响应 */
export function toOpenAIError(error: Error): Record<string, unknown> {
  if (error instanceof ContentPolicyError) {
    return {
      error: {
        message: error.message,
        type: 'invalid_request_error',
        code: 'content_policy_violation',
      },
    }
  }
  if (error instanceof AuthenticationError) {
    return {
      error: {
        message: error.message,
        type: 'authentication_error',
        code: error.code,
      },
    }
  }
  if (error instanceof NetworkError) {
    return {
      error: {
        message: error.message,
        type: 'server_error',
        code: error.retryable ? 'temporary_error' : 'permanent_error',
      },
    }
  }
  if (error instanceof AISDKError) {
    return {
      error: {
        message: error.message,
        type: 'server_error',
        code: error.code,
      },
    }
  }
  return {
    error: {
      message: error.message,
      type: 'server_error',
      code: 'unknown_error',
    },
  }
}

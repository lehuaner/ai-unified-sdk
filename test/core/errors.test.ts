import { describe, it, expect } from 'vitest'
import {
  AISDKError,
  CapabilityNotSupportedError,
  AuthenticationError,
  NetworkError,
  ContentPolicyError,
  TaskError,
} from '../../src/core/errors'

describe('Errors', () => {
  it('AISDKError 应包含所有字段', () => {
    const error = new AISDKError({
      message: 'test error',
      code: 'TEST_ERROR',
      provider: 'chatgpt',
      capability: 'text-to-text',
      traceId: 'trace-123',
    })
    expect(error.message).toBe('test error')
    expect(error.code).toBe('TEST_ERROR')
    expect(error.provider).toBe('chatgpt')
    expect(error.capability).toBe('text-to-text')
    expect(error.traceId).toBe('trace-123')
    expect(error).toBeInstanceOf(Error)
    expect(error).toBeInstanceOf(AISDKError)
  })

  it('CapabilityNotSupportedError 应正确构造', () => {
    const error = new CapabilityNotSupportedError('chatgpt', 'text-to-video')
    expect(error.code).toBe('CAPABILITY_NOT_SUPPORTED')
    expect(error.provider).toBe('chatgpt')
    expect(error.capability).toBe('text-to-video')
    expect(error.message).toContain('chatgpt')
    expect(error.message).toContain('text-to-video')
  })

  it('AuthenticationError 应包含 authType', () => {
    const error = new AuthenticationError({
      message: 'token expired',
      authType: 'token_expired',
      provider: 'chatgpt',
    })
    expect(error.authType).toBe('token_expired')
    expect(error.code).toBe('AUTH_TOKEN_EXPIRED')
  })

  it('NetworkError 应区分可重试', () => {
    const retryable = new NetworkError({ message: 'timeout', retryable: true, provider: 'chatgpt' })
    const permanent = new NetworkError({ message: 'not found', retryable: false, provider: 'chatgpt' })
    expect(retryable.retryable).toBe(true)
    expect(retryable.code).toBe('NETWORK_TEMPORARY')
    expect(permanent.retryable).toBe(false)
    expect(permanent.code).toBe('NETWORK_PERMANENT')
  })

  it('ContentPolicyError 应正确构造', () => {
    const error = new ContentPolicyError({ message: 'blocked', provider: 'chatgpt' })
    expect(error.code).toBe('CONTENT_POLICY_VIOLATION')
  })

  it('TaskError 应包含 taskId 和 taskStatus', () => {
    const error = new TaskError({
      message: 'task failed',
      code: 'TASK_FAILED',
      taskId: 'task-123',
      taskStatus: 'failed',
      provider: 'chatgpt',
    })
    expect(error.taskId).toBe('task-123')
    expect(error.taskStatus).toBe('failed')
  })


})

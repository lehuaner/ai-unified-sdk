import { describe, it, expect } from 'vitest'
import { createRequestContext } from '../../src/core/context'
import { DEFAULT_CONFIG } from '../../src/core/config'

describe('RequestContext', () => {
  it('createRequestContext 应生成完整上下文', () => {
    const ctx = createRequestContext('chatgpt', 'text-to-text', DEFAULT_CONFIG)
    expect(ctx.provider).toBe('chatgpt')
    expect(ctx.capability).toBe('text-to-text')
    expect(ctx.traceId).toBeTruthy()
    expect(ctx.requestId).toBeTruthy()
    expect(ctx.startTime).toBeLessThanOrEqual(Date.now())
    expect(ctx.config).toBe(DEFAULT_CONFIG)
  })

  it('createRequestContext 应支持自定义 traceId', () => {
    const ctx = createRequestContext('chatgpt', 'text-to-text', DEFAULT_CONFIG, 'my-trace')
    expect(ctx.traceId).toBe('my-trace')
  })
})

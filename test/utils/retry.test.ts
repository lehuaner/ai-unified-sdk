import { describe, it, expect } from 'vitest'
import { retry } from '../../src/utils/retry'

describe('Retry', () => {
  it('retry 应在成功时直接返回', async () => {
    const result = await retry(() => Promise.resolve('ok'))
    expect(result).toBe('ok')
  })

  it('retry 应在重试后成功', async () => {
    let attempt = 0
    const result = await retry(
      () => {
        attempt++
        if (attempt < 3) throw new Error('not yet')
        return Promise.resolve('ok')
      },
      { maxRetries: 3, delay: 10, backoff: false },
    )
    expect(result).toBe('ok')
    expect(attempt).toBe(3)
  })

  it('retry 应在超过重试次数后抛出', async () => {
    await expect(
      retry(() => { throw new Error('always fail') }, { maxRetries: 2, delay: 10 }),
    ).rejects.toThrow('always fail')
  })
})

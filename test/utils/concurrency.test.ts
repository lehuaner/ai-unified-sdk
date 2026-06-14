import { describe, it, expect } from 'vitest'
import { pLimit, pMap } from '../../src/utils/concurrency'

describe('Concurrency', () => {
  it('pLimit 应限制并发数', async () => {
    const limit = pLimit(2)
    let active = 0
    let maxActive = 0
    const tasks = Array.from({ length: 10 }, () =>
      limit.run(async () => {
        active++
        maxActive = Math.max(maxActive, active)
        await new Promise(r => setTimeout(r, 50))
        active--
      }),
    )
    await Promise.all(tasks)
    expect(maxActive).toBeLessThanOrEqual(2)
  })

  it('pMap 应并发映射', async () => {
    const items = [1, 2, 3, 4, 5]
    const results = await pMap(items, async (item) => item * 2, 2)
    expect(results).toEqual([2, 4, 6, 8, 10])
  })
})

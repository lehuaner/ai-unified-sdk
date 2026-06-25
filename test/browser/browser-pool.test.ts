import { describe, it, expect } from 'vitest'
import { BrowserPool, DEFAULT_CHROME_ARGS } from '../../src/browser/browser-pool.js'
import { BrowserPoolError } from '../../src/browser/errors.js'

describe('BrowserPool 逻辑测试（不启动真实浏览器）', () => {
  it('应能创建 BrowserPool 实例', async () => {
    const pool = new BrowserPool({ maxConcurrency: 2, idleTimeout: 0 })
    expect(pool).toBeInstanceOf(BrowserPool)
    expect(pool.isAlive()).toBe(true)
    await pool.close()
  })

  it('应能导出 DEFAULT_CHROME_ARGS 常量', () => {
    expect(Array.isArray(DEFAULT_CHROME_ARGS)).toBe(true)
    expect(DEFAULT_CHROME_ARGS.length).toBeGreaterThan(0)
    expect(DEFAULT_CHROME_ARGS).toContain('--no-sandbox')
    expect(DEFAULT_CHROME_ARGS).toContain('--disable-blink-features=AutomationControlled')
    expect(DEFAULT_CHROME_ARGS).toContain('--window-size=1920,1080')
  })

  it('close 方法应能在未启动浏览器时安全调用', async () => {
    const pool = new BrowserPool({ idleTimeout: 0 })
    // 未调用 start/acquirePage，直接 close 应安全
    await expect(pool.close()).resolves.toBeUndefined()
    expect(pool.isAlive()).toBe(false)
  })

  it('应能正确处理 acquirePage 超时', async () => {
    // maxConcurrency=0 使信号量始终为 0，acquirePage 无法获取信号量而超时
    // idleTimeout=0 避免空闲定时器副作用，且不触发真实浏览器启动
    const pool = new BrowserPool({ maxConcurrency: 0, idleTimeout: 0 })

    await expect(pool.acquirePage(100)).rejects.toMatchObject({
      code: 'BROWSER_ACQUIRE_TIMEOUT',
    })

    await pool.close()
    expect(pool.isAlive()).toBe(false)
  })

  it('关闭后再 acquirePage 应抛出 BROWSER_CLOSED 错误', async () => {
    const pool = new BrowserPool({ idleTimeout: 0 })
    await pool.close()

    await expect(pool.acquirePage(100)).rejects.toMatchObject({
      code: 'BROWSER_CLOSED',
    })
  })
})

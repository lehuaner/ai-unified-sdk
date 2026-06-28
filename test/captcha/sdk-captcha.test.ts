/**
 * AISDK 验证码集成测试
 *
 * 验证 AISDK 的 browserPool / bytedanceCaptcha 懒初始化、实例共享与 close 行为。
 * 仅测试属性访问与类型正确性，不触发真实浏览器启动。
 *
 * 注意：AISDK 构造函数内部会访问 this.chatgpt / this.runninghub 初始化统一路由器，
 * 因此需注册最小化 provider 配置避免抛出 "Provider 未注册"。
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { AISDK } from '../../src/sdk.js'
import { BrowserPool } from '../../src/browser/browser-pool.js'
import { ByteDanceCaptcha } from '../../src/providers/bytedance/captcha/bytedance-captcha.js'

describe('AISDK 验证码集成', () => {
  let sdk: AISDK

  beforeEach(() => {
    sdk = new AISDK({
      providers: {
        // 最小化 provider 配置，仅满足构造函数内部路由器初始化
        chatgpt: {},
        runninghub: { apiKey: 'test-key' },
      },
    })
  })

  afterEach(async () => {
    await sdk.close().catch(() => {})
    vi.restoreAllMocks()
  })

  it('AISDK 实例应能懒初始化 browserPool', () => {
    // 初始状态 browserPool 尚未创建
    expect((sdk as any)._browserPool).toBeNull()

    const pool = sdk.browserPool
    expect(pool).toBeInstanceOf(BrowserPool)
    // 访问后应缓存同一实例
    expect((sdk as any)._browserPool).toBe(pool)
    expect(sdk.browserPool).toBe(pool)
  })

  it('AISDK 实例应能懒初始化 bytedanceCaptcha（共享 browserPool）', () => {
    expect((sdk as any)._bytedanceCaptcha).toBeNull()

    // 访问 bytedanceCaptcha 会触发 browserPool 的初始化
    const captcha = sdk.bytedanceCaptcha
    expect(captcha).toBeInstanceOf(ByteDanceCaptcha)
    // browserPool 应已被初始化（说明 bytedanceCaptcha 复用了它）
    expect((sdk as any)._browserPool).not.toBeNull()
    // 重复访问应返回同一实例
    expect(sdk.bytedanceCaptcha).toBe(captcha)
  })

  it('bytedanceCaptcha 应与 browserPool 共享同一实例', async () => {
    const pool = sdk.browserPool
    // mock pool.close，避免真实关闭逻辑影响后续断言
    const closeSpy = vi.spyOn(pool, 'close').mockResolvedValue(undefined)

    const captcha = sdk.bytedanceCaptcha
    // captcha 内部持有 sdk.browserPool 同一引用，close 会委托给 pool.close
    await captcha.close()
    expect(closeSpy).toHaveBeenCalledTimes(1)
  })

  it('close 方法应能关闭 browserPool', async () => {
    const pool = sdk.browserPool
    const closeSpy = vi.spyOn(pool, 'close')

    await sdk.close()

    expect(closeSpy).toHaveBeenCalledTimes(1)
    // close 后内部 browserPool 引用应被清空
    expect((sdk as any)._browserPool).toBeNull()
    // bytedanceCaptcha 引用也应被清空
    expect((sdk as any)._bytedanceCaptcha).toBeNull()
  })

  it('close 后再访问 browserPool 应创建新实例', async () => {
    const pool1 = sdk.browserPool
    await sdk.close()

    const pool2 = sdk.browserPool
    expect(pool2).not.toBe(pool1)
    expect(pool2).toBeInstanceOf(BrowserPool)
  })
})

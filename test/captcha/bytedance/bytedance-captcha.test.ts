/**
 * ByteDanceCaptcha 单元测试
 *
 * 使用 MockBrowserPool 避免启动真实浏览器，通过 mock CaptchaEngine.solve
 * 验证 ByteDanceCaptcha 的委托逻辑与适配器流程编排。
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { ByteDanceCaptcha } from '../../../src/providers/bytedance/captcha/bytedance-captcha.js'
import { CaptchaEngine, type CaptchaParams } from '../../../src/providers/bytedance/captcha/captcha-engine.js'
import type { BaseAdapter } from '../../../src/providers/bytedance/captcha/adapters/base-adapter.js'
import { MockBrowserPool } from '../../helpers/index.js'

describe('ByteDanceCaptcha', () => {
  let mockPool: MockBrowserPool
  let solveSpy: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    mockPool = new MockBrowserPool()
    // mock 引擎的 solve，避免触发真实浏览器导航
    solveSpy = vi.spyOn(CaptchaEngine.prototype, 'solve').mockResolvedValue({
      success: true,
      message: '验证通过',
      verify_response: { code: 200 },
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('应能创建 ByteDanceCaptcha 实例（传入 MockBrowserPool）', () => {
    const captcha = new ByteDanceCaptcha({ browserPool: mockPool as any })
    expect(captcha).toBeInstanceOf(ByteDanceCaptcha)
  })

  it('solve 方法应能委托给 CaptchaEngine', async () => {
    const captcha = new ByteDanceCaptcha({ browserPool: mockPool as any })
    const params: CaptchaParams = {
      detail: 'test-detail',
      fp: 'test-fp',
      verify_ticket: 'test-ticket',
      server_sdk_env: '{"idc":"lq","region":"CN","server_type":"passport"}',
    }

    const result = await captcha.solve(params)

    expect(solveSpy).toHaveBeenCalledTimes(1)
    expect(solveSpy).toHaveBeenCalledWith(params)
    expect(result.success).toBe(true)
    expect(result.message).toBe('验证通过')
  })

  describe('solveWithAdapter', () => {
    it('triggerCaptcha 返回 _skip_captcha 时应直接返回成功', async () => {
      const mockAdapter = {
        triggerCaptcha: vi.fn().mockResolvedValue({
          _skip_captcha: true,
          _message: '无需验证码',
        }),
        onVerified: vi.fn(),
      } as unknown as BaseAdapter

      const captcha = new ByteDanceCaptcha({ browserPool: mockPool as any })
      const result = await captcha.solveWithAdapter(mockAdapter, { phone: '13800138000' })

      expect(result.success).toBe(true)
      expect(result.message).toBe('无需验证码')
      // 跳过验证码时不应调用引擎解决
      expect(solveSpy).not.toHaveBeenCalled()
      // 也不应调用验证后回调
      expect((mockAdapter as any).onVerified).not.toHaveBeenCalled()
    })

    it('triggerCaptcha 返回正常参数时应调用 engine.solve 并执行回调', async () => {
      const onVerifiedSpy = vi.fn().mockResolvedValue({
        success: true,
        message: '短信已发送',
      })
      const mockAdapter = {
        triggerCaptcha: vi.fn().mockResolvedValue({
          detail: 'test-detail',
          fp: 'test-fp',
          verify_ticket: 'test-ticket',
          server_sdk_env: '{"idc":"lq"}',
        }),
        onVerified: onVerifiedSpy,
      } as unknown as BaseAdapter

      const captcha = new ByteDanceCaptcha({ browserPool: mockPool as any })
      const result = await captcha.solveWithAdapter(mockAdapter, { phone: '13800138000' })

      // 应调用引擎解决滑块
      expect(solveSpy).toHaveBeenCalledTimes(1)
      // 应调用验证后回调
      expect(onVerifiedSpy).toHaveBeenCalledTimes(1)
      expect(result.success).toBe(true)
      expect(result.message).toBe('短信已发送')
    })

    it('skipCallback 为 true 时应跳过验证后回调', async () => {
      const onVerifiedSpy = vi.fn().mockResolvedValue({
        success: true,
        message: '不应被调用',
      })
      const mockAdapter = {
        triggerCaptcha: vi.fn().mockResolvedValue({
          detail: 'test-detail',
          fp: 'test-fp',
          verify_ticket: 'test-ticket',
          server_sdk_env: '{"idc":"lq"}',
        }),
        onVerified: onVerifiedSpy,
      } as unknown as BaseAdapter

      const captcha = new ByteDanceCaptcha({ browserPool: mockPool as any })
      const result = await captcha.solveWithAdapter(mockAdapter, { phone: '13800138000' }, { skipCallback: true })

      expect(solveSpy).toHaveBeenCalledTimes(1)
      expect(onVerifiedSpy).not.toHaveBeenCalled()
      expect(result.success).toBe(true)
      expect(result.message).toBe('验证通过（跳过回调）')
    })
  })

  it('close 方法应能调用 browserPool.close', async () => {
    const closeSpy = vi.spyOn(mockPool, 'close').mockResolvedValue(undefined)
    const captcha = new ByteDanceCaptcha({ browserPool: mockPool as any })

    await captcha.close()

    expect(closeSpy).toHaveBeenCalledTimes(1)
  })
})

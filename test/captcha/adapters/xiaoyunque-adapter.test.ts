/**
 * XiaoYunqueAdapter 单元测试 + 集成测试
 *
 * 结构参照 JimengAdapter，仅验证产品常量与导出；集成测试在具备凭据时验证 triggerCaptcha。
 */
import { describe, it, expect, vi, beforeAll } from 'vitest'
import { XiaoYunqueAdapter } from '../../../src/providers/bytedance/captcha/adapters/xiaoyunque-adapter.js'
import type { Logger } from '../../../src/core/logger.js'
import { CookieJar, CaptchaHttpClient } from '../../../src/providers/bytedance/captcha/http-client.js'
import {
  loadCaptchaTestEnv,
  canRunCaptchaE2E,
  setupProxy,
} from '../../helpers/index.js'

const env = loadCaptchaTestEnv()

/** 创建满足 Logger 接口的 mock 日志器（避免磁盘写入） */
function createMockLogger(): Logger {
  return { log: vi.fn(), isDev: false }
}

describe('XiaoYunqueAdapter', () => {
  it('应能导出 XiaoYunqueAdapter 类', () => {
    expect(XiaoYunqueAdapter).toBeDefined()
    expect(typeof XiaoYunqueAdapter).toBe('function')
  })

  it('XiaoYunqueAdapter 构造函数应能设置正确的 productHost', () => {
    const adapter = new XiaoYunqueAdapter({ logger: createMockLogger() })
    expect((adapter as any).productHost).toBe('xiaoyunque.jianying.com')
    expect((adapter as any).aid).toBe(513695)
    expect((adapter as any).verifyEvent).toBe('tt_send_sms_login')
    expect((adapter as any).verifyScene).toBe('passport')
  })

  it('应能自定义 aid 与 userAgent', () => {
    const adapter = new XiaoYunqueAdapter({
      logger: createMockLogger(),
      aid: 888888,
      userAgent: 'XiaoYunqueUA/2.0',
    })
    expect((adapter as any).aid).toBe(888888)
    expect((adapter as any).ua).toBe('XiaoYunqueUA/2.0')
  })

  it('XiaoYunqueAdapter 应为 BaseAdapter 子类（具备 triggerCaptcha/onVerified 方法）', () => {
    const adapter = new XiaoYunqueAdapter({ logger: createMockLogger() })
    expect(typeof adapter.triggerCaptcha).toBe('function')
    expect(typeof adapter.onVerified).toBe('function')
  })
})

describe.skipIf(!canRunCaptchaE2E(env))('小云雀适配器集成测试', () => {
  beforeAll(async () => {
    await setupProxy(env.proxy)
  })

  it('应能触发验证码（triggerCaptcha）', async () => {
    const adapter = new XiaoYunqueAdapter({ logger: createMockLogger() })
    const cookieJar = new CookieJar()
    const httpClient = new CaptchaHttpClient({ proxy: env.proxy })

    const params = await adapter.triggerCaptcha(
      { phone: env.xiaoyunquePhone },
      cookieJar,
      httpClient,
    )

    expect(params).toBeDefined()
    expect(params.fp).toBeTruthy()
    if (!params._skip_captcha) {
      expect(params.detail).toBeTruthy()
    }
  }, 60000)
})

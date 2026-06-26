/**
 * JimengAdapter 单元测试 + 集成测试
 *
 * 单元测试覆盖工具函数（hexEncode/xorHexEncode/genVerifyFp/genLogId）与构造函数；
 * 集成测试在具备凭据时验证 triggerCaptcha / onVerified 的真实流程。
 */
import { describe, it, expect, vi, beforeAll } from 'vitest'
import {
  JimengAdapter,
  hexEncode,
  xorHexEncode,
  genVerifyFp,
  genLogId,
} from '../../../src/providers/bytedance/captcha/adapters/jimeng-adapter.js'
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

describe('JimengAdapter 工具函数', () => {
  it('hexEncode 应能将字符串转为 hex', () => {
    // '7' = 0x37, '1' = 0x31
    expect(hexEncode('71')).toBe('3731')
    // 'A' = 0x41
    expect(hexEncode('A')).toBe('41')
    expect(hexEncode('')).toBe('')
  })

  it('xorHexEncode 应能用 0x05 XOR 加密', () => {
    // '1' = 0x31, 0x31 ^ 0x05 = 0x34
    expect(xorHexEncode('1')).toBe('34')
    // 多字符: '3' = 0x33 ^ 0x05 = 0x36, '8' = 0x38 ^ 0x05 = 0x3d
    expect(xorHexEncode('138')).toBe('34363d')
    // 自定义 key: 'A' = 0x41 ^ 0x01 = 0x40
    expect(xorHexEncode('A', 0x01)).toBe('40')
  })

  it('genVerifyFp 应能生成 verify_ 前缀的指纹', () => {
    const fp = genVerifyFp()
    // verify_ + 5 段 12 位字符，以 _ 分隔
    expect(fp).toMatch(/^verify_[a-z0-9]{12}(_[a-z0-9]{12}){4}$/)
    expect(fp.startsWith('verify_')).toBe(true)
  })

  it('genLogId 应能生成 hex 格式的 log_id', () => {
    const logId = genLogId()
    expect(logId).toMatch(/^[0-9a-f]+$/)
    // 时间戳 hex + 13 位随机 hex
    expect(logId.length).toBeGreaterThanOrEqual(13)
  })
})

describe('JimengAdapter 构造函数', () => {
  it('应能设置正确的 aid/productHost', () => {
    const adapter = new JimengAdapter({ logger: createMockLogger() })
    expect((adapter as any).aid).toBe(513695)
    expect((adapter as any).productHost).toBe('jimeng.jianying.com')
    expect((adapter as any).verifyEvent).toBe('tt_send_sms_login')
    expect((adapter as any).verifyScene).toBe('passport')
  })

  it('应能自定义 aid', () => {
    const adapter = new JimengAdapter({ logger: createMockLogger(), aid: 999999 })
    expect((adapter as any).aid).toBe(999999)
  })

  it('应能自定义 userAgent', () => {
    const adapter = new JimengAdapter({
      logger: createMockLogger(),
      userAgent: 'TestUA/1.0',
    })
    expect((adapter as any).ua).toBe('TestUA/1.0')
  })
})

describe.skipIf(!canRunCaptchaE2E(env))('即梦适配器集成测试', () => {
  beforeAll(async () => {
    await setupProxy(env.proxy)
  })

  it('应能触发验证码（triggerCaptcha）', async () => {
    const adapter = new JimengAdapter({ logger: createMockLogger() })
    const cookieJar = new CookieJar()
    const httpClient = new CaptchaHttpClient({ proxy: env.proxy })

    const params = await adapter.triggerCaptcha(
      { phone: env.jimengPhone },
      cookieJar,
      httpClient,
    )

    expect(params).toBeDefined()
    expect(params.fp).toBeTruthy()
    // 若被判定为需要验证码，应返回 detail
    if (!params._skip_captcha) {
      expect(params.detail).toBeTruthy()
    }
  }, 60000)

  it('应能完成验证后回调（onVerified）', async () => {
    const adapter = new JimengAdapter({ logger: createMockLogger() })
    const cookieJar = new CookieJar()
    const httpClient = new CaptchaHttpClient({ proxy: env.proxy })

    // 先触发验证码获取参数
    const captchaParams = await adapter.triggerCaptcha(
      { phone: env.jimengPhone },
      cookieJar,
      httpClient,
    )

    const result = await adapter.onVerified(
      { code: 200 } as Record<string, unknown>,
      captchaParams,
      { phone: env.jimengPhone },
      cookieJar,
      httpClient,
    )

    expect(result).toBeDefined()
    expect(typeof result.success).toBe('boolean')
    expect(typeof result.message).toBe('string')
  }, 120000)
})

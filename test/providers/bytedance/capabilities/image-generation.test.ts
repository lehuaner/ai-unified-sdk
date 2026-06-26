/**
 * 图片生成集成测试
 *
 * 测试场景 C：需要真实 API 凭据，使用 describe.skipIf 自动跳过
 *
 * 超时设置：180s（因 ByteDance 生成 API 采用「提交 + 异步轮询」模式）
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { ByteDanceProvider } from '../../../../src/providers/bytedance/index.js'
import { createTestLogger } from '../../../helpers/index.js'

const SESSION_COOKIES = process.env.TEST_BYTEDANCE_SESSION_COOKIES
  ? JSON.parse(process.env.TEST_BYTEDANCE_SESSION_COOKIES)
  : null

describe.skipIf(!SESSION_COOKIES)('ByteDance 图片生成集成测试', () => {
  let provider: ByteDanceProvider
  let logger: ReturnType<typeof createTestLogger>

  beforeAll(() => {
    logger = createTestLogger('bytedance', 'image-generation')
    provider = new ByteDanceProvider({
      sessionCookies: SESSION_COOKIES!,
      platform: 'dreamina',
      logLevel: 'debug',
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
    })
  })

  afterAll(() => {
    logger.flush()
  })

  it('应能通过 generate 生成图片', async () => {
    const result = await provider.imageGeneration.generate({
      prompt: 'a cat sitting on a chair, digital art',
    })

    expect(result.items.length).toBeGreaterThan(0)
    expect(result.items[0].mimeType).toMatch(/^image\//)
    expect(result.items[0].url).toBeTruthy()
    expect(result.items[0].metadata).toBeDefined()
  }, 180000)

  it('generateStream 应产出 progress 和 result 事件', async () => {
    const events = []
    for await (const event of provider.imageGeneration.generateStream({
      prompt: 'a dog playing in the park',
    })) {
      events.push(event)
    }

    expect(events.some(e => e.type === 'progress')).toBe(true)
    expect(events.some(e => e.type === 'result')).toBe(true)
    expect(events[events.length - 1].type).toBe('result')
  }, 180000)

  it('submit 应返回可 wait 的 TaskHandle', async () => {
    const handle = await provider.imageGeneration.submit({
      prompt: 'a beautiful sunset over the ocean',
    })

    expect(handle.meta.taskId).toBeTruthy()
    expect(handle.meta.provider).toBe('bytedance')
    expect(handle.meta.type).toBe('image-generation')

    const result = await handle.wait(240000)
    expect(result.items.length).toBeGreaterThan(0)
  }, 240000)

  it('应支持指定模型', async () => {
    const result = await provider.imageGeneration.generate({
      prompt: 'a cat',
      model: 'jimeng-5.0',
    })

    expect(result.items.length).toBeGreaterThan(0)
  }, 180000)

  it('应支持指定尺寸比例', async () => {
    const result = await provider.imageGeneration.generate({
      prompt: 'a landscape',
      size: '16:9',
    })

    expect(result.items.length).toBeGreaterThan(0)
  }, 180000)
})

/**
 * TTS 音频生成集成测试
 *
 * 测试场景 C：需要真实 API 凭据，使用 describe.skipIf 自动跳过
 *
 * 超时设置：120s（TTS 生成通常较快）
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { ByteDanceProvider } from '../../../../src/providers/bytedance/index.js'
import { createTestLogger } from '../../../helpers/index.js'

const SESSION_COOKIES = process.env.TEST_BYTEDANCE_SESSION_COOKIES
  ? JSON.parse(process.env.TEST_BYTEDANCE_SESSION_COOKIES)
  : null

describe.skipIf(!SESSION_COOKIES)('ByteDance TTS 音频生成集成测试', () => {
  let provider: ByteDanceProvider
  let logger: ReturnType<typeof createTestLogger>

  beforeAll(() => {
    logger = createTestLogger('bytedance', 'audio-generation')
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

  it('应能通过 generate 生成 TTS 音频', async () => {
    const result = await provider.audioGeneration!.generate({
      prompt: 'Hello, this is a test.',
    })

    expect(result.items.length).toBeGreaterThan(0)
    expect(result.items[0].mimeType).toMatch(/^audio\//)
    expect(result.items[0].url).toBeTruthy()
  }, 120000)

  it('submit 应返回可 wait 的 TaskHandle', async () => {
    const handle = await provider.audioGeneration!.submit({
      prompt: 'Testing TTS generation.',
    })

    expect(handle.meta.taskId).toBeTruthy()
    expect(handle.meta.provider).toBe('bytedance')
    expect(handle.meta.type).toBe('audio-generation')

    const result = await handle.wait(120000)
    expect(result.items.length).toBeGreaterThan(0)
  }, 120000)
})

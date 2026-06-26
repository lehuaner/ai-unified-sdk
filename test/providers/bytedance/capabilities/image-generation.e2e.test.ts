/**
 * 图片生成 E2E 测试
 *
 * 测试场景 E：完整业务场景 + 记录归档
 *
 * 使用 createTestRecord 归档输入输出，用于回归对比。
 * 文件名以 .e2e.test.ts 结尾。
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { ByteDanceProvider } from '../../../../src/providers/bytedance/index.js'
import { createTestRecord, saveInput, saveOutput, loadCredentials, createTestLogger } from '../../../helpers/index.js'

const creds = loadCredentials('bytedance')

describe('ByteDance 图片生成 E2E', () => {
  let provider: ByteDanceProvider
  let logger: ReturnType<typeof createTestLogger>

  beforeAll(() => {
    if (!creds) {
      console.warn('跳过 E2E: ByteDance 凭据未配置')
      return
    }
    logger = createTestLogger('bytedance', 'image-generation')
    provider = new ByteDanceProvider({
      sessionCookies: { sessionid: creds.accessToken },
      platform: 'dreamina',
      logLevel: 'debug',
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
    })
  })

  afterAll(() => {
    logger?.flush()
  })

  it('完整图片生成流程', async () => {
    if (!creds) return

    const { recordDir } = createTestRecord('bytedance', 'image-generation', 'e2e-basic')

    const req = { prompt: 'a sunset over mountains, digital art' }
    saveInput(recordDir, req)

    const result = await provider.imageGeneration.generate(req)

    expect(result.items.length).toBeGreaterThan(0)
    expect(result.items[0].mimeType).toMatch(/^image\//)

    saveOutput(recordDir, {
      id: result.id,
      model: result.model,
      itemCount: result.items.length,
      items: result.items.map(i => ({ url: i.url, mimeType: i.mimeType })),
    })

    logger.flush()
  }, 180000)

  it('指定模型和尺寸的图片生成', async () => {
    if (!creds) return

    const { recordDir } = createTestRecord('bytedance', 'image-generation', 'e2e-model-size')

    const req = { prompt: 'a cat sitting on a chair', model: 'jimeng-5.0', size: '16:9' }
    saveInput(recordDir, req)

    const result = await provider.imageGeneration.generate(req)

    expect(result.items.length).toBeGreaterThan(0)
    expect(result.items[0].mimeType).toMatch(/^image\//)

    saveOutput(recordDir, {
      id: result.id,
      model: result.model,
      itemCount: result.items.length,
      items: result.items.map(i => ({ url: i.url, mimeType: i.mimeType })),
    })

    logger.flush()
  }, 180000)
})

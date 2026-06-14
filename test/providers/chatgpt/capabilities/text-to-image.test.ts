/**
 * ChatGPT Text-to-Image 集成测试
 *
 * 测试文生图能力（流式 + 任务提交）。
 * 额度不足时自动注册新账号，确保测试必须执行。
 * E2E 测试的输入和输出会保存到 test/e2e-records/chatgpt/text-to-image/ 目录。
 * 日志通过 SDK logHandler 保存到 test/e2e-records/chatgpt/text-to-image/logs/ 按日期分文件。
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { ChatGPTProvider } from '../../../../src/providers/chatgpt/index.js'
import {
  loadTestEnv,
  canRunIntegrationTest,
  ensureImageQuota,
  writeProgress,
  createTestRecord,
  saveInput,
  saveOutput,
  saveFile,
  createTestLogger,
  type QuotaCheckResult,
  type TestLogger,
} from '../../../helpers/index.js'

const env = loadTestEnv()
const shouldRun = canRunIntegrationTest(env)

describe.skipIf(!shouldRun)('ChatGPT Text-to-Image 集成测试', () => {
  let provider: ChatGPTProvider
  let quotaResult: QuotaCheckResult
  let logger: TestLogger

  beforeAll(async () => {
    logger = createTestLogger('chatgpt', 'text-to-image')
    quotaResult = await ensureImageQuota(env)
    // 使用带 logHandler 的 provider
    provider = new ChatGPTProvider({
      accessToken: quotaResult.credentials?.accessToken,
      proxy: env.CHATGPT_PROXY,
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
      logLevel: 'debug',
    })
    logger.info('beforeAll', '额度检查完成', {
      newlyRegistered: quotaResult.newlyRegistered,
      email: quotaResult.credentials?.email,
      password: quotaResult.credentials?.password,
    })
  }, 180000)

  afterAll(() => {
    logger.info('afterAll', '文生图测试结束')
    logger.flush()
  })

  it('应能流式生成图片', async () => {
    const testInput = { prompt: '一只可爱的橘猫，卡通风格', model: 'gpt-image-2' }
    const { recordDir, filesDir } = createTestRecord('chatgpt', 'text-to-image', 'stream')
    saveInput(recordDir, testInput)

    logger.info('stream', '开始流式生成', { prompt: testInput.prompt })

    try {
      const events = []
      let lastStage = ''
      let resultData: import('../../../../src/capabilities/text-to-image.js').TextToImageResponse | null = null

      for await (const event of provider.textToImage.generateStream(testInput)) {
        events.push(event)
        if (event.type === 'progress') {
          const p = event as { stage: string; message: string }
          logger.debug('stream', `进度: ${p.stage}`, { message: p.message })
          if (p.stage !== lastStage) {
            writeProgress(`[${p.stage}] ${p.message}`)
            lastStage = p.stage
          }
        }
        if (event.type === 'result') {
          resultData = event.data
        }
      }
      console.log('') // 结束进度行

      expect(resultData).toBeDefined()
      expect(resultData!.images.length).toBeGreaterThan(0)
      expect(resultData!.images[0].b64Json || resultData!.images[0].url).toBeTruthy()

      logger.info('stream', '生成完成', { imageCount: resultData!.images.length })

      saveOutput(recordDir, {
        id: resultData!.id,
        model: resultData!.model,
        imageCount: resultData!.images.length,
        eventCount: events.length,
        progressStages: events.filter(e => e.type === 'progress').map(e => (e as { stage: string }).stage),
        conversation: logger.getLastConversation(),
      })

      for (let i = 0; i < resultData!.images.length; i++) {
        const img = resultData!.images[i]
        if (img.b64Json) {
          saveFile(filesDir, `image_${i + 1}.png`, Buffer.from(img.b64Json, 'base64'))
        }
      }

      console.log(`[Text-to-Image] 流式生成完成，图片数量: ${resultData!.images.length}`)
    } catch (error) {
      logger.error('stream', '生成失败', { error: error instanceof Error ? error.message : String(error) })
      saveOutput(recordDir, { error: error instanceof Error ? error.message : String(error) })
      throw error
    }
  }, 150000)

  it('应能提交图片生成任务', async () => {
    const testInput = { prompt: '一座雪山，油画风格', model: 'gpt-image-2' }
    const { recordDir, filesDir } = createTestRecord('chatgpt', 'text-to-image', 'submit')
    saveInput(recordDir, testInput)

    logger.info('submit', '开始提交任务', { prompt: testInput.prompt })

    try {
      const handle = await provider.textToImage.submit(testInput)

      expect(handle).toBeDefined()
      expect(handle.meta).toBeDefined()
      expect(handle.meta.type).toBe('text-to-image')

      writeProgress(`任务已提交，ID: ${handle.meta.taskId}`)

      const result = await handle.wait(150000)
      console.log('') // 结束进度行

      expect(result).toBeDefined()
      expect(result.images.length).toBeGreaterThan(0)

      logger.info('submit', '任务完成', { imageCount: result.images.length })

      saveOutput(recordDir, {
        taskId: handle.meta.taskId,
        id: result.id,
        model: result.model,
        imageCount: result.images.length,
        conversation: logger.getLastConversation(),
      })

      for (let i = 0; i < result.images.length; i++) {
        const img = result.images[i]
        if (img.b64Json) {
          saveFile(filesDir, `image_${i + 1}.png`, Buffer.from(img.b64Json, 'base64'))
        }
      }

      console.log(`[Text-to-Image] 任务完成，images.length: ${result.images.length}`)
    } catch (error) {
      logger.error('submit', '任务失败', { error: error instanceof Error ? error.message : String(error) })
      saveOutput(recordDir, { error: error instanceof Error ? error.message : String(error) })
      throw error
    }
  }, 180000)
})

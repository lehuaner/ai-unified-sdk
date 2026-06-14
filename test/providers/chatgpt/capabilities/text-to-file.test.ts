/**
 * ChatGPT Text-to-File 集成测试
 *
 * 测试文生文件能力（PPT/PSD 生成），使用 Sandbox 路径（免费账户）。
 * PSD 和 PPT 均支持传入图片或不传图片直接生成。
 * 额度不足时自动注册新账号，确保测试必须执行。
 * E2E 测试的输入和输出会保存到 test/e2e-records/chatgpt/text-to-file/ 目录。
 * 日志通过 SDK logHandler 保存到 test/e2e-records/chatgpt/text-to-file/logs/ 按日期分文件。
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

describe.skipIf(!shouldRun)('ChatGPT Text-to-File 集成测试', () => {
  let provider: ChatGPTProvider
  let quotaResult: QuotaCheckResult
  let sourceImageBase64: string | null = null
  let logger: TestLogger

  beforeAll(async () => {
    logger = createTestLogger('chatgpt', 'text-to-file')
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

    // 生成源图片供带图测试使用
    try {
      writeProgress('正在生成源图片...')
      logger.info('source-gen', '开始生成源图片')
      let resultData: import('../../../../src/capabilities/text-to-image.js').TextToImageResponse | null = null
      for await (const event of provider.textToImage.generateStream({
        prompt: '一个简单的产品图标，蓝色渐变背景',
        model: 'gpt-image-2',
      })) {
        if (event.type === 'result') resultData = event.data
      }
      if (resultData && resultData.images.length > 0 && resultData.images[0].b64Json) {
        sourceImageBase64 = resultData.images[0].b64Json
        logger.info('source-gen', '源图片已生成', { b64Length: sourceImageBase64.length })
      }
    } catch (error) {
      logger.error('source-gen', '源图片生成失败', { error: error instanceof Error ? error.message : String(error) })
    }
  }, 180000)

  afterAll(() => {
    logger.info('afterAll', '文生文件测试结束')
    logger.flush()
  })

  it('应能流式生成 PPT 文件', async () => {
    const testInput = {
      prompt: '创建一个关于AI技术的3页演示文稿',
      fileType: 'ppt',
    }

    const { recordDir, filesDir } = createTestRecord('chatgpt', 'text-to-file', 'ppt-stream')
    saveInput(recordDir, testInput)

    logger.info('ppt-stream', '开始流式生成PPT', { prompt: testInput.prompt })

    try {
      const events = []
      let lastStage = ''
      let resultData: import('../../../../src/capabilities/text-to-file.js').FileResponse | null = null

      for await (const event of provider.textToFile.generateStream(testInput)) {
        events.push(event)
        if (event.type === 'progress') {
          const p = event as { stage: string; message: string }
          logger.debug('ppt-stream', `进度: ${p.stage}`, { message: p.message })
          if (p.stage !== lastStage) {
            writeProgress(`[PPT] ${p.stage}: ${p.message}`)
            lastStage = p.stage
          }
        }
        if (event.type === 'result') {
          resultData = event.data
        }
      }
      console.log('')

      expect(resultData).toBeDefined()
      expect(resultData!.files.length).toBeGreaterThan(0)

      const pptFile = resultData!.files.find(f => f.name.endsWith('.pptx') || f.name.endsWith('.ppt'))
      expect(pptFile).toBeDefined()

      logger.info('ppt-stream', 'PPT生成完成', { fileCount: resultData!.files.length })

      saveOutput(recordDir, {
        id: resultData!.id,
        model: resultData!.model,
        files: resultData!.files.map(f => ({ name: f.name, mimeType: f.mimeType, size: f.size })),
        eventCount: events.length,
        progressStages: events.filter(e => e.type === 'progress').map(e => (e as { stage: string }).stage),
        conversation: logger.getLastConversation(),
      })

      for (const f of resultData!.files) {
        saveFile(filesDir, f.name, f.data)
      }
    } catch (error) {
      logger.error('ppt-stream', 'PPT生成失败', { error: error instanceof Error ? error.message : String(error) })
      saveOutput(recordDir, {
        error: error instanceof Error ? error.message : String(error),
        errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      })
      throw error
    }
  }, 600000)

  it('应能流式生成 PSD 文件（带图片）', async () => {
    if (!sourceImageBase64) {
      throw new Error('源图片未生成，无法测试带图片的 PSD 生成')
    }

    const testInput = {
      prompt: '设计一个产品宣传海报',
      fileType: 'psd',
      images: [{ data: Buffer.from(sourceImageBase64, 'base64'), mimeType: 'image/png' }],
    }

    const { recordDir, filesDir } = createTestRecord('chatgpt', 'text-to-file', 'psd-with-image')
    saveInput(recordDir, { prompt: testInput.prompt, fileType: testInput.fileType, imageCount: testInput.images.length })

    logger.info('psd-with-image', '开始流式生成PSD（带图片）', { prompt: testInput.prompt })

    try {
      const events = []
      let lastStage = ''
      let resultData: import('../../../../src/capabilities/text-to-file.js').FileResponse | null = null

      for await (const event of provider.textToFile.generateStream(testInput)) {
        events.push(event)
        if (event.type === 'progress') {
          const p = event as { stage: string; message: string }
          logger.debug('psd-with-image', `进度: ${p.stage}`, { message: p.message })
          if (p.stage !== lastStage) {
            writeProgress(`[PSD+图] ${p.stage}: ${p.message}`)
            lastStage = p.stage
          }
        }
        if (event.type === 'result') {
          resultData = event.data
        }
      }
      console.log('')

      expect(resultData).toBeDefined()
      expect(resultData!.files.length).toBeGreaterThan(0)

      logger.info('psd-with-image', 'PSD生成完成', { fileCount: resultData!.files.length })

      saveOutput(recordDir, {
        id: resultData!.id,
        model: resultData!.model,
        files: resultData!.files.map(f => ({ name: f.name, mimeType: f.mimeType, size: f.size })),
        conversation: logger.getLastConversation(),
      })

      for (const f of resultData!.files) {
        saveFile(filesDir, f.name, f.data)
      }
    } catch (error) {
      logger.error('psd-with-image', 'PSD生成失败', { error: error instanceof Error ? error.message : String(error) })
      saveOutput(recordDir, {
        error: error instanceof Error ? error.message : String(error),
        errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      })
      throw error
    }
  }, 600000)

  it('应能流式生成 PSD 文件（无图片）', async () => {
    const testInput = {
      prompt: '设计一个简约风格的个人名片',
      fileType: 'psd',
    }

    const { recordDir, filesDir } = createTestRecord('chatgpt', 'text-to-file', 'psd-no-image')
    saveInput(recordDir, { prompt: testInput.prompt, fileType: testInput.fileType })

    logger.info('psd-no-image', '开始流式生成PSD（无图片）', { prompt: testInput.prompt })

    try {
      const events = []
      let lastStage = ''
      let resultData: import('../../../../src/capabilities/text-to-file.js').FileResponse | null = null

      for await (const event of provider.textToFile.generateStream(testInput)) {
        events.push(event)
        if (event.type === 'progress') {
          const p = event as { stage: string; message: string }
          logger.debug('psd-no-image', `进度: ${p.stage}`, { message: p.message })
          if (p.stage !== lastStage) {
            writeProgress(`[PSD] ${p.stage}: ${p.message}`)
            lastStage = p.stage
          }
        }
        if (event.type === 'result') {
          resultData = event.data
        }
      }
      console.log('')

      expect(resultData).toBeDefined()
      expect(resultData!.files.length).toBeGreaterThan(0)

      logger.info('psd-no-image', 'PSD生成完成', { fileCount: resultData!.files.length })

      saveOutput(recordDir, {
        id: resultData!.id,
        model: resultData!.model,
        files: resultData!.files.map(f => ({ name: f.name, mimeType: f.mimeType, size: f.size })),
        conversation: logger.getLastConversation(),
      })

      for (const f of resultData!.files) {
        saveFile(filesDir, f.name, f.data)
      }
    } catch (error) {
      logger.error('psd-no-image', 'PSD生成失败', { error: error instanceof Error ? error.message : String(error) })
      saveOutput(recordDir, {
        error: error instanceof Error ? error.message : String(error),
        errorType: error instanceof Error ? error.constructor.name : 'Unknown',
      })
      throw error
    }
  }, 600000)
})

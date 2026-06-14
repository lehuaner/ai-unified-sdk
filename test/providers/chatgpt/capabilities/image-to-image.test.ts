/**
 * ChatGPT Image-to-Image 集成测试
 *
 * 测试图生图能力（编辑图片）。
 * 需要先通过 text-to-image 生成一张源图片。
 * 额度不足时自动注册新账号，确保测试必须执行。
 * E2E 测试的输入和输出会保存到 test/e2e-records/chatgpt/image-to-image/ 目录。
 * 日志通过 SDK logHandler 保存到 test/e2e-records/chatgpt/image-to-image/logs/ 按日期分文件。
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

describe.skipIf(!shouldRun)('ChatGPT Image-to-Image 集成测试', () => {
  let provider: ChatGPTProvider
  let quotaResult: QuotaCheckResult
  let sourceImageBase64: string | null = null
  let logger: TestLogger

  beforeAll(async () => {
    logger = createTestLogger('chatgpt', 'image-to-image')
    logger.info('beforeAll', '开始图生图测试准备')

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
      accessToken: quotaResult.credentials?.accessToken?.slice(0, 20) + '...',
      refreshToken: quotaResult.credentials?.refreshToken?.slice(0, 20) + '...',
    })

    // 生成源图片（使用流式接口）
    try {
      writeProgress('正在生成源图片...')
      logger.info('source-gen', '开始生成源图片', { prompt: '一只简单的蓝色圆圈，白色背景' })
      let resultData: import('../../../../src/capabilities/text-to-image.js').TextToImageResponse | null = null
      for await (const event of provider.textToImage.generateStream({
        prompt: '一只简单的蓝色圆圈，白色背景',
        model: 'gpt-image-2',
      })) {
        if (event.type === 'progress') {
          const p = event as { stage: string; message: string }
          logger.debug('source-gen', `进度: ${p.stage}`, { message: p.message })
        }
        if (event.type === 'result') {
          resultData = event.data
        }
      }
      if (resultData && resultData.images.length > 0 && resultData.images[0].b64Json) {
        const revisedPrompt = resultData.images[0].revisedPrompt ?? ''
        if (revisedPrompt.includes('回退') || revisedPrompt.includes('无图片')) {
          logger.warn('source-gen', '源图片生成返回回退数据', { revisedPrompt })
        } else {
          sourceImageBase64 = resultData.images[0].b64Json
          logger.info('source-gen', '源图片已生成', { b64Length: sourceImageBase64.length })
        }
      }
    } catch (error) {
      logger.error('source-gen', '源图片生成失败', { error: error instanceof Error ? error.message : String(error) })
    }
  }, 180000)

  afterAll(() => {
    logger.info('afterAll', '图生图测试结束')
    logger.flush()
  })

  it('应能流式编辑图片', async () => {
    if (!sourceImageBase64) {
      throw new Error('源图片未生成，无法测试图生图')
    }

    const testInput = {
      prompt: '把背景改成绿色',
      images: [{ data: Buffer.from(sourceImageBase64, 'base64'), mimeType: 'image/png' }],
      model: 'gpt-image-2',
    }

    const { recordDir, filesDir } = createTestRecord('chatgpt', 'image-to-image', 'edit')
    saveFile(filesDir, 'source.png', Buffer.from(sourceImageBase64, 'base64'))
    saveInput(recordDir, { prompt: testInput.prompt, model: testInput.model, hasSourceImage: true, sourceImageFile: 'source.png' })

    logger.info('edit', '开始流式编辑', { prompt: testInput.prompt, sourceSize: Buffer.from(sourceImageBase64, 'base64').length })

    try {
      const events = []
      let lastStage = ''
      let resultData: import('../../../../src/capabilities/image-to-image.js').ImageToImageResponse | null = null

      for await (const event of provider.imageToImage.editStream(testInput)) {
        events.push(event)
        if (event.type === 'progress') {
          const p = event as { stage: string; message: string }
          logger.debug('edit', `进度: ${p.stage}`, { message: p.message })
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

      logger.info('edit', '编辑完成', { imageCount: resultData!.images.length })

      saveOutput(recordDir, {
        id: resultData!.id,
        model: resultData!.model,
        imageCount: resultData!.images.length,
        images: resultData!.images.map((img, i) => ({
          index: i,
          hasB64Json: !!img.b64Json,
          hasUrl: !!img.url,
          revisedPrompt: img.revisedPrompt,
        })),
        conversation: logger.getLastConversation(),
      })

      for (let i = 0; i < resultData!.images.length; i++) {
        const img = resultData!.images[i]
        if (img.b64Json) {
          const editedBuf = Buffer.from(img.b64Json, 'base64')
          saveFile(filesDir, `edited_${i + 1}.png`, editedBuf)
          logger.debug('edit', `编辑图片 ${i + 1} 保存`, { size: editedBuf.length, revisedPrompt: img.revisedPrompt })
        }
      }

      console.log(`[Image-to-Image] 编辑成功，图片数量: ${resultData!.images.length}`)
    } catch (error) {
      logger.error('edit', '编辑失败', { error: error instanceof Error ? error.message : String(error) })
      saveOutput(recordDir, { error: error instanceof Error ? error.message : String(error) })
      throw error
    }
  }, 150000)
})

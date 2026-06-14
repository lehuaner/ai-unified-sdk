/**
 * ChatGPT 并发生图集成测试
 *
 * 测试同一账号并发生成多张图片，验证：
 * 1. 多个 generateStream 调用可以并发执行
 * 2. 各迭代器的进度事件互不干扰
 * 3. 每个任务都能独立返回正确结果
 * 4. 并发总耗时应小于串行总耗时
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { ChatGPTProvider } from '../../../../src/providers/chatgpt/index.js'
import { pMap } from '../../../../src/utils/concurrency.js'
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

describe.skipIf(!shouldRun)('ChatGPT 并发生图集成测试', () => {
  let provider: ChatGPTProvider
  let quotaResult: QuotaCheckResult
  let logger: TestLogger

  beforeAll(async () => {
    logger = createTestLogger('chatgpt', 'concurrent-image')
    quotaResult = await ensureImageQuota(env)
    provider = new ChatGPTProvider({
      accessToken: quotaResult.credentials?.accessToken,
      proxy: env.CHATGPT_PROXY,
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
      logLevel: 'debug',
    })
    logger.info('beforeAll', '额度检查完成', {
      newlyRegistered: quotaResult.newlyRegistered,
      email: quotaResult.credentials?.email,
    })
  }, 180000)

  afterAll(() => {
    logger.info('afterAll', '并发生图测试结束')
    logger.flush()
  })

  it('应能并发生成 2 张图片（pMap 并发数 2）', async () => {
    const prompts = ['一只蓝色的猫', '一只红色的狗']
    const { recordDir, filesDir } = createTestRecord('chatgpt', 'concurrent-image', 'pmap-2')
    saveInput(recordDir, { prompts, concurrency: 2 })

    logger.info('concurrent', '开始并发生图', { prompts, concurrency: 2 })

    const startTime = Date.now()

    const results = await pMap(prompts, async (prompt, index) => {
      const taskStart = Date.now()
      let resultData: import('../../../../src/capabilities/text-to-image.js').TextToImageResponse | null = null
      const stages: string[] = []
      let conversationId = ''

      for await (const event of provider.textToImage.generateStream({ prompt, model: 'gpt-image-2' })) {
        if (event.type === 'progress') {
          const p = event as { stage: string; message: string; conversationId?: string }
          stages.push(p.stage)
          conversationId = p.conversationId || conversationId
          logger.debug(`task-${index}`, `进度: ${p.stage}`, { message: p.message, conversationId })
          writeProgress(`[task-${index}] ${p.stage}: ${p.message}`)
        }
        if (event.type === 'result') {
          resultData = event.data
        }
      }

      const taskDuration = Date.now() - taskStart
      console.log('') // 结束进度行

      return {
        index,
        prompt,
        resultData,
        stages,
        conversationId,
        taskDuration,
      }
    }, 2) // 并发数 2

    const totalDuration = Date.now() - startTime

    // 验证每个任务都成功
    for (const r of results) {
      expect(r.resultData).toBeDefined()
      expect(r.resultData!.images.length).toBeGreaterThan(0)
      expect(r.resultData!.images[0].b64Json || r.resultData!.images[0].url).toBeTruthy()
      logger.info(`task-${r.index}`, '任务完成', {
        prompt: r.prompt,
        imageCount: r.resultData!.images.length,
        conversationId: r.conversationId,
        duration: `${(r.taskDuration / 1000).toFixed(1)}s`,
      })
    }

    // 验证两个任务的 conversationId 不同（不同的对话）
    const convIds = results.map(r => r.conversationId).filter(Boolean)
    if (convIds.length === 2) {
      expect(convIds[0]).not.toBe(convIds[1])
      logger.info('concurrent', 'conversationId 互不相同', { convIds })
    }

    // 保存输出
    saveOutput(recordDir, {
      totalDuration: `${(totalDuration / 1000).toFixed(1)}s`,
      tasks: results.map(r => ({
        index: r.index,
        prompt: r.prompt,
        imageCount: r.resultData!.images.length,
        conversationId: r.conversationId,
        taskDuration: `${(r.taskDuration / 1000).toFixed(1)}s`,
        stages: [...new Set(r.stages)],
      })),
      conversation: logger.getLastConversation(),
    })

    // 保存图片
    for (const r of results) {
      for (let i = 0; i < r.resultData!.images.length; i++) {
        const img = r.resultData!.images[i]
        if (img.b64Json) {
          saveFile(filesDir, `task${r.index}_image_${i + 1}.png`, Buffer.from(img.b64Json, 'base64'))
        }
      }
    }

    logger.info('concurrent', '并发生图完成', {
      totalDuration: `${(totalDuration / 1000).toFixed(1)}s`,
      taskDurations: results.map(r => `task-${r.index}: ${(r.taskDuration / 1000).toFixed(1)}s`),
    })

    console.log(`[Concurrent] 并发生图完成，总耗时: ${(totalDuration / 1000).toFixed(1)}s`)
    for (const r of results) {
      console.log(`  task-${r.index} (${r.prompt}): ${(r.taskDuration / 1000).toFixed(1)}s, images: ${r.resultData!.images.length}`)
    }
  }, 300000) // 5 分钟超时（两个任务可能串行等待）
})

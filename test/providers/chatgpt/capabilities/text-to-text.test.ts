/**
 * ChatGPT Text-to-Text 集成测试
 *
 * 测试流式文本对话能力。
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { ChatGPTProvider } from '../../../../src/providers/chatgpt/index.js'
import {
  loadTestEnv,
  canRunIntegrationTest,
  loadCredentials,
  setupProxy,
} from '../../../helpers/index.js'
import { createTestRecord, saveInput, saveOutput } from '../../../helpers/e2e-record.js'
import { createTestLogger, type TestLogger } from '../../../helpers/test-logger.js'

const env = loadTestEnv()
const shouldRun = canRunIntegrationTest(env)

describe.skipIf(!shouldRun)('ChatGPT Text-to-Text 集成测试', () => {
  let provider: ChatGPTProvider
  let credentials: ReturnType<typeof loadCredentials>
  let logger: TestLogger

  beforeAll(async () => {
    await setupProxy(env.proxy)
    credentials = loadCredentials('chatgpt')
    const accessToken = credentials?.accessToken || ''
    logger = createTestLogger('chatgpt', 'text-to-text')
    provider = new ChatGPTProvider({
      accessToken,
      proxy: env.proxy,
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
      logLevel: 'debug',
    })
  })

  afterAll(() => {
    logger.info('afterAll', 'Text-to-Text 测试结束')
    logger.flush()
  })

  it('应能完成流式文本对话', async () => {
    if (!credentials?.accessToken) return

    const { recordDir } = createTestRecord('chatgpt', 'text-to-text', 'stream')
    const prompt = '请回复"流式测试成功"'
    saveInput(recordDir, { prompt })

    const chunks: string[] = []
    let firstContentTime = 0
    let respondingEventReceived = false
    const startTime = Date.now()

    for await (const event of provider.textToText.stream({
      messages: [{ role: 'user', content: prompt }],
      model: 'auto',
    })) {
      // 检测"开始返回内容"进度事件
      if (event.stage === 'responding') {
        respondingEventReceived = true
        logger.info('stream', '收到 responding 进度事件', { ttfbMs: Date.now() - startTime })
      }
      if (event.delta) {
        if (chunks.length === 0) firstContentTime = Date.now()
        chunks.push(event.delta)
      }
    }

    const fullText = chunks.join('')
    const ttfb = firstContentTime - startTime

    saveOutput(recordDir, {
      fullText,
      chunkCount: chunks.length,
      ttfbMs: ttfb,
      totalMs: Date.now() - startTime,
      respondingEventReceived,
      conversation: logger.getLastConversation(),
    })

    expect(chunks.length).toBeGreaterThan(0)
    expect(fullText).toBeTruthy()
    expect(respondingEventReceived).toBe(true)
    logger.info('stream', '流式文本对话完成', { fullText: fullText.substring(0, 100), ttfbMs: ttfb, chunkCount: chunks.length, respondingEventReceived })
    console.log(`[Text-to-Text] 流式回复: ${fullText.substring(0, 100)}, TTFB: ${ttfb}ms, chunks: ${chunks.length}, responding: ${respondingEventReceived}`)
  }, 60000)
})

/**
 * ChatGPT 文生图 & 图生图 E2E 测试
 *
 * 每个测试独立注册新账号，使用与注册测试一致的临时邮箱服务商（由 env.tempMailProvider 决定）。
 * 日志通过 SDK logHandler 保存到 test/e2e-records/chatgpt/ 目录。
 * 测试输入/输出保存到对应的 e2e-records 子目录。
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { ChatGPTProvider } from '../../../../src/providers/chatgpt/index.js'
import { ChatGPTRegister } from '../../../../src/providers/chatgpt/auth/register.js'
import {
  loadTestEnv,
  canRunIntegrationTest,
  setupProxy,
  createTempMailClient,
  loadCredentials,
  loadAllCredentials,
  type TempMailCreated,
  type SavedCredentials,
} from '../../../helpers/index.js'
import { createTestRecord, saveInput, saveOutput, saveFile } from '../../../helpers/e2e-record.js'
import { createTestLogger, type TestLogger } from '../../../helpers/test-logger.js'
import type { ImageGenerationRequest } from '../../../../src/capabilities/image-generation.js'
import type { MediaItem } from '../../../../src/capabilities/shared.js'

const env = loadTestEnv()
const shouldRun = canRunIntegrationTest(env)

/** PNG 文件魔数 */
const PNG_HEADER = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A])

/** 检查 Buffer 是否为有效的 PNG 图片 */
function isValidPng(data: Buffer): boolean {
  return data.length > PNG_HEADER.length && data.slice(0, PNG_HEADER.length).equals(PNG_HEADER)
}

/**
 * 注册新账号并返回 provider 和凭据。
 * 临时邮箱服务商与 register.test.ts 保持一致（env.tempMailProvider 控制）。
 */
async function registerNewAccount(logger: TestLogger): Promise<{
  provider: ChatGPTProvider
  credentials: SavedCredentials
  mailbox: TempMailCreated
}> {
  const mailClient = createTempMailClient(env)

  logger.info('register', `创建临时邮箱（${mailClient.label}）...`)
  const mailbox = await mailClient.createMailbox()
  logger.info('register', `临时邮箱: ${mailbox.address}`)

  const register = new ChatGPTRegister({
    proxy: env.proxy,
    logHandler: (level, message, meta) => logger.log(level, 'register-sdk', message, meta),
    logLevel: 'debug',
  })

  logger.info('register', '开始注册...')
  const result = await register.register({
    email: mailbox.address,
    waitForCode: () => mailClient.waitForCode(mailbox, {
      timeoutMs: 120000,
      fromFilter: 'openai',
    }).then(code => {
      if (!code) throw new Error('未收到注册验证码')
      return code
    }),
    proxy: env.proxy,
  })

  logger.info('register', '注册成功', {
    email: result.email,
    accessTokenPrefix: result.accessToken.substring(0, 20) + '...',
  })

  const credentials: SavedCredentials = {
    provider: 'chatgpt',
    email: result.email,
    password: result.password,
    accessToken: result.accessToken,
    refreshToken: result.refreshToken,
    idToken: mailbox.jwt,
    sourceType: 'web',
    registeredAt: result.createdAt,
  }

  const provider = new ChatGPTProvider({
    accessToken: result.accessToken,
    proxy: env.proxy,
    logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
    logLevel: 'debug',
  })

  return { provider, credentials, mailbox }
}

/**
 * 优先复用已保存的账号（platform 优先，其次 web），没有可用账号时才新注册。
 * 这样重复跑文生图 / 图生图测试不会每次都走注册流程，节省临时邮箱与时间。
 */
async function getOrCreateAccount(logger: TestLogger): Promise<{
  provider: ChatGPTProvider
  credentials: SavedCredentials
  mailbox?: TempMailCreated
}> {
  const saved: SavedCredentials[] = [
    ...loadAllCredentials('chatgpt'),
    ...loadAllCredentials('chatgpt-platform'),
  ]
  const existing = saved.filter(c => !!c.accessToken && c.accessToken.length > 10).pop()

  if (existing) {
    logger.info('account', `复用已保存账号: ${existing.email} (provider=${existing.provider}${existing.sourceType ? ', sourceType=' + existing.sourceType : ''})`)
    const provider = new ChatGPTProvider({
      accessToken: existing.accessToken,
      proxy: env.proxy,
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
      logLevel: 'debug',
    })
    return { provider, credentials: existing }
  }

  logger.info('account', '未找到可用账号，开始新注册')
  return registerNewAccount(logger)
}

/**
 * 保存图片到 e2e-records 目录，只保存有效的 PNG 数据
 */
function saveImages(filesDir: string, items: MediaItem[], prefix: string): void {
  for (let i = 0; i < items.length; i++) {
    const item = items[i]
    if (item.data && item.mimeType === 'image/png' && isValidPng(item.data)) {
      saveFile(filesDir, `${prefix}_${i + 1}.png`, item.data)
    } else if (item.data && isValidPng(item.data)) {
      saveFile(filesDir, `${prefix}_${i + 1}.png`, item.data)
    }
  }
}

// ─── 文生图 E2E ────────────────────────────────────────────────────────────

describe.skipIf(!shouldRun)('ChatGPT 文生图 E2E 测试', () => {
  let provider: ChatGPTProvider
  let credentials: SavedCredentials
  let logger: TestLogger

  beforeAll(async () => {
    await setupProxy(env.proxy)
    logger = createTestLogger('chatgpt', 'text-to-image')
    const result = await getOrCreateAccount(logger)
    provider = result.provider
    credentials = result.credentials
  }, 180000)

  afterAll(() => {
    logger.info('afterAll', '文生图测试结束')
    logger.flush()
  })

  it('应能流式生成图片', async () => {
    const testInput: ImageGenerationRequest = {
      prompt: '一只可爱的橘猫，卡通风格，白色背景',
      model: 'gpt-image-2',
      provider: 'chatgpt',
    }

    const { recordDir, filesDir } = createTestRecord('chatgpt', 'text-to-image', 'stream')
    saveInput(recordDir, { prompt: testInput.prompt, model: testInput.model, email: credentials.email })
    logger.info('stream', '开始流式生成', { prompt: testInput.prompt })

    try {
      const events: unknown[] = []
      const progressStages: Array<{ stage: string; elapsed?: number; message?: string; attempt?: number }> = []
      let lastStage = ''
      let resultData: Awaited<ReturnType<typeof provider.imageGeneration.generate>> | null = null

      for await (const event of provider.imageGeneration.generateStream(testInput)) {
        events.push(event)
        if (event.type === 'progress') {
          logger.debug('stream', `进度: ${event.stage}`, { message: event.message, elapsed: event.elapsed, detail: event.detail })
          progressStages.push({
            stage: event.stage,
            elapsed: event.elapsed,
            message: event.message,
            attempt: event.detail?.attempt as number | undefined,
          })
          if (event.stage !== lastStage) {
            lastStage = event.stage
          }
        }
        if (event.type === 'result') {
          resultData = event.data
        }
      }

      // 验证：generateStream 应在整个流程中持续 yield progress 事件（而非只在开头 yield 一次）
      expect(progressStages.length).toBeGreaterThan(1)
      // 第一个阶段应为 'starting'
      expect(progressStages[0]!.stage).toBe('starting')
      // 每个 progress 事件都应带 elapsed（从 generateStream 开始计的毫秒数）
      for (const p of progressStages) {
        expect(typeof p.elapsed).toBe('number')
        expect(p.elapsed!).toBeGreaterThanOrEqual(0)
      }
      logger.info('stream', '进度阶段序列', { stages: progressStages.map(p => p.stage) })

      expect(resultData).toBeDefined()
      expect(resultData!.items.length).toBeGreaterThan(0)

      // 验证返回的数据是有效 PNG 图片
      const firstItem = resultData!.items[0]
      if (firstItem.data) {
        expect(isValidPng(firstItem.data)).toBe(true)
        expect(firstItem.mimeType).toBe('image/png')
      } else if (firstItem.url) {
        // 如果有 URL 但无 data，标记为待下载
        logger.info('stream', '图片有 URL 无 data，需额外下载', { url: firstItem.url })
      } else {
        throw new Error('图片生成结果既无 data 也无 url')
      }

      logger.info('stream', '生成完成', { imageCount: resultData!.items.length, progressEventCount: progressStages.length })

      saveOutput(recordDir, {
        id: resultData!.id,
        model: resultData!.model,
        imageCount: resultData!.items.length,
        eventCount: events.length,
        progressStages: progressStages.map(p => p.stage),
        email: credentials.email,
        conversation: logger.getLastConversation(),
      })

      saveImages(filesDir, resultData!.items, 'image')
    } catch (error) {
      logger.error('stream', '生成失败', { error: error instanceof Error ? error.message : String(error) })
      saveOutput(recordDir, { error: error instanceof Error ? error.message : String(error), email: credentials.email })
      throw error
    }
  }, 180000)
})

// ─── 图生图 E2E ────────────────────────────────────────────────────────────

describe.skipIf(!shouldRun)('ChatGPT 图生图 E2E 测试', () => {
  let provider: ChatGPTProvider
  let credentials: SavedCredentials
  let logger: TestLogger

  beforeAll(async () => {
    await setupProxy(env.proxy)
    logger = createTestLogger('chatgpt', 'image-to-image')
    const result = await getOrCreateAccount(logger)
    provider = result.provider
    credentials = result.credentials
  }, 180000)

  afterAll(() => {
    logger.info('afterAll', '图生图测试结束')
    logger.flush()
  })

  it('应先生成一张源图片', async () => {
    const testInput: ImageGenerationRequest = {
      prompt: '一个简单的红色苹果图标，矢量风格，纯色背景',
      model: 'gpt-image-2',
      provider: 'chatgpt',
    }

    const { recordDir, filesDir } = createTestRecord('chatgpt', 'image-to-image', 'source-image')
    saveInput(recordDir, { prompt: testInput.prompt, email: credentials.email })
    logger.info('source-image', '开始生成源图片', { prompt: testInput.prompt })

    try {
      let resultData: Awaited<ReturnType<typeof provider.imageGeneration.generate>> | null = null

      for await (const event of provider.imageGeneration.generateStream(testInput)) {
        if (event.type === 'result') {
          resultData = event.data
        }
      }

      expect(resultData).toBeDefined()
      expect(resultData!.items.length).toBeGreaterThan(0)

      const firstItem = resultData!.items[0]
      if (firstItem.data) {
        expect(isValidPng(firstItem.data)).toBe(true)
        expect(firstItem.mimeType).toBe('image/png')
      } else if (firstItem.url) {
        logger.info('source-image', '源图片有 URL 无 data', { url: firstItem.url })
      } else {
        throw new Error('源图片生成结果既无 data 也无 url')
      }

      logger.info('source-image', '源图片生成完成', { imageCount: resultData!.items.length })

      saveOutput(recordDir, {
        id: resultData!.id,
        model: resultData!.model,
        imageCount: resultData!.items.length,
        email: credentials.email,
      })

      saveImages(filesDir, resultData!.items, 'source')
    } catch (error) {
      logger.error('source-image', '源图片生成失败', { error: error instanceof Error ? error.message : String(error) })
      saveOutput(recordDir, { error: error instanceof Error ? error.message : String(error), email: credentials.email })
      throw error
    }
  }, 180000)

  it('应能基于参考图生成新图片', async () => {
    // 先生成一张源图片供参考
    const sourceInput: ImageGenerationRequest = {
      prompt: '一个简单的蓝色星球图标，矢量风格，透明背景',
      model: 'gpt-image-2',
      provider: 'chatgpt',
    }

    logger.info('edit', '开始生成参考图', { prompt: sourceInput.prompt })
    let sourceImageData: Buffer | null = null
    let sourceImageUrl: string | undefined

    for await (const event of provider.imageGeneration.generateStream(sourceInput)) {
      if (event.type === 'result') {
        const item = event.data.items[0]
        if (item.data && isValidPng(item.data)) {
          sourceImageData = item.data
        }
        sourceImageUrl = item.url
      }
    }

    expect(sourceImageData || sourceImageUrl).toBeTruthy()
    logger.info('edit', '参考图已生成', { hasData: !!sourceImageData, hasUrl: !!sourceImageUrl })

    // 使用参考图生成新图片
    const editInput: ImageGenerationRequest = {
      prompt: '将蓝色星球变成金色，添加发光效果',
      model: 'gpt-image-2',
      provider: 'chatgpt',
      inputs: [
        {
          type: 'image',
          data: sourceImageData ?? sourceImageUrl,
          mimeType: 'image/png',
        },
      ],
    }

    const { recordDir, filesDir } = createTestRecord('chatgpt', 'image-to-image', 'edit-with-reference')
    saveInput(recordDir, {
      prompt: editInput.prompt,
      hasReferenceImage: true,
      email: credentials.email,
    })
    logger.info('edit', '开始基于参考图生成', { prompt: editInput.prompt })

    try {
      const events: unknown[] = []
      let lastStage = ''
      let resultData: Awaited<ReturnType<typeof provider.imageGeneration.generate>> | null = null

      for await (const event of provider.imageGeneration.generateStream(editInput)) {
        events.push(event)
        if (event.type === 'progress') {
          logger.debug('edit', `进度: ${event.stage}`, { message: event.message })
          if (event.stage !== lastStage) {
            lastStage = event.stage
          }
        }
        if (event.type === 'result') {
          resultData = event.data
        }
      }

      expect(resultData).toBeDefined()
      expect(resultData!.items.length).toBeGreaterThan(0)

      const firstItem = resultData!.items[0]
      if (firstItem.data) {
        expect(isValidPng(firstItem.data)).toBe(true)
        expect(firstItem.mimeType).toBe('image/png')
      } else if (firstItem.url) {
        logger.info('edit', '编辑图有 URL 无 data', { url: firstItem.url })
      } else {
        throw new Error('编辑图生成结果既无 data 也无 url')
      }

      logger.info('edit', '图生图完成', { imageCount: resultData!.items.length })

      saveOutput(recordDir, {
        id: resultData!.id,
        model: resultData!.model,
        imageCount: resultData!.items.length,
        eventCount: events.length,
        email: credentials.email,
        conversation: logger.getLastConversation(),
      })

      saveImages(filesDir, resultData!.items, 'edited')
    } catch (error) {
      logger.error('edit', '图生图失败', { error: error instanceof Error ? error.message : String(error) })
      saveOutput(recordDir, { error: error instanceof Error ? error.message : String(error), email: credentials.email })
      throw error
    }
  }, 300000)
})

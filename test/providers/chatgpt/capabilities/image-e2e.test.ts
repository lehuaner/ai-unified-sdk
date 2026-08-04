/**
 * ChatGPT 文生图 / 图生图 E2E 测试
 *
 * 运行前提：
 *   1. 已配置 OPENAI_USERNAME / OPENAI_PASSWORD（通过 .env 或环境变量）
 *   2. 网络可访问 chatgpt.com
 *
 * 说明：
 *   - 账号通过 getOrCreateAccount 复用已保存的凭证，避免每次都注册
 *   - 若生图时检测到 token 已失效（AuthenticationError, authType=token_expired），
 *     会自动走注册通道重新注册账号、保存凭证，并用新账号重试生图任务
 */

import { beforeAll, afterAll, describe, test, expect } from 'vitest'
import { join } from 'node:path'
import os from 'node:os'
import fs from 'node:fs'

import { ChatGPTProvider } from '../../../../src/index'
import { AuthenticationError } from '../../../../src/core/errors'
import {
  loadCredentials,
  loadTestEnv,
  ensureImageQuota,
} from '../../../helpers/index.js'
import type { SavedCredentials } from '../../../helpers/credentials.js'
import type { TestEnv } from '../../../helpers/env.js'

let env: TestEnv

const OUTPUT_DIR = join(os.tmpdir(), 'chatgpt-e2e-images')
fs.mkdirSync(OUTPUT_DIR, { recursive: true })

/** 测试用提示词 */
const TEXT_PROMPT = 'A serene mountain lake at sunrise, watercolor style'

/** 识别 token 失效错误 */
function isTokenExpiredError(err: unknown): err is AuthenticationError {
  return (
    err instanceof AuthenticationError && err.authType === 'token_expired'
  )
}

/**
 * 生图（带 token 失效兜底）
 * - 第一次使用传入的 provider 生图
 * - 若抛出 token 已失效（AuthenticationError, authType=token_expired），
 *   则走注册通道（ensureImageQuota：刷新→失败→注册新账号并 saveCredentials 保存凭证），
 *   用新账号的 provider 重试生图任务
 */
async function generateImageWithFallback(opts: {
  provider: ChatGPTProvider
  prompt: string
  referenceImage?: { data: Buffer; mime: string }
  label: string
}): Promise<{
  message: string
  finishReason: string | null
  hasImage: boolean
  imageFiles: string[]
}> {
  const { prompt, referenceImage, label } = opts

  const runGenerate = (provider: ChatGPTProvider) => {
    const imageFiles: string[] = []
    let message = ''
    let finishReason: string | null = null
    let hasImage = false

    const stream = provider.imageGeneration.generateStream({
      prompt,
      ...(referenceImage
        ? { inputs: [{ type: 'image', data: referenceImage.data, mimeType: referenceImage.mime }] }
        : {}),
    })

    return (async () => {
      for await (const event of stream) {
        if (event.type === 'result') {
          finishReason = 'stop'
          console.log(`[●][result] items=${event.data.items.length}, types=${event.data.items.map((i) => i.mimeType).join(',')}`)
          for (const item of event.data.items) {
            if (item.mimeType.startsWith('image/') && item.data) {
              hasImage = true
              const buf = item.data as Buffer
              const ext = item.mimeType.includes('png') ? 'png' : 'jpg'
              const file = join(OUTPUT_DIR, `${label}-${Date.now()}-${imageFiles.length}.${ext}`)
              fs.writeFileSync(file, buf)
              imageFiles.push(file)
              console.log(`[✓][stream] 收到完整图片 → ${file}`)
            } else if (item.mimeType.startsWith('text/')) {
              const text = (item.data as Buffer).toString('utf-8')
              message += text
              console.log(`[●][text-item] ${text.slice(0, 500)}`)
            }
          }
        } else if (event.type === 'progress') {
          if (event.stage === 'responding' && event.message) {
            message += event.message
          }
        }
      }
      return { message, finishReason, hasImage, imageFiles }
    })()
  }

  try {
    return await runGenerate(opts.provider)
  } catch (err) {
    if (!isTokenExpiredError(err)) throw err

    console.log(`[!][image] 生图时检测到 ${err.message}，走注册通道重新获取账号`)
    // ensureImageQuota 会：尝试刷新 token → 刷新失败则注册新账号，并自动 saveCredentials 保存凭证
    const quota = await ensureImageQuota(env)
    return await runGenerate(quota.provider)
  }
}

describe('ChatGPT 文生图 E2E 测试', () => {
  let provider: ChatGPTProvider
  let credentials: SavedCredentials | null = null

  beforeAll(async () => {
    console.log('[●][beforeAll] 文生图测试开始')
    env = loadTestEnv()
    credentials = loadCredentials()
    if (!credentials) {
      throw new Error('未找到已保存的 ChatGPT 凭证，请先运行注册 E2E 测试')
    }
    provider = new ChatGPTProvider({
      accessToken: credentials.accessToken,
      accountEmail: credentials.email,
      proxy: env.proxy,
    })
  })

  afterAll(() => {
    console.log('[●][afterAll] 文生图测试结束')
  })

  test('应能流式生成图片', async () => {
    if (!provider || !credentials) {
      throw new Error('provider 或凭证未初始化')
    }

    const result = await generateImageWithFallback({
      provider,
      prompt: TEXT_PROMPT,
      label: 'text2img',
    })

    expect(result.hasImage).toBe(true)
    expect(result.imageFiles.length).toBeGreaterThan(0)
    expect(result.finishReason).toBe('stop')
    console.log(`[✓][done] 文生图完成，图片数量: ${result.imageFiles.length}`)
  }, 120_000)
})

describe('ChatGPT 图生图 E2E 测试', () => {
  let provider: ChatGPTProvider
  let credentials: SavedCredentials | null = null
  let sourceImage: { data: Buffer; mime: string } | null = null
  let sourceFile: string | null = null

  beforeAll(async () => {
    console.log('[●][beforeAll] 图生图测试开始')
    env = loadTestEnv()
    credentials = loadCredentials()
    if (!credentials) {
      throw new Error('未找到已保存的 ChatGPT 凭证，请先运行注册 E2E 测试')
    }
    provider = new ChatGPTProvider({
      accessToken: credentials.accessToken,
      accountEmail: credentials.email,
      proxy: env.proxy,
    })
  })

  afterAll(() => {
    console.log('[●][afterAll] 图生图测试结束')
  })

  test('应先生成一张源图片', async () => {
    if (!provider || !credentials) {
      throw new Error('provider 或凭证未初始化')
    }

    const result = await generateImageWithFallback({
      provider,
      prompt: 'A cute orange cat sitting on a windowsill, studio photo',
      label: 'source',
    })

    expect(result.hasImage).toBe(true)
    expect(result.imageFiles.length).toBeGreaterThan(0)
    sourceFile = result.imageFiles[0]
    const buf = fs.readFileSync(sourceFile)
    sourceImage = { data: buf, mime: sourceFile.endsWith('.png') ? 'image/png' : 'image/jpeg' }
    console.log(`[✓][done] 源图片已生成: ${sourceFile}`)
  }, 120_000)

  test('应能基于参考图生成新图片', async () => {
    if (!provider || !credentials) {
      throw new Error('provider 或凭证未初始化')
    }
    if (!sourceImage) {
      throw new Error('未生成源图片，无法执行图生图')
    }

    const result = await generateImageWithFallback({
      provider,
      prompt: 'Make the cat wear a small red scarf',
      referenceImage: sourceImage,
      label: 'image2img',
    })

    expect(result.hasImage).toBe(true)
    expect(result.imageFiles.length).toBeGreaterThan(0)
    expect(result.finishReason).toBe('stop')
    console.log(`[✓][done] 图生图完成，图片数量: ${result.imageFiles.length}`)
  }, 120_000)
})

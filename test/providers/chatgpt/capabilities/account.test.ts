/**
 * ChatGPT 账号管理集成测试
 *
 * 测试账号状态、健康检查、用户信息、模型列表等基础 API。
 */

import { describe, it, expect, beforeAll } from 'vitest'
import { ChatGPTProvider } from '../../../../src/providers/chatgpt/index.js'
import {
  loadTestEnv,
  canRunIntegrationTest,
  loadCredentials,
  setupProxy,
} from '../../../helpers/index.js'

const env = loadTestEnv()
const shouldRun = canRunIntegrationTest(env)

describe.skipIf(!shouldRun)('ChatGPT 账号管理集成测试', () => {
  let provider: ChatGPTProvider
  let credentials: ReturnType<typeof loadCredentials>

  beforeAll(async () => {
    await setupProxy(env.proxy)
    credentials = loadCredentials('chatgpt')
    const accessToken = credentials?.accessToken || ''
    provider = new ChatGPTProvider({ accessToken })
  })

  it('应能获取账号状态', async () => {
    if (!credentials?.accessToken) return

    const status = await provider.getAccountStatus()
    expect(status).toBeDefined()
    expect(status.valid).toBe(true)

    console.log(`[账号] 状态: valid=${status.valid}`)
    if (status.email) console.log(`[账号] 邮箱: ${status.email}`)
    if (status.planType) console.log(`[账号] 套餐: ${status.planType}`)
    if (status.quota) console.log(`[账号] 配额: ${JSON.stringify(status.quota)}`)
  }, 30000)

  it('应能进行健康检查', async () => {
    if (!credentials?.accessToken) return

    const healthy = await provider.healthCheck()
    expect(typeof healthy).toBe('boolean')
    console.log(`[账号] 健康检查: ${healthy}`)
  }, 30000)

  it('应能获取用户信息', async () => {
    if (!credentials?.accessToken) return

    const userInfo = await provider.api.getUserInfo()
    expect(userInfo).toBeDefined()
    expect(userInfo.email).toBeTruthy()

    console.log(`[账号] 用户: ${userInfo.email}, 类型: ${userInfo.type}`)
  }, 30000)

  it('应能列出模型', async () => {
    if (!credentials?.accessToken) return

    const models = await provider.api.listModels()
    expect(models).toBeDefined()

    const modelList = Array.isArray(models) ? models : (models as Record<string, unknown>).models ?? []
    expect(Array.isArray(modelList)).toBe(true)

    console.log(`[账号] 可用模型数量: ${modelList.length}`)
    if (modelList.length > 0) {
      const names = modelList.slice(0, 5).map((m: Record<string, unknown>) => m.slug ?? m.id ?? m.name)
      console.log(`[账号] 前 5 个模型: ${names.join(', ')}`)
    }
  }, 30000)
})

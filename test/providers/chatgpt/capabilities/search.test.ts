/**
 * ChatGPT 搜索集成测试
 *
 * 测试 ChatGPT 搜索能力。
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

describe.skipIf(!shouldRun)('ChatGPT 搜索集成测试', () => {
  let provider: ChatGPTProvider
  let credentials: ReturnType<typeof loadCredentials>

  beforeAll(async () => {
    await setupProxy(env.proxy)
    credentials = loadCredentials('chatgpt')
    const accessToken = credentials?.accessToken || ''
    provider = new ChatGPTProvider({ accessToken })
  })

  it('应能执行搜索', async () => {
    if (!credentials?.accessToken) return

    try {
      const result = await provider.api.search('今天天气怎么样')

      expect(result).toBeDefined()
      // 搜索结果可能包含 answer 和/或 sources
      console.log(`[搜索] 结果类型: ${JSON.stringify(Object.keys(result))}`)

      if (result.answer) {
        console.log(`[搜索] 回答: ${result.answer.substring(0, 200)}`)
      }
      if (result.sources) {
        console.log(`[搜索] 来源数量: ${result.sources.length}`)
      }
    } catch (error) {
      if (error instanceof Error && (error.message.includes('403') || error.message.includes('429'))) {
        console.log(`[搜索] ${error.message.includes('403') ? '403' : '429 限流'}，跳过`)
        return
      }
      throw error
    }
  }, 120000)
})

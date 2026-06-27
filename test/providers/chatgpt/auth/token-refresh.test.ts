/**
 * ChatGPT Token 刷新集成测试
 *
 * 依赖注册测试保存的凭据（test/.credentials.json）
 * 如果没有已保存的凭据则自动跳过。
 */

import { describe, it, expect, beforeAll } from 'vitest'
import { ChatGPTTokenRefresh } from '../../../../src/providers/chatgpt/auth/token-refresh.js'
import {
  loadTestEnv,
  setupProxy,
  createTestLogger,
  chatgptAccountManager,
  type SavedCredentials,
} from '../../../helpers/index.js'

const env = loadTestEnv()

describe('ChatGPT Token 刷新集成测试', () => {
  let tokenRefresh: ChatGPTTokenRefresh
  let credentials: SavedCredentials

  beforeAll(async () => {
    await setupProxy(env.proxy)
    const logger = createTestLogger('chatgpt', 'token-refresh')
    tokenRefresh = new ChatGPTTokenRefresh({
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
    })
    await chatgptAccountManager.initialize(env)
    credentials = await chatgptAccountManager.getCredential(env)
  })

  it('应能使用 refresh_token 刷新 access_token', async () => {
    if (!credentials?.refreshToken) {
      console.log('[Token刷新] 没有已保存的 refreshToken，跳过')
      return
    }

    const result = await tokenRefresh.refresh(credentials.refreshToken)

    expect(result).toBeDefined()
    if (!result.success) {
      // 刷新失败，标记账号为异常
      await chatgptAccountManager.markBad(credentials.email, env)
      throw new Error(`Token 刷新失败 for ${credentials.email}: ${result.error}`)
    }
    expect(result.success).toBe(true)
    expect(result.accessToken).toBeTruthy()
    expect(result.accessToken).not.toBe(credentials.accessToken)

    console.log(`[Token刷新] 刷新成功，新 token 前 20 字符: ${result.accessToken?.substring(0, 20)}...`)
    if (result.expiresIn) {
      console.log(`[Token刷新] 过期时间: ${result.expiresIn} 秒`)
    }
  }, 30000)

  it('应能批量刷新多个 token', async () => {
    if (!credentials?.refreshToken) {
      console.log('[Token刷新] 没有已保存的 refreshToken，跳过')
      return
    }

    const results = await tokenRefresh.refreshBatch([credentials.refreshToken])

    expect(results).toHaveLength(1)
    if (!results[0].success) {
      await chatgptAccountManager.markBad(credentials.email, env)
      throw new Error(`批量刷新失败 for ${credentials.email}: ${results[0].error}`)
    }
    expect(results[0].success).toBe(true)
    expect(results[0].accessToken).toBeTruthy()
  }, 30000)

  it('使用无效 refresh_token 应返回失败', async () => {
    const result = await tokenRefresh.refresh('invalid_refresh_token_xxx')

    expect(result.success).toBe(false)
    expect(result.error).toBeTruthy()
    expect(result.accessToken).toBe('')

    console.log(`[Token刷新] 无效 token 错误: ${result.error}`)
  })

  it('isTokenExpired 应正确判断 token 过期状态', () => {
    if (!credentials?.accessToken) {
      console.log('[Token刷新] 没有已保存的 accessToken，跳过')
      return
    }

    const isExpired = ChatGPTTokenRefresh.isTokenExpired(credentials.accessToken)
    console.log(`[Token刷新] 当前 token 是否过期: ${isExpired}`)

    // 构造一个明显过期的 token
    const expiredPayload = Buffer.from(JSON.stringify({ exp: 1 })).toString('base64url')
    const fakeExpiredToken = `header.${expiredPayload}.signature`
    expect(ChatGPTTokenRefresh.isTokenExpired(fakeExpiredToken)).toBe(true)

    // 构造一个未过期的 token
    const futurePayload = Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 3600 })).toString('base64url')
    const fakeValidToken = `header.${futurePayload}.signature`
    expect(ChatGPTTokenRefresh.isTokenExpired(fakeValidToken)).toBe(false)
  })

  it('getTokenEmail 应从 token 中提取 email', () => {
    if (!credentials?.accessToken) {
      console.log('[Token刷新] 没有已保存的 accessToken，跳过')
      return
    }

    const email = ChatGPTTokenRefresh.getTokenEmail(credentials.accessToken)
    if (email) {
      expect(email).toContain('@')
      console.log(`[Token刷新] Token 中的 email: ${email}`)
    } else {
      console.log(`[Token刷新] Token 中未包含 email 信息`)
    }
  })

  it('refreshIfExpired 应在 token 未过期时返回原 token', async () => {
    if (!credentials?.accessToken || !credentials?.refreshToken) {
      console.log('[Token刷新] 没有已保存的凭据，跳过')
      return
    }

    // 如果 token 未过期，应返回原 token
    const isExpired = ChatGPTTokenRefresh.isTokenExpired(credentials.accessToken)
    if (!isExpired) {
      const result = await tokenRefresh.refreshIfExpired(credentials.accessToken, credentials.refreshToken)
      expect(result).toBe(credentials.accessToken)
      console.log(`[Token刷新] Token 未过期，返回原 token`)
    } else {
      const result = await tokenRefresh.refreshIfExpired(credentials.accessToken, credentials.refreshToken)
      expect(result).toBeTruthy()
      expect(result).not.toBe(credentials.accessToken)
      console.log(`[Token刷新] Token 已过期，刷新后获得新 token`)
    }
  }, 30000)
})

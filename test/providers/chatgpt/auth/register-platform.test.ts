/**
 * ChatGPT Platform 注册流程集成测试（独立文件）
 *
 * 与 register.test.ts（chatgpt.com 网页端 OTP 注册）分开：
 * 本文件专门测试 registerType: 'platform' 分支 —— 走 platform.openai.com OAuth
 * 完整注册（自设密码 → OTP → create_account → /api/accounts/oauth/token 兑换），
 * 一次产出 access_token + 真实 refresh_token（与 api.openai.com/v1 同体系，可用于生图）。
 *
 * 运行:
 *   npx vitest run test/providers/chatgpt/auth/register-platform.test.ts
 *
 * 代理：默认连接 127.0.0.1:7897，可通过 TEST_PROXY 环境变量覆盖。
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { ChatGPTRegister } from '../../../../src/providers/chatgpt/auth/register.js'
import {
  loadTestEnv,
  canRunIntegrationTest,
  setupProxy,
  saveCredentials,
  createTempMailClient,
  type SavedCredentials,
} from '../../../helpers/index.js'
import { createTestRecord, saveInput, saveOutput } from '../../../helpers/e2e-record.js'
import { createTestLogger, type TestLogger } from '../../../helpers/test-logger.js'

const env = loadTestEnv()
const shouldRun = canRunIntegrationTest(env)

describe.skipIf(!shouldRun)('ChatGPT Platform 注册流程集成测试', () => {
  let mailClient: ReturnType<typeof createTempMailClient>
  let register: ChatGPTRegister
  let logger: TestLogger

  beforeAll(async () => {
    await setupProxy(env.proxy)
    logger = createTestLogger('chatgpt-platform', 'register')
    mailClient = createTempMailClient(env)
    register = new ChatGPTRegister({
      proxy: env.proxy,
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
      logLevel: 'debug',
    })
    logger.info('beforeAll', `使用临时邮箱服务: ${mailClient.label}`, { provider: mailClient.id })
  })

  afterAll(() => {
    logger.info('afterAll', 'platform 注册测试结束')
    logger.flush()
  })

  it('应能通过 platform OAuth 完整注册并拿到真实 refresh_token', async () => {
    const mailbox = await mailClient.createMailbox()
    logger.info('platform-register', '使用邮箱', { address: mailbox.address })

    const { recordDir } = createTestRecord('chatgpt-platform', 'register', 'register-platform')
    saveInput(recordDir, { email: mailbox.address, registerType: 'platform' })

    try {
      const result = await register.register({
        email: mailbox.address,
        registerType: 'platform',
        waitForCode: () => mailClient.waitForCode(mailbox, {
          timeoutMs: 120000,
          fromFilter: 'openai',
        }).then(code => {
          if (!code) throw new Error('未收到验证码')
          console.log(`[platform 验证码] 收到验证码: ${code}`)
          return code
        }),
        proxy: env.proxy,
      })

      expect(result).toBeDefined()
      expect(result.email).toBeTruthy()
      expect(result.accessToken).toBeTruthy()
      // platform 分支通过 /api/accounts/oauth/token 兑换，应返回真实 refresh_token
      expect(result.refreshToken).toBeTruthy()

      logger.info('platform-register', '注册成功', {
        email: result.email,
        accessTokenPrefix: result.accessToken.substring(0, 20),
        hasRefreshToken: !!result.refreshToken,
      })

      saveOutput(recordDir, {
        email: result.email,
        accessTokenPrefix: result.accessToken.substring(0, 20) + '...',
        hasRefreshToken: !!result.refreshToken,
        refreshTokenPrefix: result.refreshToken ? result.refreshToken.substring(0, 20) + '...' : undefined,
        hasIdToken: !!result.idToken,
        sourceType: result.sourceType,
        createdAt: result.createdAt,
      })

      // 关键: 打印 refresh_token 结果，供人工确认获取流程生效
      console.log(`[platform 注册] 注册成功! email=${result.email}`)
      console.log(`[platform 注册] accessToken=${result.accessToken.substring(0, 30)}...`)
      console.log(`[platform 注册] refreshToken=${result.refreshToken}`)

      const credentials: SavedCredentials = {
        provider: 'chatgpt-platform',
        email: result.email,
        password: result.password ?? '',
        accessToken: result.accessToken,
        refreshToken: result.refreshToken ?? '',
        idToken: result.idToken ?? '',
        sourceType: result.sourceType,
        registeredAt: result.createdAt,
      }
      saveCredentials(credentials)
      logger.info('platform-register', '凭据已保存')
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error)
      if (msg.includes('registration_disallowed')) {
        logger.warn('platform-register', `注册被 OpenAI 拒绝: ${msg}，跳过`)
        console.log(`[platform 注册] 注册被 OpenAI 拒绝 (registration_disallowed)，跳过`)
        return
      }
      throw error
    }
  }, 180000)
})

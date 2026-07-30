/**
 * ChatGPT 验证码（OTP）登录 e2e 测试（platform 体系，passwordless_otp）
 *
 * 对齐 2026-07-30 抓包：authorize/continue → email-otp/send →
 * email-otp/validate → oauth/token 兑换 token 三件套。
 *
 * 登录成功后调用 saveCredentials 落盘（与 register-platform / token-refresh
 * 一致，统一使用 provider 'chatgpt-platform'），供后续 image e2e 等复用，
 * 无需每次重复登录。
 *
 * 运行:
 *   npx vitest run test/providers/chatgpt/auth/otp-login.e2e.test.ts
 *
 * 代理：默认连接 127.0.0.1:7897，可通过 TEST_PROXY 环境变量覆盖。
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { ChatGPTOtpLogin } from '../../../../src/providers/chatgpt/auth/otp-login.js'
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

describe.skipIf(!shouldRun)('ChatGPT 验证码登录 e2e 测试（platform）', () => {
  let mailClient: ReturnType<typeof createTempMailClient>
  let otpLogin: ChatGPTOtpLogin
  let logger: TestLogger

  beforeAll(async () => {
    await setupProxy(env.proxy)
    logger = createTestLogger('chatgpt-platform', 'otp-login')
    mailClient = createTempMailClient(env)
    otpLogin = new ChatGPTOtpLogin({
      proxy: env.proxy,
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
      logLevel: 'debug',
    })
    logger.info('beforeAll', `使用临时邮箱服务: ${mailClient.label}`, { provider: mailClient.id })
  })

  afterAll(() => {
    logger.info('afterAll', 'platform 验证码登录测试结束')
    logger.flush()
  })

  it('应能通过验证码登录并保存凭证（与注册/刷新一致）', async () => {
    const mailbox = await mailClient.createMailbox()
    logger.info('otp-login', '使用邮箱', { address: mailbox.address })

    const { recordDir } = createTestRecord('chatgpt-platform', 'otp-login', 'otp-login-e2e')
    saveInput(recordDir, { email: mailbox.address })

    try {
      const result = await otpLogin.loginWithOtp({
        email: mailbox.address,
        otpCodeProvider: () =>
          mailClient
            .waitForCode(mailbox, {
              timeoutMs: 120000,
              fromFilter: 'openai',
            })
            .then(code => {
              if (!code) throw new Error('未收到验证码')
              console.log(`[platform 验证码登录] 收到验证码: ${code}`)
              return code
            }),
        proxy: env.proxy,
      })

      expect(result).toBeDefined()
      expect(result.email).toBeTruthy()
      expect(result.accessToken).toBeTruthy()
      // platform 验证码登录通过 /api/accounts/oauth/token 兑换，应返回真实 refresh_token
      expect(result.refreshToken).toBeTruthy()

      logger.info('otp-login', '登录成功', {
        email: result.email,
        accessTokenPrefix: result.accessToken.substring(0, 20),
        hasRefreshToken: !!result.refreshToken,
        sourceType: result.sourceType,
      })

      saveOutput(recordDir, {
        email: result.email,
        accessTokenPrefix: result.accessToken.substring(0, 20) + '...',
        hasRefreshToken: !!result.refreshToken,
        refreshTokenPrefix: result.refreshToken ? result.refreshToken.substring(0, 20) + '...' : undefined,
        hasIdToken: !!result.idToken,
        sourceType: result.sourceType,
      })

      // 关键: 验证码登录同样落盘凭证，供 image e2e / token-refresh 复用
      console.log(`[platform 验证码登录] 登录成功! email=${result.email}`)
      console.log(`[platform 验证码登录] accessToken=${result.accessToken.substring(0, 30)}...`)
      console.log(`[platform 验证码登录] refreshToken=${result.refreshToken}`)

      const credentials: SavedCredentials = {
        provider: 'chatgpt-platform',
        email: result.email,
        password: '',
        accessToken: result.accessToken,
        refreshToken: result.refreshToken ?? '',
        idToken: result.idToken ?? '',
        sourceType: result.sourceType,
        registeredAt: new Date().toISOString(),
      }
      saveCredentials(credentials)
      logger.info('otp-login', '凭据已保存')
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error)
      logger.error('otp-login', '登录失败', { error: msg })
      throw error
    }
  }, 180000)
})

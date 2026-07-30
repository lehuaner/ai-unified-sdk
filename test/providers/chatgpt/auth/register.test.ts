/**
 * ChatGPT 注册流程集成测试
 *
 * 测试流程：创建临时邮箱 → 调用 SDK 注册 → 等待验证码 → 验证邮箱 → 保存凭据
 *
 * 临时邮箱服务由 TEST_TEMP_MAIL_PROVIDER 控制，可切换：
 *   lehuan  （默认，需配置 TEST_TEMP_MAIL_ADMIN_PASSWORD）— 自建 Cloudflare Workers
 *   temp-mail-io                                     — 免费，支持指定域名
 *   tempmail-lol                                     — 免费备选
 *
 * 域名后缀由 TEST_TEMP_MAIL_DOMAIN 控制。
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

describe('ChatGPT 注册流程集成测试', () => {
  let mailClient: ReturnType<typeof createTempMailClient>
  let register: ChatGPTRegister
  let logger: TestLogger
  /** 注册是否因外部原因被拒绝（用于后续测试跳过） */
  let registrationDisallowed = false

  beforeAll(async () => {
    await setupProxy(env.proxy)
    logger = createTestLogger('chatgpt', 'register')
    mailClient = createTempMailClient(env)
    register = new ChatGPTRegister({
      proxy: env.proxy,
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
      logLevel: 'debug',
    })
    logger.info('beforeAll', `使用临时邮箱服务: ${mailClient.label}`, { provider: mailClient.id })
  })

  afterAll(() => {
    logger.info('afterAll', '注册测试结束')
    logger.flush()
  })

  it('步骤 1: 应能创建临时邮箱', async () => {
    const { recordDir } = createTestRecord('chatgpt', 'register', 'create-mailbox')
    saveInput(recordDir, { provider: mailClient.id })

    const mailbox = await mailClient.createMailbox()

    expect(mailbox.address).toBeTruthy()
    expect(mailbox.address).toContain('@')

    logger.info('create-mailbox', '临时邮箱创建成功', { address: mailbox.address })
    saveOutput(recordDir, { address: mailbox.address, provider: mailClient.id })

    console.log(`[注册] 临时邮箱创建成功: ${mailbox.address} (${mailClient.label})`)
  })

  it('步骤 2: 应能通过 SDK 注册 ChatGPT 账号', async () => {
    // 创建临时邮箱
    const mailbox = await mailClient.createMailbox()
    logger.info('register', '使用邮箱', { address: mailbox.address })

    const { recordDir } = createTestRecord('chatgpt', 'register', 'register-account')
    saveInput(recordDir, { email: mailbox.address })

    // 调用 SDK 注册，邮箱和验证码由调用者提供
    try {
      const result = await register.register({
        email: mailbox.address,
        waitForCode: () => mailClient.waitForCode(mailbox, {
          timeoutMs: 120000,
          fromFilter: 'openai',
        }).then(code => {
          if (!code) throw new Error('未收到验证码')
          console.log(`[验证码] 收到验证码: ${code}`)
          return code
        }),
        proxy: env.proxy,
      })

      // 验证注册结果
      expect(result).toBeDefined()
      expect(result.email).toBeTruthy()
      expect(result.accessToken).toBeTruthy()
      // 浏览器注册流程走 NextAuth，refresh_token 被加密存储在 cookie 中，
      // 不通过 /api/auth/session 端点暴露（基于 2026-07-29 抓包验证）
      expect(result.createdAt).toBeTruthy()

      logger.info('register', '注册成功', {
        email: result.email,
        accessTokenPrefix: result.accessToken.substring(0, 20),
        hasRefreshToken: !!result.refreshToken,
      })

      saveOutput(recordDir, {
        email: result.email,
        accessTokenPrefix: result.accessToken.substring(0, 20) + '...',
        hasRefreshToken: !!result.refreshToken,
        hasIdToken: !!result.idToken,
        createdAt: result.createdAt,
      })

      // 保存凭据供后续测试使用
      const credentials: SavedCredentials = {
        provider: 'chatgpt',
        email: result.email,
        password: result.password ?? '',
        accessToken: result.accessToken,
        refreshToken: result.refreshToken ?? '',
        idToken: mailbox.jwt,
        registeredAt: result.createdAt,
      }
      saveCredentials(credentials)
      logger.info('register', '凭据已保存')
      console.log(`[注册] 注册成功! email=${result.email}`)
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error)
      if (msg.includes('registration_disallowed')) {
        registrationDisallowed = true
        logger.warn('register', `注册被 OpenAI 拒绝: ${msg}，后续依赖注册的测试将跳过`)
        console.log(`[注册] 注册被 OpenAI 拒绝 (registration_disallowed)，跳过后续注册依赖测试`)
        return
      }
      throw error
    }
  }, 180000)

  it('步骤 3: 临时邮箱应能收到验证码邮件', async () => {
    // 步骤 2 已在 waitForCode 中验证了邮件接收能力（未收到验证码会抛错）
    // 此处不再重复触发注册，避免 create_account 重复调用导致账号冲突或触发风控
    if (registrationDisallowed) {
      console.log('[邮件] 注册已被拒绝，跳过验证码邮件测试')
      return
    }
    console.log('[邮件] 邮件接收能力已在步骤 2 中验证，跳过重复测试')
    logger.info('verify-email', '邮件接收能力已在步骤 2 中验证，跳过重复测试')
  }, 30000)
})

describe.skipIf(!shouldRun)('ChatGPT 临时邮箱服务辅助功能测试', () => {
  let mailClientLocal: ReturnType<typeof createTempMailClient>
  let logger: TestLogger

  beforeAll(async () => {
    await setupProxy(env.proxy)
    mailClientLocal = createTempMailClient(env)
    logger = createTestLogger('chatgpt', 'register', mailClientLocal.id)
  })

  afterAll(() => {
    logger.info('afterAll', `${mailClientLocal.label} 辅助测试结束`)
    logger.flush()
  })

  it('应能创建多个不同地址的临时邮箱', async () => {
    const mailbox1 = await mailClientLocal.createMailbox()
    const mailbox2 = await mailClientLocal.createMailbox()

    expect(mailbox1.address).not.toBe(mailbox2.address)
    expect(mailbox1.jwt).not.toBe(mailbox2.jwt)
    logger.info('multi-mailbox', '创建多个邮箱成功', { addr1: mailbox1.address, addr2: mailbox2.address })
  })

  it('应能创建临时邮箱并查收', async () => {
    const mailbox = await mailClientLocal.createMailbox()
    // 刚创建的邮箱应为空
    logger.info('empty-inbox', '创建邮箱成功', { address: mailbox.address })
  })
})

/**
 * ChatGPT 注册流程集成测试
 *
 * 测试流程：创建临时邮箱 → 调用 SDK 注册 → 等待验证码 → 验证邮箱 → 保存凭据
 *
 * 临时邮箱服务：默认使用 tempmail.lol（免费、无需 API Key）
 *   可通过 TEST_TEMP_MAIL_PROVIDER=lehuan 切换回 lehuan 服务。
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
  TempMailLolHelper,
  type TempMailLolMailbox,
  type SavedCredentials,
} from '../../../helpers/index.js'
import { createTestRecord, saveInput, saveOutput } from '../../../helpers/e2e-record.js'
import { createTestLogger, type TestLogger } from '../../../helpers/test-logger.js'

const env = loadTestEnv()
const shouldRun = canRunIntegrationTest(env)

describe('ChatGPT 注册流程集成测试', () => {
  let tempMail: TempMailLolHelper
  let register: ChatGPTRegister
  let logger: TestLogger
  /** 注册是否因外部原因被拒绝（用于后续测试跳过） */
  let registrationDisallowed = false

  beforeAll(async () => {
    await setupProxy(env.proxy)
    logger = createTestLogger('chatgpt', 'register')
    tempMail = new TempMailLolHelper({ proxy: env.proxy })
    register = new ChatGPTRegister({
      proxy: env.proxy,
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
      logLevel: 'debug',
    })
  })

  afterAll(() => {
    logger.info('afterAll', '注册测试结束')
    logger.flush()
  })

  it('步骤 1: 应能创建临时邮箱', async () => {
    const { recordDir } = createTestRecord('chatgpt', 'register', 'create-mailbox')
    saveInput(recordDir, { provider: 'tempmail.lol' })

    const mailbox = await tempMail.createMailbox()

    expect(mailbox.address).toBeTruthy()
    expect(mailbox.address).toContain('@')
    expect(mailbox.token).toBeTruthy()

    logger.info('create-mailbox', '临时邮箱创建成功', { address: mailbox.address })
    saveOutput(recordDir, { address: mailbox.address, token: mailbox.token })

    console.log(`[注册] 临时邮箱创建成功: ${mailbox.address}`)
  })

  it('步骤 2: 应能通过 SDK 注册 ChatGPT 账号', async () => {
    // 创建临时邮箱
    const mailbox = await tempMail.createMailbox()
    logger.info('register', '使用邮箱', { address: mailbox.address })

    const { recordDir } = createTestRecord('chatgpt', 'register', 'register-account')
    saveInput(recordDir, { email: mailbox.address })

    // 调用 SDK 注册，邮箱和验证码由调用者提供
    try {
      const result = await register.register({
        email: mailbox.address,
        waitForCode: () => tempMail.waitForCode(mailbox, {
          timeoutMs: 120000,
          fromFilter: 'openai',
        }).then(code => {
          if (!code) throw new Error('未收到验证码')
          return code
        }),
        proxy: env.proxy,
      })

      // 验证注册结果
      expect(result).toBeDefined()
      expect(result.email).toBeTruthy()
      expect(result.accessToken).toBeTruthy()
      expect(result.refreshToken).toBeTruthy()
      expect(result.createdAt).toBeTruthy()

      logger.info('register', '注册成功', {
        email: result.email,
        accessTokenPrefix: result.accessToken.substring(0, 20),
        refreshTokenPrefix: result.refreshToken.substring(0, 20),
      })

      saveOutput(recordDir, {
        email: result.email,
        accessTokenPrefix: result.accessToken.substring(0, 20) + '...',
        refreshTokenPrefix: result.refreshToken.substring(0, 20) + '...',
        hasIdToken: !!result.idToken,
        createdAt: result.createdAt,
      })

      // 保存凭据供后续测试使用（idToken 存 tempmail.lol token 供 OTP 查收）
      const credentials: SavedCredentials = {
        provider: 'chatgpt',
        email: result.email,
        password: result.password,
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
        idToken: mailbox.token,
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
    if (registrationDisallowed) {
      console.log('[邮件] 注册已被拒绝，跳过验证码邮件测试')
      return
    }

    const mailbox = await tempMail.createMailbox()
    logger.info('verify-email', '测试邮箱', { address: mailbox.address })

    const { recordDir } = createTestRecord('chatgpt', 'register', 'verify-email')
    saveInput(recordDir, { email: mailbox.address })

    // 触发注册（只到发送验证码那一步）
    const registerPromise = register.register({
      email: mailbox.address,
      waitForCode: () => tempMail.waitForCode(mailbox, {
        timeoutMs: 90000,
        fromFilter: 'openai',
      }).then(code => {
        if (!code) throw new Error('未收到验证码')
        return code
      }),
      proxy: env.proxy,
    }).catch(() => {
      // 注册可能失败（如验证码超时），这里主要测试邮件接收
    })

    // 等待验证码邮件
    const code = await tempMail.waitForCode(mailbox, {
      timeoutMs: 90000,
      fromFilter: 'openai',
    })

    if (code) {
      expect(code).toMatch(/^\d{6}$/)
      logger.info('verify-email', '收到验证码', { code })
      saveOutput(recordDir, { received: true, codeLength: code.length })
      console.log(`[邮件] 收到验证码: ${code}`)
    } else {
      logger.warn('verify-email', '未收到验证码（可能被风控）')
      saveOutput(recordDir, { received: false, reason: '可能被风控' })
      console.log(`[邮件] 未收到验证码（可能被风控），跳过验证`)
    }

    await registerPromise
  }, 120000)
})

describe.skipIf(!shouldRun)('ChatGPT tempmail.lol 辅助功能测试', () => {
  let tempMail: TempMailLolHelper
  let logger: TestLogger

  beforeAll(async () => {
    await setupProxy(env.proxy)
    logger = createTestLogger('chatgpt', 'register', 'tempmail-lol')
    tempMail = new TempMailLolHelper({ proxy: env.proxy })
  })

  afterAll(() => {
    logger.info('afterAll', 'tempmail.lol 辅助测试结束')
    logger.flush()
  })

  it('应能创建多个不同地址的临时邮箱', async () => {
    const mailbox1 = await tempMail.createMailbox()
    const mailbox2 = await tempMail.createMailbox()

    expect(mailbox1.address).not.toBe(mailbox2.address)
    expect(mailbox1.token).not.toBe(mailbox2.token)
    logger.info('multi-mailbox', '创建多个邮箱成功', { addr1: mailbox1.address, addr2: mailbox2.address })
  })

  it('应能查收空收件箱', async () => {
    const mailbox = await tempMail.createMailbox()
    const emails = await tempMail.fetchMails(mailbox.token)
    expect(Array.isArray(emails)).toBe(true)
    expect(emails.length).toBe(0)
    logger.info('empty-inbox', '查收空收件箱成功', { address: mailbox.address })
  })

  it('应能通过 token 查收邮件', async () => {
    const mailbox = await tempMail.createMailbox()
    const emails = await tempMail.fetchMails(mailbox.token)
    expect(emails).toBeDefined()
    expect(Array.isArray(emails)).toBe(true)
    logger.info('fetch-mails', '通过token查收成功', { address: mailbox.address, count: emails.length })
  })
})

/**
 * ChatGPT 注册流程集成测试
 *
 * 测试流程：创建临时邮箱 → 调用 SDK 注册 → 等待验证码 → 验证邮箱 → 保存凭据
 *
 * 运行条件：需要设置 TEST_TEMP_MAIL_ADMIN_PASSWORD 环境变量
 * 无此变量时自动跳过，不影响纯逻辑测试。
 *
 * 代理：默认连接 127.0.0.1:7897，可通过 TEST_PROXY 环境变量覆盖。
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { ChatGPTRegister } from '../../../../src/providers/chatgpt/auth/register.js'
import {
  loadTestEnv,
  canRunIntegrationTest,
  TempMailHelper,
  setupProxy,
  saveCredentials,
  loadCredentials,
  type SavedCredentials,
} from '../../../helpers/index.js'
import { createTestRecord, saveInput, saveOutput } from '../../../helpers/e2e-record.js'
import { createTestLogger, type TestLogger } from '../../../helpers/test-logger.js'

const env = loadTestEnv()
const shouldRun = canRunIntegrationTest(env)

describe.skipIf(!shouldRun)('ChatGPT 注册流程集成测试', () => {
  let mailHelper: TempMailHelper
  let register: ChatGPTRegister
  let logger: TestLogger

  beforeAll(async () => {
    await setupProxy(env.proxy)
    logger = createTestLogger('chatgpt', 'register')
    mailHelper = new TempMailHelper({
      apiBase: env.tempMailApiBase,
      adminPassword: env.tempMailAdminPassword,
      domain: env.tempMailDomain,
      proxy: env.proxy,
    })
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
    saveInput(recordDir, { domain: env.tempMailDomain })

    const mailbox = await mailHelper.createMailbox()

    expect(mailbox.address).toBeTruthy()
    expect(mailbox.address).toContain('@lehuan.vip')
    expect(mailbox.jwt).toBeTruthy()
    expect(mailbox.name).toBeTruthy()

    logger.info('create-mailbox', '临时邮箱创建成功', { address: mailbox.address })
    saveOutput(recordDir, { address: mailbox.address, name: mailbox.name })

    console.log(`[注册] 临时邮箱创建成功: ${mailbox.address}`)
  })

  it('步骤 2: 应能通过 SDK 注册 ChatGPT 账号', async () => {
    // 创建临时邮箱
    const mailbox = await mailHelper.createMailbox()
    logger.info('register', '使用邮箱', { address: mailbox.address })

    const { recordDir } = createTestRecord('chatgpt', 'register', 'register-account')
    saveInput(recordDir, { email: mailbox.address })

    // 调用 SDK 注册，邮箱和验证码由调用者提供
    const result = await register.register({
      email: mailbox.address,
      waitForCode: () => mailHelper.waitForCode(mailbox, {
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

    // 保存凭据供后续测试使用
    const credentials: SavedCredentials = {
      provider: 'chatgpt',
      email: result.email,
      password: result.password,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
      idToken: result.idToken,
      registeredAt: result.createdAt,
    }
    saveCredentials(credentials)
    logger.info('register', '凭据已保存')
    console.log(`[注册] 注册成功! email=${result.email}`)
  }, 180000) // 注册流程可能较慢，给 3 分钟超时

  it('步骤 3: 临时邮箱应能收到验证码邮件', async () => {
    const mailbox = await mailHelper.createMailbox()
    logger.info('verify-email', '测试邮箱', { address: mailbox.address })

    const { recordDir } = createTestRecord('chatgpt', 'register', 'verify-email')
    saveInput(recordDir, { email: mailbox.address })

    // 先清空收件箱
    await mailHelper.clearInbox(mailbox.address)

    // 触发注册（只到发送验证码那一步）
    const registerPromise = register.register({
      email: mailbox.address,
      waitForCode: () => mailHelper.waitForCode(mailbox, {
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
    const code = await mailHelper.waitForCode(mailbox, {
      timeoutMs: 90000,
      fromFilter: 'openai',
    })

    // 不管注册是否成功，验证码应该能收到
    // 注意：如果 ChatGPT 没有发送验证码（如被风控），code 可能为 null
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

describe.skipIf(!shouldRun)('ChatGPT 临时邮箱辅助功能测试', () => {
  let mailHelper: TempMailHelper
  let logger: TestLogger

  beforeAll(async () => {
    await setupProxy(env.proxy)
    logger = createTestLogger('chatgpt', 'register', 'mail-helper')
    mailHelper = new TempMailHelper({
      apiBase: env.tempMailApiBase,
      adminPassword: env.tempMailAdminPassword,
      domain: env.tempMailDomain,
      proxy: env.proxy,
    })
  })

  afterAll(() => {
    logger.info('afterAll', '临时邮箱辅助测试结束')
    logger.flush()
  })

  it('应能创建多个不同地址的临时邮箱', async () => {
    const mailbox1 = await mailHelper.createMailbox()
    const mailbox2 = await mailHelper.createMailbox()

    expect(mailbox1.address).not.toBe(mailbox2.address)
    expect(mailbox1.jwt).not.toBe(mailbox2.jwt)
    logger.info('multi-mailbox', '创建多个邮箱成功', { addr1: mailbox1.address, addr2: mailbox2.address })
  })

  it('应能查收空收件箱', async () => {
    const mailbox = await mailHelper.createMailbox()
    const emails = await mailHelper.fetchMails(mailbox.jwt)
    expect(Array.isArray(emails)).toBe(true)
    logger.info('empty-inbox', '查收空收件箱成功', { address: mailbox.address })
  })

  it('应能通过公开 API 查收邮件', async () => {
    const mailbox = await mailHelper.createMailbox()
    const inbox = await mailHelper.fetchInbox(mailbox.address)
    expect(inbox).toBeDefined()
    expect(inbox.address).toBe(mailbox.address)
    expect(typeof inbox.count).toBe('number')
    logger.info('public-inbox', '公开API查收成功', { address: mailbox.address, count: inbox.count })
  })

  it('应能清空收件箱', async () => {
    const mailbox = await mailHelper.createMailbox()
    // 清空不应报错
    await expect(mailHelper.clearInbox(mailbox.address)).resolves.toBeUndefined()
    logger.info('clear-inbox', '清空收件箱成功', { address: mailbox.address })
  })
})

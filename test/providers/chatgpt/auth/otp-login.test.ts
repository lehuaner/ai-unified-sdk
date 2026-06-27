/**
 * ChatGPT OTP 邮箱验证码登录集成测试
 *
 * 测试流程：
 * - 直接 OTP 登录：输入邮箱 → 收到验证码 → 输入验证码 → 获取 token
 * - 密码+OTP 登录：输入邮箱+密码 → 密码验证通过 → 收到验证码 → 输入验证码 → 获取 token
 *
 * 重要：直接 OTP 测试必须先于密码+OTP 测试运行，因为密码登录会触发 OTP 邮件，
 * 导致收件箱中存在旧验证码干扰后续测试。
 *
 * 临时邮箱：使用 tempmail.lol，通过凭据中保存的 inbox token 查收验证码。
 *   注册时 idToken 字段保存了 tempmail.lol 的 inbox token。
 *
 * 代理：默认连接 127.0.0.1:7897，可通过 TEST_PROXY 环境变量覆盖。
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { ChatGPTOtpLogin } from '../../../../src/providers/chatgpt/auth/otp-login.js'
import { ChatGPTPasswordLogin } from '../../../../src/providers/chatgpt/auth/password-login.js'
import {
  loadTestEnv,
  setupProxy,
  saveCredentials,
  type SavedCredentials,
  chatgptAccountManager,
  TempMailLolHelper,
} from '../../../helpers/index.js'
import { createTestRecord, saveInput, saveOutput } from '../../../helpers/e2e-record.js'
import { createTestLogger, type TestLogger } from '../../../helpers/test-logger.js'

const env = loadTestEnv()

describe('ChatGPT OTP 邮箱验证码登录集成测试', () => {
  let otpLogin: ChatGPTOtpLogin
  let credentials: SavedCredentials
  let tempMail: TempMailLolHelper
  let logger: TestLogger

  beforeAll(async () => {
    await setupProxy(env.proxy)
    logger = createTestLogger('chatgpt', 'otp-login')
    otpLogin = new ChatGPTOtpLogin({
      proxy: env.proxy,
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
      logLevel: 'debug',
    })

    // 使用账号管理器获取健康账号
    await chatgptAccountManager.initialize(env)
    credentials = await chatgptAccountManager.getCredential(env)

    // 初始化 tempmail.lol
    tempMail = new TempMailLolHelper({ proxy: env.proxy })

    logger.info('beforeAll', '初始化完成', {
      email: credentials.email,
      hasAccessToken: !!credentials.accessToken,
      hasInboxToken: !!credentials.idToken,
    })
  })

  afterAll(() => {
    logger.info('afterAll', 'OTP 登录测试结束')
    logger.flush()
  })

  // 直接 OTP 必须先测试，避免密码登录触发的旧验证码干扰
  it('应能使用邮箱+OTP验证码直接登录', async () => {
    const { recordDir } = createTestRecord('chatgpt', 'otp-login', 'direct-otp')
    saveInput(recordDir, { email: credentials.email })

    // 使用 inbox token 等待 OTP 验证码
    const inboxToken = credentials.idToken
    if (!inboxToken) {
      throw new Error(`账号 ${credentials.email} 没有 inbox token（idToken），无法查收 OTP 验证码。此账号可能不是通过 tempmail.lol 注册的。`)
    }

    const waitStartMs = Date.now()
    logger.info('direct-otp', '开始直接 OTP 登录', { email: credentials.email })

    let result
    try {
      result = await otpLogin.loginWithOtp({
        email: credentials.email,
        otpCodeProvider: async () => {
          logger.info('direct-otp', '等待 OTP 验证码邮件...')
          return tempMail.waitForOtpCode(inboxToken, waitStartMs, {
            timeoutMs: 120000,
            fromFilter: 'openai',
          })
        },
        proxy: env.proxy,
      })
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error)
      if (msg.includes('account_deactivated') || msg.includes('invalid_state') || msg.includes('deactivated')) {
        logger.error('direct-otp', `账号 ${credentials.email} 已失效，标记为异常`, { error: msg })
        await chatgptAccountManager.markBad(credentials.email, env)
        throw new Error(`账号 ${credentials.email} 已失效: ${msg}`)
      }
      throw error
    }

    // 验证登录结果
    expect(result).toBeDefined()
    expect(result.accessToken).toBeTruthy()
    expect(result.sourceType).toBe('otp')
    expect(result.email).toBe(credentials.email)

    logger.info('direct-otp', '直接 OTP 登录成功', {
      email: result.email,
      sourceType: result.sourceType,
      accessTokenPrefix: result.accessToken.substring(0, 20),
    })

    saveOutput(recordDir, {
      email: result.email,
      sourceType: result.sourceType,
      accessTokenPrefix: result.accessToken.substring(0, 20) + '...',
      refreshTokenPrefix: result.refreshToken ? result.refreshToken.substring(0, 20) + '...' : '(none)',
    })

    // 更新凭据（直接 OTP 可能没有 refreshToken，保留旧值）
    saveCredentials({
      provider: 'chatgpt',
      email: result.email,
      password: credentials.password,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken ?? credentials.refreshToken,
      idToken: credentials.idToken,
      registeredAt: credentials.registeredAt,
    })

    console.log(`[OTP 登录] 直接 OTP 登录成功! email=${result.email}`)
  }, 180000)

  it('应能使用密码+OTP验证码登录', async () => {
    const { recordDir } = createTestRecord('chatgpt', 'otp-login', 'password-otp')
    saveInput(recordDir, { email: credentials.email })

    const inboxToken = credentials.idToken
    if (!inboxToken) {
      throw new Error(`账号 ${credentials.email} 没有 inbox token（idToken），无法查收 OTP 验证码。`)
    }

    const waitStartMs = Date.now()
    logger.info('password-otp', '开始密码+OTP 登录', { email: credentials.email })

    const passwordLogin = new ChatGPTPasswordLogin({
      proxy: env.proxy,
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
      logLevel: 'debug',
    })

    let result
    try {
      result = await passwordLogin.login({
        email: credentials.email,
        password: credentials.password,
        proxy: env.proxy,
        otpCodeProvider: async () => {
          logger.info('password-otp', '等待 OTP 验证码邮件...')
          return tempMail.waitForOtpCode(inboxToken, waitStartMs, {
            timeoutMs: 120000,
            fromFilter: 'openai',
          })
        },
      })
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error)
      if (msg.includes('account_deactivated') || msg.includes('invalid_state') || msg.includes('deactivated')) {
        logger.error('password-otp', `账号 ${credentials.email} 已失效，标记为异常`, { error: msg })
        await chatgptAccountManager.markBad(credentials.email, env)
        throw new Error(`账号 ${credentials.email} 已失效: ${msg}`)
      }
      throw error
    }

    // 验证登录结果
    expect(result).toBeDefined()
    expect(result.accessToken).toBeTruthy()
    expect(result.refreshToken).toBeTruthy()
    expect(result.idToken).toBeTruthy()
    expect(['password', 'password+otp']).toContain(result.sourceType)
    expect(result.email).toBe(credentials.email)

    logger.info('password-otp', '密码+OTP 登录成功', {
      email: result.email,
      sourceType: result.sourceType,
      accessTokenPrefix: result.accessToken.substring(0, 20),
    })

    saveOutput(recordDir, {
      email: result.email,
      sourceType: result.sourceType,
      accessTokenPrefix: result.accessToken.substring(0, 20) + '...',
      refreshTokenPrefix: result.refreshToken.substring(0, 20) + '...',
    })

    // 更新凭据
    saveCredentials({
      provider: 'chatgpt',
      email: result.email,
      password: credentials.password,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
      idToken: credentials.idToken,
      registeredAt: credentials.registeredAt,
    })

    console.log(`[OTP 登录] 密码+OTP 登录成功! email=${result.email}, sourceType=${result.sourceType}`)
  }, 180000)
})

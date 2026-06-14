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
 * 运行条件：
 * - 需要设置 TEST_TEMP_MAIL_ADMIN_PASSWORD 环境变量
 * - 需要 test/.credentials.json 中有已注册的账号凭据
 *
 * 代理：默认连接 127.0.0.1:7897，可通过 TEST_PROXY 环境变量覆盖。
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { ChatGPTOtpLogin } from '../../../../src/providers/chatgpt/auth/otp-login.js'
import { ChatGPTPasswordLogin } from '../../../../src/providers/chatgpt/auth/password-login.js'
import { AuthenticationError } from '../../../../src/core/errors.js'
import {
  loadTestEnv,
  canRunIntegrationTest,
  loadCredentials,
  setupProxy,
  saveCredentials,
  type SavedCredentials,
} from '../../../helpers/index.js'
import { TempMailHelper, type TempEmail } from '../../../helpers/temp-mail.js'
import { createTestRecord, saveInput, saveOutput } from '../../../helpers/e2e-record.js'
import { createTestLogger, type TestLogger } from '../../../helpers/test-logger.js'

const env = loadTestEnv()
const shouldRun = canRunIntegrationTest(env)

/** 从邮件中提取 6 位验证码 */
function extractOtpCode(email: TempEmail): string | null {
  // 优先从纯文本提取
  const textContent = `${email.subject}\n${email.text}`.trim()
  if (textContent) {
    const match = textContent.match(/\b(\d{6})\b/)
    if (match) return match[1]
  }

  // 从 HTML 提取
  const html = email.html
  if (html) {
    const codePatterns = [
      /(?:verification\s+code|verify|code|验证码|OTP)[^\d]{0,100}?(\d{6})/i,
      /(\d{6})[^\d]{0,50}(?:verification|code|验证码|OTP)/i,
      /<td[^>]*>\s*(\d{6})\s*<\/td>/i,
      /font-size:\s*\d+px[^>]*>\s*(\d{6})\s*</i,
    ]
    for (const pattern of codePatterns) {
      const match = html.match(pattern)
      if (match) return match[1]
    }

    const allMatches = [...html.matchAll(/\b(\d{6})\b/g)]
    if (allMatches.length > 0) {
      return allMatches[allMatches.length - 1][1]
    }
  }

  return null
}

/**
 * 等待 OTP 验证码（只取指定时间戳之后的新邮件）
 *
 * @param tempMail 临时邮箱 helper
 * @param address 邮箱地址
 * @param sinceMs 只取此时间戳之后的邮件
 * @param logger 日志
 * @param timeoutMs 超时时间
 * @returns 验证码
 */
async function waitForOtpCode(
  tempMail: TempMailHelper,
  address: string,
  sinceMs: number,
  logger: TestLogger,
  timeoutMs = 120000,
): Promise<string> {
  const deadline = Date.now() + timeoutMs
  let attempt = 0

  while (Date.now() < deadline) {
    attempt++
    const inbox = await tempMail.fetchInbox(address)
    const openaiEmails = inbox.emails
      .filter(e => e.from.toLowerCase().includes('openai'))
      .filter(e => {
        // 只取 sinceMs 之后的邮件
        const emailTime = new Date(e.date).getTime()
        return emailTime > sinceMs
      })
      // 按时间倒序，取最新的
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    if (attempt <= 3 || openaiEmails.length > 0) {
      logger.info('waitForOtp', `轮询 #${attempt}`, {
        totalEmails: inbox.emails.length,
        openaiEmails: openaiEmails.length,
        sinceMs,
      })
    }

    for (const email of openaiEmails) {
      const code = extractOtpCode(email)
      if (code) {
        logger.info('waitForOtp', '获取到 OTP 验证码', {
          code,
          emailDate: email.date,
          emailSubject: email.subject,
        })
        return code
      }
    }

    await new Promise(r => setTimeout(r, 3000))
  }

  throw new Error(`未收到 OTP 验证码邮件（超时 ${timeoutMs / 1000}s）`)
}

describe.skipIf(!shouldRun)('ChatGPT OTP 邮箱验证码登录集成测试', () => {
  let otpLogin: ChatGPTOtpLogin
  let credentials: SavedCredentials
  let tempMail: TempMailHelper
  let logger: TestLogger

  beforeAll(async () => {
    await setupProxy(env.proxy)
    logger = createTestLogger('chatgpt', 'otp-login')
    otpLogin = new ChatGPTOtpLogin({
      proxy: env.proxy,
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
      logLevel: 'debug',
    })

    // 加载已保存的凭据
    const saved = loadCredentials('chatgpt')
    if (!saved) {
      throw new Error('未找到已注册的账号凭据，请先运行注册测试')
    }
    credentials = saved

    // 初始化临时邮箱
    if (!env.tempMailApiBase || !env.tempMailAdminPassword) {
      throw new Error('需要 TEST_TEMP_MAIL_API_BASE 和 TEST_TEMP_MAIL_ADMIN_PASSWORD 环境变量')
    }
    tempMail = new TempMailHelper({
      apiBase: env.tempMailApiBase,
      adminPassword: env.tempMailAdminPassword,
      domain: 'lehuan.vip',
      proxy: env.proxy,
    })

    logger.info('beforeAll', '初始化完成', {
      email: credentials.email,
      hasAccessToken: !!credentials.accessToken,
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

    // 清空收件箱，确保没有旧邮件
    await tempMail.clearInbox(credentials.email)
    const waitStartMs = Date.now()

    logger.info('direct-otp', '开始直接 OTP 登录', { email: credentials.email })

    const result = await otpLogin.loginWithOtp({
      email: credentials.email,
      otpCodeProvider: async () => {
        logger.info('direct-otp', '等待 OTP 验证码邮件...')
        return waitForOtpCode(tempMail, credentials.email, waitStartMs, logger)
      },
      proxy: env.proxy,
    })

    // 验证登录结果
    expect(result).toBeDefined()
    expect(result.accessToken).toBeTruthy()
    // 直接 OTP 登录走 chatgpt.com NextAuth 流程，refreshToken 和 idToken 可能为空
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
      idToken: result.idToken ?? credentials.idToken,
      registeredAt: credentials.registeredAt,
    })

    console.log(`[OTP 登录] 直接 OTP 登录成功! email=${result.email}`)
  }, 180000)

  it('应能使用密码+OTP验证码登录', async () => {
    const { recordDir } = createTestRecord('chatgpt', 'otp-login', 'password-otp')
    saveInput(recordDir, { email: credentials.email })

    // 清空收件箱
    await tempMail.clearInbox(credentials.email)
    const waitStartMs = Date.now()

    logger.info('password-otp', '开始密码+OTP 登录', { email: credentials.email })

    const passwordLogin = new ChatGPTPasswordLogin({
      proxy: env.proxy,
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
      logLevel: 'debug',
    })

    const result = await passwordLogin.login({
      email: credentials.email,
      password: credentials.password,
      proxy: env.proxy,
      otpCodeProvider: async () => {
        logger.info('password-otp', '等待 OTP 验证码邮件...')
        return waitForOtpCode(tempMail, credentials.email, waitStartMs, logger)
      },
    })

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
      idToken: result.idToken,
      registeredAt: credentials.registeredAt,
    })

    console.log(`[OTP 登录] 密码+OTP 登录成功! email=${result.email}, sourceType=${result.sourceType}`)
  }, 180000)
})

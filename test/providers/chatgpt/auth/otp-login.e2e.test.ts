/**
 * ChatGPT Platform 验证码（OTP）登录 e2e 测试
 *
 * 流程：一轮串行完成 ——
 *   1. 像注册一样新建一个 platform 账号（临时邮箱 + 注册），保存注册凭证；
 *   2. 用刚注册的账号走 OTP 登录（email-otp/send → validate → oauth/token），
 *      登录结果再次保存凭证（sourceType: 'otp'）。
 *
 * 之所以「注册后再 OTP 登录」而非加载既有账号：ChatGPT 账号可用时间太短，
 * 直接加载已保存凭证往往已过期；本测试自成闭环，注册与登录用同一邮箱、同一轮。
 *
 * 运行:
 *   npx vitest run test/providers/chatgpt/auth/otp-login.e2e.test.ts
 */

import { describe, it, expect, beforeAll } from 'vitest'
import { ChatGPTRegister } from '../../../../src/providers/chatgpt/auth/register.js'
import { ChatGPTOtpLogin } from '../../../../src/providers/chatgpt/auth/otp-login.js'
import {
  loadTestEnv,
  canRunIntegrationTest,
  setupProxy,
  createTempMailClient,
  saveCredentials,
  type SavedCredentials,
} from '../../../helpers/index.js'
import { createTestLogger, type TestLogger } from '../../../helpers/test-logger.js'

const env = loadTestEnv()
const shouldRun = canRunIntegrationTest(env)

describe.skipIf(!shouldRun)('ChatGPT Platform OTP 登录 e2e（注册 + 登录一轮完成）', () => {
  let mailClient: ReturnType<typeof createTempMailClient>
  let register: ChatGPTRegister
  let otpLogin: ChatGPTOtpLogin
  let logger: TestLogger

  beforeAll(async () => {
    await setupProxy(env.proxy)
    logger = createTestLogger('chatgpt-platform', 'otp-login-e2e')
    mailClient = createTempMailClient(env)
    register = new ChatGPTRegister({
      proxy: env.proxy,
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
      logLevel: 'debug',
    })
    otpLogin = new ChatGPTOtpLogin({
      proxy: env.proxy,
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
      logLevel: 'debug',
    })
  })

  it('应注册新账号并完成 OTP 登录，两次凭证均保存', async () => {
    // ===== 步骤 A: 注册新账号（与 register-platform.test.ts 同法）=====
    const mailbox = await mailClient.createMailbox()
    logger.info('otp-e2e', '创建临时邮箱', { address: mailbox.address })

    let registerResult
    try {
      registerResult = await register.register({
        email: mailbox.address,
        registerType: 'platform',
        waitForCode: () => mailClient.waitForCode(mailbox, {
          timeoutMs: 120000,
          fromFilter: 'openai',
        }).then(code => {
          if (!code) throw new Error('未收到注册验证码')
          console.log(`[注册] 收到验证码: ${code}`)
          return code
        }),
        proxy: env.proxy,
      })
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error)
      if (msg.includes('registration_disallowed')) {
        logger.warn('otp-e2e', `注册被 OpenAI 拒绝: ${msg}，跳过`)
        console.log(`[注册] 被 OpenAI 拒绝 (registration_disallowed)，跳过`)
        return
      }
      throw error
    }

    expect(registerResult).toBeDefined()
    expect(registerResult.email).toBeTruthy()
    expect(registerResult.accessToken).toBeTruthy()
    expect(registerResult.refreshToken).toBeTruthy()

    // 保存注册凭证
    const registerCredentials: SavedCredentials = {
      provider: 'chatgpt-platform',
      email: registerResult.email,
      password: registerResult.password ?? '',
      accessToken: registerResult.accessToken,
      refreshToken: registerResult.refreshToken ?? '',
      idToken: registerResult.idToken ?? '',
      sourceType: registerResult.sourceType,
      registeredAt: registerResult.createdAt,
    }
    saveCredentials(registerCredentials)
    console.log(`[注册] 成功! email=${registerResult.email}, 凭证已保存`)

    // ===== 步骤 B: 用刚注册的账号做 OTP 登录 =====
    const registerDoneAt = Date.now()
    const otpResult = await otpLogin.loginWithOtp({
      email: mailbox.address,
      proxy: env.proxy,
      otpCodeProvider: () => mailClient.waitForCode(mailbox, {
        timeoutMs: 120000,
        intervalMs: 3000,
        fromFilter: 'openai',
        // 仅取注册之后的 OTP 邮件，避免误取注册验证码（与注册读取方式一致，用 JWT 内部 API）
        sinceMs: registerDoneAt,
      }).then(code => {
        if (!code) throw new Error('未收到 OTP 登录验证码')
        console.log(`[OTP] 收到验证码: ${code}`)
        return code
      }),
    })

    expect(otpResult).toBeDefined()
    expect(otpResult.accessToken).toBeTruthy()
    expect(otpResult.refreshToken).toBeTruthy()

    console.log(`[OTP] 登录成功! accessToken=${otpResult.accessToken.substring(0, 30)}...`)
    console.log(`[OTP] refreshToken=${otpResult.refreshToken ? otpResult.refreshToken.substring(0, 20) + '...' : '(无)'}`)

    // 保存 OTP 登录结果
    const otpCredentials: SavedCredentials = {
      provider: 'chatgpt-platform',
      email: mailbox.address,
      password: registerResult.password ?? '',
      accessToken: otpResult.accessToken,
      refreshToken: otpResult.refreshToken ?? '',
      idToken: otpResult.idToken ?? '',
      sourceType: 'otp',
      registeredAt: new Date().toISOString(),
    }
    saveCredentials(otpCredentials)
    console.log(`[OTP] 登录凭证已保存 (sourceType=otp)`)
  }, 360000)
})

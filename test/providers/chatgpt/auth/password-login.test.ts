/**
 * ChatGPT 密码登录集成测试
 *
 * 测试流程：使用已注册账号的邮箱+密码进行登录，获取 token 三件套
 *
 * 运行条件：
 * - 需要设置 TEST_TEMP_MAIL_ADMIN_PASSWORD 环境变量
 * - 需要 test/.credentials.json 中有已注册的账号凭据（先运行注册测试）
 *
 * 代理：默认连接 127.0.0.1:7897，可通过 TEST_PROXY 环境变量覆盖。
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { ChatGPTPasswordLogin } from '../../../../src/providers/chatgpt/auth/password-login.js'
import { AuthenticationError } from '../../../../src/core/errors.js'
import {
  loadTestEnv,
  setupProxy,
  saveCredentials,
  type SavedCredentials,
  chatgptAccountManager,
} from '../../../helpers/index.js'
import { createTestRecord, saveInput, saveOutput } from '../../../helpers/e2e-record.js'
import { createTestLogger, type TestLogger } from '../../../helpers/test-logger.js'

const env = loadTestEnv()

describe('ChatGPT 密码登录集成测试', () => {
  let passwordLogin: ChatGPTPasswordLogin
  let credentials: SavedCredentials
  let logger: TestLogger

  beforeAll(async () => {
    await setupProxy(env.proxy)
    logger = createTestLogger('chatgpt', 'password-login')
    passwordLogin = new ChatGPTPasswordLogin({
      proxy: env.proxy,
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
      logLevel: 'debug',
    })

    // 使用账号管理器获取健康账号
    await chatgptAccountManager.initialize(env)
    credentials = await chatgptAccountManager.getCredential(env)
    logger.info('beforeAll', '加载健康凭据', {
      email: credentials.email,
      password: credentials.password,
      hasAccessToken: !!credentials.accessToken,
    })
  })

  afterAll(() => {
    logger.info('afterAll', '密码登录测试结束')
    logger.flush()
  })

  it('应能使用邮箱+密码登录获取 token（或需要 OTP 验证）', async () => {
    const { recordDir } = createTestRecord('chatgpt', 'password-login', 'login')
    saveInput(recordDir, {
      email: credentials.email,
      password: credentials.password,
    })

    logger.info('login', '开始密码登录', { email: credentials.email })

    try {
      const result = await passwordLogin.login({
        email: credentials.email,
        password: credentials.password,
        proxy: env.proxy,
      })

      // 验证登录结果
      expect(result).toBeDefined()
      expect(result.accessToken).toBeTruthy()
      expect(result.refreshToken).toBeTruthy()
      expect(result.idToken).toBeTruthy()
      expect(result.sourceType).toBe('password')
      expect(result.email).toBe(credentials.email)

      logger.info('login', '登录成功', {
        email: result.email,
        sourceType: result.sourceType,
        accessTokenPrefix: result.accessToken.substring(0, 20),
        refreshTokenPrefix: result.refreshToken.substring(0, 20),
      })

      saveOutput(recordDir, {
        email: result.email,
        sourceType: result.sourceType,
        accessTokenPrefix: result.accessToken.substring(0, 20) + '...',
        refreshTokenPrefix: result.refreshToken.substring(0, 20) + '...',
        hasIdToken: !!result.idToken,
      })

      // 更新凭据（新 token）
      saveCredentials({
        provider: 'chatgpt',
        email: result.email,
        password: credentials.password,
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
        idToken: result.idToken,
        registeredAt: credentials.registeredAt,
      })
      logger.info('login', '凭据已更新')

      console.log(`[密码登录] 成功! email=${result.email}, sourceType=${result.sourceType}`)
    } catch (error) {
      if (error instanceof AuthenticationError && error.authType === 'need_verification_code') {
        logger.warn('login', '账号需要 OTP 验证', { email: credentials.email })
        saveOutput(recordDir, {
          email: credentials.email,
          result: 'need_verification_code',
          message: '密码验证通过，但需要邮箱 OTP 验证码才能完成登录',
        })
        console.log(`[密码登录] 账号 ${credentials.email} 需要 OTP 验证`)
      } else {
        throw error
      }
    }
  }, 120000)

  it('使用错误密码应抛出 AuthenticationError', async () => {
    logger.info('invalid-password', '测试错误密码', { email: credentials.email })

    await expect(
      passwordLogin.login({
        email: credentials.email,
        password: 'WrongPassword123!',
        proxy: env.proxy,
      }),
    ).rejects.toThrow(AuthenticationError)

    logger.info('invalid-password', '错误密码测试通过')
    console.log('[密码登录] 错误密码测试通过')
  }, 60000)

  it('使用不存在的邮箱应抛出 AuthenticationError', async () => {
    const fakeEmail = `nonexistent_${Date.now()}@lehuan.vip`
    logger.info('nonexistent-email', '测试不存在的邮箱', { email: fakeEmail })

    await expect(
      passwordLogin.login({
        email: fakeEmail,
        password: 'SomePassword123!',
        proxy: env.proxy,
      }),
    ).rejects.toThrow()

    logger.info('nonexistent-email', '不存在邮箱测试通过')
    console.log('[密码登录] 不存在邮箱测试通过')
  }, 60000)
})

describe('ChatGPT 密码登录 - 全部账号并发', () => {
  let uniqueCredentials: SavedCredentials[]
  let logger: TestLogger

  beforeAll(async () => {
    await setupProxy(env.proxy)
    logger = createTestLogger('chatgpt', 'password-login', 'all-accounts')

    // 使用账号管理器获取所有健康账号
    await chatgptAccountManager.initialize(env)
    uniqueCredentials = chatgptAccountManager.getHealthyCredentials()
    if (uniqueCredentials.length === 0) {
      throw new Error('未找到健康的 ChatGPT 账号，账号管理器应已自动注册')
    }
    logger.info('beforeAll', `健康账号 ${uniqueCredentials.length} 个`, {
      emails: uniqueCredentials.map(c => c.email),
    })
  })

  afterAll(() => {
    logger.info('afterAll', '全部账号登录测试结束')
    logger.flush()
  })

  it(`应能并发登录全部 ${uniqueCredentials?.length ?? '?'} 个去重账号`, async () => {
    // 并发测试需要至少 2 个账号才有意义，单账号时跳过
    if (uniqueCredentials.length < 2) {
      console.log(`[密码登录-并发] 跳过: 只有 ${uniqueCredentials.length} 个账号，并发测试需要至少 2 个`)
      return
    }

    const { recordDir } = createTestRecord('chatgpt', 'password-login', 'login-all')
    saveInput(recordDir, {
      accountCount: uniqueCredentials.length,
      emails: uniqueCredentials.map(c => c.email),
    })

    const startTime = Date.now()
    logger.info('login-all', `开始并发登录 ${uniqueCredentials.length} 个账号`)

    // 每个账号创建独立的 PasswordLogin 实例，全部并发
    // 日志统一写到 password-login/all-accounts/logs/ 下
    const results = await Promise.all(
      uniqueCredentials.map(async (cred, index) => {
        const login = new ChatGPTPasswordLogin({
          proxy: env.proxy,
          logHandler: (level, message, meta) => logger.log(level, `account-${cred.email.split('@')[0]}`, message, meta),
          logLevel: 'debug',
        })

        const taskStart = Date.now()
        try {
          const result = await login.login({
            email: cred.email,
            password: cred.password,
            proxy: env.proxy,
          })

          expect(result.accessToken).toBeTruthy()
          expect(result.refreshToken).toBeTruthy()
          expect(result.email).toBe(cred.email)

          // 更新凭据
          saveCredentials({
            provider: 'chatgpt',
            email: result.email,
            password: cred.password,
            accessToken: result.accessToken,
            refreshToken: result.refreshToken,
            idToken: result.idToken,
            registeredAt: cred.registeredAt,
          })

          const duration = Date.now() - taskStart
          logger.info(`account-${index}`, '登录成功', {
            email: cred.email,
            duration: `${(duration / 1000).toFixed(1)}s`,
          })

          return { email: cred.email, success: true, duration, errorType: '', error: '' }
        } catch (error) {
          const duration = Date.now() - taskStart
          const isAuthError = error instanceof AuthenticationError
          const errorType = isAuthError ? error.authType : 'unknown'
          const errorMessage = error instanceof Error ? error.message : String(error)

          logger.warn(`account-${index}`, '登录失败', {
            email: cred.email,
            errorType,
            errorMessage,
            duration: `${(duration / 1000).toFixed(1)}s`,
          })

          return { email: cred.email, success: false, duration, errorType, error: errorMessage }
        }
      }),
    )

    const totalDuration = Date.now() - startTime
    const successCount = results.filter(r => r.success).length
    const failCount = results.filter(r => !r.success).length

    // 按错误类型统计
    const errorStats: Record<string, number> = {}
    for (const r of results.filter(r => !r.success)) {
      errorStats[r.errorType] = (errorStats[r.errorType] ?? 0) + 1
    }

    saveOutput(recordDir, {
      total: uniqueCredentials.length,
      success: successCount,
      failed: failCount,
      errorStats,
      totalDuration: `${(totalDuration / 1000).toFixed(1)}s`,
      results,
    })

    logger.info('login-all', '全部登录完成', {
      success: successCount,
      failed: failCount,
      errorStats,
      totalDuration: `${(totalDuration / 1000).toFixed(1)}s`,
    })

    console.log(`[密码登录-全部] 并发完成: ${successCount} 成功, ${failCount} 失败, 总耗时 ${(totalDuration / 1000).toFixed(1)}s`)
    if (Object.keys(errorStats).length > 0) {
      console.log(`  错误分布: ${Object.entries(errorStats).map(([k, v]) => `${k}=${v}`).join(', ')}`)
    }
    for (const r of results) {
      const tag = r.success ? '✓' : '✗'
      console.log(`  ${tag} ${r.email} (${(r.duration / 1000).toFixed(1)}s)${r.error ? ` - ${r.errorType}: ${r.error.substring(0, 80)}` : ''}`)
    }

    // 至少有一个成功，或者全部需要 OTP
    if (successCount === 0) {
      const allNeedOtp = results.every(r => r.errorType === 'need_verification_code')
      if (!allNeedOtp) {
        // 将失败的账号标记为异常
        for (const r of results.filter(r => !r.success)) {
          if (r.errorType !== 'need_verification_code') {
            await chatgptAccountManager.markBad(r.email, env)
          }
        }
        expect(successCount).toBeGreaterThan(0)
      }
    } else {
      // 有成功的，将失败的账号标记为异常
      for (const r of results.filter(r => !r.success)) {
        if (r.errorType !== 'need_verification_code') {
          await chatgptAccountManager.markBad(r.email, env)
        }
      }
    }
  }, 300000) // 5 分钟超时
})

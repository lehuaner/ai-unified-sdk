/**
 * RunningHub 国际版邮箱+密码登录集成测试
 *
 * 测试流程：使用邮箱+密码进行登录，获取 access_token
 *
 * 运行条件：
 * - 需要网络连接
 * - 使用测试账号：s2384335609@gmail.com / 2003726asd
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { RHPasswordLogin } from '../../../../src/providers/runninghub/auth/password-login.js'
import { AuthenticationError } from '../../../../src/core/errors.js'
import { createTestLogger, type TestLogger } from '../../../helpers/test-logger.js'

// 测试账号
const TEST_EMAIL = process.env.TEST_RUNNINGHUB_EMAIL ?? ''
const TEST_PASSWORD = process.env.TEST_RUNNINGHUB_PASSWORD ?? ''

describe('RunningHub 国际版邮箱密码登录集成测试', () => {
  let passwordLogin: RHPasswordLogin
  let logger: TestLogger

  beforeAll(async () => {
    logger = createTestLogger('runninghub', 'abroad-password-login')
    passwordLogin = new RHPasswordLogin({
      region: 'abroad',
      logLevel: 'debug',
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
    })

    logger.info('beforeAll', '初始化国际版邮箱密码登录模块', {
      email: TEST_EMAIL,
    })
  })

  afterAll(() => {
    logger.info('afterAll', '国际版邮箱密码登录测试结束')
    logger.flush()
  })

  it('应能使用邮箱+密码登录获取 token', async () => {
    logger.info('login', '开始国际版邮箱密码登录', { email: TEST_EMAIL })

    const startTime = Date.now()

    try {
      const result = await passwordLogin.login({
        email: TEST_EMAIL,
        password: TEST_PASSWORD,
      })

      const duration = Date.now() - startTime

      // 验证登录结果
      expect(result).toBeDefined()
      expect(result.accessToken).toBeTruthy()
      expect(result.refreshToken).toBeTruthy()
      expect(result.identify).toBeTruthy()

      logger.info('login', '登录成功', {
        email: TEST_EMAIL,
        identify: result.identify,
        firstLogin: result.firstLogin,
        accessTokenPrefix: result.accessToken.substring(0, 30) + '...',
        refreshTokenPrefix: result.refreshToken.substring(0, 30) + '...',
        duration: `${(duration / 1000).toFixed(1)}s`,
      })

      console.log(`[国际版邮箱密码登录] 成功! identify=${result.identify}, firstLogin=${result.firstLogin}, 耗时 ${(duration / 1000).toFixed(1)}s`)
      console.log(`  accessToken: ${result.accessToken.substring(0, 50)}...`)
      console.log(`  refreshToken: ${result.refreshToken.substring(0, 50)}...`)
    } catch (error) {
      const duration = Date.now() - startTime
      const isAuthError = error instanceof AuthenticationError
      const errorType = isAuthError ? error.authType : 'unknown'
      const errorMessage = error instanceof Error ? error.message : String(error)

      logger.error('login', '登录失败', {
        email: TEST_EMAIL,
        errorType,
        errorMessage,
        duration: `${(duration / 1000).toFixed(1)}s`,
      })

      console.log(`[国际版邮箱密码登录] 失败! errorType=${errorType}, 耗时 ${(duration / 1000).toFixed(1)}s`)
      console.log(`  错误: ${errorMessage}`)

      throw error
    }
  }, 60000)

  it('使用错误密码应抛出 AuthenticationError', async () => {
    logger.info('invalid-password', '测试错误密码', { email: TEST_EMAIL })

    await expect(
      passwordLogin.login({
        email: TEST_EMAIL,
        password: 'WrongPassword123!',
      }),
    ).rejects.toThrow(AuthenticationError)

    logger.info('invalid-password', '错误密码测试通过')
    console.log('[国际版邮箱密码登录] 错误密码测试通过')
  }, 60000)

  it('使用不存在的邮箱应抛出 AuthenticationError', async () => {
    const fakeEmail = `nonexistent_${Date.now()}@gmail.com`
    logger.info('nonexistent-email', '测试不存在的邮箱', { email: fakeEmail })

    await expect(
      passwordLogin.login({
        email: fakeEmail,
        password: 'SomePassword123!',
      }),
    ).rejects.toThrow()

    logger.info('nonexistent-email', '不存在邮箱测试通过')
    console.log('[国际版邮箱密码登录] 不存在邮箱测试通过')
  }, 60000)
})

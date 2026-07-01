/**
 * Pippit 注册流程集成测试
 *
 * 使用 lehuan.vip 临时邮箱基础设施完成注册：
 *   1. 创建临时邮箱 → 获取邮箱地址
 *   2. 调用 PippitRegister.register() 发起注册
 *   3. waitForCode 回调轮询临时邮箱提取验证码
 *   4. 注册成功后自动创建 AK
 *   5. 保存凭据到 test/.credentials.json，供登录等后续测试复用
 *
 * 需要 lehuan 临时邮箱服务可用（admin password 在 test/.env 中配置）。
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { PippitRegister } from '../../../../../src/providers/bytedance/pippit/auth/pippit-register.js'
import { RegisterError } from '../../../../../src/core/errors.js'
import {
  loadTestEnv,
  canRunIntegrationTest,
  saveCredentials,
  createTestLogger,
  TempMailHelper,
  type TempMailbox,
} from '../../../../helpers/index.js'

const env = loadTestEnv()
const shouldRun = canRunIntegrationTest(env)

describe.skipIf(!shouldRun)('Pippit 注册集成测试', () => {
  let register: PippitRegister
  let logger: ReturnType<typeof createTestLogger>
  let tempMail: TempMailHelper

  beforeAll(() => {
    logger = createTestLogger('pippit', 'register')

    if (!env.tempMailAdminPassword) {
      throw new Error('集成测试需要 lehuan.vip 临时邮箱管理密码 (TEST_TEMP_MAIL_ADMIN_PASSWORD)')
    }

    register = new PippitRegister(env.proxy, {
      logLevel: 'debug',
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
    })

    tempMail = new TempMailHelper({
      apiBase: env.tempMailApiBase,
      adminPassword: env.tempMailAdminPassword,
      domain: env.tempMailDomain,
      proxy: env.proxy,
    })
  })

  afterAll(() => {
    logger.flush()
  })

  it('应使用临时邮箱注册成功并保存凭据', async () => {
    // 创建临时邮箱
    const mailbox: TempMailbox = await tempMail.createMailbox()
    expect(mailbox.address).toBeTruthy()
    expect(mailbox.jwt).toBeTruthy()
    logger.info('register', '临时邮箱已创建', { email: mailbox.address })

    const password = 'TestPippit@2026!'

    // 执行注册流程
    const result = await register.register({
      email: mailbox.address,
      password,
      waitForCode: async () => {
        logger.info('register', '等待验证码邮件...')
        const code = await tempMail.waitForCode(mailbox, {
          timeoutMs: 120000,
          intervalMs: 3000,
        })
        if (!code) {
          throw new Error('未能在 120s 超时内获取到验证码')
        }
        logger.info('register', '验证码已获取', { code })
        return code
      },
    })

    // 验证注册结果
    expect(result.accessToken).toBeTruthy()
    expect(result.email).toBe(mailbox.address)
    expect(result.idToken).toBeTruthy()

    // 注册成功 → 保存凭据，供登录等后续测试复用
    saveCredentials({
      provider: 'pippit',
      email: mailbox.address,
      password,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
      idToken: result.idToken,
      registeredAt: new Date().toISOString(),
    })

    logger.info('register', '注册成功，凭据已保存', { email: mailbox.address })
  }, 180000)

  it('验证码错误应抛 RegisterError', async () => {
    const email = `test-bad-code-${Date.now()}@${env.tempMailDomain}`

    await expect(
      register.register({
        email,
        verificationCode: '000000',
        waitForCode: async () => '000000',
      }),
    ).rejects.toThrow(RegisterError)
  }, 60000)

  it('verificationCode 应优先于 waitForCode', async () => {
    // 验证当提供 verificationCode 时，waitForCode 不会被调用
    await expect(
      register.register({
        email: `test-priority-${Date.now()}@${env.tempMailDomain}`,
        verificationCode: '000000',
        waitForCode: async () => {
          throw new Error('不应调用 waitForCode')
        },
      }),
    ).rejects.toThrow(RegisterError)
  }, 60000)
})

/**
 * Dreamina 邮箱登录集成测试
 *
 * 测试场景 D：需要真实凭据，使用 describe.skipIf 自动跳过
 *
 * 超时设置：120s（登录流程较长）
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { ByteDanceRegister } from '../../../../src/providers/bytedance/auth/register.js'
import { loadTestEnv, canRunIntegrationTest, saveCredentials, createTestLogger } from '../../../helpers/index.js'

const env = loadTestEnv()
const shouldRun = canRunIntegrationTest(env) && !!process.env.TEST_BYTEDANCE_DREAMINA_EMAIL

describe.skipIf(!shouldRun)('ByteDance Dreamina 邮箱登录集成测试', () => {
  let register: ByteDanceRegister
  let logger: ReturnType<typeof createTestLogger>

  beforeAll(() => {
    logger = createTestLogger('bytedance', 'register')
    register = new ByteDanceRegister({
      platform: 'dreamina',
      logLevel: 'debug',
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
    })
  })

  afterAll(() => {
    logger.flush()
  })

  it('应能完成邮箱登录并获取 sessionid', async () => {
    const result = await register.register({
      email: process.env.TEST_BYTEDANCE_DREAMINA_EMAIL!,
      password: process.env.TEST_BYTEDANCE_DREAMINA_PASSWORD!,
      mode: 'login',
    } as any)

    expect(result.accessToken).toBeTruthy()

    // 保存凭据，供集成测试/E2E 测试复用
    saveCredentials({
      provider: 'bytedance',
      email: process.env.TEST_BYTEDANCE_DREAMINA_EMAIL!,
      accessToken: result.accessToken,
      registeredAt: new Date().toISOString(),
    })

    logger.info('register', '登录成功', { email: process.env.TEST_BYTEDANCE_DREAMINA_EMAIL })
  }, 120000)
})

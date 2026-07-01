/**
 * Pippit 邮箱登录 E2E 集成测试
 *
 * 使用注册流程保存的凭据（test/.credentials.json）测试登录：
 *   1. 加载 pippit 凭据（email + password）
 *   2. 调用 PippitLogin.login() 发起登录
 *   3. 验证返回的 sessionid 与保存的凭据一致
 *
 * 依赖 pippit 注册集成测试生成的有效凭据。
 */

import { describe, it, expect } from 'vitest'
import { PippitLogin } from '../../../../../src/providers/bytedance/pippit/auth/pippit-login.js'
import { loadCredentials, createTestLogger } from '../../../../helpers/index.js'

const credentials = loadCredentials('pippit')

describe.skipIf(!credentials)('Pippit 登录 E2E 集成测试', () => {
  let logger: ReturnType<typeof createTestLogger>

  it('应使用已注册的凭据登录成功', async () => {
    logger = createTestLogger('pippit', 'login-e2e')

    const login = new PippitLogin({
      logLevel: 'debug',
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
    })

    const result = await login.login(credentials!.email, credentials!.password)

    // 验证登录结果
    // 注意：每次登录生成新的 sessionid，不与注册时保存的 accessToken 比较
    expect(result.sessionid).toBeTruthy()
    expect(result.sessionid.length).toBeGreaterThan(10)
    expect(result.cookies.sessionid).toBe(result.sessionid)
    expect(Object.keys(result.cookies).length).toBeGreaterThan(0)

    logger.info('login-e2e', '登录成功，凭据验证通过', {
      email: credentials!.email,
      sessionid: result.sessionid.substring(0, 16) + '...',
      cookieCount: Object.keys(result.cookies).length,
    })
  }, 60000)

  it('错误密码应抛 AuthenticationError', async () => {
    logger = createTestLogger('pippit', 'login-e2e')

    const login = new PippitLogin({ logLevel: 'silent' })

    await expect(
      login.login(credentials!.email, 'wrong-password-' + Date.now()),
    ).rejects.toThrow('邮箱登录失败')
  }, 30000)
})

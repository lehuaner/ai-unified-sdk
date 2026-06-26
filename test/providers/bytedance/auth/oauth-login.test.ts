/**
 * ByteDance 扫码登录单元测试
 *
 * 测试场景：纯逻辑测试，验证 OAuthLoginCapability 接口实现
 * - start() 返回正确的登录 URL 格式
 * - finish() 抛出预期错误（需浏览器交互）
 */

import { describe, it, expect } from 'vitest'
import { ByteDanceOAuthLogin } from '../../../../src/providers/bytedance/auth/oauth-login.js'
import { OAuthLoginError } from '../../../../src/core/errors.js'
import type { ByteDanceConfig } from '../../../../src/providers/bytedance/types.js'

const config: ByteDanceConfig = {
  platform: 'jimeng',
  sessionCookies: 'test-session',
  logLevel: 'silent',
}

describe('ByteDanceOAuthLogin', () => {
  it('start() 应返回包含即梦登录页 URL 的 OAuthSession', async () => {
    const oauth = new ByteDanceOAuthLogin(config)
    const session = await oauth.start()

    expect(session.sessionId).toBeTruthy()
    expect(session.sessionId).toContain('bytedance-oauth-')
    expect(session.authorizeUrl).toContain('jimeng.jianying.com')
    expect(session.authorizeUrl).toContain('aid=513695')
    expect(session.expiresIn).toBe(300)
  })

  it('start() 返回的 URL 应包含 next 回调参数', async () => {
    const oauth = new ByteDanceOAuthLogin(config)
    const session = await oauth.start()

    expect(session.authorizeUrl).toContain('next=')
    expect(session.authorizeUrl).toContain('third-party-callback')
  })

  it('finish() 应抛出 OAuthLoginError（需浏览器交互）', async () => {
    const oauth = new ByteDanceOAuthLogin(config)

    await expect(oauth.finish('test-session', 'callback-url')).rejects.toThrow(OAuthLoginError)
  })

  it('finish() 错误信息应提示使用邮箱登录替代', async () => {
    const oauth = new ByteDanceOAuthLogin(config)

    try {
      await oauth.finish('test-session', 'callback-url')
      expect.fail('应抛出错误')
    } catch (error) {
      expect(error).toBeInstanceOf(OAuthLoginError)
      expect((error as Error).message).toContain('邮箱登录')
    }
  })
})

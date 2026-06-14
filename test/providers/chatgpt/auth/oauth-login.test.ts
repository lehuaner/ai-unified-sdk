/**
 * ChatGPT OAuth 登录集成测试
 *
 * 测试 OAuth 授权流程的启动和 PKCE 参数生成。
 * finish() 需要用户在浏览器中完成授权，无法自动化，仅验证参数构造。
 */

import { describe, it, expect, beforeAll } from 'vitest'
import { ChatGPTOAuthLogin } from '../../../../src/providers/chatgpt/auth/oauth-login.js'
import {
  loadTestEnv,
  canRunIntegrationTest,
  setupProxy,
  createTestLogger,
} from '../../../helpers/index.js'

const env = loadTestEnv()
const shouldRun = canRunIntegrationTest(env)

describe.skipIf(!shouldRun)('ChatGPT OAuth 登录集成测试', () => {
  let oauth: ChatGPTOAuthLogin

  beforeAll(async () => {
    await setupProxy(env.proxy)
    const logger = createTestLogger('chatgpt', 'oauth-login')
    oauth = new ChatGPTOAuthLogin({
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
    })
  })

  it('应能启动 OAuth 流程并返回授权 URL', async () => {
    const session = await oauth.start()

    expect(session).toBeDefined()
    expect(session.sessionId).toBeTruthy()
    expect(session.authorizeUrl).toBeTruthy()
    expect(session.authorizeUrl).toContain('auth0.openai.com/authorize')
    expect(session.authorizeUrl).toContain('response_type=code')
    expect(session.authorizeUrl).toContain('code_challenge=')
    expect(session.authorizeUrl).toContain('code_challenge_method=S256')
    expect(session.expiresIn).toBe(600)
    expect(session.redirectUriPrefix).toContain('chatgpt.com/api/auth/callback/login-web')

    console.log(`[OAuth] 授权 URL: ${session.authorizeUrl}`)
    console.log(`[OAuth] Session ID: ${session.sessionId}`)
  })

  it('应能传入 emailHint 参数', async () => {
    const session = await oauth.start({ emailHint: 'test@example.com' })

    expect(session.authorizeUrl).toContain('login_hint=test%40example.com')
    console.log(`[OAuth] 带 emailHint 的 URL: ${session.authorizeUrl}`)
  })

  it('每次启动应生成不同的 sessionId 和 PKCE', async () => {
    const session1 = await oauth.start()
    const session2 = await oauth.start()

    expect(session1.sessionId).not.toBe(session2.sessionId)
    expect(session1.authorizeUrl).not.toBe(session2.authorizeUrl)
  })

  it('使用无效 sessionId 调用 finish 应抛出 OAuthLoginError', async () => {
    await expect(
      oauth.finish('invalid-session-id', 'https://chatgpt.com/api/auth/callback/login-web?code=abc&state=xyz'),
    ).rejects.toThrow('无效的 session ID')
  })

  it('使用缺少 code 的回调 URL 应抛出 OAuthLoginError', async () => {
    const session = await oauth.start()

    await expect(
      oauth.finish(session.sessionId, 'https://chatgpt.com/api/auth/callback/login-web?state=xyz'),
    ).rejects.toThrow('缺少 code 参数')
  })
})

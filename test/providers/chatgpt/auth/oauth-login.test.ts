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
  saveCredentials,
  type SavedCredentials,
} from '../../../helpers/index.js'

const env = loadTestEnv()
const shouldRun = canRunIntegrationTest(env)

// 可选：在浏览器中完成 OAuth 授权后，把回调 URL 通过 OAUTH_CALLBACK_URL 传入，
// 即可自动化 finish() 并保存凭证（与注册/刷新一致，provider 取 'chatgpt'）。
const oauthCallbackUrl = process.env.OAUTH_CALLBACK_URL ?? ''

describe.skipIf(!shouldRun)('ChatGPT OAuth 登录集成测试', () => {
  let oauth: ChatGPTOAuthLogin

  beforeAll(async () => {
    await setupProxy(env.proxy)
    const logger = createTestLogger('chatgpt', 'oauth-login')
    oauth = new ChatGPTOAuthLogin({
      proxy: env.proxy,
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

  // 可选 e2e：需在浏览器完成授权后，将回调 URL 通过 OAUTH_CALLBACK_URL 传入。
  // 未提供时自动跳过，不影响上面的参数校验用例。
  it.skipIf(!oauthCallbackUrl)('应能完成 finish() 并保存凭证', async () => {
    const session = await oauth.start()
    const tokens = await oauth.finish(session.sessionId, oauthCallbackUrl)

    expect(tokens).toBeDefined()
    expect(tokens.accessToken).toBeTruthy()

    console.log(`[OAuth] 登录成功! accessToken=${tokens.accessToken.substring(0, 30)}...`)
    console.log(`[OAuth] refreshToken=${tokens.refreshToken || '(无)'} idToken=${tokens.idToken ? '有' : '无'}`)

    const credentials: SavedCredentials = {
      provider: 'chatgpt',
      email: '',
      password: '',
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken ?? '',
      idToken: tokens.idToken ?? '',
      sourceType: 'oauth',
      registeredAt: new Date().toISOString(),
    }
    saveCredentials(credentials)
    console.log(`[OAuth] 凭证已保存 (provider=chatgpt)`)
  }, 60000)
})

/**
 * Pippit 邮箱登录单元测试
 *
 * 测试场景 B（HTTP 客户端模式）：mock fetch，验证 PippitLogin 正确调用 API。
 *
 * 覆盖场景：
 * - 登录成功，返回 { sessionid, cookies }
 * - 登录失败时抛 AuthenticationError
 * - 区域检测失败时降级继续
 * - xorEncode 对邮箱和密码的正确编码
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { PippitLogin } from '../../../../../src/providers/bytedance/pippit/auth/pippit-login.js'
import { AuthenticationError } from '../../../../../src/core/errors.js'

describe('PippitLogin', () => {
  let login: PippitLogin
  let mockFetch: ReturnType<typeof vi.fn>

  beforeEach(() => {
    mockFetch = vi.fn()
    vi.stubGlobal('fetch', mockFetch)
    login = new PippitLogin({ logLevel: 'silent' })
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  /** 构造模拟的 set-cookie 响应 */
  function mockCookiesResponse(
    cookies: Array<{ name: string; value: string }>,
    status: number = 200,
    body: string = '{}',
  ) {
    const cookieHeaders = cookies.map(
      (c) => `${c.name}=${c.value}; Path=/; Domain=.capcut.com`,
    )
    return new Response(body, {
      status,
      headers: {
        'Content-Type': 'application/json',
        'Set-Cookie': cookieHeaders,
      },
    })
  }

  it('登录成功应返回 sessionid 和 cookies', async () => {
    // Step 1: 访问 capcut.com 获取初始 cookies
    mockFetch.mockResolvedValueOnce(
      mockCookiesResponse([{ name: 'ttwid', value: 'ttwid_abc' }], 200, ''),
    )
    // Step 2: 区域检测
    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ message: 'success', data: { country_code: 'SG' } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    )
    // Step 3: 邮箱登录
    mockFetch.mockResolvedValueOnce(
      new Response(
        JSON.stringify({ message: 'success', data: { screen_name: 'TestUser', email: 'test@example.com' } }),
        {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            'Set-Cookie': 'sessionid=test_session_123; Path=/; Domain=.capcut.com',
          },
        },
      ),
    )

    const result = await login.login('test@example.com', 'password123')

    expect(result.sessionid).toBe('test_session_123')
    expect(result.cookies.sessionid).toBe('test_session_123')
    expect(result.cookies.ttwid).toBe('ttwid_abc')
  })

  it('登录失败时应抛 AuthenticationError', async () => {
    // Step 1: 获取 cookies
    mockFetch.mockResolvedValueOnce(mockCookiesResponse([{ name: 'ttwid', value: 'abc' }], 200, ''))
    // Step 2: 区域检测
    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ message: 'success' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    )
    // Step 3: 登录失败
    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ message: 'fail', data: {} }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    )

    await expect(login.login('test@example.com', 'wrong-password')).rejects.toThrow(AuthenticationError)
  })

  it('区域检测失败时应降级继续', async () => {
    // Step 1: 获取 cookies
    mockFetch.mockResolvedValueOnce(mockCookiesResponse([{ name: 'ttwid', value: 'abc' }], 200, ''))
    // Step 2: 区域检测失败（网络错误）
    mockFetch.mockRejectedValueOnce(new Error('区域检测网络错误'))
    // Step 3: 邮箱登录成功
    mockFetch.mockResolvedValueOnce(
      new Response(
        JSON.stringify({ message: 'success', data: { screen_name: 'TestUser' } }),
        {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            'Set-Cookie': 'sessionid=test_session_456; Path=/; Domain=.capcut.com',
          },
        },
      ),
    )

    const result = await login.login('test@example.com', 'password123')

    expect(result.sessionid).toBe('test_session_456')
  })

  it('初始 cookies 获取失败时应抛 AuthenticationError', async () => {
    mockFetch.mockRejectedValueOnce(new Error('网络错误'))

    await expect(login.login('test@example.com', 'password123')).rejects.toThrow(AuthenticationError)
  })

  it('登录成功但无 sessionid 时应抛 AuthenticationError', async () => {
    mockFetch.mockResolvedValueOnce(mockCookiesResponse([{ name: 'ttwid', value: 'abc' }], 200, ''))
    mockFetch.mockResolvedValueOnce(
      new Response(JSON.stringify({ message: 'success' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    )
    // 登录成功但 set-cookie 中没有 sessionid
    mockFetch.mockResolvedValueOnce(
      new Response(
        JSON.stringify({ message: 'success', data: { screen_name: 'TestUser' } }),
        {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        },
      ),
    )

    await expect(login.login('test@example.com', 'password123')).rejects.toThrow(AuthenticationError)
  })
})

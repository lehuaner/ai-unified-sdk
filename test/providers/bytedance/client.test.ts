/**
 * ByteDance HTTP 客户端单元测试
 *
 * 测试场景 B：使用 mock fetch 测试 HTTP 客户端，覆盖：
 * - 正常响应路径
 * - HTTP 错误路径（5xx）
 * - API 业务错误路径（ret !== '0'）
 * - WAF 头生成
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ByteDanceClient } from '../../../src/providers/bytedance/client.js'

describe('ByteDanceClient', () => {
  let client: ByteDanceClient

  beforeEach(() => {
    client = new ByteDanceClient({
      sessionCookies: 'test-session-id',
      platform: 'dreamina',
      logLevel: 'silent',
    })
  })

  it('应发送带 Sign 和 Device-Time header 的请求', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ ret: '0', data: {} }),
    }))

    await client.post('/mweb/v1/test', {})

    expect(fetch).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          'sign': expect.any(String),
          'device-time': expect.any(String),
          'sign-ver': '1',
        }),
      }),
    )
    vi.unstubAllGlobals()
  })

  it('HTTP 5xx 应抛出可重试的 NetworkError', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      text: () => Promise.resolve('Internal Server Error'),
    }))

    await expect(client.post('/mweb/v1/test', {})).rejects.toMatchObject({
      code: 'NETWORK_TEMPORARY',
      retryable: true,
    })
    vi.unstubAllGlobals()
  })

  it('API 业务错误码（ret !== 0）应抛出 AISDKError', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ ret: '1001', errmsg: 'Invalid session' }),
    }))

    await expect(client.post('/mweb/v1/test', {})).rejects.toThrow('Invalid session')
    vi.unstubAllGlobals()
  })

  it('生成类 API 应携带 X-Bogus 和 X-Gnarly header', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ ret: '0', data: {} }),
    }))

    await client.post('/mweb/v1/aigc_draft/generate', {})

    // 检查是否包含 WAF 相关 header（大小写不敏感）
    const fetchCall = (fetch as ReturnType<typeof vi.fn>).mock.calls[0]
    const headers = fetchCall[1].headers
    const headerKeys = Object.keys(headers).map(k => k.toLowerCase())
    expect(headerKeys).toContain('x-bogus')
    expect(headerKeys).toContain('x-gnarly')
    vi.unstubAllGlobals()
  })

  it('查询类 API 不应携带 X-Bogus 和 X-Gnarly header', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ ret: '0', data: {} }),
    }))

    await client.post('/mweb/v1/get_account_info', {})

    const fetchCall = (fetch as ReturnType<typeof vi.fn>).mock.calls[0]
    const headers = fetchCall[1].headers
    expect(headers['X-Bogus']).toBeUndefined()
    expect(headers['X-Gnarly']).toBeUndefined()
    vi.unstubAllGlobals()
  })

  it('getAppId 应根据平台返回正确的 App ID', () => {
    const dreaminaClient = new ByteDanceClient({
      sessionCookies: 'test',
      platform: 'dreamina',
      logLevel: 'silent',
    })
    expect(dreaminaClient.getAppId()).toBe('513641')

    const jimengClient = new ByteDanceClient({
      sessionCookies: 'test',
      platform: 'jimeng',
      logLevel: 'silent',
    })
    expect(jimengClient.getAppId()).toBe('513695')
  })

  it('getRegion 应根据平台返回正确的区域标识', () => {
    const dreaminaClient = new ByteDanceClient({
      sessionCookies: 'test',
      platform: 'dreamina',
      logLevel: 'silent',
    })
    expect(dreaminaClient.getRegion()).toBe('HK')

    const jimengClient = new ByteDanceClient({
      sessionCookies: 'test',
      platform: 'jimeng',
      logLevel: 'silent',
    })
    expect(jimengClient.getRegion()).toBe('cn')
  })

  it('getApiBase 应根据平台返回正确的 API 基础 URL', () => {
    const dreaminaClient = new ByteDanceClient({
      sessionCookies: 'test',
      platform: 'dreamina',
      logLevel: 'silent',
    })
    expect(dreaminaClient.getApiBase()).toBe('https://mweb-api-sg.capcut.com')

    const jimengClient = new ByteDanceClient({
      sessionCookies: 'test',
      platform: 'jimeng',
      logLevel: 'silent',
    })
    expect(jimengClient.getApiBase()).toBe('https://jimeng.jianying.com')
  })

  it('requiresWaf 应正确识别需要 WAF 的路径', () => {
    expect(client.requiresWaf('/mweb/v1/aigc_draft/generate')).toBe(true)
    expect(client.requiresWaf('/mweb/v1/get_history_by_ids')).toBe(true)
    expect(client.requiresWaf('/mweb/v1/get_account_info')).toBe(false)
    expect(client.requiresWaf('/commerce/v1/benefits/user_credit')).toBe(false)
  })

  it('应正确解析字符串形式的 sessionCookies', () => {
    const client = new ByteDanceClient({
      sessionCookies: 'my-session-id',
      platform: 'dreamina',
      logLevel: 'silent',
    })
    // 内部会调用 httpClient.setCookie('sessionid', 'my-session-id')
    // 无法直接验证，但构造不应抛出错误
    expect(client).toBeDefined()
  })

  it('应正确解析对象形式的 sessionCookies', () => {
    const client = new ByteDanceClient({
      sessionCookies: { sessionid: 'my-session-id', sid_tt: 'test' },
      platform: 'dreamina',
      logLevel: 'silent',
    })
    expect(client).toBeDefined()
  })
})

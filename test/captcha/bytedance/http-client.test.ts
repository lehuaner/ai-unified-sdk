import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  CookieJar,
  CaptchaHttpClient,
} from '../../../src/providers/bytedance/captcha/http-client.js'

describe('CookieJar', () => {
  it('应能 set 和 get cookie（按 domain）', () => {
    const jar = new CookieJar()
    jar.set('session', 'abc', 'example.com')
    jar.set('token', 'xyz', 'example.com')

    expect(jar.get('session', 'example.com')).toBe('abc')
    expect(jar.get('token', 'example.com')).toBe('xyz')
    // 不同 domain 隔离
    expect(jar.get('session', 'other.com')).toBe('')
    // 不存在的 cookie 返回空字符串
    expect(jar.get('notexist', 'example.com')).toBe('')
  })

  it('应能从 Set-Cookie 头解析 cookie（setFromHeaders）', () => {
    const jar = new CookieJar()

    // 单个 Set-Cookie 头
    jar.setFromHeaders('session=abc123; Path=/; HttpOnly', 'example.com')
    expect(jar.get('session', 'example.com')).toBe('abc123')

    // 多个 Set-Cookie 头（数组）
    jar.setFromHeaders(
      ['a=1; Path=/', 'b=2; Path=/; Secure', 'c=hello world; Path=/'],
      'cdn.example.com',
    )
    expect(jar.get('a', 'cdn.example.com')).toBe('1')
    expect(jar.get('b', 'cdn.example.com')).toBe('2')
    expect(jar.get('c', 'cdn.example.com')).toBe('hello world')

    // undefined 头应安全跳过
    jar.setFromHeaders(undefined, 'example.com')
    // 不应抛出异常
  })

  it('应能生成 Cookie 请求头（toHeader，格式 "n=v; n=v"）', () => {
    const jar = new CookieJar()
    jar.set('a', '1', 'example.com')
    jar.set('b', '2', 'example.com')
    jar.set('c', '3', 'cdn.example.com')

    // 指定单个 domain
    const single = jar.toHeader(['example.com'])
    expect(single).toBe('a=1; b=2')

    // 指定多个 domain（拼接）
    const multi = jar.toHeader(['example.com', 'cdn.example.com'])
    expect(multi).toBe('a=1; b=2; c=3')

    // 空 domain 列表返回空字符串
    expect(jar.toHeader([])).toBe('')
    // 不存在的 domain 返回空字符串
    expect(jar.toHeader(['notexist.com'])).toBe('')
  })

  it('应能 clone（深拷贝，互不影响）', () => {
    const jar = new CookieJar()
    jar.set('session', 'original', 'example.com')

    const cloned = jar.clone()
    expect(cloned.get('session', 'example.com')).toBe('original')

    // 修改克隆不影响原对象
    cloned.set('session', 'modified', 'example.com')
    expect(jar.get('session', 'example.com')).toBe('original')
    expect(cloned.get('session', 'example.com')).toBe('modified')

    // 修改原对象不影响克隆
    jar.set('newcookie', 'val', 'example.com')
    expect(cloned.get('newcookie', 'example.com')).toBe('')
    expect(jar.get('newcookie', 'example.com')).toBe('val')
  })

  it('应能处理多 domain cookie', () => {
    const jar = new CookieJar()
    jar.set('a', '1', 'domain1.com')
    jar.set('b', '2', 'domain2.com')
    jar.set('c', '3', 'domain3.com')

    expect(jar.get('a', 'domain1.com')).toBe('1')
    expect(jar.get('b', 'domain2.com')).toBe('2')
    expect(jar.get('c', 'domain3.com')).toBe('3')

    // 同名 cookie 在不同 domain 共存
    jar.set('shared', 'from1', 'domain1.com')
    jar.set('shared', 'from2', 'domain2.com')
    expect(jar.get('shared', 'domain1.com')).toBe('from1')
    expect(jar.get('shared', 'domain2.com')).toBe('from2')

    // toHeader 聚合多 domain
    const header = jar.toHeader(['domain1.com', 'domain2.com', 'domain3.com'])
    expect(header).toContain('a=1')
    expect(header).toContain('b=2')
    expect(header).toContain('c=3')
    expect(header).toContain('shared=from1')
    expect(header).toContain('shared=from2')
  })
})

describe('CaptchaHttpClient', () => {
  let fetchSpy: ReturnType<typeof vi.fn>

  beforeEach(() => {
    fetchSpy = vi.fn()
    vi.stubGlobal('fetch', fetchSpy)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  /** 创建返回 JSON 的 mock Response */
  function jsonResponse(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
    return new Response(JSON.stringify(body), {
      status,
      headers: { 'content-type': 'application/json', ...headers },
    })
  }

  it('应能通过 getJson 发送 GET 请求并解析 JSON', async () => {
    fetchSpy.mockResolvedValue(jsonResponse({ code: 0, message: 'ok', data: { id: 1 } }))

    const client = new CaptchaHttpClient()
    const jar = new CookieJar()
    const result = await client.getJson('https://example.com/api', jar)

    // 解析后的 JSON 字段
    expect(result.code).toBe(0)
    expect(result.message).toBe('ok')
    expect((result.data as Record<string, unknown>).id).toBe(1)

    // 附加 _status / _headers
    expect(result._status).toBe(200)
    expect(result._headers).toBeDefined()

    // 应使用 GET 方法
    const init = fetchSpy.mock.calls[0][1] as RequestInit
    expect(init.method).toBe('GET')
  })

  it('应能通过 postForm 发送 POST 请求并解析 JSON', async () => {
    fetchSpy.mockResolvedValue(jsonResponse({ success: true, token: 't1' }))

    const client = new CaptchaHttpClient()
    const jar = new CookieJar()
    const result = await client.postForm(
      'https://example.com/api',
      { key: 'value', num: '42' },
      jar,
    )

    expect(result.success).toBe(true)
    expect(result.token).toBe('t1')
    expect(result._status).toBe(200)

    // 应使用 POST 方法
    const init = fetchSpy.mock.calls[0][1] as RequestInit
    expect(init.method).toBe('POST')

    // Content-Type 应为 application/x-www-form-urlencoded
    const headers = init.headers as Record<string, string>
    expect(headers['content-type']).toBe('application/x-www-form-urlencoded')

    // body 应为 urlencoded 字符串
    expect(typeof init.body).toBe('string')
    const bodyParams = new URLSearchParams(init.body as string)
    expect(bodyParams.get('key')).toBe('value')
    expect(bodyParams.get('num')).toBe('42')
  })

  it('应能注入 Cookie 请求头', async () => {
    fetchSpy.mockResolvedValue(jsonResponse({ ok: true }))

    const client = new CaptchaHttpClient()
    const jar = new CookieJar()
    jar.set('session', 'abc123', 'example.com')
    jar.set('csrf', 'token456', 'example.com')

    await client.request('https://example.com/api', jar, {
      cookieDomains: ['example.com'],
    })

    const init = fetchSpy.mock.calls[0][1] as RequestInit
    const headers = init.headers as Record<string, string>
    // Headers 经 new Headers 归一化为小写
    expect(headers.cookie).toContain('session=abc123')
    expect(headers.cookie).toContain('csrf=token456')
  })

  it('应能从响应 Set-Cookie 更新 CookieJar', async () => {
    fetchSpy.mockResolvedValue(
      new Response('{}', {
        status: 200,
        headers: { 'set-cookie': 'token=xyz789; Path=/; HttpOnly' },
      }),
    )

    const client = new CaptchaHttpClient()
    const jar = new CookieJar()

    await client.request('https://example.com/api', jar)

    // hostname 为 example.com，cookie 应存储在该 domain 下
    expect(jar.get('token', 'example.com')).toBe('xyz789')
  })

  it('网络错误应抛出错误', async () => {
    fetchSpy.mockRejectedValue(new TypeError('fetch failed'))

    const client = new CaptchaHttpClient()
    const jar = new CookieJar()

    await expect(
      client.getJson('https://example.com/api', jar),
    ).rejects.toThrow('fetch failed')
  })
})

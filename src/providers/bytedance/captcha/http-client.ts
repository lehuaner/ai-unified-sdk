// src/providers/bytedance/captcha/http-client.ts
/**
 * 轻量 HTTP 客户端 + Cookie 管理（验证码专用）
 *
 * CookieJar: domain-based 存储，实现 types.ts 中的 CookieJar 接口。
 * CaptchaHttpClient: 复用 utils/http-client.ts 的 HttpClient，
 *   注入/收集 Cookie，不直接 fetch，不跟随重定向。
 */
import { HttpClient } from '../../../utils/http-client.js'
import { createLogger } from '../../../core/logger.js'
import type { Logger, LogLevel } from '../../../core/logger.js'
import type { LogHandler } from '../../../core/config.js'
import type { CookieJar as ICookieJar } from './types.js'

/** 单条 Cookie */
interface CookieEntry {
  name: string
  value: string
}

/**
 * Cookie 管理（domain-based 存储）
 *
 * 实现 types.ts 中定义的 CookieJar 接口。
 */
export class CookieJar implements ICookieJar {
  private _cookies = new Map<string, CookieEntry[]>()

  /**
   * 从 Set-Cookie 响应头解析并存储
   * @param headers Set-Cookie 头（单个或数组）
   * @param domain 对应域名
   */
  setFromHeaders(headers: string | string[] | undefined, domain: string): void {
    if (!headers) return
    const list = Array.isArray(headers) ? headers : [headers]
    for (const header of list) {
      const parts = header.split(';')[0].trim()
      const eqIdx = parts.indexOf('=')
      if (eqIdx < 0) continue
      const name = parts.substring(0, eqIdx).trim()
      const value = parts.substring(eqIdx + 1).trim()
      this.set(name, value, domain)
    }
  }

  /** 设置 Cookie（同名覆盖） */
  set(name: string, value: string, domain: string = ''): void {
    const key = domain
    if (!this._cookies.has(key)) this._cookies.set(key, [])
    const list = this._cookies.get(key)!
    const idx = list.findIndex((c) => c.name === name)
    if (idx >= 0) list[idx].value = value
    else list.push({ name, value })
  }

  /** 获取 Cookie 值（不存在返回空字符串） */
  get(name: string, domain: string = ''): string {
    const list = this._cookies.get(domain)
    if (!list) return ''
    const c = list.find((c) => c.name === name)
    return c ? c.value : ''
  }

  /** 生成 Cookie 请求头（拼接多个 domain 的 Cookie） */
  toHeader(domains: string[] = []): string {
    const parts: string[] = []
    for (const d of domains) {
      const list = this._cookies.get(d)
      if (list) {
        for (const c of list) {
          parts.push(`${c.name}=${c.value}`)
        }
      }
    }
    return parts.length > 0 ? parts.join('; ') : ''
  }

  /** 克隆（深拷贝） */
  clone(): CookieJar {
    const jar = new CookieJar()
    for (const [domain, list] of this._cookies) {
      jar._cookies.set(domain, list.map((c) => ({ ...c })))
    }
    return jar
  }
}

/** 请求选项 */
export interface RequestOptions {
  /** HTTP 方法（默认 'GET'） */
  method?: string
  /** 请求头 */
  headers?: Record<string, string>
  /** 请求体 */
  body?: string
  /** 超时（毫秒） */
  timeout?: number
  /** 注入/收集 Cookie 的域名列表 */
  cookieDomains?: string[]
}

/** HTTP 响应 */
export interface HttpResponse {
  status: number
  body: string
  rawBody: Buffer
  headers: Record<string, string | string[] | undefined>
}

/** CaptchaHttpClient 构造选项 */
export interface CaptchaHttpClientOptions {
  /** 代理 URL */
  proxy?: string
  /** 日志处理器 */
  logHandler?: LogHandler
  /** 日志级别 */
  logLevel?: LogLevel
  /** 运行环境 */
  environment?: 'production' | 'development'
  /** 请求超时（毫秒，默认 15000） */
  timeout?: number
}

/**
 * 验证码 HTTP 客户端
 *
 * 复用 utils/http-client.ts 的 HttpClient（bareRequest：不管理 Cookie、不跟随重定向、带超时），
 * 在其基础上注入/收集 CookieJar。
 */
export class CaptchaHttpClient {
  private readonly httpClient: HttpClient
  private readonly logger: Logger

  constructor(options: CaptchaHttpClientOptions = {}) {
    this.logger = createLogger({
      logHandler: options.logHandler,
      logLevel: options.logLevel,
      environment: options.environment,
    })
    this.httpClient = new HttpClient({
      proxy: options.proxy,
      timeout: options.timeout ?? 15000,
      onLog: (level, message, meta) => {
        this.logger.log(level, message, meta)
      },
    })
  }

  /**
   * 发送 HTTP 请求
   *
   * - 注入 Cookie header（来自 cookieJar.toHeader(opts.cookieDomains)）
   * - 调用 httpClient.bareRequest
   * - 解析 Set-Cookie 更新 cookieJar
   */
  async request(
    url: string,
    cookieJar: CookieJar,
    opts: RequestOptions = {},
  ): Promise<HttpResponse> {
    const method = opts.method ?? 'GET'
    const headers: Record<string, string> = { ...opts.headers }

    // 注入 Cookie
    const cookieHeader = cookieJar.toHeader(opts.cookieDomains)
    if (cookieHeader) headers['Cookie'] = cookieHeader

    const init: RequestInit = { method, headers }
    if (opts.body !== undefined) init.body = opts.body

    const response = await this.httpClient.bareRequest(url, init)

    // 解析 Set-Cookie 并更新 cookieJar
    const hostname = new URL(url).hostname
    const setCookies: string[] =
      (response.headers as Headers & { getSetCookie?: () => string[] }).getSetCookie?.() ??
      (response.headers.get('set-cookie')
        ? [response.headers.get('set-cookie') as string]
        : [])
    if (setCookies.length > 0) {
      cookieJar.setFromHeaders(setCookies, hostname)
    }

    const rawBody = Buffer.from(await response.arrayBuffer())
    const body = rawBody.toString('utf-8')

    // 转换响应头为普通对象（set-cookie 保留为数组）
    const respHeaders: Record<string, string | string[] | undefined> = {}
    response.headers.forEach((value, key) => {
      if (key.toLowerCase() === 'set-cookie') {
        respHeaders[key] = setCookies.length > 0 ? setCookies : value
      } else {
        respHeaders[key] = value
      }
    })

    return { status: response.status, body, rawBody, headers: respHeaders }
  }

  /**
   * GET 请求（解析 JSON，附加 _status/_headers）
   */
  async getJson(
    url: string,
    cookieJar: CookieJar,
    opts: RequestOptions = {},
  ): Promise<Record<string, unknown>> {
    const resp = await this.request(url, cookieJar, { ...opts, method: 'GET' })
    try {
      return { ...JSON.parse(resp.body), _status: resp.status, _headers: resp.headers }
    } catch {
      return { _raw: resp.body, _status: resp.status, _headers: resp.headers }
    }
  }

  /**
   * POST 请求（form-urlencoded，解析 JSON，附加 _status/_headers）
   * @param formData 表单数据（对象或已编码字符串）
   */
  async postForm(
    url: string,
    formData: Record<string, string> | string,
    cookieJar: CookieJar,
    opts: RequestOptions = {},
  ): Promise<Record<string, unknown>> {
    const body =
      typeof formData === 'string'
        ? formData
        : new URLSearchParams(formData).toString()

    const headers: Record<string, string> = {
      'Content-Type': 'application/x-www-form-urlencoded',
      ...opts.headers,
    }

    const resp = await this.request(url, cookieJar, {
      ...opts,
      method: 'POST',
      body,
      headers,
    })
    try {
      return { ...JSON.parse(resp.body), _status: resp.status, _headers: resp.headers }
    } catch {
      return { _raw: resp.body, _status: resp.status, _headers: resp.headers }
    }
  }
}

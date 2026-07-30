/**
 * HTTP 客户端 - 封装 Cookie 管理和会话保持
 *
 * 类似 Python curl_cffi.Session 的轻量实现：
 * - 自动维护跨请求的 Cookie
 * - 手动跟随重定向（Node.js 原生 fetch 自动跟随会丢弃 Cookie）
 * - 支持代理设置
 * - 网络错误自动重试（支持固定时长和指数退避）
 */

/** 重试策略配置 */
export interface RetryStrategy {
  /** 重试次数，默认 3 */
  retries?: number
  /**
   * 重试间隔策略：
   * - 数字：固定间隔（毫秒），默认 1500
   * - 'exponential'：指数退避，基于 retryDelay 计算（1x, 2x, 4x, ...）
   */
  retryDelay?: number | 'exponential'
}

/** HTTP 客户端配置 */
export interface HttpClientOptions {
  /** 默认请求头 */
  defaultHeaders?: Record<string, string>
  /** 代理 URL */
  proxy?: string
  /** 请求超时（毫秒），默认 30000 */
  timeout?: number
  /** 最大重定向次数，默认 10 */
  maxRedirects?: number
  /**
   * 网络错误重试配置：
   * - 数字：重试次数（向后兼容），使用默认间隔
   * - RetryStrategy 对象：完整配置
   * 默认 { retries: 3, retryDelay: 1500 }
   */
  retry?: number | RetryStrategy
  /** 日志回调（用于重试等内部事件通知） */
  onLog?: (level: 'debug' | 'info' | 'warn' | 'error', message: string, meta?: Record<string, unknown>) => void
}

/** 解析后的重试配置 */
interface ResolvedRetryConfig {
  retries: number
  retryDelay: number | 'exponential'
}

export class HttpClient {
  private cookies = new Map<string, string>()
  private defaultHeaders: Record<string, string>
  private proxyUrl?: string
  private timeout: number
  private maxRedirects: number
  private retryConfig: ResolvedRetryConfig
  private _proxyAgent: unknown = null
  private _proxyAgentPromise: Promise<unknown> | null = null
  private onLog?: (level: 'debug' | 'info' | 'warn' | 'error', message: string, meta?: Record<string, unknown>) => void

  constructor(options: HttpClientOptions = {}) {
    this.defaultHeaders = options.defaultHeaders ?? {}
    this.proxyUrl = options.proxy
    this.timeout = options.timeout ?? 30000
    this.maxRedirects = options.maxRedirects ?? 10
    this.retryConfig = this.resolveRetryConfig(options.retry)
    this.onLog = options.onLog
  }

  /** 预设 Cookie */
  setCookie(name: string, value: string): void {
    this.cookies.set(name, value)
  }

  /** 获取当前所有 Cookie（只读快照） */
  getCookieSnapshot(): ReadonlyMap<string, string> {
    return new Map(this.cookies)
  }

  /** 发送 HTTP 请求（自动管理 Cookie 和重定向，网络错误自动重试） */
  async request(url: string, init: RequestInit = {}): Promise<Response> {
    const dispatcher = await this.getProxyDispatcher()

    // 注入 Cookie
    const headers = new Headers(init.headers as Record<string, string> ?? {})
    for (const [key, value] of Object.entries(this.defaultHeaders)) {
      if (!headers.has(key)) headers.set(key, value)
    }
    const cookieStr = this.buildCookieHeader()
    if (cookieStr) headers.set('cookie', cookieStr)
    init.headers = Object.fromEntries(headers.entries())

    // 不自动跟随重定向
    init.redirect = 'manual'

    // 注入代理调度器（per-request，避免全局污染）
    const fetchOpts = dispatcher ? { ...init, dispatcher } as RequestInit & { dispatcher: unknown } : init

    // 用户传入的 signal（用于支持外部取消）
    const userSignal = init.signal as AbortSignal | undefined

    let response: Response | undefined
    const { retries, retryDelay } = this.retryConfig
    for (let attempt = 0; attempt <= retries; attempt++) {
      // 合并用户 signal 与内部超时 signal，避免覆盖用户的取消能力
      const { controller, cleanup } = this.createLinkedController(userSignal)
      const timeoutId = setTimeout(() => controller.abort(new Error('Request timeout')), this.timeout)
      fetchOpts.signal = controller.signal
      try {
        response = await fetch(url, fetchOpts)
        this.collectCookies(response)
        break
      } catch (error) {
        if (this.isRetryableError(error) && attempt < retries) {
          const waitMs = this.calculateDelay(retryDelay, attempt)
          this.onLog?.('warn', `HTTP 请求失败，${waitMs}ms 后重试 (${attempt + 1}/${retries})`, {
            url: url.toString().slice(0, 100),
            error: error instanceof Error ? error.message : String(error),
            waitMs,
          })
          await this.delay(waitMs)
          continue
        }
        throw error
      } finally {
        clearTimeout(timeoutId)
        cleanup()
      }
    }
    if (!response) {
      throw new Error('HTTP 请求失败：未获得响应')
    }

    // 手动跟随重定向
    let redirectCount = 0
    while (this.isRedirect(response.status) && redirectCount < this.maxRedirects) {
      const location = response.headers.get('location')
      if (!location) break

      const nextUrl = new URL(location, url).toString()
      const redirectHeaders = new Headers()
      const redirectCookieStr = this.buildCookieHeader()
      if (redirectCookieStr) redirectHeaders.set('cookie', redirectCookieStr)
      redirectHeaders.set('user-agent', this.defaultHeaders['user-agent'] ?? '')
      redirectHeaders.set('accept', 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8')
      redirectHeaders.set('accept-language', 'en-US,en;q=0.9')

      // 重定向请求也需要超时控制和用户 signal 链接
      const { controller: redirectController, cleanup: redirectCleanup } = this.createLinkedController(userSignal)
      const redirectTimeoutId = setTimeout(() => redirectController.abort(new Error('Redirect timeout')), this.timeout)

      const redirectBaseOpts = {
        method: 'GET' as const,
        headers: Object.fromEntries(redirectHeaders.entries()),
        redirect: 'manual' as const,
        signal: redirectController.signal,
      }
      const redirectOpts = dispatcher
        ? { ...redirectBaseOpts, dispatcher } as RequestInit & { dispatcher: unknown }
        : redirectBaseOpts

      try {
        response = await fetch(nextUrl, redirectOpts)
        this.collectCookies(response)
      } finally {
        clearTimeout(redirectTimeoutId)
        redirectCleanup()
      }
      url = nextUrl
      redirectCount++
    }

    return response
  }

  /** 发送不带 Cookie 管理的简单请求（用于不需要会话的场景） */
  async bareRequest(url: string, init: RequestInit = {}): Promise<Response> {
    const dispatcher = await this.getProxyDispatcher()
    const headers = new Headers(init.headers as Record<string, string> ?? {})
    for (const [key, value] of Object.entries(this.defaultHeaders)) {
      if (!headers.has(key)) headers.set(key, value)
    }
    init.headers = Object.fromEntries(headers.entries())

    // 合并用户 signal 与内部超时 signal，避免覆盖用户的取消能力
    const userSignal = init.signal as AbortSignal | undefined
    const { controller, cleanup } = this.createLinkedController(userSignal)
    const timeoutId = setTimeout(() => controller.abort(new Error('Request timeout')), this.timeout)
    init.signal = controller.signal

    const fetchOpts = dispatcher ? { ...init, dispatcher } as RequestInit & { dispatcher: unknown } : init

    try {
      return await fetch(url, fetchOpts)
    } finally {
      clearTimeout(timeoutId)
      cleanup()
    }
  }

  /** 解析重试配置 */
  private resolveRetryConfig(retry?: number | RetryStrategy): ResolvedRetryConfig {
    if (retry === undefined) {
      return { retries: 3, retryDelay: 1500 }
    }
    if (typeof retry === 'number') {
      return { retries: retry, retryDelay: 1500 }
    }
    return {
      retries: retry.retries ?? 3,
      retryDelay: retry.retryDelay ?? 1500,
    }
  }

  /** 计算重试等待时间 */
  private calculateDelay(strategy: number | 'exponential', attempt: number): number {
    if (strategy === 'exponential') {
      // 指数退避：1500 * 2^attempt → 1500, 3000, 6000, 12000, ...
      const base = 1500
      return base * Math.pow(2, attempt)
    }
    // 固定时长
    return strategy
  }

  /** 构造 Cookie 请求头 */
  private buildCookieHeader(): string {
    const parts: string[] = []
    for (const [name, value] of this.cookies) {
      parts.push(`${name}=${value}`)
    }
    return parts.join('; ')
  }

  /** 从响应中收集 Set-Cookie */
  private collectCookies(response: Response): void {
    const setCookieHeaders = response.headers.getSetCookie?.() ?? []
    for (const sc of setCookieHeaders) {
      this.parseSetCookie(sc)
    }
  }

  /** 解析 Set-Cookie 头 */
  private parseSetCookie(header: string): void {
    const [nameValue] = header.split(';')
    if (!nameValue) return
    const eqIndex = nameValue.indexOf('=')
    if (eqIndex === -1) return
    const name = nameValue.substring(0, eqIndex).trim()
    const value = nameValue.substring(eqIndex + 1).trim()
    this.cookies.set(name, value)
  }

  /**
   * 创建链接用户 signal 的 AbortController。
   *
   * 当用户传入 signal 时，任一信号 abort 都会触发内部 controller abort；
   * 用户未传入时仅受内部超时控制。
   * 返回 cleanup 函数用于在请求完成后移除事件监听器，避免内存泄漏。
   */
  private createLinkedController(userSignal?: AbortSignal): { controller: AbortController; cleanup: () => void } {
    const controller = new AbortController()
    if (!userSignal) return { controller, cleanup: () => {} }

    if (userSignal.aborted) {
      controller.abort(userSignal.reason)
      return { controller, cleanup: () => {} }
    }

    const onAbort = (): void => controller.abort(userSignal.reason)
    userSignal.addEventListener('abort', onAbort, { once: true })
    return {
      controller,
      cleanup: (): void => userSignal.removeEventListener('abort', onAbort),
    }
  }

  /** 判断是否为重定向状态码 */
  private isRedirect(status: number): boolean {
    return status === 301 || status === 302 || status === 303 || status === 307 || status === 308
  }

  /** 判断是否为可重试的网络错误 */
  private isRetryableError(error: unknown): boolean {
    // AbortError（超时）— 允许重试，可能是瞬时网络抖动
    if (typeof DOMException !== 'undefined' && error instanceof DOMException && error.name === 'AbortError') {
      return true
    }
    if (!(error instanceof TypeError)) return false
    const msg = error.message ?? ''
    return (msg.includes('fetch failed') ||
      msg.includes('ECONNRESET') ||
      msg.includes('EPIPE') ||
      msg.includes('socket') ||
      msg.includes('TLS') ||
      msg.includes('ETIMEDOUT')) &&
      !msg.includes('ENOTFOUND')
  }

  /** 延迟 */
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  /** 获取代理调度器（懒初始化，per-request 级别，避免全局污染） */
  private async getProxyDispatcher(): Promise<unknown> {
    if (!this.proxyUrl) return null
    if (this._proxyAgent) return this._proxyAgent
    if (this._proxyAgentPromise) return this._proxyAgentPromise

    this._proxyAgentPromise = this._initProxyAgent()
    try {
      this._proxyAgent = await this._proxyAgentPromise
      return this._proxyAgent
    } finally {
      this._proxyAgentPromise = null
    }
  }

  private async _initProxyAgent(): Promise<unknown> {
    try {
      const { ProxyAgent } = await import('undici')
      return new ProxyAgent(this.proxyUrl!)
    } catch (error) {
      this.onLog?.('warn', '代理初始化失败，请求将走直连', {
        proxy: this.proxyUrl,
        error: error instanceof Error ? error.message : String(error),
      })
      return null
    }
  }
}

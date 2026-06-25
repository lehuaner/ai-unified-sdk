/**
 * 浏览器 Mock 辅助
 *
 * 为验证码引擎和浏览器池的单元测试提供轻量 Mock 对象，
 * 避免在单元测试中启动真实 Chrome。
 *
 * Mock 范围: BrowserPool.acquirePage / ensurePage / close,
 *   Page.goto / evaluate / setRequestInterception / on / createCDPSession,
 *   CDPSession.send / detach
 */

/** Mock CDPSession */
export interface MockCDPSession {
  send(method: string, params?: Record<string, unknown>): Promise<void>
  detach(): Promise<void>
  sentEvents: Array<{ method: string; params: Record<string, unknown> }>
}

/** 创建 Mock CDPSession */
export function createMockCDPSession(): MockCDPSession {
  const sentEvents: Array<{ method: string; params: Record<string, unknown> }> = []
  return {
    async send(method: string, params: Record<string, unknown> = {}): Promise<void> {
      sentEvents.push({ method, params })
    },
    async detach(): Promise<void> {
      // no-op
    },
    sentEvents,
  }
}

/** Mock Page 事件处理器映射 */
type PageEventHandlers = Map<string, Set<(data: unknown) => void>>

/** Mock Page 选项 */
export interface MockPageOptions {
  /** goto 后的 URL */
  url?: string
  /** evaluate 返回的模拟数据（按调用次数轮换） */
  evaluateResults?: unknown[]
  /** 模拟的 cookies */
  cookies?: Array<{ name: string; value: string }>
}

/** 创建 Mock Page（最小化实现，满足 CaptchaEngine 需求） */
export function createMockPage(options: MockPageOptions = {}): any {
  const handlers: PageEventHandlers = new Map()
  let evaluateCallIndex = 0
  const evaluateResults = options.evaluateResults ?? []
  const cookies = options.cookies ?? []
  const cdpSession = createMockCDPSession()

  const mockPage: any = {
    _url: options.url ?? '',

    async goto(url: string): Promise<any> {
      mockPage._url = url
      return { status: () => 200, url: () => url }
    },

    async evaluate(fn: any, ...args: unknown[]): Promise<unknown> {
      if (typeof fn === 'function') {
        // 如果是浏览器执行函数，尝试用 mock 数据调用
        // 注意：真实场景中此函数在浏览器内执行，mock 中直接在 Node 调用
        try {
          return await fn(...args)
        } catch {
          // 函数体可能引用 DOM API，回退到预设返回值
        }
      }
      const result = evaluateResults[evaluateCallIndex]
      evaluateCallIndex++
      return result
    },

    async setUserAgent(): Promise<void> { /* no-op */ },
    async setExtraHTTPHeaders(): Promise<void> { /* no-op */ },
    async evaluateOnNewDocument(): Promise<void> { /* no-op */ },
    async setRequestInterception(): Promise<void> { /* no-op */ },

    on(event: string, handler: (data: unknown) => void): any {
      if (!handlers.has(event)) handlers.set(event, new Set())
      handlers.get(event)!.add(handler)
      return mockPage
    },

    removeAllListeners(event?: string): any {
      if (event) handlers.delete(event)
      else handlers.clear()
      return mockPage
    },

    /** 模拟触发事件（测试辅助） */
    _emit(event: string, data: unknown): void {
      for (const handler of handlers.get(event) ?? []) {
        handler(data)
      }
    },

    async createCDPSession(): Promise<MockCDPSession> {
      return cdpSession
    },

    async cookies(): Promise<Array<{ name: string; value: string }>> {
      return [...cookies]
    },

    async deleteCookie(...cookieList: Array<{ name: string; value: string }>): Promise<void> {
      for (const c of cookieList) {
        const idx = cookies.findIndex(item => item.name === c.name)
        if (idx >= 0) cookies.splice(idx, 1)
      }
    },

    _cdpSession: cdpSession,
    _cookies: cookies,
  }

  return mockPage
}

/** Mock PageHandle */
export interface MockPageHandle {
  page: any
  wrapper: any
  released: boolean
  release(): Promise<void>
}

/** Mock BrowserPool（单元测试用） */
export class MockBrowserPool {
  private mockPage: any
  private acquireCount = 0
  private releaseCount = 0

  constructor(mockPage?: any) {
    this.mockPage = mockPage ?? createMockPage()
  }

  /** 获取 acquire 调用次数 */
  get acquireCallCount(): number { return this.acquireCount }

  /** 获取 release 调用次数 */
  get releaseCallCount(): number { return this.releaseCount }

  async acquirePage(): Promise<MockPageHandle> {
    this.acquireCount++
    const handle: MockPageHandle = {
      page: null,
      wrapper: { shouldRecycle: () => false },
      released: false,
      async release(): Promise<void> {
        handle.released = true
      },
    }
    return handle
  }

  async ensurePage(handle: MockPageHandle): Promise<any> {
    if (!handle.page) handle.page = this.mockPage
    return handle.page
  }

  async close(): Promise<void> {
    // no-op
  }

  /** 获取内部 mock page（测试辅助） */
  getMockPage(): any { return this.mockPage }
}

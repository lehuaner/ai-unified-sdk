import type { Browser, Page } from 'puppeteer-core'
import { createLogger } from '../core/logger.js'
import type { Logger } from '../core/logger.js'
import { BrowserWrapper, DEFAULT_UA } from './browser-wrapper.js'
import { BrowserPoolError } from './errors.js'
import type { BrowserPoolOptions, PageHandle } from './types.js'

/** 默认 Chrome 启动参数 */
export const DEFAULT_CHROME_ARGS = [
  '--no-sandbox',
  '--disable-setuid-sandbox',
  '--disable-blink-features=AutomationControlled',
  '--disable-infobars',
  '--window-size=1920,1080',
  '--disable-dev-shm-usage',
  '--disable-accelerated-2d-canvas',
  '--no-first-run',
  '--no-zygote',
  '--disable-gpu',
  '--lang=zh-CN,zh;q=0.9',
]

/**
 * 共享浏览器池 — SDK 级基础设施。
 *
 * 核心设计:
 *   1. 支持外部传入 browser 实例（不负责关闭）
 *   2. 支持本地启动 browser（负责生命周期）
 *   3. Page 池化复用（清理状态变量 + cookies，不每次销毁）
 *   4. 浏览器定期回收（请求计数达上限后回收）
 *   5. 信号量并发控制（超出能力时排队）
 *   6. 懒启动（首次 acquirePage 时才初始化）
 *   7. 空闲回收（长时间不用自动关闭浏览器）
 *
 * 管理浏览器实例的启动、池化、并发控制、空闲回收。
 * 被验证码服务、未来抓取服务等多个消费者共享。
 */
export class BrowserPool {
  private readonly logger: Logger

  private readonly externalBrowser: Browser | null
  private readonly chromePath: string | null
  private readonly headless: boolean
  private readonly maxConcurrency: number
  private readonly maxRequestsPerBrowser: number
  private readonly idleTimeout: number
  private readonly userAgent: string

  /** 浏览器实例池 */
  private browsers: BrowserWrapper[] = []
  /** 信号量（当前可用并发槽位） */
  private _semaphore: number
  /** 信号量等待队列 */
  private _semaphoreWaiters: Array<() => void> = []
  /** 浏览器等待队列 */
  private _browserWaiters: Array<() => void> = []
  /** 是否已关闭 */
  private _closed = false

  /** 懒启动状态 */
  private _initialized = false
  private _initPromise: Promise<void> | null = null

  /** 空闲回收 */
  private _idleTimer: ReturnType<typeof setTimeout> | null = null
  private _lastActivity = 0

  constructor(options?: BrowserPoolOptions) {
    this.logger = createLogger({
      logHandler: options?.logHandler,
      logLevel: options?.logLevel,
      environment: options?.environment,
    })

    this.externalBrowser = options?.browser ?? null
    this.chromePath = options?.chromePath ?? null
    this.headless = options?.headless ?? true
    this.maxConcurrency = options?.maxConcurrency ?? 4
    this.maxRequestsPerBrowser = options?.maxRequestsPerBrowser ?? 50
    this.idleTimeout = options?.idleTimeout ?? 300000
    this.userAgent = options?.userAgent ?? DEFAULT_UA

    this._semaphore = this.maxConcurrency
  }

  /** 启动浏览器池（懒启动时由 acquirePage 自动调用） */
  async start(): Promise<void> {
    if (this._closed) {
      throw new BrowserPoolError({
        message: '浏览器池已关闭',
        code: 'BROWSER_CLOSED',
      })
    }
    if (this._initialized) return
    if (this._initPromise) {
      await this._initPromise
      return
    }
    this._initPromise = this._doInit()
    try {
      await this._initPromise
    } finally {
      this._initPromise = null
    }
  }

  private async _doInit(): Promise<void> {
    this._lastActivity = Date.now()
    this._scheduleIdleCheck()
    this._initialized = true
    this.logger.log('debug', '浏览器池已启动')
  }

  /**
   * 获取一个可用 Page（信号量控制并发）
   * @param timeout 等待超时（默认 30000ms）
   */
  async acquirePage(timeout: number = 30000): Promise<PageHandle> {
    // 懒启动
    await this.start()

    if (this._closed) {
      throw new BrowserPoolError({
        message: '浏览器池已关闭',
        code: 'BROWSER_CLOSED',
      })
    }

    this.touchActivity()

    // 信号量并发控制
    const acquired = await this._acquireSemaphore(timeout)
    if (!acquired) {
      throw new BrowserPoolError({
        message: '获取 Page 超时',
        code: 'BROWSER_ACQUIRE_TIMEOUT',
      })
    }

    // 获取信号量后再次检查是否已关闭
    if (this._closed) {
      this._semaphore++
      this._notifySemaphoreWaiter()
      throw new BrowserPoolError({
        message: '浏览器池已关闭',
        code: 'BROWSER_CLOSED',
      })
    }

    try {
      const wrapper = await this._acquireBrowser()

      // 如果需要回收，先回收再创建
      if (wrapper.shouldRecycle()) {
        this.logger.log('info', '浏览器实例请求计数达上限，回收中')
        await wrapper.close()
        const idx = this.browsers.indexOf(wrapper)
        if (idx >= 0) this.browsers.splice(idx, 1)
        const newWrapper = await this._launchBrowser()
        return this._createPageHandle(newWrapper)
      }

      return this._createPageHandle(wrapper)
    } catch (e) {
      this._semaphore++
      this._notifySemaphoreWaiter()
      if (e instanceof BrowserPoolError) throw e
      throw new BrowserPoolError({
        message: '获取浏览器实例失败',
        code: 'BROWSER_LAUNCH_FAILED',
        cause: e as Error,
      })
    }
  }

  /** 确保 Page 已创建（复用或新建） */
  async ensurePage(handle: PageHandle): Promise<Page> {
    if (handle.page && !handle.page.isClosed()) {
      // 复用已有 Page
      await handle.wrapper.cleanupPage(handle.page)
      return handle.page
    }
    const page = await handle.wrapper.newPage(this.userAgent)
    handle.page = page
    return page
  }

  /** 标记活跃（重置空闲计时器） */
  touchActivity(): void {
    this._lastActivity = Date.now()
    this._scheduleIdleCheck()
  }

  /** 浏览器是否存活 */
  isAlive(): boolean {
    return !this._closed
  }

  /** 优雅关闭：释放所有浏览器资源 */
  async close(): Promise<void> {
    this._closed = true
    this._semaphoreWaiters = []
    this._browserWaiters = []
    if (this._idleTimer) {
      clearTimeout(this._idleTimer)
      this._idleTimer = null
    }
    await this._closeAllBrowsers()
    this.logger.log('debug', '浏览器池已关闭')
  }

  // ─── 内部方法 ──────────────────────────────────────────────

  /**
   * 启动一个新的浏览器实例
   * puppeteer-core 在此动态 import（懒加载，不用验证码时不加载）
   */
  private async _launchBrowser(): Promise<BrowserWrapper> {
    let browser: Browser

    if (this.externalBrowser) {
      // 使用外部传入的浏览器（不负责关闭）
      browser = this.externalBrowser
      this.logger.log('debug', '使用外部浏览器实例')
    } else {
      if (!this.chromePath) {
        throw new BrowserPoolError({
          message: '未提供 browser 或 chromePath',
          code: 'BROWSER_NOT_FOUND',
        })
      }
      try {
        const puppeteer = await import('puppeteer-core')
        browser = await puppeteer.launch({
          executablePath: this.chromePath,
          headless: this.headless,
          args: DEFAULT_CHROME_ARGS,
          defaultViewport: { width: 1920, height: 1080 },
          ignoreDefaultArgs: ['--enable-automation'],
        })
        this.logger.log('debug', '启动新浏览器实例')
      } catch (e) {
        throw new BrowserPoolError({
          message: '浏览器启动失败',
          code: 'BROWSER_LAUNCH_FAILED',
          cause: e as Error,
        })
      }
    }

    const wrapper = new BrowserWrapper(
      browser,
      !!this.externalBrowser,
      this.maxRequestsPerBrowser,
      this.logger,
    )
    this.browsers.push(wrapper)
    return wrapper
  }

  /**
   * 获取一个可用的 BrowserWrapper
   * 优先复用已有的，不够时创建新的（受 effectiveBrowserLimit 限制）
   */
  private async _acquireBrowser(): Promise<BrowserWrapper> {
    // 找一个未达上限且有空闲槽位的
    for (const w of this.browsers) {
      if (!w.shouldRecycle() && w.activePages < 2) {
        return w
      }
    }

    // 需要创建新的
    if (this.browsers.length < this._effectiveBrowserLimit()) {
      return await this._launchBrowser()
    }

    // 全部满了，等待
    return new Promise<BrowserWrapper>((resolve) => {
      this._browserWaiters.push(() => resolve(this._acquireBrowser()))
    })
  }

  /**
   * 有效浏览器实例上限
   * 外部浏览器算 1 个，本地启动的受 maxConcurrency 限制（每个浏览器最多 2 个 Page）
   */
  private _effectiveBrowserLimit(): number {
    if (this.externalBrowser) return 1
    return Math.ceil(this.maxConcurrency / 2)
  }

  /** 创建 Page 句柄 */
  private _createPageHandle(wrapper: BrowserWrapper): PageHandle {
    wrapper.activePages++
    wrapper.requestCount++

    return {
      page: null, // 延迟创建，由调用方通过 ensurePage 创建
      wrapper,
      release: async (): Promise<void> => {
        wrapper.activePages--
        this._semaphore++
        this._notifySemaphoreWaiter()
        this._notifyBrowserWaiter()
        this.touchActivity()
      },
    }
  }

  /** 信号量获取（带超时） */
  private _acquireSemaphore(timeout: number): Promise<boolean> {
    return new Promise<boolean>((resolve) => {
      if (this._semaphore > 0) {
        this._semaphore--
        resolve(true)
        return
      }

      const waiterFn = (): void => {
        clearTimeout(timer)
        if (this._semaphore > 0) {
          this._semaphore--
          resolve(true)
        } else {
          resolve(false)
        }
      }

      const timer = setTimeout(() => {
        const idx = this._semaphoreWaiters.indexOf(waiterFn)
        if (idx >= 0) this._semaphoreWaiters.splice(idx, 1)
        resolve(false)
      }, timeout)

      this._semaphoreWaiters.push(waiterFn)
    })
  }

  /** 通知信号量等待队列中的下一个等待者 */
  private _notifySemaphoreWaiter(): void {
    if (this._semaphoreWaiters.length > 0 && this._semaphore > 0) {
      const fn = this._semaphoreWaiters.shift()
      if (fn) fn()
    }
  }

  /** 通知浏览器等待队列中的下一个等待者 */
  private _notifyBrowserWaiter(): void {
    if (this._browserWaiters.length > 0) {
      const fn = this._browserWaiters.shift()
      if (fn) fn()
    }
  }

  // ─── 空闲回收 ──────────────────────────────────────────────

  /** 调度空闲检查定时器 */
  private _scheduleIdleCheck(): void {
    if (this.idleTimeout <= 0) return
    if (this._idleTimer) clearTimeout(this._idleTimer)
    this._idleTimer = setTimeout(() => {
      this._idleTimer = null
      this._checkIdle()
    }, this.idleTimeout)
  }

  /** 空闲检查回调 */
  private async _checkIdle(): Promise<void> {
    if (this._closed) return
    const elapsed = Date.now() - this._lastActivity
    if (elapsed >= this.idleTimeout && this._allIdle()) {
      this.logger.log('info', '浏览器池空闲超时，关闭所有浏览器实例', {
        idleMs: elapsed,
        browserCount: this.browsers.length,
      })
      await this._closeAllBrowsers()
    } else {
      // 还不够空闲或仍有活跃 Page，重新调度
      this._scheduleIdleCheck()
    }
  }

  /** 所有浏览器实例是否都空闲（无活跃 Page） */
  private _allIdle(): boolean {
    return this.browsers.every((w) => w.activePages === 0)
  }

  /** 关闭所有浏览器实例（外部实例不关闭） */
  private async _closeAllBrowsers(): Promise<void> {
    const toClose = this.browsers
    this.browsers = []
    await Promise.allSettled(toClose.map((w) => w.close()))
    this.logger.log('debug', '所有浏览器实例已关闭', { closed: toClose.length })
  }
}

import type { Browser, Page } from 'puppeteer-core'
import type { Logger } from '../core/logger.js'
import type { BrowserWrapper as IBrowserWrapper } from './types.js'
import { getAntiDetectionScript } from './anti-detection.js'
import { DEFAULT_USER_AGENT } from '../core/constants.js'

/** 默认 User-Agent（向后兼容导出，实际定义在 core/constants.ts） */
export { DEFAULT_USER_AGENT as DEFAULT_UA } from '../core/constants.js'

/**
 * 单个浏览器实例的包装
 *
 * 负责：
 *   - 创建新 Page（含反检测注入、资源拦截、额外 HTTP 头）
 *   - 清理 Page 状态（复用前调用，含 cookie 清理防止跨账号泄漏）
 *   - 关闭浏览器（外部实例不关闭）
 */
export class BrowserWrapper implements IBrowserWrapper {
  private readonly browser: Browser
  readonly external: boolean
  private readonly maxRequests: number
  private readonly logger: Logger

  requestCount: number
  activePages: number

  /** 请求拦截器（放行验证码相关请求，拦截样式/字体/媒体资源） */
  private static readonly REQUEST_INTERCEPTOR = (req: {
    url(): string
    resourceType(): string
    continue(): Promise<void>
    abort(): Promise<void>
  }): void => {
    const url = req.url()
    const type = req.resourceType()
    if (url.includes('captcha') || url.includes('verify') || url.includes('rmc.bytedance')) {
      req.continue().catch(() => {})
      return
    }
    if (type === 'stylesheet' || type === 'font' || type === 'media') {
      req.abort().catch(() => {})
      return
    }
    req.continue().catch(() => {})
  }

  /**
   * @param browser  puppeteer Browser 实例
   * @param external 是否外部传入（外部的不负责关闭）
   * @param maxRequests 最大请求数后回收
   * @param logger   日志记录器
   */
  constructor(browser: Browser, external: boolean, maxRequests: number, logger: Logger) {
    this.browser = browser
    this.external = external
    this.maxRequests = maxRequests
    this.logger = logger
    this.requestCount = 0
    this.activePages = 0
  }

  /** 是否需要回收（请求计数达上限） */
  shouldRecycle(): boolean {
    return !this.external && this.requestCount >= this.maxRequests
  }

  /** 创建新 Page（含反检测注入、资源拦截等） */
  async newPage(ua?: string): Promise<Page> {
    const page = await this.browser.newPage()
    await page.setUserAgent(ua || DEFAULT_USER_AGENT)

    // 反检测注入
    const antiScript = getAntiDetectionScript()
    await page.evaluateOnNewDocument(antiScript)

    // 额外 HTTP 头
    await page.setExtraHTTPHeaders({
      'Accept-Language': 'zh-CN,zh;q=0.9,en-US;q=0.8,en;q=0.7',
      'sec-ch-ua': '"Chromium";v="137", "Not/A)Brand";v="24", "Google Chrome";v="137"',
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
    })

    // 资源拦截（放行验证码相关请求）
    await page.setRequestInterception(true)
    page.on('request', BrowserWrapper.REQUEST_INTERCEPTOR)

    return page
  }

  /**
   * 清理 Page 状态（复用前调用）
   *
   * 1. 清理 JS 全局变量（__trajReplace 等）
   * 2. 移除请求拦截监听器
   * 3. 清除所有 cookies（防止跨账号泄漏）
   * 4. 事件监听器由 CaptchaEngine 在 finally 中处理
   */
  async cleanupPage(page: Page): Promise<void> {
    // 1. 清理可能残留的全局变量
    try {
      await page.evaluate(() => {
        const g = globalThis as Record<string, unknown>
        const keys = [
          '__trajReplace', '__trajOverride', '__originalPayload',
          '__modifiedPayload', '__payloadCaptured', '__forceFail',
        ]
        for (const k of keys) {
          try {
            delete g[k]
          } catch {
            g[k] = undefined
          }
        }
      })
    } catch (e) {
      // 页面可能已导航，忽略
      this.logger.log('debug', '清理页面全局变量失败（页面可能已导航）', {
        error: (e as Error).message,
      })
    }

    // 2. 移除请求拦截监听器
    try {
      page.removeAllListeners('request')
    } catch (e) {
      this.logger.log('debug', '移除请求监听器失败', {
        error: (e as Error).message,
      })
    }

    // 3. 清除所有 cookies（防止跨账号泄漏）
    try {
      const cookies = await page.cookies()
      if (cookies.length > 0) {
        await page.deleteCookie(...cookies)
      }
    } catch (e) {
      this.logger.log('debug', '清除 cookies 失败', {
        error: (e as Error).message,
      })
    }
  }

  /** 关闭浏览器（外部实例不关闭） */
  async close(): Promise<void> {
    if (!this.external) {
      try {
        await this.browser.close()
      } catch (e) {
        this.logger.log('debug', '关闭浏览器实例失败', {
          error: (e as Error).message,
        })
      }
    }
  }
}

import type { Browser, Page } from 'puppeteer-core'
import type { LogHandler } from '../core/config.js'

/** 浏览器池配置 */
export interface BrowserPoolOptions {
  /** 外部传入的浏览器实例（不负责关闭） */
  browser?: Browser
  /** Chrome 可执行文件路径（本地启动） */
  chromePath?: string
  /** 是否无头模式（默认 true） */
  headless?: boolean
  /** 最大并发数（默认 4） */
  maxConcurrency?: number
  /** 每个浏览器实例最大请求数后回收（默认 50） */
  maxRequestsPerBrowser?: number
  /** 空闲超时自动关闭浏览器（毫秒，默认 300000 = 5分钟，0 = 不自动关闭） */
  idleTimeout?: number
  /** 自定义 UA */
  userAgent?: string
  /** 日志处理器（透传用户处理器，复用 core/logger.ts） */
  logHandler?: LogHandler
  /** 日志级别（默认 'info'） */
  logLevel?: 'debug' | 'info' | 'warn' | 'error' | 'silent'
  /** 运行环境（默认 'production'） */
  environment?: 'production' | 'development'
}

/**
 * BrowserWrapper 接口 — 定义在 types.ts 中以避免与 browser-wrapper.ts 循环依赖。
 * browser-wrapper.ts 中的 BrowserWrapper 类结构化实现此接口。
 */
export interface BrowserWrapper {
  /** 是否外部传入（外部的不负责关闭） */
  readonly external: boolean
  /** 已处理请求数 */
  requestCount: number
  /** 活跃 Page 数 */
  activePages: number
  /** 是否需要回收（请求计数达上限） */
  shouldRecycle(): boolean
  /** 创建新 Page（含反检测注入、资源拦截等） */
  newPage(ua?: string): Promise<Page>
  /** 清理 Page 状态（复用前调用，含 cookie 清理） */
  cleanupPage(page: Page): Promise<void>
  /** 关闭浏览器（外部实例不关闭） */
  close(): Promise<void>
}

/** Page 句柄 — 使用后必须 release() */
export interface PageHandle {
  /** 延迟创建的 Page（调用 ensurePage() 获取） */
  page: Page | null
  /** 所属浏览器包装 */
  wrapper: BrowserWrapper
  /** 释放回池（必须调用） */
  release(): Promise<void>
}

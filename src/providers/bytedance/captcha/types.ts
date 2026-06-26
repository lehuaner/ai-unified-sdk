// src/providers/bytedance/captcha/types.ts
import type { LogHandler } from '../../../core/config.js'
import type { BrowserPool } from '../../../browser/browser-pool.js'

/**
 * CookieJar 接口（由 http-client.ts 实现）。
 *
 * 在 types.ts 中定义此接口而非从 http-client.ts 导入，以避免
 * types.ts → http-client.ts 的前向依赖（http-client.ts 在阶段3创建）。
 * http-client.ts 中的 CookieJar 类应实现本接口。
 */
export interface CookieJar {
  set(name: string, value: string, domain?: string): void
  get(name: string, domain?: string): string
  toHeader(domains?: string[]): string
  setFromHeaders(headers: string | string[] | undefined, domain: string): void
  clone(): CookieJar
}

/** 验证码挑战描述（已有验证码参数时使用） */
export interface CaptchaChallenge {
  /** 产品标识（如 'jimeng', 'xiaoyunque'） */
  product: string
  /** 原始挑战数据（验证码参数） */
  data: Record<string, unknown>
  traceId?: string
}

/** 验证码解决结果 */
export interface CaptchaSolution {
  success: boolean
  /** 验证响应数据 */
  verifyResponse?: Record<string, unknown>
  /** 附加业务数据（如短信发送结果） */
  extra?: Record<string, unknown>
  message: string
}

/** 解决选项 */
export interface SolveOptions {
  cookieJar?: CookieJar
  skipCallback?: boolean
  timeout?: number
}

/** ByteDanceCaptcha 配置 */
export interface ByteDanceCaptchaOptions {
  /** 共享浏览器池（依赖注入，若不传则使用 sdk.browserPool） */
  browserPool?: BrowserPool
  /** 单步超时（默认 30000ms） */
  timeout?: number
  /** 验证失败重试次数（默认 2） */
  maxRetries?: number
  /** 日志处理器（透传用户处理器，复用 core/logger.ts） */
  logHandler?: LogHandler
  /** 日志级别（默认 'info'） */
  logLevel?: 'debug' | 'info' | 'warn' | 'error' | 'silent'
  /** 运行环境（默认 'production'） */
  environment?: 'production' | 'development'
}

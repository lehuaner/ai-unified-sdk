/**
 * ChatGPT 认证公共基类
 *
 * 收敛 register.ts 和 password-login.ts 之间约 200 行重复代码:
 * - Platform OAuth 常量
 * - 请求头构造 (buildJsonHeaders / buildNavigateHeaders)
 * - Trace 头生成 (makeTraceHeaders)
 * - URL 授权码提取 (extractAuthCode)
 * - 随机 token 生成 (randomToken)
 * - HttpClient + deviceId 初始化
 * - 错误处理模式
 */

import { HttpClient } from '../../../utils/http-client.js'
import { newUuid } from '../../../utils/uuid.js'
import { createLogger, type Logger, type LoggerOptions } from '../../../core/logger.js'
import {
  DEFAULT_USER_AGENT,
  DEFAULT_SEC_CH_UA,
  DEFAULT_SEC_CH_UA_MOBILE,
  DEFAULT_SEC_CH_UA_PLATFORM,
  DEFAULT_SEC_CH_UA_FULL_VERSION,
  DEFAULT_SEC_CH_UA_FULL_VERSION_LIST,
} from '../constants.js'

// ── Platform OAuth 常量（原分散在 register.ts 和 password-login.ts 中逐字重复） ──

export const AUTH_BASE = 'https://auth.openai.com'
export const PLATFORM_BASE = 'https://platform.openai.com'
export const PLATFORM_OAUTH_CLIENT_ID = 'app_2SKx67EdpoN0G6j64rFvigXD'
export const PLATFORM_OAUTH_REDIRECT_URI = `${PLATFORM_BASE}/auth/callback`
export const PLATFORM_OAUTH_AUDIENCE = 'https://api.openai.com/v1'
export const PLATFORM_AUTH0_CLIENT = 'eyJuYW1lIjoiYXV0aDAtc3BhLWpzIiwidmVyc2lvbiI6IjEuMjEuMCJ9'

/**
 * ChatGPT 认证基类 — 提供共享的 HTTP 工具方法。
 *
 * 子类（ChatGPTRegister, ChatGPTPasswordLogin, ChatGPTOtpLogin）继承此基类，
 * 不再重复实现请求头构造、trace 头生成等方法。
 */
export abstract class ChatGPTAuthBase {
  protected readonly logger: Logger
  protected readonly proxy?: string

  constructor(options?: { proxy?: string } & LoggerOptions) {
    this.proxy = options?.proxy
    this.logger = createLogger(options ?? {})
  }

  // ── 共享的请求头构造方法 ──

  /** 构造 JSON API 请求头（对齐 2026-07-29 抓包: Chrome 150 on Windows） */
  protected buildJsonHeaders(referer: string): Headers {
    const headers = new Headers()
    headers.set('accept', 'application/json')
    headers.set('accept-encoding', 'gzip, deflate, br, zstd')
    headers.set('accept-language', 'zh-CN,zh;q=0.9')
    headers.set('content-type', 'application/json')
    headers.set('origin', AUTH_BASE)
    headers.set('priority', 'u=1, i')
    headers.set('sec-ch-ua', DEFAULT_SEC_CH_UA)
    headers.set('sec-ch-ua-arch', '"x86"')
    headers.set('sec-ch-ua-bitness', '"64"')
    headers.set('sec-ch-ua-full-version', DEFAULT_SEC_CH_UA_FULL_VERSION)
    headers.set('sec-ch-ua-full-version-list', DEFAULT_SEC_CH_UA_FULL_VERSION_LIST)
    headers.set('sec-ch-ua-mobile', DEFAULT_SEC_CH_UA_MOBILE)
    headers.set('sec-ch-ua-model', '""')
    headers.set('sec-ch-ua-platform', DEFAULT_SEC_CH_UA_PLATFORM)
    headers.set('sec-ch-ua-platform-version', '"19.0.0"')
    headers.set('sec-fetch-dest', 'empty')
    headers.set('sec-fetch-mode', 'cors')
    headers.set('sec-fetch-site', 'same-origin')
    headers.set('user-agent', DEFAULT_USER_AGENT)
    headers.set('referer', referer)
    return headers
  }

  /** 构造页面导航请求头（对齐抓包） */
  protected buildNavigateHeaders(referer: string): Headers {
    const headers = new Headers()
    headers.set('accept', 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8')
    headers.set('accept-encoding', 'gzip, deflate, br, zstd')
    headers.set('accept-language', 'zh-CN,zh;q=0.9')
    headers.set('cache-control', 'max-age=0')
    headers.set('sec-ch-ua', DEFAULT_SEC_CH_UA)
    headers.set('sec-ch-ua-arch', '"x86"')
    headers.set('sec-ch-ua-bitness', '"64"')
    headers.set('sec-ch-ua-full-version', DEFAULT_SEC_CH_UA_FULL_VERSION)
    headers.set('sec-ch-ua-full-version-list', DEFAULT_SEC_CH_UA_FULL_VERSION_LIST)
    headers.set('sec-ch-ua-mobile', DEFAULT_SEC_CH_UA_MOBILE)
    headers.set('sec-ch-ua-model', '""')
    headers.set('sec-ch-ua-platform', DEFAULT_SEC_CH_UA_PLATFORM)
    headers.set('sec-ch-ua-platform-version', '"19.0.0"')
    headers.set('sec-fetch-dest', 'document')
    headers.set('sec-fetch-mode', 'navigate')
    headers.set('sec-fetch-site', 'same-origin')
    headers.set('sec-fetch-user', '?1')
    headers.set('upgrade-insecure-requests', '1')
    headers.set('user-agent', DEFAULT_USER_AGENT)
    headers.set('referer', referer)
    return headers
  }

  // ── 共享的工具方法 ──

  /** 生成 Datadog trace 请求头 */
  protected makeTraceHeaders(): Record<string, string> {
    const traceId = BigInt(Math.floor(Math.random() * Number.MAX_SAFE_INTEGER)).toString()
    const parentId = BigInt(Math.floor(Math.random() * Number.MAX_SAFE_INTEGER)).toString(16).padStart(16, '0')
    return {
      'traceparent': `00-${newUuid().replace(/-/g, '')}-${parentId}-01`,
      'tracestate': 'dd=s:1;o:rum',
      'x-datadog-origin': 'rum',
      'x-datadog-parent-id': parentId,
      'x-datadog-sampling-priority': '1',
      'x-datadog-trace-id': traceId,
    }
  }

  /** 从 continue_url 中提取 authorization code */
  protected extractAuthCode(url: string): string | null {
    try {
      const params = new URL(url).searchParams
      return params.get('code')
    } catch {
      return null
    }
  }

  /** 生成随机 token（用于 code_verifier 等） */
  protected randomToken(length: number): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
    return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  }

  /** 脱敏请求头（用于日志输出） */
  protected sanitizeHeaders(headers: Record<string, string>): Record<string, string> {
    const sanitized: Record<string, string> = {}
    for (const [key, value] of Object.entries(headers)) {
      const lower = key.toLowerCase()
      if (lower === 'authorization') {
        sanitized[key] = value.length > 20 ? value.substring(0, 20) + '...' : value
      } else if (lower === 'cookie') {
        sanitized[key] = value.length > 30 ? value.substring(0, 30) + '...' : value
      } else {
        sanitized[key] = value
      }
    }
    return sanitized
  }

  /**
   * 创建带设备 ID 的 HttpClient。
   *
   * 统一 otp-login / password-login / register 中的初始化模式。
   *
   * @param proxyOverride 可选代理覆盖，优先级: 方法参数 > this.proxy > 直连
   */
  protected createAuthClient(proxyOverride?: string): { client: HttpClient; deviceId: string } {
    const client = new HttpClient({
      proxy: proxyOverride ?? this.proxy,
      retry: { retries: 3, retryDelay: 'exponential' },
      onLog: this.logger ? (level, message, meta) => this.logger.log(level, message, meta) : undefined,
    })
    const deviceId = newUuid()
    client.setCookie('oai-did', deviceId)
    return { client, deviceId }
  }

  /**
   * 从 JSON 响应中提取错误消息。
   *
   * 统一各 auth 文件中重复的 `data.error?.message ?? ''` 模式。
   */
  protected extractErrorMessage(data: unknown): string {
    const errorObj = (data as Record<string, unknown>)?.error as Record<string, string> | undefined
    return errorObj?.message ?? ''
  }

  /**
   * 检查 OTP 错误消息是否为验证码无效或过期。
   */
  protected isInvalidOtpError(errorMsg: string): boolean {
    return errorMsg.includes('invalid') || errorMsg.includes('expired') || errorMsg.includes('Incorrect')
  }

  /**
   * 记录 Cookie 快照日志（debug 级别）。
   */
  protected logCookieSnapshot(label: string, client: HttpClient, status: number): void {
    this.logger.log('debug', label, {
      status,
      cookieNames: Array.from(client.getCookieSnapshot().keys()),
    })
  }
}

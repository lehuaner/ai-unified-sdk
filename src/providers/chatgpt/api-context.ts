/**
 * ApiContext — ChatGPT API 客户端共享状态与核心方法
 *
 * 从 ChatGPTApiClient 中提取的共享上下文，供子模块函数使用。
 * 包含：配置状态、HTTP 客户端、日志、请求封装等基础设施。
 */

import type {
  ChatGPTProviderConfig,
  ChatRequirements,
  ChatRequirementsResponse,
  Environment,
  RequestOptions,
} from './types.js'
import type { LogHandler } from '../../core/config.js'
import {
  BASE_URL,
  DEFAULT_CLIENT_VERSION,
  DEFAULT_CLIENT_BUILD_NUMBER,
  DEFAULT_POW_SCRIPT,
  DEFAULT_USER_AGENT,
  DEFAULT_SEC_CH_UA,
  DEFAULT_SEC_CH_UA_MOBILE,
  DEFAULT_SEC_CH_UA_PLATFORM,
  DEFAULT_TIMEOUT_MS,
} from './constants.js'
import { newUuid } from '../../utils/uuid.js'
import { buildLegacyRequirementsToken, buildProofToken, parsePoWResources } from './utils/pow.js'
import { HttpClient, type HttpClientOptions } from '../../utils/http-client.js'
import { AuthenticationError, NetworkError, AISDKError } from '../../core/errors.js'

/** 日志优先级映射 */
const LOG_LEVELS: Record<string, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
  silent: 4,
}

/** ChatGPT API 共享上下文 */
export class ApiContext {
  // ---- 配置状态 ----
  readonly baseUrl: string
  private _clientVersion: string
  private _clientBuildNumber: string
  readonly accessToken: string
  readonly userAgent: string
  readonly deviceId: string
  readonly sessionId: string
  readonly secChUa: string
  readonly secChUaMobile: string
  readonly secChUaPlatform: string
  readonly imagePollTimeout: number
  readonly imagePollInitialWait: number
  readonly imagePollInterval: number
  readonly defaultTimeout: number
  readonly environment: Environment

  // ---- 可变状态 ----
  powScriptSources: string[] = []
  powDataBuild = ''
  /** 是否已完成 bootstrap */
  bootstrapped = false

  // ---- 内部组件 ----
  readonly client: HttpClient
  readonly defaultHeaders: Record<string, string>
  private readonly _logHandler?: LogHandler
  private readonly _logLevel: string

  // ---- Getters / Setters ----
  get clientVersion() { return this._clientVersion }
  set clientVersion(v: string) { this._clientVersion = v }
  get clientBuildNumber() { return this._clientBuildNumber }
  set clientBuildNumber(v: string) { this._clientBuildNumber = v }

  constructor(config: ChatGPTProviderConfig = {}) {
    this.baseUrl = BASE_URL
    this._clientVersion = DEFAULT_CLIENT_VERSION
    this._clientBuildNumber = DEFAULT_CLIENT_BUILD_NUMBER
    this.accessToken = config.accessToken ?? ''
    this.userAgent = config.fingerprint?.userAgent ?? config.userAgent ?? DEFAULT_USER_AGENT
    this.deviceId = config.fingerprint?.oaiDeviceId ?? config.deviceId ?? newUuid()
    this.sessionId = config.fingerprint?.oaiSessionId ?? config.sessionId ?? newUuid()
    this.secChUa = config.fingerprint?.secChUa ?? DEFAULT_SEC_CH_UA
    this.secChUaMobile = config.fingerprint?.secChUaMobile ?? DEFAULT_SEC_CH_UA_MOBILE
    this.secChUaPlatform = config.fingerprint?.secChUaPlatform ?? DEFAULT_SEC_CH_UA_PLATFORM
    this.imagePollTimeout = config.imagePollTimeout ?? 90
    this.imagePollInitialWait = config.imagePollInitialWait ?? 5
    this.imagePollInterval = config.imagePollInterval ?? 5
    this.defaultTimeout = config.timeout ?? DEFAULT_TIMEOUT_MS
    this.environment = config.environment ?? 'production'
    this._logHandler = config.logHandler
    // 开发环境默认 debug，生产环境默认 warn
    this._logLevel = config.logLevel ?? (this.environment === 'development' ? 'debug' : 'warn')

    this.defaultHeaders = {
      'User-Agent': this.userAgent,
      'Origin': this.baseUrl,
      'Referer': this.baseUrl + '/',
      'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8,en-US;q=0.7',
      'Cache-Control': 'no-cache',
      'Pragma': 'no-cache',
      'Priority': 'u=1, i',
      'Sec-Ch-Ua': this.secChUa,
      'Sec-Ch-Ua-Arch': '"x86"',
      'Sec-Ch-Ua-Bitness': '"64"',
      'Sec-Ch-Ua-Full-Version': '"143.0.3650.96"',
      'Sec-Ch-Ua-Full-Version-List': '"Microsoft Edge";v="143.0.3650.96", "Chromium";v="143.0.7499.147", "Not A(Brand";v="24.0.0.0"',
      'Sec-Ch-Ua-Mobile': this.secChUaMobile,
      'Sec-Ch-Ua-Model': '""',
      'Sec-Ch-Ua-Platform': this.secChUaPlatform,
      'Sec-Ch-Ua-Platform-Version': '"19.0.0"',
      'Sec-Fetch-Dest': 'empty',
      'Sec-Fetch-Mode': 'cors',
      'Sec-Fetch-Site': 'same-origin',
      'OAI-Device-Id': this.deviceId,
      'OAI-Session-Id': this.sessionId,
      'OAI-Language': 'zh-CN',
      'OAI-Client-Version': this._clientVersion,
      'OAI-Client-Build-Number': this._clientBuildNumber,
    }
    if (this.accessToken) {
      this.defaultHeaders['Authorization'] = `Bearer ${this.accessToken}`
    }

    const clientOptions: HttpClientOptions = {
      defaultHeaders: this.defaultHeaders,
      proxy: config.proxy,
      timeout: this.defaultTimeout,
      retry: { retries: 3, retryDelay: 'exponential' },
      onLog: config.logHandler
        ? (level, message, meta) => this.log(level, message, meta)
        : undefined,
    }
    this.client = new HttpClient(clientOptions)
  }

  // ---- 日志 ----

  /** 是否为开发环境 */
  get isDev(): boolean {
    return this.environment === 'development'
  }

  /** 内部日志（受环境配置控制） */
  log(level: string, message: string, meta?: Record<string, unknown>): void {
    if (!this._logHandler) return
    const currentPriority = LOG_LEVELS[this._logLevel] ?? 2
    const msgPriority = LOG_LEVELS[level] ?? 0
    if (msgPriority < currentPriority) return
    // 生产环境下过滤掉大体积日志数据
    if (!this.isDev && meta) {
      const filtered: Record<string, unknown> = {}
      for (const [key, value] of Object.entries(meta)) {
        // 生产环境不记录完整 conversation 对象
        if (key === 'conversation' && typeof value === 'object' && value !== null) {
          filtered[key] = `{conversation, keys=${Object.keys(value).join(',')}}`
        } else {
          filtered[key] = value
        }
      }
      this._logHandler(level, message, filtered)
      return
    }
    this._logHandler(level, message, meta ?? {})
  }

  // ---- 请求头构建 ----

  /** 构造请求头 */
  buildHeaders(path: string, extra?: Record<string, string>): Record<string, string> {
    const headers = { ...this.defaultHeaders }
    headers['X-OpenAI-Target-Path'] = path
    headers['X-OpenAI-Target-Route'] = path
    if (extra) Object.assign(headers, extra)
    return headers
  }

  /** 脱敏请求头 */
  sanitizeHeaders(headers: Record<string, string>): Record<string, string> {
    const result: Record<string, string> = {}
    for (const [key, value] of Object.entries(headers)) {
      if (key.toLowerCase() === 'authorization') {
        result[key] = value.length > 20 ? value.slice(0, 20) + '...' : value
      } else if (key.toLowerCase() === 'cookie') {
        const cookieNames = value.split(';').map(c => c.split('=')[0]?.trim()).filter(Boolean)
        result[key] = `[${cookieNames.join(', ')}]`
      } else {
        result[key] = value
      }
    }
    return result
  }

  /** 提取响应头关键信息 */
  sanitizeResponseHeaders(response: Response): Record<string, string> {
    const result: Record<string, string> = {}
    const importantHeaders = ['content-type', 'content-length', 'set-cookie', 'x-request-id', 'cf-ray', 'server']
    for (const key of importantHeaders) {
      const value = response.headers.get(key)
      if (value) {
        if (key === 'set-cookie') {
          result[key] = `[${value.split(';').length} cookies]`
        } else {
          result[key] = value
        }
      }
    }
    return result
  }

  // ---- HTTP 请求 ----

  /**
   * 发送 HTTP 请求（通过 HttpClient，自动管理 Cookie）
   *
   * 超时三层解析：
   * 1. SDK 全局默认值 (DEFAULT_TIMEOUT_MS)
   * 2. Provider 实例配置 (this.defaultTimeout)
   * 3. 单次请求入参 (options.timeout)
   * 优先级：3 > 2 > 1
   */
  async request(method: string, path: string, options?: RequestOptions): Promise<Response> {
    const url = `${this.baseUrl}${path}`
    const headers = this.buildHeaders(path, options?.headers)
    const timeout = options?.timeout ?? this.defaultTimeout
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), timeout)

    this.log('debug', `HTTP ${method} ${path}`, {
      url,
      method,
      headers: this.sanitizeHeaders(headers),
      hasBody: !!options?.body,
      timeout,
    })

    try {
      const response = await this.client.request(url, {
        method,
        headers,
        body: options?.body ? JSON.stringify(options.body) : undefined,
        signal: controller.signal,
      })

      if (!response.ok) {
        this.log('warn', `HTTP ${method} ${path} → ${response.status}`, {
          status: response.status,
          statusText: response.statusText,
          headers: this.sanitizeResponseHeaders(response),
        })
      }

      return response
    } catch (error) {
      this.log('error', `HTTP ${method} ${path} 请求失败`, {
        error: error instanceof Error ? error.message : String(error),
        errorType: error instanceof Error ? error.name : 'Unknown',
        headers: this.sanitizeHeaders(headers),
      })
      if (error instanceof Error && error.name === 'AbortError') {
        throw new NetworkError({ message: `请求超时: ${path}`, retryable: true, provider: 'chatgpt' })
      }
      throw new NetworkError({
        message: `网络错误: ${error instanceof Error ? error.message : String(error)}`,
        retryable: true,
        provider: 'chatgpt',
        cause: error instanceof Error ? error : undefined,
      })
    } finally {
      clearTimeout(timeoutId)
    }
  }

  // ---- 对话辅助 ----

  /** 构造对话 SSE 请求头 */
  conversationHeaders(path: string, requirements: ChatRequirements): Record<string, string> {
    const headers: Record<string, string> = {
      'Accept': 'text/event-stream',
      'Content-Type': 'application/json',
      'OpenAI-Sentinel-Chat-Requirements-Token': requirements.token,
    }
    if (requirements.proofToken) headers['OpenAI-Sentinel-Proof-Token'] = requirements.proofToken
    if (requirements.turnstileToken) headers['OpenAI-Sentinel-Turnstile-Token'] = requirements.turnstileToken
    if (requirements.soToken) headers['OpenAI-Sentinel-SO-Token'] = requirements.soToken
    return this.buildHeaders(path, headers)
  }

  /**
   * 获取对话目标路径与时区信息
   *
   * 修复：timezone 和 timezoneOffsetMin 保持一致
   * - 登录用户：Asia/Shanghai (-480)
   * - 匿名用户：America/Los_Angeles (动态计算太平洋时区偏移)
   */
  chatTarget(): { path: string; timezone: string; timezoneOffsetMin: number } {
    if (this.accessToken) {
      return { path: '/backend-api/conversation', timezone: 'Asia/Shanghai', timezoneOffsetMin: -480 }
    }
    // 动态计算太平洋时区偏移（PST=-480, PDT=-420）
    const now = new Date()
    const pacificNow = new Date(now.toLocaleString('en-US', { timeZone: 'America/Los_Angeles' }))
    const utcNow = new Date(now.toLocaleString('en-US', { timeZone: 'UTC' }))
    const offsetMin = Math.round((pacificNow.getTime() - utcNow.getTime()) / 60000)
    return { path: '/backend-anon/conversation', timezone: 'America/Los_Angeles', timezoneOffsetMin: offsetMin }
  }

  // ---- Bootstrap ----

  /** 预热首页，提取 PoW 脚本引用 */
  async bootstrap(): Promise<void> {
    if (this.bootstrapped) {
      this.log('debug', 'bootstrap 已完成，跳过')
      return
    }
    this.log('debug', 'bootstrap开始')
    const headers: Record<string, string> = {
      'User-Agent': this.userAgent,
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
      'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
      'Sec-Ch-Ua': this.secChUa,
      'Sec-Ch-Ua-Mobile': this.secChUaMobile,
      'Sec-Ch-Ua-Platform': this.secChUaPlatform,
      'Sec-Fetch-Dest': 'document',
      'Sec-Fetch-Mode': 'navigate',
      'Sec-Fetch-Site': 'none',
      'Sec-Fetch-User': '?1',
      'Upgrade-Insecure-Requests': '1',
    }
    const response = await this.client.request(this.baseUrl + '/', { headers, signal: AbortSignal.timeout(this.defaultTimeout) })
    if (!response.ok) {
      this.log('error', `bootstrap 失败: HTTP ${response.status}`, {
        status: response.status,
        statusText: response.statusText,
        headers: this.sanitizeResponseHeaders(response),
      })
      throw new NetworkError({ message: `bootstrap 失败: HTTP ${response.status}`, retryable: false, provider: 'chatgpt' })
    }
    const html = await response.text()
    const resources = parsePoWResources(html)
    this.powScriptSources = resources.scriptSources.length > 0 ? resources.scriptSources : [DEFAULT_POW_SCRIPT]
    this.powDataBuild = resources.dataBuild
    this.bootstrapped = true
    this.log('info', 'bootstrap完成')
  }

  // ---- Chat Requirements ----

  /** 获取 sentinel chat-requirements token */
  async getChatRequirements(): Promise<ChatRequirements> {
    this.log('debug', '获取chat requirements')
    const path = this.accessToken
      ? '/backend-api/sentinel/chat-requirements'
      : '/backend-anon/sentinel/chat-requirements'
    const p = buildLegacyRequirementsToken(this.userAgent, this.powScriptSources, this.powDataBuild)
    const response = await this.request('POST', path, {
      headers: { 'Content-Type': 'application/json' },
      body: { p },
      timeout: 30000,
    })
    if (!response.ok) {
      if (response.status === 401) throw new AuthenticationError({ message: 'token 已失效', authType: 'token_expired', provider: 'chatgpt' })
      throw new NetworkError({ message: `chat-requirements 失败: HTTP ${response.status}`, retryable: true, provider: 'chatgpt' })
    }
    const data = await response.json() as ChatRequirementsResponse

    if (data.arkose?.required) {
      throw new AISDKError({ message: 'chat requirements requires arkose token, which is not implemented', code: 'ARKOSE_REQUIRED', provider: 'chatgpt' })
    }

    let proofToken = ''
    const proofInfo = data.proofofwork
    if (proofInfo?.required) {
      proofToken = buildProofToken(proofInfo.seed ?? '', proofInfo.difficulty ?? '', this.userAgent, this.powScriptSources, this.powDataBuild)
    }

    const turnstileToken = ''

    return {
      token: data.token ?? '',
      proofToken,
      turnstileToken,
      soToken: data.so_token ?? '',
      rawFinalize: data as unknown as Record<string, unknown>,
    }
  }
}

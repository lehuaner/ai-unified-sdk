/**
 * ByteDance HTTP 客户端
 *
 * 即梦 (Jimeng) / Dreamina Provider 的 HTTP 客户端封装。
 * 封装了 Cookie 管理、签名计算、WAF 头生成、统一错误处理、
 * 平台域名切换及生成结果轮询等能力。
 */

import { HttpClient } from '../../utils/http-client.js'
import { createLogger, type Logger } from '../../core/logger.js'
import { AISDKError, AuthenticationError, ContentPolicyError, PollTimeoutError } from '../../core/errors.js'
import { pollUntil } from '../../utils/poll.js'
import { safeRequest } from '../../utils/http-error.js'
import type { ByteDanceConfig, ByteDanceSessionCookies, RequestOptions, AccountInfo, CreditBalance, HistoryItem } from './types.js'
import { JIMENG_API_BASE, DREAMINA_MWEB_API_BASE, COMMERCE_BASE_DREAMINA, COMMERCE_BASE_JIMENG, JIMENG_AID, DREAMINA_AID, DEFAULT_USER_AGENT } from './constants.js'
import { computeSign } from './utils/sign.js'
import { computeXBogus, computeXGnarly } from './utils/waf.js'

/** 默认轮询超时（毫秒） */
const DEFAULT_POLL_TIMEOUT = 300_000

/** 轮询间隔（毫秒） */
const POLL_INTERVAL = 3_000

/** 生成完成状态码 */
const STATUS_DONE = 50

/** 生成失败状态码 */
const STATUS_FAILED = 40

/**
 * ByteDance HTTP 客户端
 *
 * 提供即梦 / Dreamina 平台的统一 HTTP 调用能力：
 * - Cookie（sessionid）管理
 * - MD5 Sign 签名头计算
 * - WAF（X-Bogus + X-Gnarly）反爬头生成
 * - 基于 `ret` 字段的统一错误处理
 * - 根据 platform 自动切换 API 域名
 * - 生成结果轮询
 */
export class ByteDanceClient {
  /** 日志实例 */
  readonly logger: Logger

  /** 底层 HTTP 客户端 */
  private readonly httpClient: HttpClient

  /** 平台类型：jimeng（国内）或 dreamina（海外） */
  private readonly platform: 'jimeng' | 'dreamina'

  constructor(config: ByteDanceConfig) {
    this.platform = config.platform

    this.logger = createLogger({
      logHandler: config.logHandler,
      logLevel: config.logLevel,
      environment: config.environment,
    })

    this.httpClient = new HttpClient({
      proxy: config.proxy,
      timeout: config.timeout ?? 300_000,
      defaultHeaders: {
        'User-Agent': DEFAULT_USER_AGENT,
      },
    })

    // 解析并设置 sessionid cookie
    const sessionId = this.extractSessionId(config.sessionCookies)
    if (sessionId) {
      this.httpClient.setCookie('sessionid', sessionId)
    }

    this.logger.log('debug', 'ByteDanceClient 初始化完成', {
      platform: this.platform,
      apiBase: this.getApiBase(),
    })
  }

  // ── 公开 API ──────────────────────────────────────────────

  /**
   * 获取当前账户信息
   *
   * @returns 账户信息（昵称、头像、邮箱等）
   */
  async getAccountInfo(): Promise<AccountInfo> {
    const resp = await this.post<Record<string, unknown>>(
      '/mweb/v1/cc_data_sync/get_account_info',
      {},
    )
    return (resp.data ?? resp) as unknown as AccountInfo
  }

  /**
   * 获取积分余额
   *
   * @returns 积分余额详情（VIP / 赠送 / 购买积分）
   */
  async getCreditBalance(): Promise<CreditBalance> {
    const base = this.getCommerceBase()
    const resp = await this.post<Record<string, unknown>>(
      '/commerce/v1/benefits/user_credit',
      {},
      { baseUrl: base },
    )
    // 响应结构: { ret: '0', data: { credit: { vip_credit, gift_credit, purchase_credit } } }
    const creditData = (resp.data as Record<string, unknown>)?.credit as Record<string, number> ?? {}
    return {
      vipCredit: creditData.vip_credit ?? 0,
      giftCredit: creditData.gift_credit ?? 0,
      purchaseCredit: creditData.purchase_credit ?? 0,
      totalCredits: (creditData.vip_credit ?? 0) + (creditData.gift_credit ?? 0) + (creditData.purchase_credit ?? 0),
    }
  }

  /**
   * 单次查询生成历史状态（不包含轮询等待）
   *
   * @param historyId - 生成任务的历史记录 ID
   * @returns 历史记录详情（含状态码与结果列表）
   */
  async getHistoryStatus(historyId: string): Promise<HistoryItem> {
    const resp = await this.post<Record<string, unknown>>(
      '/mweb/v1/get_history_by_ids',
      {
        history_ids: [historyId],
        image_info: {
          width: 2048,
          height: 2048,
          format: 'webp',
          quality: 80,
        },
      },
    )

    // 响应格式: { ret: '0', data: { history_list: [{ status, item_list, ... }] } }
    // 或直接: { ret: '0', [historyId]: { status, item_list, ... } }
    const historyData = resp.data as Record<string, unknown> | undefined
    let historyItem: HistoryItem | undefined

    if (historyData?.history_list) {
      historyItem = (historyData.history_list as HistoryItem[])[0]
    } else if (resp[historyId]) {
      const raw = resp[historyId] as Record<string, unknown>
      historyItem = {
        id: historyId,
        status: (raw.status as number) ?? 0,
        failCode: raw.fail_code as string | null | undefined,
        itemList: (raw.item_list as HistoryItem['itemList']) ?? [],
      }
    }

    if (!historyItem) {
      throw new AISDKError({
        message: `未找到历史记录: ${historyId}`,
        code: 'HISTORY_NOT_FOUND',
        provider: 'bytedance',
      })
    }

    return historyItem
  }

  /**
   * 轮询生成结果直到完成或超时
   *
   * 以 3 秒间隔持续查询生成任务状态，直到任务成功完成、失败或超过最大等待时间。
   *
   * @param historyId - 生成任务的历史记录 ID
   * @param maxWaitMs - 最大等待时间（毫秒），默认 300000（5 分钟）
   * @returns 生成完成的历史记录
   * @throws {PollTimeoutError} 超过最大等待时间
   * @throws {AISDKError} 生成任务失败
   */
  async pollGenerationResult(historyId: string, maxWaitMs: number = DEFAULT_POLL_TIMEOUT): Promise<HistoryItem> {
    try {
      const { result } = await pollUntil(
        () => this.getHistoryStatus(historyId),
        {
          interval: POLL_INTERVAL,
          timeout: maxWaitMs,
          isSuccess: (s) => s.status === STATUS_DONE,
          isFailed: (s) => {
            if (s.status === STATUS_FAILED) {
              return new AISDKError({
                message: `生成失败: ${s.failCode ?? '未知原因'}`,
                code: 'GENERATION_FAILED',
                provider: 'bytedance',
              })
            }
            return false
          },
          onPoll: (s, elapsed) => {
            this.logger.log('debug', '轮询生成状态', { historyId, status: s.status, elapsed })
          },
        },
      )
      return result
    } catch (error) {
      // pollUntil 超时时抛出普通 Error，转换为 PollTimeoutError
      if (error instanceof AISDKError) throw error
      const waitedSecs = Math.round(maxWaitMs / 1000)
      throw new PollTimeoutError({
        message: `生成结果轮询超时: 已等待 ${waitedSecs} 秒`,
        conversationId: historyId,
        waitedSecs,
        provider: 'bytedance',
      })
    }
  }

  /**
   * 获取当前平台的 App ID
   *
   * @returns 即梦返回 '513695'，Dreamina 返回 '513641'
   */
  getAppId(): string {
    return this.platform === 'jimeng' ? JIMENG_AID : DREAMINA_AID
  }

  /** 获取平台标识 */
  getPlatform(): string {
    return this.platform
  }

  /** 获取 logger（供 UploadModule 等模块复用） */
  getLogger(): Logger {
    return this.logger
  }

  /**
   * 获取当前平台的区域标识
   *
   * @returns 即梦返回 'cn'，Dreamina 返回 'HK'
   */
  getRegion(): string {
    return this.platform === 'jimeng' ? 'cn' : 'HK'
  }

  /**
   * 获取当前平台的 MWeb API 基础地址
   *
   * @returns 即梦或 Dreamina 的 API 基础 URL
   */
  getApiBase(): string {
    return this.platform === 'jimeng' ? JIMENG_API_BASE : DREAMINA_MWEB_API_BASE
  }

  /**
   * 获取当前平台的商业化 API 基础地址
   *
   * @returns 即梦或 Dreamina 的商业化 API 基础 URL
   */
  getCommerceBase(): string {
    return this.platform === 'jimeng' ? COMMERCE_BASE_JIMENG : COMMERCE_BASE_DREAMINA
  }

  // ── 内部方法 ──────────────────────────────────────────────

  /**
   * 发送 POST 请求并处理统一错误
   *
   * 通过底层 HttpClient 发送请求，解析 JSON 响应，并根据 `ret` 字段
   * 统一抛出对应的 SDK 错误类型。
   *
   * @typeParam T - 响应 data 字段的类型
   * @param path - API 路径（如 `/mweb/v1/aigc_draft/generate`）
   * @param body - 请求体对象
   * @param options - 额外选项（可覆盖 baseUrl）
   * @returns 解析后的完整 API 响应（包含 ret、data 等字段）
   */
  async post<T>(path: string, body: Record<string, unknown>, options?: RequestOptions): Promise<{ ret: string; errmsg?: string; data?: T } & Record<string, unknown>> {
    const baseUrl = options?.baseUrl ?? this.getApiBase()
    const url = `${baseUrl}${path}`
    const headers = this.buildSignedHeaders(path, body)

    this.logger.log('debug', `POST ${path}`, {
      url: url.slice(0, 120),
      hasWafHeaders: this.requiresWaf(path),
    })

    return safeRequest(async () => {
      const resp = await this.httpClient.bareRequest(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
      })

      const data = await resp.json() as { ret: string; errmsg?: string; data?: T } & Record<string, unknown>

      if (data.ret !== '0') {
        this.logger.log('error', `POST ${path} API 错误`, {
          ret: data.ret,
          errmsg: data.errmsg,
        })

        if (data.ret === '2' || data.errmsg?.includes('session')) {
          throw new AuthenticationError({
            message: data.errmsg || '认证失败',
            authType: 'token_expired',
            provider: 'bytedance',
          })
        }

        if (data.ret === '4003') {
          throw new ContentPolicyError({
            message: data.errmsg || '内容违规',
            provider: 'bytedance',
          })
        }

        throw new AISDKError({
          message: data.errmsg || 'Unknown error',
          code: 'BYTEDANCE_API_ERROR',
          provider: 'bytedance',
        })
      }

      this.logger.log('debug', `POST ${path} 成功`)
      return data
    }, 'bytedance', `POST ${path}`)
  }

  /**
   * 构建带签名的请求头
   *
   * 根据 API 路径自动生成 Sign、Device-Time 等必要头部，
   * 对需要 WAF 防护的路径还会附加 X-Bogus 和 X-Gnarly 头。
   *
   * @param path - API 路径
   * @param body - 请求体（用于 WAF 头计算）
   * @returns 包含所有必要头部的键值对
   */
  buildSignedHeaders(path: string, body?: Record<string, unknown>): Record<string, string> {
    const deviceTime = Math.floor(Date.now() / 1000).toString()
    const sign = computeSign(path, deviceTime)
    const isJimeng = this.platform === 'jimeng'

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'User-Agent': DEFAULT_USER_AGENT,
      'sign': sign,
      'device-time': deviceTime,
      'sign-ver': '1',
      'pf': '7',
      'appvr': '8.4.0',
      'appid': this.getAppId(),
      'loc': isJimeng ? 'cn' : 'HK',
      'lan': isJimeng ? 'zh-Hans' : 'EN',
      'app-sdk-version': '48.0.0',
    }

    // 需要 WAF 防护的接口添加 X-Bogus 和 X-Gnarly
    // WAF 参数使用 query string（aid + device_platform + region），与浏览器前端逻辑一致
    if (this.requiresWaf(path)) {
      const bodyStr = body ? JSON.stringify(body) : ''
      const qs = `aid=${this.getAppId()}&device_platform=web&region=${this.getRegion()}`
      headers['X-Bogus'] = computeXBogus(qs, DEFAULT_USER_AGENT, bodyStr)
      headers['X-Gnarly'] = computeXGnarly(qs, bodyStr, DEFAULT_USER_AGENT)
    }

    return headers
  }

  /**
   * 判断指定路径是否需要 WAF 头（X-Bogus + X-Gnarly）
   *
   * 生成接口和按 ID 查询历史接口需要 WAF 头。
   *
   * @param path - API 路径
   * @returns 如果需要 WAF 头返回 true
   */
  requiresWaf(path: string): boolean {
    return path.includes('/aigc_draft/generate') || path.includes('/get_history_by_ids')
  }

  /**
   * 从 sessionCookies 配置中提取 sessionid
   *
   * 支持字符串形式（直接为 sessionid）和对象形式（包含 sessionid 字段）。
   *
   * @param sessionCookies - session cookie 配置
   * @returns sessionid 值，无法提取时返回 undefined
   */
  private extractSessionId(sessionCookies: string | ByteDanceSessionCookies): string | undefined {
    if (typeof sessionCookies === 'string') {
      return sessionCookies || undefined
    }
    return sessionCookies.sessionid || undefined
  }
}

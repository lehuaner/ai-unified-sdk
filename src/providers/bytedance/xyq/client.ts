/**
 * 小云雀 (XiaoYunque) HTTP 客户端
 *
 * 国内版（xyq.jianying.com），使用 sessionid Cookie 认证。
 * 需要字节云 WAF 签名（Sign + X-Bogus + X-Gnarly）。
 */

import { HttpClient } from '../../../utils/http-client.js'
import { createLogger, type Logger } from '../../../core/logger.js'
import { AISDKError, AuthenticationError } from '../../../core/errors.js'
import { safeRequest } from '../../../utils/http-error.js'
import { DEFAULT_USER_AGENT } from '../../../core/constants.js'
import { XIAOYUNQUE_BASE_URL, XIAOYUNQUE_AID, API_PATHS } from './constants.js'
import type { XiaoYunqueConfig } from './types.js'
import { computeSign, computeXBogus, computeXGnarly } from '../utils/bytedance-waf.js'

export class XiaoYunqueClient {
  readonly logger: Logger
  private httpClient: HttpClient
  private baseUrl: string

  constructor(config: XiaoYunqueConfig) {
    this.baseUrl = config.baseUrl || XIAOYUNQUE_BASE_URL
    this.logger = createLogger({
      logHandler: config.logHandler,
      logLevel: config.logLevel,
      environment: config.environment,
    })
    this.httpClient = new HttpClient({
      proxy: config.proxy,
      timeout: config.timeout ?? 300_000,
      defaultHeaders: { 'User-Agent': DEFAULT_USER_AGENT },
    })
    if (config.sessionCookies) {
      this.httpClient.setCookie('sessionid', config.sessionCookies)
    }
  }

  async post<T>(path: string, body: Record<string, unknown> = {}): Promise<T> {
    const deviceTime = Math.floor(Date.now() / 1000).toString()
    const sign = computeSign(path, deviceTime)

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'User-Agent': DEFAULT_USER_AGENT,
      'sign': sign,
      'device-time': deviceTime,
      'sign-ver': '1',
      'pf': '7',
      'appvr': '8.4.0',
      'appid': XIAOYUNQUE_AID,
      'loc': 'cn',
      'lan': 'zh-Hans',
    }

    // 生成类 API 需要 X-Bogus + X-Gnarly
    if (path.includes('/aigc_draft/generate') || path.includes('/agent/submit_run')) {
      const qs = `aid=${XIAOYUNQUE_AID}&device_platform=web&region=cn`
      const bodyStr = JSON.stringify(body)
      headers['X-Bogus'] = computeXBogus(qs, DEFAULT_USER_AGENT, bodyStr)
      headers['X-Gnarly'] = computeXGnarly(qs, bodyStr, DEFAULT_USER_AGENT)
    }

    return safeRequest(async () => {
      const resp = await this.httpClient.bareRequest(
        `${this.baseUrl}${path}`,
        { method: 'POST', headers, body: JSON.stringify(body) },
      )

      const data = await resp.json() as { ret: string; errmsg?: string; data?: T }
      if (data.ret !== '0') {
        if (data.ret === '2') {
          throw new AuthenticationError({
            message: data.errmsg || '认证失败',
            authType: 'token_expired',
            provider: 'xyq',
          })
        }
        throw new AISDKError({
          message: data.errmsg || 'XYQ API 错误',
          code: `XYQ_ERROR_${data.ret}`,
          provider: 'xyq',
        })
      }
      return data.data as T
    }, 'xyq', `POST ${path}`)
  }

  /** 获取 API 路径常量（供能力层使用） */
  getApiPaths() {
    return API_PATHS
  }
}

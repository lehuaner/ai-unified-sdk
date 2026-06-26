/**
 * Pippit HTTP 客户端
 *
 * 海外版（www.pippit.ai），使用 AK Bearer Token 认证，必须通过代理访问。
 * WAF 类型为 Akamai + Cloudflare，不需要 X-Bogus/X-Gnarly 签名。
 */

import { HttpClient } from '../../../utils/http-client.js'
import { createLogger, type Logger } from '../../../core/logger.js'
import { AISDKError, AuthenticationError } from '../../../core/errors.js'
import { safeRequest } from '../../../utils/http-error.js'
import { buildBrowserHeaders } from '../../../core/constants.js'
import { PIPPIT_BASE_URL, PIPPIT_DEFAULT_HEADERS, API_PATHS } from './constants.js'
import type { PippitProviderConfig } from './types.js'

export class PippitClient {
  readonly logger: Logger
  private httpClient: HttpClient
  private baseUrl: string

  constructor(config: PippitProviderConfig) {
    if (!config.proxy) {
      throw new Error('Pippit 客户端需要 proxy 配置（pippit.ai 海外服务，需代理）')
    }
    this.baseUrl = config.baseUrl || PIPPIT_BASE_URL
    this.logger = createLogger({
      logHandler: config.logHandler,
      logLevel: config.logLevel,
      environment: config.environment,
    })
    this.httpClient = new HttpClient({
      proxy: config.proxy,
      timeout: config.timeout ?? 300_000,
      defaultHeaders: buildBrowserHeaders({
        ...PIPPIT_DEFAULT_HEADERS,
        'Authorization': `Bearer ${config.accessKey}`,
      }),
    })
  }

  async post<T>(path: string, body: Record<string, unknown> = {}): Promise<T> {
    return safeRequest(async () => {
      const resp = await this.httpClient.bareRequest(
        `${this.baseUrl}${path}`,
        { method: 'POST', body: JSON.stringify(body) },
      )

      const text = await resp.text()
      let data: Record<string, unknown>
      try {
        data = JSON.parse(text)
      } catch {
        throw new AISDKError({
          message: `Pippit API 返回非 JSON: ${text.slice(0, 200)}`,
          code: 'INVALID_RESPONSE',
          provider: 'pippit',
        })
      }

      const ret = String(data.ret ?? '0')
      if (ret !== '0') {
        const errMsg = (data.errmsg as string) || '未知错误'
        if (ret === '2' || errMsg.toLowerCase().includes('auth')) {
          throw new AuthenticationError({
            message: errMsg,
            authType: 'token_expired',
            provider: 'pippit',
          })
        }
        throw new AISDKError({
          message: `Pippit API 错误: ${errMsg}`,
          code: `PIPPIT_ERROR_${ret}`,
          provider: 'pippit',
        })
      }
      return (data.data ?? data) as T
    }, 'pippit', `POST ${path}`)
  }

  /** 获取 API 路径常量（供能力层使用） */
  getApiPaths() {
    return API_PATHS
  }
}

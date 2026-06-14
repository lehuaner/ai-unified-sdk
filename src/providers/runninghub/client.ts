/** RunningHub HTTP 客户端 - 封装请求/响应 + 日志 */

import { createLogger, type Logger } from '../../core/logger.js'
import { NetworkError, AISDKError } from '../../core/errors.js'
import { RUNNINGHUB_BASE_URL, API_PATHS } from './constants.js'
import type { RHResponse } from './types.js'

export interface RHClientOptions {
  apiKey: string
  baseUrl?: string
  proxy?: string
  environment?: 'production' | 'development'
  logLevel?: 'debug' | 'info' | 'warn' | 'error' | 'silent'
}

export class RHClient {
  readonly logger: Logger
  private readonly apiKey: string
  private readonly baseUrl: string

  constructor(options: RHClientOptions) {
    this.apiKey = options.apiKey
    this.baseUrl = options.baseUrl ?? RUNNINGHUB_BASE_URL
    this.logger = createLogger({
      logHandler: undefined,
      logLevel: options.logLevel,
      environment: options.environment,
      provider: 'runninghub',
    })
  }

  /** 设置日志处理器 */
  setLogHandler(handler: (level: string, message: string, meta: Record<string, unknown>) => void): void {
    this.logger.log = (level: string, message: string, meta?: Record<string, unknown>) => {
      handler(level, message, meta ?? {})
    }
  }

  /** 构建认证 Headers */
  private authHeaders(): Record<string, string> {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.apiKey}`,
    }
  }

  /** POST 请求 (API Key 认证) */
  async post<T = unknown>(path: string, body: Record<string, unknown>): Promise<T> {
    this.logger.log('debug', `POST ${path}`, { body })

    try {
      const resp = await fetch(`${this.baseUrl}${path}`, {
        method: 'POST',
        headers: this.authHeaders(),
        body: JSON.stringify(body),
      })

      if (!resp.ok) {
        const text = await resp.text().catch(() => '')
        this.logger.log('error', `POST ${path} failed`, {
          status: resp.status,
          body: text.slice(0, 200),
        })
        throw new NetworkError({
          message: `RunningHub API 请求失败 (HTTP ${resp.status}): ${text.slice(0, 200)}`,
          retryable: resp.status >= 500,
          provider: 'runninghub',
        })
      }

      const data = await resp.json() as RHResponse<T>

      if (data.code !== 0) {
        this.logger.log('error', `POST ${path} API error`, {
          code: data.code,
          message: data.message,
          fullResponse: JSON.stringify(data).substring(0, 500),
        })
        throw new AISDKError({
          message: `RunningHub API 错误: ${data.message} (code=${data.code})`,
          code: `RUNNINGHUB_API_ERROR_${data.code}`,
          provider: 'runninghub',
        })
      }

      this.logger.log('debug', `POST ${path} success`, {
        code: data.code,
        dataKeys: data.data && typeof data.data === 'object' ? Object.keys(data.data as object) : undefined,
      })

      return data.data
    } catch (error) {
      if (error instanceof AISDKError) throw error
      this.logger.log('error', `POST ${path} network error`, { error: (error as Error).message })
      throw new NetworkError({
        message: `RunningHub 网络请求失败: ${(error as Error).message}`,
        retryable: true,
        provider: 'runninghub',
        cause: error as Error,
      })
    }
  }

  /** POST 请求 (原始响应，用于返回 RHResponse) */
  async postRaw<T = unknown>(path: string, body: Record<string, unknown>): Promise<RHResponse<T>> {
    this.logger.log('debug', `POST RAW ${path}`, { body })

    try {
      const resp = await fetch(`${this.baseUrl}${path}`, {
        method: 'POST',
        headers: this.authHeaders(),
        body: JSON.stringify(body),
      })

      if (!resp.ok) {
        const text = await resp.text().catch(() => '')
        this.logger.log('error', `POST RAW ${path} failed`, { status: resp.status })
        throw new NetworkError({
          message: `RunningHub API 请求失败 (HTTP ${resp.status}): ${text.slice(0, 200)}`,
          retryable: resp.status >= 500,
          provider: 'runninghub',
        })
      }

      const data = await resp.json() as RHResponse<T>
      this.logger.log('debug', `POST RAW ${path} response`, { code: data.code })
      return data
    } catch (error) {
      if (error instanceof AISDKError) throw error
      throw new NetworkError({
        message: `RunningHub 网络请求失败: ${(error as Error).message}`,
        retryable: true,
        provider: 'runninghub',
        cause: error as Error,
      })
    }
  }

  /** GET 请求 */
  async get<T = unknown>(path: string, params?: Record<string, string>): Promise<T> {
    const url = new URL(`${this.baseUrl}${path}`)
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        url.searchParams.set(k, v)
      }
    }

    this.logger.log('debug', `GET ${path}`, { params })

    try {
      const resp = await fetch(url.toString(), {
        method: 'GET',
        headers: this.authHeaders(),
      })

      if (!resp.ok) {
        const text = await resp.text().catch(() => '')
        this.logger.log('error', `GET ${path} failed`, { status: resp.status })
        throw new NetworkError({
          message: `RunningHub API 请求失败 (HTTP ${resp.status}): ${text.slice(0, 200)}`,
          retryable: resp.status >= 500,
          provider: 'runninghub',
        })
      }

      const data = await resp.json() as RHResponse<T>
      return data.data
    } catch (error) {
      if (error instanceof AISDKError) throw error
      throw new NetworkError({
        message: `RunningHub 网络请求失败: ${(error as Error).message}`,
        retryable: true,
        provider: 'runninghub',
        cause: error as Error,
      })
    }
  }

  /** 下载文件并判断是否需要认证 */
  async downloadFile(url: string): Promise<{ buffer: Buffer; requiresAuth: boolean; authHeaders?: Record<string, string> }> {
    this.logger.log('debug', 'Downloading file', { url: url.slice(0, 100) })

    try {
      const resp = await fetch(url)
      if (!resp.ok) {
        this.logger.log('warn', 'File download requires auth', { status: resp.status, url: url.slice(0, 100) })
        // 需要认证，带上 API Key 重试
        const authResp = await fetch(url, {
          headers: { 'Authorization': `Bearer ${this.apiKey}` },
        })
        if (!authResp.ok) {
          throw new NetworkError({
            message: `文件下载失败 (HTTP ${authResp.status})`,
            retryable: false,
            provider: 'runninghub',
          })
        }
        const buffer = Buffer.from(await authResp.arrayBuffer())
        this.logger.log('info', 'File downloaded (with auth)', { size: buffer.length })
        return {
          buffer,
          requiresAuth: true,
          authHeaders: { 'Authorization': `Bearer ${this.apiKey}` },
        }
      }

      const buffer = Buffer.from(await resp.arrayBuffer())
      this.logger.log('info', 'File downloaded (no auth)', { size: buffer.length })
      return { buffer, requiresAuth: false }
    } catch (error) {
      if (error instanceof AISDKError) throw error
      throw new NetworkError({
        message: `文件下载失败: ${(error as Error).message}`,
        retryable: true,
        provider: 'runninghub',
        cause: error as Error,
      })
    }
  }

  /** 文件上传 */
  async uploadFile(filePath: string, fileBuffer: Buffer, mimeType: string): Promise<{ downloadUrl: string }> {
    this.logger.log('info', 'Uploading file', { path: filePath, size: fileBuffer.length, mime: mimeType })

    try {
      const resp = await fetch(`${this.baseUrl}${API_PATHS.upload}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: fileBuffer,
      })

      if (!resp.ok) {
        const text = await resp.text().catch(() => '')
        this.logger.log('error', 'Upload failed', { status: resp.status, body: text.slice(0, 200) })
        throw new NetworkError({
          message: `文件上传失败 (HTTP ${resp.status})`,
          retryable: resp.status >= 500,
          provider: 'runninghub',
        })
      }

      const data = await resp.json() as RHResponse<{ download_url: string }>
      this.logger.log('info', 'Upload success', { downloadUrl: data.data?.download_url?.slice(0, 80) })
      return { downloadUrl: data.data?.download_url ?? '' }
    } catch (error) {
      if (error instanceof AISDKError) throw error
      throw new NetworkError({
        message: `文件上传失败: ${(error as Error).message}`,
        retryable: true,
        provider: 'runninghub',
        cause: error as Error,
      })
    }
  }
}

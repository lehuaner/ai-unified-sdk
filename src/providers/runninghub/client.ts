import { createLogger, type Logger, type LoggerOptions } from '../../core/logger.js'
import { NetworkError, AISDKError } from '../../core/errors.js'
import { HttpClient } from '../../utils/http-client.js'
import { RUNNINGHUB_BASE_URL, API_PATHS } from './constants.js'
import type { RHResponse } from './types.js'

export interface RHClientOptions extends LoggerOptions {
  apiKey: string
  baseUrl?: string
  proxy?: string
}

/** 额外请求选项（用于覆盖默认认证头等场景） */
export interface RHRequestOptions {
  /** 自定义请求头（覆盖默认 authHeaders） */
  headers?: Record<string, string>
}

export class RHClient {
  readonly logger: Logger
  private readonly apiKey: string
  readonly baseUrl: string
  /** 主 HTTP 客户端（带 Authorization 默认头，用于 RH API 调用） */
  private readonly httpClient: HttpClient
  /** 裸 HTTP 客户端（无默认头，用于外部/预签名 URL，如文件下载、LoRA 上传） */
  private readonly rawHttpClient: HttpClient

  constructor(options: RHClientOptions) {
    this.apiKey = options.apiKey
    this.baseUrl = options.baseUrl ?? RUNNINGHUB_BASE_URL
    this.logger = createLogger({
      logHandler: options.logHandler,
      logLevel: options.logLevel,
      environment: options.environment,
    })
    // 主客户端：携带 Authorization 默认头，供 post/get 等标准 API 调用复用
    this.httpClient = new HttpClient({
      proxy: options.proxy,
      defaultHeaders: {
        'Authorization': `Bearer ${this.apiKey}`,
      },
      // 上传等操作可能耗时较长，放宽超时
      timeout: 300000,
    })
    // 裸客户端：不携带任何默认头，用于预签名 URL 上传、无认证下载、外部文档获取
    this.rawHttpClient = new HttpClient({
      proxy: options.proxy,
      timeout: 300000,
    })
  }

  authHeaders(): Record<string, string> {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.apiKey}`,
    }
  }

  async post<T = unknown>(path: string, body: Record<string, unknown>, options?: RHRequestOptions): Promise<T> {
    this.logger.log('debug', `POST ${path}`, { body })

    try {
      const headers = options?.headers ?? this.authHeaders()
      const resp = await this.httpClient.bareRequest(`${this.baseUrl}${path}`, {
        method: 'POST',
        headers,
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

  async postRaw<T = unknown>(path: string, body: Record<string, unknown>, options?: RHRequestOptions): Promise<RHResponse<T>> {
    this.logger.log('debug', `POST RAW ${path}`, { body })

    try {
      const headers = options?.headers ?? this.authHeaders()
      const resp = await this.httpClient.bareRequest(`${this.baseUrl}${path}`, {
        method: 'POST',
        headers,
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

  /**
   * 发送 POST 请求并直接返回解析后的 JSON（不进行 RHResponse code/data 校验）。
   *
   * 用于响应格式非标准 RHResponse 的接口，例如模型/工作流/AI App 的任务创建接口，
   * 它们返回 { taskId, status, errorCode, errorMessage } 而非 { code, data, message }。
   */
  async postJson<T = unknown>(path: string, body: Record<string, unknown>, options?: RHRequestOptions): Promise<T> {
    this.logger.log('debug', `POST JSON ${path}`, { body })

    try {
      const headers = options?.headers ?? this.authHeaders()
      const resp = await this.httpClient.bareRequest(`${this.baseUrl}${path}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
      })

      if (!resp.ok) {
        const text = await resp.text().catch(() => '')
        this.logger.log('error', `POST JSON ${path} failed`, {
          status: resp.status,
          body: text.slice(0, 200),
        })
        throw new NetworkError({
          message: `RunningHub API 请求失败 (HTTP ${resp.status}): ${text.slice(0, 200)}`,
          retryable: resp.status >= 500,
          provider: 'runninghub',
        })
      }

      const data = await resp.json() as T
      this.logger.log('debug', `POST JSON ${path} response`, {
        dataKeys: data && typeof data === 'object' ? Object.keys(data as object) : undefined,
      })
      return data
    } catch (error) {
      if (error instanceof AISDKError) throw error
      this.logger.log('error', `POST JSON ${path} network error`, { error: (error as Error).message })
      throw new NetworkError({
        message: `RunningHub 网络请求失败: ${(error as Error).message}`,
        retryable: true,
        provider: 'runninghub',
        cause: error as Error,
      })
    }
  }

  async get<T = unknown>(path: string, params?: Record<string, string>, options?: RHRequestOptions): Promise<T> {
    const url = new URL(`${this.baseUrl}${path}`)
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        url.searchParams.set(k, v)
      }
    }

    this.logger.log('debug', `GET ${path}`, { params })

    try {
      const headers = options?.headers ?? this.authHeaders()
      const resp = await this.httpClient.bareRequest(url.toString(), {
        method: 'GET',
        headers,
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

  /**
   * 以纯文本方式获取外部 URL 内容（如 llms.txt、模型文档）。
   *
   * 使用不带默认头的 rawHttpClient，避免向外部文档地址发送 Authorization。
   */
  async getRaw(url: string): Promise<string> {
    this.logger.log('debug', `GET RAW ${url.slice(0, 100)}`)

    try {
      const resp = await this.rawHttpClient.bareRequest(url, {
        method: 'GET',
      })

      if (!resp.ok) {
        throw new NetworkError({
          message: `获取资源失败 (HTTP ${resp.status}): ${url.slice(0, 100)}`,
          retryable: resp.status >= 500,
          provider: 'runninghub',
        })
      }

      return await resp.text()
    } catch (error) {
      if (error instanceof AISDKError) throw error
      throw new NetworkError({
        message: `获取资源失败: ${(error as Error).message}`,
        retryable: true,
        provider: 'runninghub',
        cause: error as Error,
      })
    }
  }

  /**
   * 以 PUT 方法上传二进制数据到指定 URL（如 LoRA 预签名上传地址）。
   *
   * 使用不带默认头的 rawHttpClient，避免向预签名 URL 发送 Authorization
   * 导致云存储签名校验失败。
   */
  async putBinary(url: string, body: Buffer, mimeType: string): Promise<void> {
    this.logger.log('debug', `PUT binary`, { url: url.slice(0, 100), size: body.length, mime: mimeType })

    try {
      const resp = await this.rawHttpClient.bareRequest(url, {
        method: 'PUT',
        headers: { 'Content-Type': mimeType },
        body,
      })

      if (!resp.ok) {
        this.logger.log('error', 'PUT binary failed', { status: resp.status })
        throw new NetworkError({
          message: `二进制上传失败 (HTTP ${resp.status})`,
          retryable: resp.status >= 500,
          provider: 'runninghub',
        })
      }
    } catch (error) {
      if (error instanceof AISDKError) throw error
      throw new NetworkError({
        message: `二进制上传失败: ${(error as Error).message}`,
        retryable: true,
        provider: 'runninghub',
        cause: error as Error,
      })
    }
  }

  async downloadFile(url: string): Promise<{ buffer: Buffer; requiresAuth: boolean; authHeaders?: Record<string, string> }> {
    this.logger.log('debug', 'Downloading file', { url: url.slice(0, 100) })

    try {
      // 先以无认证方式尝试（rawHttpClient 不携带默认头）
      const resp = await this.rawHttpClient.bareRequest(url, {
        method: 'GET',
      })
      if (!resp.ok) {
        this.logger.log('warn', 'File download requires auth', { status: resp.status, url: url.slice(0, 100) })
        // 无认证失败后，携带 Authorization 重试
        const authResp = await this.httpClient.bareRequest(url, {
          method: 'GET',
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

  async uploadFile(filePath: string, fileBuffer: Buffer, mimeType: string): Promise<{ downloadUrl: string }> {
    this.logger.log('info', 'Uploading file', { path: filePath, size: fileBuffer.length, mime: mimeType })

    try {
      // 二进制上传：不设置 Content-Type（由 httpClient 默认头提供 Authorization）
      const resp = await this.httpClient.bareRequest(`${this.baseUrl}${API_PATHS.upload}`, {
        method: 'POST',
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

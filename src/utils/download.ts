/**
 * 文件下载工具
 *
 * 提供从 URL 下载文件到本地目录的能力，
 * 支持重名处理、目录自动创建、并发下载。
 *
 * 合规说明：
 * - 使用 HttpClient.bareRequest() 下载，不直接 fetch
 * - MIME 类型使用 guessMimeType() 推导
 * - 目录创建使用 fs.mkdirSync + recursive: true
 * - 错误处理符合 AISDKError 模式（抛 FileValidationError / NetworkError）
 */

import { HttpClient } from './http-client.js'
import { guessMimeType } from './mime.js'
import { pMap } from './concurrency.js'
import { FileValidationError, NetworkError } from '../core/errors.js'
import * as fs from 'fs'
import * as path from 'path'

/** 下载选项 */
export interface DownloadOptions {
  /** 输出目录 */
  outputDir: string
  /** 自定义文件名（含扩展名），不传则从 URL 推导 */
  filename?: string
  /** 是否覆盖已存在的文件，默认 false（自动加序号） */
  overwrite?: boolean
  /** Provider 名称（用于错误信息） */
  provider?: string
  /** 并发下载数（仅 downloadFiles 生效），默认 5 */
  concurrency?: number
}

/** 下载结果 */
export interface DownloadResult {
  /** 完整本地文件路径 */
  filePath: string
  /** 文件名（含扩展名） */
  filename: string
  /** MIME 类型 */
  mimeType: string
  /** 文件大小（字节） */
  size: number
}

/** 默认下载超时（毫秒） */
const DEFAULT_DOWNLOAD_TIMEOUT = 60_000

/** 默认并发下载数 */
const DEFAULT_DOWNLOAD_CONCURRENCY = 5

/**
 * 下载单个文件
 *
 * @param url - 文件下载 URL
 * @param options - 下载选项
 * @returns 下载结果信息
 * @throws {FileValidationError} URL 为空或无效
 * @throws {NetworkError} 网络请求失败
 */
export async function downloadFile(url: string, options: DownloadOptions): Promise<DownloadResult> {
  const provider = options.provider ?? 'download'

  if (!url || typeof url !== 'string') {
    throw new FileValidationError({
      message: '下载 URL 为空或无效',
      provider,
    })
  }

  let parsedUrl: URL
  try {
    parsedUrl = new URL(url)
  } catch {
    throw new FileValidationError({
      message: `下载 URL 格式无效: ${url}`,
      provider,
    })
  }

  // 使用 HttpClient.bareRequest() 下载
  const httpClient = new HttpClient({ timeout: DEFAULT_DOWNLOAD_TIMEOUT })
  const response = await httpClient.bareRequest(parsedUrl.toString())

  if (!response.ok) {
    throw new NetworkError({
      message: `下载失败: HTTP ${response.status} ${response.statusText}`,
      retryable: response.status >= 500,
      provider,
    })
  }

  const buffer = Buffer.from(await response.arrayBuffer())

  // 确定文件名
  let filename = options.filename ?? path.basename(parsedUrl.pathname)
  if (!filename || filename === '/' || filename === '.' || filename === '') {
    filename = `download_${Date.now()}`
  }

  // 确保输出目录存在
  fs.mkdirSync(options.outputDir, { recursive: true })

  // 处理重名文件
  const ext = path.extname(filename)
  const baseName = path.basename(filename, ext)
  let finalPath = path.join(options.outputDir, filename)

  if (!options.overwrite && fs.existsSync(finalPath)) {
    let counter = 1
    // eslint-disable-next-line no-constant-condition
    while (true) {
      const newFilename = `${baseName}(${counter})${ext}`
      finalPath = path.join(options.outputDir, newFilename)
      if (!fs.existsSync(finalPath)) {
        filename = newFilename
        break
      }
      counter++
    }
  }

  // 写入文件
  fs.writeFileSync(finalPath, buffer)

  // 推导 MIME 类型
  const mimeType = guessMimeType(filename)

  return {
    filePath: finalPath,
    filename: path.basename(finalPath),
    mimeType,
    size: buffer.length,
  }
}

/**
 * 并发下载多个文件
 *
 * 使用并发控制避免同时发起大量请求导致资源耗尽（连接池溢出、内存压力等）。
 *
 * @param urls - 文件下载 URL 数组
 * @param options - 下载选项（所有文件共享同一选项）
 * @returns 下载结果数组
 */
export async function downloadFiles(urls: string[], options: DownloadOptions): Promise<DownloadResult[]> {
  const concurrency = options.concurrency ?? DEFAULT_DOWNLOAD_CONCURRENCY
  return pMap(urls, url => downloadFile(url, options), concurrency)
}

/**
 * 文件下载工具单元测试
 *
 * 覆盖场景：
 * - downloadFile 正常下载并返回 DownloadResult（mock HttpClient.bareRequest）
 * - 重复文件名自动加序号
 * - 目录不存在时自动创建
 * - downloadFiles 并发下载多个文件
 * - 网络错误时抛 NetworkError
 * - URL 为空或无效时抛 FileValidationError
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { downloadFile, downloadFiles } from '../../src/utils/download.js'
import { FileValidationError, NetworkError } from '../../src/core/errors.js'

// mock HttpClient.bareRequest，不 mock 全局 fetch
const mockBareRequest = vi.hoisted(() => vi.fn())

vi.mock('../../src/utils/http-client.js', () => ({
  HttpClient: vi.fn().mockImplementation(() => ({
    bareRequest: mockBareRequest,
  })),
}))

// mock fs 模块，避免真实文件写入
vi.mock('fs', () => ({
  existsSync: vi.fn().mockReturnValue(false),
  mkdirSync: vi.fn(),
  writeFileSync: vi.fn(),
}))

describe('downloadFile', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('正常下载应返回 DownloadResult', async () => {
    const mockBuffer = Buffer.from('fake-image-data')
    mockBareRequest.mockResolvedValue({
      ok: true,
      status: 200,
      statusText: 'OK',
      arrayBuffer: () => Promise.resolve(mockBuffer),
    })

    const result = await downloadFile('https://example.com/images/test.png', {
      outputDir: '/tmp/downloads',
    })

    expect(result.filename).toBe('test.png')
    expect(result.mimeType).toBe('image/png')
    expect(result.size).toBe(mockBuffer.length)
    expect(result.filePath).toContain('downloads')
    // 验证使用的是 HttpClient.bareRequest
    expect(mockBareRequest).toHaveBeenCalledWith('https://example.com/images/test.png')
  })

  it('重复文件名应自动加序号', async () => {
    const mockBuffer = Buffer.from('data')
    mockBareRequest.mockResolvedValue({
      ok: true,
      status: 200,
      statusText: 'OK',
      arrayBuffer: () => Promise.resolve(mockBuffer),
    })

    // 模拟文件已存在，需要加序号
    const fs = await import('fs')
    // 第一次调用 existsSync 返回 true（检测到重名），第二次返回 false（新文件名可用）
    vi.mocked(fs.existsSync)
      .mockReturnValueOnce(true)
      .mockReturnValueOnce(false)

    const result = await downloadFile('https://example.com/image.png', {
      outputDir: '/tmp/downloads',
    })

    expect(result.filename).toBe('image(1).png')
    expect(result.mimeType).toBe('image/png')
  })

  it('目录不存在时应自动创建', async () => {
    const mockBuffer = Buffer.from('data')
    mockBareRequest.mockResolvedValue({
      ok: true,
      status: 200,
      statusText: 'OK',
      arrayBuffer: () => Promise.resolve(mockBuffer),
    })

    const fs = await import('fs')
    vi.mocked(fs.existsSync).mockReturnValue(false)

    await downloadFile('https://example.com/image.png', {
      outputDir: '/tmp/new-dir/subdir',
    })

    expect(fs.mkdirSync).toHaveBeenCalledWith('/tmp/new-dir/subdir', { recursive: true })
  })

  it('downloadFiles 应并发下载多个文件', async () => {
    const mockBuffer = Buffer.from('data')
    mockBareRequest.mockResolvedValue({
      ok: true,
      status: 200,
      statusText: 'OK',
      arrayBuffer: () => Promise.resolve(mockBuffer),
    })

    const urls = [
      'https://example.com/img1.png',
      'https://example.com/img2.png',
      'https://example.com/img3.png',
    ]
    const results = await downloadFiles(urls, { outputDir: '/tmp/downloads' })

    expect(results).toHaveLength(3)
    expect(mockBareRequest).toHaveBeenCalledTimes(3)
    results.forEach(r => {
      expect(r.filename).toMatch(/\.png$/)
      expect(r.size).toBe(mockBuffer.length)
    })
  })

  it('网络错误时应抛 NetworkError', async () => {
    mockBareRequest.mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
      arrayBuffer: () => Promise.resolve(Buffer.from('error')),
    })

    await expect(downloadFile('https://example.com/image.png', {
      outputDir: '/tmp/downloads',
    })).rejects.toMatchObject({
      code: 'NETWORK_TEMPORARY',
      retryable: true,
    })
  })

  it('URL 为空时应抛 FileValidationError', async () => {
    await expect(downloadFile('', { outputDir: '/tmp/downloads' }))
      .rejects.toBeInstanceOf(FileValidationError)
  })

  it('URL 无效时应抛 FileValidationError', async () => {
    await expect(downloadFile('not-a-valid-url', { outputDir: '/tmp/downloads' }))
      .rejects.toBeInstanceOf(FileValidationError)
  })
})

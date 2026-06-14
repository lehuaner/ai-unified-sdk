/** RunningHub 文件上传模块 */

import type { RHClient } from '../client.js'

export class RHUpload {
  constructor(private client: RHClient) {}

  /** 上传文件到 RunningHub */
  async upload(filePath: string, fileBuffer: Buffer, mimeType?: string): Promise<{ downloadUrl: string }> {
    const detectedMime = mimeType ?? this.guessMime(filePath)

    this.client.logger.log('info', 'Uploading file', {
      path: filePath,
      size: fileBuffer.length,
      mime: detectedMime,
    })

    const result = await this.client.uploadFile(filePath, fileBuffer, detectedMime)

    this.client.logger.log('info', 'File uploaded successfully', {
      path: filePath,
      downloadUrl: result.downloadUrl.slice(0, 80),
    })

    return result
  }

  private guessMime(filePath: string): string {
    const ext = filePath.split('.').pop()?.toLowerCase()
    const mimeMap: Record<string, string> = {
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      png: 'image/png',
      gif: 'image/gif',
      webp: 'image/webp',
      mp4: 'video/mp4',
      mov: 'video/quicktime',
      wav: 'audio/wav',
      mp3: 'audio/mpeg',
      safetensors: 'application/octet-stream',
    }
    return mimeMap[ext ?? ''] ?? 'application/octet-stream'
  }
}

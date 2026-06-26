/** RunningHub 文件上传模块 */

import type { RHClient } from '../client.js'
import { guessMimeType } from '../../../utils/mime.js'

export class RHUpload {
  constructor(private client: RHClient) {}

  /** 上传文件到 RunningHub */
  async upload(filePath: string, fileBuffer: Buffer, mimeType?: string): Promise<{ downloadUrl: string }> {
    const detectedMime = mimeType ?? guessMimeType(filePath)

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
}

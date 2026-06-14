/** RunningHub LoRA 上传模块 */

import type { RHClient } from '../client.js'
import type { LoRAUploadUrl } from '../types.js'
import { API_PATHS } from '../constants.js'

export class RHLora {
  constructor(private client: RHClient) {}

  /** 获取 LoRA 上传地址 */
  async getUploadUrl(loraName: string, md5Hex: string): Promise<LoRAUploadUrl> {
    this.client.logger.log('info', 'Getting LoRA upload URL', {
      loraName,
      md5: md5Hex.slice(0, 8),
    })

    const data = await this.client.post<{ fileName: string; url: string }>(
      API_PATHS.loraUploadUrl,
      { loraName, md5Hex },
    )

    this.client.logger.log('info', 'LoRA upload URL obtained', {
      fileName: data.fileName,
    })

    return { fileName: data.fileName, url: data.url }
  }

  /** 上传 LoRA 文件 */
  async upload(filePath: string, fileBuffer: Buffer, loraName?: string): Promise<{ fileName: string }> {
    // 计算 MD5
    const crypto = await import('crypto')
    const md5 = crypto.createHash('md5').update(fileBuffer).digest('hex')
    const name = loraName ?? filePath.split('/').pop()?.replace(/\.[^.]+$/, '') ?? 'unknown'

    this.client.logger.log('info', 'Uploading LoRA', {
      name,
      size: fileBuffer.length,
      md5: md5.slice(0, 8),
    })

    const { url, fileName } = await this.getUploadUrl(name, md5)

    // PUT 上传
    try {
      const resp = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/octet-stream' },
        body: fileBuffer,
      })

      if (!resp.ok) {
        this.client.logger.log('error', 'LoRA upload failed', { status: resp.status })
        throw new Error(`LoRA 上传失败 (HTTP ${resp.status})`)
      }

      this.client.logger.log('info', 'LoRA uploaded successfully', { fileName })
      return { fileName }
    } catch (error) {
      this.client.logger.log('error', 'LoRA upload error', { error: (error as Error).message })
      throw error
    }
  }
}

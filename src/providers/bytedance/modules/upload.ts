/**
 * ByteDance 素材上传模块
 *
 * 委托 FileUploader 完成图片/视频/音频上传。
 * 替换原来的 stub 实现。
 */

import type { ByteDanceClient } from '../client.js'
import type { Logger } from '../../../core/logger.js'
import { FileUploader } from '../utils/imagex.js'

/** 素材上传结果 */
export interface UploadResult {
  /** 图片: ImageX uri；视频/音频: VOD storeUri */
  uri: string
  /** 视频/音频的 vid（图片无此字段） */
  vid?: string
}

export class UploadModule {
  private uploader: FileUploader

  constructor(
    client: ByteDanceClient,
    logger: Logger,
    platform: string,
  ) {
    this.uploader = new FileUploader(client, logger, platform)
  }

  /**
   * 上传图片到 ImageX。
   *
   * @param buffer 图片二进制数据
   * @returns ImageX image_uri
   */
  async uploadImage(buffer: Buffer): Promise<UploadResult> {
    const result = await this.uploader.uploadImage(buffer)
    return { uri: result.uri }
  }

  /**
   * 上传视频到 VOD。
   *
   * @param buffer 视频二进制数据
   * @returns VOD vid 和 storeUri
   */
  async uploadVideo(buffer: Buffer): Promise<UploadResult> {
    const result = await this.uploader.uploadMedia(buffer, 'video')
    return { uri: result.storeUri, vid: result.vid }
  }

  /**
   * 上传音频到 VOD。
   *
   * @param buffer 音频二进制数据
   * @returns VOD vid 和 storeUri
   */
  async uploadAudio(buffer: Buffer): Promise<UploadResult> {
    const result = await this.uploader.uploadMedia(buffer, 'audio')
    return { uri: result.storeUri, vid: result.vid }
  }
}

/**
 * ByteDance 素材上传模块
 *
 * 委托 FileUploader 完成图片/视频/音频上传。
 * 替换原来的 stub 实现。
 */

import type { ByteDanceClient } from '../client.js'
import type { Logger } from '../../../core/logger.js'
import { FileUploader } from '../utils/imagex.js'
import { API_PATHS } from '../constants.js'

/** 素材上传结果 */
export interface UploadResult {
  /** 图片: ImageX uri；视频/音频: VOD storeUri */
  uri: string
  /** 视频/音频的 vid（图片无此字段） */
  vid?: string
}

export class UploadModule {
  private uploader: FileUploader
  private client: ByteDanceClient
  private logger: Logger

  constructor(
    client: ByteDanceClient,
    logger: Logger,
    platform: string,
  ) {
    this.client = client
    this.logger = logger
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

  /**
   * 查询本地素材列表
   *
   * @param cursor - 分页游标，默认 "0"
   * @param count - 获取条数，默认 20
   * @returns 素材列表
   */
  async getLocalItemList(cursor: string = '0', count: number = 20): Promise<Record<string, unknown>[]> {
    this.logger.log('info', '查询本地素材列表', { cursor, count })

    const resp = await this.client.post<Record<string, unknown>>(
      API_PATHS.GET_LOCAL_ITEM_LIST,
      { cursor, count },
    )

    const data = resp.data as Record<string, unknown> | undefined
    const list = (data?.list as Record<string, unknown>[]) ?? []
    this.logger.log('info', `素材列表: ${list.length} 条`)
    return list
  }
}

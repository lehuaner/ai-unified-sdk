/**
 * ImageX / VOD 文件上传模块
 *
 * 实现即梦/Dreamina 的素材上传流程:
 * 1. 调用 /mweb/v1/get_upload_token 获取 AK/SK/ST（scene=2 图片，scene=1 视频/音频）
 * 2. ApplyImageUpload / ApplyUploadInner 获取上传地址（AWS V4 签名）
 * 3. POST 二进制数据到上传地址（含 CRC32 校验）
 * 4. CommitImageUpload / CommitUploadInner 提交上传会话
 * 5. 返回 image_uri / vid
 *
 * 移植自 examples/jimeng/老方案/jimeng.py 的 upload_image / upload_media_vod 函数。
 */

import { createHash } from 'node:crypto'
import type { ByteDanceClient } from '../client.js'
import type { Logger } from '../../../core/logger.js'
import { AISDKError } from '../../../core/errors.js'
import { createAwsSignature } from './aws-sign.js'
import {
  IMAGEX_HOST_CN, IMAGEX_HOST_SG,
  VOD_HOST_CN, VOD_HOST_SG,
  IMAGEX_SERVICE_ID, API_PATHS,
} from '../constants.js'

/** 获取上传令牌响应 */
export interface UploadToken {
  access_key_id: string
  secret_access_key: string
  session_token: string
  service_id?: string
  space_name?: string
}

/** 图片上传结果 */
export interface ImageUploadResult {
  /** ImageX 返回的 image_uri（如 tb4s082cfz/xxx） */
  uri: string
}

/** 视频/音频上传结果 */
export interface MediaUploadResult {
  /** VOD 返回的 vid */
  vid: string
  /** 存储 URI */
  storeUri: string
}

/**
 * CRC32 校验码（与 Python zlib.crc32 结果一致）
 *
 * 使用纯 JS 实现，避免对 Node.js v22+ zlib.crc32 的依赖。
 */
const CRC32_TABLE = (() => {
  const table = new Uint32Array(256)
  for (let i = 0; i < 256; i++) {
    let c = i
    for (let j = 0; j < 8; j++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    }
    table[i] = c
  }
  return table
})()

function crc32Hex(buffer: Buffer): string {
  let crc = 0xffffffff
  for (let i = 0; i < buffer.length; i++) {
    crc = CRC32_TABLE[(crc ^ buffer[i]) & 0xff] ^ (crc >>> 8)
  }
  return ((crc ^ 0xffffffff) >>> 0).toString(16).padStart(8, '0')
}

/**
 * 根据 platform 获取 ImageX host
 */
function getImagexHost(platform: string): string {
  // Dreamina（海外）使用 SG host，即梦（国内）使用 CN host
  return platform === 'jimeng' ? IMAGEX_HOST_CN : IMAGEX_HOST_SG
}

/**
 * 根据 platform 获取 VOD host
 */
function getVodHost(platform: string): string {
  return platform === 'jimeng' ? VOD_HOST_CN : VOD_HOST_SG
}

/**
 * 根据 platform 获取 AWS region
 */
function getAwsRegion(platform: string): string {
  return platform === 'jimeng' ? 'cn-north-1' : 'ap-southeast-1'
}

/** 当前 UTC 时间戳（AWS 格式: yyyyMMddTHHmmssZ） */
function getAmzDate(): string {
  return new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z')
}

/**
 * ImageX / VOD 文件上传器。
 *
 * 通过 ByteDanceClient 获取上传令牌，然后直接使用 fetch 上传到 ImageX/VOD。
 */
export class FileUploader {
  constructor(
    private client: ByteDanceClient,
    private logger: Logger,
    private platform: string,
  ) {}

  /**
   * 上传图片到 ImageX，返回 image_uri。
   *
   * @param buffer 图片二进制数据
   * @returns ImageX image_uri
   */
  async uploadImage(buffer: Buffer): Promise<ImageUploadResult> {
    const fileSize = buffer.length
    const crc32 = crc32Hex(buffer)
    this.logger.log('info', '开始上传图片到 ImageX', { size: fileSize })

    // 1. 获取上传令牌（scene=2 图片）
    const token = await this.getUploadToken(2)
    const serviceId = token.service_id || IMAGEX_SERVICE_ID
    const host = getImagexHost(this.platform)
    const region = getAwsRegion(this.platform)
    const isInternational = this.platform !== 'jimeng'

    // 2. ApplyImageUpload
    const ts = getAmzDate()
    const rand = Math.random().toString(36).slice(2, 12)
    let applyUrl = `${host}/?Action=ApplyImageUpload&Version=2018-08-01&ServiceId=${serviceId}&FileSize=${fileSize}&s=${rand}`
    if (isInternational) applyUrl += '&device_platform=web'

    const applyHeaders: Record<string, string> = {
      'x-amz-date': ts,
      'x-amz-security-token': token.session_token,
    }
    const auth = createAwsSignature(
      'GET', applyUrl, applyHeaders,
      token.access_key_id, token.secret_access_key, token.session_token,
      '', region, 'imagex',
    )

    const applyResp = await fetch(applyUrl, {
      method: 'GET',
      headers: {
        'accept': '*/*',
        'authorization': auth,
        'x-amz-date': ts,
        'x-amz-security-token': token.session_token,
      },
    })
    if (!applyResp.ok) {
      throw new AISDKError({
        message: `ApplyImageUpload 失败 (HTTP ${applyResp.status})`,
        code: 'IMAGEX_APPLY_FAILED',
        provider: 'bytedance',
      })
    }
    const applyData = await applyResp.json() as any
    if (applyData.ResponseMetadata?.Error) {
      throw new AISDKError({
        message: `ApplyImageUpload 错误: ${JSON.stringify(applyData.ResponseMetadata.Error)}`,
        code: 'IMAGEX_APPLY_ERROR',
        provider: 'bytedance',
      })
    }
    const uploadAddress = applyData.Result.UploadAddress
    const storeInfo = uploadAddress.StoreInfos[0]
    const uploadHostName = uploadAddress.UploadHosts[0]
    const sessionKey = uploadAddress.SessionKey

    // 3. Upload
    const uploadUrl = `https://${uploadHostName}/upload/v1/${storeInfo.StoreUri}`
    const uploadResp = await fetch(uploadUrl, {
      method: 'POST',
      headers: {
        'Accept': '*/*',
        'Authorization': storeInfo.Auth,
        'Content-CRC32': crc32,
        'Content-Type': 'application/octet-stream',
      },
      body: buffer as unknown as BodyInit,
    })
    if (!uploadResp.ok) {
      throw new AISDKError({
        message: `图片上传失败 (HTTP ${uploadResp.status})`,
        code: 'IMAGEX_UPLOAD_FAILED',
        provider: 'bytedance',
      })
    }

    // 4. CommitImageUpload
    const commitTs = getAmzDate()
    const commitUrl = `${host}/?Action=CommitImageUpload&Version=2018-08-01&ServiceId=${serviceId}`
    const commitPayload = JSON.stringify({ SessionKey: sessionKey, SuccessActionStatus: '200' })
    const commitHeaders: Record<string, string> = {
      'x-amz-date': commitTs,
      'x-amz-security-token': token.session_token,
      'x-amz-content-sha256': createHash('sha256').update(commitPayload, 'utf8').digest('hex'),
    }
    const commitAuth = createAwsSignature(
      'POST', commitUrl, commitHeaders,
      token.access_key_id, token.secret_access_key, token.session_token,
      commitPayload, region, 'imagex',
    )

    const commitResp = await fetch(commitUrl, {
      method: 'POST',
      headers: {
        'accept': '*/*',
        'authorization': commitAuth,
        'content-type': 'application/json',
        'x-amz-date': commitTs,
        'x-amz-security-token': token.session_token,
        'x-amz-content-sha256': commitHeaders['x-amz-content-sha256'],
      },
      body: commitPayload,
    })
    if (!commitResp.ok) {
      throw new AISDKError({
        message: `CommitImageUpload 失败 (HTTP ${commitResp.status})`,
        code: 'IMAGEX_COMMIT_FAILED',
        provider: 'bytedance',
      })
    }
    const commitData = await commitResp.json() as any
    if (commitData.ResponseMetadata?.Error) {
      throw new AISDKError({
        message: `CommitImageUpload 错误: ${JSON.stringify(commitData.ResponseMetadata.Error)}`,
        code: 'IMAGEX_COMMIT_ERROR',
        provider: 'bytedance',
      })
    }
    const uri = commitData.Result.Results[0].Uri
    this.logger.log('info', '图片上传完成', { uri })
    return { uri }
  }

  /**
   * 上传视频/音频到 VOD，返回 vid。
   *
   * @param buffer 视频/音频二进制数据
   * @param mediaType 'video' 或 'audio'
   * @returns VOD vid 和 storeUri
   */
  async uploadMedia(buffer: Buffer, mediaType: 'video' | 'audio'): Promise<MediaUploadResult> {
    const fileSize = buffer.length
    const crc32 = crc32Hex(buffer)
    const label = mediaType === 'audio' ? '音频' : '视频'
    this.logger.log('info', `开始上传${label}到 VOD`, { size: fileSize })

    // 1. 获取上传令牌（scene=1 视频/音频）
    const token = await this.getUploadToken(1)
    const spaceName = token.space_name || 'dreamina'
    const host = getVodHost(this.platform)
    const region = getAwsRegion(this.platform)

    // 2. ApplyUploadInner
    const ts = getAmzDate()
    const rand = Math.random().toString(36).slice(2, 12)
    const fileType = mediaType === 'audio' ? 'video' : mediaType // VOD 统一用 video 类型
    const applyUrl = `${host}/?Action=ApplyUploadInner&Version=2020-11-19&SpaceName=${spaceName}&FileType=${fileType}&IsInner=1&FileSize=${fileSize}&s=${rand}`

    const applyHeaders: Record<string, string> = {
      'x-amz-date': ts,
      'x-amz-security-token': token.session_token,
    }
    const auth = createAwsSignature(
      'GET', applyUrl, applyHeaders,
      token.access_key_id, token.secret_access_key, token.session_token,
      '', region, 'vod',
    )

    const applyResp = await fetch(applyUrl, {
      method: 'GET',
      headers: {
        'accept': '*/*',
        'authorization': auth,
        'x-amz-date': ts,
        'x-amz-security-token': token.session_token,
      },
    })
    if (!applyResp.ok) {
      throw new AISDKError({
        message: `ApplyUploadInner 失败 (HTTP ${applyResp.status})`,
        code: 'VOD_APPLY_FAILED',
        provider: 'bytedance',
      })
    }
    const applyData = await applyResp.json() as any
    if (applyData.ResponseMetadata?.Error) {
      throw new AISDKError({
        message: `ApplyUploadInner 错误: ${JSON.stringify(applyData.ResponseMetadata.Error)}`,
        code: 'VOD_APPLY_ERROR',
        provider: 'bytedance',
      })
    }
    const nodes = applyData.Result.InnerUploadAddress.UploadNodes
    if (!nodes?.length) {
      throw new AISDKError({
        message: `获取${label}上传节点失败`,
        code: 'VOD_NO_NODE',
        provider: 'bytedance',
      })
    }
    const node = nodes[0]
    const storeInfo = node.StoreInfos[0]
    const uploadHostName = node.UploadHost
    const sessionKey = node.SessionKey
    const vid = node.Vid || ''

    // 3. Upload
    const uploadUrl = `https://${uploadHostName}/upload/v1/${storeInfo.StoreUri}`
    const uploadResp = await fetch(uploadUrl, {
      method: 'POST',
      headers: {
        'Accept': '*/*',
        'Authorization': storeInfo.Auth,
        'Content-CRC32': crc32,
        'Content-Type': 'application/octet-stream',
      },
      body: buffer as unknown as BodyInit,
    })
    if (!uploadResp.ok) {
      throw new AISDKError({
        message: `${label}文件上传失败 (HTTP ${uploadResp.status})`,
        code: 'VOD_UPLOAD_FAILED',
        provider: 'bytedance',
      })
    }
    const uploadData = await uploadResp.json() as any
    if (uploadData.code !== 2000) {
      throw new AISDKError({
        message: `${label}文件上传失败: ${JSON.stringify(uploadData)}`,
        code: 'VOD_UPLOAD_ERROR',
        provider: 'bytedance',
      })
    }

    // 4. CommitUploadInner
    const commitTs = getAmzDate()
    const commitUrl = `${host}/?Action=CommitUploadInner&Version=2020-11-19&SpaceName=${spaceName}`
    const commitPayload = JSON.stringify({ SessionKey: sessionKey, Functions: [] })
    const commitHeaders: Record<string, string> = {
      'x-amz-date': commitTs,
      'x-amz-security-token': token.session_token,
      'x-amz-content-sha256': createHash('sha256').update(commitPayload, 'utf8').digest('hex'),
    }
    const commitAuth = createAwsSignature(
      'POST', commitUrl, commitHeaders,
      token.access_key_id, token.secret_access_key, token.session_token,
      commitPayload, region, 'vod',
    )

    const commitResp = await fetch(commitUrl, {
      method: 'POST',
      headers: {
        'accept': '*/*',
        'authorization': commitAuth,
        'content-type': 'application/json',
        'x-amz-date': commitTs,
        'x-amz-security-token': token.session_token,
        'x-amz-content-sha256': commitHeaders['x-amz-content-sha256'],
      },
      body: commitPayload,
    })
    if (!commitResp.ok) {
      throw new AISDKError({
        message: `CommitUploadInner 失败 (HTTP ${commitResp.status})`,
        code: 'VOD_COMMIT_FAILED',
        provider: 'bytedance',
      })
    }
    const commitData = await commitResp.json() as any
    if (commitData.ResponseMetadata?.Error) {
      throw new AISDKError({
        message: `CommitUploadInner 错误: ${JSON.stringify(commitData.ResponseMetadata.Error)}`,
        code: 'VOD_COMMIT_ERROR',
        provider: 'bytedance',
      })
    }

    const result = commitData.Result.Results[0]
    this.logger.log('info', `${label}上传完成`, { vid, storeUri: result.StoreUri })
    return { vid, storeUri: result.StoreUri }
  }

  // ── 内部方法 ──

  /** 获取上传令牌 */
  private async getUploadToken(scene: number): Promise<UploadToken> {
    const resp = await this.client.post<UploadToken>(API_PATHS.GET_UPLOAD_TOKEN, { scene })
    const data = resp.data
    if (!data?.access_key_id || !data?.secret_access_key || !data?.session_token) {
      throw new AISDKError({
        message: `获取上传令牌失败 (scene=${scene})`,
        code: 'UPLOAD_TOKEN_FAILED',
        provider: 'bytedance',
      })
    }
    return data
  }
}

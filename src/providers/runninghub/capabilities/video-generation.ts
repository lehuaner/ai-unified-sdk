/** RunningHub 视频生成能力适配 — 合并 9 个视频相关能力
 *  (text-to-video / image-to-video / reference-to-video / video-to-video /
 *   video-edit / video-tools / motion-control / audio-to-video / video-extend)
 */

import type { RHClient } from '../client.js'
import type { RHModel } from '../modules/model.js'
import { RHBaseCapability, type RHCapabilitySpec } from '../base-capability.js'
import type {
  VideoGenerationCapability,
  VideoGenerationRequest,
  VideoGenerationResponse,
  VideoGenerationProcessEvent,
  VideoOperationType,
} from '../../../capabilities/index.js'
import type { MediaInput, MediaItem } from '../../../capabilities/shared.js'

export class RHVideoGeneration
  extends RHBaseCapability<VideoGenerationRequest, VideoGenerationResponse, VideoGenerationProcessEvent>
  implements VideoGenerationCapability
{
  constructor(client: RHClient, model: RHModel) {
    super(client, model, RHVideoGeneration.spec)
  }

  /** operation -> 模型 category 关键词映射 */
  private static readonly OPERATION_CATEGORY_MAP: Record<VideoOperationType, string> = {
    'generate': 'text-to-video',
    'edit': 'video-edit',
    'super-resolution': 'video-tools',
    'frame-rate': 'video-tools',
    'subtitle-removal': 'video-tools',
    'transition': 'reference-to-video',
    'motion-control': 'motion-control',
    'extend': 'video-extend',
    'audio-to-video': 'audio-to-video',
    'continue': 'video-extend',
    'character-upload': 'reference-to-video',
  }

  static spec: RHCapabilitySpec<VideoGenerationRequest, VideoGenerationResponse> = {
    type: 'video-generation',
    category: 'video',
    label: 'Video-generation',
    buildParams: (req) => {
      const params: Record<string, unknown> = { ...req.extra }
      if (req.prompt) params.prompt = req.prompt

      const inputs: MediaInput[] = req.inputs ?? []
      const imageUrls = inputs
        .filter((i) => i.type === 'image')
        .map((i) => i.url)
        .filter((u): u is string => typeof u === 'string')
      const videoUrls = inputs
        .filter((i) => i.type === 'video')
        .map((i) => i.url)
        .filter((u): u is string => typeof u === 'string')
      const audioUrls = inputs
        .filter((i) => i.type === 'audio')
        .map((i) => i.url)
        .filter((u): u is string => typeof u === 'string')

      // 图片输入:单图 imageUrl,多图 startImageUrl/endImageUrl
      if (imageUrls.length === 1) {
        params.imageUrl = imageUrls[0]
      } else if (imageUrls.length > 1) {
        params.startImageUrl = imageUrls[0]
        params.endImageUrl = imageUrls[imageUrls.length - 1]
        if (imageUrls.length > 2) params.imageUrls = imageUrls
      }

      // 视频输入:motion-control 时作为 driveVideoUrl,其余作为 videoUrl
      if (req.operation === 'motion-control') {
        if (videoUrls.length >= 1) params.driveVideoUrl = videoUrls[0]
      } else {
        if (videoUrls.length === 1) {
          params.videoUrl = videoUrls[0]
        } else if (videoUrls.length > 1) {
          params.videoUrls = videoUrls
        }
      }

      // 音频输入 -> audioUrl
      if (audioUrls.length === 1) {
        params.audioUrl = audioUrls[0]
      } else if (audioUrls.length > 1) {
        params.audioUrls = audioUrls
      }

      if (req.duration) params.duration = req.duration
      if (req.resolution) params.resolution = req.resolution
      if (req.aspectRatio) params.aspectRatio = req.aspectRatio
      if (req.fps) params.fps = req.fps

      return params
    },
    mapResult: (taskId, results, modelName) => ({
      id: taskId,
      created: Date.now(),
      model: modelName,
      items: (results ?? []).map<MediaItem>((r) => ({
        url: r.url,
        mimeType: r.outputType || 'video/mp4',
      })),
    }),
  }

  /** 按 operation 映射到 category 关键词查找模型 */
  protected override async resolveModel(req: VideoGenerationRequest): Promise<string> {
    if (req.model) {
      const info = await this.model.getModel(req.model)
      if (info) return req.model
    }

    const operation = req.operation ?? 'generate'
    const models = await this.model.list()

    // generate 操作:有图片输入走 image-to-video(排除 start-end-frame),否则 text-to-video
    if (operation === 'generate') {
      const hasImage = (req.inputs ?? []).some((i) => i.type === 'image')
      const keyword = hasImage ? 'image-to-video' : 'text-to-video'
      for (const [name, info] of Object.entries(models)) {
        if (info.category.includes(keyword) && !info.category.includes('start-end-frame')) {
          return name
        }
      }
      // 回退到 text-to-video
      for (const [name, info] of Object.entries(models)) {
        if (info.category.includes('text-to-video')) return name
      }
    } else {
      const keyword = RHVideoGeneration.OPERATION_CATEGORY_MAP[operation]
      for (const [name, info] of Object.entries(models)) {
        if (info.category.includes(keyword)) return name
      }
    }

    throw new Error(`未找到 ${operation} 类型的可用模型`)
  }
}

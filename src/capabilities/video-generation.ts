/** 视频生成能力 — 合并 9 个视频相关能力 */

import type {
  GenerationCapability,
  GenerationRequest,
  GenerationResponse,
  MediaInput,
  MediaItem,
  CapabilityProcessEvent,
} from './shared.js'

/** 视频操作类型 */
export type VideoOperationType =
  | 'generate'
  | 'edit'
  | 'super-resolution'
  | 'frame-rate'
  | 'subtitle-removal'
  | 'transition'
  | 'motion-control'
  | 'extend'
  | 'audio-to-video'
  | 'continue'
  | 'character-upload'

/** 视频生成 Provider 类型 */
export type VideoProvider = 'runninghub' | 'bytedance' | 'auto'

/** 视频生成请求 */
export interface VideoGenerationRequest extends GenerationRequest {
  prompt?: string
  /** 输入素材（图片、视频、音频、驱动视频等） */
  inputs?: MediaInput[]
  /** 操作类型（默认 generate） */
  operation?: VideoOperationType
  duration?: number
  resolution?: string
  aspectRatio?: string
  fps?: number
  /** 指定 Provider（auto=自动路由） */
  provider?: VideoProvider
}

/** 视频生成响应 */
export type VideoGenerationResponse = GenerationResponse<MediaItem>

/** 视频生成能力接口 */
export type VideoGenerationCapability = GenerationCapability<VideoGenerationRequest, VideoGenerationResponse>

/** 视频生成流式事件 */
export type VideoGenerationProcessEvent = CapabilityProcessEvent<VideoGenerationResponse>

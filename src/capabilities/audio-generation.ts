/** 音频生成能力 — 合并 video-to-audio + text-to-audio + text-to-music */

import type {
  GenerationCapability,
  GenerationRequest,
  GenerationResponse,
  MediaInput,
  MediaItem,
  CapabilityProcessEvent,
} from './shared.js'

/** 音频操作类型 */
export type AudioOperationType = 'extract' | 'generate' | 'compose'

/** 音频生成 Provider 类型 */
export type AudioProvider = 'runninghub' | 'bytedance' | 'auto'

/** 音频生成请求 */
export interface AudioGenerationRequest extends GenerationRequest {
  prompt?: string
  /** 输入素材（视频用于提取音频等） */
  inputs?: MediaInput[]
  operation?: AudioOperationType
  /** TTS 相关参数 */
  voiceId?: string
  speed?: number
  volume?: number
  pitch?: number
  emotion?: string
  /** 音乐相关参数 */
  title?: string
  description?: string
  lyrics?: string
  instrumental?: boolean
  /** 指定 Provider（auto=自动路由） */
  provider?: AudioProvider
}

/** 音频生成响应 */
export type AudioGenerationResponse = GenerationResponse<MediaItem>

/** 音频生成能力接口 */
export type AudioGenerationCapability = GenerationCapability<AudioGenerationRequest, AudioGenerationResponse>

/** 音频生成流式事件 */
export type AudioGenerationProcessEvent = CapabilityProcessEvent<AudioGenerationResponse>

/** 图像生成能力 — 统一入口，路由到各 Provider */

import type {
  GenerationCapability,
  GenerationRequest,
  GenerationResponse,
  MediaInput,
  MediaItem,
  CapabilityProcessEvent,
  ChatMessage,
} from './shared.js'

/** 图像生成 Provider 类型 */
export type ImageProvider = 'chatgpt' | 'runninghub' | 'bytedance' | 'pippit' | 'xyq'

/** 图像生成请求 */
export interface ImageGenerationRequest extends GenerationRequest {
  prompt: string
  /** 输入素材（参考图、编辑目标图等） */
  inputs?: MediaInput[]
  size?: string
  quality?: string
  n?: number
  style?: string
  responseFormat?: 'b64_json' | 'url'
  /** 指定 Provider（必填） */
  provider: ImageProvider
  /** 对话上下文（当 provider 为 chatgpt 时可选使用） */
  messages?: ChatMessage[]
}

/** 图像生成响应 */
export type ImageGenerationResponse = GenerationResponse<MediaItem>

/** 图像生成能力接口 */
export type ImageGenerationCapability = GenerationCapability<ImageGenerationRequest, ImageGenerationResponse>

/** 图像生成流式事件 */
export type ImageGenerationProcessEvent = CapabilityProcessEvent<ImageGenerationResponse>

/** 3D 模型生成能力 — 合并 text-to-3d + image-to-3d */

import type {
  GenerationCapability,
  GenerationRequest,
  GenerationResponse,
  MediaInput,
  MediaItem,
  CapabilityProcessEvent,
} from './shared.js'

/** 3D 模型生成请求 */
export interface Model3DGenerationRequest extends GenerationRequest {
  prompt?: string
  /** 输入素材（参考图等） */
  inputs?: MediaInput[]
  resolution?: string
}

/** 3D 模型生成响应 */
export type Model3DGenerationResponse = GenerationResponse<MediaItem>

/** 3D 模型生成能力接口 */
export type Model3DGenerationCapability = GenerationCapability<Model3DGenerationRequest, Model3DGenerationResponse>

/** 3D 模型生成流式事件 */
export type Model3DGenerationProcessEvent = CapabilityProcessEvent<Model3DGenerationResponse>

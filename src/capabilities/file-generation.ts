/** 文件生成能力 — 统一入口（PPT/PSD/Excel/PDF 等） */

import type {
  GenerationCapability,
  GenerationRequest,
  GenerationResponse,
  MediaInput,
  CapabilityProcessEvent,
} from './shared.js'

/** 文件输出项 */
export interface FileItem {
  filename: string
  mimeType: string
  data: Buffer
  size: number
}

/** 文件生成请求 */
export interface FileGenerationRequest extends GenerationRequest {
  prompt: string
  /** 输入素材（参考图等） */
  inputs?: MediaInput[]
  /** 文件类型 */
  fileType?: 'ppt' | 'psd' | 'docx' | 'xlsx' | 'pdf' | string
  /** 强制使用特定 provider（默认 auto） */
  provider?: 'chatgpt' | 'auto'
}

/** 文件生成响应 */
export type FileGenerationResponse = GenerationResponse<FileItem>

/** 文件生成能力接口 */
export type FileGenerationCapability = GenerationCapability<FileGenerationRequest, FileGenerationResponse>

/** 文件生成流式事件 */
export type FileGenerationProcessEvent = CapabilityProcessEvent<FileGenerationResponse>

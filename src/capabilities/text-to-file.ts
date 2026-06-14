import type { TaskHandle } from '../core/task.js'
import type { ImageInput } from './shared.js'

/** 文件类型 */
export type FileType = 'ppt' | 'psd' | 'docx' | 'xlsx' | 'pdf' | string

/** 文生文件能力接口 */
export interface TextToFileCapability {
  /** 流式生成文件（ChatGPT 仅支持流式） */
  generateStream(req: TextToFileRequest): AsyncIterable<FileProcessEvent>
  /** 异步提交生成任务 */
  submit(req: TextToFileRequest): Promise<TaskHandle<FileResponse>>
}

/** 文生文件请求 */
export interface TextToFileRequest {
  prompt: string
  fileType: FileType
  images?: ImageInput[]
  model?: string
  options?: Record<string, unknown>
  async?: boolean
  /** 单次请求超时（毫秒），覆盖 Provider 级默认值 */
  timeoutMs?: number
}

/** 文生文件响应 */
export interface FileResponse {
  id: string
  files: FileItem[]
  model: string
}

/** 文件项 */
export interface FileItem {
  data: Buffer
  name: string
  mimeType: string
  size: number
}

/** 文件生成过程事件 */
export type FileProcessEvent =
  | { type: 'progress'; stage: string; progress?: number; message?: string; conversationId?: string }
  | { type: 'result'; data: FileResponse }

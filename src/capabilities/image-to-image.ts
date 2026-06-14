import type { TaskHandle } from '../core/task.js'
import type { ImageInput, ImageItem, ImageUsage } from './shared.js'

/** 图生图能力接口 */
export interface ImageToImageCapability {
  /** 流式编辑图片（ChatGPT 仅支持流式） */
  editStream(req: ImageToImageRequest): AsyncIterable<ImageToImageProcessEvent>
  /** 异步提交编辑任务 */
  submit(req: ImageToImageRequest): Promise<TaskHandle<ImageToImageResponse>>
}

/** 图生图请求 */
export interface ImageToImageRequest {
  prompt: string
  images: ImageInput[]
  model?: string
  size?: string
  quality?: string
  n?: number
  responseFormat?: 'b64_json' | 'url'
  async?: boolean
  /** 单次请求超时（毫秒），覆盖 Provider 级默认值 */
  timeoutMs?: number
}

/** 图生图响应 */
export interface ImageToImageResponse {
  id: string
  images: ImageItem[]
  created: number
  model: string
  usage?: ImageUsage
}

/** 图片编辑过程事件 */
export type ImageToImageProcessEvent =
  | { type: 'progress'; stage: string; progress?: number; message?: string; conversationId?: string }
  | { type: 'result'; data: ImageToImageResponse }

import type { TaskHandle } from '../core/task.js'
import type { ImageItem, ImageUsage } from './shared.js'

/** 文生图能力接口 */
export interface TextToImageCapability {
  /** 流式生成图片（ChatGPT 仅支持流式） */
  generateStream(req: TextToImageRequest): AsyncIterable<TextToImageProcessEvent>
  /** 异步提交生成任务 */
  submit(req: TextToImageRequest): Promise<TaskHandle<TextToImageResponse>>
}

/** 文生图请求 */
export interface TextToImageRequest {
  prompt: string
  model?: string
  size?: string
  quality?: string
  n?: number
  responseFormat?: 'b64_json' | 'url'
  style?: string
  async?: boolean
  /** 单次请求超时（毫秒），覆盖 Provider 级默认值 */
  timeoutMs?: number
}

/** 文生图响应 */
export interface TextToImageResponse {
  id: string
  images: ImageItem[]
  created: number
  model: string
  usage?: ImageUsage
}

/** 图片生成过程事件 */
export type TextToImageProcessEvent =
  | { type: 'progress'; stage: string; progress?: number; message?: string; conversationId?: string }
  | { type: 'result'; data: TextToImageResponse }

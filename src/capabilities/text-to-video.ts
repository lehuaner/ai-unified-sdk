import type { TaskHandle } from '../core/task.js'

/** 文生视频能力接口 */
export interface TextToVideoCapability {
  /** 同步生成视频 */
  generate(req: TextToVideoRequest): Promise<VideoResponse>
  /** 流式生成视频 */
  generateStream(req: TextToVideoRequest): AsyncIterable<VideoProcessEvent>
  /** 异步提交生成任务 */
  submit(req: TextToVideoRequest): Promise<TaskHandle<VideoResponse>>
}

/** 文生视频请求 */
export interface TextToVideoRequest {
  prompt: string
  model?: string
  duration?: number
  resolution?: string
  aspectRatio?: string
  fps?: number
  async?: boolean
}

/** 视频响应 */
export interface VideoResponse {
  id: string
  videos: VideoItem[]
  created: number
  model: string
}

/** 视频项 */
export interface VideoItem {
  url?: string
  data?: Buffer
  mimeType: string
  duration?: number
  resolution?: string
}

/** 视频生成过程事件 */
export type VideoProcessEvent =
  | { type: 'progress'; stage: string; progress?: number; message?: string; conversationId?: string }
  | { type: 'result'; data: VideoResponse }

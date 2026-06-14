import type { TaskHandle } from '../core/task.js'
import type { ImageInput } from './shared.js'
import type { VideoResponse, VideoProcessEvent } from './text-to-video.js'

/** 图生视频能力接口 */
export interface ImageToVideoCapability {
  /** 同步生成视频 */
  generate(req: ImageToVideoRequest): Promise<VideoResponse>
  /** 流式生成视频 */
  generateStream(req: ImageToVideoRequest): AsyncIterable<VideoProcessEvent>
  /** 异步提交生成任务 */
  submit(req: ImageToVideoRequest): Promise<TaskHandle<VideoResponse>>
}

/** 图生视频请求 */
export interface ImageToVideoRequest {
  prompt: string
  images: ImageInput[]
  model?: string
  duration?: number
  resolution?: string
  aspectRatio?: string
  async?: boolean
}

/** RunningHub 图生视频能力适配 */

import type { RHClient } from '../client.js'
import type { RHModel } from '../modules/model.js'
import type {
  ImageToVideoCapability,
  ImageToVideoRequest,
} from '../../../capabilities/index.js'
import type { VideoProcessEvent } from '../../../capabilities/text-to-video.js'
import type { TaskHandle } from '../../../core/task.js'

export class RHImageToVideo implements ImageToVideoCapability {
  constructor(
    private client: RHClient,
    private model: RHModel,
  ) {}

  /** 同步生成视频 */
  async generate(req: ImageToVideoRequest): Promise<{ id: string; videos: Array<{ url?: string; mimeType: string }>; created: number; model: string }> {
    const modelName = this.resolveModel(req.model)
    this.client.logger.log('info', 'Image-to-video (sync)', {
      model: modelName,
      prompt: req.prompt?.slice(0, 50),
    })

    const params: Record<string, unknown> = {
      prompt: req.prompt,
      ...this.extractImageParams(req),
    }
    if (req.duration) params.duration = req.duration
    if (req.resolution) params.resolution = req.resolution

    const task = await this.model.run(modelName, params)
    const result = await this.model.waitForTask(task.taskId)

    return {
      id: task.taskId,
      videos: (result.results ?? []).map(r => ({
        url: r.url,
        mimeType: r.outputType || 'video/mp4',
      })),
      created: Date.now(),
      model: modelName,
    }
  }

  /** 流式生成视频 */
  async *generateStream(req: ImageToVideoRequest): AsyncIterable<VideoProcessEvent> {
    const modelName = this.resolveModel(req.model)
    this.client.logger.log('info', 'Image-to-video (stream)', {
      model: modelName,
    })

    const params: Record<string, unknown> = {
      prompt: req.prompt,
      ...this.extractImageParams(req),
    }
    if (req.duration) params.duration = req.duration
    if (req.resolution) params.resolution = req.resolution

    yield { type: 'progress', stage: 'submitting', progress: 0 }

    const task = await this.model.run(modelName, params)
    yield { type: 'progress', stage: 'submitted', progress: 10, conversationId: task.taskId }

    const result = await this.model.waitForTask(task.taskId, {
      onProgress: (_status, _elapsed) => {
        // 通过事件通知进度
      },
    })

    yield {
      type: 'result',
      data: {
        id: task.taskId,
        videos: (result.results ?? []).map(r => ({
          url: r.url,
          mimeType: r.outputType || 'video/mp4',
        })),
        created: Date.now(),
        model: modelName,
      },
    }
  }

  /** 异步提交生成任务 */
  async submit(req: ImageToVideoRequest): Promise<TaskHandle<{ id: string; videos: Array<{ url?: string; mimeType: string }>; created: number; model: string }>> {
    const modelName = this.resolveModel(req.model)
    this.client.logger.log('info', 'Image-to-video (submit)', { model: modelName })

    const params: Record<string, unknown> = {
      prompt: req.prompt,
      ...this.extractImageParams(req),
    }
    if (req.duration) params.duration = req.duration
    if (req.resolution) params.resolution = req.resolution

    const task = await this.model.run(modelName, params)

    return this.createTaskHandle(task.taskId, modelName)
  }

  private resolveModel(model?: string): string {
    // 尝试直接匹配，或使用默认的 i2v 模型
    if (model && this.model.getModel(model)) return model
    return 'omni-i2v-v3-1-pro' // 默认使用全能视频V3.1 Pro
  }

  private extractImageParams(req: ImageToVideoRequest): Record<string, unknown> {
    const params: Record<string, unknown> = {}
    if (req.images?.length) {
      // 从 ImageInput 中提取 URL
      const firstImage = req.images[0]
      if (typeof firstImage.data === 'string' && firstImage.data.startsWith('http')) {
        params.imageUrl = firstImage.data
      }
    }
    return params
  }

  private createTaskHandle(taskId: string, model: string): TaskHandle<{ id: string; videos: Array<{ url?: string; mimeType: string }>; created: number; model: string }> {
    const meta = {
      taskId,
      type: 'image-to-video' as const,
      status: 'processing' as const,
      provider: 'runninghub',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }

    return {
      meta,
      getStatus: async () => {
        const result = await this.model.queryTask(taskId)
        return {
          ...meta,
          status: result.status === 'SUCCESS' ? 'success' : result.status === 'FAILED' ? 'failed' : 'processing',
          updatedAt: Date.now(),
          error: result.errorMessage,
        }
      },
      cancel: async () => {
        this.client.logger.log('info', 'Cancelling image-to-video task', { taskId })
        // RunningHub 没有直接取消标准模型任务的接口
      },
      wait: async (timeoutMs?: number) => {
        const result = await this.model.waitForTask(taskId, {
          timeout: timeoutMs ? timeoutMs / 1000 : undefined,
        })
        return {
          id: taskId,
          videos: (result.results ?? []).map(r => ({
            url: r.url,
            mimeType: r.outputType || 'video/mp4',
          })),
          created: Date.now(),
          model,
        }
      },
      retry: async () => {
        throw new Error('RunningHub 标准模型 API 不支持任务重试')
      },
    }
  }
}

/** RunningHub 图生图能力适配 */

import type { RHClient } from '../client.js'
import type { RHModel } from '../modules/model.js'
import type {
  ImageToImageCapability,
  ImageToImageRequest,
  ImageToImageResponse,
} from '../../../capabilities/index.js'
import type { TaskHandle } from '../../../core/task.js'
import type { ImageItem } from '../../../capabilities/shared.js'

// 使用 TextToImageProcessEvent 作为通用图片处理事件类型
type ImageProcessEvent =
  | { type: 'progress'; stage: string; progress?: number; message?: string; conversationId?: string }
  | { type: 'result'; data: ImageToImageResponse }

export class RHImageToImage implements ImageToImageCapability {
  constructor(
    private client: RHClient,
    private model: RHModel,
  ) {}

  /** 流式图生图 */
  async *editStream(req: ImageToImageRequest): AsyncIterable<ImageProcessEvent> {
    const modelName = this.resolveModel(req.model)
    this.client.logger.log('info', 'Image-to-image (stream)', {
      model: modelName,
      prompt: req.prompt?.slice(0, 50),
      imageCount: req.images.length,
    })

    const params: Record<string, unknown> = { prompt: req.prompt }
    if (req.images?.length) {
      const firstImage = req.images[0]
      if (typeof firstImage.data === 'string' && firstImage.data.startsWith('http')) {
        params.imageUrl = firstImage.data
      }
    }

    yield { type: 'progress', stage: 'submitting', progress: 0 }

    const task = await this.model.run(modelName, params)
    yield { type: 'progress', stage: 'submitted', progress: 10, conversationId: task.taskId }

    const result = await this.model.waitForTask(task.taskId)

    const images: ImageItem[] = (result.results ?? []).map(r => ({ url: r.url }))

    yield {
      type: 'result',
      data: {
        id: task.taskId,
        images,
        created: Date.now(),
        model: modelName,
      },
    }
  }

  /** 异步提交图生图任务 */
  async submit(req: ImageToImageRequest): Promise<TaskHandle<ImageToImageResponse>> {
    const modelName = this.resolveModel(req.model)
    this.client.logger.log('info', 'Image-to-image (submit)', { model: modelName })

    const params: Record<string, unknown> = { prompt: req.prompt }
    if (req.images?.length) {
      const firstImage = req.images[0]
      if (typeof firstImage.data === 'string' && firstImage.data.startsWith('http')) {
        params.imageUrl = firstImage.data
      }
    }

    const task = await this.model.run(modelName, params)

    return {
      meta: {
        taskId: task.taskId,
        type: 'image-to-image',
        status: 'processing',
        provider: 'runninghub',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
      getStatus: async () => {
        const result = await this.model.queryTask(task.taskId)
        return {
          taskId: task.taskId,
          type: 'image-to-image' as const,
          status: result.status === 'SUCCESS' ? 'success' : result.status === 'FAILED' ? 'failed' : 'processing',
          provider: 'runninghub',
          createdAt: Date.now(),
          updatedAt: Date.now(),
        }
      },
      cancel: async () => {},
      wait: async (timeoutMs?: number) => {
        const result = await this.model.waitForTask(task.taskId, {
          timeout: timeoutMs ? timeoutMs / 1000 : undefined,
        })
        const images: ImageItem[] = (result.results ?? []).map(r => ({ url: r.url }))
        return {
          id: task.taskId,
          images,
          created: Date.now(),
          model: modelName,
        }
      },
      retry: async () => { throw new Error('不支持重试') },
    }
  }

  private resolveModel(model?: string): string {
    if (model && this.model.getModel(model)) return model
    return 'seedream-v5-lite-i2i' // 默认 Seedream V5 Lite 图生图
  }
}

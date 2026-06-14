/** RunningHub 文生图能力适配 */

import type { RHClient } from '../client.js'
import type { RHModel } from '../modules/model.js'
import type {
  TextToImageCapability,
  TextToImageRequest,
  TextToImageResponse,
  TextToImageProcessEvent,
} from '../../../capabilities/index.js'
import type { TaskHandle } from '../../../core/task.js'
import type { ImageItem } from '../../../capabilities/shared.js'

export class RHTextToImage implements TextToImageCapability {
  constructor(
    private client: RHClient,
    private model: RHModel,
  ) {}

  /** 流式生成图片 */
  async *generateStream(req: TextToImageRequest): AsyncIterable<TextToImageProcessEvent> {
    const modelName = this.resolveModel(req.model)
    this.client.logger.log('info', 'Text-to-image (stream)', {
      model: modelName,
      prompt: req.prompt?.slice(0, 50),
    })

    const params: Record<string, unknown> = { prompt: req.prompt }
    if (req.size) {
      const [w, h] = req.size.split('x').map(Number)
      if (w) params.width = w
      if (h) params.height = h
    }

    yield { type: 'progress', stage: 'submitting', progress: 0 }

    const task = await this.model.run(modelName, params)
    yield { type: 'progress', stage: 'submitted', progress: 10, conversationId: task.taskId }

    const result = await this.model.waitForTask(task.taskId)

    const images: ImageItem[] = (result.results ?? []).map(r => ({
      url: r.url,
    }))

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

  /** 异步提交生成任务 */
  async submit(req: TextToImageRequest): Promise<TaskHandle<TextToImageResponse>> {
    const modelName = this.resolveModel(req.model)
    this.client.logger.log('info', 'Text-to-image (submit)', { model: modelName })

    const params: Record<string, unknown> = { prompt: req.prompt }
    if (req.size) {
      const [w, h] = req.size.split('x').map(Number)
      if (w) params.width = w
      if (h) params.height = h
    }

    const task = await this.model.run(modelName, params)

    return {
      meta: {
        taskId: task.taskId,
        type: 'text-to-image',
        status: 'processing',
        provider: 'runninghub',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
      getStatus: async () => {
        const result = await this.model.queryTask(task.taskId)
        return {
          taskId: task.taskId,
          type: 'text-to-image' as const,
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
    return 'rhart-x-official-t2i' // 默认全能图片X官方稳定版
  }
}

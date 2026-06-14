/** RunningHub 文生视频能力适配 */

import type { RHClient } from '../client.js'
import type { RHModel } from '../modules/model.js'
import type {
  TextToVideoCapability,
  TextToVideoRequest,
  VideoResponse,
  VideoProcessEvent,
} from '../../../capabilities/index.js'
import type { TaskHandle } from '../../../core/task.js'

export class RHTextToVideo implements TextToVideoCapability {
  constructor(
    private client: RHClient,
    private model: RHModel,
  ) {}

  /** 同步生成视频 */
  async generate(req: TextToVideoRequest): Promise<VideoResponse> {
    const modelName = this.resolveModel(req.model)
    this.client.logger.log('info', 'Text-to-video (sync)', {
      model: modelName,
      prompt: req.prompt?.slice(0, 50),
    })

    const params: Record<string, unknown> = { prompt: req.prompt }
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
  async *generateStream(req: TextToVideoRequest): AsyncIterable<VideoProcessEvent> {
    const modelName = this.resolveModel(req.model)
    this.client.logger.log('info', 'Text-to-video (stream)', { model: modelName })

    const params: Record<string, unknown> = { prompt: req.prompt }
    if (req.duration) params.duration = req.duration
    if (req.resolution) params.resolution = req.resolution

    yield { type: 'progress', stage: 'submitting', progress: 0 }

    const task = await this.model.run(modelName, params)
    yield { type: 'progress', stage: 'submitted', progress: 10, conversationId: task.taskId }

    const result = await this.model.waitForTask(task.taskId)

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
  async submit(req: TextToVideoRequest): Promise<TaskHandle<VideoResponse>> {
    const modelName = this.resolveModel(req.model)
    this.client.logger.log('info', 'Text-to-video (submit)', { model: modelName })

    const params: Record<string, unknown> = { prompt: req.prompt }
    if (req.duration) params.duration = req.duration
    if (req.resolution) params.resolution = req.resolution

    const task = await this.model.run(modelName, params)

    return {
      meta: {
        taskId: task.taskId,
        type: 'text-to-video',
        status: 'processing',
        provider: 'runninghub',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
      getStatus: async () => {
        const result = await this.model.queryTask(task.taskId)
        return {
          taskId: task.taskId,
          type: 'text-to-video' as const,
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
        return {
          id: task.taskId,
          videos: (result.results ?? []).map(r => ({
            url: r.url,
            mimeType: r.outputType || 'video/mp4',
          })),
          created: Date.now(),
          model: modelName,
        }
      },
      retry: async () => { throw new Error('不支持重试') },
    }
  }

  private resolveModel(model?: string): string {
    if (model && this.model.getModel(model)) return model
    return 'omni-t2v-s-pro' // 默认全能视频S文生视频Pro
  }
}

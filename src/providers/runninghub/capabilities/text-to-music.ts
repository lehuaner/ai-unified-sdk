/** RunningHub 文生音乐能力适配 */

import type { RHClient } from '../client.js'
import type { RHModel } from '../modules/model.js'
import type { TaskHandle } from '../../../core/task.js'

export interface MusicResponse {
  id: string
  music: Array<{ url?: string; mimeType: string }>
  created: number
  model: string
}

export interface MusicProcessEvent {
  type: 'progress' | 'result'
  stage?: string
  progress?: number
  conversationId?: string
  data?: MusicResponse
}

export interface TextToMusicCapability {
  generate(req: TextToMusicRequest): Promise<MusicResponse>
  generateStream(req: TextToMusicRequest): AsyncIterable<MusicProcessEvent>
  submit(req: TextToMusicRequest): Promise<TaskHandle<MusicResponse>>
}

export interface TextToMusicRequest {
  title?: string
  description?: string
  lyrics?: string
  prompt?: string
  model?: string
  instrumental?: boolean
  async?: boolean
  timeoutMs?: number
}

export class RHTextToMusic implements TextToMusicCapability {
  constructor(
    private client: RHClient,
    private model: RHModel,
  ) {}

  /** 同步生成音乐 */
  async generate(req: TextToMusicRequest): Promise<MusicResponse> {
    const modelName = this.resolveModel(req.model)
    this.client.logger.log('info', 'Text-to-music (sync)', {
      model: modelName,
      title: req.title,
    })

    const params: Record<string, unknown> = {}
    if (req.title) params.title = req.title
    if (req.description) params.description = req.description
    if (req.lyrics) params.lyrics = req.lyrics
    if (req.instrumental !== undefined) params.make_instrumental = req.instrumental

    const task = await this.model.run(modelName, params)
    const result = await this.model.waitForTask(task.taskId)

    return {
      id: task.taskId,
      music: (result.results ?? []).map(r => ({
        url: r.url,
        mimeType: r.outputType || 'audio/mpeg',
      })),
      created: Date.now(),
      model: modelName,
    }
  }

  /** 流式生成音乐 */
  async *generateStream(req: TextToMusicRequest): AsyncIterable<MusicProcessEvent> {
    const modelName = this.resolveModel(req.model)
    this.client.logger.log('info', 'Text-to-music (stream)', { model: modelName })

    const params: Record<string, unknown> = {}
    if (req.title) params.title = req.title
    if (req.description) params.description = req.description
    if (req.lyrics) params.lyrics = req.lyrics
    if (req.instrumental !== undefined) params.make_instrumental = req.instrumental

    yield { type: 'progress', stage: 'submitting', progress: 0 }

    const task = await this.model.run(modelName, params)
    yield { type: 'progress', stage: 'submitted', progress: 10, conversationId: task.taskId }

    const result = await this.model.waitForTask(task.taskId)

    yield {
      type: 'result',
      data: {
        id: task.taskId,
        music: (result.results ?? []).map(r => ({
          url: r.url,
          mimeType: r.outputType || 'audio/mpeg',
        })),
        created: Date.now(),
        model: modelName,
      },
    }
  }

  /** 异步提交音乐生成任务 */
  async submit(req: TextToMusicRequest): Promise<TaskHandle<MusicResponse>> {
    const modelName = this.resolveModel(req.model)
    this.client.logger.log('info', 'Text-to-music (submit)', { model: modelName })

    const params: Record<string, unknown> = {}
    if (req.title) params.title = req.title
    if (req.description) params.description = req.description
    if (req.lyrics) params.lyrics = req.lyrics
    if (req.instrumental !== undefined) params.make_instrumental = req.instrumental

    const task = await this.model.run(modelName, params)

    return {
      meta: {
        taskId: task.taskId,
        type: 'text-to-file',
        status: 'processing',
        provider: 'runninghub',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
      getStatus: async () => {
        const result = await this.model.queryTask(task.taskId)
        return {
          taskId: task.taskId,
          type: 'text-to-file' as const,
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
          music: (result.results ?? []).map(r => ({
            url: r.url,
            mimeType: r.outputType || 'audio/mpeg',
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
    return 'suno-single-v5' // 默认 Suno Single V5
  }
}

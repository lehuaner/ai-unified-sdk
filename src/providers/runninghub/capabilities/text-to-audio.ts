/** RunningHub 文生音频/TTS 能力适配 */

import type { RHClient } from '../client.js'
import type { RHModel } from '../modules/model.js'
import type { TaskHandle } from '../../../core/task.js'

export interface AudioResponse {
  id: string
  audio: Array<{ url?: string; mimeType: string }>
  created: number
  model: string
}

export interface AudioProcessEvent {
  type: 'progress' | 'result'
  stage?: string
  progress?: number
  conversationId?: string
  data?: AudioResponse
}

export interface TextToAudioCapability {
  generate(req: TextToAudioRequest): Promise<AudioResponse>
  generateStream(req: TextToAudioRequest): AsyncIterable<AudioProcessEvent>
  submit(req: TextToAudioRequest): Promise<TaskHandle<AudioResponse>>
}

export interface TextToAudioRequest {
  prompt: string
  model?: string
  voiceId?: string
  speed?: number
  volume?: number
  pitch?: number
  emotion?: string
  async?: boolean
  timeoutMs?: number
}

export class RHTextToAudio implements TextToAudioCapability {
  constructor(
    private client: RHClient,
    private model: RHModel,
  ) {}

  /** 同步生成音频 */
  async generate(req: TextToAudioRequest): Promise<AudioResponse> {
    const modelName = this.resolveModel(req.model)
    this.client.logger.log('info', 'Text-to-audio (sync)', {
      model: modelName,
      text: req.prompt?.slice(0, 50),
    })

    const params: Record<string, unknown> = { text: req.prompt }
    if (req.voiceId) params.voice_id = req.voiceId
    if (req.speed) params.speed = req.speed
    if (req.volume) params.volume = req.volume
    if (req.pitch) params.pitch = req.pitch
    if (req.emotion) params.emotion = req.emotion

    const task = await this.model.run(modelName, params)
    const result = await this.model.waitForTask(task.taskId)

    return {
      id: task.taskId,
      audio: (result.results ?? []).map(r => ({
        url: r.url,
        mimeType: r.outputType || 'audio/mpeg',
      })),
      created: Date.now(),
      model: modelName,
    }
  }

  /** 流式生成音频 */
  async *generateStream(req: TextToAudioRequest): AsyncIterable<AudioProcessEvent> {
    const modelName = this.resolveModel(req.model)
    this.client.logger.log('info', 'Text-to-audio (stream)', { model: modelName })

    const params: Record<string, unknown> = { text: req.prompt }
    if (req.voiceId) params.voice_id = req.voiceId
    if (req.speed) params.speed = req.speed

    yield { type: 'progress', stage: 'submitting', progress: 0 }

    const task = await this.model.run(modelName, params)
    yield { type: 'progress', stage: 'submitted', progress: 10, conversationId: task.taskId }

    const result = await this.model.waitForTask(task.taskId)

    yield {
      type: 'result',
      data: {
        id: task.taskId,
        audio: (result.results ?? []).map(r => ({
          url: r.url,
          mimeType: r.outputType || 'audio/mpeg',
        })),
        created: Date.now(),
        model: modelName,
      },
    }
  }

  /** 异步提交音频生成任务 */
  async submit(req: TextToAudioRequest): Promise<TaskHandle<AudioResponse>> {
    const modelName = this.resolveModel(req.model)
    this.client.logger.log('info', 'Text-to-audio (submit)', { model: modelName })

    const params: Record<string, unknown> = { text: req.prompt }
    if (req.voiceId) params.voice_id = req.voiceId
    if (req.speed) params.speed = req.speed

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
          audio: (result.results ?? []).map(r => ({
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
    return 'minimax-speech-2-8-turbo' // 默认 MiniMax Speech 2.8 Turbo
  }
}

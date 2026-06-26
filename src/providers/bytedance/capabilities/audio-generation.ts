import type {
  AudioGenerationCapability,
  AudioGenerationRequest,
  AudioGenerationResponse,
  AudioGenerationProcessEvent,
} from '../../../capabilities/audio-generation.js'
import type { MediaItem } from '../../../capabilities/shared.js'
import type { TaskHandle } from '../../../core/task.js'
import { createTaskHandle } from '../../../core/task.js'
import { InvalidRequestError } from '../../../core/errors.js'
import { newUuid } from '../../../utils/uuid.js'
import type { ByteDanceClient } from '../client.js'

export class ByteDanceAudioGeneration implements AudioGenerationCapability {
  constructor(private client: ByteDanceClient) {}

  private mapResult(data: any): MediaItem[] {
    // TTS response format varies, extract audio URL
    const url = data?.audio_url || data?.data?.audio_url
    if (!url) return []
    return [{ url, mimeType: 'audio/mp3' }]
  }

  async generate(req: AudioGenerationRequest): Promise<AudioGenerationResponse> {
    if (!req.prompt) {
      throw new InvalidRequestError({ message: 'TTS 需要 prompt（文本内容）', provider: 'bytedance', capability: 'audio-generation' })
    }

    const body = {
      text: req.prompt,
      voice_id: req.voiceId ?? '',
      speed: req.speed ?? 1.0,
      volume: req.volume ?? 1.0,
      pitch: req.pitch ?? 0,
      http_common_info: { aid: this.client.getAppId() },
    }

    const result = await this.client.post<{ data?: any }>('/mweb/v1/tts_generate', body)
    return {
      id: newUuid(),
      created: Date.now(),
      model: 'tts',
      items: this.mapResult(result.data),
    }
  }

  async *generateStream(req: AudioGenerationRequest): AsyncIterable<AudioGenerationProcessEvent> {
    yield { type: 'progress', stage: 'submitting', progress: 0 }
    yield { type: 'progress', stage: 'processing', progress: 50 }
    const result = await this.generate(req)
    yield { type: 'progress', stage: 'completed', progress: 100 }
    yield { type: 'result', data: result }
  }

  async submit(req: AudioGenerationRequest): Promise<TaskHandle<AudioGenerationResponse>> {
    return createTaskHandle({
      taskId: newUuid(),
      type: 'audio-generation',
      provider: 'bytedance',
      run: () => this.generate(req),
    })
  }
}

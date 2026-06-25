/** RunningHub 音频生成能力适配 — 合并 video-to-audio + text-to-audio + text-to-music */

import type { RHClient } from '../client.js'
import type { RHModel } from '../modules/model.js'
import { RHBaseCapability, type RHCapabilitySpec } from '../base-capability.js'
import type {
  AudioGenerationCapability,
  AudioGenerationRequest,
  AudioGenerationResponse,
  AudioGenerationProcessEvent,
  AudioOperationType,
} from '../../../capabilities/index.js'
import type { MediaInput, MediaItem } from '../../../capabilities/shared.js'

export class RHAudioGeneration
  extends RHBaseCapability<AudioGenerationRequest, AudioGenerationResponse, AudioGenerationProcessEvent>
  implements AudioGenerationCapability
{
  constructor(client: RHClient, model: RHModel) {
    super(client, model, RHAudioGeneration.spec)
  }

  /** operation -> 模型 category 关键词映射 */
  private static readonly OPERATION_CATEGORY_MAP: Record<AudioOperationType, string> = {
    'extract': 'video-to-audio',
    'generate': 'text-to-audio',
    'compose': 'text-to-music',
  }

  static spec: RHCapabilitySpec<AudioGenerationRequest, AudioGenerationResponse> = {
    type: 'audio-generation',
    category: 'audio',
    label: 'Audio-generation',
    buildParams: (req) => {
      const params: Record<string, unknown> = { ...req.extra }
      const operation = req.operation ?? 'generate'

      // 视频输入 -> videoUrl(extract 操作使用)
      const inputs: MediaInput[] = req.inputs ?? []
      const videoUrls = inputs
        .filter((i) => i.type === 'video')
        .map((i) => i.url)
        .filter((u): u is string => typeof u === 'string')

      if (operation === 'extract') {
        // video-to-audio
        if (videoUrls.length === 1) {
          params.videoUrl = videoUrls[0]
        } else if (videoUrls.length > 1) {
          params.videoUrls = videoUrls
        }
      } else if (operation === 'generate') {
        // text-to-audio / TTS:prompt -> text
        if (req.prompt) params.text = req.prompt
        if (req.voiceId) params.voice_id = req.voiceId
        if (req.speed) params.speed = req.speed
        if (req.volume) params.volume = req.volume
        if (req.pitch) params.pitch = req.pitch
        if (req.emotion) params.emotion = req.emotion
      } else if (operation === 'compose') {
        // text-to-music
        if (req.title) params.title = req.title
        if (req.description) params.description = req.description
        if (req.lyrics) params.lyrics = req.lyrics
        if (req.instrumental !== undefined) params.make_instrumental = req.instrumental
      }

      return params
    },
    mapResult: (taskId, results, modelName) => ({
      id: taskId,
      created: Date.now(),
      model: modelName,
      items: (results ?? []).map<MediaItem>((r) => ({
        url: r.url,
        mimeType: r.outputType || 'audio/mpeg',
      })),
    }),
  }

  /** 按 operation 映射到 category 关键词查找模型 */
  protected override async resolveModel(req: AudioGenerationRequest): Promise<string> {
    if (req.model) {
      const info = await this.model.getModel(req.model)
      if (info) return req.model
    }

    const operation = req.operation ?? 'generate'
    const keyword = RHAudioGeneration.OPERATION_CATEGORY_MAP[operation]
    const models = await this.model.list()
    for (const [name, info] of Object.entries(models)) {
      if (info.category.includes(keyword)) return name
    }

    throw new Error(`未找到 ${operation} 类型的可用模型`)
  }
}

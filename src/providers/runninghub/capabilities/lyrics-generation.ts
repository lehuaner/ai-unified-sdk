/** RunningHub 歌词生成能力适配 — 由 text-to-lyrics 重命名合并 */

import type { RHClient } from '../client.js'
import type { RHModel } from '../modules/model.js'
import { RHBaseCapability, type RHCapabilitySpec } from '../base-capability.js'
import type {
  LyricsGenerationCapability,
  LyricsGenerationRequest,
  LyricsGenerationResponse,
  LyricsGenerationProcessEvent,
  LyricsItem,
} from '../../../capabilities/index.js'

export class RHLyricsGeneration
  extends RHBaseCapability<LyricsGenerationRequest, LyricsGenerationResponse, LyricsGenerationProcessEvent>
  implements LyricsGenerationCapability
{
  constructor(client: RHClient, model: RHModel) {
    super(client, model, RHLyricsGeneration.spec)
  }

  static spec: RHCapabilitySpec<LyricsGenerationRequest, LyricsGenerationResponse> = {
    type: 'lyrics-generation',
    category: 'text-to-lyrics',
    label: 'Lyrics-generation',
    buildParams: (req) => {
      const params: Record<string, unknown> = { ...req.extra }
      if (req.prompt) params.prompt = req.prompt
      return params
    },
    mapResult: (taskId, results, modelName) => {
      const items: LyricsItem[] = (results ?? []).map((r) => ({
        lyrics: r.url || '',
      }))
      return {
        id: taskId,
        created: Date.now(),
        model: modelName,
        items,
      }
    },
  }
}

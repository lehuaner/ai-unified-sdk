/** 歌词生成能力 */

import type {
  GenerationCapability,
  GenerationRequest,
  GenerationResponse,
  CapabilityProcessEvent,
} from './shared.js'

/** 歌词项 */
export interface LyricsItem {
  title?: string
  lyrics: string
  styleTags?: string[]
}

/** 歌词生成请求 */
export interface LyricsGenerationRequest extends GenerationRequest {
  prompt: string
}

/** 歌词生成响应 */
export type LyricsGenerationResponse = GenerationResponse<LyricsItem>

/** 歌词生成能力接口 */
export type LyricsGenerationCapability = GenerationCapability<LyricsGenerationRequest, LyricsGenerationResponse>

/** 歌词生成流式事件 */
export type LyricsGenerationProcessEvent = CapabilityProcessEvent<LyricsGenerationResponse>

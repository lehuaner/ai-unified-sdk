import type { ChatMessage, TextDeltaEvent } from './shared.js'

/** 文生文能力接口 */
export interface TextToTextCapability {
  /** 流式文生文 */
  stream(req: TextToTextRequest): AsyncIterable<TextDeltaEvent>
}

/** 文生文请求 */
export interface TextToTextRequest {
  messages: ChatMessage[]
  model?: string
  stream?: boolean
  systemPrompt?: string
  temperature?: number
  maxTokens?: number
  /** 单次请求超时（毫秒），覆盖 Provider 级默认值 */
  timeoutMs?: number
}

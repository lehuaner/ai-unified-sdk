import type { TextToTextCapability, TextToTextRequest } from '../../../capabilities/text-to-text.js'
import type { TextDeltaEvent } from '../../../capabilities/shared.js'
import type { ChatGPTApiClient } from '../api.js'
import { streamChatCompletion } from '../protocol/openai-v1-chat-complete.js'

/** ChatGPT 文生文能力实现 */
export class TextToTextImpl implements TextToTextCapability {
  private api: ChatGPTApiClient

  constructor(api: ChatGPTApiClient) {
    this.api = api
  }

  async *stream(req: TextToTextRequest): AsyncIterable<TextDeltaEvent> {
    yield* streamChatCompletion(this.api, req.messages, req.model)
  }
}

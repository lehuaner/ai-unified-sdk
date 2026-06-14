import type { ChatMessage, TextDeltaEvent } from '../../../capabilities/index.js'
import type { ChatGPTApiClient } from '../api.js'
import { iterConversationPayloads } from './conversation.js'
import { newUuid } from '../../../utils/uuid.js'

/** 将标准 ChatMessage 转换为 ChatGPT Web 格式 */
export function toWebMessages(messages: ChatMessage[]): Array<Record<string, unknown>> {
  return messages.map(msg => ({ role: msg.role, content: msg.content }))
}

/** 流式文生文（OpenAI 兼容格式） */
export async function* streamChatCompletion(
  api: ChatGPTApiClient,
  messages: ChatMessage[],
  model: string = 'auto',
): AsyncIterable<TextDeltaEvent> {
  const webMessages = toWebMessages(messages)
  const payloads = api.streamConversation(webMessages, model)
  const events = iterConversationPayloads(payloads)
  const id = newUuid()
  for await (const event of events) {
    if (event.type === 'conversation.progress' && event.stage === 'responding') {
      yield {
        id,
        delta: '',
        finishReason: null,
        stage: 'responding',
      }
    } else if (event.type === 'conversation.delta' && event.delta) {
      yield {
        id,
        delta: event.delta,
        finishReason: null,
      }
    } else if (event.type === 'conversation.done') {
      yield {
        id,
        delta: '',
        finishReason: 'stop',
        usage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
      }
    }
  }
}

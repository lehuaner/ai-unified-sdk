import type { ConversationCapability, ConversationRequest, ConversationResponse, ConversationMessage, ConversationOptions } from '../../../capabilities/conversation.js'
import type { TextDeltaEvent } from '../../../capabilities/shared.js'
import type { ChatGPTApiClient } from '../api.js'
import { streamChatCompletion } from '../protocol/openai-v1-chat-complete.js'
import { newUuid } from '../../../utils/uuid.js'

/** 从流式事件中收集完整文本 */
async function collectStreamText(api: ChatGPTApiClient, messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>, model?: string): Promise<{ id: string; content: string }> {
  const id = newUuid()
  const chunks: string[] = []
  for await (const event of streamChatCompletion(api, messages, model)) {
    if (event.delta) chunks.push(event.delta)
  }
  return { id, content: chunks.join('') }
}

/** ChatGPT 完整对话能力实现 */
export class ConversationImpl implements ConversationCapability {
  private api: ChatGPTApiClient
  private conversations = new Map<string, Array<{ role: 'system' | 'user' | 'assistant'; content: string }>>()

  constructor(api: ChatGPTApiClient) {
    this.api = api
  }

  async chat(req: ConversationRequest): Promise<ConversationResponse> {
    const messages = this.buildMessages(req)
    const result = await collectStreamText(this.api, messages, req.model)
    const conversationId = newUuid()
    this.conversations.set(conversationId, [...messages, { role: 'assistant', content: result.content }])
    return {
      id: result.id,
      conversationId,
      content: result.content,
      model: req.model ?? 'auto',
    }
  }

  async *chatStream(req: ConversationRequest): AsyncIterable<TextDeltaEvent> {
    const messages = this.buildMessages(req)
    yield* streamChatCompletion(this.api, messages, req.model)
  }

  async continue(conversationId: string, message: string, options?: ConversationOptions): Promise<ConversationResponse> {
    const history = this.conversations.get(conversationId) ?? []
    history.push({ role: 'user', content: message })
    const result = await collectStreamText(this.api, history, options?.model)
    history.push({ role: 'assistant', content: result.content })
    this.conversations.set(conversationId, history)
    return {
      id: result.id,
      conversationId,
      content: result.content,
      model: options?.model ?? 'auto',
    }
  }

  async *continueStream(conversationId: string, message: string, options?: ConversationOptions): AsyncIterable<TextDeltaEvent> {
    const history = this.conversations.get(conversationId) ?? []
    history.push({ role: 'user', content: message })
    yield* streamChatCompletion(this.api, history, options?.model)
  }

  async getMessages(conversationId: string): Promise<ConversationMessage[]> {
    const history = this.conversations.get(conversationId) ?? []
    return history.map((msg, i) => ({
      id: `${conversationId}-${i}`,
      role: msg.role,
      content: msg.content,
      createdAt: Date.now(),
    }))
  }

  async deleteConversation(conversationId: string): Promise<void> {
    this.conversations.delete(conversationId)
  }

  private buildMessages(req: ConversationRequest): Array<{ role: 'system' | 'user' | 'assistant'; content: string }> {
    const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = []
    if (req.systemPrompt) messages.push({ role: 'system', content: req.systemPrompt })
    messages.push({ role: 'user', content: req.message })
    return messages
  }
}

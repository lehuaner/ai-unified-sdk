import type { ImageInput, TokenUsage, Attachment, TextDeltaEvent } from './shared.js'

/** 完整对话能力接口 */
export interface ConversationCapability {
  /** 非流式对话 */
  chat(req: ConversationRequest): Promise<ConversationResponse>
  /** 流式对话 */
  chatStream(req: ConversationRequest): AsyncIterable<TextDeltaEvent>
  /** 继续对话（非流式） */
  continue(conversationId: string, message: string, options?: ConversationOptions): Promise<ConversationResponse>
  /** 继续对话（流式） */
  continueStream(conversationId: string, message: string, options?: ConversationOptions): AsyncIterable<TextDeltaEvent>
  /** 获取对话消息列表 */
  getMessages(conversationId: string): Promise<ConversationMessage[]>
  /** 删除对话 */
  deleteConversation(conversationId: string): Promise<void>
}

/** 对话请求 */
export interface ConversationRequest {
  message: string
  model?: string
  systemPrompt?: string
  images?: ImageInput[]
  stream?: boolean
}

/** 对话选项 */
export interface ConversationOptions {
  model?: string
  images?: ImageInput[]
}

/** 对话响应 */
export interface ConversationResponse {
  id: string
  conversationId: string
  content: string
  model: string
  usage?: TokenUsage
}

/** 对话消息 */
export interface ConversationMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  createdAt: number
  attachments?: Attachment[]
}

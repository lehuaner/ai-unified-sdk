/** ChatGPT 对话能力接口（纯文本对话 + 搜索） */

import type { ChatMessage } from './shared.js'
import type { TaskHandle } from '../core/task.js'

// ── Token 用量 ──

/** Token 用量 */
export interface TokenUsage {
  promptTokens: number
  completionTokens: number
  totalTokens: number
}

// ── 流式事件 ──

/** 文本增量事件 */
export interface ChatTextEvent {
  type: 'text'
  id: string
  delta: string
  finishReason: string | null
}

/** 进度事件 */
export interface ChatProgressEvent {
  type: 'progress'
  stage: string
  message?: string
  conversationId?: string
  progress?: number
}

/** 完成事件 */
export interface ChatDoneEvent {
  type: 'done'
  conversationId: string
  usage?: TokenUsage
}

/** 搜索来源事件 */
export interface ChatSourceEvent {
  type: 'source'
  id: string
  title: string
  url: string
  snippet?: string
}

/** 对话流事件 */
export type ChatStreamEvent =
  | ChatTextEvent
  | ChatSourceEvent
  | ChatProgressEvent
  | ChatDoneEvent

// ── 请求/响应 ──

/** 对话请求 */
export interface ChatRequest {
  messages: ChatMessage[]
  model?: string
  systemPrompt?: string
  /** 启用联网搜索 */
  search?: boolean
  stream?: boolean
  timeoutMs?: number
}

/** 对话响应（非流式） */
export interface ChatResponse {
  id: string
  conversationId: string
  model: string
  text: string
  sources: ChatSourceEvent[]
  usage?: TokenUsage
}

// ── 能力接口 ──

/** 对话能力接口（文本对话 + 搜索） */
export interface ChatCapability {
  sendStream(req: ChatRequest): AsyncIterable<ChatStreamEvent>
  send(req: ChatRequest): Promise<ChatResponse>
  submit(req: ChatRequest): Promise<TaskHandle<ChatResponse>>
}

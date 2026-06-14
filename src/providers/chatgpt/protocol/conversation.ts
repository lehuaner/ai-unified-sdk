import type { ConversationState, ConversationEvent } from '../types.js'
import {
  extractConversationId,
  extractFileIds,
  extractSedimentIds,
} from '../regex.js'

/** 创建空的对话状态 */
export function createConversationState(): ConversationState {
  return {
    text: '',
    rawText: '',
    conversationId: '',
    fileIds: [],
    sedimentIds: [],
    blocked: false,
    toolInvoked: null,
    turnUseCase: '',
  }
}

/** 清理输出文本中的 ChatGPT 内部标注 */
export function sanitizeOutputText(text: string): string {
  let result = text
  // 替换富文本标注标记 \uE200...\uE201
  result = result.replace(/\uE200([^\uE201]*)\uE201/g, (_match, payload: string) => {
    const parts = payload.split('\uE202').map((s: string) => s.trim())
    const kind = (parts[0] ?? '').toLowerCase()
    const data = parts.slice(1)
    if (kind === 'url') {
      const label = data[0] ?? ''
      const url = data[1] ?? ''
      if (label && url.startsWith('http')) return `${label} (${url})`
      return label || url
    }
    // 返回第一个可读部分
    return data.find(d => d && !/^(turn\d+|source)/i.test(d)) ?? ''
  })
  result = result.replace(/\uE200[^\uE201]*$/, '')
  result = result.replace(/\s+([.,;:!?])/g, '$1')
  return result
}

/** 从 SSE 事件中提取 assistant 文本 */
export function assistantRawText(event: Record<string, unknown>, currentText: string, historyText: string = ''): string {
  for (const candidate of [event, event.v]) {
    if (!candidate || typeof candidate !== 'object') continue
    const message = (candidate as Record<string, unknown>).message
    if (!message || typeof message !== 'object') continue
    const msg = message as Record<string, unknown>
    const author = (msg.author ?? {}) as Record<string, unknown>
    if (String(author.role ?? '').toLowerCase() !== 'assistant') continue
    const content = (msg.content ?? {}) as Record<string, unknown>
    const parts = (content.parts ?? []) as string[]
    const text = parts.filter((p): p is string => typeof p === 'string').join('')
    if (text) return stripHistory(text, historyText)
  }
  return applyTextPatch(event, currentText, historyText)
}

/** 去除历史文本前缀 */
export function stripHistory(text: string, historyText: string): string {
  let result = text
  while (historyText && result.startsWith(historyText)) {
    result = result.slice(historyText.length)
  }
  return result
}

/** 应用文本补丁 */
export function applyTextPatch(event: Record<string, unknown>, currentText: string, historyText: string = ''): string {
  if (event.p === '/message/content/parts/0') {
    return applyPatchOp(event, currentText, historyText)
  }
  const operations = event.v
  if (typeof operations === 'string' && currentText && !event.p && !event.o) {
    return currentText + operations
  }
  if (event.o === 'patch' && Array.isArray(operations)) {
    let text = currentText
    for (const item of operations) {
      if (item && typeof item === 'object') text = applyTextPatch(item as Record<string, unknown>, text, historyText)
    }
    return text
  }
  if (!Array.isArray(operations)) return currentText
  let text = currentText
  for (const item of operations) {
    if (item && typeof item === 'object') text = applyTextPatch(item as Record<string, unknown>, text, historyText)
  }
  return text
}

/** 应用单个补丁操作 */
function applyPatchOp(operation: Record<string, unknown>, currentText: string, historyText: string): string {
  const op = operation.o
  const value = String(operation.v ?? '')
  if (op === 'append') return currentText + value
  if (op === 'replace') return stripHistory(value, historyText)
  return currentText
}

/** 更新对话状态 */
export function updateConversationState(state: ConversationState, payload: string, event: Record<string, unknown> | null): void {
  const convId = extractConversationId(payload)
  if (convId && !state.conversationId) state.conversationId = convId

  const fileIds = extractFileIds(payload)
  const sedimentIds = extractSedimentIds(payload)

  // 判断是否为图片上下文
  const isPatchEvent = event?.o === 'patch'
  const isUserMsg = isUserMessageEvent(event)
  const isImageTool = event ? isImageToolEvent(event) : false
  const imageContext = isImageTool || (state.toolInvoked === true && !isUserMsg) || (isPatchEvent && !isUserMsg && (payload.includes('asset_pointer') || payload.includes('file-service://')))

  if (imageContext) {
    for (const id of fileIds) {
      if (!state.fileIds.includes(id)) state.fileIds.push(id)
    }
    for (const id of sedimentIds) {
      if (!state.sedimentIds.includes(id)) state.sedimentIds.push(id)
    }
  }

  if (!event) return
  state.conversationId = String(event.conversation_id ?? state.conversationId)
  const value = event.v
  if (value && typeof value === 'object') {
    state.conversationId = String((value as Record<string, unknown>).conversation_id ?? state.conversationId)
  }
  if (event.type === 'moderation') {
    const moderation = event.moderation_response as Record<string, unknown> | undefined
    if (moderation?.blocked === true) state.blocked = true
  }
  if (event.type === 'server_ste_metadata') {
    const metadata = event.metadata as Record<string, unknown> | undefined
    if (metadata) {
      if (typeof metadata.tool_invoked === 'boolean') state.toolInvoked = metadata.tool_invoked
      state.turnUseCase = String(metadata.turn_use_case ?? state.turnUseCase)
    }
  }
}

/** 检测是否为图片工具事件 */
function isImageToolEvent(event: Record<string, unknown>): boolean {
  const value = event.v
  const message = event.message ?? (value && typeof value === 'object' ? (value as Record<string, unknown>).message : null)
  if (!message || typeof message !== 'object') return false
  const msg = message as Record<string, unknown>
  const metadata = (msg.metadata ?? {}) as Record<string, unknown>
  const author = (msg.author ?? {}) as Record<string, unknown>
  const content = (msg.content ?? {}) as Record<string, unknown>
  if (author.role !== 'tool') return false
  if (metadata.async_task_type === 'image_gen') return true
  if (content.content_type !== 'multimodal_text') return false
  const parts = (content.parts ?? []) as Array<Record<string, unknown>>
  return parts.some(part =>
    part.content_type === 'image_asset_pointer' ||
    String(part.asset_pointer ?? '').startsWith('file-service://') ||
    String(part.asset_pointer ?? '').startsWith('sediment://')
  )
}

/** 检测是否为用户消息事件 */
function isUserMessageEvent(event: Record<string, unknown> | null): boolean {
  if (!event) return false
  const value = event.v
  const message = event.message ?? (value && typeof value === 'object' ? (value as Record<string, unknown>).message : null)
  if (!message || typeof message !== 'object') return false
  const author = (message as Record<string, unknown>).author as Record<string, unknown> | undefined
  return String(author?.role ?? '').toLowerCase() === 'user'
}

/** 构造对话基础事件 */
function conversationBaseEvent(eventType: string, state: ConversationState, extra: Record<string, unknown> = {}): ConversationEvent {
  return {
    type: eventType,
    text: state.text,
    conversationId: state.conversationId,
    fileIds: [...state.fileIds],
    sedimentIds: [...state.sedimentIds],
    blocked: state.blocked,
    toolInvoked: state.toolInvoked,
    turnUseCase: state.turnUseCase,
    ...extra,
  }
}

/** 迭代处理对话 SSE payloads，生成结构化事件 */
export async function* iterConversationPayloads(
  payloads: AsyncIterable<string>,
  historyText: string = '',
): AsyncIterable<ConversationEvent> {
  const state = createConversationState()
  let respondedEmitted = false
  for await (const payload of payloads) {
    if (!payload) continue
    if (payload === '[DONE]') {
      yield conversationBaseEvent('conversation.done', state, { done: true })
      break
    }
    let event: Record<string, unknown> | null = null
    try {
      event = JSON.parse(payload) as Record<string, unknown>
    } catch {
      updateConversationState(state, payload, null)
      yield conversationBaseEvent('conversation.raw', state, { payload })
      continue
    }
    if (typeof event !== 'object' || event === null) {
      yield conversationBaseEvent('conversation.event', state, { raw: event })
      continue
    }
    updateConversationState(state, payload, event)

    // 检测"ChatGPT 开始返回内容"标志事件
    // 条件：v.message.author.role === "assistant" && v.message.status === "in_progress" && v.message.content.content_type === "text"
    if (!respondedEmitted && isAssistantRespondingEvent(event)) {
      respondedEmitted = true
      yield conversationBaseEvent('conversation.progress', state, { stage: 'responding' })
    }

    const nextRawText = assistantRawText(event, state.rawText, historyText)
    const nextText = sanitizeOutputText(nextRawText)
    state.rawText = nextRawText
    if (nextText !== state.text) {
      const delta = nextText.startsWith(state.text) ? nextText.slice(state.text.length) : nextText
      state.text = nextText
      yield conversationBaseEvent('conversation.delta', state, { raw: event, delta })
      continue
    }
    yield conversationBaseEvent('conversation.event', state, { raw: event })
  }
}

/** 检测是否为 assistant 开始返回内容的标志事件
 *
 * 支持两种 SSE 事件格式：
 * 1. v1 delta 编码：{ v: { message: { author: { role: "assistant" }, status: "in_progress", content: { content_type: "text" } } } }
 * 2. 旧版格式：{ message: { author: { role: "assistant" }, status: "in_progress", content: { content_type: "text" } } }
 */
function isAssistantRespondingEvent(event: Record<string, unknown>): boolean {
  // 检测 v1 delta 编码格式
  const v = event.v
  if (v && typeof v === 'object') {
    const vObj = v as Record<string, unknown>
    if (vObj.message && typeof vObj.message === 'object') {
      return checkAssistantMessage(vObj.message as Record<string, unknown>)
    }
  }
  // 检测旧版格式（message 在顶层）
  if (event.message && typeof event.message === 'object') {
    return checkAssistantMessage(event.message as Record<string, unknown>)
  }
  return false
}

/** 检查消息是否为 assistant 开始返回文本内容的标志 */
function checkAssistantMessage(msg: Record<string, unknown>): boolean {
  const author = (msg.author ?? {}) as Record<string, unknown>
  if (String(author.role ?? '') !== 'assistant') return false
  if (String(msg.status ?? '') !== 'in_progress') return false
  const content = (msg.content ?? {}) as Record<string, unknown>
  // 检测文本回复开始（content_type === "text"），排除代码执行（content_type === "code"）
  return String(content.content_type ?? '') === 'text'
}

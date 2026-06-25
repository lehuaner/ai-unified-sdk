/**
 * api-helpers — ChatGPT API 通用工具函数
 *
 * 从 ChatGPTApiClient 中提取的共享工具：
 * - SSE 流解析
 * - Payload 构建
 * - ID 提取（替代 JSON.stringify + 正则）
 * - Buffer 去重
 * - 错误消息提取
 */

import type { ChatRequirements, ChatGPTConversation, ChatGPTMessage } from './types.js'
import type { ApiContext } from './api-context.js'
import { parseSSEStream } from '../../utils/sse.js'
import { newUuid } from '../../utils/uuid.js'
import { NetworkError } from '../../core/errors.js'

// ---- 错误消息提取 ----

/** 安全提取错误消息（替代重复的 error instanceof Error ? error.message : String(error)） */
export function safeErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

// ---- SSE 流解析 ----

/** 将 ReadableStream 转为 AsyncIterable（类型安全，替代 as unknown as AsyncIterable<Uint8Array>） */
async function* readableStreamToAsyncIterable(stream: ReadableStream<Uint8Array>): AsyncIterable<Uint8Array> {
  const reader = stream.getReader()
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) return
      yield value
    }
  } finally {
    reader.releaseLock()
  }
}

/** 从 Response 中解析 SSE 流，yield 每个事件的 data 字段 */
export async function* iterSSEData(response: Response): AsyncIterable<string> {
  if (!response.body) {
    throw new NetworkError({ message: '响应体为空', retryable: true, provider: 'chatgpt' })
  }
  const stream = readableStreamToAsyncIterable(response.body)
  for await (const event of parseSSEStream(stream)) {
    if (event.data === '[DONE]') return
    yield event.data
  }
}

// ---- ID 提取（替代 JSON.stringify + 正则匹配） ----

/** 从内容对象中递归提取 file-service:// 和 sediment:// ID */
export function extractIdsFromContent(content: unknown): { fileIds: string[]; sedimentIds: string[] } {
  const fileIds: string[] = []
  const sedimentIds: string[] = []

  function walk(obj: unknown): void {
    if (typeof obj === 'string') {
      for (const match of obj.matchAll(/file-service:\/\/([A-Za-z0-9_-]+)/g)) {
        if (match[1] && !fileIds.includes(match[1])) fileIds.push(match[1])
      }
      for (const match of obj.matchAll(/\bfile_00000000[a-f0-9]{24}\b/g)) {
        if (match[0] && !fileIds.includes(match[0])) fileIds.push(match[0])
      }
      for (const match of obj.matchAll(/sediment:\/\/([A-Za-z0-9_-]+)/g)) {
        if (match[1] && !sedimentIds.includes(match[1])) sedimentIds.push(match[1])
      }
      return
    }
    if (Array.isArray(obj)) {
      for (const item of obj) walk(item)
      return
    }
    if (obj && typeof obj === 'object') {
      for (const value of Object.values(obj as Record<string, unknown>)) {
        walk(value)
      }
    }
  }

  walk(content)
  return { fileIds, sedimentIds }
}

// ---- Buffer 去重（替代 O(n²) 的 Buffer.equals()） ----

/** 使用哈希去重 Buffer 数组（O(n) 替代 O(n²)） */
export function deduplicateBuffers(buffers: Array<Buffer | null>): Buffer[] {
  const seen = new Map<string, Buffer>()
  const result: Buffer[] = []
  for (const buf of buffers) {
    if (!buf) continue
    // 使用前 64 字节 + 长度作为快速哈希键（避免完整 buffer 比较）
    const key = `${buf.length}:${buf.subarray(0, Math.min(64, buf.length)).toString('hex')}`
    if (!seen.has(key)) {
      seen.set(key, buf)
      result.push(buf)
    }
  }
  return result
}

// ---- Payload 构建 ----

/** 构造对话请求体 */
export function buildConversationPayload(
  messages: Array<Record<string, unknown>>,
  model: string,
  timezone: string,
  timezoneOffsetMin: number,
  options?: {
    systemHints?: string[]
    forceUseSearch?: boolean
  },
): Record<string, unknown> {
  const conversationMessages = messages.map(msg => {
    const m: Record<string, unknown> = {
      id: newUuid(),
      author: { role: msg.role },
      content: { content_type: 'text', parts: [msg.content ?? ''] },
    }
    if (msg.attachments) m.attachments = msg.attachments
    return m
  })
  return {
    action: 'next',
    messages: conversationMessages,
    model,
    parent_message_id: newUuid(),
    conversation_mode: { kind: 'primary_assistant' },
    conversation_origin: null,
    force_paragen: false,
    force_paragen_model_slug: '',
    force_rate_limit: false,
    force_use_sse: true,
    force_use_search: options?.forceUseSearch ?? false,
    history_and_training_disabled: true,
    reset_rate_limits: false,
    suggestions: [],
    supported_encodings: [],
    system_hints: options?.systemHints ?? [],
    timezone,
    timezone_offset_min: timezoneOffsetMin,
    variant_purpose: 'comparison_implicit',
    websocket_request_id: newUuid(),
    client_contextual_info: buildClientContextualInfo(),
  }
}

/** 构造客户端上下文信息 */
export function buildClientContextualInfo(overrides?: Partial<{
  is_dark_mode: boolean
  time_since_loaded: number
  page_height: number
  page_width: number
  pixel_ratio: number
  screen_height: number
  screen_width: number
  app_name: string
}>): Record<string, unknown> {
  return {
    is_dark_mode: overrides?.is_dark_mode ?? false,
    time_since_loaded: overrides?.time_since_loaded ?? 120,
    page_height: overrides?.page_height ?? 900,
    page_width: overrides?.page_width ?? 1400,
    pixel_ratio: overrides?.pixel_ratio ?? 2,
    screen_height: overrides?.screen_height ?? 1440,
    screen_width: overrides?.screen_width ?? 2560,
    app_name: overrides?.app_name ?? 'chatgpt.com',
  }
}

/** 构造 SSE 请求头（含 requirements token） */
export function buildSSERequestHeaders(
  requirements: ChatRequirements,
  conduitToken?: string,
): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'text/event-stream',
    'OpenAI-Sentinel-Chat-Requirements-Token': requirements.token,
  }
  if (requirements.proofToken) headers['OpenAI-Sentinel-Proof-Token'] = requirements.proofToken
  if (requirements.turnstileToken) headers['OpenAI-Sentinel-Turnstile-Token'] = requirements.turnstileToken
  if (requirements.soToken) headers['OpenAI-Sentinel-SO-Token'] = requirements.soToken
  if (conduitToken) headers['X-Conduit-Token'] = conduitToken
  return headers
}

// ---- 对话完成判断 ----

/**
 * 通用任务完成判断 — 检查 conversation 中 assistant 是否已完成本轮对话
 *
 * 修复：按 create_time 排序确保遍历顺序稳定
 */
export function isAssistantTurnComplete(
  conversation: ChatGPTConversation,
): { completed: boolean; messageId: string; contentType: string; text: string } {
  const mapping = conversation.mapping ?? {}
  const candidates: Array<{ message: ChatGPTMessage; createTime: number }> = []

  for (const node of Object.values(mapping)) {
    const msg = node.message
    if (!msg) continue
    const author = msg.author
    if (author.role !== 'assistant') continue

    const content = msg.content
    const contentType = content.content_type ?? ''

    // 跳过中间状态消息
    if (contentType === 'model_editable_context') continue

    const status = msg.status ?? ''
    const endTurn = msg.end_turn === true

    if (status === 'finished_successfully' && endTurn) {
      candidates.push({ message: msg, createTime: msg.create_time ?? 0 })
    }
  }

  if (candidates.length === 0) {
    return { completed: false, messageId: '', contentType: '', text: '' }
  }

  // 按 create_time 降序排列，取最新的完成消息
  candidates.sort((a, b) => b.createTime - a.createTime)
  const lastAssistantMsg = candidates[0]!.message
  const content = lastAssistantMsg.content
  const contentType = content.content_type ?? ''

  let text = ''
  if (contentType === 'text' && 'parts' in content && Array.isArray(content.parts)) {
    text = (content.parts as string[]).filter((p: unknown): p is string => typeof p === 'string').join('')
  }

  return { completed: true, messageId: lastAssistantMsg.id ?? '', contentType, text }
}

// ---- SSE 请求发送 ----

/** 发送 SSE 对话请求（统一入口，确保所有 SSE 请求都经过 request() 方法） */
export async function sendSSERequest(
  ctx: ApiContext,
  path: string,
  payload: Record<string, unknown>,
  headers: Record<string, string>,
  timeout: number,
): Promise<Response> {
  const url = `${ctx.baseUrl}${path}`
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeout)

  ctx.logger.log('debug', `SSE POST ${path}`, {
    url,
    headers: ctx.sanitizeHeaders(headers),
    hasBody: true,
    timeout,
  })

  try {
    const response = await ctx.client.request(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    if (!response.ok) {
      ctx.logger.log('warn', `SSE POST ${path} → ${response.status}`, {
        status: response.status,
        statusText: response.statusText,
      })
    }

    return response
  } catch (error) {
    ctx.logger.log('error', `SSE POST ${path} 请求失败`, {
      error: safeErrorMessage(error),
      errorType: error instanceof Error ? error.name : 'Unknown',
    })
    if (error instanceof Error && error.name === 'AbortError') {
      throw new NetworkError({ message: `SSE 请求超时: ${path}`, retryable: true, provider: 'chatgpt' })
    }
    throw new NetworkError({
      message: `SSE 网络错误: ${safeErrorMessage(error)}`,
      retryable: true,
      provider: 'chatgpt',
      cause: error instanceof Error ? error : undefined,
    })
  } finally {
    clearTimeout(timeoutId)
  }
}

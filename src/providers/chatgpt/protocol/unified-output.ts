/**
 * 统一输出解析器（文本 + 搜索来源）
 *
 * 从 ChatGPT 的 SSE 事件流中解析出文本增量和搜索来源。
 * 图片和文件解析已移至独立的 image-generation 和 file-generation 能力。
 */

import type { ChatStreamEvent, ChatSourceEvent } from '../../../capabilities/chat.js'
import type { ApiContext } from '../api-context.js'
import {
  createConversationState,
  iterConversationPayloads,
  sanitizeOutputText,
} from './conversation.js'
import { safeErrorMessage } from '../api-helpers.js'
import { getConversation } from '../api-conversation.js'
import { ContentPolicyError } from '../../../core/errors.js'
import { newUuid } from '../../../utils/uuid.js'

/** 统一输出解析选项 */
export interface UnifiedOutputOptions {
  api: ApiContext
  /** 是否启用了搜索 */
  search?: boolean
  /** 超时秒数 */
  timeoutSecs?: number
}

/**
 * 解析统一输出流
 *
 * 接收原始 SSE payloads，产出 ChatStreamEvent 流（文本增量 + 搜索来源）。
 */
export async function* parseUnifiedOutput(
  payloads: AsyncIterable<string>,
  options: UnifiedOutputOptions,
): AsyncIterable<ChatStreamEvent> {
  const { api, search, timeoutSecs: _timeoutSecs } = options
  const state = createConversationState()
  let lastText = ''

  // ---- 流式阶段：文本增量 ----

  for await (const event of iterConversationPayloads(payloads)) {
    // 内容策略拦截
    if (event.blocked) {
      throw new ContentPolicyError({
        message: '内容被策略拦截',
        provider: 'chatgpt',
        traceId: event.conversationId,
      })
    }

    // 进度事件
    if (event.stage === 'responding') {
      yield {
        type: 'progress',
        stage: 'responding',
        conversationId: event.conversationId,
      }
    }

    // 文本增量
    if (event.text && event.text !== lastText) {
      const cleanText = sanitizeOutputText(event.text)
      const lastClean = sanitizeOutputText(lastText)
      if (cleanText.length > lastClean.length) {
        const delta = cleanText.slice(lastClean.length)
        yield {
          type: 'text',
          id: newUuid(),
          delta,
          finishReason: event.done ? 'stop' : null,
        }
      }
      lastText = event.text
    }

    // 对话完成
    if (event.done) {
      break
    }
  }

  const conversationId = state.conversationId

  // ---- 搜索来源解析 ----
  if (search && conversationId) {
    try {
      const sources = await extractSearchSources(api, conversationId)
      for (const source of sources) {
        yield source
      }
    } catch (error) {
      api.logger.log('warn', '搜索来源解析失败', { message: safeErrorMessage(error) })
    }
  }

  // ---- 完成事件 ----
  yield {
    type: 'done',
    conversationId,
  }
}

/** 从对话数据中提取搜索来源 */
async function extractSearchSources(
  api: ApiContext,
  conversationId: string,
): Promise<ChatSourceEvent[]> {
  const conversation = await getConversation(api, conversationId)
  const sources: ChatSourceEvent[] = []
  const seenUrls = new Set<string>()

  const mapping = (conversation as Record<string, unknown>).mapping
  if (!mapping || typeof mapping !== 'object') return sources

  for (const node of Object.values(mapping as Record<string, unknown>)) {
    const message = (node as Record<string, unknown>)?.message
    if (!message || typeof message !== 'object') continue

    const msg = message as Record<string, unknown>
    const metadata = msg.metadata as Record<string, unknown> | undefined
    if (!metadata) continue

    // 搜索来源可能在 metadata.sources 中
    const metadataSources = metadata.sources as Array<Record<string, unknown>> | undefined
    if (Array.isArray(metadataSources)) {
      for (const src of metadataSources) {
        const url = String(src.uri ?? src.url ?? '')
        const title = String(src.title ?? '')
        const snippet = src.snippet ? String(src.snippet) : undefined
        if (url && !seenUrls.has(url)) {
          seenUrls.add(url)
          sources.push({
            type: 'source',
            id: newUuid(),
            title: title || url,
            url,
            snippet,
          })
        }
      }
    }

    // 也检查 content.parts 中的来源标注
    const content = msg.content as Record<string, unknown> | undefined
    if (content) {
      const parts = content.parts as unknown[]
      if (Array.isArray(parts)) {
        for (const part of parts) {
          if (typeof part === 'object' && part !== null) {
            const p = part as Record<string, unknown>
            const attrs = p.attributes as Record<string, unknown> | undefined
            if (attrs) {
              const url = String(attrs.url ?? '')
              const title = String(attrs.title ?? '')
              if (url && !seenUrls.has(url)) {
                seenUrls.add(url)
                sources.push({
                  type: 'source',
                  id: newUuid(),
                  title: title || url,
                  url,
                })
              }
            }
          }
        }
      }
    }
  }

  return sources
}

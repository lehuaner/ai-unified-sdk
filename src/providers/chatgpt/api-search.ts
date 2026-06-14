/**
 * api-search — 搜索相关方法
 *
 * 从 ChatGPTApiClient 中提取的搜索功能
 */

import type { SearchResult, ChatGPTConversation } from './types.js'
import type { ApiContext } from './api-context.js'
import {
  safeErrorMessage,
  iterSSEData,
  buildClientContextualInfo,
  buildSSERequestHeaders,
  sendSSERequest,
} from './api-helpers.js'
import { getConversation } from './api-conversation.js'
import {
  SEARCH_MODEL,
  SEARCH_TIMEOUT_SECS,
  SEARCH_POLL_INTERVAL_SECS,
  LONG_TIMEOUT_MS,
  SSE_TIMEOUT_MS,
} from './constants.js'
import { extractConversationId } from './regex.js'
import { newUuid } from '../../utils/uuid.js'
import { NetworkError, AISDKError, PollTimeoutError } from '../../core/errors.js'

/** 搜索 */
export async function search(
  ctx: ApiContext,
  prompt: string,
  model: string = SEARCH_MODEL,
): Promise<SearchResult> {
  ctx.logger.log('debug', '搜索', { query: prompt })
  if (!ctx.accessToken) throw new AISDKError({ message: '搜索功能需要 access_token', code: 'AUTH_REQUIRED', provider: 'chatgpt' })

  // 准备搜索对话
  const preparePath = '/backend-api/f/conversation/prepare'
  const { timezone, timezoneOffsetMin } = ctx.chatTarget()
  const prepareRes = await ctx.request('POST', preparePath, {
    headers: { 'Accept': '*/*', 'Content-Type': 'application/json', 'X-Conduit-Token': 'no-token' },
    body: {
      action: 'next',
      fork_from_shared_post: false,
      parent_message_id: 'client-created-root',
      model,
      client_prepare_state: 'success',
      timezone_offset_min: timezoneOffsetMin,
      timezone,
      conversation_mode: { kind: 'primary_assistant' },
      system_hints: ['search'],
      partial_query: { id: newUuid(), author: { role: 'user' }, content: { content_type: 'text', parts: [prompt] } },
      supports_buffering: true,
      supported_encodings: ['v1'],
      client_contextual_info: { app_name: 'chatgpt.com' },
    },
    timeout: LONG_TIMEOUT_MS,
  })
  if (!prepareRes.ok) throw new NetworkError({ message: `搜索准备失败: HTTP ${prepareRes.status}`, retryable: true, provider: 'chatgpt' })
  const conduitToken = String((await prepareRes.json() as Record<string, unknown>).conduit_token ?? '')

  // 运行搜索对话
  await ctx.bootstrap()
  const requirements = await ctx.getChatRequirements()
  const convPath = '/backend-api/f/conversation'
  const headers = buildSSERequestHeaders(requirements, conduitToken)

  const convRes = await sendSSERequest(ctx, convPath, {
    action: 'next',
    messages: [{ id: newUuid(), author: { role: 'user' }, create_time: Date.now() / 1000, content: { content_type: 'text', parts: [prompt] }, metadata: { developer_mode_connector_ids: [], selected_github_repos: [], selected_all_github_repos: false, system_hints: ['search'], serialization_metadata: { custom_symbol_offsets: [] } } }],
    parent_message_id: 'client-created-root',
    model,
    client_prepare_state: 'success',
    timezone_offset_min: timezoneOffsetMin,
    timezone,
    conversation_mode: { kind: 'primary_assistant' },
    enable_message_followups: true,
    system_hints: [],
    supports_buffering: true,
    supported_encodings: ['v1'],
    force_use_search: true,
    client_reported_search_source: 'conversation_composer_web_icon',
    client_contextual_info: buildClientContextualInfo({ is_dark_mode: false, time_since_loaded: 36, page_height: 925, page_width: 886, pixel_ratio: 2 }),
    paragen_cot_summary_display_override: 'allow',
    force_parallel_switch: 'auto',
  }, ctx.buildHeaders(convPath, headers), SSE_TIMEOUT_MS)

  if (!convRes.ok) throw new NetworkError({ message: `搜索对话失败: HTTP ${convRes.status}`, retryable: true, provider: 'chatgpt' })

  // 提取 conversation_id
  let conversationId = ''
  for await (const data of iterSSEData(convRes)) {
    const id = extractConversationId(data)
    if (id) conversationId = id
  }
  if (!conversationId) throw new AISDKError({ message: '搜索对话未返回 conversation_id', code: 'SEARCH_NO_CONVERSATION_ID', provider: 'chatgpt' })

  // 等待搜索结果
  const deadline = Date.now() + SEARCH_TIMEOUT_SECS * 1000
  let lastAnswer = ''
  let stableHits = 0
  let lastConversation: ChatGPTConversation | null = null
  while (Date.now() < deadline) {
    try {
      const conv = await getConversation(ctx, conversationId)
      ctx.logger.log('debug', 'conversation 数据', { conversationId, conversation: conv })
      lastConversation = conv
      const mapping = conv.mapping ?? {}
      const assistantMessages: Array<{ id: string; content: { content_type: string; parts: string[] }; create_time: number }> = []
      for (const node of Object.values(mapping)) {
        const msg = node.message
        if (!msg) continue
        if (msg.author.role === 'assistant') {
          assistantMessages.push({
            id: msg.id ?? '',
            content: msg.content as { content_type: string; parts: string[] },
            create_time: msg.create_time ?? 0,
          })
        }
      }
      if (assistantMessages.length > 0) {
        const lastMsg = assistantMessages[assistantMessages.length - 1]!
        const parts = lastMsg.content.parts ?? []
        const answer = parts.filter((p: unknown): p is string => typeof p === 'string').join('').trim()
        if (answer) {
          if (answer === lastAnswer) {
            stableHits++
            if (stableHits >= 2) {
              return {
                conversationId,
                status: 'finished_successfully',
                answer,
                sources: [],
                assistantMessageId: lastMsg.id,
                createTime: lastMsg.create_time,
              }
            }
          } else {
            lastAnswer = answer
            stableHits = 0
          }
        }
      }
    } catch (error) {
      ctx.logger.log('error', '搜索轮询失败', { conversationId, message: safeErrorMessage(error) })
    }
    await new Promise(r => setTimeout(r, SEARCH_POLL_INTERVAL_SECS * 1000))
  }
  throw new PollTimeoutError({
    message: `搜索超时: ${conversationId}`,
    conversationId,
    waitedSecs: SEARCH_TIMEOUT_SECS,
    conversationJson: lastConversation ?? undefined,
    provider: 'chatgpt',
    code: 'SEARCH_TIMEOUT',
  })
}

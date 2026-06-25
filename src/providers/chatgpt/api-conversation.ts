/**
 * api-conversation — 对话相关方法
 *
 * 从 ChatGPTApiClient 中提取的对话功能：
 * - 流式对话
 * - 获取对话详情
 * - 查询后端任务
 * - 任务错误检查
 */

import type {
  BackendTask,
  ChatGPTConversation,
} from './types.js'
import type { ApiContext } from './api-context.js'
import {
  iterSSEData,
  buildConversationPayload,
  sendSSERequest,
  isAssistantTurnComplete,
} from './api-helpers.js'
import { SSE_TIMEOUT_MS, LONG_TIMEOUT_MS, NORMAL_TIMEOUT_MS } from './constants.js'
import { AuthenticationError, NetworkError } from '../../core/errors.js'

/** 流式对话（底层统一入口） */
export async function* streamConversation(
  ctx: ApiContext,
  messages?: Array<Record<string, unknown>>,
  model: string = 'auto',
  prompt: string = '',
  options?: {
    systemHints?: string[]
    forceUseSearch?: boolean
  },
): AsyncIterable<string> {
  const normalized = messages ?? [{ role: 'user', content: prompt }]
  await ctx.bootstrap()
  const requirements = await ctx.getChatRequirements()
  const { path, timezone, timezoneOffsetMin } = ctx.chatTarget()
  const payload = buildConversationPayload(normalized, model, timezone, timezoneOffsetMin, options)
  const headers = ctx.conversationHeaders(path, requirements)

  const response = await sendSSERequest(ctx, path, payload, headers, SSE_TIMEOUT_MS)
  if (!response.ok) {
    if (response.status === 401) throw new AuthenticationError({ message: 'token 已失效', authType: 'token_expired', provider: 'chatgpt' })
    throw new NetworkError({ message: `对话请求失败: HTTP ${response.status}`, retryable: true, provider: 'chatgpt' })
  }

  yield* iterSSEData(response)
}

/** 获取对话详情 */
export async function getConversation(
  ctx: ApiContext,
  conversationId: string,
): Promise<ChatGPTConversation> {
  ctx.logger.log('debug', '获取conversation', { conversationId })
  const path = `/backend-api/conversation/${conversationId}`
  const response = await ctx.request('GET', path, {
    headers: { 'Accept': 'application/json' },
    timeout: LONG_TIMEOUT_MS,
  })
  if (!response.ok) throw new NetworkError({ message: `获取对话失败: HTTP ${response.status}`, retryable: true, provider: 'chatgpt' })
  return response.json() as Promise<ChatGPTConversation>
}

/** 查询后端任务 */
export async function queryBackendTasks(
  ctx: ApiContext,
  conversationId?: string,
  taskId?: string,
): Promise<BackendTask[]> {
  ctx.logger.log('debug', '查询后端任务')
  const path = '/backend-api/tasks'
  const response = await ctx.request('GET', path, {
    headers: { 'Accept': 'application/json' },
    timeout: NORMAL_TIMEOUT_MS,
  })
  if (!response.ok) return []
  const data = await response.json() as { tasks?: BackendTask[] }
  let tasks = data.tasks ?? []
  if (conversationId) {
    tasks = tasks.filter(t => t.conversationId === conversationId || t.originalConversationId === conversationId)
  }
  if (taskId) {
    tasks = tasks.filter(t => t.taskId === taskId)
  }
  return tasks
}

/** 检查任务错误 */
export function checkTaskError(
  task: BackendTask,
): { isError: boolean; errorMsg: string; metadata: Record<string, unknown> } {
  const imgMsg = task.imageGenMessage
  if (!imgMsg) return { isError: false, errorMsg: '', metadata: {} }
  const metadata = (imgMsg.metadata ?? {}) as Record<string, unknown>
  const content = imgMsg.content
  const isError = metadata.is_error === true
  const isTextOnly = content?.content_type === 'text'
  let errorMsg = ''
  if (isError && isTextOnly && content?.parts) {
    errorMsg = content.parts.filter((p: unknown): p is string => typeof p === 'string').join('')
  }
  return { isError, errorMsg, metadata }
}

/** 重新导出 isAssistantTurnComplete 以保持公共 API */
export { isAssistantTurnComplete }

/**
 * api-file — 文件相关方法
 *
 * 从 ChatGPTApiClient 中提取的文件功能：
 * - 可编辑文件导出（付费账户）
 * - Sandbox 文件生成（免费账户）
 * - 文件下载
 */

import type {
  ImageUploadMeta,
  EditableFileArtifact,
  EditableFileExportResult,
  SandboxFileResult,
  ChatGPTConversation,
} from './types.js'
import type { ApiContext } from './api-context.js'
import {
  safeErrorMessage,
  iterSSEData,
  buildClientContextualInfo,
  buildSSERequestHeaders,
  sendSSERequest,
  isAssistantTurnComplete,
} from './api-helpers.js'
import { getConversation } from './api-conversation.js'
import {
  EDITABLE_FILE_MODEL,
  EDITABLE_FILE_THINKING_EFFORT,
  EDITABLE_FILE_TIMEOUT_SECS,
  EDITABLE_FILE_POLL_INTERVAL_SECS,
  EDITABLE_FILE_CLIENT_VERSION,
  EDITABLE_FILE_CLIENT_BUILD_NUMBER,
  EDITABLE_FILE_PSD_HINT,
  EDITABLE_FILE_PPT_HINT,
  EDITABLE_PSD_MIME_TYPES,
  EDITABLE_PPT_MIME_TYPES,
  EDITABLE_ZIP_MIME_TYPES,
  DOWNLOAD_TIMEOUT_MS,
  SSE_TIMEOUT_MS,
  LONG_TIMEOUT_MS,
} from './constants.js'
import { extractConversationId } from './regex.js'
import { newUuid } from '../../utils/uuid.js'
import { pMap } from '../../utils/concurrency.js'
import {
  NetworkError,
  AISDKError,
  PollTimeoutError,
  TaskCompletedNoResultError,
} from '../../core/errors.js'

/** 准备可编辑文件对话 */
async function prepareEditableConversation(
  ctx: ApiContext,
  prompt: string,
  attachmentMimeTypes: string[] = [],
): Promise<string> {
  const path = '/backend-api/f/conversation/prepare'
  const { timezone, timezoneOffsetMin } = ctx.chatTarget()
  const payload: Record<string, unknown> = {
    action: 'next',
    fork_from_shared_post: false,
    parent_message_id: 'client-created-root',
    model: EDITABLE_FILE_MODEL,
    client_prepare_state: 'success',
    timezone_offset_min: timezoneOffsetMin,
    timezone,
    conversation_mode: { kind: 'primary_assistant' },
    system_hints: [],
    partial_query: { id: newUuid(), author: { role: 'user' }, content: { content_type: 'text', parts: [prompt] } },
    supports_buffering: true,
    supported_encodings: ['v1'],
    client_contextual_info: { app_name: 'chatgpt.com' },
    thinking_effort: EDITABLE_FILE_THINKING_EFFORT,
  }
  if (attachmentMimeTypes.length > 0) {
    payload.attachment_mime_types = attachmentMimeTypes
  }
  const response = await ctx.request('POST', path, {
    headers: { 'Accept': '*/*', 'Content-Type': 'application/json', 'X-Conduit-Token': 'no-token' },
    body: payload,
    timeout: LONG_TIMEOUT_MS,
  })
  if (!response.ok) throw new NetworkError({ message: `准备可编辑文件对话失败: HTTP ${response.status}`, retryable: true, provider: 'chatgpt' })
  const data = await response.json() as Record<string, unknown>
  const conduitToken = String(data.conduit_token ?? '')
  if (!conduitToken) throw new AISDKError({ message: '可编辑文件对话未返回 conduit_token', code: 'EDITABLE_NO_CONDUIT_TOKEN', provider: 'chatgpt' })
  return conduitToken
}

/** 运行可编辑文件对话 */
async function runEditableConversation(
  ctx: ApiContext,
  prompt: string,
  uploaded: ImageUploadMeta[],
  conduitToken: string,
): Promise<string> {
  const savedVersion = ctx.clientVersion
  const savedBuild = ctx.clientBuildNumber
  try {
    ctx.clientVersion = EDITABLE_FILE_CLIENT_VERSION
    ctx.clientBuildNumber = EDITABLE_FILE_CLIENT_BUILD_NUMBER

    await ctx.bootstrap()
    const requirements = await ctx.getChatRequirements()

    const message: Record<string, unknown> = { id: newUuid(), author: { role: 'user' }, create_time: Date.now() / 1000 }
    if (uploaded.length > 0) {
      const parts: unknown[] = uploaded.map(ref => ({
        content_type: 'image_asset_pointer',
        asset_pointer: `sediment://${ref.fileId}`,
        size_bytes: ref.fileSize,
        width: ref.width,
        height: ref.height,
      }))
      parts.push(prompt)
      message.content = { content_type: 'multimodal_text', parts }
      message.metadata = {
        attachments: uploaded.map(ref => ({
          id: ref.fileId,
          size: ref.fileSize,
          name: ref.fileName,
          mime_type: ref.mimeType,
          width: ref.width,
          height: ref.height,
          source: 'library',
          is_big_paste: false,
        })),
        developer_mode_connector_ids: [],
        selected_sources: [],
        selected_github_repos: [],
        selected_all_github_repos: false,
        serialization_metadata: { custom_symbol_offsets: [] },
      }
    } else {
      message.content = { content_type: 'text', parts: [prompt] }
    }

    const { timezone, timezoneOffsetMin } = ctx.chatTarget()
    const path = '/backend-api/f/conversation'
    const headers = buildSSERequestHeaders(requirements, conduitToken)

    const response = await sendSSERequest(ctx, path, {
      action: 'next',
      messages: [message],
      parent_message_id: 'client-created-root',
      model: EDITABLE_FILE_MODEL,
      client_prepare_state: 'sent',
      timezone_offset_min: timezoneOffsetMin,
      timezone,
      conversation_mode: { kind: 'primary_assistant' },
      enable_message_followups: true,
      system_hints: [],
      supports_buffering: true,
      supported_encodings: ['v1'],
      client_contextual_info: buildClientContextualInfo({ time_since_loaded: 401, page_height: 1138, page_width: 803, pixel_ratio: 2 }),
      paragen_cot_summary_display_override: 'allow',
      force_parallel_switch: 'auto',
      thinking_effort: EDITABLE_FILE_THINKING_EFFORT,
    }, ctx.buildHeaders(path, headers), SSE_TIMEOUT_MS)

    if (!response.ok) throw new NetworkError({ message: `可编辑文件对话失败: HTTP ${response.status}`, retryable: true, provider: 'chatgpt' })

    let conversationId = ''
    if (response.body) {
      for await (const data of iterSSEData(response)) {
        const id = extractConversationId(data)
        if (id) conversationId = id
      }
    }
    if (!conversationId) throw new AISDKError({ message: '可编辑文件对话未返回 conversation_id', code: 'EDITABLE_NO_CONVERSATION_ID', provider: 'chatgpt' })
    return conversationId
  } finally {
    ctx.clientVersion = savedVersion
    ctx.clientBuildNumber = savedBuild
  }
}

/** 从对话中提取可编辑文件产物 */
function extractEditableArtifacts(
  conversation: ChatGPTConversation,
  primaryMimeTypes: Set<string>,
  primaryMimeKeywords: string[],
): EditableFileArtifact[] {
  const mapping = conversation.mapping ?? {}
  const artifacts: EditableFileArtifact[] = []
  const seen = new Set<string>()

  for (const node of Object.values(mapping)) {
    const message = node.message
    if (!message) continue
    const role = message.author.role
    if (role !== 'assistant' && role !== 'tool') continue

    const messageId = message.id ?? ''
    const createTime = message.create_time ?? 0
    const metadata = message.metadata
    const attachments = metadata?.attachments ?? []

    for (const att of attachments) {
      const id = att.id ?? att.file_id ?? ''
      const name = att.name ?? att.file_name ?? att.filename ?? ''
      const mimeType = att.mime_type ?? att.mimeType ?? ''
      const assetPointer = att.asset_pointer ?? ''
      const sandboxPath = att.sandbox_path ?? ''

      if (!id && !name && !assetPointer) continue
      const isTarget = primaryMimeTypes.has(mimeType) ||
        primaryMimeKeywords.some(kw => mimeType.toLowerCase().includes(kw)) ||
        EDITABLE_ZIP_MIME_TYPES.has(mimeType) ||
        name.endsWith('.psd') || name.endsWith('.pptx') || name.endsWith('.ppt') || name.endsWith('.zip')
      if (!isTarget) continue

      // 修复：使用复合 key 去重，避免空 id 或通用 name 导致误跳过
      const key = `${id}|${name}|${sandboxPath}`
      if (seen.has(key)) continue
      seen.add(key)

      artifacts.push({
        attachmentId: id,
        fileId: att.file_id ?? '',
        name,
        mimeType,
        createTime,
        authorRole: role,
        sandboxPath,
        messageId,
      })
    }
  }
  return artifacts.sort((a, b) => a.createTime - b.createTime)
}

/** 等待可编辑文件产出 */
async function waitEditableOutputArtifacts(
  ctx: ApiContext,
  conversationId: string,
  primarySuffixes: string[],
  primaryMimeTypes: Set<string>,
  primaryMimeKeywords: string[],
): Promise<EditableFileArtifact[]> {
  const deadline = Date.now() + EDITABLE_FILE_TIMEOUT_SECS * 1000
  let lastConversation: ChatGPTConversation | null = null
  while (Date.now() < deadline) {
    try {
      const conversation = await getConversation(ctx, conversationId)
      ctx.logger.log('debug', 'conversation 数据', { conversationId, conversation })
      lastConversation = conversation
      const artifacts = extractEditableArtifacts(conversation, primaryMimeTypes, primaryMimeKeywords)
      const targeted = artifacts.filter((a: EditableFileArtifact) => {
        const suffixMatch = primarySuffixes.some(s => a.name.toLowerCase().endsWith(s))
        const mimeMatch = a.mimeType && primaryMimeTypes.has(a.mimeType)
        const keywordMatch = primaryMimeKeywords.some(kw => a.mimeType.toLowerCase().includes(kw))
        const isZip = EDITABLE_ZIP_MIME_TYPES.has(a.mimeType)
        return suffixMatch || mimeMatch || keywordMatch || isZip
      })
      if (targeted.length >= 2) return targeted

      const completion = isAssistantTurnComplete(conversation)
      if (completion.completed) {
        throw new TaskCompletedNoResultError({
          message: `ChatGPT 已完成任务但未产出可编辑文件（content_type: ${completion.contentType}）`,
          conversationId,
          assistantText: completion.text,
          assistantContentType: completion.contentType,
          conversationJson: lastConversation ?? undefined,
          provider: 'chatgpt',
          code: 'EDITABLE_TASK_COMPLETED_NO_RESULT',
        })
      }
    } catch (error) {
      if (error instanceof TaskCompletedNoResultError) throw error
      if (error instanceof NetworkError && error.retryable) {
        ctx.logger.log('error', '等待可编辑文件网络错误', { conversationId, message: safeErrorMessage(error) })
        await new Promise(r => setTimeout(r, EDITABLE_FILE_POLL_INTERVAL_SECS * 1000))
        continue
      }
      throw error
    }
    await new Promise(r => setTimeout(r, EDITABLE_FILE_POLL_INTERVAL_SECS * 1000))
  }
  throw new PollTimeoutError({
    message: `等待可编辑文件超时: ${conversationId}`,
    conversationId,
    waitedSecs: EDITABLE_FILE_TIMEOUT_SECS,
    conversationJson: lastConversation ?? undefined,
    provider: 'chatgpt',
    code: 'EDITABLE_TIMEOUT',
  })
}

/** 从 SSE 事件中提取 sandbox 文件路径 */
export function extractSandboxPathsFromEvent(event: Record<string, unknown>): string[] {
  const paths: string[] = []
  const candidates: Array<Record<string, unknown>> = [event]
  if (Array.isArray(event.v)) {
    for (const item of event.v) {
      if (item && typeof item === 'object') candidates.push(item as Record<string, unknown>)
    }
  }

  for (const candidate of candidates) {
    const message = candidate.message ?? (candidate.v && typeof candidate.v === 'object' ? (candidate.v as Record<string, unknown>).message : null)
    if (!message || typeof message !== 'object') continue
    const msg = message as Record<string, unknown>
    const content = msg.content as Record<string, unknown> | undefined
    if (!content) continue

    if (content.content_type === 'execution_output' && typeof content.text === 'string') {
      const extracted = extractSandboxPathsFromText(content.text as string)
      for (const p of extracted) {
        if (!paths.includes(p)) paths.push(p)
      }
    }

    if (content.content_type === 'text' && Array.isArray(content.parts)) {
      const text = (content.parts as string[]).filter((p): p is string => typeof p === 'string').join('')
      const extracted = extractSandboxPathsFromText(text)
      for (const p of extracted) {
        if (!paths.includes(p)) paths.push(p)
      }
    }
  }

  return paths
}

/** 从文本中提取 sandbox 文件路径 */
export function extractSandboxPathsFromText(text: string): string[] {
  const paths: string[] = []
  const sandboxLinkRe = /sandbox:?(\/mnt\/data\/[^\s"')\]\}]*)/g
  for (const match of text.matchAll(sandboxLinkRe)) {
    if (match[1] && !paths.includes(match[1])) paths.push(match[1])
  }
  const plainPathRe = /(\/mnt\/data\/[^\s"')\]\}\n]+)/g
  for (const match of text.matchAll(plainPathRe)) {
    if (match[1] && !paths.includes(match[1])) paths.push(match[1])
  }
  return paths
}

/** 从 SSE 事件中提取 assistant 消息 ID（带优先级） */
function extractAssistantMessageIdWithPriority(event: Record<string, unknown>): { id: string; priority: number } {
  const candidates: Array<Record<string, unknown>> = []
  if (Array.isArray(event.v)) {
    for (const item of event.v) {
      if (item && typeof item === 'object') candidates.push(item as Record<string, unknown>)
    }
  } else if (event.v && typeof event.v === 'object') {
    candidates.push(event.v as Record<string, unknown>)
  }
  if (event.message && typeof event.message === 'object') {
    candidates.push(event as Record<string, unknown>)
  }

  let bestId = ''
  let bestPriority = 0
  for (const candidate of candidates) {
    const message = candidate.message
    if (!message || typeof message !== 'object') continue
    const result = checkAssistantMessageIdWithPriority(message as Record<string, unknown>)
    if (result.id && result.priority >= bestPriority) {
      bestId = result.id
      bestPriority = result.priority
    }
  }
  return { id: bestId, priority: bestPriority }
}

/** 检查 assistant 消息并提取 ID 和优先级 */
function checkAssistantMessageIdWithPriority(msg: Record<string, unknown>): { id: string; priority: number } {
  const author = (msg.author ?? {}) as Record<string, unknown>
  if (String(author.role ?? '') !== 'assistant') return { id: '', priority: 0 }

  const id = String(msg.id ?? '')
  if (!id) return { id: '', priority: 0 }

  const content = (msg.content ?? {}) as Record<string, unknown>
  const contentType = String(content.content_type ?? '')
  const channel = String(msg.channel ?? '')

  if (channel === 'final' && contentType === 'text') {
    return { id, priority: 3 }
  }
  if (contentType === 'text' && String(msg.status ?? '') === 'in_progress') {
    return { id, priority: 2 }
  }
  return { id, priority: 1 }
}

/** 从 SSE 事件中提取 assistant 文本 */
function extractAssistantTextFromEvent(event: Record<string, unknown>): string {
  const candidates: Array<Record<string, unknown>> = []
  if (Array.isArray(event.v)) {
    for (const item of event.v) {
      if (item && typeof item === 'object') candidates.push(item as Record<string, unknown>)
    }
  } else if (event.v && typeof event.v === 'object') {
    candidates.push(event.v as Record<string, unknown>)
  }
  if (event.message && typeof event.message === 'object') {
    candidates.push(event as Record<string, unknown>)
  }

  for (const candidate of candidates) {
    const message = candidate.message
    if (!message || typeof message !== 'object') continue
    const msg = message as Record<string, unknown>
    const author = (msg.author ?? {}) as Record<string, unknown>
    if (String(author.role ?? '').toLowerCase() !== 'assistant') continue
    const content = (msg.content ?? {}) as Record<string, unknown>
    if (content.content_type === 'text' && Array.isArray(content.parts)) {
      return (content.parts as string[]).filter((p): p is string => typeof p === 'string').join('')
    }
  }
  return ''
}

/** 轮询对话获取 sandbox 路径 */
async function pollSandboxPaths(
  ctx: ApiContext,
  conversationId: string,
  fileType: 'psd' | 'ppt',
): Promise<{ paths: string[]; messageId: string }> {
  const deadline = Date.now() + EDITABLE_FILE_TIMEOUT_SECS * 1000
  const paths: string[] = []
  let lastMessageId = ''
  let lastConversation: ChatGPTConversation | null = null

  while (Date.now() < deadline) {
    try {
      const conversation = await getConversation(ctx, conversationId)
      ctx.logger.log('debug', 'conversation 数据', { conversationId, conversation })
      lastConversation = conversation
      const mapping = conversation.mapping ?? {}

      for (const node of Object.values(mapping)) {
        const message = node.message
        if (!message) continue
        const content = message.content

        if (content.content_type === 'execution_output' && 'text' in content && typeof content.text === 'string') {
          const extracted = extractSandboxPathsFromText(content.text as string)
          for (const p of extracted) {
            if (!paths.includes(p)) paths.push(p)
          }
        }

        if (content.content_type === 'text' && 'parts' in content && Array.isArray(content.parts)) {
          const author = message.author.role
          if (author === 'assistant') {
            const text = (content.parts as string[]).filter((p): p is string => typeof p === 'string').join('')
            const extracted = extractSandboxPathsFromText(text)
            for (const p of extracted) {
              if (!paths.includes(p)) paths.push(p)
            }
          }
        }
      }

      const targetSuffixes = fileType === 'psd' ? ['.psd'] : ['.ppt', '.pptx']
      const hasTarget = paths.some(p => targetSuffixes.some(s => p.toLowerCase().endsWith(s)))

      const completion = isAssistantTurnComplete(conversation)
      if (completion.completed) {
        lastMessageId = completion.messageId
        if (hasTarget) {
          return { paths, messageId: lastMessageId }
        }
        throw new TaskCompletedNoResultError({
          message: `ChatGPT 已完成任务但未产出 ${fileType.toUpperCase()} 文件（content_type: ${completion.contentType}）`,
          conversationId,
          assistantText: completion.text,
          assistantContentType: completion.contentType,
          conversationJson: lastConversation ?? undefined,
          provider: 'chatgpt',
          code: 'SANDBOX_TASK_COMPLETED_NO_RESULT',
        })
      }

      if (hasTarget) return { paths, messageId: lastMessageId }
    } catch (error) {
      if (error instanceof TaskCompletedNoResultError) throw error
      if (error instanceof NetworkError && error.retryable) {
        ctx.logger.log('error', '轮询sandbox路径网络错误', { conversationId, message: safeErrorMessage(error) })
        await new Promise(r => setTimeout(r, EDITABLE_FILE_POLL_INTERVAL_SECS * 1000))
        continue
      }
      throw error
    }
    await new Promise(r => setTimeout(r, EDITABLE_FILE_POLL_INTERVAL_SECS * 1000))
  }
  throw new PollTimeoutError({
    message: `Sandbox 文件轮询超时: ${conversationId}`,
    conversationId,
    waitedSecs: EDITABLE_FILE_TIMEOUT_SECS,
    conversationJson: lastConversation ?? undefined,
    provider: 'chatgpt',
    code: 'SANDBOX_POLL_TIMEOUT',
  })
}

// ---- 公开方法 ----

/** 导出可编辑文件（PSD/PPT）— 付费账户路径 */
export async function exportEditableFile(
  ctx: ApiContext,
  prompt: string,
  fileType: 'psd' | 'ppt',
  images: string[] = [],
): Promise<EditableFileExportResult> {
  ctx.logger.log('debug', '导出可编辑文件')
  if (!ctx.accessToken) throw new AuthenticationError({ message: '可编辑文件功能需要 access_token', authType: 'token_expired', provider: 'chatgpt' })

  const references: ImageUploadMeta[] = images.length > 0
    ? await pMap(images, (img, i) => uploadImage(ctx, img, `image_${i + 1}.png`), 3)
    : []

  const mimeTypes = references.map(r => r.mimeType)
  const conduitToken = await prepareEditableConversation(ctx, prompt, mimeTypes)
  const conversationId = await runEditableConversation(ctx, prompt, references, conduitToken)

  const primarySuffixes = fileType === 'psd' ? ['.psd'] : ['.ppt', '.pptx']
  const primaryMimeTypes = fileType === 'psd' ? EDITABLE_PSD_MIME_TYPES : EDITABLE_PPT_MIME_TYPES
  const primaryMimeKeywords = fileType === 'psd' ? ['photoshop'] : ['presentationml.presentation', 'ms-powerpoint']

  const artifacts = await waitEditableOutputArtifacts(ctx, conversationId, primarySuffixes, primaryMimeTypes, primaryMimeKeywords)

  const primaryArtifact = artifacts.find((a: EditableFileArtifact) => primarySuffixes.some(s => a.name.toLowerCase().endsWith(s)))
  const zipArtifact = artifacts.find((a: EditableFileArtifact) => EDITABLE_ZIP_MIME_TYPES.has(a.mimeType) || a.name.toLowerCase().endsWith('.zip'))

  if (!primaryArtifact || !zipArtifact) {
    throw new AISDKError({ message: `可编辑文件导出未获得 ${fileType} 和 zip 文件`, code: 'EDITABLE_MISSING_FILES', provider: 'chatgpt' })
  }

  const primaryUrl = primaryArtifact.attachmentId
    ? await getAttachmentDownloadUrl(ctx, conversationId, primaryArtifact.attachmentId)
    : primaryArtifact.fileId
      ? await getFileDownloadUrl(ctx, primaryArtifact.fileId)
      : ''
  const zipUrl = zipArtifact.attachmentId
    ? await getAttachmentDownloadUrl(ctx, conversationId, zipArtifact.attachmentId)
    : zipArtifact.fileId
      ? await getFileDownloadUrl(ctx, zipArtifact.fileId)
      : ''

  return {
    conversationId,
    primaryPath: primaryUrl,
    zipPath: zipUrl,
  }
}

/** 下载可编辑文件二进制数据 */
export async function downloadEditableFile(ctx: ApiContext, url: string): Promise<Buffer> {
  ctx.logger.log('debug', '下载可编辑文件')
  const response = await ctx.client.request(url, {
    method: 'GET',
    signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS),
  })
  if (!response.ok) throw new NetworkError({ message: `下载文件失败: HTTP ${response.status}`, retryable: true, provider: 'chatgpt' })
  const arrayBuf = await response.arrayBuffer()
  return Buffer.from(arrayBuf)
}

/** 下载 Sandbox 文件 */
export async function downloadSandboxFile(
  ctx: ApiContext,
  conversationId: string,
  sandboxPath: string,
  messageId?: string,
): Promise<Buffer> {
  ctx.logger.log('debug', '下载sandbox文件', { conversationId, sandboxPath, messageId })
  const encodedPath = encodeURIComponent(sandboxPath)

  let downloadPath = `/backend-api/conversation/${conversationId}/interpreter/download?sandbox_path=${encodedPath}`
  if (messageId) {
    downloadPath += `&message_id=${messageId}`
  }
  const response = await ctx.request('GET', downloadPath, {
    headers: { 'Accept': '*/*' },
    timeout: DOWNLOAD_TIMEOUT_MS,
  })

  if (!response.ok) {
    throw new NetworkError({
      message: `下载 sandbox 文件失败（获取 download_url）: HTTP ${response.status}, sandbox=${sandboxPath}`,
      retryable: true,
      provider: 'chatgpt',
    })
  }

  const data = await response.json() as Record<string, unknown>
  const downloadUrl = String(data.download_url ?? '')

  if (!downloadUrl) {
    throw new NetworkError({
      message: `sandbox 文件下载未返回 download_url, sandbox=${sandboxPath}`,
      retryable: true,
      provider: 'chatgpt',
    })
  }

  const fileResponse = await ctx.client.request(downloadUrl, {
    method: 'GET',
    signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS),
  })
  if (!fileResponse.ok) {
    throw new NetworkError({
      message: `下载 sandbox 文件失败（获取文件数据）: HTTP ${fileResponse.status}, sandbox=${sandboxPath}`,
      retryable: true,
      provider: 'chatgpt',
    })
  }
  const arrayBuf = await fileResponse.arrayBuffer()
  const buf = Buffer.from(arrayBuf)
  ctx.logger.log('info', 'sandbox文件下载完成', { size: buf.length })
  return buf
}

/** 生成可编辑文件 — 免费账户路径（Sandbox 执行） */
export async function generateSandboxFile(
  ctx: ApiContext,
  prompt: string,
  fileType: 'psd' | 'ppt',
  images: string[] = [],
): Promise<SandboxFileResult> {
  const formatHint = fileType === 'psd' ? EDITABLE_FILE_PSD_HINT : EDITABLE_FILE_PPT_HINT
  const effectivePrompt = `${prompt}${formatHint}`
  ctx.logger.log('debug', '生成sandbox文件', { prompt: effectivePrompt, fileType })
  if (!ctx.accessToken) throw new AuthenticationError({ message: '文件生成功能需要 access_token', authType: 'token_expired', provider: 'chatgpt' })

  const references: ImageUploadMeta[] = images.length > 0
    ? await pMap(images, (img, i) => uploadImage(ctx, img, `image_${i + 1}.png`), 3)
    : []

  const mimeTypes = references.map(r => r.mimeType)
  const conduitToken = await prepareEditableConversation(ctx, effectivePrompt, mimeTypes)

  const savedVersion = ctx.clientVersion
  const savedBuild = ctx.clientBuildNumber
  let conversationId = ''
  let assistantMessageId = ''
  let assistantMessageIdPriority = 0
  const sandboxPaths: string[] = []
  const assistantTexts: string[] = []

  try {
    ctx.clientVersion = EDITABLE_FILE_CLIENT_VERSION
    ctx.clientBuildNumber = EDITABLE_FILE_CLIENT_BUILD_NUMBER

    await ctx.bootstrap()
    const requirements = await ctx.getChatRequirements()

    const message: Record<string, unknown> = { id: newUuid(), author: { role: 'user' }, create_time: Date.now() / 1000 }
    if (references.length > 0) {
      const parts: unknown[] = references.map(ref => ({
        content_type: 'image_asset_pointer',
        asset_pointer: `sediment://${ref.fileId}`,
        size_bytes: ref.fileSize,
        width: ref.width,
        height: ref.height,
      }))
      parts.push(effectivePrompt)
      message.content = { content_type: 'multimodal_text', parts }
      message.metadata = {
        attachments: references.map(ref => ({
          id: ref.fileId,
          size: ref.fileSize,
          name: ref.fileName,
          mime_type: ref.mimeType,
          width: ref.width,
          height: ref.height,
          source: 'library',
          is_big_paste: false,
        })),
        developer_mode_connector_ids: [],
        selected_sources: [],
        selected_github_repos: [],
        selected_all_github_repos: false,
        serialization_metadata: { custom_symbol_offsets: [] },
      }
    } else {
      message.content = { content_type: 'text', parts: [effectivePrompt] }
    }

    const { timezone, timezoneOffsetMin } = ctx.chatTarget()
    const path = '/backend-api/f/conversation'
    const headers = buildSSERequestHeaders(requirements, conduitToken)

    const response = await sendSSERequest(ctx, path, {
      action: 'next',
      messages: [message],
      parent_message_id: 'client-created-root',
      model: EDITABLE_FILE_MODEL,
      client_prepare_state: 'sent',
      timezone_offset_min: timezoneOffsetMin,
      timezone,
      conversation_mode: { kind: 'primary_assistant' },
      enable_message_followups: true,
      system_hints: [],
      supports_buffering: true,
      supported_encodings: ['v1'],
      client_contextual_info: buildClientContextualInfo({ time_since_loaded: 401, page_height: 1138, page_width: 803, pixel_ratio: 2 }),
      paragen_cot_summary_display_override: 'allow',
      force_parallel_switch: 'auto',
      thinking_effort: EDITABLE_FILE_THINKING_EFFORT,
    }, ctx.buildHeaders(path, headers), SSE_TIMEOUT_MS)

    if (!response.ok) throw new NetworkError({ message: `文件生成对话失败: HTTP ${response.status}`, retryable: true, provider: 'chatgpt' })

    if (response.body) {
      for await (const data of iterSSEData(response)) {
        const convId = extractConversationId(data)
        if (convId) conversationId = convId

        try {
          const parsed = JSON.parse(data) as Record<string, unknown>
          const sandboxFromEvent = extractSandboxPathsFromEvent(parsed)
          for (const sp of sandboxFromEvent) {
            if (!sandboxPaths.includes(sp)) sandboxPaths.push(sp)
          }
          const text = extractAssistantTextFromEvent(parsed)
          if (text) assistantTexts.push(text)
          const msgResult = extractAssistantMessageIdWithPriority(parsed)
          if (msgResult.id && msgResult.priority >= assistantMessageIdPriority) {
            assistantMessageId = msgResult.id
            assistantMessageIdPriority = msgResult.priority
            ctx.logger.log('debug', '提取到assistant消息ID', { messageId: msgResult.id, priority: msgResult.priority })
          }
        } catch (error) {
          ctx.logger.log('error', '解析SSE事件失败', { message: safeErrorMessage(error) })
        }
      }
    }
  } finally {
    ctx.clientVersion = savedVersion
    ctx.clientBuildNumber = savedBuild
  }

  if (!conversationId) throw new AISDKError({ message: '文件生成对话未返回 conversation_id', code: 'SANDBOX_NO_CONVERSATION_ID', provider: 'chatgpt' })

  if (sandboxPaths.length === 0 && assistantTexts.length > 0) {
    const fullText = assistantTexts.join('')
    const extracted = extractSandboxPathsFromText(fullText)
    for (const sp of extracted) {
      if (!sandboxPaths.includes(sp)) sandboxPaths.push(sp)
    }
  }

  if (sandboxPaths.length === 0) {
    const polled = await pollSandboxPaths(ctx, conversationId, fileType)
    for (const sp of polled.paths) {
      if (!sandboxPaths.includes(sp)) sandboxPaths.push(sp)
    }
    if (polled.messageId) assistantMessageId = polled.messageId
  }

  if (!assistantMessageId) {
    const maxAttempts = 6
    const waitMs = 3000
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      if (attempt > 0) await new Promise(r => setTimeout(r, waitMs))
      try {
        const conversation = await getConversation(ctx, conversationId)
        ctx.logger.log('debug', 'conversation 数据', { conversationId, conversation })
        const completion = isAssistantTurnComplete(conversation)
        if (completion.completed && completion.messageId) {
          assistantMessageId = completion.messageId
          ctx.logger.log('debug', '从对话详情获取assistant消息ID', { messageId: assistantMessageId, attempt })
          break
        }
        if (attempt === maxAttempts - 1) {
          const mapping = conversation.mapping ?? {}
          for (const node of Object.values(mapping)) {
            const message = node.message
            if (!message) continue
            if (message.author.role === 'assistant') {
              const id = message.id ?? ''
              if (id) {
                assistantMessageId = id
                ctx.logger.log('debug', '从对话详情兜底获取assistant消息ID', { messageId: id, attempt })
                break
              }
            }
          }
        }
      } catch (error) {
        ctx.logger.log('warn', '获取对话详情失败', { conversationId, attempt, message: safeErrorMessage(error) })
      }
    }
  }

  if (sandboxPaths.length === 0) {
    throw new AISDKError({ message: `文件生成未返回 sandbox 路径: ${conversationId}`, code: 'SANDBOX_NO_PATH', provider: 'chatgpt' })
  }

  const targetSuffixes = fileType === 'psd' ? ['.psd'] : ['.ppt', '.pptx']
  const fileSuffix = targetSuffixes.find(s => sandboxPaths.some(p => p.toLowerCase().endsWith(s))) ?? targetSuffixes[0]
  const primaryPath = sandboxPaths.find(p => p.toLowerCase().endsWith(fileSuffix)) ?? sandboxPaths[0]
  const zipPath = sandboxPaths.find(p => p.toLowerCase().endsWith('.zip'))

  ctx.logger.log('info', 'sandbox文件生成完成', { primaryPath, conversationId })

  return {
    conversationId,
    sandboxPaths,
    primaryPath,
    zipPath: zipPath ?? null,
    messageId: assistantMessageId,
  }
}

/** 上传任意文件（图片/文档/数据文件等） */
export async function uploadFile(
  ctx: ApiContext,
  fileData: string | Buffer,
  fileName: string,
  mimeType: string,
  useCase: 'multimodal' | 'file_upload' = 'multimodal',
): Promise<FileUploadMeta> {
  const data = typeof fileData === 'string'
    ? (fileData.includes(',') ? base64ToBuffer(fileData.split(',')[1]!) : base64ToBuffer(fileData))
    : fileData
  ctx.logger.log('debug', '上传文件开始', { mimeType, dataSize: data.length, fileName })

  // Step 1: 获取上传 URL
  const path = '/backend-api/files'
  const createRes = await ctx.request('POST', path, {
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: { file_name: fileName, file_size: data.length, use_case: useCase },
    timeout: LONG_TIMEOUT_MS,
  })
  if (!createRes.ok) throw new NetworkError({ message: `创建文件失败: HTTP ${createRes.status}`, retryable: false, provider: 'chatgpt' })
  const uploadMeta = await createRes.json() as { upload_url: string; file_id: string }

  // Step 2: 上传到 Azure Blob
  const uploadRes = await ctx.client.request(uploadMeta.upload_url, {
    method: 'PUT',
    headers: {
      'Content-Type': mimeType,
      'x-ms-blob-type': 'BlockBlob',
      'x-ms-version': '2020-04-08',
      'Origin': ctx.baseUrl,
      'Referer': ctx.baseUrl + '/',
      'User-Agent': ctx.userAgent,
    },
    body: new Uint8Array(data),
  })
  if (!uploadRes.ok) throw new NetworkError({ message: `上传文件失败: HTTP ${uploadRes.status}`, retryable: false, provider: 'chatgpt' })

  // Step 3: 确认上传
  const confirmPath = `/backend-api/files/${uploadMeta.file_id}/uploaded`
  const confirmRes = await ctx.request('POST', confirmPath, {
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: {},
    timeout: LONG_TIMEOUT_MS,
  })
  if (!confirmRes.ok) throw new NetworkError({ message: `确认上传失败: HTTP ${confirmRes.status}`, retryable: false, provider: 'chatgpt' })

  const result: FileUploadMeta = {
    fileId: uploadMeta.file_id,
    fileName,
    fileSize: data.length,
    mimeType,
  }
  ctx.logger.log('info', '上传文件完成', { fileId: result.fileId, fileName })
  return result
}

// 需要从 api-image.ts 导入的函数（避免循环依赖，直接引用）
import { uploadImage } from './api-image.js'
import { getFileDownloadUrl, getAttachmentDownloadUrl } from './api-image.js'
import { base64ToBuffer } from '../../utils/base64.js'
import type { FileUploadMeta } from './types.js'
import { AuthenticationError } from '../../core/errors.js'

/**
 * api-image — 图片相关方法
 *
 * 从 ChatGPTApiClient 中提取的图片功能：
 * - 图片上传
 * - 图片生成 SSE 流
 * - 图片结果轮询
 * - 图片 URL 解析与下载
 */

import type {
  ChatRequirements,
  ImageUploadMeta,
  ChatGPTConversation,
  PollImageProgress,
  ResolveImageProgress,
} from './types.js'
import type { ApiContext } from './api-context.js'
import {
  safeErrorMessage,
  iterSSEData,
  extractIdsFromContent,
  deduplicateBuffers,
  buildClientContextualInfo,
  buildSSERequestHeaders,
  sendSSERequest,
  isAssistantTurnComplete,
} from './api-helpers.js'
import { getConversation } from './api-conversation.js'
import {
  CODEX_IMAGE_MODEL,
  LONG_TIMEOUT_MS,
  DOWNLOAD_TIMEOUT_MS,
  SSE_TIMEOUT_MS,
} from './constants.js'
import { splitImageModel } from './regex.js'
import { newUuid } from '../../utils/uuid.js'
import { base64ToBuffer } from '../../utils/base64.js'
import { parseImageDimensions } from '../../utils/file.js'
import { pMap } from '../../utils/concurrency.js'
import {
  NetworkError,
  AuthenticationError,
  PollTimeoutError,
  TaskCompletedNoResultError,
} from '../../core/errors.js'

/** 图片模型 slug 映射 */
export function imageModelSlug(model: string): string {
  const [, baseModel] = splitImageModel(model)
  if (!baseModel || baseModel === 'auto') return 'auto'
  if (baseModel === 'gpt-image-2') return 'gpt-5-3'
  if (baseModel === CODEX_IMAGE_MODEL) return baseModel
  return 'auto'
}

/** 图片轮询进度事件（每次轮询循环 yield 一次） */
export type { PollImageProgress, ResolveImageProgress } from './types.js'

/**
 * 轮询图片结果 — 流式版本。
 *
 * 每次 while 循环 yield 一个 `PollImageProgress`（含已耗时、第几次尝试、当前累积的 fileIds/sedimentIds）。
 * 成功时 yield 一个 `isFinal: true` 事件并 return；超时抛 `PollTimeoutError`；
 * 任务完成但无图片抛 `TaskCompletedNoResultError`。
 *
 * 保留原有的 initialWait / imagePollInterval / timeout / 错误类型逻辑不变。
 */
export async function* pollImageResults(
  ctx: ApiContext,
  conversationId: string,
  timeoutSecs?: number,
  initialFileIds?: string[],
  initialSedimentIds?: string[],
): AsyncGenerator<PollImageProgress> {
  const timeout = timeoutSecs ?? ctx.imagePollTimeout
  ctx.logger.log('debug', '开始轮询图片结果', { conversationId, timeout })
  const start = Date.now()
  const fileIds = [...(initialFileIds ?? [])]
  const sedimentIds = [...(initialSedimentIds ?? [])]
  let lastConversation: ChatGPTConversation | null = null
  let attempt = 0

  const initialWait = ctx.imagePollInitialWait * 1000
  await new Promise(r => setTimeout(r, initialWait))

  while (Date.now() - start < timeout * 1000) {
    attempt += 1
    try {
      const conversation = await getConversation(ctx, conversationId)
      ctx.logger.log('debug', 'conversation 数据', { conversationId, conversation })
      lastConversation = conversation
      const mapping = conversation.mapping ?? {}

      for (const node of Object.values(mapping)) {
        const message = node.message
        if (!message) continue
        const role = message.author.role.toLowerCase()

        // 跳过 user 消息
        if (role === 'user') continue

        // 使用递归提取替代 JSON.stringify + 正则
        const { fileIds: newFileIds, sedimentIds: newSedimentIds } = extractIdsFromContent(message.content)
        for (const id of newFileIds) {
          if (!fileIds.includes(id)) fileIds.push(id)
        }
        for (const id of newSedimentIds) {
          if (!sedimentIds.includes(id)) sedimentIds.push(id)
        }
      }

      const elapsed = Date.now() - start
      ctx.logger.log('info', '轮询图片结果', { attempt, elapsed, fileIds, sedimentIds })
      if (fileIds.length > 0 || sedimentIds.length > 0) {
        ctx.logger.log('info', '轮询完成', { fileIds, sedimentIds })
        yield { elapsed, attempt, fileIds: [...fileIds], sedimentIds: [...sedimentIds], isFinal: true }
        return
      }

      // 本次轮询未发现图片，yield 中间进度
      yield { elapsed, attempt, fileIds: [...fileIds], sedimentIds: [...sedimentIds], isFinal: false }

      const completion = isAssistantTurnComplete(conversation)
      if (completion.completed) {
        throw new TaskCompletedNoResultError({
          message: `ChatGPT 已完成任务但未产出图片（content_type: ${completion.contentType}）`,
          conversationId,
          assistantText: completion.text,
          assistantContentType: completion.contentType,
          conversationJson: lastConversation ?? undefined,
          provider: 'chatgpt',
          code: 'IMAGE_TASK_COMPLETED_NO_RESULT',
        })
      }
    } catch (error) {
      if (error instanceof TaskCompletedNoResultError) throw error
      if (error instanceof NetworkError && error.retryable) {
        ctx.logger.log('error', '轮询图片结果网络错误', { message: safeErrorMessage(error) })
        await new Promise(r => setTimeout(r, 5000))
        continue
      }
      throw error
    }
    await new Promise(r => setTimeout(r, ctx.imagePollInterval * 1000))
  }
  ctx.logger.log('warn', '轮询超时', { conversationId, timeout })
  throw new PollTimeoutError({
    message: `ChatGPT 生图超时（已等待 ${timeout} 秒）`,
    conversationId,
    waitedSecs: timeout,
    conversationJson: lastConversation ?? undefined,
    provider: 'chatgpt',
    code: 'IMAGE_POLL_TIMEOUT',
  })
}

/**
 * 解析图片 URL — 流式版本。
 *
 * 透传 `pollImageResults` 的每次轮询进度事件（kind: 'poll'），
 * 轮询结束后解析下载 URL 并 yield 一个 `kind: 'urls'` 事件。
 *
 * 保留原有的 PollTimeoutError / TaskCompletedNoResultError 透传与降级日志逻辑。
 */
export async function* resolveImageUrls(
  ctx: ApiContext,
  conversationId: string,
  fileIds: string[],
  sedimentIds: string[],
  poll: boolean = true,
): AsyncGenerator<ResolveImageProgress> {
  ctx.logger.log('debug', '解析图片URL', { fileIds, sedimentIds })
  if (poll && conversationId) {
    try {
      for await (const ev of pollImageResults(ctx, conversationId, undefined, fileIds, sedimentIds)) {
        yield { kind: 'poll', elapsed: ev.elapsed, attempt: ev.attempt, fileIds: ev.fileIds, sedimentIds: ev.sedimentIds, isFinal: ev.isFinal }
        if (ev.isFinal) {
          fileIds = ev.fileIds
          sedimentIds = ev.sedimentIds
        }
      }
    } catch (error) {
      if (error instanceof PollTimeoutError || error instanceof TaskCompletedNoResultError) {
        throw error
      }
      ctx.logger.log('error', '轮询图片结果失败', { message: safeErrorMessage(error) })
    }
  }

  // 过滤掉已存在于 sedimentIds 中的 ID（extractIdsFromContent 会将 sediment://file_00000000... 同时匹配到两个列表）
  const uniqueFileIds = fileIds.filter(id => id !== 'file_upload' && !sedimentIds.includes(id))
  const fileIdTasks = uniqueFileIds
    .map(async (fileId) => {
      try {
        return await getFileDownloadUrl(ctx, fileId)
      } catch (error) {
        ctx.logger.log('error', '解析文件URL失败', { fileId, message: safeErrorMessage(error) })
        return null
      }
    })
  const sedimentTasks = sedimentIds.map(async (sedimentId) => {
    try {
      return await getAttachmentDownloadUrl(ctx, conversationId, sedimentId)
    } catch (error) {
      ctx.logger.log('error', '解析附件URL失败', { sedimentId, message: safeErrorMessage(error) })
      return null
    }
  })
  const allResults = await Promise.all([...fileIdTasks, ...sedimentTasks])
  const urls = [...new Set(allResults.filter((u): u is string => !!u))]
  ctx.logger.log('info', 'URL解析完成', { urls })
  yield { kind: 'urls', urls }
}

/** 获取文件下载 URL */
export async function getFileDownloadUrl(ctx: ApiContext, fileId: string): Promise<string> {
  const path = `/backend-api/files/${fileId}/download`
  const response = await ctx.request('GET', path, {
    headers: { 'Accept': 'application/json' },
    timeout: LONG_TIMEOUT_MS,
  })
  if (!response.ok) throw new NetworkError({ message: `获取下载 URL 失败: HTTP ${response.status}`, retryable: true, provider: 'chatgpt' })
  const data = await response.json() as Record<string, unknown>
  return String(data.download_url ?? data.url ?? '')
}

/** 获取附件下载 URL（sediment:// 类型指针） */
export async function getAttachmentDownloadUrl(ctx: ApiContext, conversationId: string, attachmentId: string): Promise<string> {
  const path = `/backend-api/files/download/${attachmentId}?conversation_id=${conversationId}&inline=false&download_intent=false`
  const response = await ctx.request('GET', path, {
    headers: { 'Accept': 'application/json' },
    timeout: LONG_TIMEOUT_MS,
  })
  if (!response.ok) throw new NetworkError({ message: `获取附件下载 URL 失败: HTTP ${response.status}`, retryable: true, provider: 'chatgpt' })
  const data = await response.json() as Record<string, unknown>
  return String(data.download_url ?? data.url ?? '')
}

/** 下载图片二进制数据（并行，使用哈希去重） */
export async function downloadImageBytes(ctx: ApiContext, urls: string[]): Promise<Buffer[]> {
  ctx.logger.log('debug', '下载图片', { urlCount: urls.length })
  const results = await pMap(urls, async (url) => {
    try {
      // 从完整 URL 提取路径，构建认证头（download_url 端点需要 Authorization）
      const urlObj = new URL(url)
      const headers = ctx.buildHeaders(urlObj.pathname)
      const response = await ctx.client.request(url, {
        method: 'GET',
        headers,
        signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS),
      })
      if (!response.ok) {
        ctx.logger.log('error', '下载图片HTTP错误', { url, status: response.status, statusText: response.statusText })
        return null
      }
      const arrayBuf = await response.arrayBuffer()
      const buf = Buffer.from(arrayBuf)
      ctx.logger.log('debug', '下载图片数据', { url, size: buf.length, contentType: response.headers.get('content-type'), firstBytes: buf.subarray(0, 8).toString('hex') })
      return buf
    } catch (error) {
      ctx.logger.log('error', '下载图片失败', { url, message: safeErrorMessage(error) })
      return null
    }
  }, 3)
  const images = deduplicateBuffers(results)
  ctx.logger.log('info', '图片下载完成', { count: images.length })
  return images
}

/** 上传图片 */
export async function uploadImage(ctx: ApiContext, imageData: string, fileName: string = 'image.png'): Promise<ImageUploadMeta> {
  const payload = imageData.includes(',') ? imageData.split(',')[1] : imageData
  const data = base64ToBuffer(payload)
  const mimeMatch = imageData.match(/^data:([^;]+);base64,/)
  const mimeType = mimeMatch?.[1] ?? 'image/png'
  ctx.logger.log('debug', '上传图片开始', { mimeType, dataSize: data.length })

  const { width, height } = parseImageDimensions(data)

  // Step 1: 获取上传 URL
  const path = '/backend-api/files'
  const createRes = await ctx.request('POST', path, {
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: { file_name: fileName, file_size: data.length, use_case: 'multimodal', width, height },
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

  const result: ImageUploadMeta = {
    fileId: uploadMeta.file_id,
    fileName,
    fileSize: data.length,
    mimeType,
    width,
    height,
  }
  ctx.logger.log('info', '上传图片完成', { fileId: result.fileId, width: result.width, height: result.height })
  return result
}

/** 准备图片对话 */
export async function prepareImageConversation(
  ctx: ApiContext,
  prompt: string,
  requirements: ChatRequirements,
  model: string,
): Promise<string> {
  ctx.logger.log('debug', '准备图片会话', { prompt, model, imageCount: 0 })
  const path = '/backend-api/f/conversation/prepare'
  const slug = imageModelSlug(model)
  const { timezone, timezoneOffsetMin } = ctx.chatTarget()
  const payload = {
    action: 'next',
    fork_from_shared_post: false,
    parent_message_id: newUuid(),
    model: slug,
    client_prepare_state: 'success',
    timezone_offset_min: timezoneOffsetMin,
    timezone,
    conversation_mode: { kind: 'primary_assistant' },
    system_hints: ['picture_v2'],
    partial_query: { id: newUuid(), author: { role: 'user' }, content: { content_type: 'text', parts: [prompt] } },
    supports_buffering: true,
    supported_encodings: ['v1'],
    client_contextual_info: { app_name: 'chatgpt.com' },
  }
  const response = await ctx.request('POST', path, {
    headers: { 'Content-Type': 'application/json', 'Accept': '*/*', 'OpenAI-Sentinel-Chat-Requirements-Token': requirements.token },
    body: payload,
    timeout: LONG_TIMEOUT_MS,
  })
  if (!response.ok) throw new NetworkError({ message: `准备图片对话失败: HTTP ${response.status}`, retryable: true, provider: 'chatgpt' })
  const data = await response.json() as { conduit_token?: string }
  return data.conduit_token ?? ''
}

/** 启动图片生成 SSE */
export async function startImageGeneration(
  ctx: ApiContext,
  prompt: string,
  requirements: ChatRequirements,
  conduitToken: string,
  model: string,
  references?: ImageUploadMeta[],
): Promise<Response> {
  ctx.logger.log('debug', '开始图片生成SSE流', { model })
  const slug = imageModelSlug(model)
  const parts: unknown[] = []
  if (references?.length) {
    for (const ref of references) {
      parts.push({
        content_type: 'image_asset_pointer',
        asset_pointer: `file-service://${ref.fileId}`,
        width: ref.width,
        height: ref.height,
        size_bytes: ref.fileSize,
      })
    }
    parts.push(prompt)
  } else {
    parts.push(prompt)
  }

  const content = references?.length
    ? { content_type: 'multimodal_text', parts }
    : { content_type: 'text', parts: [prompt] }

  const metadata: Record<string, unknown> = {
    developer_mode_connector_ids: [],
    selected_github_repos: [],
    selected_all_github_repos: false,
    system_hints: ['picture_v2'],
    serialization_metadata: { custom_symbol_offsets: [] },
  }
  if (references?.length) {
    metadata.attachments = references.map(ref => ({
      id: ref.fileId,
      mimeType: ref.mimeType,
      name: ref.fileName,
      size: ref.fileSize,
      width: ref.width,
      height: ref.height,
    }))
  }

  const { timezone, timezoneOffsetMin } = ctx.chatTarget()
  const payload = {
    action: 'next',
    messages: [{
      id: newUuid(),
      author: { role: 'user' },
      create_time: Date.now() / 1000,
      content,
      metadata,
    }],
    parent_message_id: newUuid(),
    model: slug,
    client_prepare_state: 'sent',
    timezone_offset_min: timezoneOffsetMin,
    timezone,
    conversation_mode: { kind: 'primary_assistant' },
    enable_message_followups: true,
    system_hints: ['picture_v2'],
    supports_buffering: true,
    supported_encodings: ['v1'],
    client_contextual_info: buildClientContextualInfo({ time_since_loaded: 1200, page_height: 1072, page_width: 1724, pixel_ratio: 1.2 }),
    paragen_cot_summary_display_override: 'allow',
    force_parallel_switch: 'auto',
  }

  const headers = buildSSERequestHeaders(requirements, conduitToken)
  const path = '/backend-api/f/conversation'
  return sendSSERequest(ctx, path, payload, ctx.buildHeaders(path, headers), SSE_TIMEOUT_MS)
}

/** 流式图片对话 */
export async function* streamPictureConversation(
  ctx: ApiContext,
  prompt: string,
  model: string,
  images: string[],
): AsyncIterable<string> {
  ctx.logger.log('debug', '流式图片对话', { model, imageCount: images.length })
  if (!ctx.accessToken) throw new AuthenticationError({ message: '图片功能需要 access_token', authType: 'token_expired', provider: 'chatgpt' })

  const references: ImageUploadMeta[] = images.length > 0
    ? await pMap(images, (img, i) => uploadImage(ctx, img, `image_${i + 1}.png`), 3)
    : []

  await ctx.bootstrap()
  const requirements = await ctx.getChatRequirements()
  const conduitToken = await prepareImageConversation(ctx, prompt, requirements, model)
  const response = await startImageGeneration(ctx, prompt, requirements, conduitToken, model, references)
  if (!response.ok) throw new NetworkError({ message: `启动图片生成失败: HTTP ${response.status}`, retryable: true, provider: 'chatgpt' })

  yield* iterSSEData(response)
}

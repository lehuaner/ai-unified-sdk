import type { ChatGPTApiClient } from '../api.js'
import type { ImageToImageRequest, ImageToImageResponse, ImageItem, ImageToImageProcessEvent } from '../../../capabilities/index.js'
import { iterConversationPayloads } from './conversation.js'
import { bufferToBase64 } from '../../../utils/base64.js'
import { toBuffer } from '../../../utils/file.js'
import { ContentPolicyError, AISDKError, PollTimeoutError, TaskCompletedNoResultError } from '../../../core/errors.js'
import { newUuid } from '../../../utils/uuid.js'

/** 流式图生图 */
export async function* streamImageEdit(
  api: ChatGPTApiClient,
  request: ImageToImageRequest,
): AsyncIterable<ImageToImageProcessEvent> {
  const prompt = request.prompt
  const model = request.model ?? 'auto'

  yield { type: 'progress', stage: 'uploading', message: `正在上传 ${request.images.length} 张图片...` }

  // 转换图片为 base64
  const images: string[] = request.images.map((img: { data: Buffer | ArrayBuffer | string; mimeType: string }) => {
    const buf = toBuffer(img.data)
    const b64 = bufferToBase64(buf)
    return `data:${img.mimeType};base64,${b64}`
  })

  yield { type: 'progress', stage: 'generating', message: '正在发送编辑请求...' }

  const payloads = api.streamPictureConversation(prompt, model, images)
  const events = iterConversationPayloads(payloads)

  let conversationId = ''
  let fileIds: string[] = []
  let sedimentIds: string[] = []
  let blocked = false

  for await (const event of events) {
    conversationId = event.conversationId || conversationId
    fileIds = event.fileIds.length > 0 ? event.fileIds : fileIds
    sedimentIds = event.sedimentIds.length > 0 ? event.sedimentIds : sedimentIds
    blocked = event.blocked || blocked
    if (event.type === 'conversation.delta') {
      yield { type: 'progress', stage: 'generating', message: event.delta || '编辑中...', conversationId }
    }
  }

  if (blocked && !fileIds.length && !sedimentIds.length) {
    throw new ContentPolicyError({ message: '图片编辑被内容策略拦截', provider: 'chatgpt', traceId: conversationId })
  }

  if (!fileIds.length && !sedimentIds.length) {
    yield { type: 'progress', stage: 'polling', message: `正在轮询编辑结果 (conversation: ${conversationId.slice(0, 8)}...)`, conversationId }
    try {
      const polled = await api.pollImageResults(conversationId)
      fileIds = polled.fileIds
      sedimentIds = polled.sedimentIds
    } catch (error) {
      if (error instanceof PollTimeoutError && error.conversationJson) {
        const fallbackText = JSON.stringify(error.conversationJson, null, 2)
        const imageItems: ImageItem[] = [{
          b64Json: Buffer.from(fallbackText, 'utf-8').toString('base64'),
          revisedPrompt: `[轮询超时回退] conversation_${error.conversationId}`,
        }]
        const response: ImageToImageResponse = {
          id: newUuid(),
          images: imageItems,
          created: Math.floor(Date.now() / 1000),
          model,
        }
        yield { type: 'result', data: response }
        return
      }
      if (error instanceof TaskCompletedNoResultError) {
        const text = error.assistantText || '任务完成但未产出图片'
        const imageItems: ImageItem[] = [{
          b64Json: Buffer.from(text, 'utf-8').toString('base64'),
          revisedPrompt: `[任务完成无图片] content_type: ${error.assistantContentType}`,
        }]
        const response: ImageToImageResponse = {
          id: newUuid(),
          images: imageItems,
          created: Math.floor(Date.now() / 1000),
          model,
        }
        yield { type: 'progress', stage: 'task_completed_no_result', message: `任务完成但未产出图片: ${error.assistantContentType}`, conversationId }
        yield { type: 'result', data: response }
        return
      }
      if (error instanceof PollTimeoutError) {
        const fallbackText = error.message
        const imageItems: ImageItem[] = [{
          b64Json: Buffer.from(fallbackText, 'utf-8').toString('base64'),
          revisedPrompt: `[轮询超时] conversation_${error.conversationId}`,
        }]
        const response: ImageToImageResponse = {
          id: newUuid(),
          images: imageItems,
          created: Math.floor(Date.now() / 1000),
          model,
        }
        yield { type: 'result', data: response }
        return
      }
      throw new AISDKError({ message: `图片编辑超时: ${error instanceof Error ? error.message : String(error)}`, code: 'IMAGE_POLL_TIMEOUT', provider: 'chatgpt' })
    }
  }

  yield { type: 'progress', stage: 'resolving_urls', message: `正在解析图片 URL (fileIds: ${fileIds.length}, sedimentIds: ${sedimentIds.length})`, conversationId }
  const urls = await api.resolveImageUrls(conversationId, fileIds, sedimentIds, false)
  if (!urls.length) throw new AISDKError({ message: '未能获取图片下载地址', code: 'IMAGE_NO_URLS', provider: 'chatgpt' })

  yield { type: 'progress', stage: 'downloading', message: `正在下载 ${urls.length} 张图片...`, conversationId }
  const imageBuffers = await api.downloadImageBytes(urls)
  const imageItems: ImageItem[] = imageBuffers.map(buf => ({
    b64Json: bufferToBase64(buf),
    revisedPrompt: prompt,
  }))

  const response: ImageToImageResponse = {
    id: newUuid(),
    images: imageItems,
    created: Math.floor(Date.now() / 1000),
    model,
  }

  yield { type: 'result', data: response }
}

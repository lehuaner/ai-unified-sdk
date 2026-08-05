/**
 * ChatGPT 图像生成能力实现
 *
 * 包装 streamPictureConversation，实现 ImageGenerationCapability 接口。
 * 与 RunningHub 的 RHImageGeneration 接口一致，供 withPipeline 统一调度。
 */

import type {
  ImageGenerationCapability,
  ImageGenerationRequest,
  ImageGenerationResponse,
  ImageGenerationProcessEvent,
} from '../../../capabilities/image-generation.js'
import type { MediaItem, TextPart, ImagePart } from '../../../capabilities/shared.js'
import type { TaskHandle } from '../../../core/task.js'
import type { ApiContext } from '../api-context.js'
import { streamPictureConversation, resolveImageUrls, downloadImageBytes } from '../api-image.js'
import { extractIdsFromContent, safeErrorMessage } from '../api-helpers.js'
import { iterConversationPayloads } from '../protocol/conversation.js'
import { bufferToDataUri } from '../../../utils/base64.js'
import { newUuid } from '../../../utils/uuid.js'
import { createTaskHandle } from '../../../core/task.js'

/**
 * 判断错误是否为 SSE 流的网络中断类错误（terminated / UND_ERR_ABORTED / ECONNRESET / fetch failed 等）。
 * 这类错误不代表生成失败——ChatGPT 后端可能已完成生成，可通过轮询 conversation 恢复结果。
 */
function isStreamInterruption(error: unknown): boolean {
  if (!error) return false
  const name = (error as { name?: string }).name ?? ''
  const code = (error as { code?: string }).code ?? ''
  const cause = (error as { cause?: { code?: string; name?: string } }).cause
  const causeCode = cause?.code ?? ''
  const causeName = cause?.name ?? ''
  const msg = safeErrorMessage(error).toLowerCase()

  // undici / node fetch 网络中断标识
  const abortSignals = ['terminated', 'und_err_aborted', 'und_err_socket', 'und_err_fetch']
  if (abortSignals.includes(name.toLowerCase()) || abortSignals.includes(code.toLowerCase())) return true
  if (abortSignals.includes(causeName.toLowerCase()) || abortSignals.includes(causeCode.toLowerCase())) return true

  // 系统级网络错误
  const sysSignals = ['econnreset', 'econnrefused', 'etimedout', 'enotfound', 'epipe', 'eai_again']
  if (sysSignals.includes(code.toLowerCase()) || sysSignals.includes(causeCode.toLowerCase())) return true

  // fetch failed 是 undici 包装错误最常见的 message
  if (name === 'TypeError' && msg.includes('fetch failed')) return true
  if (msg.includes('terminated') || msg.includes('fetch failed') || msg.includes('econnreset')) return true

  // AbortError（手动/超时中断）
  if (name === 'AbortError' || code === 'ABORT_ERR') return true

  return false
}

/** ChatGPT 图像生成能力 */
export class ChatGPTImageGeneration implements ImageGenerationCapability {
  private readonly ctx: ApiContext

  constructor(ctx: ApiContext) {
    this.ctx = ctx
  }

  async generate(req: ImageGenerationRequest): Promise<ImageGenerationResponse> {
    const items: MediaItem[] = []
    for await (const event of this.generateStream(req)) {
      if (event.type === 'result') {
        return event.data
      }
    }
    return { id: newUuid(), created: Date.now(), model: req.model ?? 'auto', items }
  }

  async *generateStream(req: ImageGenerationRequest): AsyncIterable<ImageGenerationProcessEvent> {
    const model = req.model ?? 'auto'
    const startTime = Date.now()
    const elapsed = () => Date.now() - startTime

    const { prompt, imageUrls } = await this.extractPromptAndImages(req)

    // 阶段 1: 开始生成（上传图片 + chat-req + 准备会话由 streamPictureConversation 内部完成）
    yield {
      type: 'progress',
      stage: 'starting',
      message: imageUrls.length > 0 ? `上传 ${imageUrls.length} 张参考图并准备会话` : '准备会话并请求生成',
      elapsed: elapsed(),
      detail: { referenceImageCount: imageUrls.length },
    }

    const payloads = streamPictureConversation(this.ctx, prompt, model, imageUrls)

    // 收集 SSE payloads，提取图片 ID；透传 conversation.progress 的 responding 事件
    const fileIds: string[] = []
    const sedimentIds: string[] = []
    let conversationId = ''
    let textOutput = ''
    let responded = false

    try {
      for await (const event of iterConversationPayloads(payloads)) {
        // 透传 SSE 流中 assistant 开始返回内容的事件
        if (!responded && event.type === 'conversation.progress' && event.stage === 'responding') {
          responded = true
          if (event.conversationId) conversationId = event.conversationId
          yield {
            type: 'progress',
            stage: 'responding',
            message: 'ChatGPT 开始返回内容',
            elapsed: elapsed(),
            conversationId,
          }
        }

        // 累积 conversationId
        if (event.conversationId && !conversationId) conversationId = event.conversationId

        // 合并 iterConversationPayloads 已提取的累积状态
        for (const id of event.fileIds) {
          if (!fileIds.includes(id)) fileIds.push(id)
        }
        for (const id of event.sedimentIds) {
          if (!sedimentIds.includes(id)) sedimentIds.push(id)
        }

        // 防御性递归提取：从原始事件 message.content 中补充提取 ID 与文本
        const raw = event.raw
        if (raw) {
          const rawMessage = (raw.message ?? (raw.v && typeof raw.v === 'object' ? (raw.v as Record<string, unknown>).message : undefined)) as
            | Record<string, unknown>
            | undefined
          if (rawMessage) {
            const content = (rawMessage as Record<string, unknown>).content
            if (content) {
              const { fileIds: newFileIds, sedimentIds: newSedimentIds } = extractIdsFromContent(content)
              for (const id of newFileIds) {
                if (!fileIds.includes(id)) fileIds.push(id)
              }
              for (const id of newSedimentIds) {
                if (!sedimentIds.includes(id)) sedimentIds.push(id)
              }
              const parts = (content as Record<string, unknown>).parts
              if (Array.isArray(parts)) {
                for (const part of parts) {
                  if (typeof part === 'string') textOutput = part
                }
              }
            }
          }
        }

        if (event.text && event.text !== textOutput) textOutput = event.text
      }
    } catch (error) {
      // SSE 流中断（terminated / UND_ERR_ABORTED / ECONNRESET / fetch failed 等）
      // 不一定代表生成失败——只要已拿到 conversationId，就能通过轮询 conversation 恢复图片结果
      if (conversationId && isStreamInterruption(error)) {
        this.ctx.logger.log('warn', 'SSE 流中断，转轮询恢复', {
          conversationId,
          error: safeErrorMessage(error),
          fileIds: [...fileIds],
          sedimentIds: [...sedimentIds],
        })
        yield {
          type: 'progress',
          stage: 'recovering',
          message: `SSE 流中断，转轮询恢复（${safeErrorMessage(error)}）`,
          elapsed: elapsed(),
          conversationId,
          detail: { error: safeErrorMessage(error), fileIds: [...fileIds], sedimentIds: [...sedimentIds] },
        }
        // 落到下方统一的轮询恢复流程
      } else {
        // 非网络中断类错误，或无 conversationId：走 fallback 或抛错
        if (!conversationId) {
          throw error
        }
        yield* this.yieldFallbackResult(model, conversationId, textOutput)
        return
      }
    }

    // 阶段 3: SSE 流结束（或中断后恢复），开始轮询
    if (conversationId) {
      yield {
        type: 'progress',
        stage: 'polling-start',
        message: 'SSE 流结束，开始轮询图片结果',
        elapsed: elapsed(),
        conversationId,
        detail: { fileIds: [...fileIds], sedimentIds: [...sedimentIds] },
      }

      try {
        const result = yield* this.pollDownloadAndYield(conversationId, fileIds, sedimentIds, model, elapsed)
        if (result) return
      } catch (error) {
        // 回退：返回文本作为文件
        yield* this.yieldFallbackResult(model, conversationId, textOutput)
        return
      }
    }

    // 无会话 ID 或无图片
    const buf = Buffer.from(textOutput || '(empty response)', 'utf-8')
    yield {
      type: 'result',
      data: { id: newUuid(), created: Date.now(), model, items: [{ data: buf, mimeType: 'text/plain' }] },
    }
  }

  /**
   * 轮询 + 下载 + yield result 的统一流程（正常路径与中断恢复路径共用）。
   *
   * 成功下载到图片时 yield `result` 事件并返回 `true`；无 URL / 无 buffer 时返回 `false`
   * 让调用方继续走 fallback。轮询/下载过程中的错误由调用方捕获处理。
   */
  private async *pollDownloadAndYield(
    conversationId: string,
    fileIds: string[],
    sedimentIds: string[],
    model: string,
    elapsed: () => number,
  ): AsyncGenerator<ImageGenerationProcessEvent, boolean> {
    let urls: string[] = []

    for await (const ev of resolveImageUrls(this.ctx, conversationId, fileIds, sedimentIds, true)) {
      if (ev.kind === 'poll') {
        // 阶段 4: 轮询中（每次轮询循环 yield 一次）
        yield {
          type: 'progress',
          stage: ev.isFinal ? 'polling-done' : 'polling',
          message: ev.isFinal
            ? `轮询完成（第 ${ev.attempt} 次，已耗时 ${Math.round(ev.elapsed / 1000)}s）`
            : `轮询中（第 ${ev.attempt} 次，已耗时 ${Math.round(ev.elapsed / 1000)}s）`,
          elapsed: elapsed(),
          conversationId,
          detail: {
            attempt: ev.attempt,
            pollElapsed: ev.elapsed,
            fileIds: ev.fileIds,
            sedimentIds: ev.sedimentIds,
          },
        }
      } else {
        urls = ev.urls
      }
    }

    // 阶段 5: 轮询完成，开始下载图片
    if (urls.length === 0) return false

    yield {
      type: 'progress',
      stage: 'downloading',
      message: `开始下载 ${urls.length} 张图片`,
      elapsed: elapsed(),
      conversationId,
      detail: { urlCount: urls.length },
    }

    const buffers = await downloadImageBytes(this.ctx, urls)
    if (buffers.length === 0) return false

    // 阶段 6: 下载完成
    yield {
      type: 'progress',
      stage: 'downloaded',
      message: `下载完成，共 ${buffers.length} 张图片`,
      elapsed: elapsed(),
      conversationId,
      detail: { imageCount: buffers.length },
    }

    const items: MediaItem[] = buffers.map((buf, i) => ({
      data: buf,
      mimeType: 'image/png',
      url: urls[i],
    }))
    yield { type: 'result', data: { id: newUuid(), created: Date.now(), model, items } }
    return true
  }

  /** 生成文本回退结果并结束 */
  private async *yieldFallbackResult(
    model: string,
    conversationId: string,
    textOutput: string,
  ): AsyncGenerator<ImageGenerationProcessEvent, void> {
    const fallbackText = textOutput || '(生成超时，无图片返回)'
    const buf = Buffer.from(fallbackText, 'utf-8')
    yield {
      type: 'result',
      data: {
        id: newUuid(),
        created: Date.now(),
        model,
        items: [{ data: buf, mimeType: 'text/plain', metadata: { title: `conversation_${conversationId}_fallback` } }],
      },
    }
  }

  async submit(req: ImageGenerationRequest): Promise<TaskHandle<ImageGenerationResponse>> {
    return createTaskHandle({
      taskId: newUuid(),
      type: 'image-generation',
      provider: 'chatgpt',
      run: () => this.generate(req),
      retryFn: () => this.submit(req),
    })
  }

  // ── 私有方法 ──

  /** 从请求中提取提示词和图片 URL */
  private async extractPromptAndImages(
    req: ImageGenerationRequest,
  ): Promise<{ prompt: string; imageUrls: string[] }> {
    // 如果有 messages，从 messages 提取
    if (req.messages?.length) {
      const textParts: string[] = []
      const imageUrls: string[] = []
      for (const msg of req.messages) {
        if (typeof msg.content === 'string') {
          textParts.push(msg.content)
        } else {
          for (const part of msg.content) {
            if (part.type === 'text') {
              textParts.push((part as TextPart).text)
            } else if (part.type === 'image') {
              const img = part as ImagePart
              const dataStr = typeof img.data === 'string' ? img.data : bufferToDataUri(img.data, img.mimeType)
              imageUrls.push(dataStr)
            }
          }
        }
      }
      return { prompt: textParts.join('\n') || req.prompt, imageUrls }
    }

    // 从 inputs 提取图片
    const imageUrls: string[] = []
    if (req.inputs?.length) {
      for (const input of req.inputs) {
        if (input.type === 'image') {
          if (input.url) {
            imageUrls.push(input.url)
          } else if (input.data) {
            const dataStr = typeof input.data === 'string' ? input.data : bufferToDataUri(input.data, input.mimeType ?? 'image/png')
            imageUrls.push(dataStr)
          }
        }
      }
    }

    return { prompt: req.prompt, imageUrls }
  }
}

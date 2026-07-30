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
import { extractIdsFromContent } from '../api-helpers.js'
import { bufferToDataUri } from '../../../utils/base64.js'
import { newUuid } from '../../../utils/uuid.js'
import { createTaskHandle } from '../../../core/task.js'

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
    const { prompt, imageUrls } = await this.extractPromptAndImages(req)

    yield { type: 'progress', stage: 'generating', message: 'ChatGPT 图片生成中' }

    const payloads = streamPictureConversation(this.ctx, prompt, model, imageUrls)

    // 收集 SSE payloads，提取图片 ID
    const fileIds: string[] = []
    const sedimentIds: string[] = []
    let conversationId = ''
    let textOutput = ''

    for await (const payload of payloads) {
      try {
        const data = JSON.parse(payload) as Record<string, unknown>
        if (data.conversation_id) conversationId = data.conversation_id as string

        const message = data.message as Record<string, unknown> | undefined
        if (message) {
          const content = message.content as Record<string, unknown> | undefined
          if (content) {
            // 递归提取 file-service:// 和 sediment:// 指针（覆盖 text/multimodal_text 等所有类型）
            const { fileIds: newFileIds, sedimentIds: newSedimentIds } = extractIdsFromContent(content)
            for (const id of newFileIds) {
              if (!fileIds.includes(id)) fileIds.push(id)
            }
            for (const id of newSedimentIds) {
              if (!sedimentIds.includes(id)) sedimentIds.push(id)
            }

            // 提取文本输出（text 和 multimodal_text 类型的 parts 中都可能有字符串）
            const parts = content.parts as unknown[]
            if (Array.isArray(parts)) {
              for (const part of parts) {
                if (typeof part === 'string') textOutput = part
              }
            }
          }
        }
      } catch {
        // skip non-JSON
      }
    }

    // 轮询+下载图片（即使 SSE 流未提取到 ID，也通过轮询 conversation 获取）
    if (conversationId) {
      try {
        const urls = await resolveImageUrls(this.ctx, conversationId, fileIds, sedimentIds, true)
        if (urls.length > 0) {
          const buffers = await downloadImageBytes(this.ctx, urls)
          if (buffers.length > 0) {
            const items: MediaItem[] = buffers.map((buf, i) => ({
              data: buf,
              mimeType: 'image/png',
              url: urls[i],
            }))
            yield { type: 'result', data: { id: newUuid(), created: Date.now(), model, items } }
            return
          }
        }
      } catch (error) {
        // 回退：返回文本作为文件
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

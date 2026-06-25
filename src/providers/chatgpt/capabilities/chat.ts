/**
 * ChatGPT 对话能力实现（纯文本对话 + 搜索）
 *
 * 图片生成和文件生成已拆分到独立的 image-generation 和 file-generation 能力。
 */

import type {
  ChatCapability,
  ChatRequest,
  ChatResponse,
  ChatStreamEvent,
  ChatSourceEvent,
} from '../../../capabilities/chat.js'
import type { ChatMessage, TextPart, ImagePart, FilePart } from '../../../capabilities/shared.js'
import type { TaskHandle, TaskMeta } from '../../../core/task.js'
import type { ApiContext } from '../api-context.js'
import { streamConversation } from '../api-conversation.js'
import { uploadImage } from '../api-image.js'
import { uploadFile } from '../api-file.js'
import { parseUnifiedOutput } from '../protocol/unified-output.js'
import { newUuid } from '../../../utils/uuid.js'
import { AISDKError } from '../../../core/errors.js'

/** ChatGPT 对话能力实现 */
export class ChatImpl implements ChatCapability {
  private readonly ctx: ApiContext

  constructor(ctx: ApiContext) {
    this.ctx = ctx
  }

  async *sendStream(req: ChatRequest): AsyncIterable<ChatStreamEvent> {
    const webMessages = await this.toWebMessages(req.messages)
    const options = req.search
      ? { systemHints: ['search'] as string[], forceUseSearch: true }
      : undefined

    const payloads = streamConversation(this.ctx, webMessages, req.model ?? 'auto', '', options)

    yield* parseUnifiedOutput(payloads, {
      api: this.ctx,
      search: req.search === true,
      timeoutSecs: req.timeoutMs ? Math.ceil(req.timeoutMs / 1000) : undefined,
    })
  }

  async send(req: ChatRequest): Promise<ChatResponse> {
    let text = ''
    const sources: ChatSourceEvent[] = []
    let conversationId = ''

    for await (const event of this.sendStream(req)) {
      switch (event.type) {
        case 'text':
          text += event.delta
          break
        case 'source':
          sources.push(event)
          break
        case 'done':
          conversationId = event.conversationId
          break
      }
    }

    return {
      id: newUuid(),
      conversationId,
      model: req.model ?? 'auto',
      text,
      sources,
    }
  }

  async submit(req: ChatRequest): Promise<TaskHandle<ChatResponse>> {
    const taskId = newUuid()
    const now = Date.now()
    const meta: TaskMeta = {
      taskId,
      type: 'chat',
      status: 'pending',
      provider: 'chatgpt',
      createdAt: now,
      updatedAt: now,
    }
    let promise: Promise<ChatResponse> | null = null
    let cancelled = false

    const getPromise = (): Promise<ChatResponse> => {
      if (!promise) {
        promise = this.send(req).then(res => {
          if (cancelled) throw new AISDKError({ message: '任务已取消', code: 'TASK_CANCELLED' })
          return res
        })
      }
      return promise
    }

    return {
      meta,
      getStatus: async () => {
        try {
          await getPromise()
          return { ...meta, status: 'success', updatedAt: Date.now() }
        } catch (e) {
          if (cancelled) return { ...meta, status: 'cancelled', updatedAt: Date.now() }
          return { ...meta, status: 'failed', error: e instanceof Error ? e.message : String(e), updatedAt: Date.now() }
        }
      },
      cancel: async () => { cancelled = true },
      wait: () => getPromise(),
      retry: async () => {
        promise = null
        cancelled = false
        return this.submit(req)
      },
    }
  }

  // ── 私有方法 ──

  /** 将 ChatMessage[] 转换为 streamConversation 接受的格式 */
  private async toWebMessages(messages: ChatMessage[]): Promise<Array<Record<string, unknown>>> {
    const result: Array<Record<string, unknown>> = []

    for (const msg of messages) {
      if (typeof msg.content === 'string') {
        result.push({ role: msg.role, content: msg.content })
        continue
      }

      // 多模态消息：提取文本，上传图片/文件
      const parts = msg.content
      const textParts: string[] = []
      const attachments: Record<string, unknown> = {}

      for (const part of parts) {
        if (part.type === 'text') {
          textParts.push((part as TextPart).text)
        } else if (part.type === 'image') {
          const img = part as ImagePart
          const dataStr = typeof img.data === 'string' ? img.data : bufferToDataUri(img.data, img.mimeType)
          const meta = await uploadImage(this.ctx, dataStr, `image_${Date.now()}.png`)
          attachments[meta.fileId] = {
            id: meta.fileId,
            name: meta.fileName,
            size: meta.fileSize,
            mimeType: meta.mimeType,
          }
        } else if (part.type === 'file') {
          const file = part as FilePart
          const fileData = file.data instanceof ArrayBuffer ? Buffer.from(file.data) : file.data
          const meta = await uploadFile(
            this.ctx,
            fileData,
            file.filename ?? `file_${Date.now()}`,
            file.mimeType,
          )
          attachments[meta.fileId] = {
            id: meta.fileId,
            name: meta.fileName,
            size: meta.fileSize,
            mimeType: meta.mimeType,
          }
        }
      }

      const content = textParts.join('\n')
      const message: Record<string, unknown> = { role: msg.role, content }
      if (Object.keys(attachments).length > 0) {
        message.attachments = attachments
      }
      result.push(message)
    }

    return result
  }
}

/** 将 Buffer 转换为 data URI */
function bufferToDataUri(data: Buffer | ArrayBuffer, mimeType: string): string {
  const buf = data instanceof ArrayBuffer ? Buffer.from(data) : data
  return `data:${mimeType};base64,${buf.toString('base64')}`
}

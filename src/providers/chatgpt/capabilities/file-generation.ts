/**
 * ChatGPT 文件生成能力实现
 *
 * 包装 generateSandboxFile，实现 FileGenerationCapability 接口。
 */

import type {
  FileGenerationCapability,
  FileGenerationRequest,
  FileGenerationResponse,
  FileGenerationProcessEvent,
  FileItem,
} from '../../../capabilities/file-generation.js'
import type { TaskHandle, TaskMeta } from '../../../core/task.js'
import type { ApiContext } from '../api-context.js'
import { generateSandboxFile, downloadSandboxFile } from '../api-file.js'
import { newUuid } from '../../../utils/uuid.js'
import { AISDKError } from '../../../core/errors.js'

/** ChatGPT 文件生成能力 */
export class ChatGPTFileGeneration implements FileGenerationCapability {
  private readonly ctx: ApiContext

  constructor(ctx: ApiContext) {
    this.ctx = ctx
  }

  async generate(req: FileGenerationRequest): Promise<FileGenerationResponse> {
    for await (const event of this.generateStream(req)) {
      if (event.type === 'result') return event.data
    }
    return { id: newUuid(), created: Date.now(), model: req.model ?? 'auto', items: [] }
  }

  async *generateStream(req: FileGenerationRequest): AsyncIterable<FileGenerationProcessEvent> {
    const model = req.model ?? 'auto'
    const fileType = (req.fileType ?? 'ppt') as 'ppt' | 'psd'
    const prompt = req.prompt

    // 提取输入图片 URL
    const images: string[] = []
    if (req.inputs?.length) {
      for (const input of req.inputs) {
        if (input.type === 'image' && input.url) images.push(input.url)
      }
    }

    yield { type: 'progress', stage: 'generating', message: 'ChatGPT 文件生成中' }

    const result = await generateSandboxFile(this.ctx, prompt, fileType, images.length ? images : undefined)

    // 下载文件
    const items: FileItem[] = []
    for (const path of result.sandboxPaths) {
      try {
        const buffer = await downloadSandboxFile(this.ctx, result.conversationId, path, result.messageId)
        const filename = pathToFilename(path, req.fileType)
        items.push({
          filename,
          mimeType: guessMimeType(filename),
          data: buffer,
          size: buffer.length,
        })
      } catch {
        // skip failed downloads
      }
    }

    if (items.length > 0) {
      yield { type: 'result', data: { id: newUuid(), created: Date.now(), model, items } }
      return
    }

    // 回退：返回空结果
    yield { type: 'result', data: { id: newUuid(), created: Date.now(), model, items: [] } }
  }

  async submit(req: FileGenerationRequest): Promise<TaskHandle<FileGenerationResponse>> {
    const taskId = newUuid()
    const now = Date.now()
    const meta: TaskMeta = {
      taskId,
      type: 'file-generation',
      status: 'pending',
      provider: 'chatgpt',
      createdAt: now,
      updatedAt: now,
    }
    let promise: Promise<FileGenerationResponse> | null = null
    let cancelled = false

    const getPromise = (): Promise<FileGenerationResponse> => {
      if (!promise) {
        promise = this.generate(req).then(res => {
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
}

/** 将 sandbox 路径转换为文件名 */
function pathToFilename(path: string, fileType?: string): string {
  const parts = path.split('/')
  const lastPart = parts[parts.length - 1] || 'output'
  if (lastPart.includes('.')) return lastPart
  if (fileType) {
    const ext = FILE_TYPE_EXTENSIONS[fileType] ?? 'bin'
    return `${lastPart}.${ext}`
  }
  return lastPart
}

const FILE_TYPE_EXTENSIONS: Record<string, string> = {
  ppt: 'pptx',
  psd: 'psd',
  docx: 'docx',
  xlsx: 'xlsx',
  pdf: 'pdf',
}

/** 根据文件名猜测 MIME 类型 */
function guessMimeType(filename: string): string {
  const ext = filename.split('.').pop()?.toLowerCase() ?? ''
  const mimeMap: Record<string, string> = {
    pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    psd: 'image/vnd.adobe.photoshop',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    pdf: 'application/pdf',
    json: 'application/json',
    txt: 'text/plain',
  }
  return mimeMap[ext] ?? 'application/octet-stream'
}

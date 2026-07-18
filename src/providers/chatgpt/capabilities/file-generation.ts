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
import type { TaskHandle } from '../../../core/task.js'
import type { ApiContext } from '../api-context.js'
import { generateSandboxFile, downloadSandboxFile } from '../api-file.js'
import { newUuid } from '../../../utils/uuid.js'
import { createTaskHandle } from '../../../core/task.js'
import { guessMimeType } from '../../../utils/mime.js'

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
      } catch (err) {
        this.ctx.logger.log('warn', '文件下载失败 (已跳过)', {
          conversationId: result.conversationId,
          sandboxPath: path,
          error: err instanceof Error ? err.message : String(err),
        })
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
    return createTaskHandle({
      taskId: newUuid(),
      type: 'file-generation',
      provider: 'chatgpt',
      run: () => this.generate(req),
      retryFn: () => this.submit(req),
    })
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

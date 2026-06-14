import type { TextToFileCapability, TextToFileRequest, FileResponse, FileItem, FileProcessEvent } from '../../../capabilities/text-to-file.js'
import type { ChatGPTApiClient } from '../api.js'
import { AISDKError, PollTimeoutError, TaskCompletedNoResultError } from '../../../core/errors.js'
import { TaskMeta } from '../../../core/task.js'
import { newUuid } from '../../../utils/uuid.js'
import path from 'node:path'

/** ChatGPT 文生文件能力实现（Sandbox 路径 — 免费账户） */
export class TextToFileImpl implements TextToFileCapability {
  private api: ChatGPTApiClient

  constructor(api: ChatGPTApiClient) {
    this.api = api
  }

  async *generateStream(req: TextToFileRequest): AsyncIterable<FileProcessEvent> {
    const fileType = this.normalizeFileType(req.fileType)
    const images = req.images?.map(img => {
      if (typeof img.data === 'string') {
        return img.data.includes('data:') ? img.data : `data:${img.mimeType};base64,${img.data}`
      }
      const buf = img.data instanceof ArrayBuffer ? Buffer.from(img.data) : img.data
      return `data:${img.mimeType};base64,${buf.toString('base64')}`
    }) ?? []

    yield { type: 'progress', stage: 'preparing', message: `正在准备${fileType.toUpperCase()}生成...` }
    if (images.length) {
      yield { type: 'progress', stage: 'uploading', message: `正在上传 ${images.length} 张图片...` }
    }

    yield { type: 'progress', stage: 'generating', message: '正在发送生成请求...' }

    let result
    try {
      result = await this.api.generateSandboxFile(req.prompt, fileType, images)
    } catch (error) {
      if (error instanceof PollTimeoutError && error.conversationJson) {
        const jsonStr = JSON.stringify(error.conversationJson, null, 2)
        const response: FileResponse = {
          id: newUuid(),
          files: [{
            data: Buffer.from(jsonStr, 'utf-8'),
            name: `conversation_${error.conversationId}_fallback.json`,
            mimeType: 'application/json',
            size: Buffer.byteLength(jsonStr),
          }],
          model: fileType,
        }
        yield { type: 'progress', stage: 'timeout_fallback', message: '轮询超时，返回 conversation JSON 回退' }
        yield { type: 'result', data: response }
        return
      }
      if (error instanceof TaskCompletedNoResultError) {
        const text = error.assistantText || JSON.stringify(error.conversationJson, null, 2)
        const response: FileResponse = {
          id: newUuid(),
          files: [{
            data: Buffer.from(text, 'utf-8'),
            name: `task_completed_text_${error.conversationId}.txt`,
            mimeType: 'text/plain',
            size: Buffer.byteLength(text),
          }],
          model: fileType,
        }
        yield { type: 'progress', stage: 'task_completed_no_result', message: `任务完成但未产出文件: ${error.assistantContentType}` }
        yield { type: 'result', data: response }
        return
      }
      throw error instanceof AISDKError ? error : new AISDKError({
        message: `文生文件失败: ${error instanceof Error ? error.message : String(error)}`,
        code: 'FILE_GENERATION_FAILED',
        provider: 'chatgpt',
      })
    }

    // 下载主文件
    const files: FileItem[] = []

    if (result.primaryPath) {
      yield { type: 'progress', stage: 'downloading', message: `正在下载文件: ${path.basename(result.primaryPath)}` }
      try {
        const primaryData = await this.api.downloadSandboxFile(result.conversationId, result.primaryPath, result.messageId)
        const primaryName = path.basename(result.primaryPath)
        const primarySuffix = path.extname(result.primaryPath).toLowerCase()
        const mimeType = this.mimeTypeForSuffix(primarySuffix)
        files.push({
          data: primaryData,
          name: primaryName,
          mimeType,
          size: primaryData.length,
        })
      } catch (error) {
        if (error instanceof PollTimeoutError && error.conversationJson) {
          const jsonStr = JSON.stringify(error.conversationJson, null, 2)
          files.push({
            data: Buffer.from(jsonStr, 'utf-8'),
            name: `conversation_${error.conversationId}_fallback.json`,
            mimeType: 'application/json',
            size: Buffer.byteLength(jsonStr),
          })
        } else {
          throw error
        }
      }
    }

    // 下载 ZIP（如果有）
    if (result.zipPath) {
      try {
        const zipData = await this.api.downloadSandboxFile(result.conversationId, result.zipPath, result.messageId)
        const zipName = path.basename(result.zipPath)
        files.push({
          data: zipData,
          name: zipName,
          mimeType: 'application/zip',
          size: zipData.length,
        })
      } catch {
        // ZIP 下载失败不影响主文件
      }
    }

    if (files.length === 0) {
      throw new AISDKError({ message: '文生文件未返回任何文件', code: 'FILE_NO_RESULT', provider: 'chatgpt' })
    }

    yield { type: 'progress', stage: 'completed', message: '文件生成完成' }
    yield { type: 'result', data: { id: newUuid(), files, model: fileType } }
  }

  async submit(req: TextToFileRequest): Promise<import('../../../core/task.js').TaskHandle<FileResponse>> {
    const meta: TaskMeta = {
      taskId: crypto.randomUUID(),
      type: 'text-to-file',
      status: 'pending',
      provider: 'chatgpt',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }

    let cancelled = false
    const promise = this._collectResult(req)

    return {
      meta,
      getStatus: async () => {
        if (cancelled) meta.status = 'cancelled'
        return meta
      },
      cancel: async () => {
        cancelled = true
        meta.status = 'cancelled'
        meta.updatedAt = Date.now()
      },
      wait: async (timeoutMs?: number) => {
        if (cancelled) throw new AISDKError({ message: '任务已取消', code: 'TASK_CANCELLED', provider: 'chatgpt' })
        meta.status = 'processing'
        meta.updatedAt = Date.now()

        const result = await (timeoutMs
          ? Promise.race([
            promise,
            new Promise<never>((_, reject) =>
              setTimeout(() => reject(new AISDKError({ message: `任务超时 (${timeoutMs}ms)`, code: 'TASK_TIMEOUT', provider: 'chatgpt' })), timeoutMs)
            ),
          ])
          : promise)

        meta.status = 'success'
        meta.updatedAt = Date.now()
        return result
      },
      retry: () => this.submit(req),
    }
  }

  /** 收集流式事件，返回最终结果 */
  private async _collectResult(req: TextToFileRequest): Promise<FileResponse> {
    let result: FileResponse | null = null
    for await (const event of this.generateStream(req)) {
      if (event.type === 'result') result = event.data
    }
    if (!result) throw new AISDKError({ message: '文生文件未返回结果', code: 'FILE_NO_RESULT', provider: 'chatgpt' })
    return result
  }

  /** 规范化文件类型 */
  private normalizeFileType(fileType: string): 'psd' | 'ppt' {
    const lower = fileType.toLowerCase()
    if (lower === 'psd' || lower === 'photoshop') return 'psd'
    if (lower === 'ppt' || lower === 'pptx' || lower === 'powerpoint') return 'ppt'
    return 'ppt'
  }

  /** 根据后缀推断 MIME 类型 */
  private mimeTypeForSuffix(suffix: string): string {
    if (suffix === '.psd') return 'image/vnd.adobe.photoshop'
    if (suffix === '.pptx') return 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
    if (suffix === '.ppt') return 'application/vnd.ms-powerpoint'
    if (suffix === '.zip') return 'application/zip'
    return 'application/octet-stream'
  }
}

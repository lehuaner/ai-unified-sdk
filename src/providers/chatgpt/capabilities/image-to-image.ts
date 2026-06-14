import type { ImageToImageCapability, ImageToImageRequest, ImageToImageResponse, ImageToImageProcessEvent } from '../../../capabilities/image-to-image.js'
import type { ChatGPTApiClient } from '../api.js'
import { streamImageEdit } from '../protocol/openai-v1-image-edit.js'
import { TaskMeta } from '../../../core/task.js'
import { AISDKError } from '../../../core/errors.js'

/** ChatGPT 图生图能力实现 */
export class ImageToImageImpl implements ImageToImageCapability {
  private api: ChatGPTApiClient

  constructor(api: ChatGPTApiClient) {
    this.api = api
  }

  async *editStream(req: ImageToImageRequest): AsyncIterable<ImageToImageProcessEvent> {
    yield* streamImageEdit(this.api, req)
  }

  async submit(req: ImageToImageRequest): Promise<import('../../../core/task.js').TaskHandle<ImageToImageResponse>> {
    const meta: TaskMeta = {
      taskId: crypto.randomUUID(),
      type: 'image-to-image',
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
  private async _collectResult(req: ImageToImageRequest): Promise<ImageToImageResponse> {
    let result: ImageToImageResponse | null = null
    for await (const event of this.editStream(req)) {
      if (event.type === 'result') result = event.data
    }
    if (!result) throw new AISDKError({ message: '图片编辑未返回结果', code: 'IMAGE_NO_RESULT', provider: 'chatgpt' })
    return result
  }
}

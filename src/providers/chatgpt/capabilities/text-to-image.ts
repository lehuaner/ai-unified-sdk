import type { TextToImageCapability, TextToImageRequest, TextToImageResponse, TextToImageProcessEvent } from '../../../capabilities/text-to-image.js'
import type { ChatGPTApiClient } from '../api.js'
import { streamImageGeneration } from '../protocol/openai-v1-image-generations.js'
import { TaskHandle, TaskMeta } from '../../../core/task.js'
import { AISDKError } from '../../../core/errors.js'

/** ChatGPT 文生图能力实现 */
export class TextToImageImpl implements TextToImageCapability {
  private api: ChatGPTApiClient

  constructor(api: ChatGPTApiClient) {
    this.api = api
  }

  async *generateStream(req: TextToImageRequest): AsyncIterable<TextToImageProcessEvent> {
    yield* streamImageGeneration(this.api, req)
  }

  async submit(req: TextToImageRequest): Promise<TaskHandle<TextToImageResponse>> {
    const meta: TaskMeta = {
      taskId: crypto.randomUUID(),
      type: 'text-to-image',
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
  private async _collectResult(req: TextToImageRequest): Promise<TextToImageResponse> {
    let result: TextToImageResponse | null = null
    for await (const event of this.generateStream(req)) {
      if (event.type === 'result') result = event.data
    }
    if (!result) throw new AISDKError({ message: '图片生成未返回结果', code: 'IMAGE_NO_RESULT', provider: 'chatgpt' })
    return result
  }
}

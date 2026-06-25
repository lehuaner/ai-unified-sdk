/**
 * 统一图像生成路由器
 *
 * 根据 provider 字段或默认策略，将请求路由到 ChatGPT 或 RunningHub。
 * 用户通过 sdk.imageGeneration 调用，无需关心后端是哪个 provider。
 */

import type {
  ImageGenerationCapability,
  ImageGenerationRequest,
  ImageGenerationResponse,
  ImageGenerationProcessEvent,
} from '../capabilities/image-generation.js'
import type { TaskHandle } from '../core/task.js'
import { AISDKError } from '../core/errors.js'

/** 统一图像生成路由器 */
export class UnifiedImageGeneration implements ImageGenerationCapability {
  private readonly chatgpt: ImageGenerationCapability | null
  private readonly runninghub: ImageGenerationCapability | null

  constructor(
    chatgpt: ImageGenerationCapability | null,
    runninghub: ImageGenerationCapability | null,
  ) {
    this.chatgpt = chatgpt
    this.runninghub = runninghub
  }

  async generate(req: ImageGenerationRequest): Promise<ImageGenerationResponse> {
    const impl = this.resolveProvider(req)
    return impl.generate(req)
  }

  async *generateStream(req: ImageGenerationRequest): AsyncIterable<ImageGenerationProcessEvent> {
    const impl = this.resolveProvider(req)
    yield* impl.generateStream(req)
  }

  async submit(req: ImageGenerationRequest): Promise<TaskHandle<ImageGenerationResponse>> {
    const impl = this.resolveProvider(req)
    return impl.submit(req)
  }

  // ── 私有方法 ──

  /** 解析 provider */
  private resolveProvider(req: ImageGenerationRequest): ImageGenerationCapability {
    const provider = req.provider ?? 'auto'

    if (provider === 'chatgpt') {
      if (!this.chatgpt) throw new AISDKError({ message: 'ChatGPT provider 未注册，无法进行图像生成', code: 'PROVIDER_NOT_FOUND' })
      return this.chatgpt
    }

    if (provider === 'runninghub') {
      if (!this.runninghub) throw new AISDKError({ message: 'RunningHub provider 未注册，无法进行图像生成', code: 'PROVIDER_NOT_FOUND' })
      return this.runninghub
    }

    // auto 策略：
    // - 有对话上下文 (messages) → 优先 ChatGPT（支持多轮对话）
    // - 有参考图 (inputs) → 优先 RunningHub（专业工作流）
    // - 纯文本 prompt → 优先 RunningHub（更多模型选择）
    // - RunningHub 不可用 → 回退 ChatGPT
    if (req.messages?.length && this.chatgpt) {
      return this.chatgpt
    }

    if (this.runninghub) {
      return this.runninghub
    }

    if (this.chatgpt) {
      return this.chatgpt
    }

    throw new AISDKError({ message: '没有可用的图像生成 provider', code: 'PROVIDER_NOT_FOUND' })
  }
}

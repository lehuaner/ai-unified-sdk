/**
 * 统一图像生成路由器
 *
 * 根据 provider 字段或默认策略，将请求路由到
 * ChatGPT、RunningHub、ByteDance、Pippit 或 XiaoYunque。
 */

import type {
  ImageGenerationCapability,
  ImageGenerationRequest,
  ImageGenerationResponse,
  ImageGenerationProcessEvent,
} from '../capabilities/image-generation.js'
import {
  UnifiedRouter,
  type ResolvedProvider,
  type RouterContext,
} from './unified-router.js'

/** 统一图像生成路由器 */
export class UnifiedImageGeneration extends UnifiedRouter<
  ImageGenerationRequest,
  ImageGenerationResponse,
  ImageGenerationProcessEvent,
  ImageGenerationCapability
> implements ImageGenerationCapability
{
  protected readonly capabilityLabel = '图像生成'

  constructor(
    providers?: Record<string, ImageGenerationCapability | null>,
    ctx?: RouterContext,
  ) {
    super(providers, ctx)
  }

  protected resolveProvider(req: ImageGenerationRequest): ResolvedProvider<ImageGenerationCapability> {
    const provider = req.provider ?? 'auto'

    if (provider !== 'auto') {
      return this.requireProvider(provider, '图像生成')
    }

    // auto 策略：
    // - 有对话上下文 (messages) → 优先 ChatGPT
    // - 有参考图 (inputs) → 优先 RunningHub
    // - 纯文本 prompt → RunningHub → ByteDance → ChatGPT → Pippit → XiaoYunque
    if (req.messages?.length) {
      const chatgpt = this.getProvider('chatgpt')
      if (chatgpt) return { name: 'chatgpt', impl: chatgpt }
    }

    return this.resolveAuto(
      ['runninghub', 'bytedance', 'chatgpt', 'pippit', 'xyq'],
      '图像生成',
    )
  }
}

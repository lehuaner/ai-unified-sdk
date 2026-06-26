/**
 * 统一音频生成路由器
 *
 * 根据 provider 字段或默认策略，将请求路由到 RunningHub 或 ByteDance。
 */

import type {
  AudioGenerationCapability,
  AudioGenerationRequest,
  AudioGenerationResponse,
  AudioGenerationProcessEvent,
} from '../capabilities/audio-generation.js'
import {
  UnifiedRouter,
  type ResolvedProvider,
  type RouterContext,
} from './unified-router.js'

/** 统一音频生成路由器 */
export class UnifiedAudioGeneration extends UnifiedRouter<
  AudioGenerationRequest,
  AudioGenerationResponse,
  AudioGenerationProcessEvent,
  AudioGenerationCapability
> implements AudioGenerationCapability
{
  protected readonly capabilityLabel = '音频生成'

  constructor(
    providers?: Record<string, AudioGenerationCapability | null>,
    ctx?: RouterContext,
  ) {
    super(providers, ctx)
  }

  protected resolveProvider(req: AudioGenerationRequest): ResolvedProvider<AudioGenerationCapability> {
    const provider = req.provider ?? 'auto'

    if (provider !== 'auto') {
      return this.requireProvider(provider, '音频生成')
    }

    // auto 策略：RunningHub 优先，ByteDance 兜底
    return this.resolveAuto(['runninghub', 'bytedance'], '音频生成')
  }
}

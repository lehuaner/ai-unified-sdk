/**
 * 统一视频生成路由器
 *
 * 根据 provider 字段或默认策略，将请求路由到 RunningHub 或 ByteDance。
 */

import type {
  VideoGenerationCapability,
  VideoGenerationRequest,
  VideoGenerationResponse,
  VideoGenerationProcessEvent,
} from '../capabilities/video-generation.js'
import {
  UnifiedRouter,
  type ResolvedProvider,
  type RouterContext,
} from './unified-router.js'

/** 统一视频生成路由器 */
export class UnifiedVideoGeneration extends UnifiedRouter<
  VideoGenerationRequest,
  VideoGenerationResponse,
  VideoGenerationProcessEvent,
  VideoGenerationCapability
> implements VideoGenerationCapability
{
  protected readonly capabilityLabel = '视频生成'

  constructor(
    providers?: Record<string, VideoGenerationCapability | null>,
    ctx?: RouterContext,
  ) {
    super(providers, ctx)
  }

  protected resolveProvider(req: VideoGenerationRequest): ResolvedProvider<VideoGenerationCapability> {
    const provider = req.provider ?? 'auto'

    if (provider !== 'auto') {
      return this.requireProvider(provider, '视频生成')
    }

    // auto 策略：RunningHub 优先（专业工作流），ByteDance 兜底
    return this.resolveAuto(['runninghub', 'bytedance'], '视频生成')
  }
}

import { mergeConfig, DEFAULT_CONFIG, type SDKConfig } from './core/config.js'
import { EventEmitter, type SDKEvents } from './core/emitter.js'
import { BaseProvider, type ProviderInfo, type CapabilityType } from './core/base-provider.js'
import { AISDKError } from './core/errors.js'
import {
  RequestPipeline,
  loggingMiddleware,
  errorNormalizeMiddleware,
  withPipeline,
  type PipelineContext,
  type Middleware,
} from './core/middleware.js'
import { ChatGPTProvider, type ChatGPTProviderConfig } from './providers/chatgpt/index.js'
import { RunningHubProvider, type RunningHubProviderOptions } from './providers/runninghub/index.js'
import { ByteDanceProvider, type ByteDanceConfig } from './providers/bytedance/index.js'
import { PippitProvider, type PippitProviderConfig } from './providers/bytedance/pippit/index.js'
import { XiaoYunqueProvider, type XiaoYunqueConfig } from './providers/bytedance/xyq/index.js'
import { BrowserPool, type BrowserPoolOptions } from './browser/index.js'
import { ByteDanceCaptcha, type ByteDanceCaptchaOptions } from './providers/bytedance/captcha/index.js'

import type { ChatCapability } from './capabilities/chat.js'
import type { ImageGenerationCapability, ImageGenerationRequest, ImageGenerationResponse, ImageGenerationProcessEvent } from './capabilities/image-generation.js'
import type { FileGenerationCapability } from './capabilities/file-generation.js'
import type { VideoGenerationCapability, VideoGenerationRequest, VideoGenerationResponse, VideoGenerationProcessEvent } from './capabilities/video-generation.js'
import type { AudioGenerationCapability, AudioGenerationRequest, AudioGenerationResponse, AudioGenerationProcessEvent } from './capabilities/audio-generation.js'
import type { Model3DGenerationCapability } from './capabilities/model-3d-generation.js'
import type { LyricsGenerationCapability } from './capabilities/lyrics-generation.js'

/** Provider 配置类型映射 */
export interface ProviderConfigs {
  chatgpt?: ChatGPTProviderConfig
  runninghub?: RunningHubProviderOptions
  bytedance?: ByteDanceConfig
  pippit?: PippitProviderConfig
  xyq?: XiaoYunqueConfig
  openai?: Record<string, unknown>
  kling?: Record<string, unknown>
}

/** Provider 工厂函数类型 */
type ProviderFactory = (config: unknown) => BaseProvider

/**
 * Provider 工厂注册表 — 动态注册，新增 Provider 只需在此添加一行。
 *
 * 这取代了构造函数中逐个 if 分支的硬编码方式，遵循开闭原则。
 */
const PROVIDER_FACTORIES: Record<string, ProviderFactory> = {
  chatgpt: (c) => new ChatGPTProvider(c as ChatGPTProviderConfig),
  runninghub: (c) => new RunningHubProvider(c as RunningHubProviderOptions),
  bytedance: (c) => new ByteDanceProvider(c as ByteDanceConfig),
  pippit: (c) => new PippitProvider(c as PippitProviderConfig),
  xyq: (c) => new XiaoYunqueProvider(c as XiaoYunqueConfig),
}

/** AI SDK 主类 - 多厂商AI能力聚合 */
export class AISDK extends EventEmitter<SDKEvents> {
  private config: SDKConfig
  private providers = new Map<string, BaseProvider>()
  private readonly pipeline: RequestPipeline
  private readonly pipelineCtx: PipelineContext
  private _imageGeneration: ImageGenerationCapability | null = null
  private _videoGeneration: VideoGenerationCapability | null = null
  private _audioGeneration: AudioGenerationCapability | null = null
  private _browserPool: BrowserPool | null = null
  private _bytedanceCaptcha: ByteDanceCaptcha | null = null
  private _browserPoolOptions?: BrowserPoolOptions
  private _captchaOptions?: ByteDanceCaptchaOptions

  constructor(options?: {
    config?: Partial<SDKConfig>
    providers?: ProviderConfigs
    middlewares?: Middleware[]
    browserPool?: BrowserPoolOptions
    captcha?: ByteDanceCaptchaOptions
  }) {
    super()
    this.config = mergeConfig(DEFAULT_CONFIG, options?.config)

    // 组装中间件 → 创建请求管线
    const middlewares: Middleware[] = [
      errorNormalizeMiddleware(),
      ...(options?.middlewares ?? []),
    ]
    if (this.config.logHandler) {
      middlewares.push(loggingMiddleware())
    }
    this.pipeline = new RequestPipeline(middlewares)

    // 动态注册 Provider（工厂模式，新增 Provider 无需修改构造函数）
    if (options?.providers) {
      for (const [name, providerConfig] of Object.entries(options.providers)) {
        if (!providerConfig) continue
        const factory = PROVIDER_FACTORIES[name]
        if (factory) {
          this.addProvider(name, factory(providerConfig))
        }
      }
    }

    // 创建管线上下文（管线 + 事件 + 配置 + 能力查找）
    // 中间件、事件系统、providerConfig 三层覆盖由此接入请求链
    this.pipelineCtx = {
      pipeline: this.pipeline,
      emit: (event, data) => this.emit(event, data),
      getConfig: (name) => this.getProviderConfig(name),
      getCapability: <TCap>(providerName: string, capKey: string) =>
        this.providers.get(providerName)?.[capKey as keyof BaseProvider] as TCap | undefined,
    }

    // 初始化统一能力（withPipeline 包装，新增 Provider 零改动）
    this._imageGeneration = withPipeline<
      ImageGenerationRequest, ImageGenerationResponse, ImageGenerationProcessEvent, ImageGenerationCapability
    >(this.pipelineCtx, '图像生成', 'imageGeneration') as ImageGenerationCapability

    this._videoGeneration = withPipeline<
      VideoGenerationRequest, VideoGenerationResponse, VideoGenerationProcessEvent, VideoGenerationCapability
    >(this.pipelineCtx, '视频生成', 'videoGeneration') as VideoGenerationCapability

    this._audioGeneration = withPipeline<
      AudioGenerationRequest, AudioGenerationResponse, AudioGenerationProcessEvent, AudioGenerationCapability
    >(this.pipelineCtx, '音频生成', 'audioGeneration') as AudioGenerationCapability

    // 保存浏览器池与验证码选项（懒初始化）
    this._browserPoolOptions = options?.browserPool
    this._captchaOptions = options?.captcha
  }

  // ── 配置管理（三层覆盖） ──

  /** 获取全局 SDK 配置 */
  getConfig(): SDKConfig { return { ...this.config } }

  /** 更新全局 SDK 配置 */
  updateConfig(partial: Partial<SDKConfig>): void { this.config = mergeConfig(this.config, partial) }

  /**
   * 获取 Provider 合并后的配置（三层覆盖：全局默认 → SDK 实例 → Provider 级）。
   *
   * Provider 的 `providerConfig` 会覆盖全局 `config` 中的同名字段，
   * 使 Provider 级别的 timeout/retries 等配置生效。
   */
  getProviderConfig(providerName: string): SDKConfig {
    const provider = this.providers.get(providerName)
    if (!provider?.providerConfig) {
      return { ...this.config }
    }
    return mergeConfig(this.config, provider.providerConfig)
  }

  // ── Provider 管理 ──

  addProvider(name: string, provider: BaseProvider): void {
    this.providers.set(name, provider)
  }

  getProvider<T extends BaseProvider = BaseProvider>(name: string): T {
    const provider = this.providers.get(name)
    if (!provider) throw new AISDKError({ message: `Provider "${name}" 未注册`, code: 'PROVIDER_NOT_FOUND' })
    return provider as T
  }

  get chatgpt(): ChatGPTProvider { return this.getProvider<ChatGPTProvider>('chatgpt') }
  get runninghub(): RunningHubProvider { return this.getProvider<RunningHubProvider>('runninghub') }
  get bytedance(): ByteDanceProvider { return this.getProvider<ByteDanceProvider>('bytedance') }
  get pippit(): PippitProvider { return this.getProvider<PippitProvider>('pippit') }
  get xyq(): XiaoYunqueProvider { return this.getProvider<XiaoYunqueProvider>('xyq') }

  // ── 能力快捷访问 ──

  /** 对话能力（文本对话 + 搜索） — ChatGPT */
  get chat(): ChatCapability {
    if (!this.chatgpt.chat) throw new AISDKError({ message: 'chat 能力未注册', code: 'CAPABILITY_NOT_FOUND' })
    return this.chatgpt.chat
  }

  /** 图像生成能力 — 统一入口（ChatGPT / RunningHub / ByteDance / Pippit / XiaoYunque） */
  get imageGeneration(): ImageGenerationCapability {
    if (!this._imageGeneration) throw new AISDKError({ message: 'imageGeneration 能力未注册', code: 'CAPABILITY_NOT_FOUND' })
    return this._imageGeneration
  }

  /** 文件生成能力 — ChatGPT */
  get fileGeneration(): FileGenerationCapability {
    if (!this.chatgpt.fileGeneration) throw new AISDKError({ message: 'fileGeneration 能力未注册', code: 'CAPABILITY_NOT_FOUND' })
    return this.chatgpt.fileGeneration
  }

  /** 视频生成能力 — 统一入口（RunningHub / ByteDance） */
  get videoGeneration(): VideoGenerationCapability {
    if (!this._videoGeneration) throw new AISDKError({ message: 'videoGeneration 能力未注册', code: 'CAPABILITY_NOT_FOUND' })
    return this._videoGeneration
  }

  /** 音频生成能力 — 统一入口（RunningHub / ByteDance） */
  get audioGeneration(): AudioGenerationCapability {
    if (!this._audioGeneration) throw new AISDKError({ message: 'audioGeneration 能力未注册', code: 'CAPABILITY_NOT_FOUND' })
    return this._audioGeneration
  }

  /** 3D 模型生成能力 — RunningHub */
  get model3DGeneration(): Model3DGenerationCapability {
    if (!this.runninghub.model3DGeneration) throw new AISDKError({ message: 'model3DGeneration 能力未注册', code: 'CAPABILITY_NOT_FOUND' })
    return this.runninghub.model3DGeneration
  }

  /** 歌词生成能力 — RunningHub */
  get lyricsGeneration(): LyricsGenerationCapability {
    if (!this.runninghub.lyricsGeneration) throw new AISDKError({ message: 'lyricsGeneration 能力未注册', code: 'CAPABILITY_NOT_FOUND' })
    return this.runninghub.lyricsGeneration
  }

  // ── 中间件 ──

  /** 获取请求管线（用于高级用户手动注入请求） */
  get requestPipeline(): RequestPipeline { return this.pipeline }

  // ── 浏览器池与验证码 ──

  /** 共享浏览器池（懒初始化，跨功能复用） */
  get browserPool(): BrowserPool {
    if (!this._browserPool) {
      this._browserPool = new BrowserPool({
        ...this._browserPoolOptions,
        logHandler: this._browserPoolOptions?.logHandler ?? this.config.logHandler,
      })
      this.emit('browser:launched', { instanceCount: 1 })
    }
    return this._browserPool
  }

  /** 字节验证码服务（懒初始化，共享 browserPool） */
  get bytedanceCaptcha(): ByteDanceCaptcha {
    if (!this._bytedanceCaptcha) {
      this._bytedanceCaptcha = new ByteDanceCaptcha({
        ...this._captchaOptions,
        browserPool: this.browserPool,
        logHandler: this._captchaOptions?.logHandler ?? this.config.logHandler,
      })
    }
    return this._bytedanceCaptcha
  }

  listProviders(): Array<ProviderInfo & { name: string }> {
    return Array.from(this.providers.entries()).map(([name, provider]) => ({ ...provider.info, name }))
  }

  listCapabilities(): Array<{ provider: string; capability: CapabilityType }> {
    const result: Array<{ provider: string; capability: CapabilityType }> = []
    for (const [name, provider] of this.providers) {
      for (const cap of provider.info.supportedCapabilities) {
        result.push({ provider: name, capability: cap })
      }
    }
    return result
  }

  async healthCheck(): Promise<Record<string, boolean>> {
    const results: Record<string, boolean> = {}
    for (const [name, provider] of this.providers) {
      try {
        results[name] = provider.healthCheck ? await provider.healthCheck() : true
      } catch {
        results[name] = false
      }
    }
    return results
  }

  /**
   * 关闭 SDK 持有的所有资源
   *
   * 按顺序关闭：验证码服务 → 浏览器池 → Provider 资源 → 事件监听器。
   * 关闭后 SDK 仍可使用纯 HTTP 能力（chat/imageGeneration 等），
   * 但浏览器相关功能（验证码、页面抓取）不可用。
   */
  async close(): Promise<void> {
    // 先关闭验证码服务（它共享 browserPool，不独立关闭浏览器）
    this._bytedanceCaptcha = null

    // 关闭共享浏览器池
    if (this._browserPool) {
      const remaining = 0
      await this._browserPool.close()
      this._browserPool = null
      this.emit('browser:closed', { remaining })
    }

    // 关闭 Provider 持有的资源（如 HTTP 连接池）
    for (const provider of this.providers.values()) {
      const closeable = provider as { close?: () => Promise<void> }
      if (typeof closeable.close === 'function') {
        await closeable.close().catch(() => {})
      }
    }

    // 移除所有事件监听
    this.removeAllListeners()
  }
}

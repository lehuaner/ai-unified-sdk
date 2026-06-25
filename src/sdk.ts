import { mergeConfig, DEFAULT_CONFIG, type SDKConfig } from './core/config.js'
import { EventEmitter, type SDKEvents } from './core/emitter.js'
import { BaseProvider, type ProviderInfo, type CapabilityType } from './core/base-provider.js'
import { AISDKError } from './core/errors.js'
import { loggingMiddleware, errorNormalizeMiddleware, type Middleware } from './core/middleware.js'
import { UnifiedImageGeneration } from './routing/unified-image-generation.js'
import { ChatGPTProvider, type ChatGPTProviderConfig } from './providers/chatgpt/index.js'
import { RunningHubProvider, type RunningHubProviderOptions } from './providers/runninghub/index.js'
import { BrowserPool, type BrowserPoolOptions } from './browser/index.js'
import { ByteDanceCaptcha, type ByteDanceCaptchaOptions } from './captcha/bytedance/index.js'

import type { ChatCapability } from './capabilities/chat.js'
import type { ImageGenerationCapability } from './capabilities/image-generation.js'
import type { FileGenerationCapability } from './capabilities/file-generation.js'
import type { VideoGenerationCapability } from './capabilities/video-generation.js'
import type { AudioGenerationCapability } from './capabilities/audio-generation.js'
import type { Model3DGenerationCapability } from './capabilities/model-3d-generation.js'
import type { LyricsGenerationCapability } from './capabilities/lyrics-generation.js'

/** Provider 配置类型映射 */
export interface ProviderConfigs {
  chatgpt?: ChatGPTProviderConfig
  runninghub?: RunningHubProviderOptions
  openai?: Record<string, unknown>
  kling?: Record<string, unknown>
}

/** AI SDK 主类 - 多厂商AI能力聚合 */
export class AISDK extends EventEmitter<SDKEvents> {
  private config: SDKConfig
  private providers = new Map<string, BaseProvider>()
  private middlewares: Middleware[]
  private _imageGeneration: UnifiedImageGeneration | null = null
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

    this.middlewares = [
      errorNormalizeMiddleware(),
      ...(options?.middlewares ?? []),
    ]
    if (this.config.logHandler) {
      this.middlewares.push(loggingMiddleware())
    }

    if (options?.providers?.chatgpt) {
      this.addProvider('chatgpt', new ChatGPTProvider(options.providers.chatgpt))
    }
    if (options?.providers?.runninghub) {
      this.addProvider('runninghub', new RunningHubProvider(options.providers.runninghub))
    }

    // 初始化统一图像生成路由器
    this._imageGeneration = new UnifiedImageGeneration(
      this.chatgpt?.imageGeneration ?? null,
      this.runninghub?.imageGeneration ?? null,
    )

    // 保存浏览器池与验证码选项（懒初始化）
    this._browserPoolOptions = options?.browserPool
    this._captchaOptions = options?.captcha
  }

  getConfig(): SDKConfig { return { ...this.config } }
  updateConfig(partial: Partial<SDKConfig>): void { this.config = mergeConfig(this.config, partial) }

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

  // ── 能力快捷访问 ──

  /** 对话能力（文本对话 + 搜索） — ChatGPT */
  get chat(): ChatCapability {
    if (!this.chatgpt.chat) throw new AISDKError({ message: 'chat 能力未注册', code: 'CAPABILITY_NOT_FOUND' })
    return this.chatgpt.chat
  }

  /** 图像生成能力 — 统一路由（ChatGPT / RunningHub） */
  get imageGeneration(): ImageGenerationCapability {
    if (!this._imageGeneration) throw new AISDKError({ message: 'imageGeneration 能力未注册', code: 'CAPABILITY_NOT_FOUND' })
    return this._imageGeneration
  }

  /** 文件生成能力 — ChatGPT */
  get fileGeneration(): FileGenerationCapability {
    if (!this.chatgpt.fileGeneration) throw new AISDKError({ message: 'fileGeneration 能力未注册', code: 'CAPABILITY_NOT_FOUND' })
    return this.chatgpt.fileGeneration
  }

  /** 视频生成能力 — RunningHub */
  get videoGeneration(): VideoGenerationCapability {
    if (!this.runninghub.videoGeneration) throw new AISDKError({ message: 'videoGeneration 能力未注册', code: 'CAPABILITY_NOT_FOUND' })
    return this.runninghub.videoGeneration
  }

  /** 音频生成能力 — RunningHub */
  get audioGeneration(): AudioGenerationCapability {
    if (!this.runninghub.audioGeneration) throw new AISDKError({ message: 'audioGeneration 能力未注册', code: 'CAPABILITY_NOT_FOUND' })
    return this.runninghub.audioGeneration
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

  // ── 浏览器池与验证码 ──

  /** 共享浏览器池（懒初始化，跨功能复用） */
  get browserPool(): BrowserPool {
    if (!this._browserPool) {
      this._browserPool = new BrowserPool({
        ...this._browserPoolOptions,
        logHandler: this._browserPoolOptions?.logHandler ?? this.config.logHandler,
      })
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
   * 按顺序关闭：验证码服务 → 浏览器池 → 事件监听器。
   * 关闭后 SDK 仍可使用纯 HTTP 能力（chat/imageGeneration 等），
   * 但浏览器相关功能（验证码、页面抓取）不可用。
   */
  async close(): Promise<void> {
    // 先关闭验证码服务（它共享 browserPool，不独立关闭浏览器）
    this._bytedanceCaptcha = null

    // 关闭共享浏览器池
    if (this._browserPool) {
      await this._browserPool.close()
      this._browserPool = null
    }

    // 移除所有事件监听
    this.removeAllListeners()
  }
}

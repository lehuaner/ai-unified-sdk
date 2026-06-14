import { mergeConfig, DEFAULT_CONFIG, type SDKConfig } from './core/config.js'
import { EventEmitter, type SDKEvents } from './core/emitter.js'
import { BaseProvider, type ProviderInfo, type CapabilityType } from './core/base-provider.js'
import { AISDKError } from './core/errors.js'
import { loggingMiddleware, errorNormalizeMiddleware, type Middleware } from './core/middleware.js'
import { ChatGPTProvider, type ChatGPTProviderConfig } from './providers/chatgpt/index.js'
import { RunningHubProvider, type RunningHubProviderOptions } from './providers/runninghub/index.js'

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

  constructor(options?: {
    config?: Partial<SDKConfig>
    providers?: ProviderConfigs
    middlewares?: Middleware[]
  }) {
    super()
    this.config = mergeConfig(DEFAULT_CONFIG, options?.config)

    // 初始化中间件
    this.middlewares = [
      errorNormalizeMiddleware(),
      ...(options?.middlewares ?? []),
    ]
    if (this.config.logHandler) {
      this.middlewares.push(loggingMiddleware())
    }

    // 初始化 Provider
    if (options?.providers?.chatgpt) {
      this.addProvider('chatgpt', new ChatGPTProvider(options.providers.chatgpt))
    }
    if (options?.providers?.runninghub) {
      this.addProvider('runninghub', new RunningHubProvider(options.providers.runninghub))
    }
  }

  /** 获取 SDK 配置 */
  getConfig(): SDKConfig {
    return { ...this.config }
  }

  /** 更新 SDK 配置 */
  updateConfig(partial: Partial<SDKConfig>): void {
    this.config = mergeConfig(this.config, partial)
  }

  /** 注册 Provider */
  addProvider(name: string, provider: BaseProvider): void {
    this.providers.set(name, provider)
  }

  /** 获取 Provider */
  getProvider<T extends BaseProvider = BaseProvider>(name: string): T {
    const provider = this.providers.get(name)
    if (!provider) throw new AISDKError({ message: `Provider "${name}" 未注册`, code: 'PROVIDER_NOT_FOUND' })
    return provider as T
  }

  /** 获取 ChatGPT Provider（快捷方法） */
  get chatgpt(): ChatGPTProvider {
    return this.getProvider<ChatGPTProvider>('chatgpt')
  }

  /** 获取 RunningHub Provider（快捷方法） */
  get runninghub(): RunningHubProvider {
    return this.getProvider<RunningHubProvider>('runninghub')
  }

  /** 列出所有已注册的 Provider */
  listProviders(): Array<ProviderInfo & { name: string }> {
    return Array.from(this.providers.entries()).map(([name, provider]) => ({
      ...provider.info,
      name,
    }))
  }

  /** 列出所有能力 */
  listCapabilities(): Array<{ provider: string; capability: CapabilityType }> {
    const result: Array<{ provider: string; capability: CapabilityType }> = []
    for (const [name, provider] of this.providers) {
      for (const cap of provider.info.supportedCapabilities) {
        result.push({ provider: name, capability: cap })
      }
    }
    return result
  }

  /** 健康检查所有 Provider */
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
}

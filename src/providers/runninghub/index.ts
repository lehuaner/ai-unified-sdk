/** RunningHub Provider 主类 */

import { BaseProvider, type ProviderInfo, type CapabilityType, type AccountStatus } from '../../core/base-provider.js'
import { createLogger, type Logger } from '../../core/logger.js'
import type { SDKConfig } from '../../core/config.js'
import { RHClient } from './client.js'
import { RHAccount } from './modules/account.js'
import { RHModel } from './modules/model.js'
import { RHAIApp } from './modules/ai-app.js'
import { RHComfyUI } from './modules/comfyui.js'
import { RHUpload } from './modules/upload.js'
import { RHLora } from './modules/lora.js'
import { RHWorkflow } from './modules/workflow.js'
import { RHWebhook } from './modules/webhook.js'
import { RHSearch } from './modules/search.js'
import { RHAuth, RHPasswordLogin } from './auth/index.js'
import { RHImageToVideo } from './capabilities/image-to-video.js'
import { RHTextToVideo } from './capabilities/text-to-video.js'
import { RHTextToImage } from './capabilities/text-to-image.js'
import { RHImageToImage } from './capabilities/image-to-image.js'
import { RHTextToAudio } from './capabilities/text-to-audio.js'
import { RHTextToMusic } from './capabilities/text-to-music.js'

export interface RunningHubProviderOptions {
  apiKey: string
  baseUrl?: string
  proxy?: string
  cookie?: string
  environment?: 'production' | 'development'
  logLevel?: 'debug' | 'info' | 'warn' | 'error' | 'silent'
  logHandler?: (level: string, message: string, meta: Record<string, unknown>) => void
  config?: Partial<SDKConfig>
}

export class RunningHubProvider extends BaseProvider {
  readonly info: ProviderInfo = {
    name: 'runninghub',
    displayName: 'RunningHub',
    supportedCapabilities: [
      'text-to-video',
      'image-to-video',
      'text-to-image',
      'image-to-image',
    ] as CapabilityType[],
  }

  readonly providerConfig?: Partial<SDKConfig>

  // ── SDK 能力 ──
  readonly textToVideo: RHTextToVideo
  readonly imageToVideo: RHImageToVideo
  readonly textToImage: RHTextToImage
  readonly imageToImage: RHImageToImage

  // ── 扩展能力 (非标准 SDK 接口) ──
  readonly textToAudio: RHTextToAudio
  readonly textToMusic: RHTextToMusic

  // ── 模块 ──
  readonly account: RHAccount
  readonly model: RHModel
  readonly aiApp: RHAIApp
  readonly comfyui: RHComfyUI
  readonly upload: RHUpload
  readonly lora: RHLora
  readonly workflow: RHWorkflow
  readonly webhook: RHWebhook
  readonly search: RHSearch
  readonly auth: RHAuth
  readonly passwordLogin: RHPasswordLogin

  // ── 内部 ──
  readonly client: RHClient
  readonly logger: Logger

  constructor(options: RunningHubProviderOptions) {
    super()
    this.providerConfig = options.config

    // 初始化日志
    this.logger = createLogger({
      logHandler: options.logHandler,
      logLevel: options.logLevel ?? (options.environment === 'development' ? 'debug' : 'warn'),
      environment: options.environment,
      provider: 'runninghub',
    })

    this.logger.log('info', 'Initializing RunningHub provider', {
      baseUrl: options.baseUrl,
      environment: options.environment ?? 'production',
    })

    // 初始化客户端
    this.client = new RHClient({
      apiKey: options.apiKey,
      baseUrl: options.baseUrl,
      proxy: options.proxy,
      environment: options.environment,
      logLevel: options.logLevel,
    })

    if (options.logHandler) {
      this.client.setLogHandler(options.logHandler)
    }

    // 初始化模块
    this.account = new RHAccount(this.client)
    this.model = new RHModel(this.client)
    this.aiApp = new RHAIApp(this.client)
    this.comfyui = new RHComfyUI(this.client)
    this.upload = new RHUpload(this.client)
    this.lora = new RHLora(this.client)
    this.workflow = new RHWorkflow(this.client)
    this.webhook = new RHWebhook(this.client)
    this.search = new RHSearch(this.client)
    this.auth = new RHAuth(this.client)
    this.passwordLogin = new RHPasswordLogin({
      proxy: options.proxy,
      logLevel: options.logLevel,
      logHandler: options.logHandler,
    })

    // 初始化能力
    this.textToVideo = new RHTextToVideo(this.client, this.model)
    this.imageToVideo = new RHImageToVideo(this.client, this.model)
    this.textToImage = new RHTextToImage(this.client, this.model)
    this.imageToImage = new RHImageToImage(this.client, this.model)
    this.textToAudio = new RHTextToAudio(this.client, this.model)
    this.textToMusic = new RHTextToMusic(this.client, this.model)

    this.logger.log('info', 'RunningHub provider initialized', {
      modelCount: Object.keys(this.model.list()).length,
    })
  }

  /** 健康检查 */
  async healthCheck(): Promise<boolean> {
    this.logger.log('info', 'Running health check')
    try {
      const status = await this.account.getInfo()
      const valid = status.remainCoins > 0 || status.currentTaskCounts >= 0
      this.logger.log('info', 'Health check result', { valid, coins: status.remainCoins })
      return valid
    } catch (error) {
      this.logger.log('error', 'Health check failed', { error: (error as Error).message })
      return false
    }
  }

  /** 获取账号状态 */
  async getAccountStatus(): Promise<AccountStatus> {
    const info = await this.account.getInfo()
    return {
      valid: true,
      userId: info.apiType,
      planType: info.apiType,
      quota: {
        remaining: info.remainCoins,
      },
      raw: info as unknown as Record<string, unknown>,
    }
  }

  /** 列出所有可用模型 */
  listModels(): Record<string, { endpoint: string; description: string; params: string[] }> {
    return this.model.list()
  }

  /** 按类别列出模型 */
  listModelsByCategory(): Record<string, Array<{ name: string; endpoint: string; description: string; params: string[] }>> {
    return this.model.listByCategory()
  }
}

import { BaseProvider, type ProviderInfo, type CapabilityType, type AccountStatus } from '../../core/base-provider.js'
import type { LogHandler } from '../../core/config.js'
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
import { RHImageGeneration } from './capabilities/image-generation.js'
import { RHVideoGeneration } from './capabilities/video-generation.js'
import { RHAudioGeneration } from './capabilities/audio-generation.js'
import { RHModel3DGeneration } from './capabilities/model-3d-generation.js'
import { RHLyricsGeneration } from './capabilities/lyrics-generation.js'
import { createLogger, type Logger } from '../../core/logger.js'

export interface RunningHubProviderOptions {
  apiKey: string
  baseUrl?: string
  proxy?: string
  cookie?: string
  environment?: 'production' | 'development'
  logLevel?: 'debug' | 'info' | 'warn' | 'error' | 'silent'
  logHandler?: LogHandler
  config?: Partial<SDKConfig>
}

export class RunningHubProvider extends BaseProvider {
  readonly info: ProviderInfo = {
    name: 'runninghub',
    displayName: 'RunningHub',
    supportedCapabilities: [
      'image-generation',
      'video-generation',
      'audio-generation',
      'model-3d-generation',
      'lyrics-generation',
    ] as CapabilityType[],
  }

  readonly providerConfig?: Partial<SDKConfig>

  readonly imageGeneration: RHImageGeneration
  readonly videoGeneration: RHVideoGeneration
  readonly audioGeneration: RHAudioGeneration
  readonly model3DGeneration: RHModel3DGeneration
  readonly lyricsGeneration: RHLyricsGeneration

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

  readonly client: RHClient
  readonly logger: Logger

  constructor(options: RunningHubProviderOptions) {
    super()
    this.providerConfig = options.config

    this.logger = createLogger({
      logHandler: options.logHandler,
      logLevel: options.logLevel,
      environment: options.environment,
    })

    this.logger.log('info', 'Initializing RunningHub provider', {
      baseUrl: options.baseUrl,
      environment: options.environment ?? 'production',
    })

    this.client = new RHClient({
      apiKey: options.apiKey,
      baseUrl: options.baseUrl,
      proxy: options.proxy,
      logHandler: options.logHandler,
      logLevel: options.logLevel,
      environment: options.environment,
    })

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
      environment: options.environment,
    })

    this.imageGeneration = new RHImageGeneration(this.client, this.model)
    this.videoGeneration = new RHVideoGeneration(this.client, this.model)
    this.audioGeneration = new RHAudioGeneration(this.client, this.model)
    this.model3DGeneration = new RHModel3DGeneration(this.client, this.model)
    this.lyricsGeneration = new RHLyricsGeneration(this.client, this.model)

    this.logger.log('info', 'RunningHub provider initialized (models will be discovered on first use)')
  }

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

  async listModels(): Promise<Record<string, { name: string; endpoint: string; description: string; category: string; docUrl: string }>> {
    return this.model.list()
  }

  async listModelsByCategory(): Promise<Record<string, Array<{ name: string; endpoint: string; description: string; category: string; docUrl: string }>>> {
    return this.model.listByCategory()
  }
}

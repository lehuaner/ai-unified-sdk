import { BaseProvider, type ProviderInfo, type AccountStatus, type CapabilityType } from '../../core/base-provider.js'
import type { SDKConfig } from '../../core/config.js'
import type { ChatGPTProviderConfig } from './types.js'
import { ChatGPTApiClient } from './api.js'
import { ChatGPTRegister } from './auth/register.js'
import { ChatGPTOAuthLogin } from './auth/oauth-login.js'
import { ChatGPTTokenRefresh } from './auth/token-refresh.js'

// Capability implementations
import { ChatImpl } from './capabilities/chat.js'
import { ChatGPTImageGeneration } from './capabilities/image-generation.js'
import { ChatGPTFileGeneration } from './capabilities/file-generation.js'

import type { ChatCapability } from '../../capabilities/chat.js'
import type { ImageGenerationCapability } from '../../capabilities/image-generation.js'
import type { FileGenerationCapability } from '../../capabilities/file-generation.js'
import type { RegisterCapability } from '../../auth/register.js'
import type { OAuthLoginCapability } from '../../auth/oauth-login.js'
import type { TokenRefreshCapability } from '../../auth/token-refresh.js'

/** ChatGPT Provider */
export class ChatGPTProvider extends BaseProvider {
  readonly info: ProviderInfo = {
    name: 'chatgpt',
    displayName: 'ChatGPT',
    supportedCapabilities: [
      'chat',
      'image-generation',
      'file-generation',
      'register',
      'oauth-login',
      'token-refresh',
    ] as CapabilityType[],
  }

  readonly providerConfig: Partial<SDKConfig> = {
    timeout: 300000,
    maxRetries: 3,
    sseReconnectAttempts: 2,
  }

  /** 内部 API 客户端 */
  readonly api: ChatGPTApiClient

  // 对话能力（文本对话 + 搜索）
  override readonly chat: ChatCapability

  // 生成能力
  override readonly imageGeneration: ImageGenerationCapability
  override readonly fileGeneration: FileGenerationCapability

  // 认证能力
  override readonly register: RegisterCapability
  override readonly oauthLogin: OAuthLoginCapability
  override readonly tokenRefresh: TokenRefreshCapability

  constructor(config: ChatGPTProviderConfig = {}) {
    super()
    this.api = new ChatGPTApiClient(config)

    this.chat = new ChatImpl(this.api.ctx)
    this.imageGeneration = new ChatGPTImageGeneration(this.api.ctx)
    this.fileGeneration = new ChatGPTFileGeneration(this.api.ctx)

    this.register = new ChatGPTRegister({
      proxy: config.proxy,
      logHandler: config.logHandler,
      logLevel: config.logLevel,
      environment: config.environment,
    })
    this.oauthLogin = new ChatGPTOAuthLogin({
      proxy: config.proxy,
      logHandler: config.logHandler,
      logLevel: config.logLevel,
      environment: config.environment,
    })
    this.tokenRefresh = new ChatGPTTokenRefresh({
      proxy: config.proxy,
      logHandler: config.logHandler,
      logLevel: config.logLevel,
      environment: config.environment,
    })
  }

  /** 健康检查 */
  override async healthCheck(): Promise<boolean> {
    try {
      await this.api.listModels()
      return true
    } catch {
      return false
    }
  }

  /** 获取账号状态 */
  override async getAccountStatus(): Promise<AccountStatus> {
    try {
      const info = await this.api.getUserInfo()
      return {
        valid: true,
        email: info.email,
        userId: info.userId,
        planType: info.type,
        status: info.status === '正常' ? 'normal' : 'rate_limited',
        quota: {
          remaining: info.quota,
          unknown: info.imageQuotaUnknown,
          restoreAt: info.restoreAt,
        },
        defaultModel: info.defaultModelSlug,
        raw: info as unknown as Record<string, unknown>,
      }
    } catch {
      return { valid: false }
    }
  }
}

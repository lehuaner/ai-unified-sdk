import { BaseProvider, type ProviderInfo, type AccountStatus, type CapabilityType } from '../../core/base-provider.js'
import type { SDKConfig } from '../../core/config.js'
import type { ChatGPTProviderConfig } from './types.js'
import { ChatGPTApiClient } from './api.js'
import { ChatGPTRegister } from './auth/register.js'
import { ChatGPTOAuthLogin } from './auth/oauth-login.js'
import { ChatGPTTokenRefresh } from './auth/token-refresh.js'

// Capability implementations
import { TextToTextImpl } from './capabilities/text-to-text.js'
import { TextToImageImpl } from './capabilities/text-to-image.js'
import { ImageToImageImpl } from './capabilities/image-to-image.js'
import { TextToFileImpl } from './capabilities/text-to-file.js'
import { ConversationImpl } from './capabilities/conversation.js'

import type { TextToTextCapability } from '../../capabilities/text-to-text.js'
import type { TextToImageCapability } from '../../capabilities/text-to-image.js'
import type { ImageToImageCapability } from '../../capabilities/image-to-image.js'
import type { TextToFileCapability } from '../../capabilities/text-to-file.js'
import type { ConversationCapability } from '../../capabilities/conversation.js'
import type { RegisterCapability } from '../../auth/register.js'
import type { OAuthLoginCapability } from '../../auth/oauth-login.js'
import type { TokenRefreshCapability } from '../../auth/token-refresh.js'

/** ChatGPT Provider - 多厂商AI能力聚合SDK的ChatGPT实现 */
export class ChatGPTProvider extends BaseProvider {
  readonly info: ProviderInfo = {
    name: 'chatgpt',
    displayName: 'ChatGPT',
    supportedCapabilities: [
      'text-to-text',
      'text-to-image',
      'image-to-image',
      'text-to-file',
      'conversation',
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

  // 生成能力
  override readonly textToText: TextToTextCapability
  override readonly textToImage: TextToImageCapability
  override readonly imageToImage: ImageToImageCapability
  override readonly textToFile: TextToFileCapability
  override readonly conversation: ConversationCapability

  // 认证能力
  override readonly register: RegisterCapability
  override readonly oauthLogin: OAuthLoginCapability
  override readonly tokenRefresh: TokenRefreshCapability

  constructor(config: ChatGPTProviderConfig = {}) {
    super()
    this.api = new ChatGPTApiClient(config)

    // 初始化能力实现
    this.textToText = new TextToTextImpl(this.api)
    this.textToImage = new TextToImageImpl(this.api)
    this.imageToImage = new ImageToImageImpl(this.api)
    this.textToFile = new TextToFileImpl(this.api)
    this.conversation = new ConversationImpl(this.api)

    this.register = new ChatGPTRegister({
      proxy: config.proxy,
      logHandler: config.logHandler,
      logLevel: config.logLevel,
      environment: config.environment,
    })
    this.oauthLogin = new ChatGPTOAuthLogin({
      logHandler: config.logHandler,
      logLevel: config.logLevel,
      environment: config.environment,
    })
    this.tokenRefresh = new ChatGPTTokenRefresh({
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

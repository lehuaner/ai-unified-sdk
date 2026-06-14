import type {
  TextToTextCapability,
  TextToImageCapability,
  ImageToImageCapability,
  TextToVideoCapability,
  ImageToVideoCapability,
  TextToFileCapability,
  ConversationCapability,
} from '../capabilities/index.js'
import type { RegisterCapability, OAuthLoginCapability, TokenRefreshCapability } from '../auth/index.js'
import type { SDKConfig } from './config.js'
import { CapabilityNotSupportedError } from './errors.js'
import { EventEmitter, type SDKEvents } from './emitter.js'

/** 能力类型 */
export type CapabilityType =
  | 'text-to-text'
  | 'text-to-image'
  | 'image-to-image'
  | 'text-to-video'
  | 'image-to-video'
  | 'text-to-file'
  | 'conversation'
  | 'register'
  | 'oauth-login'
  | 'token-refresh'

/** Provider 信息 */
export interface ProviderInfo {
  name: string
  displayName: string
  supportedCapabilities: CapabilityType[]
}

/** 账号状态 */
export interface AccountStatus {
  valid: boolean
  email?: string
  userId?: string
  planType?: string
  status?: 'normal' | 'rate_limited' | 'deactivated'
  quota?: {
    remaining: number
    total?: number
    unknown?: boolean
    restoreAt?: string
  }
  defaultModel?: string
  limitsProgress?: Array<{
    featureName: string
    remaining: number
    limit: number
    resetAfter?: string
  }>
  raw?: Record<string, unknown>
}

/** Provider 基类 */
export abstract class BaseProvider extends EventEmitter<SDKEvents> {
  abstract readonly info: ProviderInfo

  // 生成能力
  readonly textToText?: TextToTextCapability
  readonly textToImage?: TextToImageCapability
  readonly imageToImage?: ImageToImageCapability
  readonly textToVideo?: TextToVideoCapability
  readonly imageToVideo?: ImageToVideoCapability
  readonly textToFile?: TextToFileCapability
  readonly conversation?: ConversationCapability

  // 认证能力
  readonly register?: RegisterCapability
  readonly oauthLogin?: OAuthLoginCapability
  readonly tokenRefresh?: TokenRefreshCapability

  abstract readonly providerConfig?: Partial<SDKConfig>

  /** 健康检查 */
  async healthCheck?(): Promise<boolean>

  /** 获取账号状态 */
  async getAccountStatus?(): Promise<AccountStatus>

  /** 能力校验，不支持时抛出标准错误 */
  requireCapability(capability: CapabilityType): void {
    const capMap: Record<CapabilityType, unknown> = {
      'text-to-text': this.textToText,
      'text-to-image': this.textToImage,
      'image-to-image': this.imageToImage,
      'text-to-video': this.textToVideo,
      'image-to-video': this.imageToVideo,
      'text-to-file': this.textToFile,
      'conversation': this.conversation,
      'register': this.register,
      'oauth-login': this.oauthLogin,
      'token-refresh': this.tokenRefresh,
    }
    if (!capMap[capability]) {
      throw new CapabilityNotSupportedError(this.info.name, capability)
    }
  }
}

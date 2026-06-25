import type {
  ChatCapability,
  ImageGenerationCapability,
  FileGenerationCapability,
  VideoGenerationCapability,
  AudioGenerationCapability,
  Model3DGenerationCapability,
  LyricsGenerationCapability,
} from '../capabilities/index.js'
import type { RegisterCapability, OAuthLoginCapability, TokenRefreshCapability } from '../auth/index.js'
import type { SDKConfig } from './config.js'
import { CapabilityNotSupportedError } from './errors.js'
import { EventEmitter, type SDKEvents } from './emitter.js'

/** 能力类型 */
export type CapabilityType =
  | 'chat'
  | 'image-generation'
  | 'file-generation'
  | 'video-generation'
  | 'audio-generation'
  | 'model-3d-generation'
  | 'lyrics-generation'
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

  // 对话能力（ChatGPT）
  readonly chat?: ChatCapability

  // 生成能力（ChatGPT + RunningHub 均可提供）
  readonly imageGeneration?: ImageGenerationCapability
  readonly fileGeneration?: FileGenerationCapability

  // 生成能力（RunningHub）
  readonly videoGeneration?: VideoGenerationCapability
  readonly audioGeneration?: AudioGenerationCapability
  readonly model3DGeneration?: Model3DGenerationCapability
  readonly lyricsGeneration?: LyricsGenerationCapability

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
      'chat': this.chat,
      'image-generation': this.imageGeneration,
      'file-generation': this.fileGeneration,
      'video-generation': this.videoGeneration,
      'audio-generation': this.audioGeneration,
      'model-3d-generation': this.model3DGeneration,
      'lyrics-generation': this.lyricsGeneration,
      'register': this.register,
      'oauth-login': this.oauthLogin,
      'token-refresh': this.tokenRefresh,
    }
    if (!capMap[capability]) {
      throw new CapabilityNotSupportedError(this.info.name, capability)
    }
  }
}

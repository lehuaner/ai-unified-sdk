/**
 * Pippit Provider（海外版）
 *
 * 字节跳动 AI 创意平台海外版（www.pippit.ai），使用 AK Bearer Token 认证。
 * 支持图像生成能力，必须通过代理访问。
 */

import { BaseProvider, type ProviderInfo, type AccountStatus, type CapabilityType } from '../../../core/base-provider.js'
import type { SDKConfig } from '../../../core/config.js'
import type { PippitProviderConfig } from './types.js'
import { PippitClient } from './client.js'
import { API_PATHS } from './constants.js'
import { PippitImageGeneration } from './capabilities/image-generation.js'
import type { ImageGenerationCapability } from '../../../capabilities/image-generation.js'

export type { PippitProviderConfig } from './types.js'

export class PippitProvider extends BaseProvider {
  readonly info: ProviderInfo = {
    name: 'pippit',
    displayName: 'Pippit',
    supportedCapabilities: ['image-generation'] as CapabilityType[],
  }
  readonly providerConfig: Partial<SDKConfig> = {
    timeout: 300000,
    maxRetries: 2,
  }

  private client: PippitClient
  override readonly imageGeneration: ImageGenerationCapability

  constructor(config: PippitProviderConfig) {
    super()
    this.client = new PippitClient(config)
    this.imageGeneration = new PippitImageGeneration(this.client)
  }

  override async healthCheck(): Promise<boolean> {
    try {
      await this.client.post(API_PATHS.USER_CREDIT, {})
      return true
    } catch {
      return false
    }
  }

  override async getAccountStatus(): Promise<AccountStatus> {
    try {
      const credit = await this.client.post<{ credit?: { vip_credit?: number } }>(API_PATHS.USER_CREDIT, {})
      return {
        valid: true,
        planType: (credit.credit?.vip_credit ?? 0) > 0 ? 'vip' : 'free',
        raw: { credit: credit.credit },
      }
    } catch {
      return { valid: false }
    }
  }
}

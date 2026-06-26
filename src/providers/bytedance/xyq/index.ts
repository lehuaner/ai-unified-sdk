/**
 * 小云雀 (XiaoYunque) Provider（国内版）
 *
 * 字节跳动 AI 创意平台国内版（xyq.jianying.com），使用 sessionid Cookie 认证。
 * 支持图像生成能力，需要字节云 WAF 签名。
 */

import { BaseProvider, type ProviderInfo, type AccountStatus, type CapabilityType } from '../../../core/base-provider.js'
import type { SDKConfig } from '../../../core/config.js'
import type { XiaoYunqueConfig } from './types.js'
import { XiaoYunqueClient } from './client.js'
import { API_PATHS } from './constants.js'
import { XiaoYunqueImageGeneration } from './capabilities/image-generation.js'
import type { ImageGenerationCapability } from '../../../capabilities/image-generation.js'

export type { XiaoYunqueConfig } from './types.js'

export class XiaoYunqueProvider extends BaseProvider {
  readonly info: ProviderInfo = {
    name: 'xyq',
    displayName: '小云雀',
    supportedCapabilities: ['image-generation'] as CapabilityType[],
  }
  readonly providerConfig: Partial<SDKConfig> = {
    timeout: 300000,
    maxRetries: 2,
  }

  private client: XiaoYunqueClient
  override readonly imageGeneration: ImageGenerationCapability

  constructor(config: XiaoYunqueConfig) {
    super()
    this.client = new XiaoYunqueClient(config)
    this.imageGeneration = new XiaoYunqueImageGeneration(this.client)
  }

  override async healthCheck(): Promise<boolean> {
    try {
      await this.client.post(API_PATHS.USER_PROFILE, {})
      return true
    } catch {
      return false
    }
  }

  override async getAccountStatus(): Promise<AccountStatus> {
    try {
      const profile = await this.client.post<{ email?: string }>(API_PATHS.USER_PROFILE, {})
      return { valid: true, email: profile?.email, raw: profile }
    } catch {
      return { valid: false }
    }
  }
}

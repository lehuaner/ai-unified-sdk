/**
 * Pippit Provider（海外版）
 *
 * 字节跳动 AI 创意平台海外版（www.pippit.ai），使用 AK Bearer Token 认证。
 * 支持图像生成能力，必须通过代理访问。
 */

import { BaseProvider, type ProviderInfo, type AccountStatus, type CapabilityType } from '../../../core/base-provider.js'
import type { SDKConfig } from '../../../core/config.js'
import type { PippitProviderConfig, AkInfo, AkCreateResult } from './types.js'
import { PippitClient } from './client.js'
import { API_PATHS } from './constants.js'
import { PippitImageGeneration } from './capabilities/image-generation.js'
import { PippitLogin } from './auth/pippit-login.js'
import { PippitAkManager } from './modules/ak-manager.js'
import { PippitRegister } from './auth/pippit-register.js'
import type { ImageGenerationCapability } from '../../../capabilities/image-generation.js'
import type { RegisterCapability } from '../../../auth/register.js'
import type { PippitLoginResult } from './types.js'

export type { PippitProviderConfig } from './types.js'
export type { AkInfo, AkCreateResult, PippitLoginResult } from './types.js'
export { PippitLogin } from './auth/pippit-login.js'
export { PippitAkManager } from './modules/ak-manager.js'

export class PippitProvider extends BaseProvider {
  readonly info: ProviderInfo = {
    name: 'pippit',
    displayName: 'Pippit',
    supportedCapabilities: ['image-generation', 'register'] as CapabilityType[],
  }
  readonly providerConfig: Partial<SDKConfig> = {
    timeout: 300000,
    maxRetries: 2,
  }

  private client: PippitClient
  private akManager: PippitAkManager
  private loginHelper: PippitLogin
  override readonly imageGeneration: ImageGenerationCapability
  override readonly register: RegisterCapability

  constructor(config: PippitProviderConfig) {
    super()
    this.client = new PippitClient(config)
    this.akManager = new PippitAkManager(this.client)
    this.loginHelper = new PippitLogin({
      logHandler: undefined,
      logLevel: config.logLevel,
    })
    this.imageGeneration = new PippitImageGeneration(this.client)
    this.register = new PippitRegister(config.proxy, {
      logHandler: config.logHandler as ((level: string, message: string, meta?: Record<string, unknown>) => void) | undefined,
      logLevel: config.logLevel,
    })
  }

  /** 邮箱登录（获取 sessionid 和 cookies，用于生成 AK 的前置步骤） */
  async login(email: string, password: string): Promise<PippitLoginResult> {
    return this.loginHelper.login(email, password)
  }

  /** 查询 AK 列表 */
  async listAk(): Promise<AkInfo[]> {
    return this.akManager.listAk()
  }

  /** 创建 AK */
  async createAk(tokenName?: string, expireDays?: number): Promise<AkCreateResult> {
    return this.akManager.createAk(tokenName, expireDays)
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

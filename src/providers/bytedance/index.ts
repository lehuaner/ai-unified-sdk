/**
 * ByteDance Provider（即梦 + Dreamina）
 *
 * 统一的字节跳动 AI 创作平台 Provider，支持：
 * - 图片生成（ImageGenerationCapability）
 * - 视频生成（VideoGenerationCapability）
 * - 音频生成（AudioGenerationCapability）
 * - 邮箱登录（RegisterCapability，Dreamina）
 * - 扫码登录（OAuthLoginCapability，即梦）
 */

import { BaseProvider, type ProviderInfo, type AccountStatus, type CapabilityType } from '../../core/base-provider.js'
import type { SDKConfig } from '../../core/config.js'
import type { ByteDanceConfig, CreditBalance, HistoryItem, QueueInfo, CreditHistoryItem, UserInfo, SubscriptionInfo, PriceListItem, WorkspaceItem, NoticeItem } from './types.js'
import { downloadFiles, type DownloadResult } from '../../utils/download.js'
import { ByteDanceClient } from './client.js'
import { ByteDanceImageGeneration } from './capabilities/image-generation.js'
import { ByteDanceVideoGeneration } from './capabilities/video-generation.js'
import { ByteDanceAudioGeneration } from './capabilities/audio-generation.js'
import { ByteDanceRegister } from './auth/register.js'
import { ByteDanceOAuthLogin } from './auth/oauth-login.js'
import { AccountModule } from './modules/account.js'
import { HistoryModule } from './modules/history.js'
import { NotificationModule } from './modules/notification.js'
import { CollectModule, type CollectItem } from './modules/collect.js'

import type { ImageGenerationCapability } from '../../capabilities/image-generation.js'
import type { VideoGenerationCapability } from '../../capabilities/video-generation.js'
import type { AudioGenerationCapability } from '../../capabilities/audio-generation.js'
import type { RegisterCapability } from '../../auth/register.js'
import type { OAuthLoginCapability } from '../../auth/oauth-login.js'

export type { ByteDanceConfig } from './types.js'

// 扫码登录（需注入 BrowserPool）
export { ByteDanceQrLogin, type ByteDanceQrLoginOptions } from './auth/qr-login.js'

// 素材上传
export type { UploadResult } from './modules/upload.js'

// 通知与收藏模块类型
export type { NoticeItem } from './types.js'
export type { CollectItem } from './modules/collect.js'

/** ByteDance Provider — 即梦/Dreamina 统一入口 */
export class ByteDanceProvider extends BaseProvider {
  readonly info: ProviderInfo = {
    name: 'bytedance',
    displayName: 'ByteDance (即梦/Dreamina)',
    supportedCapabilities: [
      'register',
      'oauth-login',
      'image-generation',
      'video-generation',
      'audio-generation',
    ] as CapabilityType[],
  }

  readonly providerConfig: Partial<SDKConfig> = {
    // 生成类任务（图片/视频/音频）耗时较长，包含提交 + 轮询等待，
    // 需覆盖全局默认 30s 超时，5 分钟可覆盖绝大多数场景
    timeout: 300000,
    maxRetries: 3,
  }

  private client: ByteDanceClient
  private accountModule: AccountModule
  private historyModule: HistoryModule
  private notificationModule: NotificationModule
  private collectModule: CollectModule

  override readonly register: RegisterCapability
  override readonly oauthLogin: OAuthLoginCapability
  override readonly imageGeneration: ImageGenerationCapability
  override readonly videoGeneration: VideoGenerationCapability
  override readonly audioGeneration: AudioGenerationCapability

  constructor(config: ByteDanceConfig) {
    super()
    this.client = new ByteDanceClient(config)
    this.accountModule = new AccountModule(this.client)
    this.historyModule = new HistoryModule(this.client)
    this.notificationModule = new NotificationModule(this.client)
    this.collectModule = new CollectModule(this.client)
    this.register = new ByteDanceRegister(config)
    this.oauthLogin = new ByteDanceOAuthLogin(config)
    this.imageGeneration = new ByteDanceImageGeneration(this.client)
    this.videoGeneration = new ByteDanceVideoGeneration(this.client)
    this.audioGeneration = new ByteDanceAudioGeneration(this.client)
  }

  override async healthCheck(): Promise<boolean> {
    try {
      await this.accountModule.getAccountInfo()
      return true
    } catch {
      return false
    }
  }

  override async getAccountStatus(): Promise<AccountStatus> {
    try {
      const info = await this.accountModule.getAccountInfo()
      const credit = await this.accountModule.getCreditBalance()
      return {
        valid: true,
        email: info.email,
        planType: credit.vipCredit > 0 ? 'vip' : 'free',
        raw: {
          email: info.email,
          nickname: info.nickname,
          credit: {
            vipCredit: credit.vipCredit,
            giftCredit: credit.giftCredit,
            purchaseCredit: credit.purchaseCredit,
            totalCredits: credit.totalCredits,
          },
        },
      }
    } catch {
      return { valid: false }
    }
  }

  /** 获取积分余额 */
  async getCreditBalance(): Promise<CreditBalance> {
    return this.accountModule.getCreditBalance()
  }

  /** 获取生成历史 */
  async getGenerationHistory(historyId: string): Promise<HistoryItem> {
    return this.historyModule.getHistoryStatus(historyId)
  }

  /** 获取任务队列状态 */
  async getQueueInfo(): Promise<QueueInfo> {
    return this.historyModule.getQueueInfo()
  }

  /** 获取积分使用历史 */
  async getCreditHistory(count?: number, cursor?: string): Promise<CreditHistoryItem[]> {
    return this.accountModule.getCreditHistory(count, cursor)
  }

  /** 获取用户个人信息 */
  async getUserInfo(): Promise<UserInfo> {
    return this.accountModule.getUserInfo()
  }

  /** 获取会员/订阅信息 */
  async getSubscriptionInfo(): Promise<SubscriptionInfo> {
    return this.accountModule.getSubscriptionInfo()
  }

  /** 获取价格列表 */
  async getPriceList(): Promise<PriceListItem[]> {
    return this.accountModule.getPriceList()
  }

  /** 获取未读消息数 */
  async getUnreadCount(): Promise<number> {
    return this.accountModule.getUnreadCount()
  }

  /** 获取工作区列表 */
  async getWorkspaceList(offset?: number, limit?: number): Promise<WorkspaceItem[]> {
    return this.historyModule.getWorkspaceList(offset, limit)
  }

  /** 获取应用设置 */
  async getSettings(): Promise<Record<string, unknown>> {
    return this.accountModule.getSettings()
  }

  /** 获取通知列表 */
  async getNoticeList(cursor?: string, count?: number): Promise<NoticeItem[]> {
    return this.notificationModule.getNoticeList(cursor, count)
  }

  /** 批量收藏素材 */
  async batchCollect(items: CollectItem[], action?: 'collect' | 'cancel'): Promise<void> {
    return this.collectModule.batchCollect(items, action)
  }

  /**
   * 下载生成结果
   *
   * 等待生成任务完成后，自动下载所有结果图片到本地目录。
   *
   * @param historyId - 生成任务的历史记录 ID
   * @param outputDir - 本地输出目录
   * @returns 下载结果数组
   */
  async downloadGenerationResults(historyId: string, outputDir: string): Promise<DownloadResult[]> {
    const historyItem = await this.historyModule.pollGenerationResult(historyId)
    const urls: string[] = []

    for (const item of historyItem.itemList) {
      // 提取 large_images 中的图片 URL
      const largeImages = item.image?.large_images
      if (largeImages) {
        for (const img of largeImages) {
          if (img.image_url) urls.push(img.image_url)
        }
      }
      // 提取 cover_url（如果有）
      if (item.common_attr?.cover_url) {
        urls.push(item.common_attr.cover_url)
      }
    }

    if (urls.length === 0) {
      return []
    }

    return downloadFiles(urls, { outputDir })
  }
}

/** ByteDance Provider 专属类型定义 */

import type { LogHandler } from '../../core/config.js'
import type { LogLevel } from '../../core/logger.js'

// ── 平台类型 ──

/** ByteDance 平台类型 */
export type ByteDancePlatform = 'jimeng' | 'dreamina'

// ── Provider 配置 ──

/** ByteDance Provider 配置 */
export interface ByteDanceConfig {
  /** 平台类型（jimeng=国内，dreamina=海外） */
  platform: ByteDancePlatform
  /** Session Cookies（字符串形式的 sessionid 或完整 cookie 对象） */
  sessionCookies: string | ByteDanceSessionCookies
  /** 代理地址 */
  proxy?: string
  /** 请求超时（毫秒），默认 300000 */
  timeout?: number
  /** 最大重试次数 */
  maxRetries?: number
  /** 日志处理器 */
  logHandler?: LogHandler
  /** 日志级别 */
  logLevel?: LogLevel
  /** 环境 */
  environment?: 'production' | 'development'
}

// ── Session Cookies ──

/** ByteDance Session Cookies */
export interface ByteDanceSessionCookies {
  /** 主会话 ID（核心认证凭证，仅此一个即可认证所有 API） */
  sessionid: string
  /** Secure + SameSite 版本 */
  sessionid_ss?: string
  /** 会话 Token（与 sessionid 相同） */
  sid_tt?: string
  /** 含过期时间的会话守卫 */
  sid_guard?: string
  /** 用户标识（哈希值） */
  uid_tt?: string
  /** Secure 版本 */
  uid_tt_ss?: string
  /** 设备标识 */
  odin_tt?: string
  /** CSRF 防护令牌 */
  passport_csrf_token?: string
  /** 设备注册标识 */
  ttwid?: string
  /** 风控 Token */
  msToken?: string
  [key: string]: string | undefined
}

// ── 积分余额 ──

/** 积分余额信息 */
export interface CreditBalance {
  /** VIP 积分 */
  vipCredit: number
  /** 赠送积分 */
  giftCredit: number
  /** 购买积分 */
  purchaseCredit: number
  /** 总积分 */
  totalCredits: number
}

// ── 账户信息 ──

/** 账户信息 */
export interface AccountInfo {
  email?: string
  nickname?: string
  avatar?: string
  screenName?: string
  [key: string]: unknown
}

// ── 生成历史 ──

/** 生成历史项 */
export interface HistoryItem {
  /** 历史记录 ID */
  id: string
  /** 状态码: 20=排队, 30=完成, 40=失败, 50=成功(有items) */
  status: number
  /** 失败原因 */
  failCode?: string | null
  /** 生成结果列表 */
  itemList: HistoryItemList[]
}

/** 历史结果列表项 */
export interface HistoryItemList {
  image?: {
    large_images?: Array<{ image_url: string }>
  }
  common_attr?: {
    cover_url?: string
  }
  [key: string]: unknown
}

// ── 队列信息 ──

/** 任务队列信息 */
export interface QueueInfo {
  pending: number
  processing: number
  completed: number
}

// ── 内部请求选项 ──

/** HTTP 请求选项 */
export interface RequestOptions {
  /** 基础 URL（覆盖默认） */
  baseUrl?: string
}

// ── 认证选项 ──

/**
 * 邮箱登录选项
 *
 * 注意：密码和模式字段已通过 RegisterOptions.password 提供器特定扩展支持，
 * 此处保留 mode 字段用于区分登录与注册场景（如需）。
 */
export interface ByteDanceRegisterOptions {
  /** 模式：login=登录，register=注册 */
  mode?: 'login' | 'register'
}

/** 邮箱登录结果 */
export interface ByteDanceRegisterResult {
  /** Session ID（核心认证凭证） */
  accessToken: string
  /** 用户信息 */
  userInfo?: Record<string, unknown>
}

/** 扫码登录选项 */
export interface ByteDanceOAuthOptions {
  /** 二维码回调（展示二维码给用户） */
  onQrcode?: (qrcodeUrl: string) => void
  /** 超时时间（毫秒），默认 180000 */
  timeout?: number
}

// ── 通知 ──

/** 通知项 */
export interface NoticeItem {
  id: string
  title?: string
  content?: string
  type?: string
  status?: number
  createdAt?: string
  [key: string]: unknown
}

/** 扫码登录结果 */
export interface ByteDanceOAuthResult {
  /** Session ID */
  accessToken: string
  /** 所有 Cookies */
  cookies: Record<string, string>
}

// ── 生成请求体内部类型 ──

/** draft_content 结构 */
export interface DraftContent {
  type: 'draft'
  id: string
  min_version: string
  min_features: string[]
  is_from_tsn: boolean
  version: string
  main_component_id: string
  component_list: DraftComponent[]
}

/** draft_content 中的 component */
export interface DraftComponent {
  type: string
  id: string
  min_version: string
  aigc_mode: string
  metadata: {
    type: string
    id: string
    created_platform: number
    created_platform_version: string
    created_time_in_ms: string
    created_did: string
  }
  generate_type: string
  abilities: {
    type: string
    id: string
    generate: {
      type: string
      id: string
      core_param: {
        type: string
        id: string
        model: string
        prompt: string
        negative_prompt: string
        seed: number
        sample_strength: number
        image_ratio: number
        large_image_info: {
          type: string
          id: string
          height: number
          width: number
          resolution_type: string
        }
        intelligent_ratio: boolean
        generate_type: number
      }
    }
    gen_option: {
      type: string
      id: string
      generate_all: boolean
    }
  }
}

// ── 积分历史 ──

/** 积分历史记录项 */
export interface CreditHistoryItem {
  id: string
  amount: number
  type: string
  description: string
  createdAt: string
  [key: string]: unknown
}

// ── 用户信息 ──

/** 用户个人信息 */
export interface UserInfo {
  userId: string
  nickname: string
  avatar: string
  email: string
  [key: string]: unknown
}

// ── 会员信息 ──

/** 会员/订阅信息 */
export interface SubscriptionInfo {
  level: string
  expireTime: string
  autoRenew: boolean
  [key: string]: unknown
}

// ── 价格列表 ──

/** 价格列表项 */
export interface PriceListItem {
  id: string
  name: string
  price: number
  originalPrice: number
  credits: number
  [key: string]: unknown
}

// ── 工作区列表 ──

/** 工作区/作品列表项 */
export interface WorkspaceItem {
  id: string
  name: string
  status: number
  createdAt: string
  [key: string]: unknown
}

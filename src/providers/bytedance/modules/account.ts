/**
 * 账户信息模块
 *
 * 封装 ByteDance 账户信息和积分余额查询，
 * 作为 ByteDanceClient 与 Provider 之间的业务层。
 */

import type { ByteDanceClient } from '../client.js'
import type { AccountInfo, CreditBalance, CreditHistoryItem, UserInfo, SubscriptionInfo, PriceListItem } from '../types.js'
import { API_PATHS } from '../constants.js'

/**
 * 账户信息模块
 *
 * 提供账户信息和积分余额查询能力，
 * 通过 ByteDanceClient 执行底层 HTTP 请求。
 */
export class AccountModule {
  constructor(private client: ByteDanceClient) {}

  /**
   * 获取当前账户信息
   *
   * @returns 账户信息（昵称、头像、邮箱等）
   */
  async getAccountInfo(): Promise<AccountInfo> {
    return this.client.getAccountInfo()
  }

  /**
   * 获取积分余额
   *
   * @returns 积分余额详情（VIP / 赠送 / 购买积分）
   */
  async getCreditBalance(): Promise<CreditBalance> {
    return this.client.getCreditBalance()
  }

  /**
   * 获取积分使用历史
   *
   * @param count - 获取条数，默认 20
   * @param cursor - 分页游标，默认 "0"
   * @returns 积分历史记录列表
   */
  async getCreditHistory(count: number = 20, cursor: string = '0'): Promise<CreditHistoryItem[]> {
    const resp = await this.client.post<Record<string, unknown>>(
      API_PATHS.USER_CREDIT_HISTORY,
      { count, cursor },
      { baseUrl: this.client.getCommerceBase() },
    )
    const data = resp.data as Record<string, unknown> | undefined
    return (data?.list as CreditHistoryItem[]) ?? []
  }

  /**
   * 获取用户个人信息
   *
   * @returns 用户信息（userId、昵称、头像、邮箱等）
   */
  async getUserInfo(): Promise<UserInfo> {
    const resp = await this.client.post<Record<string, unknown>>(
      API_PATHS.GET_USER_INFO,
      {},
    )
    return (resp.data ?? resp) as unknown as UserInfo
  }

  /**
   * 获取会员/订阅信息
   *
   * @returns 会员信息（等级、到期时间、自动续费等）
   */
  async getSubscriptionInfo(): Promise<SubscriptionInfo> {
    const resp = await this.client.post<Record<string, unknown>>(
      API_PATHS.SUBSCRIPTION_USER_INFO,
      { aid: Number(this.client.getAppId()), scene: 'vip', need_sign_info: true },
      { baseUrl: this.client.getCommerceBase() },
    )
    return (resp.data ?? resp) as unknown as SubscriptionInfo
  }

  /**
   * 获取价格列表
   *
   * @returns 价格列表项数组
   */
  async getPriceList(): Promise<PriceListItem[]> {
    const resp = await this.client.post<Record<string, unknown>>(
      API_PATHS.SUBSCRIPTION_PRICE_LIST,
      { aid: Number(this.client.getAppId()), region: 'cn', platform: 7, scene: 'vip' },
      { baseUrl: this.client.getCommerceBase() },
    )
    const data = resp.data as Record<string, unknown> | undefined
    return (data?.list as PriceListItem[]) ?? []
  }

  /**
   * 获取未读消息数
   *
   * @returns 未读消息数量
   */
  async getUnreadCount(): Promise<number> {
    const resp = await this.client.post<Record<string, unknown>>(
      API_PATHS.GET_UNREAD_COUNT,
      {},
    )
    const data = resp.data as Record<string, unknown> | undefined
    return (data?.count as number) ?? 0
  }

  /**
   * 获取应用设置
   *
   * @returns 应用设置信息
   */
  async getSettings(): Promise<Record<string, unknown>> {
    this.client.logger.log('info', '查询应用设置')

    const resp = await this.client.post<Record<string, unknown>>(
      API_PATHS.GET_SETTINGS,
      {},
    )
    const data = resp.data as Record<string, unknown> | undefined

    this.client.logger.log('info', '应用设置查询成功')
    return data ?? resp as unknown as Record<string, unknown>
  }
}

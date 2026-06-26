/**
 * 账户信息模块
 *
 * 封装 ByteDance 账户信息和积分余额查询，
 * 作为 ByteDanceClient 与 Provider 之间的业务层。
 */

import type { ByteDanceClient } from '../client.js'
import type { AccountInfo, CreditBalance } from '../types.js'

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
}

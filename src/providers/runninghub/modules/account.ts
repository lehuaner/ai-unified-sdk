/** RunningHub 账户管理模块 */

import type { RHClient } from '../client.js'
import type { AccountStatus, ApiKeyInfo, QueueStatus } from '../types.js'
import { API_PATHS } from '../constants.js'

export class RHAccount {
  constructor(private client: RHClient) {}

  /** 获取账户信息 (余额/RH币/任务数) */
  async getInfo(): Promise<AccountStatus> {
    this.client.logger.log('info', 'Fetching account info')
    const data = await this.client.post<{ remainCoins: number; remainMoney: number; currency: string; currentTaskCounts: number; apiType: string }>(
      API_PATHS.accountStatus,
      { apikey: this.client.getApiKey() },
    )
    this.client.logger.log('info', 'Account info fetched', {
      coins: data.remainCoins,
      money: data.remainMoney,
      running: data.currentTaskCounts,
    })
    return data
  }

  /** 查询 API Key 列表 */
  async getApiKeys(): Promise<ApiKeyInfo[]> {
    this.client.logger.log('info', 'Fetching API keys')
    const data = await this.client.get<{ list: ApiKeyInfo[] }>(API_PATHS.apiKeyList)
    this.client.logger.log('info', 'API keys fetched', { count: data.list?.length ?? 0 })
    return data.list ?? []
  }

  /** 查询队列状态 */
  async getQueueStatus(): Promise<QueueStatus> {
    this.client.logger.log('info', 'Fetching queue status')
    const data = await this.client.get<QueueStatus>(API_PATHS.queueStatus)
    this.client.logger.log('info', 'Queue status fetched', {
      running: data.runningCount,
      queued: data.queuedCount,
      limit: data.concurrentLimit,
    })
    return data
  }
}

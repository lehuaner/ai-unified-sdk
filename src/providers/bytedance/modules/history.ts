/**
 * 生成历史模块
 *
 * 封装 ByteDance 生成历史查询、结果轮询和任务队列状态查询，
 * 作为 ByteDanceClient 与 Provider 之间的业务层。
 */

import type { ByteDanceClient } from '../client.js'
import type { HistoryItem, QueueInfo } from '../types.js'
import { AISDKError } from '../../../core/errors.js'

/**
 * 生成历史模块
 *
 * 提供生成历史查询、结果轮询和队列状态查询能力，
 * 通过 ByteDanceClient 执行底层 HTTP 请求。
 */
export class HistoryModule {
  constructor(private client: ByteDanceClient) {}

  /**
   * 单次查询生成历史状态（不包含轮询等待）
   *
   * @param historyId - 生成任务的历史记录 ID
   * @returns 历史记录详情（含状态码与结果列表）
   */
  async getHistoryStatus(historyId: string): Promise<HistoryItem> {
    return this.client.getHistoryStatus(historyId)
  }

  /**
   * 轮询生成结果直到完成或超时
   *
   * 以 3 秒间隔持续查询生成任务状态，直到任务成功完成、失败或超过最大等待时间。
   *
   * @param historyId - 生成任务的历史记录 ID
   * @param maxWaitMs - 最大等待时间（毫秒），默认 300000（5 分钟）
   * @returns 生成完成的历史记录
   */
  async pollGenerationResult(historyId: string, maxWaitMs?: number): Promise<HistoryItem> {
    return this.client.pollGenerationResult(historyId, maxWaitMs)
  }

  /**
   * 查询任务队列状态
   *
   * 通过 `workspace/list` 端点获取当前队列中的任务数量。
   * 注意：Dreamina HK 域不支持该端点，将返回零值。
   *
   * @returns 队列状态（待处理 / 处理中 / 已完成数量）
   */
  async getQueueInfo(): Promise<QueueInfo> {
    try {
      const resp = await this.client.post<Record<string, unknown>>(
        '/mweb/v1/workspace/list',
        {
          cursor: '0',
          count: 10,
          http_common_info: { aid: this.client.getAppId() },
        },
      )

      const data = resp.data as Record<string, unknown> | undefined
      const workspaceList = (data?.workspace_list as Array<Record<string, unknown>>) ?? []

      let pending = 0
      let processing = 0
      let completed = 0

      for (const item of workspaceList) {
        const status = item.status as number | undefined
        if (status === 20) pending++
        else if (status === 30) processing++
        else if (status !== undefined && status >= 50) completed++
      }

      return { pending, processing, completed }
    } catch (error) {
      // Dreamina HK 不支持 workspace/list，返回零值
      if (error instanceof AISDKError) {
        this.client.logger.log('warn', 'workspace/list 不支持，队列状态返回零值')
        return { pending: 0, processing: 0, completed: 0 }
      }
      throw error
    }
  }
}

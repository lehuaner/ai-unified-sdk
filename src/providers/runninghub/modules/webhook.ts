/** RunningHub Webhook 管理模块 */

import type { RHClient } from '../client.js'
import type { WebhookDetail } from '../types.js'
import { API_PATHS } from '../constants.js'

export class RHWebhook {
  constructor(private client: RHClient) {}

  /** 获取 Webhook 事件详情 */
  async getDetail(taskId: string): Promise<WebhookDetail> {
    this.client.logger.log('info', 'Fetching webhook detail', { taskId })

    const data = await this.client.post<WebhookDetail>(
      API_PATHS.webhookDetail,
      { taskId },
    )

    this.client.logger.log('info', 'Webhook detail fetched', {
      taskId,
      status: data.callbackStatus,
      retryCount: data.retryCount,
    })

    return data
  }

  /** 重新发送 Webhook 事件 */
  async retry(webhookId: string, webhookUrl: string): Promise<void> {
    this.client.logger.log('info', 'Retrying webhook', { webhookId, webhookUrl })

    await this.client.post(API_PATHS.webhookRetry, {
      webhookId,
      webhookUrl,
    })

    this.client.logger.log('info', 'Webhook retry initiated', { webhookId })
  }
}

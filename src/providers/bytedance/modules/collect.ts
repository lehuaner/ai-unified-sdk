/**
 * ByteDance 批量收藏模块
 *
 * 封装素材批量收藏能力，使用 safeRequest 包装错误处理。
 */

import type { ByteDanceClient } from '../client.js'
import { API_PATHS } from '../constants.js'
import { AISDKError } from '../../../core/errors.js'

/** 收藏项 */
export interface CollectItem {
  /** 素材 ID */
  id: string
  /** 素材类型 */
  type?: string
}

/**
 * 批量收藏模块
 *
 * 提供批量收藏/取消收藏素材的能力。
 */
export class CollectModule {
  constructor(private client: ByteDanceClient) {}

  /**
   * 批量收藏素材
   *
   * @param items - 要收藏的素材列表
   * @param action - 操作类型：collect（收藏）或 cancel（取消收藏），默认 collect
   * @returns 操作结果
   */
  async batchCollect(items: CollectItem[], action: 'collect' | 'cancel' = 'collect'): Promise<void> {
    this.client.logger.log('info', '批量收藏', { count: items.length, action })

    const resp = await this.client.post<Record<string, unknown>>(
      API_PATHS.BATCH_COLLECT,
      {
        item_list: items.map(item => ({
          id: item.id,
          type: item.type ?? 'material',
        })),
        action_type: action === 'collect' ? 1 : 2,
      },
    )

    if (resp.ret !== '0') {
      throw new AISDKError({
        message: `批量收藏失败: ${resp.errmsg ?? 'unknown'}`,
        code: 'BYTEDANCE_BATCH_COLLECT_ERROR',
        provider: 'bytedance',
      })
    }

    this.client.logger.log('info', '批量收藏成功')
  }
}

/**
 * ByteDance 通知列表模块
 *
 * 封装通知列表查询能力，通过 ByteDanceClient 执行底层 HTTP 请求。
 */

import type { ByteDanceClient } from '../client.js'
import { API_PATHS } from '../constants.js'
import type { NoticeItem } from '../types.js'

/**
 * 通知列表模块
 *
 * 提供通知列表查询能力，通过 ByteDanceClient 执行底层 HTTP 请求。
 */
export class NotificationModule {
  constructor(private client: ByteDanceClient) {}

  /**
   * 获取通知列表
   *
   * @param cursor - 分页游标，默认 "0"
   * @param count - 获取条数，默认 20
   * @returns 通知项数组
   */
  async getNoticeList(cursor: string = '0', count: number = 20): Promise<NoticeItem[]> {
    this.client.logger.log('info', '查询通知列表', { cursor, count })

    const resp = await this.client.post<Record<string, unknown>>(
      API_PATHS.NOTICE_LIST,
      { cursor, count },
    )

    const data = resp.data as Record<string, unknown> | undefined
    const list = (data?.list as NoticeItem[]) ?? []
    this.client.logger.log('info', `通知列表: ${list.length} 条`)
    return list
  }
}

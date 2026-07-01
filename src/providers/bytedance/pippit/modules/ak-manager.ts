/**
 * Pippit AK 管理模块
 *
 * 提供 AK 列表查询和创建能力。
 * 端点常量使用 AGENT_API_PATHS.GENERATE_AK / AGENT_API_PATHS.QUERY_AK。
 */

import type { PippitClient } from '../client.js'
import type { AkInfo, AkCreateResult } from '../types.js'
import { API_PATHS } from '../constants.js'
import { AISDKError } from '../../../../core/errors.js'

export class PippitAkManager {
  constructor(private client: PippitClient) {}

  /**
   * 查询 AK 列表
   *
   * @returns AK 信息数组
   * @throws {AISDKError} API 返回非零 ret 时
   */
  async listAk(): Promise<AkInfo[]> {
    this.client.logger.log('info', '查询 AK 列表')

    const data = await this.client.post<{ ak_list: AkInfo[] }>(API_PATHS.QUERY_AK, {})

    const list = data.ak_list ?? []
    this.client.logger.log('info', `AK 列表: ${list.length} 条`)
    return list
  }

  /**
   * 创建 AK
   *
   * @param tokenName - Token 名称，默认 'apikey'
   * @param expireDays - 过期天数，默认 365
   * @returns 新创建的 AK 信息
   * @throws {AISDKError} API 返回非零 ret 时
   */
  async createAk(tokenName: string = 'apikey', expireDays: number = 365): Promise<AkCreateResult> {
    this.client.logger.log('info', '创建 AK', { tokenName, expireDays })

    const data = await this.client.post<AkCreateResult>(API_PATHS.GENERATE_AK, {
      token_name: tokenName,
      expire_days: expireDays,
    })

    if (!data.akId) {
      throw new AISDKError({
        message: '创建 AK 失败：返回数据缺少 akId',
        code: 'PIPPIT_AK_CREATE_FAILED',
        provider: 'pippit',
      })
    }

    this.client.logger.log('info', `AK 创建成功: ${data.akId}`)
    return data
  }
}

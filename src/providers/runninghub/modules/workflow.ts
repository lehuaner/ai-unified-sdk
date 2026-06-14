/** RunningHub 工作流价格预估模块 */

import type { RHClient } from '../client.js'
import type { ComfyUINodeInfo } from '../types.js'
import { API_PATHS } from '../constants.js'

export class RHWorkflow {
  constructor(private client: RHClient) {}

  /** 查询工作流预估费用 */
  async estimatePrice(
    workflowId: string,
    nodes?: ComfyUINodeInfo[],
  ): Promise<{ priceText: string; nodes?: Array<{ classType: string; detail: string; priceText: string }> }> {
    this.client.logger.log('info', 'Estimating workflow price', {
      workflowId,
      nodeCount: nodes?.length ?? 0,
    })

    const result = await this.client.post<{ priceText: string; nodes?: Array<{ classType: string; detail: string; priceText: string }> }>(
      API_PATHS.webAppPriceEstimate,
      {
        webappId: workflowId,
        inputs: nodes ?? [],
      },
    )

    this.client.logger.log('info', 'Price estimate result', {
      workflowId,
      price: result.priceText,
    })

    return result
  }

  /** 获取工作流详情 (实例类型/平均用时) */
  async getDetail(workflowId: string): Promise<{
    instanceType: string
    avgRunningSeconds: number
    inputs: ComfyUINodeInfo[]
  } | null> {
    this.client.logger.log('debug', 'Fetching workflow detail', { workflowId })

    try {
      const data = await this.client.post<{
        instanceType: string
        avgRunningSeconds: number
        inputNodes: Array<{ nodeId: string; fieldName: string; fieldValue: string }>
      }>(API_PATHS.webAppDetail, { webappId: workflowId })

      const inputs = (data.inputNodes ?? []).map(n => ({
        nodeId: n.nodeId,
        fieldName: n.fieldName,
        fieldValue: n.fieldValue ?? '',
      }))

      this.client.logger.log('debug', 'Workflow detail fetched', {
        workflowId,
        instanceType: data.instanceType,
        avgSeconds: data.avgRunningSeconds,
      })

      return {
        instanceType: data.instanceType,
        avgRunningSeconds: data.avgRunningSeconds,
        inputs,
      }
    } catch {
      this.client.logger.log('warn', 'Failed to fetch workflow detail', { workflowId })
      return null
    }
  }
}

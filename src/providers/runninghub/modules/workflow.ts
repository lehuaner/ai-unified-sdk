/** RunningHub 工作流模块 */

import type { RHClient } from '../client.js'
import type { ComfyUINodeInfo, TaskCreateResult } from '../types.js'
import { API_PATHS } from '../constants.js'

export interface WorkflowRunOptions {
  /** 工作流 ID */
  workflowId: string
  /** 节点信息列表 */
  nodeInfoList?: ComfyUINodeInfo[]
  /** 实例类型 */
  instanceType?: string
  /** 是否添加元数据 */
  addMetadata?: boolean
  /** 是否使用个人队列 */
  usePersonalQueue?: boolean
}

export class RHWorkflow {
  constructor(private client: RHClient) {}

  /** 运行工作流 */
  async run(options: WorkflowRunOptions): Promise<TaskCreateResult> {
    const payload: Record<string, unknown> = {
      nodeInfoList: options.nodeInfoList ?? [],
      instanceType: options.instanceType ?? 'default',
      addMetadata: options.addMetadata ?? true,
      usePersonalQueue: (options.usePersonalQueue ?? false) ? 'true' : 'false',
    }

    this.client.logger.log('info', 'Running workflow', {
      workflowId: options.workflowId,
      nodeCount: options.nodeInfoList?.length ?? 0,
      instanceType: options.instanceType ?? 'default',
    })

    // Workflow API 返回格式不同于标准 RHResponse（返回 { taskId, errorCode, ... }），使用 postJson
    const data = await this.client.postJson<{
      taskId: string
      status?: string
      errorCode?: string
      errorMessage?: string
    }>(`${API_PATHS.workflowRun}/${options.workflowId}`, payload)

    if (data.errorCode) {
      throw new Error(`工作流运行失败: ${data.errorMessage || data.errorCode}`)
    }

    this.client.logger.log('info', 'Workflow task created', {
      workflowId: options.workflowId,
      taskId: data.taskId,
    })

    return { taskId: data.taskId, status: data.status }
  }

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

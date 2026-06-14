/** RunningHub ComfyUI 工作流模块 */

import type { RHClient } from '../client.js'
import type { ComfyUITaskOptions, ComfyUIWorkflow, TaskQueryResult } from '../types.js'
import { API_PATHS } from '../constants.js'

export class RHComfyUI {
  constructor(private client: RHClient) {}

  /** 发起 ComfyUI 任务 */
  async run(options: ComfyUITaskOptions): Promise<TaskQueryResult> {
    const payload: Record<string, unknown> = {
      workflowId: options.workflowId,
      instanceType: options.instanceType ?? 'default',
      usePersonalQueue: options.usePersonalQueue ?? false,
      nodeInfoList: options.nodeInfoList ?? [],
    }
    if (options.addMetadata === false) payload.addMetadata = false
    if (options.nodeInfoList?.length) payload.nodeInfoList = options.nodeInfoList
    if (options.webhookUrl) payload.webhookUrl = options.webhookUrl
    if (options.workflow) payload.workflow = options.workflow
    if (options.retainSeconds !== undefined) payload.retainSeconds = options.retainSeconds

    this.client.logger.log('info', 'Running ComfyUI task', {
      workflowId: options.workflowId,
      instanceType: options.instanceType ?? 'default',
      nodeCount: options.nodeInfoList?.length ?? 0,
    })

    const result = await this.client.post<{ taskId: string }>(API_PATHS.comfyuiCreate, payload)

    this.client.logger.log('info', 'ComfyUI task created', {
      taskId: result.taskId,
      workflowId: options.workflowId,
    })

    // 返回一个包含 taskId 的 TaskQueryResult
    return {
      taskId: result.taskId,
      status: 'RUNNING',
    }
  }

  /** 获取工作流 JSON */
  async getWorkflowJson(workflowId: string): Promise<ComfyUIWorkflow> {
    this.client.logger.log('debug', 'Fetching workflow JSON', { workflowId })

    const data = await this.client.post<{ workflowId: string; prompt: string }>(
      API_PATHS.comfyuiJson,
      { workflowId },
    )

    let prompt = ''
    try {
      const parsed = JSON.parse(data.prompt)
      prompt = JSON.stringify(parsed, null, 2)
    } catch {
      prompt = data.prompt
    }

    this.client.logger.log('debug', 'Workflow JSON fetched', {
      workflowId,
      promptLength: prompt.length,
    })

    return { workflowId: data.workflowId, prompt }
  }

  /** 取消 ComfyUI 任务 */
  async cancel(taskId: string): Promise<void> {
    this.client.logger.log('info', 'Cancelling ComfyUI task', { taskId })

    await this.client.post(API_PATHS.comfyuiCancel, { taskId })

    this.client.logger.log('info', 'ComfyUI task cancelled', { taskId })
  }
}

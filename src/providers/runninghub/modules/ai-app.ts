/** RunningHub AI 应用模块 */

import type { RHClient } from '../client.js'
import type { AIAppRunOptions, AIAppDemo, TaskCreateResult } from '../types.js'
import { API_PATHS } from '../constants.js'

export class RHAIApp {
  constructor(private client: RHClient) {}

  /** 发起 AI 应用任务 */
  async run(options: AIAppRunOptions): Promise<TaskCreateResult> {
    const payload: Record<string, unknown> = {
      nodeInfoList: options.nodeInfoList,
      instanceType: options.instanceType ?? 'default',
      usePersonalQueue: options.usePersonalQueue ? 'true' : 'false',
    }
    if (options.webhookUrl) payload.webhookUrl = options.webhookUrl
    if (options.retainSeconds !== undefined) payload.retainSeconds = options.retainSeconds

    this.client.logger.log('info', 'Running AI app', {
      appId: options.appId,
      nodeCount: options.nodeInfoList.length,
      instanceType: options.instanceType ?? 'default',
    })

    // AI App API 返回格式不同于标准格式，直接 fetch 处理
    const resp = await fetch(`${this.client.baseUrl}${API_PATHS.aiAppRun}/${options.appId}`, {
      method: 'POST',
      headers: this.client.authHeaders(),
      body: JSON.stringify(payload),
    })

    const data = await resp.json() as { taskId: string; status?: string; errorCode?: string; errorMessage?: string }

    if (data.errorCode) {
      throw new Error(`AI App 运行失败: ${data.errorMessage || data.errorCode}`)
    }

    this.client.logger.log('info', 'AI app task created', {
      appId: options.appId,
      taskId: data.taskId,
    })

    return { taskId: data.taskId, status: data.status }
  }

  /** 获取 AI 应用 API 调用示例 */
  async demo(appId: string): Promise<AIAppDemo> {
    this.client.logger.log('debug', 'Fetching AI app demo', { appId })

    const params = new URLSearchParams({ webappId: appId })
    const data = await this.client.get<AIAppDemo>(
      `${API_PATHS.aiAppDemo}?${params.toString()}`,
    )

    this.client.logger.log('debug', 'AI app demo fetched', {
      appId,
      nodeCount: data.nodeInfoList?.length ?? 0,
    })

    return data
  }

  /** 获取公共模型列表 */
  async listModels(options: {
    resourceType?: string
    resourceName?: string
    current?: number
    size?: number
  } = {}): Promise<Record<string, unknown>> {
    this.client.logger.log('debug', 'Fetching AI app models', {
      resourceType: options.resourceType,
      page: options.current ?? 1,
    })

    const payload: Record<string, unknown> = {}
    if (options.resourceType) payload.resourceType = options.resourceType
    if (options.resourceName) payload.resourceName = options.resourceName
    if (options.current) payload.current = options.current
    if (options.size) payload.size = options.size

    const data = await this.client.post<Record<string, unknown>>(
      API_PATHS.resourceList,
      payload,
    )

    this.client.logger.log('info', 'AI app models fetched', {
      count: (data as Record<string, unknown>).total ?? 0,
    })

    return data
  }
}

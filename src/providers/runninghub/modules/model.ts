/** RunningHub 标准模型 API 模块 */

import type { RHClient } from '../client.js'
import type { TaskCreateResult, TaskQueryResult, TaskStatus, ModelInfo } from '../types.js'
import { API_PATHS } from '../constants.js'
import { ModelDiscovery } from './model-discovery.js'
import { pollUntil } from '../../../utils/poll.js'
import { AISDKError } from '../../../core/errors.js'

export class RHModel {
  readonly discovery: ModelDiscovery

  constructor(private client: RHClient) {
    this.discovery = new ModelDiscovery(client)
  }

  /** 列出所有可用模型（带缓存） */
  async list(): Promise<Record<string, ModelInfo>> {
    const models = await this.discovery.getModels()
    const result: Record<string, ModelInfo> = {}
    for (const [name, info] of models) {
      result[name] = info
    }
    this.client.logger.log('debug', 'Listing models', { count: Object.keys(result).length })
    return result
  }

  /** 按类别列出模型 */
  async listByCategory(): Promise<Record<string, ModelInfo[]>> {
    const byCategory = await this.discovery.getModelsByCategory()
    const result: Record<string, ModelInfo[]> = {}
    for (const [cat, models] of byCategory) {
      result[cat] = models
    }
    this.client.logger.log('debug', 'Models by category', { categories: Object.keys(result) })
    return result
  }

  /** 获取模型信息 */
  async getModel(modelName: string): Promise<ModelInfo | undefined> {
    const model = await this.discovery.getModel(modelName)
    if (!model) {
      this.client.logger.log('warn', `Model not found: ${modelName}`)
    }
    return model
  }

  /** 强制刷新模型缓存 */
  async refreshModels(): Promise<void> {
    await this.discovery.refresh()
  }

  /** 调用标准模型 API */
  async run(modelName: string, params: Record<string, unknown>): Promise<TaskCreateResult> {
    const model = await this.discovery.getModel(modelName)
    if (!model) {
      throw new Error(`未知模型 '${modelName}'。使用 model.list() 查看可用模型。`)
    }

    this.client.logger.log('info', `Running model: ${model.description}`, {
      model: modelName,
      endpoint: model.endpoint,
      params: Object.keys(params),
    })

    const data = await this.client.postJson<{
      taskId: string
      status?: string
      errorCode?: string
      errorMessage?: string
    }>(model.endpoint, params)

    if (data.errorCode) {
      throw new Error(`模型调用失败: ${data.errorMessage || data.errorCode}`)
    }

    this.client.logger.log('info', `Model task created`, {
      model: modelName,
      taskId: data.taskId,
    })

    return { taskId: data.taskId, status: data.status }
  }

  /** 查询任务状态 */
  async queryTask(taskId: string): Promise<TaskQueryResult> {
    this.client.logger.log('debug', 'Querying task', { taskId })

    const result = await this.client.postJson<TaskQueryResult>(API_PATHS.query, { taskId })

    this.client.logger.log('debug', 'Task status', {
      taskId,
      status: result.status,
      hasResults: !!result.results?.length,
    })

    return result
  }

  /** 轮询任务直到完成 */
  async waitForTask(
    taskId: string,
    options: {
      pollInterval?: number
      timeout?: number
      onProgress?: (status: TaskStatus, elapsed: number) => void
    } = {},
  ): Promise<TaskQueryResult> {
    const pollInterval = (options.pollInterval ?? 3) * 1000
    const timeout = (options.timeout ?? 600) * 1000

    this.client.logger.log('info', 'Waiting for task', {
      taskId,
      pollInterval: pollInterval / 1000,
      timeout: timeout / 1000,
    })

    try {
      const { result, waitedSecs } = await pollUntil(
        () => this.queryTask(taskId),
        {
          interval: pollInterval,
          timeout,
          isSuccess: (r) => r.status === 'SUCCESS',
          isFailed: (r) => {
            if (r.status === 'FAILED') {
              return new AISDKError({
                message: `任务失败: ${r.errorMessage ?? '未知错误'}`,
                code: 'RUNNINGHUB_TASK_FAILED',
                provider: 'runninghub',
              })
            }
            return false
          },
          onPoll: (r, elapsed) => {
            options.onProgress?.(r.status, elapsed / 1000)
            this.client.logger.log('debug', 'Task polling', {
              taskId,
              status: r.status,
              elapsed: (elapsed / 1000).toFixed(1),
            })
          },
        },
      )

      this.client.logger.log('info', 'Task completed', {
        taskId,
        elapsed: waitedSecs,
        resultCount: result.results?.length ?? 0,
        usage: result.usage,
      })

      return result
    } catch (error) {
      if (error instanceof AISDKError) throw error
      this.client.logger.log('error', 'Task timeout', { taskId })
      throw new AISDKError({
        message: `任务超时 (>${Math.round(timeout / 1000)}s)`,
        code: 'RUNNINGHUB_TASK_TIMEOUT',
        provider: 'runninghub',
      })
    }
  }

  /** 查询模型价格预估 */
  async price(modelPath: string, params: Record<string, string>): Promise<Record<string, unknown>> {
    this.client.logger.log('info', 'Querying model price', {
      modelPath,
      params: Object.keys(params),
    })

    const result = await this.client.post<Record<string, unknown>>(
      `${API_PATHS.pricePreview}/${modelPath}`,
      params,
    )

    this.client.logger.log('info', 'Price result', {
      estimatedPrice: (result as Record<string, unknown>).estimatedPrice,
    })

    return result
  }
}

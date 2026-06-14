/** RunningHub 标准模型 API 模块 */

import type { RHClient } from '../client.js'
import type { TaskCreateResult, TaskQueryResult, TaskStatus, ModelInfo } from '../types.js'
import { API_PATHS, MODEL_REGISTRY } from '../constants.js'

export class RHModel {
  constructor(private client: RHClient) {}

  /** 列出所有可用模型 */
  list(): Record<string, ModelInfo> {
    this.client.logger.log('debug', 'Listing models', { count: Object.keys(MODEL_REGISTRY).length })
    return { ...MODEL_REGISTRY }
  }

  /** 按类别列出模型 */
  listByCategory(): Record<string, Array<ModelInfo & { name: string }>> {
    const categories: Record<string, Array<ModelInfo & { name: string }>> = {}
    for (const [name, info] of Object.entries(MODEL_REGISTRY)) {
      const category = name.split('-')[0]
      if (!categories[category]) categories[category] = []
      categories[category].push({ ...info, name })
    }
    this.client.logger.log('debug', 'Models by category', {
      categories: Object.keys(categories),
    })
    return categories
  }

  /** 获取模型信息 */
  getModel(modelName: string): ModelInfo | undefined {
    const model = MODEL_REGISTRY[modelName]
    if (!model) {
      this.client.logger.log('warn', `Model not found: ${modelName}`)
    }
    return model
  }

  /** 调用标准模型 API */
  async run(modelName: string, params: Record<string, unknown>): Promise<TaskCreateResult> {
    const model = MODEL_REGISTRY[modelName]
    if (!model) {
      throw new Error(`未知模型 '${modelName}'。使用 model.list() 查看可用模型。`)
    }

    this.client.logger.log('info', `Running model: ${model.description}`, {
      model: modelName,
      endpoint: model.endpoint,
      params: Object.keys(params),
    })

    // 模型 API 返回格式不同于标准格式，直接 fetch 处理
    const resp = await fetch(`${this.client.baseUrl}${model.endpoint}`, {
      method: 'POST',
      headers: this.client.authHeaders(),
      body: JSON.stringify(params),
    })

    const data = await resp.json() as {
      taskId: string
      status?: string
      errorCode?: string
      errorMessage?: string
    }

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

    // 查询 API 返回格式不同于标准格式，直接 fetch 处理
    const resp = await fetch(`${this.client.baseUrl}${API_PATHS.query}`, {
      method: 'POST',
      headers: this.client.authHeaders(),
      body: JSON.stringify({ taskId }),
    })

    const result = await resp.json() as TaskQueryResult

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
    const pollInterval = options.pollInterval ?? 3
    const timeout = options.timeout ?? 600
    const startTime = Date.now()

    this.client.logger.log('info', 'Waiting for task', {
      taskId,
      pollInterval,
      timeout,
    })

    while (true) {
      const elapsed = (Date.now() - startTime) / 1000
      if (elapsed > timeout) {
        this.client.logger.log('error', 'Task timeout', { taskId, elapsed })
        throw new Error(`任务超时 (>${timeout}s)`)
      }

      const result = await this.queryTask(taskId)

      options.onProgress?.(result.status, elapsed)

      if (result.status === 'SUCCESS') {
        this.client.logger.log('info', 'Task completed', {
          taskId,
          elapsed: elapsed.toFixed(1),
          resultCount: result.results?.length ?? 0,
          usage: result.usage,
        })
        return result
      }

      if (result.status === 'FAILED') {
        this.client.logger.log('error', 'Task failed', {
          taskId,
          error: result.errorMessage,
          elapsed: elapsed.toFixed(1),
        })
        throw new Error(`任务失败: ${result.errorMessage ?? '未知错误'}`)
      }

      this.client.logger.log('debug', 'Task polling', {
        taskId,
        status: result.status,
        elapsed: elapsed.toFixed(1),
      })

      await new Promise(r => setTimeout(r, pollInterval * 1000))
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

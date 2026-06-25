/**
 * RunningHub 能力基类
 *
 * 收敛 19 个能力文件中重复的骨架逻辑:
 * - resolveModel(按 category 查找模型)
 * - generate / generateStream / submit(统一任务提交与轮询流程)
 * - TaskHandle 构造(复用 core/task.ts 的 createTaskHandle 工厂)
 *
 * 子类只需提供 RHCapabilitySpec(category + buildParams + mapResult),
 * 不再需要复制粘贴 resolveModel / getStatus / wait / retry 等模板代码。
 */

import type { RHClient } from './client.js'
import type { RHModel } from './modules/model.js'
import type { TaskResult } from './types.js'
import type { TaskHandle } from '../../core/task.js'
import type { CapabilityType } from '../../core/base-provider.js'
import { createTaskHandle } from '../../core/task.js'

/** 任务结果项(RH 原始) */
type RHResult = TaskResult

/**
 * 能力差异规格 — 子类通过此对象描述与基类的三点差异。
 */
export interface RHCapabilitySpec<TReq, TResp> {
  /** 能力类型(用于 TaskMeta.type) */
  type: CapabilityType
  /** 模型 category 关键词,用于 resolveModel 查找 */
  category: string
  /** 日志标签,如 'Text-to-image' */
  label: string
  /** 从请求构造 RH 模型参数 */
  buildParams: (req: TReq) => Record<string, unknown>
  /** 从任务结果映射为能力响应 */
  mapResult: (taskId: string, results: RHResult[] | undefined, modelName: string) => TResp
}

/**
 * RunningHub 能力基类。
 *
 * 泛型参数:
 * - TReq: 能力请求类型
 * - TResp: 能力响应类型
 * - TEvent: 流式事件类型(需为 { type: 'progress' | 'result'; ... })
 */
export abstract class RHBaseCapability<TReq, TResp, TEvent> {
  constructor(
    protected client: RHClient,
    protected model: RHModel,
    protected spec: RHCapabilitySpec<TReq, TResp>,
  ) {}

  /** 同步生成:提交任务并等待完成 */
  async generate(req: TReq): Promise<TResp> {
    const { modelName, params } = await this.prepare(req)
    this.client.logger.log('info', `${this.spec.label} sync`, { model: modelName })

    const task = await this.model.run(modelName, params)
    const result = await this.model.waitForTask(task.taskId)

    return this.spec.mapResult(task.taskId, result.results, modelName)
  }

  /** 流式生成:yield progress 事件,最终 yield result */
  async *generateStream(req: TReq): AsyncIterable<TEvent> {
    const { modelName, params } = await this.prepare(req)
    this.client.logger.log('info', `${this.spec.label} stream`, { model: modelName })

    yield { type: 'progress', stage: 'submitting', progress: 0 } as TEvent

    const task = await this.model.run(modelName, params)
    yield { type: 'progress', stage: 'submitted', progress: 10, conversationId: task.taskId } as TEvent

    const result = await this.model.waitForTask(task.taskId)

    yield { type: 'result', data: this.spec.mapResult(task.taskId, result.results, modelName) } as TEvent
  }

  /** 异步提交:返回 TaskHandle,调用方自行 wait/getStatus */
  async submit(req: TReq): Promise<TaskHandle<TResp>> {
    const { modelName, params } = await this.prepare(req)
    this.client.logger.log('info', `${this.spec.label} submit`, { model: modelName })

    const task = await this.model.run(modelName, params)
    const { taskId } = task
    const { mapResult, type } = this.spec

    return createTaskHandle<TResp>({
      taskId,
      type,
      provider: 'runninghub',
      run: async () => {
        const result = await this.model.waitForTask(taskId)
        return mapResult(taskId, result.results, modelName)
      },
      queryStatus: async () => {
        const result = await this.model.queryTask(taskId)
        return {
          taskId,
          type,
          status: this.normalizeStatus(result.status),
          provider: 'runninghub',
          createdAt: Date.now(),
          updatedAt: Date.now(),
          error: result.errorMessage,
        }
      },
      retryFn: async () => this.submit(req),
    })
  }

  // ── 内部工具 ──

  /** 解析模型 + 构造参数(子类可覆盖以添加额外逻辑) */
  protected async prepare(req: TReq): Promise<{ modelName: string; params: Record<string, unknown> }> {
    const modelName = await this.resolveModel(req)
    const params = this.spec.buildParams(req)
    return { modelName, params }
  }

  /** 按 category 查找模型;若请求指定了 model 且有效则直接使用 */
  protected async resolveModel(req: TReq): Promise<string> {
    const reqWithModel = req as { model?: string }
    if (reqWithModel.model) {
      const info = await this.model.getModel(reqWithModel.model)
      if (info) return reqWithModel.model
    }

    const models = await this.model.list()
    for (const [name, info] of Object.entries(models)) {
      if (info.category.includes(this.spec.category)) return name
    }

    throw new Error(`未找到 ${this.spec.category} 类型的可用模型`)
  }

  /** RH TaskStatus → SDK TaskStatus */
  protected normalizeStatus(rhStatus: string): 'processing' | 'success' | 'failed' {
    if (rhStatus === 'SUCCESS') return 'success'
    if (rhStatus === 'FAILED') return 'failed'
    return 'processing'
  }
}

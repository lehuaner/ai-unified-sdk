/**
 * ByteDance 能力基类
 *
 * 收敛 image/video/audio 三个能力中重复的骨架逻辑:
 * - generate: 提交任务 → 轮询 → 映射结果
 * - generateStream: yield progress → 提交 → 轮询 → yield result
 * - submit: 构造 TaskHandle
 *
 * 子类只需提供 ByteDanceCapabilitySpec，不再复制粘贴轮询循环。
 * 效仿 RunningHub 的 RHBaseCapability 模式。
 */

import type { ByteDanceClient } from '../client.js'
import type { HistoryItem } from '../types.js'
import type { TaskHandle } from '../../../core/task.js'
import type { CapabilityType } from '../../../core/base-provider.js'
import type { MediaItem } from '../../../capabilities/shared.js'
import { createTaskHandle } from '../../../core/task.js'
import { AISDKError, PollTimeoutError } from '../../../core/errors.js'
import { newUuid } from '../../../utils/uuid.js'
import { pollUntil, pollUntilStream } from '../../../utils/poll.js'

/** 生成完成状态码 */
const STATUS_DONE = 50
/** 生成失败状态码 */
const STATUS_FAILED = 40

/**
 * 能力差异规格 — 子类通过此对象描述与基类的差异点。
 */
export interface ByteDanceCapabilitySpec<TReq, TResp, TEvent> {
  /** 能力类型（用于 TaskMeta.type） */
  type: CapabilityType
  /** 组件类型（'image_base_component' 或 'video_base_component'） */
  componentType: string
  /** 轮询超时（毫秒），默认 300000 */
  pollTimeout?: number
  /** 从请求构造 core_param 参数 */
  buildCoreParam: (req: TReq) => Record<string, unknown>
  /** 从请求解析模型名称 */
  resolveModel: (req: TReq) => string
  /** 从历史结果映射为 MediaItem[] */
  mapItems: (itemList: HistoryItem['itemList']) => MediaItem[]
  /** 构建流式进度事件 */
  buildProgressEvent: (stage: string, progress: number) => TEvent
  /** 构建流式结果事件 */
  buildResultEvent: (data: TResp) => TEvent
}

/**
 * ByteDance 能力基类。
 *
 * 泛型参数:
 * - TReq: 能力请求类型
 * - TResp: 能力响应类型
 * - TEvent: 流式事件类型
 */
export abstract class ByteDanceBaseCapability<TReq, TResp, TEvent> {
  constructor(
    protected client: ByteDanceClient,
    protected spec: ByteDanceCapabilitySpec<TReq, TResp, TEvent>,
  ) {}

  /** 同步生成: 提交任务并轮询等待完成 */
  async generate(req: TReq): Promise<TResp> {
    const { historyId, model } = await this.submitTask(req)
    const result = await this.waitForResult(historyId, model)
    return result
  }

  /** 流式生成: yield progress 事件，最终 yield result */
  async *generateStream(req: TReq): AsyncIterable<TEvent> {
    yield this.spec.buildProgressEvent('submitting', 0)

    const { historyId, model } = await this.submitTask(req)
    yield this.spec.buildProgressEvent('processing', 10)

    const timeout = this.spec.pollTimeout ?? 300000

    for await (const { data, progress, isFinal } of pollUntilStream(
      () => this.client.getHistoryStatus(historyId),
      {
        interval: 3000,
        timeout,
        isSuccess: (s) => s.status === STATUS_DONE || (s.itemList?.length > 0),
        isFailed: (s) => {
          if (s.status >= STATUS_FAILED) {
            return new AISDKError({
              message: `生成失败: ${s.failCode ?? '未知原因'}`,
              code: 'GENERATION_FAILED',
              provider: 'bytedance',
            })
          }
          return false
        },
      },
    )) {
      if (isFinal) {
        if (data.status >= STATUS_FAILED && data.itemList?.length === 0) {
          throw new AISDKError({
            message: `生成失败: ${data.failCode ?? '未知原因'}`,
            code: 'GENERATION_FAILED',
            provider: 'bytedance',
          })
        }
        yield this.spec.buildProgressEvent('completed', 100)
        yield this.spec.buildResultEvent(this.buildResponse(historyId, model, data))
        return
      }
      yield this.spec.buildProgressEvent('generating', progress)
    }

    // 超时
    throw new PollTimeoutError({
      message: '流式生成超时',
      conversationId: historyId,
      waitedSecs: Math.round(timeout / 1000),
      provider: 'bytedance',
    })
  }

  /** 异步提交: 返回 TaskHandle */
  async submit(req: TReq): Promise<TaskHandle<TResp>> {
    return createTaskHandle({
      taskId: newUuid(),
      type: this.spec.type,
      provider: 'bytedance',
      run: () => this.generate(req),
    })
  }

  // ── 内部方法 ──

  /** 提交生成任务，返回 historyId 和 model */
  protected async submitTask(req: TReq): Promise<{ historyId: string; model: string }> {
    const model = this.spec.resolveModel(req)
    const coreParam = this.spec.buildCoreParam(req)
    const { buildGenerateBody } = await import('../utils/draft-builder.js')
    const body = buildGenerateBody(model, coreParam, this.spec.componentType, this.client.getAppId())
    const genResult = await this.client.post<{ aigc_data?: { history_record_id?: string } }>(
      '/mweb/v1/aigc_draft/generate',
      body,
    )
    const historyId = genResult.data?.aigc_data?.history_record_id
    if (!historyId) {
      throw new AISDKError({
        message: '未获取到 history_record_id',
        code: 'BYTEDANCE_NO_HISTORY_ID',
        provider: 'bytedance',
        capability: this.spec.type,
      })
    }
    return { historyId, model }
  }

  /** 轮询等待结果完成 */
  protected async waitForResult(historyId: string, model: string): Promise<TResp> {
    const timeout = this.spec.pollTimeout ?? 300000
    const { result } = await pollUntil(
      () => this.client.getHistoryStatus(historyId),
      {
        interval: 3000,
        timeout,
        isSuccess: (s) => s.status === STATUS_DONE,
        isFailed: (s) => {
          if (s.status === STATUS_FAILED) {
            return new AISDKError({
              message: `生成失败: ${s.failCode ?? '未知原因'}`,
              code: 'GENERATION_FAILED',
              provider: 'bytedance',
            })
          }
          return false
        },
      },
    )
    return this.buildResponse(historyId, model, result)
  }

  /** 构建响应对象 */
  protected buildResponse(historyId: string, model: string, result: HistoryItem): TResp {
    return {
      id: historyId,
      created: Date.now(),
      model,
      items: this.spec.mapItems(result.itemList),
    } as TResp
  }
}

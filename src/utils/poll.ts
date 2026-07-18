/**
 * 通用轮询工具
 *
 * 统一各 Provider 中重复的 "while + 超时 + sleep + 状态判断" 轮询模式。
 * 使用方式见 new-provider-guide.md。
 */

import { sleep } from './retry.js'
import { AISDKError } from '../core/errors.js'

/** 轮询结果 */
export interface PollResult<T> {
  /** 最终结果 */
  result: T
  /** 总等待秒数 */
  waitedSecs: number
}

/** 轮询配置 */
export interface PollUntilOptions<T> {
  /** 轮询间隔（毫秒），默认 3000 */
  interval?: number
  /** 最大等待时间（毫秒），默认 300000 */
  timeout?: number
  /** 判断是否成功完成 */
  isSuccess: (data: T) => boolean
  /** 判断是否失败（返回错误对象或 true） */
  isFailed?: (data: T) => boolean | Error
  /** 每次轮询后的进度回调 */
  onPoll?: (data: T, elapsed: number) => void
}

/**
 * 轮询直到成功、失败或超时。
 *
 * @param queryFn 查询函数，返回当前状态数据
 * @param options 轮询配置
 * @returns 轮询结果（含最终数据和等待时间）
 * @throws {Error} 当 isFailed 返回 true 时抛出
 * @throws {Error} 当超过 timeout 时抛出超时错误
 */
export async function pollUntil<T>(
  queryFn: () => Promise<T>,
  options: PollUntilOptions<T>,
): Promise<PollResult<T>> {
  const { interval = 3000, timeout = 300000, isSuccess, isFailed, onPoll } = options
  const startTime = Date.now()

  while (Date.now() - startTime < timeout) {
    const data = await queryFn()
    const elapsed = Date.now() - startTime

    onPoll?.(data, elapsed)

    if (isSuccess(data)) {
      return { result: data, waitedSecs: Math.round(elapsed / 1000) }
    }

    if (isFailed) {
      const failResult = isFailed(data)
      if (failResult === true) {
        throw new AISDKError({
          message: `轮询任务失败 (已等待 ${Math.round(elapsed / 1000)} 秒)`,
          code: 'POLL_FAILED',
        })
      }
      if (failResult instanceof Error) {
        throw failResult
      }
    }

    await sleep(interval)
  }

  throw new AISDKError({
    message: `轮询超时: 已等待 ${Math.round((Date.now() - startTime) / 1000)} 秒`,
    code: 'POLL_TIMEOUT',
  })
}

/**
 * 流式轮询 — 每次 yield 一个 progress 事件。
 *
 * 适用于 generateStream 场景，自动计算进度并 yield。
 *
 * @param queryFn 查询函数
 * @param options 轮询配置（额外支持 yieldProgress 回调）
 * @yields 每次轮询的进度数据
 */
export async function* pollUntilStream<T>(
  queryFn: () => Promise<T>,
  options: PollUntilOptions<T>,
): AsyncGenerator<{ data: T; progress: number; isFinal: boolean }> {
  const { interval = 3000, timeout = 300000, isSuccess, isFailed, onPoll } = options
  const startTime = Date.now()

  while (Date.now() - startTime < timeout) {
    const data = await queryFn()
    const elapsed = Date.now() - startTime
    const progress = Math.min(90, Math.floor((elapsed / timeout) * 90))

    onPoll?.(data, elapsed)

    if (isSuccess(data)) {
      yield { data, progress: 100, isFinal: true }
      return
    }

    if (isFailed) {
      const failResult = isFailed(data)
      if (failResult === true || failResult instanceof Error) {
        yield { data, progress, isFinal: true }
        return
      }
    }

    yield { data, progress, isFinal: false }
    await sleep(interval)
  }
}

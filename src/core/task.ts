import { AISDKError } from './errors.js'

/** 异步任务状态 */
export type TaskStatus =
  | 'pending'
  | 'processing'
  | 'success'
  | 'failed'
  | 'cancelled'

/**
 * 异步任务类型 — 与 CapabilityType 保持一致的字符串字面量联合。
 * 独立定义以避免对 base-provider.ts 的循环依赖。
 */
export type TaskType =
  | 'chat'
  | 'image-generation'
  | 'file-generation'
  | 'video-generation'
  | 'audio-generation'
  | 'model-3d-generation'
  | 'lyrics-generation'
  | 'register'
  | 'oauth-login'
  | 'token-refresh'

/** 任务元数据 */
export interface TaskMeta {
  taskId: string
  type: TaskType
  status: TaskStatus
  provider: string
  createdAt: number
  updatedAt: number
  error?: string
  progress?: number
  stage?: string
}

/** 异步任务句柄 */
export interface TaskHandle<T = unknown> {
  readonly meta: TaskMeta
  getStatus(): Promise<TaskMeta>
  cancel(): Promise<void>
  wait(timeoutMs?: number): Promise<T>
  retry(): Promise<TaskHandle<T>>
}

/** 任务结果（同步/异步） */
export type TaskResult<T> =
  | { mode: 'sync'; data: T }
  | { mode: 'async'; handle: TaskHandle<T> }

/** 任务事件类型 */
export type TaskEventType =
  | 'task:created'
  | 'task:progress'
  | 'task:success'
  | 'task:failed'
  | 'task:cancelled'
  | 'task:timeout'

/** 任务事件 */
export interface TaskEvent {
  type: TaskEventType
  taskId: string
  provider: string
  taskType: TaskType
  meta: TaskMeta
  timestamp: number
}

/** createTaskHandle 工厂函数选项 */
export interface CreateTaskHandleOptions<T> {
  taskId: string
  type: TaskType
  provider: string
  /** 执行任务并返回结果(用于 wait) */
  run: () => Promise<T>
  /** 查询任务状态(可选,用于 getStatus);不提供则基于本地 meta 返回 */
  queryStatus?: () => Promise<TaskMeta>
  /** 取消任务(可选);不提供则标记为 cancelled */
  cancelFn?: () => Promise<void>
  /** 重试(可选);不提供则抛 AISDKError '不支持重试' */
  retryFn?: () => Promise<TaskHandle<T>>
}

/**
 * 统一构造 TaskHandle 的工厂函数。
 *
 * 各 provider 不再需要手写 meta + getStatus/cancel/wait/retry,
 * 只需提供 run(必需)与可选的 queryStatus/cancelFn/retryFn 即可。
 */
export function createTaskHandle<T>(opts: CreateTaskHandleOptions<T>): TaskHandle<T> {
  const { taskId, type, provider, run, queryStatus, cancelFn, retryFn } = opts

  const meta: TaskMeta = {
    taskId,
    type,
    status: 'pending',
    provider,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }

  return {
    meta,
    async getStatus(): Promise<TaskMeta> {
      if (queryStatus) {
        const queried = await queryStatus()
        // 同步更新本地 meta(仅动态字段,taskId/type/provider 保持稳定)
        meta.status = queried.status
        if (queried.error !== undefined) meta.error = queried.error
        if (queried.progress !== undefined) meta.progress = queried.progress
        if (queried.stage !== undefined) meta.stage = queried.stage
        meta.updatedAt = Date.now()
        return meta
      }
      return meta
    },

    async cancel(): Promise<void> {
      if (cancelFn) {
        await cancelFn()
      }
      meta.status = 'cancelled'
      meta.updatedAt = Date.now()
    },

    async wait(timeoutMs?: number): Promise<T> {
      if (meta.status === 'cancelled') {
        throw new AISDKError({
          message: '任务已取消',
          code: 'TASK_CANCELLED',
          provider: meta.provider,
        })
      }

      meta.status = 'processing'
      meta.updatedAt = Date.now()

      try {
        const result = timeoutMs
          ? await Promise.race([
              run(),
              new Promise<never>((_, reject) =>
                setTimeout(
                  () =>
                    reject(
                      new AISDKError({
                        message: `任务超时 (${timeoutMs}ms)`,
                        code: 'TASK_TIMEOUT',
                        provider: meta.provider,
                      }),
                    ),
                  timeoutMs,
                ),
              ),
            ])
          : await run()

        meta.status = 'success'
        meta.updatedAt = Date.now()
        return result
      } catch (err) {
        // 超时或 run 抛错时标记为 failed(已取消则保持 cancelled)。
        // 注意:cancel() 可能被并发调用而将 status 改为 'cancelled',
        // 因此这里用类型断言绕过 TS 控制流 narrowing(它认为 status 不可能是 'cancelled')。
        if ((meta.status as TaskStatus) !== 'cancelled') {
          meta.status = 'failed'
          meta.updatedAt = Date.now()
          if (err instanceof Error) meta.error = err.message
        }
        throw err
      }
    },

    async retry(): Promise<TaskHandle<T>> {
      if (retryFn) {
        return retryFn()
      }
      throw new AISDKError({
        message: '不支持重试',
        code: 'TASK_RETRY_NOT_SUPPORTED',
        provider: meta.provider,
      })
    },
  }
}

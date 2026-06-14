/** 异步任务状态 */
export type TaskStatus =
  | 'pending'
  | 'processing'
  | 'success'
  | 'failed'
  | 'cancelled'

/** 异步任务类型 */
export type TaskType =
  | 'text-to-image'
  | 'image-to-image'
  | 'text-to-video'
  | 'image-to-video'
  | 'text-to-file'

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

import type { AISDKError } from './errors.js'

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
type EventMap = object

/** 事件订阅器 */
export class EventEmitter<TEvents extends EventMap = EventMap> {
  private listeners = new Map<keyof TEvents, Set<(data: unknown) => void>>()

  /** 注册事件监听 */
  on<K extends keyof TEvents>(event: K, handler: (data: TEvents[K]) => void): this {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set())
    this.listeners.get(event)!.add(handler as (data: unknown) => void)
    return this
  }

  /** 注册一次性事件监听 */
  once<K extends keyof TEvents>(event: K, handler: (data: TEvents[K]) => void): this {
    const wrapper = (data: TEvents[K]): void => { this.off(event, wrapper); handler(data) }
    return this.on(event, wrapper)
  }

  /** 移除事件监听 */
  off<K extends keyof TEvents>(event: K, handler: (data: TEvents[K]) => void): this {
    this.listeners.get(event)?.delete(handler as (data: unknown) => void)
    return this
  }

  /** 触发事件 */
  emit<K extends keyof TEvents>(event: K, data: TEvents[K]): void {
    for (const handler of this.listeners.get(event) ?? []) {
      try { handler(data) } catch (err) { console.warn(`EventEmitter: handler for "${String(event)}" threw:`, err) }
    }
  }

  /** 移除所有监听 */
  removeAllListeners(event?: keyof TEvents): void {
    if (event) this.listeners.delete(event)
    else this.listeners.clear()
  }
}

/** SDK 全局事件定义 */
export interface SDKEvents {
  'task:created': { taskId: string; provider: string; type: string }
  'task:progress': { taskId: string; progress: number; stage: string }
  'task:success': { taskId: string; result: unknown }
  'task:failed': { taskId: string; error: string }
  'task:cancelled': { taskId: string }
  'task:timeout': { taskId: string; timeoutMs: number }
  'provider:error': { provider: string; error: AISDKError }
  'provider:auth-change': { provider: string; status: string }
  'request:start': { traceId: string; provider: string; capability: string }
  'request:end': { traceId: string; duration: number }
  'auth:registered': { provider: string; email: string }
  'auth:oauth-started': { provider: string; sessionId: string }
  'auth:oauth-completed': { provider: string; sessionId: string }
  'auth:token-refreshed': { provider: string; success: boolean }
  'captcha:solve-started': { product: string; attempt: number }
  'captcha:solve-success': { product: string; duration: number }
  'captcha:solve-failed': { product: string; error: string; attempt: number }
  'browser:launched': { instanceCount: number }
  'browser:closed': { remaining: number }
}

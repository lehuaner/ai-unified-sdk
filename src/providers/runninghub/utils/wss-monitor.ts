/**
 * RunningHub WebSocket 实时进度监控
 *
 * 通过 WebSocket 实时监控任务进度，支持断线自动重连和超时机制。
 * 使用原生 WebSocket API（Node.js 18+ 内置），不引入第三方 ws 库。
 */

import { createLogger, type LogLevel } from '../../../core/logger.js'
import { PollTimeoutError } from '../../../core/errors.js'

/** WSS 事件类型 */
export type WssEventType = 'progress' | 'executing' | 'execution_cached' | 'execution_success' | 'execution_failed'

/** WSS 进度事件 */
export interface WssProgressEvent {
  type: WssEventType
  node?: string
  value?: number
  max?: number
  nodes?: string[]
}

/** WSS 监控配置 */
export interface WssMonitorOptions {
  /** 最大重连次数，默认 3 */
  maxReconnects?: number
  /** 重连间隔（毫秒），默认 3000 */
  reconnectInterval?: number
  /** 任务超时时间（毫秒），默认 600000（10分钟） */
  timeout?: number
  /** 日志级别 */
  logLevel?: LogLevel
  /** 日志处理器 */
  logHandler?: (level: string, message: string, meta?: Record<string, unknown>) => void
}

/**
 * 监控 WebSocket 任务进度
 *
 * 返回 AsyncIterable，通过 for await...of 消费进度事件。
 * 支持断线自动重连（最多 maxReconnects 次，间隔 reconnectInterval ms）。
 * 超时机制：任务超过指定时间未完成则抛 PollTimeoutError。
 *
 * 设计要点：
 * - 事件分发：onmessage 统一 push 到 eventQueue 后 notify 消费者，避免终止事件丢失
 * - 重连计数：仅在 catch 中递增，避免 onclose + catch 双重递增导致实际重连次数减半
 * - 资源清理：finally 块无条件关闭 ws 并清空事件处理器，消费者 break 时也能释放连接
 * - onerror 兜底：onerror 时 reject 消费者 Promise，避免 onclose 不触发时永久挂起
 *
 * @param wssUrl - WebSocket URL
 * @param nodeMap - 节点映射（nodeId -> 节点名称）
 * @param options - 监控配置
 * @returns AsyncIterable<WssProgressEvent>
 */
export async function* monitorWss(
  wssUrl: string,
  nodeMap: Record<string, string> = {},
  options: WssMonitorOptions = {},
): AsyncIterable<WssProgressEvent> {
  const maxReconnects = options.maxReconnects ?? 3
  const reconnectInterval = options.reconnectInterval ?? 3000
  const timeout = options.timeout ?? 600_000

  const logger = createLogger({
    logLevel: options.logLevel,
    logHandler: options.logHandler,
    environment: 'development',
  })

  const startTime = Date.now()
  let reconnectAttempts = 0

  while (reconnectAttempts <= maxReconnects) {
    // 检查超时
    if (Date.now() - startTime > timeout) {
      throw new PollTimeoutError({
        message: `WSS 任务监控超时: 已等待 ${Math.round(timeout / 1000)} 秒`,
        conversationId: wssUrl.slice(-20),
        waitedSecs: Math.round(timeout / 1000),
        provider: 'runninghub',
      })
    }

    const ws = new WebSocket(wssUrl)

    try {
      const eventQueue: WssProgressEvent[] = []
      // pendingResolve 仅作为 notify 通知（不携带值），消费者从 queue 取事件
      let pendingResolve: (() => void) | null = null
      let pendingReject: ((error: Error) => void) | null = null
      let streamClosed = false

      ws.onopen = () => {
        logger.log('info', 'WSS 连接已建立')
      }

      ws.onmessage = (event: MessageEvent) => {
        try {
          const raw = JSON.parse(event.data as string) as Record<string, unknown>

          if (streamClosed) return

          // 映射事件
          const wssEvent: WssProgressEvent = {
            type: (raw.type as WssEventType) ?? 'progress',
          }

          // 解析不同事件类型的字段
          if (raw.type === 'progress' && raw.data) {
            const data = raw.data as Record<string, unknown>
            wssEvent.node = data.node as string ?? undefined
            wssEvent.value = data.value as number ?? undefined
            wssEvent.max = data.max as number ?? undefined
          } else if (raw.type === 'executing' && raw.data) {
            const data = raw.data as Record<string, unknown>
            wssEvent.node = data.node as string ?? undefined
            wssEvent.nodes = data.nodes as string[] ?? undefined
          }

          logger.log('debug', 'WSS 事件', {
            type: wssEvent.type,
            node: wssEvent.node ? (nodeMap[wssEvent.node] ?? wssEvent.node) : undefined,
          })

          const isTerminal = raw.type === 'execution_success' || raw.type === 'execution_failed'

          // 统一 push 到 queue 后再 notify 消费者，确保终止事件不丢失
          eventQueue.push(wssEvent)
          if (isTerminal) {
            streamClosed = true
            ws.close()
          }

          // notify 消费者（先取出引用再清空，避免消费者回调中再次设置时被覆盖）
          const resolve = pendingResolve
          pendingResolve = null
          pendingReject = null
          resolve?.()
        } catch (error) {
          logger.log('error', 'WSS 消息解析失败', { error: (error as Error).message })
          // 解析异常时 reject 消费者，避免 Promise 永久 pending
          const reject = pendingReject
          pendingResolve = null
          pendingReject = null
          reject?.(error as Error)
        }
      }

      ws.onerror = (event: Event) => {
        const errMsg = (event as ErrorEvent)?.message ?? '未知错误'
        logger.log('warn', 'WSS 连接错误', { error: errMsg })
        // onerror 后通常会触发 onclose；若 onclose 未触发，这里兜底 reject 避免永久挂起
        if (!streamClosed && pendingReject) {
          const reject = pendingReject
          pendingResolve = null
          pendingReject = null
          reject?.(new Error(`WSS 连接错误: ${errMsg}`))
        }
      }

      ws.onclose = () => {
        // 正常关闭（终止事件已处理）无需 reject
        if (streamClosed) return
        // 异常关闭，触发 reject 让上层 catch 重连
        const reject = pendingReject
        pendingResolve = null
        pendingReject = null
        reject?.(new Error('WSS 连接异常关闭'))
      }

      // 消费事件队列：先处理 queue 中所有事件，queue 空且流关闭时结束
      while (true) {
        while (eventQueue.length > 0) {
          yield eventQueue.shift()!
        }
        if (streamClosed) return
        // 等待新事件通知
        await new Promise<void>((resolve, reject) => {
          pendingResolve = resolve
          pendingReject = reject
        })
      }
    } catch (error) {
      if (error instanceof PollTimeoutError) throw error
      logger.log('warn', `WSS 监控异常: ${(error as Error).message}`)

      // 重连计数仅在 catch 中递增（避免 onclose + catch 双重递增）
      reconnectAttempts++
      if (reconnectAttempts > maxReconnects) {
        throw new PollTimeoutError({
          message: `WSS 监控失败: 重连 ${maxReconnects} 次后放弃`,
          conversationId: wssUrl.slice(-20),
          waitedSecs: Math.round((Date.now() - startTime) / 1000),
          provider: 'runninghub',
        })
      }

      logger.log('warn', `WSS 重连 (${reconnectAttempts}/${maxReconnects})`)
      await new Promise(resolve => setTimeout(resolve, reconnectInterval))
    } finally {
      // 无论成功、异常、还是消费者提前 break（generator return），都清理 ws 资源
      if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
        ws.close()
      }
      // 清空事件处理器，避免旧 ws 事件污染下一轮迭代或造成闭包泄漏
      ws.onopen = null
      ws.onmessage = null
      ws.onerror = null
      ws.onclose = null
    }
  }
}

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
 * 支持断线自动重连（最多 3 次，间隔 3s）。
 * 超时机制：任务超过指定时间未完成则抛 PollTimeoutError。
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
      let pendingResolve: ((value: IteratorResult<WssProgressEvent>) => void) | null = null
      let pendingReject: ((error: Error) => void) | null = null
      let streamClosed = false

      ws.onopen = () => {
        reconnectAttempts = 0
        logger.log('info', 'WSS 连接已建立')
      }

      ws.onmessage = (event: MessageEvent) => {
        try {
          const raw = JSON.parse(event.data as string) as Record<string, unknown>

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

          // 如果流已关闭则不处理
          if (streamClosed) return

          // 通过 resolve 推送事件
          if (pendingResolve) {
            pendingResolve({ value: wssEvent, done: false })
            pendingResolve = null
          } else {
            eventQueue.push(wssEvent)
          }

          // 检查是否完成
          if (raw.type === 'execution_success' || raw.type === 'execution_failed') {
            streamClosed = true
            ws.close()
            if (pendingResolve) {
              ;(pendingResolve as (value: IteratorResult<WssProgressEvent>) => void)({ value: wssEvent, done: true })
            }
          }
        } catch (error) {
          logger.log('error', 'WSS 消息解析失败', { error: (error as Error).message })
        }
      }

      ws.onerror = () => {
        logger.log('warn', 'WSS 连接错误')
      }

      ws.onclose = () => {
        if (!streamClosed) {
          // 非正常关闭，尝试重连
          reconnectAttempts++
          if (reconnectAttempts <= maxReconnects) {
            logger.log('warn', `WSS 连接断开，${reconnectInterval}ms 后重连 (${reconnectAttempts}/${maxReconnects})`)
          }
        }
        // 如果还有等待的 resolve/reject，处理
        if (pendingReject && !streamClosed) {
          const err = new Error('WSS 连接关闭')
          pendingReject(err)
          pendingReject = null
        }
      }

      // 消费事件队列和流
      while (!streamClosed) {
        if (eventQueue.length > 0) {
          const event = eventQueue.shift()!
          yield event
        } else {
          // 等待下一个事件
          await new Promise<void>((resolve, reject) => {
            if (streamClosed) {
              resolve()
              return
            }
            pendingResolve = (result: IteratorResult<WssProgressEvent>) => {
              if (result.done) {
                streamClosed = true
                resolve()
              } else {
                eventQueue.push(result.value)
                resolve()
              }
            }
            pendingReject = reject
          })
        }
      }

      // 流正常结束
      return
    } catch (error) {
      if (error instanceof PollTimeoutError) throw error
      logger.log('warn', `WSS 监控异常: ${(error as Error).message}`)
      if (ws.readyState !== WebSocket.CLOSED && ws.readyState !== WebSocket.CLOSING) {
        ws.close()
      }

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
    }
  }
}

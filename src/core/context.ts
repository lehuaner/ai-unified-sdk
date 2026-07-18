import type { SDKConfig } from './config.js'

let globalTraceCounter = 0

/** 请求上下文 */
export interface RequestContext {
  traceId: string
  requestId: string
  provider: string
  capability: string
  startTime: number
  config: SDKConfig
}

/** 创建请求上下文 */
export function createRequestContext(
  provider: string,
  capability: string,
  config: SDKConfig,
  traceId?: string,
): RequestContext {
  const counter = ++globalTraceCounter
  return {
    traceId: traceId ?? `trace-${Date.now()}-${counter}`,
    requestId: `req-${Date.now()}-${counter}`,
    provider,
    capability,
    startTime: Date.now(),
    config,
  }
}

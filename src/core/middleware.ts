import type { RequestContext } from './context.js'
import { AISDKError } from './errors.js'

/** 中间件 next 函数 */
export interface MiddlewareNext {
  (): Promise<unknown>
}

/** 中间件接口 */
export interface Middleware {
  name: string
  before?(ctx: RequestContext): Promise<void>
  after?(ctx: RequestContext, result: unknown): Promise<void>
  onError?(ctx: RequestContext, error: Error): Promise<Error | void>
}

/** 组合中间件 */
export function composeMiddleware(middlewares: Middleware[]) {
  return async (ctx: RequestContext, fn: () => Promise<unknown>): Promise<unknown> => {
    let index = -1
    async function dispatch(i: number): Promise<unknown> {
      if (i <= index) throw new Error('next() called multiple times')
      index = i
      const mw = middlewares[i]
      if (!mw) return fn()
      await mw.before?.(ctx)
      try {
        const result = await dispatch(i + 1)
        await mw.after?.(ctx, result)
        return result
      } catch (error) {
        const processed = await mw.onError?.(ctx, error as Error)
        if (processed && processed instanceof Error) throw processed
        throw error
      }
    }
    return dispatch(0)
  }
}

/** 日志中间件 */
export function loggingMiddleware(): Middleware {
  return {
    name: 'logging',
    async after(ctx, _result) {
      const duration = Date.now() - ctx.startTime
      ctx.config.logHandler?.('info', 'request completed', {
        traceId: ctx.traceId,
        requestId: ctx.requestId,
        provider: ctx.provider,
        capability: ctx.capability,
        duration,
      })
    },
    async onError(ctx, error) {
      const duration = Date.now() - ctx.startTime
      ctx.config.logHandler?.('error', 'request failed', {
        traceId: ctx.traceId,
        requestId: ctx.requestId,
        provider: ctx.provider,
        capability: ctx.capability,
        duration,
        error: error.message,
      })
    },
  }
}

/** 异常统一拦截中间件 */
export function errorNormalizeMiddleware(): Middleware {
  return {
    name: 'error-normalize',
    async onError(ctx, error) {
      if (!(error instanceof AISDKError)) {
        return new AISDKError({
          message: error.message,
          code: 'UNKNOWN_ERROR',
          provider: ctx.provider,
          capability: ctx.capability,
          traceId: ctx.traceId,
          cause: error,
        })
      }
      const sdkError = error as AISDKError
      if (!sdkError.provider) sdkError.provider = ctx.provider
      if (!sdkError.traceId) sdkError.traceId = ctx.traceId
      return error
    },
  }
}

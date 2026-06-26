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

/**
 * 请求管线 — 封装中间件组合 + 上下文创建。
 *
 * 由 AISDK 在构造时创建，传入各路由器使用。
 * 路由器在 generate/generateStream/submit 调用时通过此管线执行请求，
 * 使中间件（日志、错误归一化等）真正生效。
 */
export class RequestPipeline {
  private readonly composed: ((ctx: RequestContext, fn: () => Promise<unknown>) => Promise<unknown>) | null

  constructor(middlewares: Middleware[]) {
    this.composed = middlewares.length > 0 ? composeMiddleware(middlewares) : null
  }

  /** 是否有中间件需要执行 */
  get hasMiddleware(): boolean {
    return this.composed !== null
  }

  /**
   * 执行请求（经过中间件链）。
   *
   * @param ctx 请求上下文
   * @param fn 实际请求函数
   * @returns 请求结果
   */
  async execute<T>(ctx: RequestContext, fn: () => Promise<T>): Promise<T> {
    if (this.composed) {
      return this.composed(ctx, fn) as Promise<T>
    }
    return fn()
  }
}

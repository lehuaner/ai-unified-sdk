import type { RequestContext } from './context.js'
import { createRequestContext } from './context.js'
import { AISDKError } from './errors.js'
import type { SDKConfig } from './config.js'
import type { TaskHandle } from './task.js'
import type { SDKEvents } from './emitter.js'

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
      // 延后设置 provider/traceId：错误在此处首次获得请求级上下文，
      // 中间件是错误从 Provider → 用户的最后一站，篡改是安全的。
      // 之所以不创建新实例，是为了保留子类（AuthenticationError 等）的类型信息。
      if (!error.provider) error.provider = ctx.provider
      if (!error.traceId) error.traceId = ctx.traceId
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

// ── withPipeline: Provider 能力执行的横切封装 ─────────────

/**
 * 生成能力接口约束 — 任何具有 generate/generateStream/submit 三方法的能力接口都适用。
 */
export interface GenerationCapabilityLike<TReq, TResp, TEvent> {
  generate(req: TReq): Promise<TResp>
  generateStream(req: TReq): AsyncIterable<TEvent>
  submit(req: TReq): Promise<TaskHandle<TResp>>
}

/**
 * 管线执行上下文 — 由 AISDK 构造并传入 withPipeline。
 *
 * - pipeline: 请求管线（中间件 + 上下文）
 * - emit: 事件触发器
 * - getConfig: Provider 配置解析器（合并全局 + Provider 级配置）
 * - getCapability: 按名称获取 Provider 的指定能力
 */
export interface PipelineContext {
  pipeline: RequestPipeline
  emit: <K extends keyof SDKEvents>(event: K, data: SDKEvents[K]) => void
  getConfig: (providerName: string) => SDKConfig
  getCapability: <TCap>(providerName: string, capKey: string) => TCap | undefined
}

/**
 * 创建一个经过管线包装的生成能力代理对象。
 *
 * 封装了：Provider 查找 + 错误归一化 + 请求上下文创建 + 中间件执行 + 事件触发。
 * 返回的对象实现 GenerationCapabilityLike 接口，可直接作为统一能力暴露给用户。
 *
 * @param ctx     管线上下文
 * @param label   能力标签（用于日志和事件，如 '图像生成'）
 * @param capKey  Provider 上的能力属性名（如 'imageGeneration'）
 */
export function withPipeline<
  TReq extends { provider: string },
  TResp,
  TEvent,
  TCap extends GenerationCapabilityLike<TReq, TResp, TEvent>,
>(
  ctx: PipelineContext,
  label: string,
  capKey: string,
): GenerationCapabilityLike<TReq, TResp, TEvent> {
  /** 从请求中解析 Provider 并查找能力实现 */
  function resolve(req: TReq): { name: string; impl: TCap } {
    const cap = ctx.getCapability<TCap>(req.provider, capKey)
    if (!cap) {
      throw new AISDKError({
        message: `Provider "${req.provider}" 未注册或不支持${label}。请确认已配置该 Provider 的认证信息。`,
        code: 'PROVIDER_NOT_FOUND',
      })
    }
    return { name: req.provider, impl: cap }
  }

  /** 创建请求上下文 */
  function makeCtx(providerName: string): RequestContext {
    return createRequestContext(providerName, label, ctx.getConfig(providerName))
  }

  return {
    async generate(req: TReq): Promise<TResp> {
      const { name, impl } = resolve(req)
      const rctx = makeCtx(name)

      ctx.emit('request:start', {
        traceId: rctx.traceId,
        provider: name,
        capability: label,
      })
      try {
        const result = await ctx.pipeline.execute(rctx, () => impl.generate(req))
        ctx.emit('request:end', { traceId: rctx.traceId, duration: Date.now() - rctx.startTime })
        return result
      } catch (error) {
        ctx.emit('provider:error', {
          provider: name,
          error: error instanceof AISDKError
            ? error
            : new AISDKError({
                message: error instanceof Error ? error.message : String(error),
                code: 'UNKNOWN_ERROR',
                provider: name,
              }),
        })
        throw error
      }
    },

    async *generateStream(req: TReq): AsyncIterable<TEvent> {
      const { name, impl } = resolve(req)
      const rctx = makeCtx(name)

      ctx.emit('request:start', {
        traceId: rctx.traceId,
        provider: name,
        capability: label,
      })
      try {
        yield* impl.generateStream(req)
      } catch (error) {
        ctx.emit('provider:error', {
          provider: name,
          error: error instanceof AISDKError
            ? error
            : new AISDKError({
                message: error instanceof Error ? error.message : String(error),
                code: 'UNKNOWN_ERROR',
                provider: name,
              }),
        })
        throw error
      } finally {
        ctx.emit('request:end', { traceId: rctx.traceId, duration: Date.now() - rctx.startTime })
      }
    },

    async submit(req: TReq): Promise<TaskHandle<TResp>> {
      const { name, impl } = resolve(req)
      const handle = await impl.submit(req)

      ctx.emit('task:created', {
        taskId: handle.meta.taskId,
        provider: name,
        type: label,
      })
      return handle
    },
  }
}

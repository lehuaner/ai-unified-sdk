/**
 * 统一路由器泛型基类
 *
 * 收敛三个路由器（image/audio/video）中 80% 重复的结构性代码:
 * - generate / generateStream / submit 通过请求管线执行
 * - resolveProvider 通用 provider 路由逻辑
 * - 统一 PROVIDER_NOT_FOUND 错误抛出
 * - 中间件 + 上下文 + 事件系统接线
 *
 * 子类只需实现 resolveProvider、capabilityLabel 和构造函数。
 */

import type { TaskHandle } from '../core/task.js'
import { AISDKError } from '../core/errors.js'
import type { SDKConfig } from '../core/config.js'
import { DEFAULT_CONFIG } from '../core/config.js'
import { createRequestContext, type RequestContext } from '../core/context.js'
import type { RequestPipeline } from '../core/middleware.js'
import type { SDKEvents } from '../core/emitter.js'

/**
 * 能力接口的泛型约束 — 任何具有 generate/generateStream/submit 三方法的能力接口都适用。
 */
export interface GenerationCapabilityLike<TReq, TResp, TEvent> {
  generate(req: TReq): Promise<TResp>
  generateStream(req: TReq): AsyncIterable<TEvent>
  submit(req: TReq): Promise<TaskHandle<TResp>>
}

/** Provider 名称 */
export type ProviderName = string

/** 解析后的 Provider 信息 */
export interface ResolvedProvider<TCap> {
  name: string
  impl: TCap
}

/**
 * 路由器上下文 — 由 AISDK 在构造时注入。
 *
 * - pipeline: 请求管线（中间件 + 上下文）
 * - emit: 事件触发器
 * - getConfig: Provider 配置解析器（合并全局 + Provider 级配置）
 */
export interface RouterContext {
  pipeline?: RequestPipeline
  emit?: <K extends keyof SDKEvents>(event: K, data: SDKEvents[K]) => void
  getConfig?: (providerName: string) => SDKConfig
}

/** 默认 SDK 配置（当 getConfig 不可用时使用） */
const FALLBACK_CONFIG: SDKConfig = { ...DEFAULT_CONFIG }

/**
 * 泛型统一路由器基类。
 *
 * 泛型参数:
 * - TReq: 请求类型
 * - TResp: 响应类型
 * - TEvent: 流式事件类型
 * - TCap: 能力接口类型
 */
export abstract class UnifiedRouter<
  TReq extends { provider?: string },
  TResp,
  TEvent,
  TCap extends GenerationCapabilityLike<TReq, TResp, TEvent> = GenerationCapabilityLike<TReq, TResp, TEvent>,
> implements GenerationCapabilityLike<TReq, TResp, TEvent>
{
  /** Provider 注册表 */
  protected readonly providers: Map<ProviderName, TCap> = new Map()
  /** 路由器上下文（管线 + 事件 + 配置） */
  protected routerCtx: RouterContext | null = null
  /** 能力标签（用于日志和事件） */
  protected abstract readonly capabilityLabel: string

  /**
   * @param providers Provider 能力映射表，null 值跳过注册
   * @param ctx 路由器上下文
   */
  constructor(providers?: Record<string, TCap | null>, ctx?: RouterContext) {
    if (providers) {
      for (const [name, impl] of Object.entries(providers)) {
        this.registerProvider(name, impl)
      }
    }
    if (ctx) this.routerCtx = ctx
  }

  /** 设置路由上下文（由 AISDK 在初始化时调用） */
  setContext(ctx: RouterContext): void {
    this.routerCtx = ctx
  }

  /**
   * 注册一个 Provider 的能力实现。
   *
   * @param name Provider 名称（如 'chatgpt', 'runninghub'）
   * @param impl 能力实现，null 表示未注册
   */
  protected registerProvider(name: ProviderName, impl: TCap | null): void {
    if (impl) {
      this.providers.set(name, impl)
    }
  }

  /** 获取已注册的 Provider 实现，不存在则返回 null */
  protected getProvider(name: ProviderName): TCap | null {
    return this.providers.get(name) ?? null
  }

  async generate(req: TReq): Promise<TResp> {
    const { name, impl } = this.resolveProvider(req)
    const ctx = this.createCtx(name)

    this.emitStart(ctx, name)
    try {
      const result = this.routerCtx?.pipeline
        ? await this.routerCtx.pipeline.execute(ctx, () => impl.generate(req))
        : await impl.generate(req)
      this.emitEnd(ctx, name)
      return result as TResp
    } catch (error) {
      this.emitError(name, error)
      throw error
    }
  }

  async *generateStream(req: TReq): AsyncIterable<TEvent> {
    const { name, impl } = this.resolveProvider(req)
    const ctx = this.createCtx(name)

    this.emitStart(ctx, name)
    try {
      yield* impl.generateStream(req)
      this.emitEnd(ctx, name)
    } catch (error) {
      this.emitError(name, error)
      throw error
    }
  }

  async submit(req: TReq): Promise<TaskHandle<TResp>> {
    const { name, impl } = this.resolveProvider(req)
    const handle = await impl.submit(req)

    this.routerCtx?.emit?.('task:created', {
      taskId: handle.meta.taskId,
      provider: name,
      type: this.capabilityLabel,
    })
    return handle
  }

  /**
   * 解析 provider — 子类必须实现此方法。
   *
   * 根据 req.provider 字段或 auto 策略选择目标 Provider，
   * 返回 Provider 名称和实现。
   */
  protected abstract resolveProvider(req: TReq): ResolvedProvider<TCap>

  /**
   * 按名称获取 Provider，不存在时抛出 PROVIDER_NOT_FOUND。
   *
   * 供子类 resolveProvider 调用。
   */
  protected requireProvider(name: ProviderName, capabilityLabel: string): ResolvedProvider<TCap> {
    const impl = this.getProvider(name)
    if (!impl) {
      throw new AISDKError({
        message: `${name} provider 未注册，无法进行${capabilityLabel}`,
        code: 'PROVIDER_NOT_FOUND',
      })
    }
    return { name, impl }
  }

  /**
   * 按 auto 策略选择第一个可用的 Provider。
   *
   * @param preferred 按优先级排列的 Provider 名称列表
   * @param capabilityLabel 能力标签（用于错误消息）
   */
  protected resolveAuto(preferred: ProviderName[], capabilityLabel: string): ResolvedProvider<TCap> {
    for (const name of preferred) {
      const impl = this.getProvider(name)
      if (impl) return { name, impl }
    }
    throw new AISDKError({
      message: `没有可用的${capabilityLabel} provider`,
      code: 'PROVIDER_NOT_FOUND',
    })
  }

  // ── 内部辅助 ──────────────────────────────────────────────

  /** 创建请求上下文 */
  private createCtx(providerName: string): RequestContext {
    const config = this.routerCtx?.getConfig?.(providerName) ?? FALLBACK_CONFIG
    return createRequestContext(providerName, this.capabilityLabel, config)
  }

  /** 触发 request:start 事件 */
  private emitStart(ctx: RequestContext, providerName: string): void {
    this.routerCtx?.emit?.('request:start', {
      traceId: ctx.traceId,
      provider: providerName,
      capability: this.capabilityLabel,
    })
  }

  /** 触发 request:end 事件 */
  private emitEnd(ctx: RequestContext, _providerName: string): void {
    this.routerCtx?.emit?.('request:end', {
      traceId: ctx.traceId,
      duration: Date.now() - ctx.startTime,
    })
  }

  /** 触发 provider:error 事件 */
  private emitError(providerName: string, error: unknown): void {
    const sdkError = error instanceof AISDKError
      ? error
      : new AISDKError({
          message: error instanceof Error ? error.message : String(error),
          code: 'UNKNOWN_ERROR',
          provider: providerName,
        })
    this.routerCtx?.emit?.('provider:error', { provider: providerName, error: sdkError })
  }
}

import { createHash } from 'node:crypto'

/** 缓存条目 */
interface CacheEntry<T> {
  expiresAt: number
  value: T
}

/** 进行中请求的去重句柄 */
interface InflightCall<T> {
  done: boolean
  value?: T
  error?: Error
  resolve: (value: T) => void
  reject: (error: Error) => void
  promise: Promise<T>
}

/** Chat Completion Cache 配置 */
export interface ChatCompletionCacheConfig {
  /** 最大缓存条目数（默认 256） */
  maxEntries?: number
  /** 缓存过期时间毫秒（默认 5 分钟） */
  ttlMs?: number
  /** 是否启用缓存（默认 false） */
  enabled?: boolean
}

/** Chat Completion 缓存 */
export class ChatCompletionCache {
  private cache = new Map<string, CacheEntry<unknown>>()
  private inflight = new Map<string, InflightCall<unknown>>()
  private config: Required<ChatCompletionCacheConfig>

  constructor(config: ChatCompletionCacheConfig = {}) {
    this.config = {
      maxEntries: config.maxEntries ?? 256,
      ttlMs: config.ttlMs ?? 5 * 60 * 1000,
      enabled: config.enabled ?? false,
    }
  }

  /** 是否启用 */
  get isEnabled(): boolean {
    return this.config.enabled
  }

  /** 更新配置 */
  configure(config: Partial<ChatCompletionCacheConfig>): void {
    Object.assign(this.config, config)
    if (!this.config.enabled) this.clear()
  }

  /** 清空缓存 */
  clear(): void {
    this.cache.clear()
    for (const call of this.inflight.values()) {
      if (!call.done) {
        call.done = true
        call.reject(new Error('cache cleared'))
      }
    }
    this.inflight.clear()
  }

  /** 计算缓存键 */
  static computeKey(body: Record<string, unknown>, stream: boolean): string {
    const canonical = canonicalBody(body, stream)
    return createHash('sha256').update(JSON.stringify(canonical)).digest('hex')
  }

  /** 非流式缓存：获取或计算响应 */
  async getOrComputeResponse<T>(
    key: string,
    compute: () => Promise<T>,
  ): Promise<T> {
    if (!this.config.enabled) return compute()

    // 检查缓存
    const cached = this.get<T>(key)
    if (cached !== undefined) return cached

    // 检查进行中请求
    const existing = this.inflight.get(key) as InflightCall<T> | undefined
    if (existing && !existing.done) return existing.promise

    // 创建新的进行中请求
    const call = createInflightCall<T>()
    this.inflight.set(key, call as InflightCall<unknown>)

    try {
      const value = await compute()
      call.done = true
      call.value = value
      call.resolve(value)
      this.set(key, value)
      return value
    } catch (error) {
      call.done = true
      call.error = error instanceof Error ? error : new Error(String(error))
      call.reject(call.error)
      throw error
    } finally {
      this.inflight.delete(key)
    }
  }

  /** 流式缓存：获取或计算流式响应 */
  async *getOrComputeStream<T>(
    key: string,
    compute: () => AsyncIterable<T>,
  ): AsyncIterable<T> {
    if (!this.config.enabled) {
      yield* compute()
      return
    }

    // 检查缓存（流式缓存存储完整结果数组）
    const cached = this.get<T[]>(key)
    if (cached !== undefined) {
      yield* cached
      return
    }

    // 检查进行中请求
    const existing = this.inflight.get(key) as InflightCall<T[]> | undefined
    if (existing && !existing.done) {
      const result = await existing.promise
      yield* result
      return
    }

    // 创建新的进行中请求
    const call = createInflightCall<T[]>()
    this.inflight.set(key, call as InflightCall<unknown>)

    const chunks: T[] = []
    try {
      for await (const chunk of compute()) {
        chunks.push(chunk)
        yield chunk
      }
      call.done = true
      call.value = chunks
      call.resolve(chunks)
      this.set(key, chunks)
    } catch (error) {
      call.done = true
      call.error = error instanceof Error ? error : new Error(String(error))
      call.reject(call.error)
      throw error
    } finally {
      this.inflight.delete(key)
    }
  }

  /** 获取缓存值 */
  private get<T>(key: string): T | undefined {
    const entry = this.cache.get(key)
    if (!entry) return undefined
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key)
      return undefined
    }
    return structuredClone(entry.value) as T
  }

  /** 设置缓存值 */
  private set<T>(key: string, value: T): void {
    this.prune()
    this.cache.set(key, {
      expiresAt: Date.now() + this.config.ttlMs,
      value: structuredClone(value),
    })
  }

  /** 清理过期和超量条目 */
  private prune(): void {
    const now = Date.now()
    // 清理过期条目
    for (const [key, entry] of this.cache) {
      if (now > entry.expiresAt) this.cache.delete(key)
    }
    // 清理超量条目（FIFO）
    while (this.cache.size > this.config.maxEntries) {
      const firstKey = this.cache.keys().next().value
      if (firstKey !== undefined) this.cache.delete(firstKey)
      else break
    }
  }
}

/** 从请求体中提取可缓存字段 */
function canonicalBody(body: Record<string, unknown>, stream: boolean): Record<string, unknown> {
  return {
    model: body.model,
    messages: body.messages,
    stream,
    temperature: body.temperature,
    top_p: body.top_p,
    max_tokens: body.max_tokens,
    frequency_penalty: body.frequency_penalty,
    presence_penalty: body.presence_penalty,
  }
}

/** 创建进行中请求句柄 */
function createInflightCall<T>(): InflightCall<T> {
  const call = {} as InflightCall<T>
  call.promise = new Promise<T>((resolve, reject) => {
    call.resolve = resolve
    call.reject = reject
  })
  call.done = false
  return call
}

/** 全局缓存实例 */
export const chatCompletionCache = new ChatCompletionCache()

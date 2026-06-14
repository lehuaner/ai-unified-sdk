# AI SDK 架构设计文档

## 一、目录结构

```
ai-sdk/
├── src/
│   ├── index.ts                          # 全量导出
│   ├── sdk.ts                            # AISDK 主类
│   │
│   ├── core/
│   │   ├── types.ts                      # 全局通用类型
│   │   ├── config.ts                     # 全局配置体系（三层覆盖）
│   │   ├── context.ts                    # 请求上下文（traceId/requestId）
│   │   ├── base-provider.ts              # Provider 基类
│   │   ├── errors.ts                     # 统一错误体系
│   │   ├── events.ts                     # 事件系统 + 任务全局事件
│   │   ├── task.ts                       # 异步任务生命周期管理
│   │   ├── middleware.ts                 # 中间件框架 + 内置中间件
│   │   └── emitter.ts                    # 事件订阅/解绑（on/off/once）
│   │
│   ├── capabilities/                     # 按能力维度定义接口
│   │   ├── index.ts                      # 统一导出
│   │   ├── shared.ts                     # 共享类型（ImageInput/TokenUsage/ChatMessage 等）
│   │   ├── text-to-text.ts              # 文生文
│   │   ├── text-to-image.ts            # 文生图
│   │   ├── image-to-image.ts           # 图生图
│   │   ├── text-to-video.ts            # 文生视频
│   │   ├── image-to-video.ts           # 图生视频
│   │   ├── text-to-file.ts             # 文生文件（PPT/PSD/等）
│   │   └── conversation.ts             # 完整对话（多轮/上下文，内存级）
│   │
│   ├── auth/                             # ★ 注册 & 登录（通用，根目录级）
│   │   ├── index.ts                      # 统一导出
│   │   ├── register.ts                   # 注册能力接口 + 基类
│   │   ├── oauth-login.ts               # OAuth 登录能力接口 + 基类
│   │   ├── token-refresh.ts             # Token 刷新能力接口
│   │   └── mail/                         # 邮箱服务（注册依赖）
│   │       ├── index.ts                  # 邮箱 Provider 工厂
│   │       ├── base.ts                   # BaseMailProvider
│   │       ├── cloudflare.ts             # CloudflareTempMailProvider
│   │       ├── ddg.ts                    # DDGMailProvider
│   │       ├── cloudmail-gen.ts          # CloudMailGenProvider
│   │       ├── tempmail-lol.ts           # TempMailLolProvider
│   │       ├── duck-mail.ts              # DuckMailProvider
│   │       ├── gpt-mail.ts              # GptMailProvider
│   │       ├── mo-email.ts              # MoEmailProvider
│   │       ├── inbucket.ts              # InbucketMailProvider
│   │       └── yyds-mail.ts             # YydsMailProvider
│   │
│   ├── providers/
│   │   ├── chatgpt/                      # ChatGPT Web 后端
│   │   ├── openai/                       # OpenAI 官方 API
│   │   ├── claude/                       # Anthropic
│   │   ├── gemini/                       # Google Gemini
│   │   ├── kling/                        # 可灵（视频）
│   │   ├── runway/                       # Runway（视频）
│   │   └── ...
│   │
│   └── utils/
│       ├── sse.ts                        # SSE 解析
│       ├── retry.ts                      # 通用重试工具
│       ├── concurrency.ts               # 并发控制（p-limit 封装）
│       ├── base64.ts                     # Base64 编解码
│       ├── file.ts                       # 文件处理（格式校验/大小限制/类型转换）
│       ├── uuid.ts                       # ID 生成
│       ├── pkce.ts                       # PKCE 生成（注册 + OAuth 依赖）
│       └── pow.ts                        # Proof of Work 计算
│
├── package.json                          # 含 exports 按需加载
├── tsconfig.json
├── .npmignore                            # 过滤 test/docs/src
└── CHANGELOG.md
```

---

## 二、Core 层

### 2.1 统一错误体系 `core/errors.ts`

```typescript
export class AISDKError extends Error {
  readonly code: string
  readonly provider?: string
  readonly capability?: string
  readonly traceId?: string
  readonly cause?: Error

  constructor(options: {
    message: string
    code: string
    provider?: string
    capability?: string
    traceId?: string
    cause?: Error
  }) {
    super(options.message)
    this.code = options.code
    this.provider = options.provider
    this.capability = options.capability
    this.traceId = options.traceId
    this.cause = options.cause
  }
}

/** 能力不支持 */
export class CapabilityNotSupportedError extends AISDKError {
  constructor(provider: string, capability: string) {
    super({
      message: `Provider "${provider}" does not support capability "${capability}"`,
      code: 'CAPABILITY_NOT_SUPPORTED',
      provider,
      capability,
    })
  }
}

/** 认证错误 */
export class AuthenticationError extends AISDKError {
  readonly authType: 'token_expired' | 'token_revoked' | 'captcha_required' | 'account_banned' | 'refresh_failed' | 'password_login_failed' | 'authorize_error' | 'authorize_failed' | 'unsupported_region' | 'invalid_password' | 'invalid_state' | 'need_verification_code' | 'no_auth_code' | 'token_exchange_failed'

  constructor(options: {
    message: string
    authType: 'token_expired' | 'token_revoked' | 'captcha_required' | 'account_banned' | 'refresh_failed' | 'password_login_failed' | 'authorize_error' | 'authorize_failed' | 'unsupported_region' | 'invalid_password' | 'invalid_state' | 'need_verification_code' | 'no_auth_code' | 'token_exchange_failed'
    provider: string
    traceId?: string
  }) {
    super({
      message: options.message,
      code: `AUTH_${options.authType.toUpperCase()}`,
      provider: options.provider,
      traceId: options.traceId,
    })
    this.authType = options.authType
  }
}

/** 网络错误 */
export class NetworkError extends AISDKError {
  readonly retryable: boolean

  constructor(options: {
    message: string
    retryable: boolean
    provider?: string
    traceId?: string
    cause?: Error
  }) {
    super({
      message: options.message,
      code: options.retryable ? 'NETWORK_TEMPORARY' : 'NETWORK_PERMANENT',
      provider: options.provider,
      traceId: options.traceId,
      cause: options.cause,
    })
    this.retryable = options.retryable
  }
}

/** 内容策略违规 */
export class ContentPolicyError extends AISDKError {
  constructor(options: { message: string; provider?: string; traceId?: string }) {
    super({
      message: options.message,
      code: 'CONTENT_POLICY_VIOLATION',
      provider: options.provider,
      traceId: options.traceId,  // conversationId，可用于回溯
    })
  }
}

/** 轮询超时 */
export class PollTimeoutError extends AISDKError {
  readonly conversationJson: Record<string, unknown> | null
  readonly conversationId: string
  readonly waitedSecs: number

  constructor(options: {
    message: string
    conversationId: string
    waitedSecs: number
    conversationJson?: Record<string, unknown>
    provider?: string
  }) {
    super({ message: options.message, code: 'POLL_TIMEOUT', provider: options.provider })
    this.conversationId = options.conversationId
    this.waitedSecs = options.waitedSecs
    this.conversationJson = options.conversationJson ?? null
  }
}

/** 任务已完成但未产出预期结果（如 ChatGPT 返回纯文本而非图片/文件） */
export class TaskCompletedNoResultError extends AISDKError {
  readonly conversationJson: Record<string, unknown> | null
  readonly conversationId: string
  readonly assistantText: string
  readonly assistantContentType: string

  constructor(options: {
    message: string
    conversationId: string
    assistantText: string
    assistantContentType: string
    conversationJson?: Record<string, unknown>
    provider?: string
  }) {
    super({ message: options.message, code: 'TASK_COMPLETED_NO_RESULT', provider: options.provider })
    this.conversationId = options.conversationId
    this.assistantText = options.assistantText
    this.assistantContentType = options.assistantContentType
    this.conversationJson = options.conversationJson ?? null
  }
}

/** 任务错误 */
export class TaskError extends AISDKError {
  readonly taskId?: string
  readonly taskStatus?: TaskStatus

  constructor(options: {
    message: string
    code: string
    taskId?: string
    taskStatus?: TaskStatus
    provider?: string
    traceId?: string
  }) {
    super({
      message: options.message,
      code: options.code,
      provider: options.provider,
      traceId: options.traceId,
    })
    this.taskId = options.taskId
    this.taskStatus = options.taskStatus
  }
}

/** 请求参数错误 */
export class InvalidRequestError extends AISDKError {
  constructor(options: { message: string; provider?: string; capability?: string }) {
    super({
      message: options.message,
      code: 'INVALID_REQUEST',
      provider: options.provider,
      capability: options.capability,
    })
  }
}

/** 文件/图片校验错误 */
export class FileValidationError extends AISDKError {
  constructor(options: { message: string; provider?: string }) {
    super({
      message: options.message,
      code: 'FILE_VALIDATION_ERROR',
      provider: options.provider,
    })
  }
}

/** 注册错误 */
export class RegisterError extends AISDKError {
  readonly stage?: string

  constructor(options: { message: string; stage?: string; provider?: string; cause?: Error }) {
    super({
      message: options.message,
      code: 'REGISTER_ERROR',
      provider: options.provider,
      cause: options.cause,
    })
    this.stage = options.stage
  }
}

/** OAuth 登录错误 */
export class OAuthLoginError extends AISDKError {
  constructor(options: { message: string; provider?: string; cause?: Error }) {
    super({
      message: options.message,
      code: 'OAUTH_LOGIN_ERROR',
      provider: options.provider,
      cause: options.cause,
    })
  }
}

/** 邮箱服务错误 */
export class MailProviderError extends AISDKError {
  readonly mailProvider: string

  constructor(options: { message: string; mailProvider: string; cause?: Error }) {
    super({
      message: options.message,
      code: 'MAIL_PROVIDER_ERROR',
      cause: options.cause,
    })
    this.mailProvider = options.mailProvider
  }
}
```

### 2.2 异步任务体系 `core/task.ts`

```typescript
export type TaskStatus =
  | 'pending'
  | 'processing'
  | 'success'
  | 'failed'
  | 'cancelled'

export type TaskType =
  | 'text-to-image'
  | 'image-to-image'
  | 'text-to-video'
  | 'image-to-video'
  | 'text-to-file'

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

export interface TaskHandle<T = unknown> {
  readonly meta: TaskMeta
  getStatus(): Promise<TaskMeta>
  cancel(): Promise<void>
  wait(timeoutMs?: number): Promise<T>
  retry(): Promise<TaskHandle<T>>
}

export type TaskResult<T> =
  | { mode: 'sync'; data: T }
  | { mode: 'async'; handle: TaskHandle<T> }

export type TaskEventType =
  | 'task:created'
  | 'task:progress'
  | 'task:success'
  | 'task:failed'
  | 'task:cancelled'
  | 'task:timeout'

export interface TaskEvent {
  type: TaskEventType
  taskId: string
  provider: string
  taskType: TaskType
  meta: TaskMeta
  timestamp: number
}
```

### 2.3 全局配置体系 `core/config.ts`

```typescript
export interface SDKConfig {
  timeout: number
  maxRetries: number
  retryDelay: number
  sseReconnectAttempts: number
  sseReconnectDelay: number
  maxConcurrency: number
  maxContextLength: number
  logLevel: 'debug' | 'info' | 'warn' | 'error' | 'silent'
  logHandler?: LogHandler
  cacheEnabled: boolean
  cacheTTL: number
  maxImageSize: number
  maxFileSize: number
  allowedImageTypes: string[]
  allowedFileTypes: string[]
}

export type LogHandler = (level: string, message: string, meta: Record<string, unknown>) => void
```

### 2.4 请求上下文 `core/context.ts`

```typescript
let globalTraceCounter = 0

export interface RequestContext {
  traceId: string
  requestId: string
  provider: string
  capability: string
  startTime: number
  config: SDKConfig
}

export function createRequestContext(
  provider: string,
  capability: string,
  config: SDKConfig,
  traceId?: string,
): RequestContext {
  return {
    traceId: traceId ?? `trace-${Date.now()}-${++globalTraceCounter}`,
    requestId: `req-${Date.now()}-${++globalTraceCounter}`,
    provider,
    capability,
    startTime: Date.now(),
    config,
  }
}
```

### 2.5 中间件框架 `core/middleware.ts`

```typescript
import type { RequestContext } from './context'

export interface MiddlewareNext {
  (): Promise<unknown>
}

export interface Middleware {
  name: string
  before?(ctx: RequestContext): Promise<void>
  after?(ctx: RequestContext, result: unknown): Promise<void>
  onError?(ctx: RequestContext, error: Error): Promise<Error | void>
}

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
    async after(ctx, result) {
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

/** 重试中间件 */
export function retryMiddleware(): Middleware {
  return {
    name: 'retry',
    async onError(ctx, error) {
      if (error instanceof NetworkError && error.retryable) {
        const maxRetries = ctx.config.maxRetries
        const attempt = (ctx as any).__retryAttempt ?? 0
        if (attempt < maxRetries) {
          ;(ctx as any).__retry_attempt = attempt + 1
          const delay = ctx.config.retryDelay * Math.pow(2, attempt)
          await new Promise(r => setTimeout(r, delay))
          return error
        }
      }
      if (error instanceof AuthenticationError) return error
      return error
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
      if (!error.provider) error.provider = ctx.provider
      if (!error.traceId) error.traceId = ctx.traceId
      return error
    },
  }
}
```

### 2.6 事件订阅 `core/emitter.ts`

```typescript
type EventMap = Record<string, unknown>

export class EventEmitter<TEvents extends EventMap = EventMap> {
  private listeners = new Map<keyof TEvents, Set<(data: any) => void>>()

  on<K extends keyof TEvents>(event: K, handler: (data: TEvents[K]) => void): this {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set())
    this.listeners.get(event)!.add(handler)
    return this
  }

  once<K extends keyof TEvents>(event: K, handler: (data: TEvents[K]) => void): this {
    const wrapper = (data: TEvents[K]) => { this.off(event, wrapper); handler(data) }
    return this.on(event, wrapper)
  }

  off<K extends keyof TEvents>(event: K, handler: (data: TEvents[K]) => void): this {
    this.listeners.get(event)?.delete(handler)
    return this
  }

  emit<K extends keyof TEvents>(event: K, data: TEvents[K]): void {
    for (const handler of this.listeners.get(event) ?? []) {
      try { handler(data) } catch { /* swallow */ }
    }
  }

  removeAllListeners(event?: keyof TEvents): void {
    if (event) this.listeners.delete(event)
    else this.listeners.clear()
  }
}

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
}
```

### 2.7 Provider 基类 `core/base-provider.ts`

```typescript
import type {
  TextToTextCapability,
  TextToImageCapability,
  ImageToImageCapability,
  TextToVideoCapability,
  ImageToVideoCapability,
  TextToFileCapability,
  ConversationCapability,
} from '../capabilities'
import type { RegisterCapability, OAuthLoginCapability, TokenRefreshCapability } from '../auth'
import type { SDKConfig } from './config'
import { CapabilityNotSupportedError } from './errors'
import { EventEmitter, SDKEvents } from './emitter'

export type CapabilityType =
  | 'text-to-text'
  | 'text-to-image'
  | 'image-to-image'
  | 'text-to-video'
  | 'image-to-video'
  | 'text-to-file'
  | 'conversation'
  | 'register'
  | 'oauth-login'
  | 'token-refresh'

export interface ProviderInfo {
  name: string
  displayName: string
  supportedCapabilities: CapabilityType[]
}

export abstract class BaseProvider extends EventEmitter<SDKEvents> {
  abstract readonly info: ProviderInfo

  // 生成能力
  readonly textToText?: TextToTextCapability
  readonly textToImage?: TextToImageCapability
  readonly imageToImage?: ImageToImageCapability
  readonly textToVideo?: TextToVideoCapability
  readonly imageToVideo?: ImageToVideoCapability
  readonly textToFile?: TextToFileCapability
  readonly conversation?: ConversationCapability

  // 认证能力（通用，各 Provider 按需实现）
  readonly register?: RegisterCapability
  readonly oauthLogin?: OAuthLoginCapability
  readonly tokenRefresh?: TokenRefreshCapability

  abstract readonly providerConfig?: Partial<SDKConfig>

  async healthCheck?(): Promise<boolean>

  async getAccountStatus?(): Promise<AccountStatus>

  requireCapability(capability: CapabilityType): void {
    const capMap: Record<CapabilityType, this[CapabilityType] | undefined> = {
      'text-to-text': this.textToText,
      'text-to-image': this.textToImage,
      'image-to-image': this.imageToImage,
      'text-to-video': this.textToVideo,
      'image-to-video': this.imageToVideo,
      'text-to-file': this.textToFile,
      'conversation': this.conversation,
      'register': this.register,
      'oauth-login': this.oauthLogin,
      'token-refresh': this.tokenRefresh,
    }
    if (!capMap[capability]) {
      throw new CapabilityNotSupportedError(this.info.name, capability)
    }
  }
}

export interface AccountStatus {
  valid: boolean
  email?: string
  userId?: string
  planType?: string
  status?: 'normal' | 'rate_limited' | 'deactivated'
  quota?: {
    remaining: number
    total?: number
    unknown?: boolean
    restoreAt?: string
  }
  defaultModel?: string
  limitsProgress?: Array<{
    featureName: string
    remaining: number
    limit: number
    resetAfter?: string
  }>
  raw?: Record<string, unknown>
}
```

---

## 三、Capabilities 层

### 3.1 共享类型 `capabilities/shared.ts`

```typescript
export interface ImageInput {
  data: Buffer | ArrayBuffer | string
  mimeType: string
  name?: string
}

export interface ImageItem {
  b64Json?: string
  url?: string
  revisedPrompt?: string
}

export interface ImageUsage {
  inputTextTokens: number
  inputImageTokens: number
  outputTokens: number
}

export interface TokenUsage {
  promptTokens: number
  completionTokens: number
  totalTokens: number
}

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface TextDeltaEvent {
  id: string
  delta: string
  finishReason: string | null
  usage?: TokenUsage
}

export interface Attachment {
  id: string
  name: string
  mimeType: string
  size: number
}
```

### 3.2 文生文 `capabilities/text-to-text.ts`

```typescript
import type { ChatMessage, TokenUsage, TextDeltaEvent } from './shared'

export interface TextToTextCapability {
  stream(req: TextToTextRequest): AsyncIterable<TextDeltaEvent>
  complete(req: TextToTextRequest): Promise<TextToTextResponse>
}

export interface TextToTextRequest {
  messages: ChatMessage[]
  model?: string
  stream?: boolean
  systemPrompt?: string
  temperature?: number
  maxTokens?: number
  /** 单次请求超时（毫秒），覆盖 Provider 级默认值 */
  timeoutMs?: number
}

export interface TextToTextResponse {
  id: string
  content: string
  model: string
  usage: TokenUsage
  finishReason: string
}
```

### 3.3 文生图 `capabilities/text-to-image.ts`

```typescript
import type { TaskHandle } from '../core/task'
import type { ImageItem, ImageUsage } from './shared'

export interface TextToImageCapability {
  generateStream(req: TextToImageRequest): AsyncIterable<ImageProcessEvent>
  submit(req: TextToImageRequest): Promise<TaskHandle<TextToImageResponse>>
}

export interface TextToImageRequest {
  prompt: string
  model?: string
  size?: string
  quality?: string
  n?: number
  responseFormat?: 'b64_json' | 'url'
  style?: string
  async?: boolean
  /** 单次请求超时（毫秒），覆盖 Provider 级默认值 */
  timeoutMs?: number
}

export interface TextToImageResponse {
  id: string
  images: ImageItem[]
  created: number
  model: string
  usage?: ImageUsage
}

export type ImageProcessEvent =
  | { type: 'progress'; stage: string; progress?: number; message?: string; conversationId?: string }
  | { type: 'result'; data: TextToImageResponse }
```

### 3.4 图生图 `capabilities/image-to-image.ts`

```typescript
import type { TaskHandle } from '../core/task'
import type { ImageInput, ImageItem, ImageUsage } from './shared'

export interface ImageToImageCapability {
  editStream(req: ImageToImageRequest): AsyncIterable<ImageProcessEvent>
  submit(req: ImageToImageRequest): Promise<TaskHandle<ImageToImageResponse>>
}

export interface ImageToImageRequest {
  prompt: string
  images: ImageInput[]
  model?: string
  size?: string
  quality?: string
  n?: number
  responseFormat?: 'b64_json' | 'url'
  async?: boolean
  /** 单次请求超时（毫秒），覆盖 Provider 级默认值 */
  timeoutMs?: number
}

export interface ImageToImageResponse {
  id: string
  images: ImageItem[]
  created: number
  model: string
  usage?: ImageUsage
}

export type ImageProcessEvent =
  | { type: 'progress'; stage: string; progress?: number; message?: string; conversationId?: string }
  | { type: 'result'; data: ImageToImageResponse }
```

### 3.5 文生视频 `capabilities/text-to-video.ts`

```typescript
import type { TaskHandle } from '../core/task'

export interface TextToVideoCapability {
  /** 同步生成视频（非 ChatGPT Provider 可实现） */
  generate(req: TextToVideoRequest): Promise<VideoResponse>
  /** 流式生成视频 */
  generateStream(req: TextToVideoRequest): AsyncIterable<VideoProcessEvent>
  /** 异步提交生成任务 */
  submit(req: TextToVideoRequest): Promise<TaskHandle<VideoResponse>>
}

export interface TextToVideoRequest {
  prompt: string
  model?: string
  duration?: number
  resolution?: string
  aspectRatio?: string
  fps?: number
  async?: boolean
  /** 单次请求超时（毫秒），覆盖 Provider 级默认值 */
  timeoutMs?: number
}

export interface VideoResponse {
  id: string
  videos: VideoItem[]
  created: number
  model: string
}

export interface VideoItem {
  url?: string
  data?: Buffer
  mimeType: string
  duration?: number
  resolution?: string
}

export type VideoProcessEvent =
  | { type: 'progress'; stage: string; progress?: number; message?: string; conversationId?: string }
  | { type: 'result'; data: VideoResponse }
```

### 3.6 图生视频 `capabilities/image-to-video.ts`

```typescript
import type { TaskHandle } from '../core/task'
import type { ImageInput } from './shared'

export interface ImageToVideoCapability {
  /** 同步生成视频（非 ChatGPT Provider 可实现） */
  generate(req: ImageToVideoRequest): Promise<VideoResponse>
  /** 流式生成视频 */
  generateStream(req: ImageToVideoRequest): AsyncIterable<VideoProcessEvent>
  /** 异步提交生成任务 */
  submit(req: ImageToVideoRequest): Promise<TaskHandle<VideoResponse>>
}

export interface ImageToVideoRequest {
  prompt: string
  images: ImageInput[]
  model?: string
  duration?: number
  resolution?: string
  aspectRatio?: string
  async?: boolean
  /** 单次请求超时（毫秒），覆盖 Provider 级默认值 */
  timeoutMs?: number
}

// VideoResponse / VideoProcessEvent 复用 text-to-video 定义
```

### 3.7 文生文件 `capabilities/text-to-file.ts`

```typescript
import type { TaskHandle } from '../core/task'
import type { ImageInput } from './shared'

export type FileType = 'ppt' | 'psd' | 'docx' | 'xlsx' | 'pdf' | string

export interface TextToFileCapability {
  generateStream(req: TextToFileRequest): AsyncIterable<FileProcessEvent>
  submit(req: TextToFileRequest): Promise<TaskHandle<FileResponse>>
}

export interface TextToFileRequest {
  prompt: string
  fileType: FileType
  images?: ImageInput[]
  model?: string
  options?: Record<string, unknown>
  async?: boolean
  /** 单次请求超时（毫秒），覆盖 Provider 级默认值 */
  timeoutMs?: number
}

export interface FileResponse {
  id: string
  files: FileItem[]
  model: string
}

export interface FileItem {
  data: Buffer
  name: string
  mimeType: string
  size: number
}

export type FileProcessEvent =
  | { type: 'progress'; stage: string; progress?: number; message?: string; conversationId?: string }
  | { type: 'result'; data: FileResponse }
```

### 3.8 完整对话 `capabilities/conversation.ts`

```typescript
import type { ImageInput, TokenUsage, Attachment, TextDeltaEvent } from './shared'

export interface ConversationCapability {
  chat(req: ConversationRequest): Promise<ConversationResponse>
  chatStream(req: ConversationRequest): AsyncIterable<TextDeltaEvent>
  continue(conversationId: string, message: string, options?: ConversationOptions): Promise<ConversationResponse>
  continueStream(conversationId: string, message: string, options?: ConversationOptions): AsyncIterable<TextDeltaEvent>
  getMessages(conversationId: string): Promise<ConversationMessage[]>
  deleteConversation(conversationId: string): Promise<void>
}

export interface ConversationRequest {
  message: string
  model?: string
  systemPrompt?: string
  images?: ImageInput[]
  stream?: boolean
}

export interface ConversationOptions {
  model?: string
  images?: ImageInput[]
}

export interface ConversationResponse {
  id: string
  conversationId: string
  content: string
  model: string
  usage: TokenUsage
}

export interface ConversationMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  createdAt: number
  attachments?: Attachment[]
}

// ⚠️ 会话列表分页、置顶、分类、批量管理 → 上层聚合服务实现
// ⚠️ 会话数据持久化 → 上层聚合服务实现
// SDK 只提供内存级单会话操作 + 上游原生接口调用
```

---

## 四、Auth 层（注册 & 登录，通用根目录级）

### 4.1 注册能力 `auth/register.ts`

```typescript
import type { MailProviderConfig } from './mail'

export interface RegisterCapability {
  /** 执行完整注册流程，返回账号信息 */
  register(options: RegisterOptions): Promise<RegisterResult>
}

export interface RegisterOptions {
  /** 邮箱配置（必填） */
  mail: MailProviderConfig
  /** 代理 */
  proxy?: string
  /** 自定义用户名前缀 */
  username?: string
}

export interface RegisterResult {
  email: string
  password: string
  accessToken: string
  refreshToken: string
  idToken: string
  sourceType: string
  createdAt: string
}
```

### 4.2 OAuth 登录能力 `auth/oauth-login.ts`

```typescript
export interface OAuthLoginCapability {
  /** 启动 OAuth 会话，返回授权 URL 供用户打开 */
  start(options?: OAuthStartOptions): Promise<OAuthSession>

  /** 用户完成授权后，用 callback URL/code 换 token */
  finish(sessionId: string, callback: string): Promise<OAuthTokens>
}

export interface OAuthStartOptions {
  emailHint?: string
}

export interface OAuthSession {
  sessionId: string
  authorizeUrl: string
  expiresIn: number
  redirectUriPrefix: string
}

export interface OAuthTokens {
  accessToken: string
  refreshToken: string
  idToken: string
}
```

### 4.3 密码登录能力 `auth/password-login.ts`

```typescript
export interface PasswordLoginCapability {
  login(options: PasswordLoginOptions): Promise<PasswordLoginResult>
}

export interface PasswordLoginOptions {
  email: string
  password: string
  proxy?: string
  /** OTP 验证码提供回调 — 当密码验证后需要 OTP 时调用 */
  otpCodeProvider?: () => Promise<string>
}

export interface PasswordLoginResult {
  accessToken: string
  refreshToken: string
  idToken: string
  sourceType: 'password' | 'password+otp'
  email: string
}
```

### 4.4 OTP 邮箱验证码登录能力 `auth/otp-login.ts`

```typescript
export interface OtpLoginCapability {
  loginWithOtp(options: OtpLoginOptions): Promise<OtpLoginResult>
}

export interface OtpLoginOptions {
  email: string
  /** OTP 验证码提供回调（必填） */
  otpCodeProvider: () => Promise<string>
  proxy?: string
}

export interface OtpLoginResult {
  accessToken: string
  /** 直接 OTP 登录走 chatgpt.com NextAuth 流程时可能为空 */
  refreshToken?: string
  /** 直接 OTP 登录走 chatgpt.com NextAuth 流程时可能为空 */
  idToken?: string
  sourceType: 'otp'
  email: string
}
```

### 4.5 Token 刷新能力 `auth/token-refresh.ts`

```typescript
export interface TokenRefreshCapability {
  /** 刷新 access_token */
  refresh(refreshToken: string): Promise<TokenRefreshResult>

  /** 批量刷新 */
  refreshBatch(refreshTokens: string[]): Promise<TokenRefreshResult[]>
}

export interface TokenRefreshResult {
  accessToken: string
  refreshToken?: string
  expiresIn?: number
  success: boolean
  error?: string
}
```

### 4.6 邮箱服务 `auth/mail/`

#### 基类 `auth/mail/base.ts`

```typescript
export interface Mailbox {
  provider: string
  providerRef: string
  address: string
  token?: string
  emailId?: string
  [key: string]: unknown
}

export interface MailMessage {
  provider: string
  mailbox: string
  messageId: string
  subject: string
  sender: string
  textContent: string
  htmlContent: string
  receivedAt?: Date
  raw?: unknown
}

export interface MailProviderConfig {
  type: string
  [key: string]: unknown
}

export abstract class BaseMailProvider {
  abstract readonly name: string

  /** 创建邮箱 */
  abstract createMailbox(username?: string): Promise<Mailbox>

  /** 获取最新邮件 */
  abstract fetchLatestMessage(mailbox: Mailbox): Promise<MailMessage | null>

  /** 等待验证码 */
  async waitForCode(mailbox: Mailbox, timeoutMs: number = 30000, intervalMs: number = 2000): Promise<string | null> {
    const deadline = Date.now() + timeoutMs
    while (Date.now() < deadline) {
      const message = await this.fetchLatestMessage(mailbox)
      if (message) {
        const code = this.extractCode(message)
        if (code) return code
      }
      await new Promise(r => setTimeout(r, intervalMs))
    }
    return null
  }

  /** 从邮件内容提取验证码 */
  protected extractCode(message: MailMessage): string | null {
    const content = `${message.subject}\n${message.textContent}\n${message.htmlContent}`.trim()
    if (!content) return null
    // 6 位数字验证码
    const match = content.match(/\b(\d{6})\b/)
    return match ? match[1] : null
  }

  /** 关闭连接 */
  close(): void {}
}
```

#### 邮箱 Provider 工厂 `auth/mail/index.ts`

```typescript
import type { MailProviderConfig } from './base'
import { BaseMailProvider } from './base'
import { CloudflareTempMailProvider } from './cloudflare'
import { DDGMailProvider } from './ddg'
import { CloudMailGenProvider } from './cloudmail-gen'
import { TempMailLolProvider } from './tempmail-lol'
import { DuckMailProvider } from './duck-mail'
import { GptMailProvider } from './gpt-mail'
import { MoEmailProvider } from './mo-email'
import { InbucketMailProvider } from './inbucket'
import { YydsMailProvider } from './yyds-mail'

export function createMailProvider(config: MailProviderConfig): BaseMailProvider {
  switch (config.type) {
    case 'cloudflare_temp_email':
      return new CloudflareTempMailProvider(config)
    case 'ddg_mail':
      return new DDGMailProvider(config)
    case 'cloudmail_gen':
      return new CloudMailGenProvider(config)
    case 'tempmail_lol':
      return new TempMailLolProvider(config)
    case 'duckmail':
      return new DuckMailProvider(config)
    case 'gptmail':
      return new GptMailProvider(config)
    case 'moemail':
      return new MoEmailProvider(config)
    case 'inbucket':
      return new InbucketMailProvider(config)
    case 'yyds_mail':
      return new YydsMailProvider(config)
    default:
      throw new MailProviderError({
        message: `不支持的邮箱 Provider: ${config.type}`,
        mailProvider: config.type,
      })
  }
}

export type {
  MailProviderConfig,
  Mailbox,
  MailMessage,
} from './base'

// 各 Provider 配置类型
export type CloudflareTempMailConfig = {
  type: 'cloudflare_temp_email'
  apiBase: string
  adminPassword: string
  domain?: string[]
}

export type DDGMailConfig = {
  type: 'ddg_mail'
  ddgToken: string
  cfInboxJwt: string
  cfApiBase?: string
  cfAdminPassword?: string
  cfDomain?: string[]
}

export type CloudMailGenConfig = {
  type: 'cloudmail_gen'
  apiBase: string
  adminEmail: string
  adminPassword: string
  domain?: string[]
}

export type TempMailLolConfig = {
  type: 'tempmail_lol'
  apiKey?: string
  domain?: string[]
}

export type DuckMailConfig = {
  type: 'duckmail'
  apiKey: string
  defaultDomain?: string
}

export type GptMailConfig = {
  type: 'gptmail'
  apiKey: string
  defaultDomain?: string
}

export type MoEmailConfig = {
  type: 'moemail'
  apiBase: string
  apiKey: string
  domain?: string[]
  expiryTime?: number
}

export type InbucketConfig = {
  type: 'inbucket'
  apiBase: string
  domain?: string[]
  randomSubdomain?: boolean
}

export type YydsMailConfig = {
  type: 'yyds_mail'
  apiBase?: string
  apiKey: string
  domain?: string[]
  subdomain?: string
  wildcard?: boolean
}
```

---

## 五、Providers 层

### 5.1 ChatGPT Provider 完整结构

```
src/providers/chatgpt/
├── index.ts                             # 导出 + 注册
├── chatgpt-provider.ts                  # ChatGPTProvider 实现
├── client.ts                            # 底层 HTTP 客户端（单账号）
├── types.ts                             # ChatGPT 专属类型
│
├── capabilities/                        # 适配 SDK 能力接口
│   ├── text-to-text.ts                  # ChatGPTTextToText
│   ├── text-to-image.ts                 # ChatGPTTextToImage
│   ├── image-to-image.ts                # ChatGPTImageToImage
│   ├── text-to-file.ts                  # ChatGPTTextToFile (PPT/PSD)
│   └── conversation.ts                  # ChatGPTConversation
│
├── auth/                                # ChatGPT 认证实现（实现通用接口）
│   ├── register.ts                      # ChatGPTRegister
│   ├── oauth-login.ts                   # ChatGPTOAuthLogin
│   ├── password-login.ts                # ChatGPTPasswordLogin
│   ├── otp-login.ts                     # ChatGPTOtpLogin
│   └── token-refresh.ts                # ChatGPTTokenRefresh
│
├── api/                                 # 底层原生 API 调用
│   ├── conversation.ts                  # /backend-api/conversation
│   ├── image.ts                         # 图片生成全链路
│   ├── codex.ts                         # /backend-api/codex/responses
│   ├── search.ts                        # /backend-api/f/conversation (search)
│   ├── models.ts                        # /backend-api/models
│   ├── account.ts                       # /backend-api/me + accounts + init
│   └── files.ts                         # /backend-api/files 上传/下载
│
├── sentinel/                            # Sentinel 认证（ChatGPT 专属）
│   ├── sentinel.ts                      # sentinel token + PoW
│   ├── turnstile.ts                     # Turnstile（外部注入 solver）
│   └── fingerprint.ts                   # 浏览器指纹构建
│
├── protocol/                            # 协议解析（纯报文转换，抗变更）
│   ├── sse-parser.ts                    # SSE 流解析
│   ├── state-tracker.ts                 # 对话状态追踪
│   ├── message-transform.ts             # OpenAI ↔ Web 消息转换
│   └── text-patch.ts                    # 增量文本 patch
│
└── utils/                               # 常量/正则集中托管
    ├── constants.ts                     # 路径、版本号、模型映射、默认 Header
    └── regex.ts                         # file_id/sediment/asset_pointer 正则
```

### 5.2 ChatGPT Provider 实现

```typescript
// providers/chatgpt/chatgpt-provider.ts
import { BaseProvider, type ProviderInfo, type CapabilityType, type AccountStatus } from '../../core/base-provider'
import type { SDKConfig } from '../../core/config'
import { ChatGPTClient } from './client'
import { ChatGPTTextToText } from './capabilities/text-to-text'
import { ChatGPTTextToImage } from './capabilities/text-to-image'
import { ChatGPTImageToImage } from './capabilities/image-to-image'
import { ChatGPTTextToFile } from './capabilities/text-to-file'
import { ChatGPTConversation } from './capabilities/conversation'
import { ChatGPTRegister } from './auth/register'
import { ChatGPTOAuthLogin } from './auth/oauth-login'
import { ChatGPTTokenRefresh } from './auth/token-refresh'

export interface ChatGPTProviderOptions {
  accessToken?: string
  baseUrl?: string
  proxy?: string
  fingerprint?: Partial<Fingerprint>
  turnstileSolver?: TurnstileSolver
  config?: Partial<SDKConfig>
}

export class ChatGPTProvider extends BaseProvider {
  readonly info: ProviderInfo = {
    name: 'chatgpt',
    displayName: 'ChatGPT Web',
    supportedCapabilities: [
      'text-to-text',
      'text-to-image',
      'image-to-image',
      'text-to-file',
      'conversation',
      'register',
      'oauth-login',
      'token-refresh',
    ] as CapabilityType[],
  }

  readonly providerConfig?: Partial<SDKConfig>

  // 生成能力
  readonly textToText: ChatGPTTextToText
  readonly textToImage: ChatGPTTextToImage
  readonly imageToImage: ChatGPTImageToImage
  readonly textToFile: ChatGPTTextToFile
  readonly conversation: ChatGPTConversation

  // 认证能力（实现通用接口）
  readonly register: ChatGPTRegister
  readonly oauthLogin: ChatGPTOAuthLogin
  readonly tokenRefresh: ChatGPTTokenRefresh

  // 不支持
  readonly textToVideo?: undefined
  readonly imageToVideo?: undefined

  private readonly client: ChatGPTClient

  constructor(options: ChatGPTProviderOptions) {
    super()
    this.providerConfig = options.config
    this.client = new ChatGPTClient(options)
    this.textToText = new ChatGPTTextToText(this.client)
    this.textToImage = new ChatGPTTextToImage(this.client)
    this.imageToImage = new ChatGPTImageToImage(this.client)
    this.textToFile = new ChatGPTTextToFile(this.client)
    this.conversation = new ChatGPTConversation(this.client)
    this.register = new ChatGPTRegister()
    this.oauthLogin = new ChatGPTOAuthLogin()
    this.tokenRefresh = new ChatGPTTokenRefresh(this.client)
  }

  async healthCheck(): Promise<boolean> {
    try { await this.getAccountStatus(); return true } catch { return false }
  }

  async getAccountStatus(): Promise<AccountStatus> {
    return this.client.getAccountStatus()
  }
}
```

### 5.3 RunningHub Provider 完整结构

```
src/providers/runninghub/
├── index.ts                             # RunningHubProvider 主类 + 导出
├── types.ts                             # RunningHub 专属类型定义
├── client.ts                            # HTTP 客户端（日志 + 认证）
├── constants.ts                         # API 路径 + 126+ 模型注册表
│
├── capabilities/                        # 适配 SDK 能力接口
│   ├── text-to-video.ts                 # 文生视频 (全能视频S/V3.1等)
│   ├── image-to-video.ts                # 图生视频 (Vidu/可灵/海螺等)
│   ├── text-to-image.ts                 # 文生图 (Seedream/悠船/FLUX等)
│   ├── image-to-image.ts                # 图生图
│   ├── text-to-audio.ts                 # 文生音频/TTS (MiniMax)
│   └── text-to-music.ts                 # 文生音乐 (Suno)
│
├── modules/                             # 功能模块
│   ├── account.ts                       # 账户信息/余额/队列
│   ├── model.ts                         # 标准模型 API (list/run/price)
│   ├── ai-app.ts                        # AI 应用 (run/demo/models)
│   ├── comfyui.ts                       # ComfyUI 工作流 (run/json/cancel)
│   ├── upload.ts                        # 文件上传
│   ├── lora.ts                          # LoRA 上传
│   ├── workflow.ts                      # 工作流价格预估
│   ├── webhook.ts                       # Webhook 管理
│   └── search.ts                        # 搜索/浏览 (Cookie 模拟)
│
└── auth/
    └── api-key-auth.ts                  # API Key 认证 (预留 OAuth)
```

### 5.4 RunningHub Provider 实现

```typescript
// providers/runninghub/index.ts
import { BaseProvider, type ProviderInfo, type CapabilityType } from '../../core/base-provider'
import { createLogger } from '../../core/logger'
import { RHClient } from './client'
import { RHModel } from './modules/model'
import { RHImageToVideo } from './capabilities/image-to-video'
import { RHTextToVideo } from './capabilities/text-to-video'
import { RHTextToImage } from './capabilities/text-to-image'
import { RHImageToImage } from './capabilities/image-to-image'

export class RunningHubProvider extends BaseProvider {
  readonly info: ProviderInfo = {
    name: 'runninghub',
    displayName: 'RunningHub',
    supportedCapabilities: ['text-to-video', 'image-to-video', 'text-to-image', 'image-to-image'],
  }

  // SDK 标准能力
  readonly textToVideo: RHTextToVideo
  readonly imageToVideo: RHImageToVideo
  readonly textToImage: RHTextToImage
  readonly imageToImage: RHImageToImage

  // 扩展能力 (非标准 SDK 接口)
  readonly textToAudio: RHTextToAudio
  readonly textToMusic: RHTextToMusic

  // 功能模块
  readonly account: RHAccount
  readonly model: RHModel
  readonly aiApp: RHAIApp
  readonly comfyui: RHComfyUI
  readonly upload: RHUpload
  readonly lora: RHLora
  readonly workflow: RHWorkflow
  readonly webhook: RHWebhook
  readonly search: RHSearch
  readonly auth: RHAuth

  constructor(options: RunningHubProviderOptions) {
    super()
    this.client = new RHClient(options)
    this.model = new RHModel(this.client)
    this.textToVideo = new RHTextToVideo(this.client, this.model)
    this.imageToVideo = new RHImageToVideo(this.client, this.model)
    // ... 初始化其他能力
  }
}
```

### 5.5 能力 → Provider 支持矩阵

| 能力 | ChatGPT | OpenAI | Claude | Gemini | Kling | Runway | RunningHub |
|------|---------|--------|--------|--------|-------|--------|------------|
| 文生文 | ✅ | ✅ | ✅ | ✅ | - | - | - |
| 文生图 | ✅ | ✅ | - | ✅ | - | - | ✅ |
| 图生图 | ✅ | ✅ | - | ✅ | - | - | ✅ |
| 文生视频 | - | - | - | ✅ | ✅ | ✅ | ✅ |
| 图生视频 | - | - | - | ✅ | ✅ | ✅ | ✅ |
| 文生文件 | ✅ | - | - | - | - | - | - |
| 完整对话 | ✅ | - | - | - | - | - | - |
| 注册 | ✅ | - | - | - | - | - | - |
| OAuth 登录 | ✅ | ✅ | - | - | - | - | - |
| 密码登录 | ✅ | - | - | - | - | - | - |
| OTP 登录 | ✅ | - | - | - | - | - | - |
| Token 刷新 | ✅ | ✅ | - | - | - | - | - |

> **RunningHub 扩展能力**: 文生音频/TTS (MiniMax)、文生音乐 (Suno)、ComfyUI 工作流、AI 应用、搜索/浏览、LoRA 上传等

---

## 六、SDK 主类

```typescript
// sdk.ts
import { mergeConfig, DEFAULT_CONFIG, type SDKConfig } from './core/config'
import { EventEmitter, type SDKEvents } from './core/emitter'
import { BaseProvider, type ProviderInfo, type CapabilityType } from './core/base-provider'
import { AISDKError } from './core/errors'
import { loggingMiddleware, errorNormalizeMiddleware, type Middleware } from './core/middleware'
import { ChatGPTProvider, type ChatGPTProviderConfig } from './providers/chatgpt'

/** Provider 配置类型映射 */
export interface ProviderConfigs {
  chatgpt?: ChatGPTProviderConfig
  openai?: Record<string, unknown>
  kling?: Record<string, unknown>
}

/** AI SDK 主类 - 多厂商AI能力聚合 */
export class AISDK extends EventEmitter<SDKEvents> {
  private config: SDKConfig
  private providers = new Map<string, BaseProvider>()
  private middlewares: Middleware[]

  constructor(options?: {
    config?: Partial<SDKConfig>
    providers?: ProviderConfigs
    middlewares?: Middleware[]
  }) {
    super()
    this.config = mergeConfig(DEFAULT_CONFIG, options?.config)

    // 初始化中间件
    this.middlewares = [
      errorNormalizeMiddleware(),
      ...(options?.middlewares ?? []),
    ]
    if (this.config.logHandler) {
      this.middlewares.push(loggingMiddleware())
    }

    // 初始化 Provider
    if (options?.providers?.chatgpt) {
      this.addProvider('chatgpt', new ChatGPTProvider(options.providers.chatgpt))
    }
  }

  /** 获取 SDK 配置 */
  getConfig(): SDKConfig { return { ...this.config } }

  /** 更新 SDK 配置 */
  updateConfig(partial: Partial<SDKConfig>): void {
    this.config = mergeConfig(this.config, partial)
  }

  /** 注册 Provider */
  addProvider(name: string, provider: BaseProvider): void {
    this.providers.set(name, provider)
  }

  /** 获取 Provider */
  getProvider<T extends BaseProvider = BaseProvider>(name: string): T {
    const provider = this.providers.get(name)
    if (!provider) throw new AISDKError({ message: `Provider "${name}" 未注册`, code: 'PROVIDER_NOT_FOUND' })
    return provider as T
  }

  /** 获取 ChatGPT Provider（快捷方法） */
  get chatgpt(): ChatGPTProvider {
    return this.getProvider<ChatGPTProvider>('chatgpt')
  }

  /** 列出所有已注册的 Provider */
  listProviders(): Array<ProviderInfo & { name: string }> {
    return Array.from(this.providers.entries()).map(([name, provider]) => ({
      ...provider.info,
      name,
    }))
  }

  /** 列出所有能力 */
  listCapabilities(): Array<{ provider: string; capability: CapabilityType }> {
    const result: Array<{ provider: string; capability: CapabilityType }> = []
    for (const [name, provider] of this.providers) {
      for (const cap of provider.info.supportedCapabilities) {
        result.push({ provider: name, capability: cap })
      }
    }
    return result
  }

  /** 健康检查所有 Provider */
  async healthCheck(): Promise<Record<string, boolean>> {
    const results: Record<string, boolean> = {}
    for (const [name, provider] of this.providers) {
      try {
        results[name] = provider.healthCheck ? await provider.healthCheck() : true
      } catch {
        results[name] = false
      }
    }
    return results
  }
}
```

---

## 七、Utils 层

### 7.1 文件处理 `utils/file.ts`

```typescript
import { FileValidationError } from '../core/errors'

const DEFAULT_MAX_IMAGE_SIZE = 20 * 1024 * 1024
const DEFAULT_MAX_FILE_SIZE = 50 * 1024 * 1024
const DEFAULT_ALLOWED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif']

export function toBuffer(input: Buffer | ArrayBuffer | string): Buffer {
  if (Buffer.isBuffer(input)) return input
  if (input instanceof ArrayBuffer) return Buffer.from(input)
  return base64ToBuffer(input)
}

export function base64ToBuffer(b64: string): Buffer {
  const payload = b64.includes(',') ? b64.split(',')[1] : b64
  return Buffer.from(payload, 'base64')
}

export function bufferToBase64(buf: Buffer): string {
  return buf.toString('base64')
}

export function validateImage(
  input: ImageInput,
  options?: { maxSize?: number; allowedTypes?: string[] },
): void {
  const maxSize = options?.maxSize ?? DEFAULT_MAX_IMAGE_SIZE
  const allowedTypes = options?.allowedTypes ?? DEFAULT_ALLOWED_IMAGE_TYPES
  if (!allowedTypes.includes(input.mimeType)) {
    throw new FileValidationError({
      message: `不支持的图片格式: ${input.mimeType}，允许: ${allowedTypes.join(', ')}`,
    })
  }
  const buf = toBuffer(input.data)
  if (buf.length > maxSize) {
    throw new FileValidationError({
      message: `图片大小 ${buf.length} 超过限制 ${maxSize}`,
    })
  }
}

export function validateFile(
  data: Buffer,
  mimeType: string,
  options?: { maxSize?: number; allowedTypes?: string[] },
): void {
  const maxSize = options?.maxSize ?? DEFAULT_MAX_FILE_SIZE
  const allowedTypes = options?.allowedTypes
  if (allowedTypes && !allowedTypes.includes(mimeType)) {
    throw new FileValidationError({ message: `不支持的文件格式: ${mimeType}` })
  }
  if (data.length > maxSize) {
    throw new FileValidationError({ message: `文件大小 ${data.length} 超过限制 ${maxSize}` })
  }
}
```

### 7.2 并发控制 `utils/concurrency.ts`

```typescript
export function pLimit(concurrency: number) {
  let activeCount = 0
  const queue: Array<() => void> = []

  function next() {
    if (queue.length > 0 && activeCount < concurrency) {
      activeCount++
      queue.shift()!()
    }
  }

  function run<T>(fn: () => Promise<T>): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      const execute = async () => {
        try { resolve(await fn()) }
        catch (error) { reject(error) }
        finally { activeCount--; next() }
      }
      queue.push(execute)
      next()
    })
  }

  return { run }
}

export async function pMap<T, R>(
  items: T[],
  fn: (item: T, index: number) => Promise<R>,
  concurrency: number = 3,
): Promise<R[]> {
  const limit = pLimit(concurrency)
  return Promise.all(items.map((item, index) => limit.run(() => fn(item, index))))
}
```

---

## 八、package.json 按需加载配置

```json
{
  "name": "ai-sdk",
  "version": "0.1.0",
  "type": "module",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js"
    },
    "./core": {
      "types": "./dist/core/index.d.ts",
      "import": "./dist/core/index.js"
    },
    "./capabilities": {
      "types": "./dist/capabilities/index.d.ts",
      "import": "./dist/capabilities/index.js"
    },
    "./auth": {
      "types": "./dist/auth/index.d.ts",
      "import": "./dist/auth/index.js"
    },
    "./auth/mail": {
      "types": "./dist/auth/mail/index.d.ts",
      "import": "./dist/auth/mail/index.js"
    },
    "./providers/chatgpt": {
      "types": "./dist/providers/chatgpt/index.d.ts",
      "import": "./dist/providers/chatgpt/index.js"
    },
    "./providers/openai": {
      "types": "./dist/providers/openai/index.d.ts",
      "import": "./dist/providers/openai/index.js"
    },
    "./providers/kling": {
      "types": "./dist/providers/kling/index.d.ts",
      "import": "./dist/providers/kling/index.js"
    }
  },
  "files": ["dist"],
  "sideEffects": false,
  "devDependencies": {
    "typescript": "^5.5",
    "vitest": "^2.0"
  }
}
```

---

## 九、使用示例

```typescript
import { AISDK } from 'ai-sdk'

const sdk = new AISDK({
  providers: {
    chatgpt: {
      accessToken: 'xxx',
      proxy: 'http://127.0.0.1:7897',
      logHandler: (level, message, meta) => {
        console.log(`[${level}] ${message}`, meta)
      },
      logLevel: 'debug',
    },
  },
})

// ─── 通过 Provider 直接访问能力 ─────────────────────────

const provider = sdk.chatgpt

// 文生文（流式）
for await (const e of provider.textToText.stream({
  messages: [{ role: 'user', content: 'Hello' }],
  model: 'auto',
})) {
  if (e.delta) process.stdout.write(e.delta)
  if (e.finishReason === 'stop') console.log('\n[完成]')
}

// 文生图（流式，ChatGPT 仅支持流式）
for await (const event of provider.textToImage.generateStream({
  prompt: 'a cat', model: 'gpt-image-2', size: '1024x1024',
})) {
  if (event.type === 'progress') {
    console.log(`[${event.stage}] ${event.message}`)
    // event.conversationId 可用于回溯完整会话
  }
  if (event.type === 'result') {
    // event.data.images — 图片数组，每项包含 b64Json
  }
}

// 图生图（流式）
for await (const event of provider.imageToImage.editStream({
  prompt: 'make it watercolor style',
  images: [{ data: imageBuffer, mimeType: 'image/png' }],
})) {
  if (event.type === 'progress') {
    console.log(`[${event.stage}] ${event.message}`)
  }
  if (event.type === 'result') {
    // event.data.images — 编辑后的图片数组
  }
}

// 文生文件（PPT，流式）
for await (const event of provider.textToFile.generateStream({
  prompt: '产品介绍PPT，5页',
  fileType: 'ppt',
})) {
  if (event.type === 'progress') {
    console.log(`[${event.stage}] ${event.message}`)
  }
  if (event.type === 'result') {
    // event.data.files — 文件数组，每项包含 data(Buffer)、name、mimeType、size
  }
}

// 完整对话
const conv = await provider.conversation.chat({
  message: '你好', model: 'gpt-4o',
})

// ─── 认证能力 ─────────────────────────

// 自动注册
const account = await provider.register.register({
  email: 'user@example.com',
  waitForCode: async () => {
    // 调用者负责从邮箱中获取验证码
    return '123456'
  },
})
console.log(account.email, account.accessToken)

// OAuth 登录
const session = await provider.oauthLogin.start({ emailHint: 'user@example.com' })
console.log('请在浏览器打开:', session.authorizeUrl)
const tokens = await provider.oauthLogin.complete(session.sessionId, callbackUrl)

// Token 刷新
const refreshed = await provider.tokenRefresh.refresh('refresh_token_xxx')

// 账号状态
const status = await provider.getAccountStatus()

// ─── SDK 管理 ─────────────────────────

// 列出所有 Provider
sdk.listProviders()

// 列出所有能力
sdk.listCapabilities()

// 健康检查
const healthResults = await sdk.healthCheck()
```

---

## 十、核心设计原则

| 原则 | 说明 |
|------|------|
| **能力接口统一** | `capabilities/` 定义生成能力接口，`auth/` 定义认证能力接口，全厂商对齐 |
| **注册登录通用** | 注册、OAuth 登录、Token 刷新为根目录级通用能力，各 Provider 按需实现 |
| **厂商三层隔离** | `capabilities`（适配层）→ `api`（原生调用）→ `protocol`（协议解析） |
| **邮箱服务解耦** | 邮箱 Provider 独立于注册流程，工厂模式创建，可扩展 |
| **数据持久化外移** | 会话存储、账号池、全局队列、全局限流 → 上层聚合服务 |
| **零文件操作** | SDK 不引用 `fs` 模块，所有数据以 Buffer/base64 返回，由调用者决定存储方式 |
| **单账号内收** | Token、指纹、鉴权、单账号状态检测 → SDK/Provider 内部 |
| **逆向接口设防** | 常量托管、协议隔离、人机验证外部注入、网络容错增强 |
| **空能力安全校验** | 调用前 `requireCapability()` 检查，TS 类型守卫 |
| **异步任务统一** | 短时同步 + 长时异步 `TaskHandle`，统一生命周期 |
| **中间件标准化** | 日志/重试/异常统一拦截，请求上下文全链路追踪 |
| **配置三层覆盖** | 全局默认 → Provider 实例 → 单次请求入参 |
| **日志可观测** | `logHandler` + `logLevel`，调用者可接收 SDK 内部操作日志（含脱敏请求头） |
| **按需加载** | `exports` 子路径 + Tree-Shaking，不引入未使用的 Provider |

---

## 十一、落地顺序

### 第一阶段（上线前必须完成）

1. 异步任务体系（`core/task.ts`）
2. 中间件（日志/重试/异常）
3. 空能力校验（`requireCapability`）
4. 二进制文件工具（`utils/file.ts`）
5. 账号状态错误加固
6. 注册 + OAuth 登录 + Token 刷新通用接口
7. 邮箱服务基类 + 至少 2 个 Provider 实现

### 第二阶段（迭代优化）

1. 全局配置体系
2. 并发规范
3. 会话管理分层
4. 按需导出 / 发包配置
5. 事件订阅增强
6. 剩余邮箱 Provider 实现

### 第三阶段（长期维护）

1. 单元测试
2. 文档完善
3. 缓存中间件
4. 国际化预留

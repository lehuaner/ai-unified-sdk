# 新增 Provider 指南

本指南面向需要为 ai-unified-sdk 接入新 AI 服务商（Provider）的开发者。文档覆盖从目录结构到注册接入的全流程，并明确标注项目已提供的基础设施，避免重复造轮子。

---

## 架构总览

```
src/
├── core/           基础设施层（零外部依赖，不感知任何具体 Provider）
├── capabilities/   能力接口层（只定义"能做什么"的契约，不实现）
├── auth/           认证能力接口层（纯类型，零 import）
├── routing/        跨 Provider 路由层（统一入口，内部路由到不同 Provider）
├── providers/      具体实现层（每个 Provider 一个子目录，可含子 Provider 和领域服务）
├── utils/          纯工具函数（SSE 解析、重试、并发、base64、HTTP 客户端等）
├── browser/        浏览器池基础设施（BrowserPool、BrowserWrapper、反检测脚本，可选）
├── sdk.ts          装配层（组装 Provider，暴露快捷属性）
└── index.ts        公共导出入口
```

> **注意**：验证码、反爬等 Provider 专属领域服务不作为顶层目录，而是放在对应 Provider 内部（如 `providers/bytedance/captcha/`、`providers/chatgpt/utils/sentinel.ts`）。同样，同一厂商的多个产品（如字节的即梦、Pippit、小云雀）作为子 Provider 放在厂商目录下（`providers/bytedance/pippit/`、`providers/bytedance/xyq/`），不独立为顶层 Provider。

**依赖方向单向无环**：`core` ← `capabilities`/`auth` ← `routing` ← `providers` ← `sdk.ts` ← `index.ts`。新 Provider 的代码只能向上依赖，不可反向引用。

---

## 已有基础设施

以下基础设施由 `core/` 和 `utils/` 提供，新 Provider 应直接复用，不要自行实现等价物。

### 错误体系（`core/errors.ts`）

所有抛错必须是 `AISDKError` 或其子类。`errorNormalizeMiddleware` 会兜底将非 SDK 错误包装为 `AISDKError`，但主动抛出标准错误能携带更精确的 `code`、`provider`、`capability` 字段。

| 错误类 | code | 用途 |
|--------|------|------|
| `AISDKError` | 自定义 | 基类，构造参数 `{ message, code, provider?, capability?, traceId?, cause? }` |
| `AuthenticationError` | `AUTH_<TYPE>` | 认证失败，`authType` 有 14 种枚举（`token_expired`、`token_revoked`、`captcha_required`、`account_banned`、`refresh_failed`、`password_login_failed`、`authorize_error`、`authorize_failed`、`unsupported_region`、`invalid_password`、`invalid_state`、`need_verification_code`、`no_auth_code`、`token_exchange_failed`） |
| `NetworkError` | `NETWORK_TEMPORARY` / `NETWORK_PERMANENT` | 网络错误，`retryable` 字段标记是否可重试 |
| `ContentPolicyError` | `CONTENT_POLICY_VIOLATION` | 内容策略拦截 |
| `TaskError` | 自定义 | 任务相关错误，携带 `taskId`、`taskStatus` |
| `InvalidRequestError` | `INVALID_REQUEST` | 请求参数校验失败 |
| `FileValidationError` | `FILE_VALIDATION_ERROR` | 文件/图片校验失败 |
| `RegisterError` | `REGISTER_ERROR` | 注册流程错误，携带 `stage` |
| `OAuthLoginError` | `OAUTH_LOGIN_ERROR` | OAuth 登录错误 |
| `PollTimeoutError` | `POLL_TIMEOUT` | 轮询超时，携带最后一次 conversation JSON |
| `TaskCompletedNoResultError` | `TASK_COMPLETED_NO_RESULT` | 任务完成但未产出预期结果 |

```typescript
import { NetworkError, AuthenticationError } from '../../core/errors.js'

// 网络错误示例
throw new NetworkError({
  message: '请求失败 (HTTP 500)',
  retryable: status >= 500,
  provider: 'your-provider',
  cause: originalError,
})

// 认证错误示例
throw new AuthenticationError({
  message: 'Token 已过期',
  authType: 'token_expired',
  provider: 'your-provider',
})
```

### 任务句柄（`core/task.ts`）

`TaskHandle<T>` 是异步任务的统一抽象。**不要手写 `meta` + `getStatus`/`cancel`/`wait`/`retry`**，使用 `createTaskHandle` 工厂函数：

```typescript
import { createTaskHandle, type TaskHandle } from '../../core/task.js'

async submit(req: SomeRequest): Promise<TaskHandle<SomeResponse>> {
  return createTaskHandle({
    taskId: newUuid(),
    type: 'image-generation',        // 与 CapabilityType 一致
    provider: 'your-provider',
    run: () => this.generate(req),   // 必需：执行任务并返回结果
    // 以下可选：
    queryStatus: () => fetchRemoteStatus(taskId),
    cancelFn: () => cancelRemoteTask(taskId),
    retryFn: () => this.submit(req),
  })
}
```

`createTaskHandle` 内部已处理：状态流转（pending → processing → success/failed/cancelled）、超时（`wait(timeoutMs)` 用 `Promise.race`）、取消标记、重试不支持时抛 `TASK_RETRY_NOT_SUPPORTED`。

### 日志（`core/logger.ts`）

```typescript
import { createLogger, type Logger } from '../../core/logger.js'

const logger = createLogger({
  logHandler: options.logHandler,     // 透传用户的日志处理器
  logLevel: options.logLevel,         // 'debug' | 'info' | 'warn' | 'error' | 'silent'
  environment: options.environment,   // 'production' | 'development'
})

// 使用
logger.log('info', '任务已提交', { taskId, model })
logger.log('error', '请求失败', { status, message })
```

生产环境下，`conversation` 等 meta 字段会自动脱敏（只保留 keys）。低于当前级别日志不会输出。

### 配置（`core/config.ts`）

`SDKConfig` 提供全局默认值，`mergeConfig(base, ...overrides)` 支持三层覆盖：

| 字段 | 默认值 | 说明 |
|------|--------|------|
| `timeout` | `30000` | 请求超时（毫秒） |
| `maxRetries` | `3` | 最大重试次数 |
| `retryDelay` | `1000` | 重试间隔（毫秒） |
| `sseReconnectAttempts` | `2` | SSE 重连次数 |
| `sseReconnectDelay` | `2000` | SSE 重连延迟（毫秒） |
| `maxConcurrency` | `3` | 最大并发数 |
| `maxContextLength` | `128000` | 最大上下文长度（tokens） |
| `maxImageSize` | `20MB` | 图片大小上限 |
| `maxFileSize` | `50MB` | 文件大小上限 |
| `allowedImageTypes` | png/jpeg/webp/gif | 允许的图片 MIME |
| `allowedFileTypes` | pdf/pptx/xlsx/docx/psd/zip | 允许的文件 MIME |
| `cacheEnabled` | `false` | 是否启用缓存 |
| `cacheTTL` | `60` | 缓存过期时间（秒） |

### 事件系统（`core/emitter.ts`）

`BaseProvider` 继承 `EventEmitter<SDKEvents>`，可直接 `this.emit('provider:error', { provider, error })`。`AISDK` 和各路由器已在关键路径自动触发以下事件，用户通过 `sdk.on(event, handler)` 订阅：

| 事件 | 数据 | 触发位置 |
|------|------|------|
| `task:created` | `{ taskId, provider, type }` | 路由器 `submit()` 返回 TaskHandle 时 |
| `request:start` | `{ traceId, provider, capability }` | 路由器 `generate()` / `generateStream()` 开始时 |
| `request:end` | `{ traceId, duration }` | 路由器 `generate()` / `generateStream()` 完成时 |
| `provider:error` | `{ provider, error }` | 路由器捕获异常时 |
| `browser:launched` | `{ instanceCount }` | `sdk.browserPool` 首次初始化时 |
| `browser:closed` | `{ remaining }` | `sdk.close()` 关闭浏览器池时 |

Provider 内部可在认证状态变化、任务进度更新等场景主动 `this.emit()` 触发事件。完整事件类型定义见 `src/core/emitter.ts`。

### HTTP 客户端（`utils/http-client.ts`）

```typescript
import { HttpClient } from '../../utils/http-client.js'

const client = new HttpClient({
  proxy: 'http://...',
  defaultHeaders: { 'Authorization': `Bearer ${apiKey}` },
  timeout: 300000,
})

const resp = await client.bareRequest(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload),
})
```

`HttpClient` 支持代理、默认头、超时。参考 RunningHub 的 `RHClient`：用两个实例区分带认证（调 API）和不带认证（下载文件、预签名上传）。

### SSE 解析（`utils/sse.ts`）

```typescript
import { parseSSEStream, iterSSEPayloads } from '../../utils/sse.js'

// 从 ReadableStream 解析 SSE 事件
for await (const event of parseSSEStream(responseBody)) {
  console.log(event.event, event.data)
}
```

### 其他工具

| 工具 | 文件 | 用途 |
|------|------|------|
| `newUuid()` | `utils/uuid.ts` | 生成 UUID |
| `retry(fn, opts)` | `utils/retry.ts` | 指数退避重试 |
| `pLimit(n)` / `pMap(items, fn, n)` | `utils/concurrency.ts` | 并发控制 |
| `base64ToBuffer` / `bufferToBase64` | `utils/base64.ts` | Base64 编解码 |
| `validateImage` / `validateFile` | `utils/file.ts` | 文件校验（基于 SDKConfig 的大小/类型限制） |

### 反重复基础设施（必须复用）

以下工具和基类用于消除跨 Provider 的重复代码。**新 Provider 必须复用这些设施，禁止自行实现等价逻辑。**

#### 通用轮询 — `utils/poll.ts`

异步生成类任务（图像/视频/音频/文件生成）需要轮询远端状态。**禁止手写 `while + setTimeout + 状态判断` 循环**，必须使用 `pollUntil` 或 `pollUntilStream`：

```typescript
import { pollUntil, pollUntilStream } from '../../utils/poll.js'

// 同步轮询
const { result, waitedSecs } = await pollUntil(
  () => client.getTaskStatus(taskId),
  {
    interval: 3000,           // 轮询间隔（毫秒）
    timeout: 300000,          // 最大超时（毫秒）
    isSuccess: (s) => s.status === 'SUCCESS',
    isFailed: (s) => s.status === 'FAILED' ? new AISDKError({ message: '任务失败', provider: 'your-provider' }) : false,
    onPoll: (s, elapsed) => logger.log('debug', '轮询中', { elapsed }),
  },
)

// 流式轮询（用于 generateStream）
for await (const { data, progress, isFinal } of pollUntilStream(
  () => client.getTaskStatus(taskId),
  { interval: 3000, timeout: 300000, isSuccess: (s) => s.status === 'SUCCESS' },
)) {
  if (isFinal) { yield { type: 'result', data }; return }
  yield { type: 'progress', stage: 'generating', progress }
}
```

#### HTTP 错误包装 — `utils/http-error.ts`

HTTP 请求的 try/catch + AISDKError 透传 + NetworkError 转换模式已封装为 `safeRequest`。**禁止在每个方法中手写 `if (error instanceof AISDKError) throw error; throw new NetworkError(...)` 模板**：

```typescript
import { safeRequest } from '../../utils/http-error.js'

async post<T>(path: string, body: Record<string, unknown>): Promise<T> {
  return safeRequest(async () => {
    const resp = await this.httpClient.bareRequest(url, { method: 'POST', body: JSON.stringify(body) })
    if (!resp.ok) throw new NetworkError({ message: `HTTP ${resp.status}`, retryable: resp.status >= 500, provider: 'your-provider' })
    return await resp.json() as T
  }, 'your-provider', `POST ${path}`)
}
```

#### JWT 解码 — `utils/jwt.ts`

认证场景中需要解码 JWT token。**禁止手写 `token.split('.')` + `atob()` 或 `Buffer.from(base64url)`**：

```typescript
import { decodeJwtPayload, isJwtExpired, getJwtExpiry, getJwtEmail } from '../../utils/jwt.js'

if (isJwtExpired(accessToken, 60)) { /* 提前 60 秒判定过期 */ }
const email = getJwtEmail(accessToken)
const expiry = getJwtExpiry(accessToken)
```

#### MIME 类型猜测 — `utils/mime.ts`

文件上传/下载时需要根据扩展名猜测 MIME 类型。**禁止手写 `mimeMap` 映射对象**：

```typescript
import { guessMimeType } from '../../utils/mime.js'

const mime = guessMimeType(filename) // 支持 30+ 种扩展名
```

#### HTTP 通用常量 — `core/constants.ts`

User-Agent、Sec-Ch-Ua 等浏览器指纹常量。**禁止在 Provider 的 `constants.ts` 中重复定义**：

```typescript
import { DEFAULT_USER_AGENT, DEFAULT_SEC_CH_UA, buildBrowserHeaders } from '../../core/constants.js'

// 直接复用
const headers = buildBrowserHeaders({ 'Authorization': `Bearer ${token}` })
```

#### 延迟函数 — `utils/retry.ts`

**禁止手写 `const sleep = (ms) => new Promise(r => setTimeout(r, ms))` 或内联 `await new Promise(r => setTimeout(r, ...))`**：

```typescript
import { sleep } from '../../utils/retry.js'
await sleep(3000)
```

#### Buffer 转 Data URI — `utils/base64.ts`

```typescript
import { bufferToDataUri } from '../../utils/base64.js'
const dataUri = bufferToDataUri(buffer, 'image/png') // 支持 Buffer 和 ArrayBuffer
```

#### 能力基类（推荐模式）

RunningHub 的 `RHBaseCapability` 和 ByteDance 的 `ByteDanceBaseCapability` 是能力层抽象的正确范本。新 Provider 如果有多种生成类能力（image/video/audio 等），**必须建立能力基类**，提取 `generate`/`generateStream`/`submit` 骨架，子类只提供配置规格：

```typescript
// 参考 src/providers/runninghub/base-capability.ts 或
// src/providers/bytedance/capabilities/base-capability.ts
```

子类平均只需 30-50 行代码（仅提供 `buildParams` + `mapResult` + `resolveModel` 差异点）。

#### 认证基类（推荐模式）

如果 Provider 有多种认证方式（密码登录 + OTP + 注册等），**应建立认证基类**，提取共享的请求头构造、trace 头生成、HttpClient 初始化等。参考 `src/providers/chatgpt/auth/auth-base.ts`。

#### 统一路由器基类 — `routing/unified-router.ts`

跨 Provider 路由器**必须继承 `UnifiedRouter`**，不要手写 `resolveProvider` + `PROVIDER_NOT_FOUND` 逻辑：

```typescript
import { UnifiedRouter } from '../../routing/unified-router.js'

export class YourImageGeneration extends UnifiedRouter<
  ImageGenerationRequest, ImageGenerationResponse, ImageGenerationProcessEvent, ImageGenerationCapability
> implements ImageGenerationCapability {
  constructor(providerA: ImageGenerationCapability | null, providerB: ImageGenerationCapability | null) {
    super()
    this.registerProvider('provider-a', providerA)
    this.registerProvider('provider-b', providerB)
  }
  protected resolveProvider(req: ImageGenerationRequest) {
    const name = req.provider ?? 'auto'
    return name !== 'auto' ? this.requireProvider(name, '图像生成') : this.resolveAuto(['provider-a', 'provider-b'], '图像生成')
  }
}
```

---

## 能力接口契约

新 Provider 需要实现哪些能力接口，取决于该服务商支持什么功能。**不要定义新的能力接口**，复用 `capabilities/` 中已有的。

### 能力类型枚举

```typescript
type CapabilityType =
  | 'chat'              // 文本对话 + 搜索
  | 'image-generation'  // 图像生成
  | 'file-generation'   // 文件生成（PPT/PSD 等）
  | 'video-generation'  // 视频生成
  | 'audio-generation'  // 音频生成
  | 'model-3d-generation' // 3D 模型生成
  | 'lyrics-generation' // 歌词生成
  | 'register'          // 账号注册
  | 'oauth-login'       // OAuth 登录
  | 'token-refresh'     // Token 刷新
```

### 生成类能力的泛型基接口

所有生成类能力（image/file/video/audio/3d/lyrics）共享 `GenerationCapability<TReq, TResp>`：

```typescript
interface GenerationCapability<TReq, TResp> {
  generate(req: TReq): Promise<TResp>
  generateStream(req: TReq): AsyncIterable<CapabilityProcessEvent<TResp>>
  submit(req: TReq): Promise<TaskHandle<TResp>>
}
```

- `generate`：同步调用，阻塞直到结果返回
- `generateStream`：流式调用，yield `progress` 事件，最终 yield `result` 事件
- `submit`：异步提交，返回 `TaskHandle`，调用方自行 `wait()` / `getStatus()` / `cancel()`

### 对话能力接口

```typescript
interface ChatCapability {
  sendStream(req: ChatRequest): AsyncIterable<ChatStreamEvent>
  send(req: ChatRequest): Promise<ChatResponse>
  submit(req: ChatRequest): Promise<TaskHandle<ChatResponse>>
}
```

`ChatRequest` 字段：`messages: ChatMessage[]`、`model?`、`systemPrompt?`、`search?`、`stream?`、`timeoutMs?`。

`ChatMessage.content` 支持纯字符串或多模态数组（`TextPart` / `ImagePart` / `FilePart`）。

### 认证能力接口

```typescript
interface RegisterCapability {
  register(options: RegisterOptions): Promise<RegisterResult>
}

interface OAuthLoginCapability {
  start(options?): Promise<OAuthSession>
  finish(sessionId: string, callback: string): Promise<OAuthTokens>
}

interface TokenRefreshCapability {
  refresh(refreshToken: string): Promise<TokenRefreshResult>
  refreshBatch(refreshTokens: string[]): Promise<TokenRefreshResult[]>
}
```

### 通用媒体类型

```typescript
interface MediaInput {
  type: 'image' | 'video' | 'audio'
  url?: string
  data?: Buffer | ArrayBuffer | string
  mimeType?: string
}

interface MediaItem {
  url?: string
  data?: Buffer
  mimeType: string
  metadata?: { width?; height?; duration?; resolution?; fps?; title?; lyrics?; styleTags? }
}
```

所有生成能力的输入素材统一用 `MediaInput[]`，输出统一用 `MediaItem[]`（或 `FileItem[]`），不要自定义 `imageUrls` / `videoUrl` 等字段。

---

## 新增 Provider 全流程

### 第 1 步：创建目录结构

```
src/providers/your-provider/
├── index.ts              Provider 类 + 配置类型导出
├── client.ts             HTTP 客户端封装（可选，可内联到 index.ts）
├── types.ts              Provider 内部类型定义
├── constants.ts          常量（BASE_URL、API 路径等）
├── capabilities/         能力实现
│   ├── chat.ts
│   ├── image-generation.ts
│   └── ...
└── auth/                 认证实现（如需要）
    ├── register.ts
    ├── oauth-login.ts
    └── token-refresh.ts
```

### 第 2 步：定义配置类型（`types.ts`）

```typescript
export interface YourProviderConfig {
  apiKey: string
  baseUrl?: string
  proxy?: string
  environment?: 'production' | 'development'
  logLevel?: 'debug' | 'info' | 'warn' | 'error' | 'silent'
  logHandler?: LogHandler
}
```

### 第 3 步：实现 HTTP 客户端（`client.ts`）

封装 `HttpClient`，统一处理认证头、错误转换、日志：

```typescript
import { HttpClient } from '../../utils/http-client.js'
import { createLogger, type Logger } from '../../core/logger.js'
import { NetworkError, AISDKError } from '../../core/errors.js'
import type { YourProviderConfig } from './types.js'

export class YourClient {
  readonly logger: Logger
  private httpClient: HttpClient

  constructor(config: YourProviderConfig) {
    this.logger = createLogger({
      logHandler: config.logHandler,
      logLevel: config.logLevel,
      environment: config.environment,
    })
    this.httpClient = new HttpClient({
      proxy: config.proxy,
      defaultHeaders: { 'Authorization': `Bearer ${config.apiKey}` },
      timeout: 300000,
    })
  }

  async post<T>(path: string, body: Record<string, unknown>): Promise<T> {
    try {
      const resp = await this.httpClient.bareRequest(`${BASE_URL}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!resp.ok) {
        const text = await resp.text().catch(() => '')
        throw new NetworkError({
          message: `API 请求失败 (HTTP ${resp.status}): ${text.slice(0, 200)}`,
          retryable: resp.status >= 500,
          provider: 'your-provider',
        })
      }
      return await resp.json() as T
    } catch (error) {
      if (error instanceof AISDKError) throw error
      throw new NetworkError({
        message: `网络请求失败: ${(error as Error).message}`,
        retryable: true,
        provider: 'your-provider',
        cause: error as Error,
      })
    }
  }
}
```

### 第 4 步：实现能力

每个能力实现对应一个文件，`implements` 对应的能力接口。

**生成类能力模板**：

```typescript
// capabilities/image-generation.ts
import type {
  ImageGenerationCapability,
  ImageGenerationRequest,
  ImageGenerationResponse,
  ImageGenerationProcessEvent,
} from '../../../capabilities/image-generation.js'
import type { TaskHandle } from '../../../core/task.js'
import { createTaskHandle } from '../../../core/task.js'
import { newUuid } from '../../../utils/uuid.js'
import type { YourClient } from '../client.js'

export class YourImageGeneration implements ImageGenerationCapability {
  constructor(private client: YourClient) {}

  async generate(req: ImageGenerationRequest): Promise<ImageGenerationResponse> {
    const result = await this.client.post('/generate', { prompt: req.prompt })
    return {
      id: newUuid(),
      created: Date.now(),
      model: req.model ?? 'default',
      items: [{ data: Buffer.from(result.image, 'base64'), mimeType: 'image/png' }],
    }
  }

  async *generateStream(req: ImageGenerationRequest): AsyncIterable<ImageGenerationProcessEvent> {
    yield { type: 'progress', stage: 'submitting', progress: 0 }
    const result = await this.generate(req)
    yield { type: 'progress', stage: 'completed', progress: 100 }
    yield { type: 'result', data: result }
  }

  async submit(req: ImageGenerationRequest): Promise<TaskHandle<ImageGenerationResponse>> {
    return createTaskHandle({
      taskId: newUuid(),
      type: 'image-generation',
      provider: 'your-provider',
      run: () => this.generate(req),
    })
  }
}
```

**对话能力模板**：

```typescript
// capabilities/chat.ts
import type { ChatCapability, ChatRequest, ChatResponse, ChatStreamEvent } from '../../../capabilities/chat.js'
import type { TaskHandle } from '../../../core/task.js'
import { createTaskHandle } from '../../../core/task.js'
import { newUuid } from '../../../utils/uuid.js'
import type { YourClient } from '../client.js'

export class YourChat implements ChatCapability {
  constructor(private client: YourClient) {}

  async *sendStream(req: ChatRequest): AsyncIterable<ChatStreamEvent> {
    const resp = await this.client.post('/chat', { messages: req.messages })
    yield { type: 'text', id: newUuid(), delta: resp.text, finishReason: 'stop' }
    yield { type: 'done', conversationId: resp.id }
  }

  async send(req: ChatRequest): Promise<ChatResponse> {
    let text = '', conversationId = ''
    for await (const event of this.sendStream(req)) {
      if (event.type === 'text') text += event.delta
      if (event.type === 'done') conversationId = event.conversationId
    }
    return { id: newUuid(), conversationId, model: req.model ?? 'default', text, sources: [] }
  }

  async submit(req: ChatRequest): Promise<TaskHandle<ChatResponse>> {
    return createTaskHandle({
      taskId: newUuid(),
      type: 'chat',
      provider: 'your-provider',
      run: () => this.send(req),
    })
  }
}
```

### 第 5 步：实现 Provider 类（`index.ts`）

继承 `BaseProvider`，声明 `info` 和能力属性：

```typescript
// index.ts
import { BaseProvider, type ProviderInfo, type AccountStatus, type CapabilityType } from '../../core/base-provider.js'
import type { SDKConfig } from '../../core/config.js'
import type { YourProviderConfig } from './types.js'
import { YourClient } from './client.js'
import { YourImageGeneration } from './capabilities/image-generation.js'
import { YourChat } from './capabilities/chat.js'

import type { ChatCapability } from '../../capabilities/chat.js'
import type { ImageGenerationCapability } from '../../capabilities/image-generation.js'

export type { YourProviderConfig } from './types.js'

export class YourProvider extends BaseProvider {
  readonly info: ProviderInfo = {
    name: 'your-provider',
    displayName: 'Your Provider',
    supportedCapabilities: [
      'chat',
      'image-generation',
    ] as CapabilityType[],
  }

  readonly providerConfig: Partial<SDKConfig> = {
    timeout: 120000,
    maxRetries: 3,
  }

  private client: YourClient

  override readonly chat: ChatCapability
  override readonly imageGeneration: ImageGenerationCapability

  constructor(config: YourProviderConfig) {
    super()
    this.client = new YourClient(config)
    this.chat = new YourChat(this.client)
    this.imageGeneration = new YourImageGeneration(this.client)
  }

  override async healthCheck(): Promise<boolean> {
    try {
      await this.client.post('/health')
      return true
    } catch {
      return false
    }
  }

  override async getAccountStatus(): Promise<AccountStatus> {
    try {
      const info = await this.client.post('/account')
      return { valid: true, planType: info.plan, raw: info }
    } catch {
      return { valid: false }
    }
  }
}
```

### 第 6 步：注册到 SDK

Provider 注册使用**工厂注册表模式**，新增 Provider 只需在两处添加一行，无需修改构造函数逻辑。

**1. 扩展 `ProviderConfigs` 接口**（`src/sdk.ts`）：

```typescript
export interface ProviderConfigs {
  chatgpt?: ChatGPTProviderConfig
  runninghub?: RunningHubProviderOptions
  bytedance?: ByteDanceConfig
  pippit?: PippitProviderConfig
  xyq?: XiaoYunqueConfig
  'your-provider'?: YourProviderConfig  // 新增
}
```

**2. 在 `PROVIDER_FACTORIES` 注册表添加工厂**（`src/sdk.ts`）：

```typescript
const PROVIDER_FACTORIES: Record<string, ProviderFactory> = {
  chatgpt: (c) => new ChatGPTProvider(c as ChatGPTProviderConfig),
  runninghub: (c) => new RunningHubProvider(c as RunningHubProviderOptions),
  bytedance: (c) => new ByteDanceProvider(c as ByteDanceConfig),
  pippit: (c) => new PippitProvider(c as PippitProviderConfig),
  xyq: (c) => new XiaoYunqueProvider(c as XiaoYunqueConfig),
  'your-provider': (c) => new YourProvider(c as YourProviderConfig),  // 新增
}
```

构造函数会自动遍历 `options.providers`，通过工厂注册表实例化并注册所有 Provider。**无需添加 if 分支或 getter**。

**3. 接入统一路由**（如需要多 Provider 自动选择）：

路由器使用 **Record-based 构造函数**，新增 Provider 只需在构造时传入能力实现，无需修改路由器代码：

```typescript
// sdk.ts 构造函数中
this._imageGeneration = new UnifiedImageGeneration({
  chatgpt: this.providers.get('chatgpt')?.imageGeneration ?? null,
  runninghub: this.providers.get('runninghub')?.imageGeneration ?? null,
  bytedance: this.providers.get('bytedance')?.imageGeneration ?? null,
  pippit: this.providers.get('pippit')?.imageGeneration ?? null,
  xyq: this.providers.get('xyq')?.imageGeneration ?? null,
  'your-provider': this.providers.get('your-provider')?.imageGeneration ?? null,  // 新增
}, routerCtx)
```

如需让 auto 策略包含新 Provider，在对应路由器的 `resolveProvider` 方法中的 `resolveAuto` 优先级列表中添加名称即可。

**4. providerConfig 三层覆盖**：

Provider 的 `providerConfig` 会自动与全局配置合并（全局默认 → SDK 实例 → Provider 级），无需手动处理。路由器在每次请求时通过 `routerCtx.getConfig(providerName)` 获取合并后的配置，并注入 `RequestContext` 供中间件使用。

**5. 中间件与事件系统**：

AISDK 构造时自动创建 `RequestPipeline`（包含 `errorNormalizeMiddleware` + 用户自定义中间件 + `loggingMiddleware`），并注入所有路由器。路由器在 `generate()` / `generateStream()` / `submit()` 调用时自动：
- 创建 `RequestContext`（含 traceId、provider、capability、合并后的 config）
- 通过管线执行请求（中间件的 before/after/onError 生效）
- 触发 `request:start` / `request:end` / `provider:error` / `task:created` 事件

用户通过 `sdk.on('request:start', handler)` 订阅事件，通过 `options.middlewares` 注入自定义中间件。

### 第 7 步：导出

在 `src/index.ts` 中添加导出：

```typescript
export { YourProvider } from './providers/your-provider/index.js'
export type { YourProviderConfig } from './providers/your-provider/index.js'
```

### 第 8 步：验证

```bash
npx tsc --noEmit
```

确保零错误后，可编写测试验证能力调用。

---

## 三种 Provider 范式对照

项目中已有的 Provider 采用了不同复杂度的实现模式，新 Provider 可按场景选择。

### 简单模式（参考 ChatGPT）

适用于能力数量少、无复杂模块拆分的 Provider。

- Provider 类放在单个 `client.ts` 中
- 共享上下文对象（`ApiContext`）持有 HTTP 客户端、日志、配置
- 各能力实现类接收 `ctx` 作为构造参数
- 能力实现直接调用 `ctx` 上的方法

**ChatGPT 实际目录结构**（包含认证、能力、协议等子目录）：

```
providers/chatgpt/
├── auth/           (6 个认证文件)
├── capabilities/   (chat.ts, image-generation.ts, file-generation.ts)
├── protocol/       (conversation.ts, unified-output.ts)
├── utils/          (pkce.ts, pow.ts, sentinel.ts)
├── api-context.ts
├── api-conversation.ts
├── api-file.ts
├── api-helpers.ts
├── api-image.ts
├── api.ts
├── client.ts       (Provider 类在这里)
├── constants.ts
├── index.ts
├── regex.ts
└── types.ts
```

### 模块化模式（参考 RunningHub）

适用于能力多、需要多模块协作的 Provider。

- `client.ts` 只负责 HTTP 通信
- 功能拆分为独立 module（`modules/account.ts`、`modules/model.ts` 等）
- `index.ts` 负责装配：创建 client → 创建 modules → 创建能力
- 能力基类 `RHBaseCapability` 收敛通用骨架，子类只提供差异点（`RHCapabilitySpec`）

```typescript
// 能力基类模式：子类只需提供 spec
export class YourImageGeneration extends RHBaseCapability<Req, Resp, Event> {
  static spec: RHCapabilitySpec<Req, Resp> = {
    type: 'image-generation',
    category: 'image',
    label: 'Image-generation',
    buildParams: (req) => ({ prompt: req.prompt }),
    mapResult: (taskId, results, modelName) => ({ /* ... */ }),
  }
  constructor(client, model) { super(client, model, YourImageGeneration.spec) }
}
```

如果新 Provider 的各能力共享相同的"提交任务 → 轮询 → 取结果"流程，推荐抽取类似基类。

### 嵌套子 Provider 模式（参考 ByteDance）

适用于同一厂商有多个独立产品、且共享签名算法或业务流程的场景。

- 厂商主 Provider（`bytedance/`）承载核心能力（即梦的图像/视频/音频生成）
- 子产品（`pippit/`、`xyq/`）作为厂商目录下的子 Provider，各自独立注册到 SDK
- 子产品共享的基类和工具放在厂商目录的 `capabilities/` 和 `utils/` 下
- 厂商专属领域服务（如 `captcha/`）也放在厂商目录内部

```
providers/bytedance/
├── client.ts               主 Provider HTTP 客户端
├── index.ts                主 Provider 装配
├── capabilities/           主 Provider 能力 + 子产品共享基类
├── utils/                  签名算法等共享工具
├── captcha/                验证码领域服务（引擎 + 产品适配器）
├── pippit/                 子 Provider（独立 client + capabilities）
└── xyq/                    子 Provider（独立 client + capabilities）
```

**关键原则**：子 Provider 虽然物理上嵌套在厂商目录下，但在 SDK 层面是平等的独立 Provider——各自在 `PROVIDER_FACTORIES` 注册，各自有独立的 `ProviderConfigs` 条目和统一路由 Record 槽位。

---

## Provider 内部共享代码

当同一厂商的多个子产品共享 API 端点、签名算法或业务流程时，将共享代码放在**厂商 Provider 目录内部**，而非跨 Provider 提取到公共目录。这样保持了"谁的知识归谁管"的原则，避免出现无人认领的 `_shared/` 灰色地带。

以 `providers/bytedance/` 为例，其内部共享代码分布如下：

| 文件 | 用途 | 使用者 |
|------|------|--------|
| `capabilities/agent-task.ts` | Agent 任务提交/轮询通用逻辑 | pippit, xyq |
| `capabilities/nest-image-generation.ts` | Nest 图像生成参数化基类 | pippit, xyq |
| `constants.ts`（`AGENT_API_PATHS`） | pippit/xyq 共享 API 路径常量 | pippit, xyq |
| `utils/bytedance-waf.ts` | 字节系签名算法（computeSign/XBogus/XGnarly） | bytedance 主 Provider, xyq |

**目录结构示例**：

```
providers/bytedance/
├── capabilities/
│   ├── agent-task.ts              ← pippit/xyq 共享的任务基类
│   ├── nest-image-generation.ts   ← pippit/xyq 共享的图像生成基类
│   └── image-generation.ts        ← bytedance 主 Provider 自己的图像生成
├── utils/
│   └── bytedance-waf.ts           ← 字节系签名算法
├── captcha/                       ← 验证码领域服务（引擎 + 适配器）
├── pippit/                        ← 子 Provider
│   └── capabilities/image-generation.ts  ← extends NestImageGeneration
├── xyq/                           ← 子 Provider
│   └── capabilities/image-generation.ts  ← extends NestImageGeneration
└── ...
```

**新增 Provider 时**：

- 如果新 Provider 属于已有厂商（如字节系新产品），将共享代码放在该厂商目录的 `capabilities/` 或 `utils/` 下，子 Provider 通过相对路径引用。
- 如果新 Provider 属于全新厂商且与现有 Provider 无共享逻辑，无需考虑共享代码问题。
- **禁止**创建 `providers/_shared/` 或类似的跨厂商公共目录。跨厂商的通用逻辑应下沉到 `core/` 或 `utils/`。

---

## 检查清单

完成新 Provider 后，逐项确认：

- [ ] 继承 `BaseProvider`，实现 `info`（含 `supportedCapabilities`）和 `providerConfig`
- [ ] 每个声明的能力都有对应的 `override readonly` 属性和实现类
- [ ] 所有抛错使用 `AISDKError` 子类，携带 `provider` 字段
- [ ] `submit()` 使用 `createTaskHandle` 工厂，不手写 `TaskHandle`
- [ ] 日志使用 `createLogger` 创建的 `Logger` 实例
- [ ] HTTP 请求使用 `HttpClient`，不直接 `fetch`
- [ ] 实体类型使用 `MediaInput`/`MediaItem`/`FileItem`，不自定义媒体字段
- [ ] 在 `PROVIDER_FACTORIES` 注册表和 `ProviderConfigs` 中添加一行注册
- [ ] 在 `index.ts` 导出 Provider 类和配置类型
- [ ] 如涉及统一路由，在路由器构造的 Record 中添加能力实现，并在 `resolveAuto` 优先级列表中添加名称
- [ ] 如与同厂商子产品共享代码，放在厂商 Provider 目录内部（`capabilities/` 或 `utils/`），不创建跨厂商公共目录
- [ ] `npx tsc --noEmit` 零错误
- [ ] 依赖方向单向：只 import 上层（core/capabilities/auth/utils），不反向引用其他厂商 Provider 目录

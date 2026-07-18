# AI SDK 架构设计文档

## 一、目录结构

```
ai-sdk/
├── src/
│   ├── index.ts                          # 全量导出
│   ├── sdk.ts                            # AISDK 主类（工厂注册表 + 统一能力包装）
│   │
│   ├── core/
│   │   ├── config.ts                     # 全局配置体系（三层覆盖）
│   │   ├── context.ts                    # 请求上下文（traceId/requestId）
│   │   ├── base-provider.ts              # Provider 基类
│   │   ├── errors.ts                     # 统一错误体系（AISDKError + 子类）
│   │   ├── task.ts                       # 异步任务生命周期管理（createTaskHandle）
│   │   ├── middleware.ts                 # 中间件框架 + withPipeline 统一能力包装
│   │   ├── emitter.ts                    # 事件订阅/解绑（on/off/once）+ SDK 事件定义
│   │   ├── logger.ts                     # 日志工具（生产环境脱敏）
│   │   ├── constants.ts                  # 通用 HTTP 常量（UA、Sec-Ch-Ua 等）
│   │   └── index.ts                      # 统一导出
│   │
│   ├── capabilities/                     # 按能力维度定义接口（纯类型，无实现）
│   │   ├── index.ts                      # 统一导出
│   │   ├── shared.ts                     # 共享类型（MediaInput/MediaItem/ChatMessage 等）
│   │   ├── chat.ts                       # 对话能力接口（send/sendStream/submit）
│   │   ├── image-generation.ts           # 图像生成能力接口
│   │   ├── file-generation.ts            # 文件生成能力接口（PPT/PSD/PDF）
│   │   ├── video-generation.ts           # 视频生成能力接口
│   │   ├── audio-generation.ts           # 音频生成能力接口
│   │   ├── model-3d-generation.ts        # 3D 模型生成能力接口
│   │   └── lyrics-generation.ts          # 歌词生成能力接口
│   │
│   ├── auth/                             # 认证能力接口（纯类型，无实现）
│   │   ├── index.ts                      # 统一导出
│   │   ├── register.ts                   # 注册能力接口
│   │   ├── oauth-login.ts               # OAuth 登录能力接口
│   │   ├── password-login.ts             # 密码登录能力接口
│   │   ├── otp-login.ts                  # OTP 邮箱验证码登录能力接口
│   │   └── token-refresh.ts             # Token 刷新能力接口
│   │
│   ├── providers/
│   │   ├── chatgpt/                      # ChatGPT Web 后端
│   │   │   ├── index.ts                  # Provider 导出
│   │   │   ├── client.ts                 # 主 Provider 类
│   │   │   ├── api.ts                    # ChatGPTApiClient
│   │   │   ├── api-context.ts            # API 共享上下文
│   │   │   ├── api-conversation.ts       # 对话 API
│   │   │   ├── api-file.ts               # 文件 API
│   │   │   ├── api-image.ts              # 图片 API
│   │   │   ├── api-helpers.ts            # API 辅助函数
│   │   │   ├── constants.ts              # 常量（路径、版本、模型映射）
│   │   │   ├── regex.ts                  # 正则表达式工具
│   │   │   ├── types.ts                  # ChatGPT 专用类型
│   │   │   ├── auth/                     # 认证实现
│   │   │   │   ├── index.ts
│   │   │   │   ├── auth-base.ts          # 认证基类
│   │   │   │   ├── register.ts
│   │   │   │   ├── oauth-login.ts
│   │   │   │   ├── password-login.ts
│   │   │   │   ├── otp-login.ts
│   │   │   │   └── token-refresh.ts
│   │   │   ├── capabilities/             # 能力实现
│   │   │   │   ├── chat.ts
│   │   │   │   ├── image-generation.ts
│   │   │   │   └── file-generation.ts
│   │   │   ├── protocol/                 # 协议解析
│   │   │   │   ├── conversation.ts
│   │   │   │   └── unified-output.ts
│   │   │   └── utils/                    # ChatGPT 专用工具
│   │   │       ├── pkce.ts
│   │   │       ├── pow.ts
│   │   │       └── sentinel.ts
│   │   │
│   │   └── runninghub/                   # RunningHub
│   │       ├── index.ts                  # Provider 装配
│   │       ├── client.ts                 # HTTP 客户端
│   │       ├── constants.ts              # API 路径 + 模型注册表
│   │       ├── types.ts                  # RunningHub 类型
│   │       ├── base-capability.ts        # 能力基类
│   │       ├── capabilities/             # 能力实现
│   │       │   ├── image-generation.ts
│   │       │   ├── video-generation.ts
│   │       │   ├── audio-generation.ts
│   │       │   ├── model-3d-generation.ts
│   │       │   └── lyrics-generation.ts
│   │       ├── modules/                  # 功能模块
│   │       │   ├── account.ts
│   │       │   ├── model.ts
│   │       │   ├── ai-app.ts
│   │       │   ├── comfyui.ts
│   │       │   ├── upload.ts
│   │       │   ├── lora.ts
│   │       │   ├── workflow.ts
│   │       │   ├── webhook.ts
│   │       │   └── search.ts
│   │       └── auth/                     # 认证实现
│   │           ├── index.ts
│   │           ├── api-key-auth.ts
│   │           └── password-login.ts
│   │
│   ├── browser/                          # 浏览器池基础设施（可选依赖）
│   │   ├── index.ts
│   │   ├── browser-pool.ts
│   │   ├── browser-wrapper.ts
│   │   ├── anti-detection.ts             # 反检测注入脚本（浏览器环境执行）
│   │   ├── errors.ts
│   │   └── types.ts
│   │
│   └── utils/
│       ├── sse.ts                        # SSE 解析
│       ├── retry.ts                      # 通用重试工具 + sleep
│       ├── concurrency.ts               # 并发控制（pLimit/pMap）
│       ├── poll.ts                       # 通用轮询（pollUntil/pollUntilStream）
│       ├── base64.ts                     # Base64 编解码 + Data URI
│       ├── file.ts                       # 文件处理（格式校验/大小限制）
│       ├── http-client.ts                # HTTP 客户端（Cookie/重定向/代理/重试）
│       ├── http-error.ts                 # HTTP 错误包装（safeRequest）
│       ├── jwt.ts                        # JWT 解码/过期判断/email 提取
│       ├── mime.ts                       # MIME 类型猜测
│       ├── uuid.ts                       # UUID 生成
│       ├── download.ts                   # 文件下载工具
│       └── proxy-fetch.ts                # 代理 fetch 封装
│
├── test/
│   ├── core/                             # core 模块单元测试
│   ├── utils/                            # utils 模块单元测试
│   ├── providers/                        # Provider 测试
│   │   ├── chatgpt/
│   │   └── runninghub/
│   ├── browser/                          # 浏览器池测试
│   ├── helpers/                          # 测试辅助工具
│   └── .env.example                      # 环境变量模板
│
├── docs/
│   ├── index.md                          # SDK 使用文档入口
│   ├── chatgpt.md                        # ChatGPT Provider 指南
│   ├── runninghub.md                     # RunningHub Provider 指南
│   ├── dev/
│   │   ├── new-provider-guide.md         # 新增 Provider 指南
│   │   └── test-guide.md                 # 测试编写指南
│   └── testing/
│       └── index.md                      # 测试总览
│
├── package.json                          # 含 exports 按需加载
├── tsconfig.json
├── .npmignore                            # 发布时过滤 src/test/docs
├── .gitignore                            # Git 忽略规则
├── vitest.config.ts                      # Vitest 测试配置
└── CHANGELOG.md
```

---

## 二、Core 层

### 2.1 统一错误体系 `core/errors.ts`

```typescript
export class AISDKError extends Error {
  readonly code: string
  provider?: string       // 延后设置（errorNormalizeMiddleware 注入）
  capability?: string
  traceId?: string
  readonly cause?: Error
}

// 具名子类（均携带精准的 code 字段）
export class AuthenticationError extends AISDKError { /* code: AUTH_* */ }
export class NetworkError extends AISDKError { /* code: NETWORK_TEMPORARY / NETWORK_PERMANENT */ }
export class ContentPolicyError extends AISDKError { /* code: CONTENT_POLICY_VIOLATION */ }
export class TaskError extends AISDKError { /* 携带 taskId/taskStatus */ }
export class InvalidRequestError extends AISDKError { /* code: INVALID_REQUEST */ }
export class FileValidationError extends AISDKError { /* code: FILE_VALIDATION_ERROR */ }
export class RegisterError extends AISDKError { /* 携带 stage */ }
export class OAuthLoginError extends AISDKError { /* code: OAUTH_LOGIN_ERROR */ }
export class PollTimeoutError extends AISDKError { /* 携带最后一次 conversation JSON */ }
export class TaskCompletedNoResultError extends AISDKError { /* 携带 assistantText */ }
```

### 2.2 异步任务体系 `core/task.ts`

```typescript
export type TaskStatus = 'pending' | 'processing' | 'success' | 'failed' | 'cancelled'

export interface TaskHandle<T = unknown> {
  readonly meta: TaskMeta
  getStatus(): Promise<TaskMeta>
  cancel(): Promise<void>
  wait(timeoutMs?: number): Promise<T>
  retry(): Promise<TaskHandle<T>>
}

// 工厂函数 — 各 Provider 无需手写 TaskHandle
export function createTaskHandle<T>(opts: CreateTaskHandleOptions<T>): TaskHandle<T>
```

内部处理：状态流转、超时（`Promise.race`）、取消标记、重试不支持时抛 `TASK_RETRY_NOT_SUPPORTED`。

### 2.3 全局配置体系 `core/config.ts`

| 字段 | 类型 | 默认值 | 覆盖层级 |
|------|------|--------|---------|
| `timeout` | `number` | `30000` | 全局 → SDK 实例 → Provider → 单次请求 |
| `maxRetries` | `number` | `3` | 同上 |
| `retryDelay` | `number` | `1000` | 同上 |
| `logLevel` | `LogLevel` | `'warn'` | 同上 |
| `maxImageSize` | `number` | `20MB` | 同上 |
| `maxFileSize` | `number` | `50MB` | 同上 |
| ... | | | |

### 2.4 请求上下文 `core/context.ts`

```typescript
export interface RequestContext {
  traceId: string
  requestId: string
  provider: string
  capability: string
  startTime: number
  config: SDKConfig
}
```

### 2.5 中间件框架 `core/middleware.ts`

```typescript
export interface Middleware {
  name: string
  before?(ctx: RequestContext): Promise<void>
  after?(ctx: RequestContext, result: unknown): Promise<void>
  onError?(ctx: RequestContext, error: Error): Promise<Error | void>
}

// 组合中间件（洋葱模型）
export function composeMiddleware(middlewares: Middleware[])

// 请求管线
export class RequestPipeline {
  execute<T>(ctx: RequestContext, fn: () => Promise<T>): Promise<T>
}

// 统一能力包装 — Provider 能力路由 + 中间件 + 事件
export function withPipeline<TReq, TResp, TEvent, TCap>(
  ctx: PipelineContext, label: string, capKey: string
): GenerationCapabilityLike<TReq, TResp, TEvent>
```

内置中间件：
- `errorNormalizeMiddleware()` — 非 SDK 错误 → AISDKError 包装
- `loggingMiddleware()` — 请求完成/失败日志

### 2.6 事件订阅 `core/emitter.ts`

```typescript
export class EventEmitter<TEvents extends EventMap> {
  on<K>(event, handler): this
  once<K>(event, handler): this
  off<K>(event, handler): this
  emit<K>(event, data): void
  removeAllListeners(event?): void
}

// 全局事件定义（SDKEvents）
// task:created / task:progress / task:success / task:failed / task:cancelled / task:timeout
// provider:error / provider:auth-change
// request:start / request:end
// auth:registered / auth:oauth-started / auth:oauth-completed / auth:token-refreshed
// browser:launched / browser:closed
```

### 2.7 Provider 基类 `core/base-provider.ts`

```typescript
export type CapabilityType =
  | 'chat' | 'image-generation' | 'file-generation'
  | 'video-generation' | 'audio-generation'
  | 'model-3d-generation' | 'lyrics-generation'
  | 'register' | 'oauth-login' | 'token-refresh'

export interface ProviderInfo {
  name: string
  displayName: string
  supportedCapabilities: CapabilityType[]
}

export abstract class BaseProvider extends EventEmitter<SDKEvents> {
  abstract readonly info: ProviderInfo
  abstract readonly providerConfig?: Partial<SDKConfig>

  // 可选能力属性（各 Provider 按需 override）
  readonly chat?: ChatCapability
  readonly imageGeneration?: ImageGenerationCapability
  readonly fileGeneration?: FileGenerationCapability
  readonly videoGeneration?: VideoGenerationCapability
  readonly audioGeneration?: AudioGenerationCapability
  readonly model3DGeneration?: Model3DGenerationCapability
  readonly lyricsGeneration?: LyricsGenerationCapability
  readonly register?: RegisterCapability
  readonly oauthLogin?: OAuthLoginCapability
  readonly tokenRefresh?: TokenRefreshCapability

  async healthCheck?(): Promise<boolean>
  async getAccountStatus?(): Promise<AccountStatus>
}
```

---

## 三、Capabilities 层

### 共享类型 `capabilities/shared.ts`

```typescript
// 多模态消息部分
interface TextPart { type: 'text'; text: string }
interface ImagePart { type: 'image'; mimeType: string; data: Buffer | ArrayBuffer | string }
interface FilePart { type: 'file'; mimeType: string; data: Buffer | ArrayBuffer | string; filename?: string }

// 聊天消息
interface ChatMessage { role: 'system' | 'user' | 'assistant'; content: string | MessagePart[] }

// 媒体输入/输出（统一替代各 Provider 自有的多种媒体字段）
interface MediaInput { type: 'image' | 'video' | 'audio'; url?: string; data?: Buffer | ArrayBuffer | string; mimeType?: string }
interface MediaItem { url?: string; data?: Buffer; mimeType: string; metadata?: { width?; height?; duration?; ... } }

// 生成能力泛型基接口
interface GenerationCapability<TReq, TResp> {
  generate(req: TReq): Promise<TResp>
  generateStream(req: TReq): AsyncIterable<CapabilityProcessEvent<TResp>>
  submit(req: TReq): Promise<TaskHandle<TResp>>
}
```

### 对话能力接口 `capabilities/chat.ts`

```typescript
interface ChatCapability {
  sendStream(req: ChatRequest): AsyncIterable<ChatStreamEvent>
  send(req: ChatRequest): Promise<ChatResponse>
  submit(req: ChatRequest): Promise<TaskHandle<ChatResponse>>
}
```

### 图像/视频/音频/文件/3D/歌词生成能力接口

全部复用 `GenerationCapability<TReq, TResp>` 泛型，各接口只定义对应的 `TReq`、`TResp` 和流式事件类型。

---

## 四、Auth 层（认证能力接口）

| 能力 | 接口文件 | 方法 |
|------|---------|------|
| 注册 | `register.ts` | `register(options): Promise<RegisterResult>` |
| OAuth 登录 | `oauth-login.ts` | `start(options?): Promise<OAuthSession>`, `finish(sessionId, callback): Promise<OAuthTokens>` |
| 密码登录 | `password-login.ts` | `login(options): Promise<PasswordLoginResult>` |
| OTP 登录 | `otp-login.ts` | `loginWithOtp(options): Promise<OtpLoginResult>` |
| Token 刷新 | `token-refresh.ts` | `refresh(refreshToken): Promise<TokenRefreshResult>`, `refreshBatch(tokens): Promise<TokenRefreshResult[]>` |

---

## 五、Providers 层

### 能力 → Provider 支持矩阵

| 能力 | ChatGPT | RunningHub |
|------|:-------:|:----------:|
| 对话 | ✅ | - |
| 图像生成 | ✅ | ✅ |
| 文件生成 | ✅ | - |
| 视频生成 | - | ✅ |
| 音频生成 | - | ✅ |
| 3D 模型生成 | - | ✅ |
| 歌词生成 | - | ✅ |
| 注册 | ✅ | - |
| OAuth 登录 | ✅ | - |
| 密码登录 | ✅ | ✅ |
| OTP 登录 | ✅ | - |
| Token 刷新 | ✅ | ✅ |

### Provider 注册

使用**工厂注册表模式**（`src/sdk.ts` 中的 `PROVIDER_FACTORIES`），新增 Provider 只需在注册表中添加一行，无需修改构造函数逻辑：

```typescript
const PROVIDER_FACTORIES: Record<string, ProviderFactory> = {
  chatgpt: (c) => { if (typeof c !== 'object') throw ...; return new ChatGPTProvider(c as ChatGPTProviderConfig) },
  runninghub: (c) => { ...; return new RunningHubProvider(c as RunningHubProviderOptions) },
}
```

---

## 六、SDK 主类 `sdk.ts`

```typescript
export class AISDK extends EventEmitter<SDKEvents> {
  constructor(options?: {
    config?: Partial<SDKConfig>
    providers?: ProviderConfigs
    middlewares?: Middleware[]
    browserPool?: BrowserPoolOptions
  })

  // Provider 快捷访问
  get chatgpt(): ChatGPTProvider
  get runninghub(): RunningHubProvider

  // 统一能力入口（通过 provider 字段路由）
  get chat(): ChatCapability
  get imageGeneration(): ImageGenerationCapability
  get videoGeneration(): VideoGenerationCapability
  get audioGeneration(): AudioGenerationCapability
  get fileGeneration(): FileGenerationCapability
  get model3DGeneration(): Model3DGenerationCapability
  get lyricsGeneration(): LyricsGenerationCapability

  // 共享基础设施
  get browserPool(): BrowserPool        // 懒初始化，跨功能复用

  // 管理
  addProvider(name, provider): void
  getProvider<T>(name): T
  listProviders(): Array<ProviderInfo & { name }>
  listCapabilities(): Array<{ provider, capability }>
  healthCheck(): Promise<Record<string, boolean>>
  close(): Promise<void>
}
```

### 核心设计：withPipeline 路由

统一能力（`imageGeneration` / `videoGeneration` / `audioGeneration`）通过 `withPipeline` 高阶函数包装：

```typescript
this._imageGeneration = withPipeline<
  ImageGenerationRequest, ImageGenerationResponse, ImageGenerationProcessEvent, ImageGenerationCapability
>(this.pipelineCtx, '图像生成', 'imageGeneration')
```

每次调用时自动：
1. 从请求中的 `provider` 字段查找对应 Provider 的能力实现
2. 创建 `RequestContext`（含 traceId、合并后的 config）
3. 通过中间件管线执行（错误归一化、日志）
4. 触发 `request:start` / `request:end` / `provider:error` 事件

---

## 七、package.json 按需加载配置

```json
{
  "exports": {
    ".": "./dist/index.js",
    "./core": "./dist/core/index.js",
    "./capabilities": "./dist/capabilities/index.js",
    "./auth": "./dist/auth/index.js",
    "./browser": "./dist/browser/index.js",
    "./providers/chatgpt": "./dist/providers/chatgpt/index.js",
    "./providers/runninghub": "./dist/providers/runninghub/index.js"
  },
  "files": ["dist"],
  "sideEffects": false
}
```

---

## 八、核心设计原则

| 原则 | 说明 |
|------|------|
| **能力接口统一** | `capabilities/` 定义生成能力接口，`auth/` 定义认证能力接口，全厂商对齐 |
| **工厂注册表** | `PROVIDER_FACTORIES` 取代 if-else，新增 Provider 只需一行 |
| **中间件标准化** | 日志/错误归一化通过 `withPipeline` 自动注入，新能力零成本接入 |
| **配置三层覆盖** | 全局默认 → Provider 实例 → 单次请求入参 |
| **异步任务统一** | `createTaskHandle` 工厂消除各 Provider 手写 TaskHandle 的重复代码 |
| **请求全链路追踪** | 每个请求携带 `traceId` + `requestId`，贯穿中间件和事件 |
| **事件可观测** | 15+ 全局事件类型，覆盖请求生命周期、任务状态、认证、浏览器 |
| **日志可观测** | `logHandler` + `logLevel`，生产环境自动脱敏 |
| **按需加载** | `exports` 子路径 + Tree-Shaking，不引入未使用的 Provider |
| **共享浏览器池** | BrowserPool 跨扫码登录/页面抓取复用，避免多 Chrome 实例 |
| **零文件操作** | SDK 不引用 `fs` 模块（工具方法 `download.ts` 排除在外，由调用者决定） |
| **依赖方向单向** | `core` ← `capabilities/auth` ← `providers` ← `sdk.ts` ← `index.ts` |
rowser": "./dist/browser/index.js",
    "./providers/chatgpt": "./dist/providers/chatgpt/index.js",
    "./providers/runninghub": "./dist/providers/runninghub/index.js"
  },
  "files": ["dist"],
  "sideEffects": false
}
```

---

## 八、核心设计原则

| 原则 | 说明 |
|------|------|
| **能力接口统一** | `capabilities/` 定义生成能力接口，`auth/` 定义认证能力接口，全厂商对齐 |
| **工厂注册表** | `PROVIDER_FACTORIES` 取代 if-else，新增 Provider 只需一行 |
| **中间件标准化** | 日志/错误归一化通过 `withPipeline` 自动注入，新能力零成本接入 |
| **配置三层覆盖** | 全局默认 → Provider 实例 → 单次请求入参 |
| **异步任务统一** | `createTaskHandle` 工厂消除各 Provider 手写 TaskHandle 的重复代码 |
| **请求全链路追踪** | 每个请求携带 `traceId` + `requestId`，贯穿中间件和事件 |
| **事件可观测** | 15+ 全局事件类型，覆盖请求生命周期
# AI Unified SDK

多厂商 AI 能力聚合 SDK，统一封装 ChatGPT、RunningHub、字节系（即梦/Dreamina/小云雀/Pippit）的对话、图片/视频/音频生成、文件生成等能力，提供一致的开发体验。

## 安装

```bash
npm install ai-sdk
```

验证码 / 扫码登录功能需要额外安装：

```bash
npm install puppeteer-core
```

> `puppeteer-core` 是可选 peerDependency，不使用浏览器相关功能时无需安装。

## 快速开始

```typescript
import { AISDK } from 'ai-sdk'

const sdk = new AISDK({
  providers: {
    chatgpt: { accessToken: 'your-token' },
    runninghub: { apiKey: 'your-api-key' },
    bytedance: {
      platform: 'jimeng',
      sessionCookies: 'sessionid=xxxxxxxx',
    },
  },
})

// 统一能力：指定 Provider
const result = await sdk.imageGeneration.generate({
  prompt: '一只可爱的猫咪',
  provider: 'bytedance',
})
```

## Provider 总览

| Provider | 认证方式 | 对话 | 图片 | 视频 | 音频 | 文件 | 3D | 歌词 | 代理 |
|----------|----------|:----:|:----:|:----:|:----:|:----:|:--:|:----:|:----:|
| [ChatGPT](./chatgpt.md) | Access Token / OAuth / 密码 / OTP | ✓ | ✓ | - | - | ✓ | - | - | 可选 |
| [RunningHub](./runninghub.md) | API Key / 密码登录 | - | ✓ | ✓ | ✓ | - | ✓ | ✓ | 可选 |
| [ByteDance](./bytedance.md) (即梦/Dreamina) | Session Cookies / 邮箱 / 扫码 | - | ✓ | ✓ | ✓ | - | - | - | 可选 |
| [ByteDance](./bytedance.md) · 小云雀 | Session Cookies | - | ✓ | - | - | - | - | - | 通常不需要 |
| [ByteDance](./bytedance.md) · Pippit | AK Bearer Token | - | ✓ | - | - | - | - | - | **必需** |

> 点击 Provider 名称查看完整使用指南。

## 统一能力

SDK 通过 `sdk.imageGeneration` / `sdk.videoGeneration` / `sdk.audioGeneration` 提供统一入口，**必须通过 `provider` 字段指定目标 Provider**：

```typescript
// 必须指定 provider
await sdk.imageGeneration.generate({ prompt: '...', provider: 'bytedance' })

// 未指定 provider → 抛出 PROVIDER_NOT_FOUND 错误
// 指定了未注册的 provider → 抛出 PROVIDER_NOT_FOUND 错误
```

各 Provider 的能力也可直接访问，跳过统一能力层：

```typescript
sdk.chatgpt.imageGeneration.generate(...)    // 直接用 ChatGPT
sdk.bytedance.imageGeneration.generate(...)   // 直接用即梦
sdk.runninghub.videoGeneration.generate(...)  // 直接用 RunningHub
```

## 能力快捷入口

| 属性 | 类型 | 说明 |
|------|------|------|
| `sdk.chat` | ChatCapability | 文本对话（ChatGPT） |
| `sdk.imageGeneration` | 统一能力 | 图像生成（5 个 Provider） |
| `sdk.videoGeneration` | 统一能力 | 视频生成（RunningHub / ByteDance） |
| `sdk.audioGeneration` | 统一能力 | 音频生成（RunningHub / ByteDance） |
| `sdk.fileGeneration` | FileGeneration | 文件生成 PPT/PSD/PDF（ChatGPT） |
| `sdk.model3DGeneration` | Model3DGeneration | 3D 模型生成（RunningHub） |
| `sdk.lyricsGeneration` | LyricsGeneration | 歌词生成（RunningHub） |

## 共享基础设施

### HttpClient

自动管理 Cookie、重定向、重试、代理的 HTTP 客户端，所有 Provider 内部复用：

```typescript
import { HttpClient } from 'ai-sdk'

const client = new HttpClient({
  proxy: 'http://127.0.0.1:7897',
  timeout: 30000,
  retry: { retries: 3, retryDelay: 'exponential' },
})
```

### BrowserPool

浏览器池基础设施，验证码服务、扫码登录等功能共享复用，避免启动多个 Chrome 实例：

```typescript
const sdk = new AISDK({
  browserPool: { chromePath: '/path/to/chrome', headless: false },
  // ...
})

// 验证码服务自动复用 browserPool
await sdk.bytedanceCaptcha.solveWithAdapter(adapter, { phone: '...' })
```

### 中间件管线

所有统一能力请求经过中间件管线，支持日志、错误归一化、自定义中间件：

```typescript
const sdk = new AISDK({
  middlewares: [
    (ctx, next) => {
      console.log(`[${ctx.provider}] ${ctx.capability} 请求开始`)
      return next()
    },
  ],
  // ...
})
```

### 事件系统

```typescript
sdk.on('request:start', (e) => console.log(`开始: ${e.provider}/${e.capability}`))
sdk.on('request:end', (e) => console.log(`完成: ${e.traceId} 耗时 ${e.duration}ms`))
sdk.on('provider:error', (e) => console.error(`错误: ${e.provider}`, e.error))
sdk.on('task:created', (e) => console.log(`任务已创建: ${e.taskId}`))
```

### 错误体系

所有错误都是 `AISDKError` 子类，携带 `code`、`provider`、`capability` 字段：

| 错误类 | code | 场景 |
|--------|------|------|
| `AuthenticationError` | `AUTH_*` | 认证失败（token 过期/封号/需验证码） |
| `NetworkError` | `NETWORK_*` | 网络错误（`retryable` 区分可重试） |
| `ContentPolicyError` | `CONTENT_POLICY_VIOLATION` | 内容策略拦截 |
| `TaskError` | 自定义 | 任务失败（含 `taskId`、`taskStatus`） |
| `PollTimeoutError` | `POLL_TIMEOUT` | 轮询超时（含回退数据） |
| `InvalidRequestError` | `INVALID_REQUEST` | 参数校验失败 |

## 配置体系

三层覆盖：SDK 全局默认 → Provider 实例级 → 单次请求级。

```typescript
const sdk = new AISDK({
  config: {
    timeout: 30000,        // 全局默认
    maxRetries: 3,
    logLevel: 'warn',
  },
  providers: {
    bytedance: {
      // Provider 级覆盖：字节生成任务耗时较长
      timeout: 300000,
      maxRetries: 3,
      // ...
    },
  },
})

// 单次请求级覆盖
await sdk.imageGeneration.generate({
  prompt: '...',
  provider: 'bytedance',
  timeoutMs: 600000,
})
```

## 各 Provider 详细指南

- [ChatGPT](./chatgpt.md) — 对话、图片生成、文件生成、OAuth/密码/OTP 登录、Token 刷新
- [RunningHub](./runninghub.md) — 126+ 标准模型、ComfyUI 工作流、AI 应用、3D/歌词生成
- [ByteDance](./bytedance.md) — 即梦/Dreamina/小云雀/Pippit、图片/视频/音频生成、验证码服务、扫码登录

## 开发者文档

- [新增 Provider 指南](./dev/new-provider-guide.md) — 从零接入新 Provider 的完整流程
- [测试指南](./dev/test-guide.md) — 单元/集成/E2E 测试规范
- [测试文档](./testing/index.md) — 测试结构与配置

## 资源管理

```typescript
// 关闭 SDK 持有的所有资源（验证码服务 → 浏览器池 → Provider 连接）
await sdk.close()

// 关闭后仍可使用纯 HTTP 能力（chat/imageGeneration 等），
// 但浏览器相关功能（验证码、扫码登录）不可用
```

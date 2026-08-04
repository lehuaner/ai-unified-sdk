# ChatGPT Provider 使用指南

## 安装

```bash
npm install ai-sdk
```

## 快速开始

### 1. 通过 SDK 统一入口使用

```typescript
import { AISDK } from 'ai-unified-sdk'

const sdk = new AISDK({
  providers: {
    chatgpt: {
      accessToken: 'your-access-token',
      proxy: 'http://127.0.0.1:7897',  // 可选，代理地址
    },
  },
})

// 流式对话
for await (const event of sdk.chat.sendStream({
  messages: [{ role: 'user', content: '你好' }],
})) {
  if (event.type === 'text') process.stdout.write(event.delta)
  if (event.type === 'done') console.log('\n[完成]')
}

// 非流式对话
const response = await sdk.chat.send({
  messages: [{ role: 'user', content: '你好' }],
})
console.log(response.text)
```

### 2. 直接使用 ChatGPT Provider

```typescript
import { ChatGPTProvider } from 'ai-unified-sdk/providers/chatgpt'

// 使用 access_token（登录用户模式）
const provider = new ChatGPTProvider({
  accessToken: 'your-access-token',
  proxy: 'http://127.0.0.1:7897',  // 可选，代理地址
})
```

### 3. 匿名模式

不传 `accessToken` 即可使用匿名模式（功能受限）：

```typescript
const provider = new ChatGPTProvider()
```

---

## 注册账号

SDK 提供 passwordless（无密码）注册能力，邮箱和验证码由调用者提供：

```typescript
import { ChatGPTRegister } from 'ai-unified-sdk/providers/chatgpt'

const register = new ChatGPTRegister({ proxy: 'http://127.0.0.1:7897' })

const result = await register.register({
  email: 'user@example.com',
  waitForCode: async () => {
    // 调用者负责从邮箱中获取验证码
    // 返回 6 位数字验证码
    return '123456'
  },
  proxy: 'http://127.0.0.1:7897',  // 可选，覆盖构造函数中的代理
})

console.log(result)
// {
//   email: 'user@example.com',
//   password: undefined,         // passwordless 流程下为空
//   accessToken: '...',
//   refreshToken: '',            // 初始会话可能为空
//   idToken: '',
//   sourceType: 'web',
//   createdAt: '2026-01-01T00:00:00.000Z'
// }
```

### 注册内部流程（6 步 passwordless）

```
register({ email, waitForCode })
   │
   ├─① chatgptSignin ──────── POST /api/auth/providers ──────────► chatgpt.com
   │  建立平台会话              GET  /api/auth/csrf                  (NextAuth.js)
   │                           POST /api/auth/signin/openai
   │                           ◄── 返回 authorize URL
   │
   ├─② chatgptAuthorize ───── GET authorizeUrl ─────────────────► auth.openai.com
   │  触发 OTP 自动发送         ◄── 302 → /email-verification         (Auth0)
   │                           （可能触发 Cloudflare 403，需浏览器池）
   │
   ├─③ waitForCode() ◄── 调用方从邮箱获取 6 位验证码
   │
   ├─④ validateOtp ────────── POST /api/accounts/email-otp/validate ► auth.openai.com
   │  需两个 sentinel 头：       ├─ buildSentinelToken（turnstile.ts 生成 t 字段）
   │   • openai-sentinel-token  ├─ buildSoTokenHeaderValue（生成 so 字段）
   │   • openai-sentinel-so-token ◄── 200 OK
   │
   ├─⑤ createAccount ──────── POST /api/accounts/create_account ─► auth.openai.com
   │  需两个 sentinel 头         body: { name, birthdate }
   │                           ◄── 返回 continue_url
   │
   └─⑥ handleCallback + getSession
      GET continueUrl ───────► 设置 session cookie
      GET /api/auth/session ── ◄── 返回 accessToken / refreshToken / idToken
```

**关键说明**：
- 步骤 ④⑤ 必须携带 `openai-sentinel-token` 和 `openai-sentinel-so-token`，由 `turnstile.ts` 生成真实的 `t` 字段（已从 Python 移植）
- 步骤 ② 可能触发 Cloudflare challenge（403），生产环境需通过浏览器池解决
- 返回的 `refreshToken` 在 passwordless 流程下可能为空（初始会话不发放）

### RegisterOptions

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `email` | `string` | 是 | 注册邮箱地址 |
| `waitForCode` | `() => Promise<string>` | 是 | 验证码回调，SDK 调用此函数获取验证码 |
| `proxy` | `string` | 否 | 代理地址，覆盖构造函数中的设置 |

### RegisterResult

| 字段 | 类型 | 说明 |
|------|------|------|
| `email` | `string` | 注册邮箱 |
| `password` | `string \| undefined` | 密码（passwordless 流程下为空） |
| `accessToken` | `string` | 访问令牌 |
| `refreshToken` | `string` | 刷新令牌（初始会话可能为空） |
| `idToken` | `string` | ID 令牌 |
| `sourceType` | `string` | 登录来源，固定为 `'web'` |
| `createdAt` | `string` | 注册时间 ISO 字符串 |

---

## Token 刷新

```typescript
import { ChatGPTTokenRefresh } from 'ai-unified-sdk/providers/chatgpt'

const tokenRefresh = new ChatGPTTokenRefresh()

// 刷新单个 token
const result = await tokenRefresh.refresh('your-refresh-token')
if (result.success) {
  console.log('新 accessToken:', result.accessToken)
  console.log('过期时间:', result.expiresIn, '秒')
}

// 批量刷新
const results = await tokenRefresh.refreshBatch(['token1', 'token2'])

// 智能刷新（仅过期时才刷新）
const token = await tokenRefresh.refreshIfExpired(accessToken, refreshToken)

// 工具方法
const isExpired = ChatGPTTokenRefresh.isTokenExpired(accessToken)
const email = ChatGPTTokenRefresh.getTokenEmail(accessToken)
```

---

## OAuth 登录

```typescript
import { ChatGPTOAuthLogin } from 'ai-unified-sdk/providers/chatgpt'

const oauth = new ChatGPTOAuthLogin()

// 1. 启动 OAuth 流程
const session = await oauth.start({ emailHint: 'user@example.com' })
console.log('请在浏览器中打开:', session.authorizeUrl)

// 2. 用户在浏览器中完成登录后，获取回调 URL 中的 code
const callbackUrl = 'https://chatgpt.com/api/auth/callback/login-web?code=xxx&state=xxx'

// 3. 用 code 换取 token
const tokens = await oauth.complete(session.sessionId, callbackUrl)
console.log(tokens.accessToken)
```

---

## 密码登录（已移除）

> ⚠️ **自 v0.3.0 起已移除**：ChatGPT 的密码登录能力 `ChatGPTPasswordLogin` 已删除。依赖密码登录的调用方请迁移到 [OTP 邮箱验证码登录](#otp-邮箱验证码登录) 或 [OAuth 登录](#oauth-登录)。以下内容为历史用法，仅供参考。

<details>
<summary>历史用法（已废弃 API，请勿在新项目中使用）</summary>

### 基本用法

```typescript
import { ChatGPTPasswordLogin } from 'ai-unified-sdk/providers/chatgpt'

const login = new ChatGPTPasswordLogin()

const result = await login.login({
  email: 'user@example.com',
  password: 'your-password',
  proxy: 'http://127.0.0.1:7897',  // 可选
})

console.log(result.accessToken)
console.log(result.refreshToken)
console.log(result.sourceType)  // 'password'
```

### 密码+OTP 登录

当密码验证后 OpenAI 要求输入 OTP 验证码时，需提供 `otpCodeProvider` 回调：

```typescript
const result = await login.login({
  email: 'user@example.com',
  password: 'your-password',
  otpCodeProvider: async () => {
    // 从邮箱或短信中获取验证码
    return '123456'
  },
})

console.log(result.sourceType)  // 'password+otp'
```

### 密码+推送认证登录

当密码验证后 OpenAI 要求推送认证（手机确认）时，需提供 `pushAuthApprover` 回调：

```typescript
const result = await login.login({
  email: 'user@example.com',
  password: 'your-password',
  pushAuthApprover: async () => {
    // 通知用户去手机上确认登录
    console.log('请在手机上确认登录...')
  },
})

console.log(result.sourceType)  // 'password+push'
```

> SDK 会自动轮询推送状态（3 秒间隔，5 分钟超时），用户在手机上确认后自动完成登录。

### PasswordLoginOptions

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `email` | `string` | 是 | 登录邮箱地址 |
| `password` | `string` | 是 | 登录密码 |
| `proxy` | `string` | 否 | 代理地址 |
| `otpCodeProvider` | `() => Promise<string>` | 否 | OTP 验证码回调，当密码验证后需要邮箱 OTP 时由 SDK 调用 |
| `pushAuthApprover` | `() => Promise<void>` | 否 | 推送认证通知回调，当需要用户在手机上确认时由 SDK 调用，返回后开始轮询等待确认 |
| `pushAuthTimeoutMs` | `number` | 否 | 推送认证轮询超时（毫秒），默认 `300000`（5 分钟） |

### PasswordLoginResult

| 字段 | 类型 | 说明 |
|------|------|------|
| `accessToken` | `string` | 访问令牌 |
| `refreshToken` | `string` | 刷新令牌 |
| `idToken` | `string` | ID 令牌 |
| `sourceType` | `'password' \| 'password+otp' \| 'password+push'` | 登录来源类型 |
| `email` | `string` | 登录邮箱 |

> **注意**：OpenAI 账号可能触发不同的验证流程：部分账号走 OTP 邮箱验证码，部分走推送认证（手机确认），也可能直接通过无需额外验证。

</details>

---

## OTP 邮箱验证码登录

使用 `ChatGPTOtpLogin` 直接通过邮箱验证码方式登录，无需密码。

### 直接 OTP 登录

```typescript
import { ChatGPTOtpLogin } from 'ai-unified-sdk/providers/chatgpt'

const login = new ChatGPTOtpLogin()

const result = await login.login({
  email: 'user@example.com',
  otpCodeProvider: async () => {
    // 输入邮箱后，OpenAI 会发送验证码到邮箱
    // 调用者负责获取验证码并返回
    return '123456'
  },
  proxy: 'http://127.0.0.1:7897',  // 可选
})

console.log(result.accessToken)
console.log(result.sourceType)  // 'otp'
```

### OtpLoginOptions

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `email` | `string` | 是 | 登录邮箱地址 |
| `otpCodeProvider` | `() => Promise<string>` | 是 | OTP 验证码回调，由调用者获取验证码后返回 |
| `proxy` | `string` | 否 | 代理地址 |

### OtpLoginResult

| 字段 | 类型 | 说明 |
|------|------|------|
| `accessToken` | `string` | 访问令牌 |
| `refreshToken` | `string \| undefined` | 刷新令牌（可能为空） |
| `idToken` | `string \| undefined` | ID 令牌（可能为空） |
| `sourceType` | `'otp'` | 登录来源类型 |
| `email` | `string` | 登录邮箱 |

> **注意**：直接 OTP 登录走 chatgpt.com NextAuth 流程，`refreshToken` 和 `idToken` 可能为空。

---

## 账号管理

```typescript
// 获取账号状态
const status = await provider.getAccountStatus()
console.log(status.valid, status.email, status.planType, status.quota)

// 获取用户详细信息
const userInfo = await provider.api.getUserInfo()
console.log(userInfo.email, userInfo.type, userInfo.quota)

// 健康检查
const healthy = await provider.healthCheck()
```

---

## 图片生成

ChatGPT 图片生成通过统一能力入口 `imageGeneration` 实现，文生图与图生图共用同一接口（由请求是否携带 `inputs` 区分），仅支持流式返回进度事件。

### 调用入口

```typescript
// 通过 Provider 直接调用
provider.imageGeneration.generateStream(req)

// 或通过 SDK 统一入口
sdk.imageGeneration.generateStream({ ..., provider: 'chatgpt' })
```

### 文生图

```typescript
for await (const event of provider.imageGeneration.generateStream({
  prompt: '一只可爱的猫咪',
  model: 'gpt-image-2',
})) {
  if (event.type === 'progress') {
    console.log(`[${event.stage}] ${event.message}`)
    // event.conversationId 可用于回溯完整会话
  }
  if (event.type === 'result') {
    // event.data.items — MediaItem[]，每项含 Buffer 二进制数据
    for (const item of event.data.items) {
      // item.data      — Buffer，PNG 二进制（非 base64）
      // item.mimeType  — 'image/png'
      // item.url       — 下载 URL
    }
  }
}
```

### 图生图

通过 `inputs` 字段传入参考图（支持 Buffer 或可访问的 URL）：

```typescript
for await (const event of provider.imageGeneration.generateStream({
  prompt: '把背景换成海滩',
  inputs: [{ type: 'image', data: imageBuffer, mimeType: 'image/png' }],
  model: 'gpt-image-2',
})) {
  if (event.type === 'progress') {
    console.log(`[${event.stage}] ${event.message}`)
  }
  if (event.type === 'result') {
    // event.data.items — 编辑后的图片数组（MediaItem[]）
  }
}
```

### 异步提交

如果不需要实时进度，可以用 `submit()` 一次性等待结果：

```typescript
const handle = await provider.imageGeneration.submit({
  prompt: '一只可爱的猫咪',
  model: 'gpt-image-2',
})
const result = await handle.wait(150000) // 超时 150 秒
```

### Token 失效处理

AccessToken 可能因过期或被服务端撤销而失效。生图时若服务端返回 401，SDK 会抛出 `AuthenticationError`，其 `authType` 为 `'token_expired'`（message 为 `'token 已失效'`）。调用者应捕获该错误并重新获取 token，再重试生图：

```typescript
import { AuthenticationError } from 'ai-unified-sdk'
import { ChatGPTTokenRefresh } from 'ai-unified-sdk/providers/chatgpt'

async function generateWithRetry(req) {
  try {
    return await collect(provider.imageGeneration.generateStream(req))
  } catch (err) {
    if (err instanceof AuthenticationError && err.authType === 'token_expired') {
      // 1. 优先用 refreshToken 刷新
      const refreshed = await new ChatGPTTokenRefresh().refresh(savedRefreshToken)
      if (refreshed.success) {
        provider = new ChatGPTProvider({ accessToken: refreshed.accessToken, proxy })
        // 持久化新 token 后重试
        return await collect(provider.imageGeneration.generateStream(req))
      }
      // 2. 刷新失败（refresh_token 失效）→ 重新注册账号或走 OAuth/OTP 登录
      throw new Error('token 失效且无法刷新，需重新登录')
    }
    throw err
  }
}
```

> 注意：`provider` 在构造时传入 `accessToken`，token 刷新后需要**新建 Provider 实例**（或重新登录拿到新 token）才能继续生图；原实例的 token 不会自动更新。

### 内部调用流程

```
generateStream({ prompt, inputs?, model })
   │
   ├─ 若有 inputs ──► uploadImage（上传参考图到 Azure Blob）
   │
   ├─ bootstrap ──────────── GET chatgpt.com/ ──────────────────► 提取 PoW 脚本
   │
   ├─ getChatRequirements ── POST /backend-api/sentinel/chat-requirements ►
   │                         ◄── 返回 requirements token
   │
   ├─ startImageGeneration ─ POST /backend-api/f/conversation ──► SSE 流
   │  发起 SSE 流              ◄── data: {...}\n\n
   │                          ├─ 解析 SSE payload，提取 conversationId
   │                          └─ 递归提取 file-service:// / sediment:// 指针
   │                             （支持 text / multimodal_text 等所有 content_type）
   │
   ├─ resolveImageUrls ───── 轮询 + 解析下载 URL
   │  │  即使 SSE 流中途断开未提取到 ID，只要有 conversationId 即触发轮询
   │  │
   │  ├─ pollImageResults ── GET /backend-api/conversation/{id}（5s 间隔，90s 超时）
   │  │                      ◄── 完整 mapping，含 image_asset_pointer
   │  │                          asset_pointer: "sediment://file_xxx"
   │  │
   │  └─ getAttachmentDownloadUrl ── GET /backend-api/files/download/{id}
   │      两步下载流程                 ?conversation_id={cid}&inline=false
   │                                  ◄── JSON: { download_url: "..." }
   │
   └─ downloadImageBytes ─── GET download_url ──────────────────► 下载真实图片二进制
      ├─ 携带 Authorization 头
      ├─ 验证 PNG 魔数 (89504e470d0a1a0a)
      └─ 哈希去重
```

**关键说明**：
- 图片下载是**两步流程**：第一步 GET `/backend-api/files/download/{id}` 返回 JSON（含 `download_url`），第二步访问 `download_url` 获取真实图片二进制
- 下载请求需携带 `Authorization` 头（SDK 内部已处理）
- SSE 流可能因网络错误中途断开，SDK 会通过轮询 conversation 回退获取图片 ID

### 进度事件

所有生图/生文件操作的进度事件结构相同：

```typescript
type ProgressEvent = {
  type: 'progress'
  stage: string          // 'starting' | 'responding' | 'polling-start' | 'polling' | 'polling-done' | 'downloading' | 'downloaded' | 'task_completed_no_result'
  progress?: number      // 0-100 进度百分比
  message?: string       // 人类可读的进度描述
  conversationId?: string // 会话 ID，可用于回溯完整会话内容
}

type ResultEvent<T> = {
  type: 'result'
  data: T               // 最终结果
}
```

| stage | 说明 |
|-------|------|
| `starting` | 准备会话并请求生成（图生图时还会先上传参考图） |
| `responding` | 模型已开始返回内容（assistant 消息开始） |
| `polling-start` | SSE 流结束，开始轮询图片结果 |
| `polling` | 正在轮询 conversation 等待图片 ID |
| `polling-done` | 轮询完成，已拿到图片指针 |
| `downloading` | 正在下载图片二进制 |
| `downloaded` | 下载完成，返回完整图片 Buffer |
| `task_completed_no_result` | 任务完成但未产出预期结果（如内容策略拦截返回纯文本），会抛出 `TaskCompletedNoResultError` |

---

## 文生文件（PPT/PSD/PDF）

免费账户和付费账户均可使用。

```typescript
for await (const event of provider.fileGeneration.generateStream({
  prompt: '设计一个产品宣传海报',
  fileType: 'psd',
})) {
  if (event.type === 'progress') {
    console.log(`[${event.stage}] ${event.message}`)
  }
  if (event.type === 'result') {
    for (const file of event.data.items) {
      // file.data     — Buffer，文件二进制数据
      // file.filename — 文件名
      // file.mimeType — MIME 类型
      // file.size     — 文件大小
    }
  }
}
```

**注意**：SDK 内部完成下载，返回的是已下载好的完整文件二进制数据（Buffer），调用者不需要再下载。

---

## 搜索

```typescript
const searchResult = await provider.api.search('最新AI技术进展')
console.log(searchResult.answer)
console.log(searchResult.sources)
```

---

## 日志系统

SDK 内部提供日志系统，调用者可通过 `logHandler` 接收所有内部操作日志：

```typescript
const provider = new ChatGPTProvider({
  accessToken: 'your-token',
  logHandler: (level, message, meta) => {
    // level: 'debug' | 'info' | 'warn' | 'error'
    // message: 操作描述
    // meta: 结构化元数据（含脱敏的请求头、conversationId 等）
    console.log(`[${level}] ${message}`, meta)
  },
  logLevel: 'debug',  // 最细粒度，默认 'warn'
})
```

### 日志内容

| 日志来源 | scope 前缀 | 说明 |
|----------|-----------|------|
| HTTP 请求 | `sdk` | 请求 URL、方法、脱敏请求头、响应状态 |
| HTTP 错误 | `sdk` | 错误信息、脱敏请求头（Authorization 只显示前20字符） |
| HTTP 重试 | `sdk` | 重试次数、等待时间、URL |
| 生图流程 | `sdk` | bootstrap、chat-requirements、上传、SSE 流、轮询、下载 |
| 进度事件 | 调用者 | `generateStream`/`editStream` 返回的进度事件 |

### 请求头脱敏

- **Authorization**：只显示前 20 字符 + `...`
- **Cookie**：只显示键名列表，不显示值
- **其他请求头**（`OAI-Device-Id`、`OAI-Session-Id` 等）：完整保留

---

## 底层 API 客户端

如需更细粒度的控制，可直接使用 `ChatGPTApiClient`：

```typescript
import { ChatGPTApiClient } from 'ai-unified-sdk/providers/chatgpt'

const api = new ChatGPTApiClient({
  accessToken: 'your-token',
  proxy: 'http://127.0.0.1:7897',
})

// 流式对话（原始 SSE 数据）
for await (const data of api.streamConversation(
  [{ role: 'user', content: '你好' }],
  'auto',
)) {
  console.log(data)
}

// 获取模型列表
const models = await api.listModels()

// 上传图片
const meta = await api.uploadImage('data:image/png;base64,...')

// 获取对话详情
const conversation = await api.getConversation('conversation-id')
```

---

## HttpClient 会话管理

SDK 内置 `HttpClient` 类，自动管理 Cookie 和重定向，类似 Python 的 `curl_cffi.Session`：

```typescript
import { HttpClient } from 'ai-unified-sdk'

const client = new HttpClient({
  defaultHeaders: { 'User-Agent': 'MyApp/1.0' },
  proxy: 'http://127.0.0.1:7897',
  timeout: 30000,
  retry: {
    retries: 3,
    retryDelay: 'exponential',  // 指数退避：1500ms, 3000ms, 6000ms
  },
  onLog: (level, message, meta) => {
    console.log(`[${level}] ${message}`, meta)
  },
})

// 自动管理 Cookie 和重定向
const response = await client.request('https://example.com/api', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ key: 'value' }),
})
```

### 重试策略

```typescript
// 固定间隔重试（每次等 2000ms）
retry: { retries: 3, retryDelay: 2000 }

// 指数退避重试（1500ms, 3000ms, 6000ms）
retry: { retries: 3, retryDelay: 'exponential' }

// 向后兼容：只传数字
retry: 3  // 等同于 { retries: 3, retryDelay: 1500 }
```

---

## PoW (Proof of Work) 工具

SDK 提供底层 PoW 计算工具，用于 ChatGPT 的 sentinel 验证：

```typescript
import { buildProofToken, buildLegacyRequirementsToken, parsePoWResources } from 'ai-unified-sdk'

// 从 HTML 中提取 PoW 资源
const { scriptSources, dataBuild } = parsePoWResources(htmlContent)

// 构建 legacy requirements token（用于 chat-requirements 请求）
const p = buildLegacyRequirementsToken(userAgent, scriptSources, dataBuild)

// 构建 proof token（用于对话请求头）
const proofToken = buildProofToken(seed, difficulty, userAgent, scriptSources, dataBuild)
```

---

## 配置选项

### ChatGPTProviderConfig

| 字段 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `accessToken` | `string` | - | 访问令牌，不传则匿名模式 |
| `proxy` | `string` | - | 代理地址 |
| `userAgent` | `string` | Edge UA | 自定义 User-Agent |
| `deviceId` | `string` | 随机 UUID | 自定义设备 ID |
| `sessionId` | `string` | 随机 UUID | 自定义会话 ID |
| `fingerprint` | `ChatGPTFingerprint` | - | 浏览器指纹 |
| `timeout` | `number` | 30000 | Provider 级请求超时（毫秒），覆盖 SDK 全局默认值 |
| `imagePollTimeout` | `number` | 90 | 生图轮询超时（秒） |
| `imagePollInitialWait` | `number` | 5 | 生图轮询初始等待（秒） |
| `imagePollInterval` | `number` | 2 | 生图轮询间隔（秒） |
| `logHandler` | `LogHandler` | - | 日志处理器，接收 SDK 内部操作日志 |
| `logLevel` | `string` | `'warn'` | 日志级别：`debug`/`info`/`warn`/`error`/`silent` |

### 三层超时架构

| 层级 | 配置项 | 默认值 | 说明 |
|------|--------|--------|------|
| SDK 全局默认 | `DEFAULT_TIMEOUT_MS` | 30000ms | 所有 Provider 共享 |
| Provider 实例 | `ChatGPTProviderConfig.timeout` | - | 覆盖全局默认 |
| 单次请求 | `req.timeoutMs` | - | 覆盖 Provider 级配置 |

---

## 错误处理

SDK 提供结构化错误类：

```typescript
import {
  AISDKError,
  AuthenticationError,
  NetworkError,
  ContentPolicyError,
  PollTimeoutError,
  TaskCompletedNoResultError,
  RegisterError,
  OAuthLoginError,
} from 'ai-unified-sdk'

try {
  for await (const event of provider.imageGeneration.generateStream({ prompt: '...' })) {
    // ...
  }
} catch (error) {
  if (error instanceof ContentPolicyError) {
    // 内容策略拦截（SSE 流中 blocked=true 且无图片）
    console.log('内容策略违规，traceId:', error.traceId) // conversationId
  } else if (error instanceof TaskCompletedNoResultError) {
    // 任务完成但未产出预期结果（如模型返回纯文本拒绝）
    console.log('任务完成无图片:', error.assistantContentType) // 'text'
    console.log('模型回复:', error.assistantText) // 拒绝文本
    console.log('conversationId:', error.conversationId) // 可回溯
    console.log('conversation JSON:', error.conversationJson) // 完整会话数据
  } else if (error instanceof PollTimeoutError) {
    // 轮询超时
    console.log('超时 conversationId:', error.conversationId)
    console.log('已等待:', error.waitedSecs, '秒')
    console.log('回退数据:', error.conversationJson) // 完整会话 JSON
  } else if (error instanceof NetworkError) {
    console.log('网络错误:', error.retryable ? '可重试' : '不可重试')
  } else if (error instanceof AuthenticationError) {
    console.log('认证失败:', error.authType)
  }
}
```

### 错误类一览

| 错误类 | code | 说明 |
|--------|------|------|
| `AISDKError` | - | 基类 |
| `AuthenticationError` | `AUTH_*` | 认证失败（token 过期/撤销/封号）。authType 包括：`token_expired`（生图时服务端返回 401，token 已失效，可刷新或重新登录后重试）、`password_login_failed`、`authorize_error`、`authorize_failed`、`unsupported_region`、`invalid_password`、`invalid_state`、`need_verification_code`、`need_push_auth`、`no_auth_code`、`token_exchange_failed`、`invalid_push_auth_url`、`push_auth_denied`、`push_auth_timeout`、`push_auth_validate_failed` |
| `NetworkError` | `NETWORK_TEMPORARY` / `NETWORK_PERMANENT` | 网络错误（retryable 区分） |
| `ContentPolicyError` | `CONTENT_POLICY_VIOLATION` | 内容策略拦截，traceId 为 conversationId |
| `PollTimeoutError` | `POLL_TIMEOUT` | 轮询超时，含 conversationJson 回退 |
| `TaskCompletedNoResultError` | `TASK_COMPLETED_NO_RESULT` | 任务完成但无预期结果，含 assistantText |
| `RegisterError` | `REGISTER_ERROR` | 注册失败 |
| `OAuthLoginError` | `OAUTH_LOGIN_ERROR` | OAuth 登录失败 |

---

## 常见问题

### Q: 对话返回 403 怎么办？

403 通常是因为 PoW token 无效或缺失。SDK 内部已自动处理 PoW 流程：
1. `bootstrap()` 访问首页获取 PoW 脚本资源
2. `getChatRequirements()` 获取 sentinel token 并计算 proof
3. 对话请求自动携带所有必要 token

如果仍然 403，检查：
- 代理是否正常
- `accessToken` 是否过期（用 `ChatGPTTokenRefresh.isTokenExpired()` 检查）
- 网络环境是否被 ChatGPT 风控

### Q: 如何获取 access_token？

四种方式：
1. **注册**：使用 `ChatGPTRegister.register()` 获取
2. **OAuth 登录**：使用 `ChatGPTOAuthLogin` 通过浏览器授权获取
3. **密码登录**（已移除）：自 v0.3.0 起 ChatGPT 密码登录能力 `ChatGPTPasswordLogin` 已删除，请使用 OAuth 登录或 OTP 登录获取 access_token
4. **OTP 登录**：使用 `ChatGPTOtpLogin` 通过邮箱验证码直接获取

### Q: 匿名模式有什么限制？

匿名模式不支持图片生成、搜索、可编辑文件等功能，且对话模型受限。

### Q: Cookie 和会话如何管理？

SDK 内部通过 `HttpClient` 自动管理 Cookie 和会话，调用者无需手动处理。所有请求（bootstrap、chat-requirements、conversation）共享同一个会话，Cookie 自动跟随。

### Q: 生图返回纯文本而非图片？

ChatGPT 可能因额度不足、内容策略等原因返回纯文本拒绝。此时：
- 如果 SSE 流中 `blocked=true`：抛出 `ContentPolicyError`
- 如果任务完成但 `content_type=text`：抛出 `TaskCompletedNoResultError`，包含 `assistantText`（拒绝文本）和 `conversationId`（可回溯）

### Q: SDK 是否进行文件操作？

SDK **不进行任何文件操作**（零 `fs` 模块引用）。所有文件/图片数据以 Buffer/base64 形式返回给调用者，由调用者决定如何存储。

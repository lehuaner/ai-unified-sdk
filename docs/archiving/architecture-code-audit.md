# AI Unified SDK 架构与代码质量审核报告

> **审核日期**: 2026-06-26
> **审核范围**: `src/` 全量源码（core、capabilities、auth、browser、captcha、providers、routing、utils）
> **编译状态**: `tsc --noEmit` 存在 **19 个类型错误**（详见第七节）

---

## 目录

- [一、架构总览](#一架构总览)
- [二、架构问题](#二架构问题)
- [三、Provider 一致性问题](#三provider-一致性问题)
- [四、代码质量问题](#四代码质量问题)
- [五、安全隐患](#五安全隐患)
- [六、测试覆盖](#六测试覆盖)
- [七、编译错误](#七编译错误)
- [八、问题优先级汇总](#八问题优先级汇总)
- [九、改进建议](#九改进建议)

---

## 一、架构总览

SDK 采用五层分层结构：

```
core/        基础架构层（config, errors, emitter, task, middleware, base-provider, context, logger, constants）
  ↓
capabilities/ + auth/   能力接口契约层（定义统一接口）
  ↓
providers/   具体厂商实现层（chatgpt, bytedance, runninghub, pippit, xyq）
  ↓
routing/     统一路由聚合层（UnifiedRouter 泛型基类 + 3 个子类）
  ↓
sdk.ts       门面层（AISDK 主类）
```

**分层方向基本清晰**，Provider 单向依赖 core，core 不反向依赖 Provider。但存在大量"定义完备但零接线"的基础设施、Provider 间实现模式分歧显著、以及多处代码重复。

---

## 二、架构问题

### 2.1 [P0] 中间件系统完全未接线

`src/core/middleware.ts` 定义了 `composeMiddleware`、`Middleware` 接口、`loggingMiddleware`、`errorNormalizeMiddleware`。`src/sdk.ts` 构造函数收集了 `this.middlewares`，但**全局搜索 `composeMiddleware` 的调用，仅在定义文件出现，无任何调用点**。

```
sdk.ts:59    this.middlewares = [errorNormalizeMiddleware(), ...]
sdk.ts:64    this.middlewares.push(loggingMiddleware())
```

中间件被收集后从未 compose 也从未 apply 到任何请求上。用户传入的自定义中间件**完全无效**。

### 2.2 [P0] 事件系统完全未接线

`src/core/emitter.ts` 定义了 `EventEmitter` 基类和 `SDKEvents`（16 种事件：`task:created`、`provider:error`、`request:start` 等）。`AISDK` 和 `BaseProvider` 均继承 `EventEmitter`。

**全局搜索 `this.emit(` 的调用，零结果**。用户可以调用 `sdk.on('task:created', handler)`，但永远不会收到任何事件。整个事件系统是死代码。

### 2.3 [P0] providerConfig 三层覆盖"Provider 层"断链

`src/core/config.ts` 注释声明"三层覆盖：全局默认 → SDK 实例 → Provider → 单次请求"。`BaseProvider` 声明了 `abstract readonly providerConfig?`，各 Provider 也都实现了它。但 `AISDK` 的 `getConfig()` 和 `updateConfig()` **只操作全局 config，从不读取任何 Provider 的 `providerConfig`**。Provider 级配置（timeout/retries）不生效。

### 2.4 [P1] RequestContext 完全未使用

`src/core/context.ts` 定义了 `RequestContext` 接口和 `createRequestContext` 工厂函数，但**仅在 `context.ts` 和 `middleware.ts` 内部引用**。没有任何 Provider 或 capability 在发起请求时创建上下文。链路追踪（traceId/requestId）不生效。

### 2.5 [P1] pippit/xyq image-generation 未接入路由

`src/sdk.ts` 初始化路由器时，`UnifiedImageGeneration` 只接入了 chatgpt、runninghub、bytedance。pippit 和 xyq 均声明支持 image-generation 但**从未被传入路由器**。即使用户配置了 pippit/xyq，`sdk.imageGeneration` 的 auto 路由也永远不会选择它们。

### 2.6 [P1] Provider 注册硬编码，违反开闭原则

`src/sdk.ts` 中 Provider 注册是 5 个 `if` 分支硬编码。新增 Provider 需修改 4+ 处：
1. `ProviderConfigs` 接口
2. 构造函数新增 `if` 分支
3. 新增类型化 getter
4. `src/index.ts` 导出

`addProvider(name, provider)` 方法本可支持动态注册，但构造函数没有利用它。

### 2.7 [P2] 循环依赖与类型复制

依赖链：`core/index.ts` → `core/base-provider.ts` → `capabilities/index.ts`（import type）→ `capabilities/shared.ts` → `core/task.ts`（import type）→ 回到 core。

开发者意识到循环依赖，选择**复制类型定义**来规避：`TaskType`（task.ts）与 `CapabilityType`（base-provider.ts）是完全相同的联合类型。两份相同定义后续若不一致会引入隐蔽 bug。

### 2.8 [P2] 路由器构造函数位置参数硬编码

`UnifiedImageGeneration` 构造函数使用固定位置参数而非 `Map/Record` 入参。新增支持图像生成的 Provider 必须修改构造函数签名 + 所有调用方。`UnifiedVideoGeneration`/`UnifiedAudioGeneration` 同样如此。

### 2.9 [P2] 入口导出不一致

`src/routing/index.ts` 导出全部 3 个路由器 + 基类，但 `src/index.ts` 只导出了 `UnifiedImageGeneration`。`UnifiedVideoGeneration`、`UnifiedAudioGeneration`、`UnifiedRouter` 均未从入口导出。且 `sdk.ts` 直接从具体文件导入路由器而非走 barrel，风格不一致。

### 2.10 [P2] chat 能力无路由层

`src/sdk.ts` 中 chat 直接硬编码到 chatgpt，没有 `UnifiedChat` 路由器。而 image/video/audio 都有路由层，设计不统一。

### 2.11 [P3] 死代码汇总

| 死代码 | 位置 | 说明 |
|--------|------|------|
| `requireCapability()` | `base-provider.ts:89-105` | 从未被调用 |
| `TaskEventType` / `TaskEvent` | `task.ts:54-71` | 从未使用 |
| `TaskResult<T>` | `task.ts:50-52` | 从未使用 |
| `SDKEvents` 全部 16 事件 | `emitter.ts:44-64` | 从未触发 |
| `RequestContext` | `context.ts` | 从未使用 |
| `composeMiddleware` | `middleware.ts` | 从未调用 |

### 2.12 [P3] auto 路由无故障转移

auto 路由策略硬编码优先级列表，`resolveAuto` 只取第一个已注册的 Provider，**无故障转移**（某 Provider 失败不会自动尝试下一个），无负载均衡。

### 2.13 [P3] close() 资源释放不完整

`src/sdk.ts` 的 `close()` 只关闭了 browserPool 和 captcha，未关闭各 Provider 持有的 HTTP 连接（如 RunningHub 的 RHClient、各 Provider 的 HttpClient）。若 Provider 内部有 keep-alive 连接池，close 后可能泄漏。

---

## 三、Provider 一致性问题

### 3.1 [高] client.ts 语义在不同 Provider 中完全不同

| Provider | client.ts 内容 | Provider 类位置 |
|---|---|---|
| bytedance | `ByteDanceClient`（HTTP 客户端 + 业务方法） | `index.ts` |
| runninghub | `RHClient`（纯 HTTP 客户端） | `index.ts` |
| pippit | `PippitClient`（纯 HTTP 客户端） | `index.ts` |
| xyq | `XiaoYunqueClient`（纯 HTTP 客户端） | `index.ts` |
| **chatgpt** | **`ChatGPTProvider`（Provider 类本身）** | **client.ts** |

chatgpt 的 `client.ts` 定义的是 Provider 类，而其他四个的 `client.ts` 都是 HTTP 客户端。chatgpt 的 HTTP/状态层被拆到独立的 `api.ts` + `api-context.ts`。

**业务逻辑分层也不一致**：bytedance 把业务方法写在 `client.ts` 里，`modules/` 沦为无意义透传包装；runninghub 的 `client.ts` 是纯 HTTP，业务逻辑全部在 `modules/`。

### 3.2 [高] pippit 与 xyq 的 image-generation.ts 近乎完全重复

两个文件各 92 行，**仅差 3 处字符串**：Provider 名（`'pippit'` vs `'xyq'`）、默认模型、类名。generate/generateStream/submit 逻辑逐字相同。应参数化为一个共享基类。

### 3.3 [高] pippit 与 xyq 的 constants.ts API_PATHS 逐字重复

`pippit/constants.ts` 与 `xyq/constants.ts` 的 `API_PATHS` 16 个路径**逐字相同**，注释都写着"共享 API 路径（xyq/pippit 共用）"却没有真正共享。应提取到 `_shared/`。

### 3.4 [高] xyq 跨 Provider 硬依赖 bytedance utils

```typescript
// xyq/client.ts:15-16
import { computeSign } from '../bytedance/utils/sign.js'
import { computeXBogus, computeXGnarly } from '../bytedance/utils/waf.js'
```

xyq 硬依赖 bytedance，破坏了 Provider 间的隔离原则。签名工具应下沉到 `_shared/` 或 `utils/`。

### 3.5 [中] chatgpt api-file.ts 794 行过大

同时承载"可编辑文件导出（PSD/PPT）+ Sandbox 文件生成 + 文件下载 + 文件上传"四大功能。建议至少按"导出/生成"与"上传/下载"拆分。

### 3.6 [中] chatgpt api.ts 沦为样板委托层

重构后 `ChatGPTApiClient` 仅是约 30 个单行委托方法（如 `streamConversation` → `return streamConversation(this._ctx, ...)`），增加了维护成本。

### 3.7 [中] base-capability.ts 位置不一致

bytedance 放在 `capabilities/base-capability.ts`，runninghub 放在 Provider 根目录 `base-capability.ts`，且 runninghub 的 `capabilities/` 没有 `index.ts`。

### 3.8 [中] runninghub RHAuth 未实现标准认证接口

`RHAuth`（`auth/api-key-auth.ts`）没有实现任何标准能力接口，仅提供 `validate(apiKey)`。其 OAuth/register 接口在代码中以注释占位，未落地。

### 3.9 [中] runninghub index.ts 未使用 override 关键字

其他 Provider 均使用 `override` 关键字标记方法重写，runninghub 未使用。

### 3.10 [低] chatgpt 内部 sanitizeHeaders 重复

`auth/auth-base.ts` 与 `api-context.ts` 中各有一份 `sanitizeHeaders`，逻辑高度重复。

### 3.11 [低] chatgpt index.ts 导出过宽

纯 re-export，额外导出了 `ChatGPTApiClient`、`regex`、`parseUnifiedOutput` 等内部实现细节。

---

## 四、代码质量问题

### 4.1 [P0] CDP Session 泄漏风险

`src/captcha/bytedance/slider-dragger.ts:107-170` — CDP session 创建后，如果拖拽过程中 `cdp.send` 抛出异常，`cdp.detach()` 不会被执行。**应使用 try/finally 包裹**。

### 4.2 [P0] HTTP 主请求无超时

`src/utils/http-client.ts` — `request()` 方法（带 Cookie 管理的请求）**没有设置超时**，而 `bareRequest()` 有超时。通过 `request()` 发出的请求可能无限期挂起。

### 4.3 [P0] 信号量与浏览器等待队列竞态

`src/browser/browser-pool.ts` — `_acquireSemaphore()` 和 `_acquireBrowser()` 使用**同一个** `_waiters` 队列，但服务逻辑不同。如果信号量释放时排在队首的是浏览器等待者，它会被唤醒但信号量不会被消耗，导致信号量等待者可能永远不被唤醒。这是**设计层面的竞态条件**。

### 4.4 [P1] Fire-and-forget Promise 吞掉错误

`src/browser/browser-wrapper.ts:67-79` — 请求拦截中的 `void req.continue()` / `void req.abort()` 是 fire-and-forget，如果 Promise reject 会被静默丢弃。

`src/browser/browser-pool.ts:365` — 空闲回收时 `void this._closeAllBrowsers()`，关闭失败被吞。

### 4.5 [P1] any 类型滥用（21 处）

关键位置：
- `captcha/bytedance/captcha-engine.ts:123-124` — `let captchaGetData: any = null`
- `captcha/bytedance/captcha-engine.ts:195` — `(globalThis as any).document.querySelector`
- `captcha/bytedance/slider-dragger.ts:51` — `for (const el of all as any)`
- `captcha/bytedance/http-client.ts:177` — `(response.headers as any).getSetCookie?.()`
- `browser/anti-detection.ts` — 4 处 `as any`

### 4.6 [P1] 代理初始化竞态

`src/utils/http-client.ts:243-253` — `proxyInitialized` 标志不是原子操作。两个请求同时调用 `ensureProxy()` 时，第二个看到 `true` 直接返回，但代理尚未设置完成，会走直连。

### 4.7 [P1] 浏览器实例串行关闭

`src/browser/browser-pool.ts:378-385` — `_closeAllBrowsers()` 使用 `for...of` + `await` 串行关闭，如果某个浏览器关闭卡住，后续的无法关闭。应使用 `Promise.allSettled()` 并行关闭。

### 4.8 [P1] 请求拦截监听器未清理

`src/browser/browser-wrapper.ts:66-79` — `newPage()` 中设置的 `page.on('request', ...)` 监听器从未被显式移除。Page 复用时旧监听器会累积。

### 4.9 [P2] 静默 catch 散布

以下位置的 catch 块仅注释"忽略"而未记录任何日志：
- `captcha/bytedance/captcha-engine.ts:139-141` — 非 JSON 响应解析失败
- `captcha/bytedance/captcha-engine.ts:240-241` — 移除监听器失败
- `providers/bytedance/auth/qr-login.ts:106-107` — 二维码响应解析失败
- `providers/bytedance/auth/qr-login.ts:261-262` — cleanup 失败

### 4.10 [P2] JWT 解码二次解析无错误处理

`src/utils/jwt.ts:28-32` — catch 块中的 fallback `JSON.parse` 没有错误处理，如果两种编码都失败，会抛出难以理解的错误。

### 4.11 [P2] 非空断言脆弱性

`src/utils/http-client.ts:117` — 重试循环后使用 `response!` 断言，如果循环逻辑被修改可能引入 undefined。

### 4.12 [P2] DEFAULT_UA 重复定义（4 处）

相同的 User-Agent 字符串在 4 处重复定义：
- `browser/browser-wrapper.ts:7-9`
- `captcha/adapters/jimeng-adapter.ts:25-27`
- `captcha/adapters/xiaoyunque-adapter.ts:23-24`
- `providers/bytedance/constants.ts`（通过 `SHARED_UA` 引入）

应统一到 `src/core/constants.ts`。

### 4.13 [P2] jimeng-adapter 与 xiaoyunque-adapter 约 90% 重复

两个文件各约 310 行，唯一差异是产品常量。`triggerCaptcha()` 和 `onVerified()` 方法几乎逐行复制。

### 4.14 [P1] xiaoyunque-adapter 存在 9 个 TODO

该适配器基于即梦逻辑复制但**所有关键 API 端点都未经验证**：
- 域名未确认（暂用 `xiaoyunque.jianying.com`）
- aid 可能与即梦不同
- account/info、send_code 接口路径是否一致未确认
- Referer 路径未确认
- verify_data 结构是否与即梦一致未确认

**该适配器可能在实际使用中完全不可用。**

---

## 五、安全隐患

### 5.1 [P1] 代理失败导致 IP 泄漏

`src/utils/http-client.ts:243-253` — 用户配置了代理但代理初始化失败时（undici 不可用），catch 块完全为空，请求会直接走直连，可能暴露真实 IP。应至少记录 warn 日志或抛出错误。

### 5.2 [P2] 硬编码签名密钥

`src/providers/bytedance/constants.ts:53,56`:
```typescript
export const SIGN_SECRET = '9e2c'
export const SIGN_SALT = '11ac'
```

虽然是逆向得到的固定值，但仍应考虑从配置或环境变量注入。

### 5.3 [P3] 敏感信息日志

`src/providers/bytedance/auth/qr-login.ts:128` — 记录二维码 token：
```typescript
this.logger.log('info', '已获取二维码', { token: qrData.token })
```

### 5.4 [P3] 反检测脚本注入

`src/browser/anti-detection.ts` — 整个文件在浏览器中伪造指纹信息（WebGL、plugins、硬件信息等）。`navigator.permissions.query` 的覆盖可能被高级反爬检测识别。

---

## 六、测试覆盖

### 已有测试（约 32 个测试文件）

| 目录 | 测试文件数 | 覆盖情况 |
|------|-----------|---------|
| `test/utils/` | 5 | retry, concurrency, base64, file, pkce |
| `test/browser/` | 1 | browser-pool（仅逻辑测试） |
| `test/captcha/bytedance/` | 5 | slider-dragger, bytedance-captcha, http-client, gap-detector, url-builder |
| `test/captcha/adapters/` | 2 | jimeng-adapter, xiaoyunque-adapter |
| `test/providers/bytedance/` | 8 | client, sign, xor, waf, capabilities, auth |
| `test/providers/runninghub/` | 7 | client, model, model-discovery, capabilities, auth |
| `test/providers/chatgpt/` | 8 | auth, constants, regex, protocol, account |
| `test/core/` | 4 | errors, context, emitter, config |
| `test/` | 2 | sdk, sdk-captcha |

### 关键测试缺口

| 缺失测试的文件 | 严重程度 | 原因 |
|---------------|---------|------|
| `src/utils/http-client.ts` | **高** | 核心 HTTP 客户端，含重试/Cookie/重定向逻辑，无任何测试 |
| `src/utils/poll.ts` | **高** | 轮询工具被多个 Provider 使用，无测试 |
| `src/utils/sse.ts` | **中** | SSE 解析逻辑，无测试 |
| `src/utils/jwt.ts` | **中** | JWT 解码逻辑，无测试 |
| `src/utils/http-error.ts` | **中** | HTTP 错误处理，无测试 |
| `src/captcha/bytedance/captcha-engine.ts` | **高** | 验证码核心引擎，无直接单元测试 |
| `src/browser/browser-wrapper.ts` | **中** | 浏览器包装器，无独立测试 |

**注意**：`test/browser/browser-pool.test.ts` 仅测试了构造、close、超时等边界情况，未测试实际的 acquirePage → ensurePage → release 生命周期和并发控制逻辑。

---

## 七、编译错误

`tsc --noEmit` 存在 **19 个类型错误**，分为两类：

### 7.1 Headers.entries() 类型缺失（14 处）

`Headers.entries()` 在运行时可用，但 TypeScript 类型定义中未包含。涉及文件：
- `src/utils/http-client.ts`（3 处）
- `src/providers/chatgpt/auth/password-login.ts`（5 处）
- `src/providers/chatgpt/auth/register.ts`（6 处）

### 7.2 Buffer 不能赋值给 BodyInit（4 处）

`Buffer<ArrayBufferLike>` 缺少 `URLSearchParams` 的属性。涉及文件：
- `src/providers/chatgpt/api-file.ts:849`
- `src/providers/chatgpt/api-image.ts:261`
- `src/providers/runninghub/client.ts:237,295`

### 7.3 RequestInit.dispatcher 属性不存在（1 处）

`src/providers/chatgpt/utils/sentinel.ts:158` — `RequestInit` 类型中无 `dispatcher` 属性（undici 扩展）。

**修复方向**：添加 undici 类型引用，或对 Headers/RequestInit 做局部类型扩展。

---

## 八、问题优先级汇总

### P0 — 需立即修复

| # | 问题 | 位置 | 影响 |
|---|------|------|------|
| 1 | 中间件系统未接线 | `sdk.ts` middlewares 收集后未用 | 用户自定义中间件完全无效 |
| 2 | 事件系统未接线 | 全局零 emit 调用 | 事件订阅功能完全失效 |
| 3 | providerConfig Provider 层断链 | `sdk.ts` getConfig/updateConfig | Provider 级配置不生效 |
| 4 | CDP Session 泄漏 | `slider-dragger.ts:107-170` | 异常时 CDP session 不释放 |
| 5 | HTTP 主请求无超时 | `http-client.ts` request() | 请求可能无限期挂起 |
| 6 | 信号量与浏览器等待队列竞态 | `browser-pool.ts` _waiters | 信号量等待者可能永远不被唤醒 |
| 7 | 19 个编译错误 | 多处 | `tsc --noEmit` 失败 |

### P1 — 应尽快修复

| # | 问题 | 位置 | 影响 |
|---|------|------|------|
| 8 | RequestContext 完全未使用 | `context.ts` | 链路追踪不生效 |
| 9 | pippit/xyq 未接入路由 | `sdk.ts` 路由初始化 | auto 路由永不选这两个 Provider |
| 10 | Provider 注册硬编码 | `sdk.ts` 构造函数 | 违反开闭原则 |
| 11 | pippit/xyq image-generation 重复 | 两个 capabilities/ | 92 行逐字重复 |
| 12 | pippit/xyq constants 重复 | 两个 constants.ts | 16 个路径逐字重复 |
| 13 | xyq 跨 Provider 硬依赖 bytedance | `xyq/client.ts:15-16` | 破坏 Provider 隔离 |
| 14 | chatgpt client.ts 语义不一致 | `chatgpt/client.ts` | 文件命名误导 |
| 15 | 代理初始化竞态 | `http-client.ts:243-253` | 并发请求可能走直连 |
| 16 | 代理失败静默忽略 | `http-client.ts` catch | IP 泄漏风险 |
| 17 | Fire-and-forget 吞错误 | `browser-wrapper.ts`, `browser-pool.ts` | 错误被静默丢弃 |
| 18 | 浏览器串行关闭 | `browser-pool.ts:378-385` | 一个卡住全部卡住 |
| 19 | 请求拦截监听器未清理 | `browser-wrapper.ts:66-79` | Page 复用时监听器累积 |
| 20 | xiaoyunque-adapter 9 个 TODO | `xiaoyunque-adapter.ts` | 适配器可能完全不可用 |
| 21 | any 类型滥用（21 处） | 多处 | 类型安全缺失 |
| 22 | 核心工具函数缺测试 | http-client, poll, sse, jwt | 关键路径无测试保护 |

### P2 — 可后续优化

| # | 问题 | 位置 |
|---|------|------|
| 23 | chatgpt api-file.ts 794 行过大 | `api-file.ts` |
| 24 | chatgpt api.ts 样板委托层 | `api.ts` |
| 25 | bytedance modules/ 无意义透传 | `modules/account.ts`, `history.ts` |
| 26 | base-capability.ts 位置不一致 | bytedance vs runninghub |
| 27 | runninghub RHAuth 未实现标准接口 | `auth/api-key-auth.ts` |
| 28 | 循环依赖 + 类型复制 | task.ts vs base-provider.ts |
| 29 | 路由器构造函数位置参数硬编码 | routing/*.ts |
| 30 | 入口导出不一致 | `index.ts` 只导出 image 路由器 |
| 31 | chat 能力无路由层 | `sdk.ts` |
| 32 | jimeng/xiaoyunque 适配器 90% 重复 | adapters/*.ts |
| 33 | DEFAULT_UA 重复 4 处 | 多处 |
| 34 | 静默 catch 散布 | 多处 |
| 35 | JWT 二次解析无错误处理 | `jwt.ts:28-32` |
| 36 | 硬编码签名密钥 | `bytedance/constants.ts` |
| 37 | runninghub 缺 modules/index.ts | `runninghub/modules/` |

### P3 — 低优先级

| # | 问题 | 位置 |
|---|------|------|
| 38 | 死代码（requireCapability, TaskEventType 等） | core/ |
| 39 | auto 路由无故障转移 | routing/ |
| 40 | close() 未释放 Provider HTTP 连接 | `sdk.ts` |
| 41 | 敏感信息日志 | `qr-login.ts` |
| 42 | chatgpt 内部 sanitizeHeaders 重复 | auth-base.ts vs api-context.ts |
| 43 | chatgpt index.ts 导出过宽 | `chatgpt/index.ts` |

---

## 九、改进建议

### 9.1 架构层面

1. **接线或移除死系统**：要么把中间件 + 上下文真正接入 capability 请求链（在 `UnifiedRouter.generate` 或各 capability 实现中包裹 `composeMiddleware`），要么移除 middleware/context 模块减少误导。
2. **实现 providerConfig 合并**：在路由器或 capability 调用时，将 `provider.providerConfig` 合入请求级 config，兑现"三层覆盖"承诺。
3. **Provider 动态注册**：改为 `Map<string, ProviderFactory>`，构造函数遍历配置自动实例化，消除 if 分支和 getter 硬编码。
4. **路由器入参改为 Record**：`constructor(providers: Record<string, TCap | null>)`，配合基类 `registerProvider`，新增 Provider 零改动。
5. **补全路由覆盖**：将 pippit/xyq 接入 UnifiedImageGeneration；评估 chat 是否需要路由层。
6. **消除类型复制**：将 `CapabilityType`/`TaskType` 统一定义在 task.ts 或独立的 types 文件。
7. **事件接线**：在关键路径调用 `this.emit()`，或移除 SDKEvents 减少误导。

### 9.2 Provider 一致性

1. **统一 client.ts 语义**：所有 Provider 的 `client.ts` 统一为 HTTP 客户端，Provider 类放在 `index.ts`。
2. **提取 pippit/xyq 共享代码**：image-generation 基类 + API_PATHS 常量提取到 `_shared/`。
3. **下沉签名工具**：将 bytedance 的 sign/waf 工具移到 `_shared/` 或 `utils/`，消除 xyq 对 bytedance 的跨 Provider 依赖。
4. **统一 base-capability 位置**：所有 Provider 的 base-capability 统一放在 `capabilities/` 目录。
5. **拆分 chatgpt api-file.ts**：按功能拆分为 export/generate 和 upload/download。

### 9.3 代码质量

1. **CDP session 加 try/finally**：确保异常时 `cdp.detach()` 执行。
2. **HTTP request() 加超时**：与 bareRequest() 保持一致。
3. **修复 browser-pool 等待队列**：信号量等待者和浏览器等待者使用不同队列。
4. **浏览器并行关闭**：`Promise.allSettled()` 替代串行 `for...of await`。
5. **代理初始化加锁**：使用 Promise 缓存避免竞态，失败时抛错或 warn。
6. **清理 any 类型**：定义 captcha-engine 响应接口，使用类型守卫替代 `as any`。
7. **补充核心工具测试**：优先覆盖 http-client、poll、sse、jwt。

### 9.4 编译修复

1. 添加 `@types/node` 中的 Headers/RequestInit 扩展，或引入 undici 类型。
2. Buffer 传给 fetch 时先转为 `Uint8Array` 或使用 `new Blob([buffer])`。
3. sentinel.ts 的 `dispatcher` 属性添加类型声明。

---

## 附录：统计数据

| 指标 | 数值 |
|------|------|
| 源码文件总数（src/） | 约 95 个 .ts 文件 |
| Provider 数量 | 5 个（chatgpt, bytedance, runninghub, pippit, xyq） |
| 最大单文件行数 | `chatgpt/api-file.ts`（794 行） |
| 编译错误数 | 19 个 |
| 测试文件数 | 约 32 个 |
| P0 问题数 | 7 个 |
| P1 问题数 | 15 个 |
| P2 问题数 | 15 个 |
| P3 问题数 | 6 个 |
| any 使用次数 | 21 处 |
| TODO 标记数 | 9 个（均在 xiaoyunque-adapter） |

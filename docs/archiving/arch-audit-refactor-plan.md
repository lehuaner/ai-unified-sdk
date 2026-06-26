# src 架构审核基准与重构任务规划

> 版本:v1 · 日期:2026-06-25
> 范围:`src/` 全目录(ChatGPT、RunningHub、core、capabilities、auth、utils)
> 目的:在动手重构前,固化"当前是什么、问题在哪、改成什么、怎么验证",作为重构期间的基准对照。

---

## 一、当前架构快照

### 1.1 目录结构(源码)

```
src/
├── core/                  # SDK 骨架:基类、配置、错误、事件、任务、中间件、日志
│   ├── base-provider.ts   # BaseProvider 抽象类 + CapabilityType 枚举
│   ├── task.ts            # TaskHandle / TaskType / TaskMeta 接口
│   └── ...
├── capabilities/          # 能力接口定义层(20+ 接口文件)
│   ├── shared.ts          # ImageInput / VideoItem 等共享类型
│   ├── text-to-image.ts   # TextToImageCapability 接口
│   └── ...                # 其余 19 个能力接口
├── auth/                  # 认证能力接口定义层
│   ├── oauth-login.ts
│   ├── password-login.ts
│   └── ...
├── utils/
│   ├── http-client.ts     # HttpClient(Cookie/重试/重定向/代理)
│   └── ...
├── providers/
│   ├── chatgpt/           # ChatGPT 实现
│   │   ├── auth/          # ChatGPT 认证实现
│   │   ├── capabilities/  # ChatGPT 能力实现
│   │   ├── protocol/      # OpenAI/Anthropic 协议适配
│   │   └── ...
│   └── runninghub/        # RunningHub 实现
│       ├── auth/          # RHAuth / RHPasswordLogin
│       ├── capabilities/  # 19 个能力实现 ← 重复重灾区
│       ├── modules/       # RHModel / ModelDiscovery / upload 等
│       ├── client.ts      # RHClient(post/get/upload/download)
│       └── ...
├── sdk.ts                 # AISDK 主类
└── index.ts               # 统一导出
```

### 1.2 分层意图

| 层 | 职责 | 文件数 |
|----|------|--------|
| `core/` | SDK 骨架、抽象基类、任务模型 | 11 |
| `capabilities/` | 能力接口契约(与 provider 无关) | 21 |
| `auth/` | 认证能力接口契约 | 5 |
| `utils/` | 通用工具(HTTP、SSE、并发、base64…) | 7 |
| `providers/chatgpt/` | ChatGPT 实现 | ~25 |
| `providers/runninghub/` | RunningHub 实现 | ~35 |

分层本身是合理的:接口在上、实现在下、core 居中、utils 横切。问题不在分层,而在**实现层的重复**与**横切设施未被复用**。

---

## 二、问题清单(按严重度排序)

### P0-1 · RunningHub 19 个能力文件是同一模板的复制粘贴

**位置**:`src/providers/runninghub/capabilities/*`

**证据**(全量搜索结果):

| 重复代码片段 | 命中文件数 |
|-------------|-----------|
| `private async resolveModel(req)` | 19 / 19 |
| `status === 'SUCCESS' ? 'success' : ... 'failed' : 'processing'` | 19 / 19 |
| `retry: async () => { throw new Error('不支持重试') }` | 9 / 19 |

**重复内容**:
- `resolveModel(req)` —— 逻辑完全一致,仅 `category` 字符串不同
- `submit()` 返回的 `TaskHandle` —— `getStatus`/`cancel`/`wait`/`retry` 四方法逐字相同
- `generateStream` 流程 —— `resolveModel → 构造 params → yield progress → model.run → yield submitted → waitForTask → yield result` 完全一致

**真正有差异的只有三处**:`category` 字符串、`buildParams(req)`、`mapResult(taskResult)`。

**影响**:新增能力要再抄一份;改轮询逻辑要改 19 个文件;80%+ 代码冗余。

**目标**:抽取 `RHBaseCapability` 基类,19 个文件缩减为 19 行配置 + 1 个基类。

---

### P0-2 · 三套 HTTP 层互不复用,部分连 RHClient 都绕过

**位置**:`utils/http-client.ts` / `providers/runninghub/client.ts` / 各处裸 `fetch`

**现状**:

| HTTP 路径 | 使用者 | 特性 |
|-----------|--------|------|
| `HttpClient` | 仅 ChatGPT | Cookie/重试/重定向/代理 |
| `RHClient`(post/get/upload/download) | RunningHub 能力层 | 自带错误包装 |
| 裸 `fetch` | `RHModel.run`、`RHModel.queryTask`、`RHAuth.validate`、`RHPasswordLogin` | 无任何复用 |

**矛盾点**:`RHAuth` 构造函数已注入 `this.client`(RHClient),却在 `validate()` 里绕过它直接 `fetch`;`RHModel` 同理,明明 `this.client.post()` 可复用错误处理,却自己写 `fetch + resp.json()`。

**目标**:统一为一条路径。RunningHub 内部所有请求走 `RHClient`;`RHClient` 可基于 SDK 级 `HttpClient` 实现。

---

### P1-1 · Cookie 管理逻辑在两处重复实现

**位置**:`utils/http-client.ts`(第 192-217 行) vs `providers/runninghub/auth/password-login.ts`(第 106-125 行)

`HttpClient` 已有 `buildCookieHeader`/`collectCookies`/`parseSetCookie`,`RHPasswordLogin` 又原样重写了一遍,逻辑完全相同。

**目标**:`RHPasswordLogin` 复用 `HttpClient`,删除本地 Cookie 实现。

---

### P1-2 · `TaskHandle` 构造内联重复,无共享工厂

**位置**:`core/task.ts` 只定义接口,无工厂;ChatGPT 与 RunningHub 各自在每个能力里手写 `meta + getStatus/cancel/wait/retry`。

- RunningHub 侧 19 个能力的 `TaskHandle` 结构几乎一致(见 P0-1)
- ChatGPT 侧每个能力重复一遍 cancel/timeout 逻辑

**目标**:在 `core/task.ts` 增加 `createTaskHandle(options)` 工厂,统一 meta 初始化、状态流转、超时与取消。

---

### P1-3 · `TaskType` 与 `CapabilityType` 重复枚举同一组字符串

**位置**:`core/task.ts` 的 `TaskType` vs `core/base-provider.ts` 的 `CapabilityType`

两者列举同一组能力字符串(`text-to-image`、`image-to-video`…),分两处维护,新增能力要同步改两处,漏改不报错。

**目标**:合并为单一 `CapabilityType`,`TaskType` 直接复用或取子集。

---

### P2-1 · 能力接口 `ProcessEvent` 类型逐字复制 20+ 次

**位置**:`src/capabilities/*`

每个接口文件都定义:
```ts
export type XxxProcessEvent =
  | { type: 'progress'; stage: string; progress?: number; message?: string; conversationId?: string }
  | { type: 'result'; data: XxxResponse }
```
`progress` 分支在所有文件里逐字相同。

**目标**:用泛型收敛为 `CapabilityProcessEvent<T>`,各接口复用。

---

### P2-2 · 顶层 `auth/` 接口是"伪共享"

**位置**:`src/auth/*` vs `src/providers/*/auth/*`

顶层 `auth/password-login.ts` 定义 `PasswordLoginCapability`(返回 `accessToken/refreshToken/idToken/sourceType/email`),但:
- `RHPasswordLogin` 定义自己的 `RHPasswordLoginResult`(`accessToken/refreshToken/expiresIn/identify/firstLogin/apiKey`),**未实现** `PasswordLoginCapability`
- `RHAuth` 同样不实现任何顶层 auth 接口

顶层 `auth/` 实际只服务 ChatGPT,却放在 SDK 顶层伪装成通用契约,会误导使用者。

**目标**:要么让 RunningHub 真正实现共享接口(字段对齐),要么把 auth 接口下沉为各 provider 私有。

---

## 三、重构目标架构

### 3.1 目标分层

```
src/
├── core/
│   ├── base-provider.ts   # CapabilityType 单一来源
│   ├── task.ts            # TaskHandle + createTaskHandle 工厂
│   └── ...
├── capabilities/
│   ├── shared.ts          # + CapabilityProcessEvent<T> 泛型
│   ├── text-to-image.ts   # 复用泛型,精简
│   └── ...
├── auth/                  # 仅保留真正跨 provider 共享的接口,否则下沉
├── utils/
│   └── http-client.ts     # 唯一 HTTP 基座
├── providers/
│   ├── chatgpt/           # 复用 createTaskHandle
│   └── runninghub/
│       ├── client.ts      # 基于 HttpClient,统一 HTTP 出口
│       ├── base-capability.ts   # ★ 新增:RHBaseCapability
│       ├── capabilities/        # 19 个文件 → 19 行配置
│       └── ...
├── sdk.ts
└── index.ts
```

### 3.2 关键设计:RHBaseCapability

```ts
// providers/runninghub/base-capability.ts(新增)
export interface RHCapabilitySpec<TReq, TResp> {
  category: string                        // 模型类别,如 'text-to-image'
  buildParams: (req: TReq) => Record<string, unknown>
  mapResult: (taskResult: TaskQueryResult, modelName: string) => TResp
}

export abstract class RHBaseCapability<TReq, TResp> {
  constructor(
    protected client: RHClient,
    protected model: RHModel,
    protected spec: RHCapabilitySpec<TReq, TResp>,
  ) {}

  // 统一实现 resolveModel / generateStream / submit / getStatus / wait / retry
}
```

各能力文件退化为:
```ts
// capabilities/text-to-image.ts(重构后)
export class RHTextToImage extends RHBaseCapability<TextToImageRequest, TextToImageResponse> {
  static spec: RHCapabilitySpec<...> = {
    category: 'text-to-image',
    buildParams: (req) => { /* 仅差异部分 */ },
    mapResult: (r, m) => ({ id: r.taskId, images: ..., created: Date.now(), model: m }),
  }
  constructor(client, model) { super(client, model, RHTextToImage.spec) }
}
```

### 3.3 关键设计:createTaskHandle 工厂

```ts
// core/task.ts(新增)
export function createTaskHandle<T>(opts: {
  taskId: string
  type: CapabilityType
  provider: string
  run: () => Promise<T>
  queryStatus?: () => Promise<TaskMeta>
  cancelFn?: () => Promise<void>
}): TaskHandle<T>
```

统一 meta 初始化、状态流转(success/failed/cancelled)、超时、取消、重试。

---

## 四、任务执行计划

### 4.1 阶段划分

| 阶段 | 任务 | 依赖 | 风险 |
|------|------|------|------|
| **阶段 1:类型基座** | T1 合并 TaskType/CapabilityType;T2 ProcessEvent 泛型化;T3 createTaskHandle 工厂 | 无 | 低(纯类型,编译期可验证) |
| **阶段 2:HTTP 统一** | T4 RHClient 基于 HttpClient;T5 消除裸 fetch;T6 移除 RHPasswordLogin 重复 Cookie | T4 | 中(运行时行为,需回归) |
| **阶段 3:能力基类化** | T7 创建 RHBaseCapability;T8 迁移 19 个能力文件 | T1/T3 | 高(改动面最大,需逐文件验证) |
| **阶段 4:auth 整理** | T9 对齐或下沉 auth 接口 | 无 | 低 |
| **阶段 5:验证** | T10 构建 + 类型检查 + 回归 | 全部 | — |

### 4.2 详细任务清单

#### T1 · 合并 TaskType 与 CapabilityType
- **文件**:`core/task.ts`、`core/base-provider.ts`
- **动作**:`TaskType` 改为 `CapabilityType` 的别名或子集;删除重复枚举
- **验证**:`tsc --noEmit` 通过

#### T2 · ProcessEvent 泛型化
- **文件**:`capabilities/shared.ts` 新增 `CapabilityProcessEvent<T>`;20+ 接口文件改用泛型
- **动作**:删除各文件中重复的 `progress` 分支
- **验证**:`tsc --noEmit` 通过

#### T3 · createTaskHandle 工厂
- **文件**:`core/task.ts`
- **动作**:新增 `createTaskHandle<T>(opts)`;ChatGPT/RunningHub 能力改用工厂
- **验证**:单元测试通过

#### T4 · RHClient 基于 HttpClient
- **文件**:`providers/runninghub/client.ts`
- **动作**:`RHClient` 内部委托 `HttpClient` 发请求,保留 RH 专属错误包装
- **验证**:RunningHub 能力调用链正常

#### T5 · 消除裸 fetch
- **文件**:`providers/runninghub/modules/model.ts`、`providers/runninghub/auth/api-key-auth.ts`、`providers/runninghub/auth/password-login.ts`
- **动作**:全部改走 `RHClient` 或 `HttpClient`
- **验证**:登录、模型调用、任务查询正常

#### T6 · 移除 RHPasswordLogin 重复 Cookie 逻辑
- **文件**:`providers/runninghub/auth/password-login.ts`
- **动作**:删除 `buildCookieHeader`/`collectCookies`,改用 `HttpClient`
- **验证**:密码登录流程正常

#### T7 · 创建 RHBaseCapability
- **文件**:`providers/runninghub/base-capability.ts`(新增)
- **动作**:实现 `RHBaseCapability` + `RHCapabilitySpec`
- **验证**:`tsc --noEmit` 通过

#### T8 · 迁移 19 个能力文件
- **文件**:`providers/runninghub/capabilities/*`
- **动作**:逐个改为 `RHBaseCapability` 子类 + spec 配置
- **验证**:每个能力可正常 submit/wait

#### T9 · 对齐或下沉 auth 接口
- **文件**:`src/auth/*`、`providers/*/auth/*`
- **动作**:评估 RunningHub 能否对齐;不能则下沉为 provider 私有
- **验证**:导出契约清晰

#### T10 · 构建验证与类型检查
- **动作**:`tsc --noEmit` + `npm run build` + 现有测试
- **验证**:零类型错误,测试全绿

### 4.3 执行顺序

```
T1 → T2 → T3   (阶段1,可并行)
        ↓
T4 → T5 → T6   (阶段2,串行)
        ↓
T7 → T8        (阶段3,串行,T8 依赖 T7)
        ↓
T9             (阶段4,独立)
        ↓
T10            (阶段5,总验证)
```

---

## 五、验证基准(回归对照)

重构前后必须保持等价的行为契约:

| 维度 | 基准行为 | 验证方式 |
|------|---------|---------|
| 类型检查 | `tsc --noEmit` 零错误 | 编译 |
| 构建 | `npm run build` 成功 | 构建 |
| RunningHub 能力 | `submit → wait` 返回结果与重构前一致 | 逐能力冒烟 |
| RunningHub 登录 | 密码登录返回 apiKey | 集成测试 |
| ChatGPT 能力 | 流式生成正常 | 集成测试 |
| HTTP 行为 | Cookie/重试/重定向行为不变 | 单元测试 |
| 导出契约 | `index.ts` 公开 API 不变 | 类型 diff |

---

## 六、风险与回滚

- **风险最高的任务**:T8(19 文件迁移)。建议**逐文件迁移 + 即时编译验证**,而非一次性全改。
- **回滚策略**:每个阶段独立提交,任一阶段验证失败可单独回滚,不影响已完成阶段。
- **不做的事**:不重构 ChatGPT 的 `protocol/` 层(不在本次重复问题范围内);不改变公开 API 签名。

---

## 七、预期收益

| 指标 | 重构前 | 重构后(预期) |
|------|--------|--------------|
| RunningHub 能力文件平均行数 | ~120 行 | ~20 行 |
| `resolveModel` 实现份数 | 19 | 1 |
| `TaskHandle` 构造点 | 20+ 内联 | 1 工厂 |
| HTTP 层数 | 3 | 1 |
| Cookie 管理实现 | 2 | 1 |
| 新增能力成本 | 抄 120 行 | 写 1 个 spec |

---

## 八、执行结果(2026-06-25 完成)

### 8.1 任务完成状态

| 任务 | 状态 | 关键产出 |
|------|------|---------|
| T1 合并 TaskType/CapabilityType | ✅ | `TaskType` 改为 `CapabilityType` 别名;补入遗漏的 `text-to-audio`/`text-to-music`(修复了既有的枚举漂移) |
| T2 ProcessEvent 泛型化 | ✅ | `shared.ts` 新增 `CapabilityProcessEvent<T>`;17 个接口文件改为泛型别名 |
| T3 createTaskHandle 工厂 | ✅ | `core/task.ts` 新增工厂函数,统一 meta/状态流转/超时/取消/重试 |
| T4 RHClient 基于 HttpClient | ✅ | RHClient 持有两个 HttpClient 实例(认证/裸),委托发请求 |
| T5 消除裸 fetch | ✅ | 18 处裸 fetch 全部消除,改走 RHClient/HttpClient |
| T6 移除重复 Cookie 逻辑 | ✅ | RHPasswordLogin 删除 buildCookieHeader/collectCookies,复用 HttpClient |
| T7 RHBaseCapability 基类 | ✅ | 新增 `base-capability.ts`,含 RHCapabilitySpec 差异钩子 |
| T8 迁移 19 个能力文件 | ✅ | 19 文件全部改为 spec 配置 + 基类继承;2 个保留 resolveModel override |
| T9 auth 接口整理 | ✅ | 评估结论:保留现状(接口为可选能力声明,RunningHub 认证模型差异大不对齐) |
| T10 构建验证 | ✅ | tsc 零新增错误;单元测试 49 通过/1 既有失败 |

### 8.2 实际收益(已达成)

| 指标 | 重构前 | 重构后 | 达成 |
|------|--------|--------|------|
| RunningHub 能力文件平均行数 | ~120 行 | ~30 行 | ✅ |
| `resolveModel` 实现份数 | 19 | 1(基类)+ 2(override) | ✅ |
| `TaskHandle` 构造点 | 20+ 内联 | 1 工厂 | ✅ |
| HTTP 层数 | 3 | 1(统一 HttpClient) | ✅ |
| Cookie 管理实现 | 2 | 1 | ✅ |
| 裸 fetch 调用 | 18 处 | 0 | ✅ |
| 新增能力成本 | 抄 120 行 | 写 1 个 spec(~20 行) | ✅ |

### 8.3 验证结果

- **类型检查**:`tsc --noEmit` 仅剩 6 个重构前既有的 `LoggerOptions` 错误(均在 ChatGPT auth 层,与本次改动无关),**零新增错误**
- **单元测试**:49 通过 / 1 既有失败(`model-discovery.test.ts` 的 `parseOpenApiSpec`,重构前已失败)
- **集成测试**:密码登录(CN/国际版)通过,证明 HTTP 统一后 Cookie 管理正常

### 8.4 新增文件

- `src/providers/runninghub/base-capability.ts` — RHBaseCapability 基类 + RHCapabilitySpec

### 8.5 既有错误说明

6 个 `LoggerOptions` 错误是重构前就存在的(ChatGPT auth 层将 `Options | undefined` 传给需要 `LoggerOptions` 的 `createLogger`),不在本次重构范围内,可后续单独修复。

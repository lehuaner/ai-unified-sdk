# 小云雀 (XiaoYunque) / Pippit Provider 接入指南

本指南面向需要为 ai-unified-sdk 接入**小云雀（xyq）和 Pippit（pippit.ai）**双平台的开发者。两个平台同属字节跳动 AI 创意体系，共享同一套基础设施（ByteDance Passport 认证、积分系统、验证码服务），仅面向不同区域——xyq 面向国内、pippit 面向海外。

> **文档约定**：本文档两平台并述时用 "xyq/pippit" 表示，单平台差异处会注明各自域名与配置。

---

## 平台概述

### 关系说明

```
ByteDance AI 创意平台
├── 即梦 (jimeng.jianying.com)     ← 已有 ByteDanceProvider
├── Dreamina (dreamina.capcut.com)  ← 已有 ByteDanceProvider
├── 小云雀 (xyq.jianying.com)       ← 本文档（国内版）
└── Pippit (www.pippit.ai)          ← 本文档（海外版，同源）
```

- **小云雀 (xyq)**：`xyq.jianying.com` — 国内 IP 直连，字节云 WAF 防护
- **Pippit**：`www.pippit.ai` — 海外 IP 才能访问，Akamai WAF + Cloudflare 防护，**必须通过代理**

| 对比维度 | 小云雀 (xyq) | Pippit |
|---------|-------------|--------|
| 域名 | `xyq.jianying.com` | `www.pippit.ai` |
| 网络要求 | 国内直连 | **代理必需**（非国内 IP） |
| WAF 类型 | 字节云 (X-Bogus + X-Gnarly) | Akamai + Cloudflare |
| API 基础路径 | `/api/biz/v1/...` | `/api/biz/v1/...` |
| 认证方式 | sessionid | sessionid + AK Bearer Token |
| 验证码 | 字节滑块验证码 | 字节滑块验证码 |
| 登录加密切片 | XOR 5 编码 | XOR 5 编码 |
| 核心能力 | 图像/视频生成 | 图像/视频生成 |

### 核心能力

| 能力类型 | 说明 | 对应 CapabilityType |
|---------|------|---------------------|
| 图像生成 | AI 图像创作、编辑 | `image-generation` |
| 视频生成 | AI 视频创作、编辑 | `video-generation` |
| 任务管理 | 任务状态查询、取消 | 内置任务系统 |
| 积分福利 | 查询余额、领取积分、福利检查 | 自定义扩展能力 |
| 奖励任务 | 做任务领奖励、签到 | 自定义扩展能力 |
| 订阅管理 | 会员信息、价格查询 | 自定义扩展能力 |

---

## 已有基础设施复用

以下基础设施来自项目现有代码，xyq/pippit Provider **必须直接复用**，不要自行实现等价物。

### 可直接复用的工具函数

| 工具 | 来源 | 说明 |
|------|------|------|
| `xorEncode()` | [`src/providers/bytedance/utils/xor.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\providers\bytedance\utils\xor.ts) | XOR 5 登录加密，ByteDance 邮箱/手机号登录通用 |
| `HttpClient` | [`src/utils/http-client.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\utils\http-client.ts) | HTTP 客户端，支持代理、Cookie 管理、默认头 |
| `safeRequest` | [`src/utils/http-error.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\utils\http-error.ts) | HTTP 错误包装（AISDKError 透传 + NetworkError 转换） |
| `createLogger` | [`src/core/logger.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\core\logger.ts) | 日志实例 |
| `createTaskHandle` | [`src/core/task.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\core\task.ts) | 异步任务句柄工厂 |
| `pollUntil` / `pollUntilStream` | [`src/utils/poll.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\utils\poll.ts) | 轮询等待（异步任务状态轮询） |
| `newUuid` | [`src/utils/uuid.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\utils\uuid.ts) | UUID 生成 |
| `sleep` | [`src/utils/retry.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\utils\retry.ts) | 延迟函数（替代手写 `new Promise(r => setTimeout)`） |
| `buildBrowserHeaders` | [`src/core/constants.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\core\constants.ts) | 浏览器指纹头（UA、Sec-Ch-UA 等） |
| `computeXBogus` / `computeXGnarly` | [`src/providers/bytedance/utils/waf.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\providers\bytedance\utils\waf.ts) | 字节云 WAF 签名（xyq 生成类 API 必需，pippit 不需要） |
| `computeSign` | [`src/providers/bytedance/utils/sign.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\providers\bytedance\utils\sign.ts) | Sign 签名头（xyq 必需，pippit 不需要） |
| `ByteDanceBaseCapability` | [`src/providers/bytedance/capabilities/base-capability.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\providers\bytedance\capabilities\base-capability.ts) | 能力基类（`generate → submitTask → waitForResult(pollUntil) → buildResponse(spec.mapItems)` 骨架）。xyq/pippit 的任务模型（`agent/submit_run` + `agent/get_thread` + `agent/list_thread_file`）与即梦不同，不直接继承，但 `_shared/agent-task.ts` 借鉴其 `pollUntil` 轮询模式 |
| `UnifiedRouter` | [`src/routing/unified-router.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\routing\unified-router.ts) | 统一路由器基类。xyq/pippit 暂不接入 `UnifiedImageGeneration`，如后续需要跨 Provider 自动选择，再参照 `docs/dev/new-provider-guide.md` 第 6 步更新 `routing/` |

### 可参考的认证实现

xyq/pippit 的登录认证流程与已实现的 Dreamina 邮箱登录模式一致，参考代码：

- [`src/providers/bytedance/auth/register.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\providers\bytedance\auth\register.ts) — Dreamina 邮箱登录（sessionid 提取、XOR 5 加密、区域检测）
- [`src/captcha/adapters/xiaoyunque-adapter.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\captcha\adapters\xiaoyunque-adapter.ts) — 小云雀验证码适配器（滑块验证码，已实现）
- [`examples/xiaoyunque/pippit-register.mjs`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\examples\xiaoyunque\pippit-register.mjs) — Pippit 邮箱注册/登录完整示例

### 可参考的能力实现模式

| 参考文件 | 说明 |
|---------|------|
| [`src/providers/bytedance/capabilities/image-generation.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\providers\bytedance\capabilities\image-generation.ts) | ByteDance 图像生成（基类模式 + blend 图生图） |
| [`src/providers/bytedance/capabilities/video-generation.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\providers\bytedance\capabilities\video-generation.ts) | ByteDance 视频生成（图生视频、帧上传） |
| [`src/providers/bytedance/capabilities/base-capability.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\providers\bytedance\capabilities\base-capability.ts) | ByteDance 能力基类（`generate → submitTask → waitForResult` 内部调 `pollUntil` `→ buildResponse` 调 `spec.mapItems` 回调）。`mapItems` 是 spec 回调，非类方法 |
| [`src/providers/runninghub/base-capability.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\providers\runninghub\base-capability.ts) | RunningHub 能力基类（另一参考范式） |

### 可复用的浏览器 + 验证码设施

| 设施 | 说明 |
|------|------|
| [`XiaoYunqueAdapter`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\captcha\adapters\xiaoyunque-adapter.ts) | **小云雀验证码适配器已实现**，可直接通过 `bytedanceCaptcha` 使用 |
| [`BaseAdapter`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\captcha\adapters\base-adapter.ts) | 验证码适配器基类 |
| [`ByteDanceCaptcha`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\captcha\bytedance\bytedance-captcha.ts) | 字节验证码服务（SDK 层，通过 `sdk.bytedanceCaptcha` 访问） |
| [`BrowserPool`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\browser\browser-pool.ts) | 浏览器池（验证码引擎运行时依赖） |

---

## 架构设计

### 推荐方案：独立 Provider + 复用基础设施

由于 xyq 和 pippit 的 API 签名机制不同（xyq 需要 X-Bogus + X-Gnarly + Sign，pippit 不需要），建议分别实现两个 Provider，但共享以下代码：

```
src/providers/xyq/                          # 小云雀 Provider（国内版）
├── index.ts
├── client.ts                # xyq 客户端（含 X-Bogus、Sign 签名）
├── types.ts
├── constants.ts             # xyq 常量（xyq.jianying.com）
└── capabilities/
    └── image-generation.ts  # xyq 能力实现

src/providers/pippit/                        # Pippit Provider（海外版）
├── index.ts
├── client.ts                # Pippit 客户端（AK Bearer Token、代理）
├── types.ts
├── constants.ts             # pippit 常量（www.pippit.ai）
└── capabilities/
    ├── image-generation.ts  # pippit 能力实现
    └── video-generation.ts  # pippit 视频生成
```

**共享层**（可选方案）：如果两者 API 路径和逻辑高度一致，也可以提取出一个 `bytedance-creative` 共享模块：

```
src/providers/
├── pippit/                  # Pippit（海外版，薄封装）
├── xyq/                     # 小云雀（国内版，薄封装）
└── _shared/                 # 共享的 xyq/pippit 逻辑
        ├── agent-task.ts        # agent/submit_run 任务管理（两平台共用）
        ├── client-base.ts       # 客户端基类
        ├── constants.ts         # 共享常量
        └── types.ts             # 共享类型
```

### 认证流程对比

```
xyq（国内）:
  sessionid (Cookie) → 注册/登录 → 能力调用
  （利用现有的 ByteDance 认证体系）
  已有设施: XiaoYunqueAdapter + ByteDanceRegister 模式

Pippit（海外）:
  sessionid (Cookie) → 生成 AK (ak-xxx) → AK Bearer Token → 能力调用
  参考: examples/xiaoyunque/pippit-ak-manager.mjs
```

### 核心 API 端点

xyq 和 pippit 共用同一套 API 路径结构，仅域名不同。

#### 创意任务

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/biz/v1/agent/submit_run` | POST | 提交创意任务（图像/视频生成） |
| `/api/biz/v1/agent/get_thread` | POST | 查询任务状态（轮询 `run_list[].state`） |
| `/api/biz/v1/agent/list_thread_file` | POST | 获取任务产物文件列表（图像/视频 URL） |

#### 密钥管理（Pippit 特有）

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/biz/v1/user/generate_ak` | POST | 创建新 AK 密钥 |
| `/api/biz/v1/user/query_ak` | POST | 查询已有 AK 密钥列表 |

#### 积分福利系统

| 端点 | 方法 | 说明 |
|------|------|------|
| `/commerce/v1/benefits/user/credit` | POST | 查询用户积分余额 |
| `/commerce/v1/benefits/credit/receive` | POST | 领取免费积分 |
| `/commerce/v3/benefits/batch_get_user_benefit` | POST | 批量查询福利状态 |
| `/commerce/v3/benefits/batch_check_withhold_deduct` | POST | 检查功能预扣 |

#### 订阅管理

| 端点 | 方法 | 说明 |
|------|------|------|
| `/commerce/v1/subscription/user_info` | POST | 查询用户订阅信息 |
| `/commerce/v1/subscription/cc_price_list` | POST | 查询订阅价格列表 |
| `/api/biz/v1/subscribe/apply_free_trial` | POST | 申请免费试用 |

#### 奖励任务系统

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/biz/v1/reward_task/list` | GET | 查询奖励任务列表 |
| `/api/biz/v1/reward_task/finish` | POST | 完成奖励任务 |
| `/api/biz/v1/reward_task/claim` | POST | 领取任务奖励 |

#### 用户与账户

| 端点 | 方法 | 说明 |
|------|------|------|
| `/api/biz/v1/user/profile` | POST | 获取用户资料 |
| `/passport/web/email/login/` | POST | 邮箱登录（主机见下方说明） |
| `/passport/web/email/send_code/` | POST | 发送验证码 |
| `/passport/web/email/register/code_verify/` | POST | 验证验证码 |
| `/passport/web/email/register_verify_login/` | POST | 注册 + 自动登录 |

> **Passport 主机说明**：区域检测端点主机为 `login-row.www.capcut.com`（直连，不走代理）。邮箱登录主机因示例而异：`pippit-ak-manager.mjs` 走 `login-row.www.capcut.com`（直连），`pippit-register.mjs` 走 `www.pippit.ai`（代理）。实际接入时以目标平台可达性为准——pippit 若无法直连 `capcut.com`，则登录请求也需走代理经 `www.pippit.ai`。

---

## 实现步骤

### 第 1 步：分析现有示例

实现前，请完整阅读以下资源理解业务逻辑：

**Pippit 相关**（海外版）：
- [`examples/xiaoyunque/pippit-ak-manager.mjs`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\examples\xiaoyunque\pippit-ak-manager.mjs) — AK 密钥管理（登录、列表、创建），展示了：
  - 通过 `proxyAgent` 绕过 Akamai WAF 的必要性
  - `ccweb-dispatcher-set-upstream-target: 1` 请求头的作用
  - AK 定制请求头：`appid`、`x-subject-appid`、`x-idc-region`、`x-capcut-channel`
  - XOR 5 编码登录
- [`examples/xiaoyunque/pippit-register.mjs`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\examples\xiaoyunque\pippit-register.mjs) — 注册 + 登录完整流程
- [`examples/xiaoyunque/pippit创建密钥_解析结果/`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\examples\xiaoyunque\pippit创建密钥_解析结果) — Fiddler 抓包数据（登录、AK 创建等）

**小云雀相关**（国内版）：
- [`examples/xiaoyunque/xyq图片_解析结果/`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\examples\xiaoyunque\xyq图片_解析结果) — Fiddler 抓包数据（图片生成 API 调用）

### 第 2 步：定义配置类型（`types.ts`）

#### Pippit 配置

```typescript
import type { LogHandler } from '../../core/config.js'
import type { LogLevel } from '../../core/logger.js'

export interface PippitProviderConfig {
  /** AK Bearer Token（从登录 + generate_ak 获取） */
  accessKey: string
  /** 基础 URL（默认 https://www.pippit.ai） */
  baseUrl?: string
  /** 代理地址（必需 — pippit.ai 海外服务，国内 IP 被 WAF 重定向） */
  proxy: string
  /** 请求超时（毫秒），默认 300000 */
  timeout?: number
  /** 环境标识（影响日志脱敏），默认 production */
  environment?: 'production' | 'development'
  /** 日志级别 */
  logLevel?: LogLevel
  /** 日志处理器 */
  logHandler?: LogHandler
}
```

#### 小云雀配置

```typescript
export interface XiaoYunqueConfig {
  /** Session Cookies（字符串形式的 sessionid） */
  sessionCookies: string
  /** 基础 URL（默认 https://xyq.jianying.com） */
  baseUrl?: string
  /** 代理地址（国内通常不需要） */
  proxy?: string
  /** 请求超时（毫秒），默认 300000 */
  timeout?: number
  /** 环境标识（影响日志脱敏），默认 production */
  environment?: 'production' | 'development'
  /** 日志级别 */
  logLevel?: LogLevel
  /** 日志处理器 */
  logHandler?: LogHandler
}
```

### 第 3 步：定义常量（`constants.ts`）

```typescript
// ── Pippit 常量 ──

export const PIPPIT_BASE_URL = 'https://www.pippit.ai'
export const PIPPIT_AID = '573081'
export const PIPPIT_SUBJECT_APPID = '578071'  // 注意：与 appid 不同
export const PIPPIT_IDC_REGION = 'sg1'

export const PIPPIT_DEFAULT_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json',
  'appid': PIPPIT_AID,
  'x-subject-appid': PIPPIT_SUBJECT_APPID,
  'x-idc-region': PIPPIT_IDC_REGION,
  'x-capcut-channel': 'release-commerce@1.1810.7-1.0.3.677',
  'ccweb-dispatcher-set-upstream-target': '1',
}

// ── 小云雀常量 ──

export const XIAOYUNQUE_BASE_URL = 'https://xyq.jianying.com'
export const XIAOYUNQUE_AID = '513695'  // 与即梦（jimeng）相同，已对照 src/providers/bytedance/constants.ts 确认

// ── 共享 API 路径 ──

export const API_PATHS = {
  SUBMIT_RUN: '/api/biz/v1/agent/submit_run',
  GET_THREAD: '/api/biz/v1/agent/get_thread',
  LIST_THREAD_FILE: '/api/biz/v1/agent/list_thread_file',
  USER_CREDIT: '/commerce/v1/benefits/user/credit',
  CREDIT_RECEIVE: '/commerce/v1/benefits/credit/receive',
  REWARD_TASK_LIST: '/api/biz/v1/reward_task/list',
  REWARD_TASK_FINISH: '/api/biz/v1/reward_task/finish',
  REWARD_TASK_CLAIM: '/api/biz/v1/reward_task/claim',
  SUBSCRIPTION_USER_INFO: '/commerce/v1/subscription/user_info',
  CC_PRICE_LIST: '/commerce/v1/subscription/cc_price_list',
  USER_PROFILE: '/api/biz/v1/user/profile',
  GENERATE_AK: '/api/biz/v1/user/generate_ak',
  QUERY_AK: '/api/biz/v1/user/query_ak',
} as const
```

### 第 4 步：实现 HTTP 客户端

两平台的客户端结构相似，但存有三个关键差异：

| 差异维度 | Pippit | 小云雀 |
|---------|--------|--------|
| 认证方式 | `Authorization: Bearer <AK>` | `sessionid` Cookie |
| 代理 | **必需** | 可选 |
| WAF 签名 | 不需要 | 需要 X-Bogus + X-Gnarly + Sign |

#### Pippit 客户端（`pippit/client.ts`）

```typescript
import { HttpClient } from '../../utils/http-client.js'
import { createLogger, type Logger } from '../../core/logger.js'
import { AISDKError, AuthenticationError } from '../../core/errors.js'
import { safeRequest } from '../../utils/http-error.js'
import { buildBrowserHeaders } from '../../core/constants.js'
import { PIPPIT_BASE_URL, PIPPIT_DEFAULT_HEADERS, API_PATHS } from './constants.js'
import type { PippitProviderConfig } from './types.js'

export class PippitClient {
  readonly logger: Logger
  private httpClient: HttpClient
  private baseUrl: string

  constructor(config: PippitProviderConfig) {
    if (!config.proxy) {
      throw new Error('Pippit 客户端需要 proxy 配置（pippit.ai 海外服务，需代理）')
    }
    this.baseUrl = config.baseUrl || PIPPIT_BASE_URL
    this.logger = createLogger({
      logHandler: config.logHandler,
      logLevel: config.logLevel,
      environment: config.environment,
    })
    this.httpClient = new HttpClient({
      proxy: config.proxy,
      timeout: config.timeout ?? 300_000,
      defaultHeaders: buildBrowserHeaders({
        ...PIPPIT_DEFAULT_HEADERS,
        'Authorization': `Bearer ${config.accessKey}`,
      }),
    })
  }

  async post<T>(path: string, body: Record<string, unknown> = {}): Promise<T> {
    return safeRequest(async () => {
      const resp = await this.httpClient.bareRequest(
        `${this.baseUrl}${path}`,
        { method: 'POST', body: JSON.stringify(body) },
      )

      const text = await resp.text()
      let data: Record<string, unknown>
      try { data = JSON.parse(text) } catch {
        throw new AISDKError({
          message: `Pippit API 返回非 JSON: ${text.slice(0, 200)}`,
          code: 'INVALID_RESPONSE', provider: 'pippit',
        })
      }

      const ret = String(data.ret ?? '0')
      if (ret !== '0') {
        const errMsg = (data.errmsg as string) || '未知错误'
        if (ret === '2' || errMsg.toLowerCase().includes('auth')) {
          throw new AuthenticationError({
            message: errMsg, authType: 'token_expired', provider: 'pippit',
          })
        }
        throw new AISDKError({
          message: `Pippit API 错误: ${errMsg}`,
          code: `PIPPIT_ERROR_${ret}`, provider: 'pippit',
        })
      }
      return (data.data ?? data) as T
    }, 'pippit', `POST ${path}`)
  }
}
```

#### 小云雀客户端（`xyq/client.ts`）

小云雀客户端需要复用 ByteDance 的签名体系（Sign、X-Bogus、X-Gnarly），可以参考 [`src/providers/bytedance/client.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\providers\bytedance\client.ts)：

```typescript
import { HttpClient } from '../../utils/http-client.js'
import { createLogger, type Logger } from '../../core/logger.js'
import { AISDKError, AuthenticationError } from '../../core/errors.js'
import { safeRequest } from '../../utils/http-error.js'
import { XIAOYUNQUE_BASE_URL, XIAOYUNQUE_AID } from './constants.js'
import type { XiaoYunqueConfig } from './types.js'
import { computeSign } from '../bytedance/utils/sign.js'
import { computeXBogus, computeXGnarly } from '../bytedance/utils/waf.js'
import { DEFAULT_USER_AGENT } from '../../core/constants.js'

export class XiaoYunqueClient {
  readonly logger: Logger
  private httpClient: HttpClient
  private baseUrl: string

  constructor(config: XiaoYunqueConfig) {
    this.baseUrl = config.baseUrl || XIAOYUNQUE_BASE_URL
    this.logger = createLogger({
      logHandler: config.logHandler,
      logLevel: config.logLevel,
      environment: config.environment,
    })
    this.httpClient = new HttpClient({
      proxy: config.proxy,
      timeout: config.timeout ?? 300_000,
      defaultHeaders: { 'User-Agent': DEFAULT_USER_AGENT },
    })
    if (config.sessionCookies) {
      this.httpClient.setCookie('sessionid', config.sessionCookies)
    }
  }

  async post<T>(path: string, body: Record<string, unknown> = {}): Promise<T> {
    const deviceTime = Math.floor(Date.now() / 1000).toString()
    const sign = computeSign(path, deviceTime)

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'User-Agent': DEFAULT_USER_AGENT,
      'sign': sign,
      'device-time': deviceTime,
      'sign-ver': '1',
      'pf': '7',
      'appvr': '8.4.0',
      'appid': XIAOYUNQUE_AID,
      'loc': 'cn',
      'lan': 'zh-Hans',
    }

    // 生成类 API 需要 X-Bogus + X-Gnarly
    if (path.includes('/aigc_draft/generate') || path.includes('/agent/submit_run')) {
      const qs = `aid=${XIAOYUNQUE_AID}&device_platform=web&region=cn`
      const bodyStr = JSON.stringify(body)
      headers['X-Bogus'] = computeXBogus(qs, DEFAULT_USER_AGENT, bodyStr)
      headers['X-Gnarly'] = computeXGnarly(qs, bodyStr, DEFAULT_USER_AGENT)
    }

    return safeRequest(async () => {
      const resp = await this.httpClient.bareRequest(
        `${this.baseUrl}${path}`,
        { method: 'POST', headers, body: JSON.stringify(body) },
      )

      const data = await resp.json() as { ret: string; errmsg?: string; data?: T }
      if (data.ret !== '0') {
        if (data.ret === '2') {
          throw new AuthenticationError({
            message: data.errmsg || '认证失败', authType: 'token_expired', provider: 'xyq',
          })
        }
        throw new AISDKError({
          message: data.errmsg || 'XYQ API 错误',
          code: `XYQ_ERROR_${data.ret}`, provider: 'xyq',
        })
      }
      return data.data as T
    }, 'xyq', `POST ${path}`)
  }
}
```

### 第 5 步：实现能力类

两平台的图像/视频生成均通过 `agent/submit_run` API 完成异步任务式生成，流程为三步：

```
submitRun (提交任务) → 返回 { threadId, runId }
    ↓
getThread (轮询状态) → 间隔 3s，轮询 run_list[].state
    ↓ 状态 = completed
listThreadFile (获取产物) → 提取 Files[].Raw.AgentAsset
    ↓
映射为 MediaItem[]
```

> **关键差异**：与即梦/Dreamina 的 `aigc_draft/generate` + `get_history_by_ids` 模式不同，xyq/pippit 的产物 URL **不在** `get_thread` 响应中，需额外调用 `list_thread_file` 获取。详见 `examples/xiaoyunque/xyq图片_解析结果/` 抓包数据。

这个流程虽然不继承 `ByteDanceBaseCapability`（任务模型不同），但复用 `pollUntil` 工具进行轮询。

#### 共享任务管理（`_shared/agent-task.ts`）

```typescript
import { AISDKError } from '../../core/errors.js'
import { pollUntil } from '../../utils/poll.js'

export interface AgentSubmitRequest {
  prompt: string
  model?: string
  threadId?: string
  extra?: Record<string, unknown>
}

export interface AgentSubmitResponse {
  threadId: string
  runId: string
}

export interface AgentAsset {
  url: string
  downloadUrl?: string
  caption?: string
  mimeType: string
  metadata?: { width?: number; height?: number; format?: string }
}

// 提交创意任务
export async function submitAgentTask(
  postFn: (path: string, body: Record<string, unknown>) => Promise<any>,
  paths: { SUBMIT_RUN: string },
  req: AgentSubmitRequest,
): Promise<AgentSubmitResponse> {
  // submit_run 请求体：prompt 包装在 message.content[] 中，每项 data 为 JSON 字符串
  const content: Record<string, unknown>[] = [
    { type: 'data', sub_type: 'biz/x_data_prompt_text', data: JSON.stringify({ content: req.prompt }) },
  ]
  if (req.model) {
    content.push({ type: 'data', sub_type: 'biz/general_agent_settings', data: JSON.stringify({ image_model: req.model }) })
  }

  const body: Record<string, unknown> = {
    message: { role: 'user', content },
    agent_name: 'pippit_nest_agent',
    entrance_from: 'web',
  }
  if (req.threadId) (body.message as Record<string, unknown>).thread_id = req.threadId
  if (req.extra) Object.assign(body, req.extra)

  const data = await postFn(paths.SUBMIT_RUN, body)
  return {
    threadId: data.run.thread_id,
    runId: data.run.run_id,
  }
}

// 轮询任务状态 + 获取产物
export async function pollAgentTask(
  postFn: (path: string, body: Record<string, unknown>) => Promise<any>,
  paths: { GET_THREAD: string; LIST_THREAD_FILE: string },
  threadId: string,
  runId: string,
  timeoutMs = 300000,
): Promise<AgentAsset[]> {
  const { result } = await pollUntil(
    async () => {
      const data = await postFn(paths.GET_THREAD, {
        scopes: ['run_list.entry_list'],
        thread_id: threadId,
      })
      const run = data.thread?.run_list?.find((r: any) => r.run_id === runId)
      return run ? { status: normalizeStatus(run.state), run } : { status: 'running', run: null }
    },
    {
      interval: 3000,
      timeout: timeoutMs,
      isSuccess: (s) => s.status === 'completed',
      isFailed: (s) => s.status === 'failed' || s.status === 'canceled'
        ? new AISDKError({ message: `任务${s.status}`, code: 'TASK_FAILED', provider: 'xyq' })
        : false,
    },
  )

  // 任务完成后，通过 list_thread_file 获取产物 URL
  return extractAssets(postFn, paths.LIST_THREAD_FILE, threadId)
}

function normalizeStatus(state: any): string {
  const s = String(state)
  // 抓包确认：1=queued, 2=running；3=completed, 4=failed, 5=canceled 为推测值，需在实际接入中验证
  if (['3', 'completed', 'succeeded'].includes(s)) return 'completed'
  if (['4', 'failed'].includes(s)) return 'failed'
  if (['5', 'canceled'].includes(s)) return 'canceled'
  return 'running'
}

async function extractAssets(
  postFn: (path: string, body: Record<string, unknown>) => Promise<any>,
  listPath: string,
  threadId: string,
): Promise<AgentAsset[]> {
  // list_thread_file 返回 data.Files[]，每个 file 的 Raw.AgentAsset 包含 Image/Audio/TextInfo
  const data = await postFn(listPath, {
    thread_id: threadId,
    PageSize: 300,
    PageNum: 1,
    Base: { Client: 'web' },
  })

  const files: any[] = data.Files ?? []
  return files.map((f) => {
    const asset = f.Raw?.AgentAsset
    if (!asset) return null

    // 图像产物：AgentAsset.Image
    if (asset.Image) {
      const img = asset.Image
      const fmt = img.metadata?.format ?? 'jpeg'
      return {
        url: img.url,
        // 注意：API 字段拼写为 dowmload_url（API 本身的 typo，必须照搬）
        downloadUrl: img.dowmload_url ?? img.download_url,
        caption: img.caption,
        mimeType: `image/${fmt}`,
        metadata: { width: img.metadata?.width, height: img.metadata?.height, format: fmt },
      } as AgentAsset
    }

    // 音频/视频产物：AgentAsset.Audio
    if (asset.Audio?.download_url) {
      return {
        url: asset.Audio.preview_url ?? asset.Audio.download_url,
        downloadUrl: asset.Audio.download_url,
        caption: asset.Audio.caption,
        mimeType: 'audio/mpeg',
      } as AgentAsset
    }

    return null
  }).filter(Boolean) as AgentAsset[]
}
```

> **提示**：`extractAssets` 的实现基于 `examples/xiaoyunque/xyq图片_解析结果/` 下的抓包数据。关键字段：`data.Files[].Raw.AgentAsset.Image.url`（预览图）、`.dowmload_url`（下载地址，注意 API 拼写为 `dowm` 非 `down`）、`.metadata.format`（图片格式如 `jpeg`）。

#### 图像生成能力（以 Pippit 为例）

```typescript
import type {
  ImageGenerationCapability,
  ImageGenerationRequest,
  ImageGenerationResponse,
  ImageGenerationProcessEvent,
} from '../../../capabilities/image-generation.js'
import type { TaskHandle } from '../../../core/task.js'
import { createTaskHandle } from '../../../core/task.js'
import { newUuid } from '../../../utils/uuid.js'
import type { PippitClient } from '../client.js'
import { API_PATHS } from '../constants.js'
import { submitAgentTask, pollAgentTask } from '../../_shared/agent-task.js'

export class PippitImageGeneration implements ImageGenerationCapability {
  constructor(private client: PippitClient) {}

  async generate(req: ImageGenerationRequest): Promise<ImageGenerationResponse> {
    const { threadId, runId } = await submitAgentTask(
      (path, body) => this.client.post(path, body),
      API_PATHS,
      { prompt: req.prompt, model: req.model },
    )
    const assets = await pollAgentTask(
      (path, body) => this.client.post(path, body),
      API_PATHS,
      threadId, runId,
    )
    return {
      id: newUuid(),
      created: Date.now(),
      model: req.model ?? 'pippit-nest',
      items: assets.map(a => ({
        url: a.downloadUrl || a.url,
        mimeType: a.mimeType,
        metadata: a.metadata,
      })),
    }
  }

  async *generateStream(req: ImageGenerationRequest): AsyncIterable<ImageGenerationProcessEvent> {
    yield { type: 'progress', stage: 'submitting', progress: 0 }
    const { threadId, runId } = await submitAgentTask(
      (path, body) => this.client.post(path, body),
      API_PATHS,
      { prompt: req.prompt, model: req.model },
    )
    yield { type: 'progress', stage: 'processing', progress: 20 }

    const assets = await pollAgentTask(
      (path, body) => this.client.post(path, body),
      API_PATHS,
      threadId, runId,
    )

    yield { type: 'progress', stage: 'completed', progress: 100 }
    yield { type: 'result', data: {
      id: newUuid(), created: Date.now(), model: req.model ?? 'pippit-nest',
      items: assets.map(a => ({
        url: a.downloadUrl || a.url, mimeType: a.mimeType, metadata: a.metadata,
      })),
    }}
  }

  async submit(req: ImageGenerationRequest): Promise<TaskHandle<ImageGenerationResponse>> {
    return createTaskHandle({
      taskId: newUuid(),
      type: 'image-generation',
      provider: 'pippit',
      run: () => this.generate(req),
    })
  }
}
```

### 第 6 步：实现 Provider 类

#### Pippit Provider（`pippit/index.ts`）

```typescript
import { BaseProvider, type ProviderInfo, type AccountStatus, type CapabilityType } from '../../core/base-provider.js'
import type { SDKConfig } from '../../core/config.js'
import type { PippitProviderConfig } from './types.js'
import { PippitClient } from './client.js'
import { API_PATHS } from './constants.js'
import { PippitImageGeneration } from './capabilities/image-generation.js'
import type { ImageGenerationCapability } from '../../capabilities/image-generation.js'

export type { PippitProviderConfig } from './types.js'

export class PippitProvider extends BaseProvider {
  readonly info: ProviderInfo = {
    name: 'pippit',
    displayName: 'Pippit',
    supportedCapabilities: ['image-generation'] as CapabilityType[],
  }
  readonly providerConfig: Partial<SDKConfig> = {
    timeout: 300000,
    maxRetries: 2,
  }

  private client: PippitClient
  override readonly imageGeneration: ImageGenerationCapability

  constructor(config: PippitProviderConfig) {
    super()
    this.client = new PippitClient(config)
    this.imageGeneration = new PippitImageGeneration(this.client)
  }

  override async healthCheck(): Promise<boolean> {
    try {
      await this.client.post(API_PATHS.USER_CREDIT, {})
      return true
    } catch { return false }
  }

  override async getAccountStatus(): Promise<AccountStatus> {
    try {
      const credit = await this.client.post<any>(API_PATHS.USER_CREDIT, {})
      return {
        valid: true,
        planType: credit.credit?.vip_credit > 0 ? 'vip' : 'free',
        raw: { credit: credit.credit },
      }
    } catch { return { valid: false } }
  }
}
```

#### 小云雀 Provider（`xyq/index.ts`）

```typescript
import { BaseProvider, type ProviderInfo, type AccountStatus, type CapabilityType } from '../../core/base-provider.js'
import type { SDKConfig } from '../../core/config.js'
import type { XiaoYunqueConfig } from './types.js'
import { XiaoYunqueClient } from './client.js'
import { XiaoYunqueImageGeneration } from './capabilities/image-generation.js'
import type { ImageGenerationCapability } from '../../capabilities/image-generation.js'

export type { XiaoYunqueConfig } from './types.js'

export class XiaoYunqueProvider extends BaseProvider {
  readonly info: ProviderInfo = {
    name: 'xyq',
    displayName: '小云雀',
    supportedCapabilities: ['image-generation'] as CapabilityType[],
  }
  readonly providerConfig: Partial<SDKConfig> = {
    timeout: 300000,
    maxRetries: 2,
  }

  private client: XiaoYunqueClient
  override readonly imageGeneration: ImageGenerationCapability

  constructor(config: XiaoYunqueConfig) {
    super()
    this.client = new XiaoYunqueClient(config)
    this.imageGeneration = new XiaoYunqueImageGeneration(this.client)
  }

  override async healthCheck(): Promise<boolean> {
    try {
      await this.client.post('/api/biz/v1/user/profile', {})
      return true
    } catch { return false }
  }

  override async getAccountStatus(): Promise<AccountStatus> {
    try {
      const profile = await this.client.post<{ email?: string }>('/api/biz/v1/user/profile', {})
      return { valid: true, email: profile?.email, raw: profile }
    } catch { return { valid: false } }
  }
}
```

### 第 7 步：注册到 SDK

在 [`src/sdk.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\sdk.ts) 中添加：

```typescript
import { PippitProvider } from './providers/pippit/index.js'
import { XiaoYunqueProvider } from './providers/xyq/index.js'
import type { PippitProviderConfig } from './providers/pippit/index.js'
import type { XiaoYunqueConfig } from './providers/xyq/index.js'

export interface ProviderConfigs {
  // ... 其他 provider
  pippit?: PippitProviderConfig
  xyq?: XiaoYunqueConfig
}

// constructor 内部
if (options?.providers?.pippit) {
  this.addProvider('pippit', new PippitProvider(options.providers.pippit))
}
if (options?.providers?.xyq) {
  this.addProvider('xyq', new XiaoYunqueProvider(options.providers.xyq))
}
```

### 第 8 步：导出

在 [`src/index.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\index.ts) 中添加：

```typescript
export { PippitProvider } from './providers/pippit/index.js'
export type { PippitProviderConfig } from './providers/pippit/index.js'
export { XiaoYunqueProvider } from './providers/xyq/index.js'
export type { XiaoYunqueConfig } from './providers/xyq/index.js'
```

---

## 认证实现（邮箱登录 + 密钥管理）

### 共享认证基类

两平台的邮箱登录逻辑完全一致（XOR 5 加密 + ByteDance Passport），可参考 [`src/providers/bytedance/auth/register.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\providers\bytedance\auth\register.ts) 实现：

| 步骤 | 说明 | 参考 |
|------|------|------|
| 1. 访问首页获取初始 cookies | GET `https://www.pippit.ai` 或 `https://xyq.jianying.com` | [`pippit-register.mjs`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\examples\xiaoyunque\pippit-register.mjs) L263-266 |
| 2. 区域检测 | POST `passport/web/region/` (`login-row.www.capcut.com`，直连) | 同上 L272-282 |
| 3. 邮箱登录 | POST `passport/web/email/login/` (主机见端点说明，XOR 5 加密) | 同上 L166-170 |
| 4. 提取 sessionid | 从 Cookie 中提取 | 同上 L178 |
| 5. 生成 AK（Pippit 特有） | POST `api/biz/v1/user/generate_ak` | [`pippit-ak-manager.mjs`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\examples\xiaoyunque\pippit-ak-manager.mjs) L161-168 |

### 验证码集成

小云雀的验证码适配器已在 [`src/captcha/adapters/xiaoyunque-adapter.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\captcha\adapters\xiaoyunque-adapter.ts) 中实现，通过 SDK 的 `bytedanceCaptcha` 服务使用：

```typescript
import { XiaoYunqueAdapter } from '../../captcha/adapters/xiaoyunque-adapter.js'
import { createLogger } from '../../core/logger.js'

// 通过 SDK 使用：sdk.bytedanceCaptcha 懒加载，共享 browserPool
const logger = createLogger({ environment: 'development' })
const adapter = new XiaoYunqueAdapter({
  aid: 513695,
  verifyEvent: 'login',
  verifyScene: 'login',
  logger,
})

// solveWithAdapter 自动完成 triggerCaptcha → 浏览器验证 → onVerified 全流程
const result = await sdk.bytedanceCaptcha.solveWithAdapter(adapter, {
  phone: '138xxxx',
  countryCode: '+86',
})

if (!result.success) {
  throw new Error(`验证码失败: ${result.message}`)
}
```

Pippit 海外版目前使用邮箱注册（验证码通过邮件发送），暂不需要滑块验证码。

---

## 测试指南

参照 [`docs/dev/test-guide.md`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\docs\dev\test-guide.md) 中的测试规范编写。以下为 xyq/pippit 特有要点。

### 单元测试

- **HTTP 客户端**：Mock fetch，测试正常响应、API 错误、认证失败三条路径
- **能力实现**：Mock 客户端，测试 `generate`/`generateStream`/`submit` 的调用逻辑
- **工具函数**：测试 `extractAssets` 对 `list_thread_file` 响应的解析（含 `dowmload_url` 拼写处理）
- 复用 `test/helpers` 中的 `createTestLogger`、`loadCredentials`/`saveCredentials`、`setupProxy` 工具

### 集成测试（需要真实凭据）

```typescript
import { loadCredentials, createTestLogger, setupProxy } from '../../helpers/index.js'

const creds = loadCredentials()
const logger = createTestLogger()

describe.skipIf(!creds.pippit?.accessToken)('Pippit 图像生成集成测试', () => {
  // 参照 docs/dev/test-guide.md 场景 C/D
})

describe.skipIf(!creds.xyq?.accessToken)('小云雀图像生成集成测试', () => {
  // 参照 docs/dev/test-guide.md 场景 C/D
})
```

### 环境变量（需在 `test/.env.example` 中补充）

| 变量 | 用途 |
|------|------|
| `TEST_PIPPIT_ACCESS_KEY` | Pippit AK Bearer Token |
| `TEST_PIPPIT_PROXY` | Pippit 代理地址 |
| `TEST_XIAOYUNQUE_SESSION` | 小云雀 sessionid |
| `TEST_XIAOYUNQUE_PHONE` | 小云雀测试手机号（用于验证码测试） |

---

## 使用示例

### Pippit（海外版，需代理）

```typescript
import { AISDK, PippitProvider } from 'ai-unified-sdk'

const sdk = new AISDK()

// 注册 Pippit（ProviderConfigs 暂无 pippit 字段，用 addProvider 注册）
sdk.addProvider('pippit', new PippitProvider({
  accessKey: process.env.PIPPIT_ACCESS_KEY!,
  proxy: 'http://127.0.0.1:7897',  // 海外代理必需
  logLevel: 'debug',
}))

// 注意：sdk.pippit / sdk.xyq 快捷属性需在 src/sdk.ts 中补充类型化 getter，
// 否则使用 sdk.getProvider<PippitProvider>('pippit') 显式获取
const pippit = sdk.getProvider<PippitProvider>('pippit')
const result = await pippit.imageGeneration!.generate({
  prompt: 'a cat sitting on a chair',
  model: 'seedream_4',
})
console.log(result.items[0].url)
```

### 小云雀（国内版，直连）

```typescript
import { AISDK } from 'ai-unified-sdk'
import { XiaoYunqueProvider } from 'ai-unified-sdk'

const sdk = new AISDK()

// 注册小云雀
sdk.addProvider('xyq', new XiaoYunqueProvider({
  sessionCookies: process.env.XIAOYUNQUE_SESSIONID!,
  logLevel: 'debug',
}))

// 注意：sdk.xyq 快捷属性需在 src/sdk.ts 中补充，否则使用 getProvider
const xyq = sdk.getProvider<XiaoYunqueProvider>('xyq')
const result = await xyq.imageGeneration!.generate({
  prompt: '一只可爱的猫咪坐在椅子上',
})
console.log(result.items[0].url)
```

---

## 检查清单

完成 Provider 后，逐项确认：

### 通用
- [ ] 继承 `BaseProvider`，实现 `info`（含 `supportedCapabilities`）和 `providerConfig`
- [ ] 每个声明的能力都有对应的 `override readonly` 属性和实现类
- [ ] 所有抛错使用 `AISDKError` 子类，携带 `provider` 字段
- [ ] `submit()` 使用 `createTaskHandle` 工厂
- [ ] 日志使用 `createLogger` 创建的 `Logger` 实例
- [ ] HTTP 请求使用 `HttpClient`，不直接 `fetch`
- [ ] 实体类型使用 `MediaInput`/`MediaItem`（来自 `capabilities/shared.ts`）
- [ ] 在 `sdk.ts` 注册 Provider 并在 `ProviderConfigs` 中添加配置类型
- [ ] 在 `index.ts` 导出 Provider 类和配置类型
- [ ] `npx tsc --noEmit` 零错误
- [ ] 依赖方向单向：只 import 上层（core/capabilities/auth/utils）
- [ ] 复用 `pollUntil`/`safeRequest`/`xorEncode` 等基础设施，不自行实现等价物

### Pippit 特有
- [ ] 配置中 `proxy` 为必需字段
- [ ] 客户端发送 `Authorization: Bearer <AK>` 头
- [ ] 包含 `appid`、`x-subject-appid`（值 `578071`，与 `appid` 不同）、`x-idc-region`、`x-capcut-channel`、`ccweb-dispatcher-set-upstream-target: 1`
- [ ] 默认头通过 `buildBrowserHeaders` 合并浏览器指纹（`User-Agent`/`Sec-Ch-Ua` 等）
- [ ] 凭证通过 `generate_ak` 接口获取（参考 [`examples/xiaoyunque/pippit-ak-manager.mjs`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\examples\xiaoyunque\pippit-ak-manager.mjs)）

### 小云雀特有
- [ ] 客户端复用 ByteDance Sign 签名（`computeSign`）
- [ ] 生成类 API 添加 X-Bogus + X-Gnarly（`computeXBogus`/`computeXGnarly`）
- [ ] 认证通过 sessionid Cookie 完成
- [ ] 区域检测走 `login-row.www.capcut.com`（直连），登录主机以实际可达性为准
- [ ] 验证码服务复用 `XiaoYunqueAdapter`，通过 `sdk.bytedanceCaptcha.solveWithAdapter` 调用

---

## 参考资料

- [新增 Provider 指南](./dev/new-provider-guide.md) — 项目级 Provider 开发全流程
- [新增测试指南](./dev/test-guide.md) — 测试编写规范与模板
- [ByteDance Provider 集成指南](./bytedance-provider-integration.md) — 同源 ByteDance 体系（即梦/Dreamina）参考
- [验证码服务用法](./captcha-usage.md) — `sdk.bytedanceCaptcha` 与 `solveWithAdapter` 调用方式
- [`docs/dev/`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\docs\dev) 目录下的所有指南
- [`examples/xiaoyunque/`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\examples\xiaoyunque) — 抓包数据与示例脚本
- [`src/providers/bytedance/`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\providers\bytedance) — 现有 ByteDance Provider（即梦/Dreamina）参考实现
- [`src/captcha/adapters/xiaoyunque-adapter.ts`](file:///d:\Code\Project\Nodejs\ai-unified\ai-unified-sdk\src\captcha\adapters\xiaoyunque-adapter.ts) — 小云雀验证码适配器

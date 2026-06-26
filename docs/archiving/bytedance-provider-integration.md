# 字节跳动 Provider 集成方案（即梦 + Dreamina）

> 基于 `examples/jimeng` 和 `examples/dreamnia` 的接口逆向与分析，整合为统一的字节跳动 Provider
> 符合 `docs/dev/new-provider-guide.md` 和 `docs/dev/test-guide.md` 规范

---

## 目录

1. [概述](#1-概述)
2. [平台对比](#2-平台对比)
3. [SDK 能力映射](#3-sdk-能力映射)
4. [认证体系](#4-认证体系)
5. [API 接口清单](#5-api-接口清单)
6. [Provider 目录结构](#6-provider-目录结构)
7. [核心实现](#7-核心实现)
8. [测试策略](#8-测试策略)
9. [风险与注意事项](#9-风险与注意事项)
10. [SDK 注册与导出](#10-sdk-注册与导出)
11. [实施检查清单](#11-实施检查清单)

---

## 1. 概述

### 1.1 背景

即梦（Jimeng）和 Dreamina 均为字节跳动旗下的 AI 创作平台：

- **即梦**：面向国内市场，域名 `jimeng.jianying.com`，App ID `513695`
- **Dreamina**：面向海外用户，域名 `dreamina.capcut.com`，App ID `513641`

两者共享字节跳动统一的基础设施（Session/Cookie 体系、Sign 签名算法、WAF 风控系统），但 API 端点和业务逻辑存在差异。

### 1.2 设计目标

将即梦和 Dreamina 整合为一个统一的 `ByteDanceProvider`，通过配置切换国内/海外版本，实现：

- 统一的认证流程
- 统一的能力接口（图片/视频/音频生成）
- 统一的账号管理（积分、历史记录）
- 统一的签名和 WAF 安全层

---

## 2. 平台对比

### 2.1 基础信息对比

| 维度 | 即梦 (Jimeng) | Dreamina |
|---|---|---|
| 域名 | `jimeng.jianying.com` | `dreamina.capcut.com` |
| API 域名 | `jimeng.jianying.com` | `mweb-api-sg.capcut.com` |
| 商业化 API | `jimeng.jianying.com` | `commerce-api-sg.capcut.com` |
| App ID | `513695` | `513641` |
| 登录方式 | 抖音扫码登录 | 邮箱密码登录 |
| 目标市场 | 国内 | 海外 |
| 区域码 | `cn` | `HK` |
| 语言 | `zh-Hans` | `EN` |
| 核心模型 | Seedream | Seedream |

### 2.2 认证方式对比

| 维度 | 即梦 | Dreamina |
|---|---|---|
| 登录入口 | `/passport/web/web_login` → 抖音 OAuth | `/passport/web/email/login/` |
| 认证协议 | OAuth 2.0 授权码模式 | 邮箱密码直传 |
| 凭证编码 | 无需编码（Cookie 由服务端设置） | XOR 5 + Hex 编码 |
| 浏览器依赖 | 需要（扫码需展示二维码） | 不需要（纯 API 调用） |
| 关键 Cookie | `sessionid`, `sid_tt`, `uid_tt` | `sessionid`, `sid_tt`, `uid_tt` |
| **Sign 算法** | 与 Dreamina 相同 ✅ | 与 Jimeng 相同 ✅ |
| **WAF 需求** | 不需要 | 生成类 API 需要 X-Bogus + X-Gnarly |

### 2.3 Cookie 体系（两者通用）

```typescript
interface ByteDanceSessionCookies {
  sessionid: string       // 主会话 ID（核心认证凭证，仅此一个即可认证所有 API）
  sessionid_ss: string    // Secure + SameSite 版本
  sid_tt: string          // 会话 Token（与 sessionid 相同）
  sid_guard: string       // 含过期时间的会话守卫
  uid_tt: string          // 用户标识（哈希值）
  uid_tt_ss: string       // Secure 版本
  odin_tt: string         // 设备标识
  passport_csrf_token: string  // CSRF 防护令牌
  ttwid: string           // 设备注册标识
  msToken: string         // 风控 Token（仅扫码登录后自动获取）
}
```

**关键发现**：所有 API 调用仅需 `sessionid` 一个 Cookie 即可认证，无需其他 Cookie。

---

## 3. SDK 能力映射

### 3.1 支持的 SDK 能力

| 能力接口 | 类型标识 | 即梦 | Dreamina | 优先级 | 状态 |
|---|---|---|---|---|---|
| `RegisterCapability` | `register` | ❌ 扫码登录 | ✅ 邮箱登录 | P0 | ✅ 已验证 |
| `OAuthLoginCapability` | `oauth-login` | ✅ 抖音 OAuth | ❌ | P0 | ✅ 已验证 |
| `ImageGenerationCapability` | `image-generation` | ✅ | ✅ | P1 | ✅ 纯 Python 已验证 |
| `VideoGenerationCapability` | `video-generation` | ✅ | ✅ | P2 | 🔍 待验证 |
| `AudioGenerationCapability` | `audio-generation` | ✅ TTS | ✅ TTS | P2 | ✅ 纯 Python 已验证 |

> **说明**：Dreamina 邮箱登录复用 `RegisterCapability` 接口（`register()` 方法），通过参数中的 `mode: 'login'` 区分登录与注册。不引入新的能力接口，符合 `new-provider-guide.md` 规范。
>
> **`AudioGenerationCapability`**：需确认 `capabilities/audio-generation.ts` 接口文件是否已存在，若不存在需先在 `capabilities/` 层补充定义。

### 3.2 BaseProvider 标准方法（通过 Provider 直接暴露）

| 方法 | 说明 | 优先级 | 状态 |
|---|---|---|---|
| `getAccountStatus()` | 账户信息 + 积分余额，返回标准 `AccountStatus` 类型 | P1 | ✅ |
| `healthCheck()` | 健康检查 | P1 | ✅ |

### 3.3 扩展方法（Provider 特有，通过 Provider 类直接暴露）

| 方法 | 说明 | 优先级 | 状态 |
|---|---|---|---|
| `getCreditBalance()` | 积分余额查询 | P1 | ✅ |
| `getGenerationHistory()` | 生成历史列表（通过 `get_history_by_ids`） | P2 | ✅ |
| `getQueueInfo()` | 任务队列状态 | P2 | ✅ |

---

## 4. 认证体系

### 4.1 Dreamina 邮箱登录流程（复用 `RegisterCapability`）

> **接口映射**：邮箱登录复用 `RegisterCapability.register()` 方法，通过 `options.mode = 'login'` 区分登录与注册场景。
>
> **接口兼容性**：如标准 `RegisterOptions` 类型不含 `mode` 字段，需在 `types.ts` 中定义 `ByteDanceRegisterOptions extends RegisterOptions` 并添加 `mode: 'login' | 'register'`。`register.ts` 实现类接收此扩展类型。

基于 `examples/dreamnia/dreamnia_login.py` 实现：

```
Step 1: GET dreamina.capcut.com/ai-tool/home?need_login=true
        → 获取初始 cookies (ttwid 等)

Step 2: POST login-row.www.capcut.com/passport/web/region/
        → 区域检测，确定服务节点

Step 3: POST login-row.www.capcut.com/passport/web/email/login/
        → 提交 XOR 5 编码的邮箱和密码
        → 返回 session cookies

Step 4: 提取 sessionid 用于后续 API 调用
```

**XOR 5 编码算法**：

```typescript
function xorEncode(raw: string): string {
  const bytes: number[] = []
  for (const ch of raw) {
    const code = ch.charCodeAt(0)
    if (code <= 0x7F) bytes.push(code)
    else if (code <= 0x7FF) bytes.push(0xC0 | (code >> 6), 0x80 | (code & 0x3F))
    else bytes.push(0xE0 | (code >> 12), 0x80 | ((code >> 6) & 0x3F), 0x80 | (code & 0x3F))
  }
  return bytes.map(b => (5 ^ b).toString(16).padStart(2, '0')).join('')
}
```

### 4.2 即梦扫码登录流程

基于 `examples/jimeng/jimeng_login.py` 和抓包分析：

```
Step 1: 导航到即梦登录页 → 自动跳转抖音 OAuth (open.douyin.com)
Step 2: 拦截 GET /oauth/get_qrcode/ 响应 → 提取二维码 + token
Step 3: 轮询 GET /oauth/check_qrcode/ → 扫码确认
Step 4: 回调获取 session cookies
Step 5: 提取 sessionid 用于后续 API 调用
```

**关键请求参数**：

| 参数 | 说明 |
|---|---|
| `client_key` | 抖音开放平台应用标识 |
| `scope` | 授权范围 (user_info) |
| `next` | 回调地址 |
| `state` | 防 CSRF 状态码 |
| `a_bogus` | 反爬签名 |

### 4.3 Sign 签名算法（核心逆向成果）

所有 API 请求（登录除外）必须携带 `Sign` header，基于以下公式计算：

```
Sign = MD5("9e2c|{path[-7:]}|{pf}|{appvr}|{device_time}||{salt}")
```

#### 4.3.1 字段对照表

| 字段 | 值 | 说明 |
|---|---|---|
| `secret` | `9e2c` | 固定密钥 |
| `path[-7:]` | URL 路径最后 7 字符 | e.g. `/mweb/v1/aigc_draft/generate` → `enerate` |
| `pf` | `7` | 平台代码（Web） |
| `appvr` | `8.4.0` | 应用版本号 |
| `device_time` | 当前 Unix 时间戳（秒） | 需与 `Device-Time` header 一致 |
| `salt` | `11ac` | 固定盐值 |

#### 4.3.2 实现代码

```python
import hashlib

def compute_sign(path: str, device_time: str) -> str:
    raw = f"9e2c|{path[-7:]}|7|8.4.0|{device_time}||11ac"
    return hashlib.md5(raw.encode()).hexdigest()
```

```typescript
function computeSign(path: string, deviceTime: string): string {
  const raw = `9e2c|${path.slice(-7)}|7|8.4.0|${deviceTime}||11ac`;
  return crypto.createHash('md5').update(raw).digest('hex');
}
```

#### 4.3.3 验证数据

| 路径 | path[-7:] | device_time | 计算 Sign | 抓包 Sign | 匹配 |
|---|---|---|---|---|---|
| `/mweb/v1/aigc_draft/generate` | `enerate` | `1782388392` | `aa22a47102fabf8713754c57b2a15259` | 相同 | ✅ |
| `/commerce/v1/benefits/user_credit` | `_credit` | `1782388434` | `5f4e3d6c542579b0b458b285fcb9b016` | 相同 | ✅ |
| `/mweb/v1/tts_generate` | `enerate` | `1782388450` | 计算值 | 抓包值 | ✅ |
| `/mweb/v1/get_history_by_ids` | `_ids` | 实时 | 实时计算 | 实时 API | ✅ |
| `/mweb/v1/workspace/list` | `e/list` | 实时 | 实时计算 | 实时 API | ✅ |

#### 4.3.4 关键发现

- **Body 不参与签名**：仅 URL path 参与，与请求体无关
- **仅需 `sessionid`**：认证仅依赖 `sessionid` 一个 Cookie
- **WASM 等价**：浏览器中的 Streaming MD5 (WASM) 与 Python `hashlib.md5` 输出完全相同
- **Sign 算法全平台统一**：Dreamina、Jimeng、CapCut 使用相同的签名算法

---

## 5. API 接口清单

### 5.1 认证相关

| 接口 | 方法 | 域名 | 用途 |
|---|---|---|---|
| `/passport/web/email/login/` | POST | `login-row.www.capcut.com` | 邮箱登录 (Dreamina) |
| `/passport/web/region/` | POST | `login-row.www.capcut.com` | 区域检测 |
| `/oauth/get_qrcode/` | GET | `open.douyin.com` | 获取二维码 (即梦) |
| `/oauth/check_qrcode/` | GET | `open.douyin.com` | 轮询扫码状态 (即梦) |
| `/passport/account/info/v2/` | GET | `jimeng.jianying.com` | 账户信息 (即梦) |

### 5.2 业务 API（已验证 ✅）

基础域名：
- 即梦: `https://jimeng.jianying.com`
- Dreamina: `https://mweb-api-sg.capcut.com`

| 接口 | 方法 | 用途 | 平台 | WAF | 状态 |
|---|---|---|---|---|---|
| `/mweb/v1/cc_data_sync/get_account_info` | POST | 账户信息 | Dreamina | ❌ 不需要 | ✅ 已验证 |
| `/mweb/v1/workspace/list` | POST | 工作区列表 | Dreamina | ❌ 不需要 | ✅ 已验证（即梦）⚠️ 不支持 Dreamina HK |
| `/mweb/v1/get_history_by_ids` | **POST** | **按 ID 查询生成结果（含图片 URL）** | Dreamina | ⚠️ 需要 | ✅ **核心轮询端点** |
| `/mweb/v1/aigc_draft/generate` | POST | 图片/视频/音频生成 | 通用 | ⚠️ 需要 | ✅ 纯 Python 已验证 |
| `/mweb/v1/tts_generate` | POST | TTS 音频生成 | 通用 | ❌ 不需要 | ✅ 纯 Python 已验证 |
| `/mweb/v1/get_unread_count` | POST | 未读消息数 | 通用 | ❌ 不需要 | ✅ 已验证 |
| `/mweb/v1/get_settings` | POST | 应用设置 | 通用 | ❌ 不需要 | ✅ 已验证 |
| `/mweb/v1/get_user_info` | POST | 用户信息 | 通用 | ❌ 不需要 | ✅ 已验证 |

### 5.3 商业化 API（已验证 ✅）

基础域名：
- Dreamina: `https://commerce-api-sg.capcut.com`

| 接口 | 方法 | 用途 | WAF | 状态 |
|---|---|---|---|---|
| `/commerce/v1/benefits/user_credit` | POST | 积分余额查询 | ❌ 不需要 | ✅ 已验证 |
| `/commerce/v1/benefits/user_credit_history` | POST | 积分使用历史 | ❌ 不需要 | ✅ 已验证 |
| `/commerce/v1/subscription/user_info` | POST | 会员信息（即梦） | ❌ 不需要 | ✅ 已验证 |
| `/commerce/v1/subscription/price_list` | POST | 价格列表（即梦） | ❌ 不需要 | ✅ 已验证 |

### 5.4 WAF 需求分类

| 类别 | API | WAF |
|---|---|---|
| **查询/只读类** | `user_credit`, `workspace/list`, `get_account_info`, `get_unread_count` 等 | ❌ 不需要 |
| **TTS 生成** | `tts_generate` | ❌ 不需要 |
| **图片/视频生成** | `aigc_draft/generate` | ⚠️ **需要 X-Bogus + X-Gnarly** |
| **历史查询** | `get_history_by_ids` | ⚠️ **需要 X-Bogus + X-Gnarly** |

### 5.5 图片生成请求体结构

已逆向的完整图片生成请求体：

```json
{
  "extend": {
    "root_model": "dreamina_lib_img_20260423",
    "workspace_id": 0
  },
  "submit_id": "uuid",           // 与 metrics_extra.generateId 一致
  "metrics_extra": "{\"promptSource\":\"custom\",\"generateCount\":1,\"enterFrom\":\"click\",...}",
  "draft_content": "{\"type\":\"draft\",\"id\":\"uuid\",\"main_component_id\":\"uuid\",\"component_list\":[{\"type\":\"image_base_component\",\"id\":\"同main_component_id\",\"generate_type\":\"generate\",\"abilities\":{\"generate\":{\"core_param\":{\"model\":\"dreamina_lib_img_20260423\",\"prompt\":\"...\",...}}}}]}",
  "http_common_info": {"aid": 513641}
}
```

**关键约束**：
- `main_component_id` 必须等于 `component_list[0].id`
- `submit_id` 必须等于 `metrics_extra` 中的 `generateId`
- `metrics_extra` 和 `draft_content` 必须是紧凑 JSON（无空格，使用 `json.dumps(separators=(',',':'))`）
- 不需要 `m_video_commerce_info_list`（图片生成不走商业化计费）
- 使用 `abilities.generate.core_param` 结构（非 `text_to_image`）

### 5.6 结果轮询（核心发现）

生成结果**不需要** `workspace/list` 查询，而是使用 `get_history_by_ids`：

```json
POST /mweb/v1/get_history_by_ids
{
  "history_ids": ["task_id"],
  "image_info": {
    "width": 2048, "height": 2048, "format": "webp",
    "image_scene_list": [
      {"scene": "normal", "width": 1080, "height": 1080, "uniq_key": "1080", "format": "webp"},
      {"scene": "normal", "width": 2400, "height": 2400, "uniq_key": "2400", "format": "webp"}
    ]
  },
  "http_common_info": {"aid": 513641}
}
```

响应格式（key 为 history_id）：
```json
{
  "task_id_xxx": {
    "status": 50,              // 20=排队, 30=完成, 40=失败, 50=成功(有items)
    "fail_code": null,
    "item_list": [
      {
        "image": {
          "large_images": [{"image_url": "https://..."}]
        },
        "common_attr": {"cover_url": "https://..."}
      }
    ]
  }
}
```

---

## 6. Provider 目录结构

```
src/providers/bytedance/
├── index.ts                    # ByteDanceProvider 主类
├── client.ts                   # HTTP 客户端封装（ByteDanceClient）
├── constants.ts                # 常量（API 路径、aid、签名参数等）
├── types.ts                    # 专属类型定义
│
├── auth/
│   ├── index.ts                # 导出
│   ├── register.ts             # 邮箱登录（实现 RegisterCapability）
│   └── oauth-login.ts          # 抖音扫码登录（实现 OAuthLoginCapability）
│
├── capabilities/
│   ├── index.ts                # 导出
│   ├── image-generation.ts     # 图片生成
│   ├── video-generation.ts     # 视频生成
│   └── audio-generation.ts     # TTS 音频生成
│
├── modules/
│   ├── index.ts                # 导出
│   ├── account.ts              # 账户信息/积分
│   ├── history.ts              # 生成历史/队列
│   └── upload.ts               # 素材上传
│
└── utils/
    ├── xor.ts                  # XOR 5 编码工具
    ├── sign.ts                 # Sign 签名算法
    └── waf.ts                  # X-Bogus + X-Gnarly 算法
```

### 依赖方向（单向无环）

```
index.ts       → BaseProvider (core), ByteDanceClient, 各 capabilities 模块
client.ts      → HttpClient (utils), Logger (core), NetworkError (core), sign/waf (本 Provider utils)
auth/*.ts      → ByteDanceClient
capabilities/*.ts → ByteDanceClient, createTaskHandle (core), newUuid (utils)
modules/*.ts   → ByteDanceClient
utils/*.ts     → 无外部依赖（纯算法）
```

### 各文件职责

| 文件 | 职责 |
|---|---|
| `index.ts` | `ByteDanceProvider` 主类，继承 `BaseProvider`，组装各能力模块 |
| `client.ts` | `ByteDanceClient`，封装 `HttpClient`，统一处理签名/WAF/认证头/错误转换/日志 |
| `constants.ts` | API 基础路径、App ID、SDK 版本、签名常量等 |
| `types.ts` | `ByteDanceConfig`、`CreditBalance`、`HistoryItem`、`QueueInfo` 等类型 |
| `auth/register.ts` | 实现 `RegisterCapability` 接口（邮箱登录，`mode: 'login'`） |
| `auth/oauth-login.ts` | 实现 `OAuthLoginCapability` 接口（抖音扫码） |
| `capabilities/image-generation.ts` | 实现 `ImageGenerationCapability` 接口 |
| `capabilities/video-generation.ts` | 实现 `VideoGenerationCapability` 接口 |
| `capabilities/audio-generation.ts` | 实现 `AudioGenerationCapability` 接口 |
| `modules/account.ts` | 封装账户信息、积分余额、权益查询 |
| `modules/history.ts` | 封装生成历史（通过 `get_history_by_ids`） |
| `utils/xor.ts` | XOR 5 编码函数 |
| `utils/sign.ts` | Sign 签名算法 |
| **`utils/waf.ts`** | **X-Bogus + X-Gnarly 纯 JS 实现（来自老方案逆向）** |

---

## 7. 核心实现

### 7.1 Provider 注册

```typescript
// src/providers/bytedance/index.ts

import { BaseProvider, type ProviderInfo, type CapabilityType } from '../../core/base-provider.js'
import type { SDKConfig } from '../../core/config.js'
import type { ByteDanceConfig } from './types.js'
import { ByteDanceClient } from './client.js'
import { ByteDanceImageGeneration } from './capabilities/image-generation.js'
import { ByteDanceVideoGeneration } from './capabilities/video-generation.js'
import { ByteDanceAudioGeneration } from './capabilities/audio-generation.js'
import { ByteDanceRegister } from './auth/register.js'
import { ByteDanceOAuthLogin } from './auth/oauth-login.js'

export type { ByteDanceConfig } from './types.js'

export class ByteDanceProvider extends BaseProvider {
  readonly info: ProviderInfo = {
    name: 'bytedance',
    displayName: 'ByteDance (即梦/Dreamina)',
    supportedCapabilities: [
      'register',
      'oauth-login',
      'image-generation',
      'video-generation',
      'audio-generation',
    ] as CapabilityType[],
  }

  readonly providerConfig: Partial<SDKConfig> = {
    // 生成类任务（图片/视频/音频）耗时较长，包含提交 + 轮询等待，
    // 需覆盖全局默认 30s 超时，5 分钟可覆盖绝大多数场景
    timeout: 300000,
    maxRetries: 3,
  }

  private client: ByteDanceClient

  override readonly register: ByteDanceRegister
  override readonly oauthLogin: ByteDanceOAuthLogin
  override readonly imageGeneration: ByteDanceImageGeneration
  override readonly videoGeneration?: ByteDanceVideoGeneration
  override readonly audioGeneration?: ByteDanceAudioGeneration

  constructor(config: ByteDanceConfig) {
    super()
    this.client = new ByteDanceClient(config)
    this.register = new ByteDanceRegister(this.client)
    this.oauthLogin = new ByteDanceOAuthLogin(this.client)
    this.imageGeneration = new ByteDanceImageGeneration(this.client)
    this.videoGeneration = new ByteDanceVideoGeneration(this.client)
    this.audioGeneration = new ByteDanceAudioGeneration(this.client)
  }

  override async healthCheck(): Promise<boolean> {
    try {
      await this.client.getAccountInfo()
      return true
    } catch {
      return false
    }
  }

  override async getAccountStatus(): Promise<AccountStatus> {
    try {
      const info = await this.client.getAccountInfo()
      const credit = await this.client.getCreditBalance()
      return {
        valid: true,
        planType: credit.vipCredit > 0 ? 'vip' : 'free',
        // 扩展信息放入 raw，不破坏标准 AccountStatus 类型约束
        raw: {
          email: info.email,
          credit: {
            vipCredit: credit.vipCredit,
            giftCredit: credit.giftCredit,
            purchaseCredit: credit.purchaseCredit,
            totalCredits: credit.totalCredits,
          },
        },
      }
    } catch {
      return { valid: false }
    }
  }

  async getCreditBalance(): Promise<CreditBalance> {
    return this.client.getCreditBalance()
  }

  async getGenerationHistory(params?: HistoryParams): Promise<HistoryItem[]> {
    return this.client.getHistoryList(params)
  }

  async getQueueInfo(): Promise<QueueInfo> {
    return this.client.getQueueInfo()
  }
}
```

### 7.2 HTTP 客户端

```typescript
// src/providers/bytedance/client.ts

import { HttpClient } from '../../utils/http-client.js'
import { createLogger, type Logger } from '../../core/logger.js'
import { NetworkError, AISDKError, AuthenticationError, ContentPolicyError, PollTimeoutError } from '../../core/errors.js'
import type { ByteDanceConfig } from './types.js'
import { API_BASE, COMMERCE_BASE, AID } from './constants.js'
import { computeSign } from './utils/sign.js'
import { computeXBogus, computeXGnarly } from './utils/waf.js'

export class ByteDanceClient {
  readonly logger: Logger
  private httpClient: HttpClient
  private config: ByteDanceConfig

  constructor(config: ByteDanceConfig) {
    this.config = config
    this.logger = createLogger({
      logHandler: config.logHandler,
      logLevel: config.logLevel,
      environment: config.environment,
    })
    this.httpClient = new HttpClient({
      proxy: config.proxy,
      defaultHeaders: {},
      timeout: config.timeout ?? 300000,
    })
    if (config.sessionCookies) {
      this.httpClient.setCookies(config.sessionCookies)
    }
  }

  /**
   * 构建签名 + WAF headers
   * - 查询类 API: 仅需 Sign
   * - 生成类 API: 需要 Sign + X-Bogus + X-Gnarly
   */
  private buildSignedHeaders(path: string, body?: unknown): Record<string, string> {
    const deviceTime = String(Math.floor(Date.now() / 1000))
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'sign': computeSign(path, deviceTime),
      'device-time': deviceTime,
      'sign-ver': '1',
      'pf': '7',
      'appvr': '8.4.0',
      'appid': this.getAppId(),
      'loc': this.config.platform === 'dreamina' ? 'HK' : 'cn',
      'lan': this.config.platform === 'dreamina' ? 'EN' : 'zh-Hans',
      'app-sdk-version': '48.0.0',
      'tdid': '',
    }

    // 生成类 API 需要 WAF 参数
    if (this.requiresWaf(path)) {
      const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)...'
      const qs = `aid=${this.getAppId()}&device_platform=web&region=${this.getRegion()}`
      const bodyStr = body ? JSON.stringify(body) : '{}'
      headers['X-Bogus'] = computeXBogus(qs, ua, bodyStr)
      headers['X-Gnarly'] = computeXGnarly(qs, bodyStr, ua)
    }

    return headers
  }

  private requiresWaf(path: string): boolean {
    const writePaths = ['/aigc_draft/generate', '/get_history_by_ids']
    return writePaths.some(p => path.includes(p))
  }

  async post<T>(path: string, body: Record<string, unknown>, options?: RequestOptions): Promise<T> {
    const baseUrl = options?.baseUrl || API_BASE
    const headers = this.buildSignedHeaders(path, body)
    try {
      const resp = await this.httpClient.bareRequest(`${baseUrl}${path}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
      })
      const data = await resp.json() as T
      if (data.ret !== '0') {
        // 认证相关错误
        if (data.ret === '2' || data.errmsg?.includes('session')) {
          throw new AuthenticationError({
            message: data.errmsg || '认证失败',
            authType: 'token_expired',
            provider: 'bytedance',
          })
        }
        // 内容策略拦截
        if (data.ret === '4003') {
          throw new ContentPolicyError({
            message: data.errmsg || '内容违规',
            provider: 'bytedance',
          })
        }
        // 通用业务错误
        throw new AISDKError({
          message: data.errmsg || 'Unknown error',
          code: 'BYTEDANCE_API_ERROR',
          provider: 'bytedance',
        })
      }
      return data
    } catch (error) {
      if (error instanceof AISDKError) throw error
      throw new NetworkError({
        message: `网络请求失败: ${(error as Error).message}`,
        retryable: true,
        provider: 'bytedance',
        cause: error as Error,
      })
    }
  }

  async getAccountInfo(): Promise<AccountInfo> {
    return this.post('/mweb/v1/cc_data_sync/get_account_info',
      { account_type: 'capcut' },
      { baseUrl: API_BASE })
  }

  async getCreditBalance(): Promise<CreditBalance> {
    const res = await this.post('/commerce/v1/benefits/user_credit', {},
      { baseUrl: COMMERCE_BASE })
    return {
      vipCredit: res.data.credit.vip_credit,
      giftCredit: res.data.credit.gift_credit,
      purchaseCredit: res.data.credit.purchase_credit,
      totalCredits: res.data.credit.vip_credit + res.data.credit.gift_credit + res.data.credit.purchase_credit,
    }
  }

  /**
   * 轮询生成结果（替代 workspace/list）
   * 使用 get_history_by_ids 端点
   */
  async pollGenerationResult(historyId: string, maxWaitMs = 300000): Promise<HistoryItem[]> {
    const startTime = Date.now()
    while (Date.now() - startTime < maxWaitMs) {
      await sleep(3000)
      const res = await this.post('/mweb/v1/get_history_by_ids', {
        history_ids: [historyId],
        image_info: {
          width: 2048, height: 2048, format: 'webp',
          image_scene_list: [
            { scene: 'normal', width: 1080, height: 1080, uniq_key: '1080', format: 'webp' },
            { scene: 'normal', width: 2400, height: 2400, uniq_key: '2400', format: 'webp' },
          ],
        },
        http_common_info: { aid: this.getAppId() },
      })
      const historyData = res[historyId] || res.data?.[historyId] || {}
      if (historyData.item_list?.length > 0) return historyData.item_list
      if (historyData.status >= 30) break  // 失败终止
    }
    throw new PollTimeoutError({
      message: '生成超时',
      provider: 'bytedance',
      conversation: JSON.stringify({ historyId, maxWaitMs }),
    })
  }
}
```

### 7.3 图片生成能力

```typescript
// src/providers/bytedance/capabilities/image-generation.ts

import type { ImageGenerationCapability, ImageGenerationRequest, ImageGenerationResponse, ImageGenerationProcessEvent } from '../../../capabilities/image-generation.js'
import type { MediaItem } from '../../../capabilities/media.js'
import type { TaskHandle } from '../../../core/task.js'
import { createTaskHandle } from '../../../core/task.js'
import { PollTimeoutError } from '../../../core/errors.js'
import { newUuid } from '../../../utils/uuid.js'
import { sleep } from '../../../utils/retry.js'
import type { ByteDanceClient } from '../client.js'

export class ByteDanceImageGeneration implements ImageGenerationCapability {
  constructor(private client: ByteDanceClient) {}

  /** 将原始 item_list 映射为标准 MediaItem[] */
  private mapItems(itemList: any[]): MediaItem[] {
    return itemList.map((item: any) => ({
      url: item.image?.large_images?.[0]?.image_url || item.common_attr?.cover_url,
      mimeType: 'image/webp',
      metadata: { width: 1080, height: 1080 },
    }))
  }

  /** 构建图片生成请求体（generate 和 generateStream 共用） */
  private buildGenerateBody(req: ImageGenerationRequest) {
    const submitId = newUuid()
    const componentId = newUuid()
    const compact = (x: unknown) => JSON.stringify(x, undefined as any, undefined as any)
      .replace(/,/g, ',').replace(/:/g, ':')  // 紧凑 JSON 无空格

    return {
      extend: { root_model: 'dreamina_lib_img_20260423', workspace_id: 0 },
      submit_id: submitId,
      metrics_extra: JSON.stringify({
        promptSource: 'custom',
        generateCount: 1,
        enterFrom: 'click',
        position: 'page_bottom_box',
        sceneOptions: compact([{
          type: 'image', scene: 'ImageBasicGenerate',
          modelReqKey: 'dreamina_lib_img_20260423',
          resolutionType: '1k', abilityList: [], benefitCount: 4,
          reportParams: {
            enterSource: 'generate', vipSource: 'generate',
            extraVipFunctionKey: 'dreamina_lib_img_20260423-1k',
            useVipFunctionDetailsReporterHoc: true,
          },
        }]),
        isBoxSelect: false, isCutout: false, hasRejectedAudit: 0,
        generateId: submitId, isRegenerate: false,
      }),
      draft_content: JSON.stringify({
        type: 'draft', id: newUuid(), min_version: '3.0.2',
        min_features: [], is_from_tsn: true, version: '3.3.20',
        main_component_id: componentId,
        component_list: [{
          type: 'image_base_component', id: componentId,
          min_version: '3.0.2', aigc_mode: 'workbench',
          metadata: { type: '', id: newUuid(), created_platform: 3,
            created_platform_version: '', created_time_in_ms: String(Date.now()), created_did: '' },
          generate_type: 'generate',
          abilities: {
            type: '', id: newUuid(),
            generate: {
              type: '', id: newUuid(),
              core_param: {
                type: '', id: newUuid(),
                model: 'dreamina_lib_img_20260423',
                prompt: req.prompt,
                negative_prompt: req.negativePrompt || '',
                seed: Math.floor(Math.random() * 2000000000),
                sample_strength: 0.5, image_ratio: 3,
                large_image_info: {
                  type: '', id: newUuid(),
                  height: 576, width: 1024, resolution_type: '1k',
                },
                intelligent_ratio: false, generate_type: 0,
              },
            },
            gen_option: { type: '', id: newUuid(), generate_all: false },
          },
        }],
      }),
      http_common_info: { aid: this.client.config.platform === 'dreamina' ? 513641 : 513695 },
    }
  }

  async generate(req: ImageGenerationRequest): Promise<ImageGenerationResponse> {
    const body = this.buildGenerateBody(req)
    const genResult = await this.client.post('/mweb/v1/aigc_draft/generate', body)
    const historyId = genResult.data.aigc_data.history_record_id

    // 轮询等待生成完成
    const items = await this.client.pollGenerationResult(historyId)

    return {
      id: historyId,
      created: Date.now(),
      model: 'dreamina_lib_img_20260423',
      items: this.mapItems(items),
    }
  }

  async *generateStream(req: ImageGenerationRequest): AsyncIterable<ImageGenerationProcessEvent> {
    yield { type: 'progress', stage: 'submitting', progress: 0 }

    // 第 1 步：提交生成请求
    const body = this.buildGenerateBody(req)
    const genResult = await this.client.post('/mweb/v1/aigc_draft/generate', body)
    const historyId = genResult.data.aigc_data.history_record_id
    yield { type: 'progress', stage: 'processing', progress: 10 }

    // 第 2 步：轮询进度（真实流式）
    const maxWaitMs = 300000
    const startTime = Date.now()
    while (Date.now() - startTime < maxWaitMs) {
      await sleep(3000)
      const elapsed = Date.now() - startTime
      const progress = Math.min(90, Math.floor((elapsed / maxWaitMs) * 90))
      yield { type: 'progress', stage: 'generating', progress }

      const status = await this.client.getHistoryStatus(historyId)
      if (status.item_list?.length > 0) {
        yield { type: 'progress', stage: 'completed', progress: 100 }
        yield {
          type: 'result',
          data: {
            id: historyId,
            created: Date.now(),
            model: 'dreamina_lib_img_20260423',
            items: this.mapItems(status.item_list),
          },
        }
        return
      }
      if (status.status >= 30) break // 失败终止
    }
    throw new PollTimeoutError({
      message: '流式生成超时',
      provider: 'bytedance',
      conversation: JSON.stringify({ historyId }),
    })
  }

  async submit(req: ImageGenerationRequest): Promise<TaskHandle<ImageGenerationResponse>> {
    return createTaskHandle({
      taskId: newUuid(),
      type: 'image-generation',
      provider: 'bytedance',
      run: () => this.generate(req),
    })
  }
}
```

### 7.4 常量与配置

```typescript
// src/providers/bytedance/constants.ts

/** 即梦 API 基础路径 */
export const JIMENG_API_BASE = 'https://jimeng.jianying.com'

/** Dreamina MWeb API 基础路径 */
export const DREAMINA_MWEB_API_BASE = 'https://mweb-api-sg.capcut.com'

/** Dreamina 商业化 API 基础路径 */
export const COMMERCE_BASE = 'https://commerce-api-sg.capcut.com'

/** Dreamina 登录 API 基础路径 */
export const LOGIN_BASE = 'https://login-row.www.capcut.com'

/** 即梦 App ID */
export const JIMENG_AID = '513695'

/** Dreamina App ID */
export const DREAMINA_AID = '513641'

/** 签名常量 */
export const SIGN_SECRET = '9e2c'
export const SIGN_SALT = '11ac'
export const PF = '7'
export const APP_VERSION = '8.4.0'
```

---

## 8. 测试策略

### 8.1 测试类型划分

| 测试类型 | 适用场景 | 覆盖内容 |
|---|---|---|
| 单元测试（场景 A） | `utils/xor.ts`, `utils/sign.ts` | XOR 编码、Sign 算法输入输出 |
| 单元测试（场景 A） | `utils/waf.ts` | X-Bogus/X-Gnarly 算法正确性 |
| 单元测试（场景 B） | `client.ts` | HTTP 客户端（mock fetch），覆盖正常/HTTP 错误/业务错误三条路径 |
| 集成测试（场景 C） | `capabilities/*.ts` | 真实 API 调用（需凭据），`describe.skipIf` 无凭据自动跳过 |
| 集成测试（场景 D） | `auth/*.ts` | 认证流程测试，需凭据 |
| E2E 测试（场景 E） | 完整生成流程 | 端到端验证 + `createTestRecord` 归档 |

> **核心原则**：所有集成测试和 E2E 测试必须在缺少凭据时自动跳过，不阻塞 CI。测试用例描述使用中文。

### 8.2 测试文件结构

```
test/providers/bytedance/
├── client.test.ts                    # HTTP 客户端单元测试（场景 B）
├── utils/
│   ├── xor.test.ts                   # XOR 编码单元测试（场景 A）
│   ├── sign.test.ts                  # Sign 签名算法测试（场景 A）
│   └── waf.test.ts                   # WAF 算法测试（场景 A）
├── capabilities/
│   ├── image-generation.test.ts      # 图片生成集成测试（场景 C, ~180s）
│   ├── image-generation.e2e.test.ts  # 图片生成 E2E 测试（场景 E）
│   ├── video-generation.test.ts      # 视频生成集成测试（场景 C）
│   └── audio-generation.test.ts      # TTS 生成集成测试（场景 C）
├── auth/
│   ├── register.test.ts              # 邮箱登录集成测试（场景 D）
│   └── oauth-login.test.ts           # 扫码登录集成测试（场景 D）
└── modules/
    ├── account.test.ts               # 账户信息集成测试（场景 C）
    └── history.test.ts               # 生成历史集成测试（场景 C）
```

### 8.3 跳过策略

所有集成测试使用 `describe.skipIf` 确保无凭据时自动跳过：

```typescript
const SESSION_COOKIES = process.env.TEST_BYTEDANCE_SESSION_COOKIES
  ? JSON.parse(process.env.TEST_BYTEDANCE_SESSION_COOKIES)
  : null

// describe 级别跳过
describe.skipIf(!SESSION_COOKIES)('ByteDance 图片生成集成测试', () => {
  // ...
})

// it 级别跳过（用于 E2E 中的条件执行）
it('完整生成流程', async () => {
  if (!SESSION_COOKIES) return
  // ...
})
```

### 8.4 超时规范

| 测试场景 | 超时 | 说明 |
|---------|------|------|
| 单元测试 | 默认 | 不需要设置 |
| 集成测试（单次 generate，含轮询） | 180s | API 提交 + 轮询等待，高于指南默认 60s，原因见下方说明 |
| 集成测试（submit + wait） | 240s | 提交后异步等待，高于指南默认 90s，原因见下方说明 |
| 登录等长流程 | 120s | 与指南一致 |

> ⚠️ **超时偏离说明**：集成测试超时设为 180s（generate）/ 240s（submit+wait），高于指南默认的 60s/90s。原因是 ByteDance 生成 API 采用「提交 + 异步轮询」模式，单次请求需经历 API 调用 + 多轮 3s 间隔轮询，实际耗时通常 30s-2min。如 API 响应速度改善，可逐步降低超时。

### 8.5 测试代码模板

#### 场景 A：Sign 签名算法单元测试

```typescript
// test/providers/bytedance/utils/sign.test.ts
import { describe, it, expect } from 'vitest'
import { computeSign } from '../../../../src/providers/bytedance/utils/sign.js'

describe('computeSign', () => {
  it('应根据验证数据生成正确的 MD5 签名', () => {
    // 使用文档 §4.3.3 中的验证数据
    const sign = computeSign('/mweb/v1/aigc_draft/generate', '1782388392')
    expect(sign).toBe('aa22a47102fabf8713754c57b2a15259')
  })

  it('应正确截取 path[-7:]', () => {
    const sign = computeSign('/commerce/v1/benefits/user_credit', '1782388434')
    expect(sign).toBe('5f4e3d6c542579b0b458b285fcb9b016')
  })

  it('不同时间戳应产生不同签名', () => {
    const s1 = computeSign('/test/path', '1000000')
    const s2 = computeSign('/test/path', '1000001')
    expect(s1).not.toBe(s2)
  })

  it('短路径（<7 字符）应使用完整路径', () => {
    const sign = computeSign('/abc', '1000000')
    expect(sign).toMatch(/^[a-f0-9]{32}$/)
  })
})
```

#### 场景 B：HTTP 客户端单元测试

```typescript
// test/providers/bytedance/client.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ByteDanceClient } from '../../../src/providers/bytedance/client.js'
import { NetworkError, AISDKError } from '../../../src/core/errors.js'

describe('ByteDanceClient', () => {
  let client: ByteDanceClient

  beforeEach(() => {
    client = new ByteDanceClient({
      sessionCookies: { sessionid: 'test-session' },
      platform: 'dreamina',
      logLevel: 'silent',
    })
  })

  it('应发送带 Sign 和 Device-Time header 的请求', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ ret: '0', data: {} }),
    }))

    await client.post('/mweb/v1/test', {})

    expect(fetch).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          'sign': expect.any(String),
          'device-time': expect.any(String),
          'sign-ver': '1',
        }),
      }),
    )
    vi.unstubAllGlobals()
  })

  it('HTTP 5xx 应抛出可重试的 NetworkError', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      text: () => Promise.resolve('Internal Server Error'),
    }))

    await expect(client.post('/mweb/v1/test', {})).rejects.toMatchObject({
      code: 'NETWORK_TEMPORARY',
      retryable: true,
    })
    vi.unstubAllGlobals()
  })

  it('API 业务错误码（ret !== 0）应抛出 AISDKError', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ ret: '1001', errmsg: 'Invalid session' }),
    }))

    await expect(client.post('/mweb/v1/test', {})).rejects.toThrow('Invalid session')
    vi.unstubAllGlobals()
  })

  it('生成类 API 应携带 X-Bogus 和 X-Gnarly header', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ ret: '0', data: {} }),
    }))

    await client.post('/mweb/v1/aigc_draft/generate', {})

    expect(fetch).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        headers: expect.objectContaining({
          'X-Bogus': expect.any(String),
          'X-Gnarly': expect.any(String),
        }),
      }),
    )
    vi.unstubAllGlobals()
  })
})
```

#### 场景 C：图片生成集成测试

```typescript
// test/providers/bytedance/capabilities/image-generation.test.ts
import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { ByteDanceProvider } from '../../../../src/providers/bytedance/index.js'
import { createTestLogger } from '../../../helpers/index.js'

const SESSION_COOKIES = process.env.TEST_BYTEDANCE_SESSION_COOKIES
  ? JSON.parse(process.env.TEST_BYTEDANCE_SESSION_COOKIES)
  : null

describe.skipIf(!SESSION_COOKIES)('ByteDance 图片生成集成测试', () => {
  let provider: ByteDanceProvider
  let logger: ReturnType<typeof createTestLogger>

  beforeAll(() => {
    logger = createTestLogger('bytedance', 'image-generation')
    provider = new ByteDanceProvider({
      sessionCookies: SESSION_COOKIES!,
      platform: 'dreamina',
      logLevel: 'debug',
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
    })
  })

  afterAll(() => {
    logger.flush()
  })

  it('应能通过 generate 生成图片', async () => {
    const result = await provider.imageGeneration.generate({
      prompt: 'a cat sitting on a chair, digital art',
    })

    expect(result.items.length).toBeGreaterThan(0)
    expect(result.items[0].mimeType).toMatch(/^image\//)
    expect(result.items[0].url).toBeTruthy()
    expect(result.items[0].metadata).toBeDefined()
  }, 180000)

  it('generateStream 应产出 progress 和 result 事件', async () => {
    const events = []
    for await (const event of provider.imageGeneration.generateStream({
      prompt: 'a dog playing in the park',
    })) {
      events.push(event)
    }

    expect(events.some(e => e.type === 'progress')).toBe(true)
    expect(events.some(e => e.type === 'result')).toBe(true)
    expect(events[events.length - 1].type).toBe('result')
  }, 180000)

  it('submit 应返回可 wait 的 TaskHandle', async () => {
    const handle = await provider.imageGeneration.submit({
      prompt: 'a beautiful sunset over the ocean',
    })

    expect(handle.meta.taskId).toBeTruthy()
    expect(handle.meta.provider).toBe('bytedance')
    expect(handle.meta.type).toBe('image-generation')

    const result = await handle.wait(240000)
    expect(result.items.length).toBeGreaterThan(0)
  }, 240000)
})
```

#### 场景 D：认证流程集成测试

```typescript
// test/providers/bytedance/auth/register.test.ts
import { describe, it, expect, beforeAll } from 'vitest'
import { ByteDanceRegister } from '../../../../src/providers/bytedance/auth/register.js'
import { loadTestEnv, canRunIntegrationTest, saveCredentials, createTestLogger } from '../../../helpers/index.js'

const env = loadTestEnv()
const shouldRun = canRunIntegrationTest(env) && !!process.env.TEST_BYTEDANCE_DREAMINA_EMAIL

describe.skipIf(!shouldRun)('ByteDance Dreamina 邮箱登录集成测试', () => {
  let register: ByteDanceRegister
  let logger: ReturnType<typeof createTestLogger>

  beforeAll(() => {
    logger = createTestLogger('bytedance', 'register')
    register = new ByteDanceRegister({
      platform: 'dreamina',
      logLevel: 'debug',
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
    })
  })

  it('应能完成邮箱登录并获取 sessionid', async () => {
    const result = await register.register({
      email: process.env.TEST_BYTEDANCE_DREAMINA_EMAIL!,
      password: process.env.TEST_BYTEDANCE_DREAMINA_PASSWORD!,
      mode: 'login',
    })

    expect(result.accessToken).toBeTruthy() // sessionid

    // 保存凭据，供集成测试/E2E 测试复用
    saveCredentials({
      provider: 'bytedance',
      email: process.env.TEST_BYTEDANCE_DREAMINA_EMAIL!,
      accessToken: result.accessToken,
      registeredAt: new Date().toISOString(),
    })

    logger.info('register', '登录成功', { email: process.env.TEST_BYTEDANCE_DREAMINA_EMAIL })
  }, 120000)
})
```

#### 场景 E：E2E 测试（完整业务场景 + 记录归档）

文件名以 `.e2e.test.ts` 结尾，使用 `createTestRecord` 归档输入输出，用于回归对比。

```typescript
// test/providers/bytedance/capabilities/image-generation.e2e.test.ts
import { describe, it, expect, beforeAll } from 'vitest'
import { ByteDanceProvider } from '../../../../src/providers/bytedance/index.js'
import { createTestRecord, saveInput, saveOutput, loadCredentials, createTestLogger } from '../../../helpers/index.js'

const creds = loadCredentials('bytedance')

describe('ByteDance 图片生成 E2E', () => {
  let provider: ByteDanceProvider
  let logger: ReturnType<typeof createTestLogger>

  beforeAll(() => {
    if (!creds) {
      console.warn('跳过 E2E: ByteDance 凭据未配置')
      return
    }
    logger = createTestLogger('bytedance', 'image-generation')
    provider = new ByteDanceProvider({
      sessionCookies: { sessionid: creds.accessToken },
      platform: 'dreamina',
      logLevel: 'debug',
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
    })
  })

  it('完整图片生成流程', async () => {
    if (!creds) return

    const { recordDir } = createTestRecord('bytedance', 'image-generation', 'e2e-basic')

    const req = { prompt: 'a sunset over mountains, digital art' }
    saveInput(recordDir, req)

    const result = await provider.imageGeneration.generate(req)

    expect(result.items.length).toBeGreaterThan(0)
    expect(result.items[0].mimeType).toMatch(/^image\//)

    saveOutput(recordDir, {
      id: result.id,
      model: result.model,
      itemCount: result.items.length,
      items: result.items.map(i => ({ url: i.url, mimeType: i.mimeType })),
    })

    logger.flush()
  }, 180000)
})
```

### 8.6 辅助工具使用

编写测试时复用 `test/helpers/index.ts` 中的辅助工具：

| 工具 | 用途 | 使用场景 |
|------|------|---------|
| `loadCredentials('bytedance')` | 从 `.credentials.json` 加载已保存的凭据 | 集成测试/E2E 中复用凭据，回退到环境变量 |
| `saveCredentials({...})` | 登录成功后保存凭据 | 认证测试（场景 D）中保存 sessionid |
| `clearCredentials('bytedance')` | 清除过期凭据 | 凭据过期或失效时 |
| `createTestLogger('bytedance', 'capability')` | 结构化日志记录 | 所有集成测试 `beforeAll` 中创建，`afterAll` 中 `flush()` |
| `loadTestEnv()` | 读取 `test/.env` 配置 | 认证测试中获取环境配置 |
| `canRunIntegrationTest(env)` | 检查凭据是否齐全 | 认证测试的 `describe.skipIf` 条件 |
| `createTestRecord('bytedance', 'capability', 'scene')` | E2E 测试归档 | 返回 `{ recordDir, meta }` |
| `saveInput(recordDir, data)` | 归档测试输入 | E2E 测试中记录请求体 |
| `saveOutput(recordDir, data)` | 归档测试输出 | E2E 测试中记录响应 |

### 8.7 环境变量

在 `test/.env.example` 中补充：

```env
# ByteDance Provider 测试配置
TEST_BYTEDANCE_SESSION_COOKIES={"sessionid":"your_session_id","sid_tt":"","uid_tt":""}
TEST_BYTEDANCE_PLATFORM=dreamina

# Dreamina 邮箱登录凭据（认证测试需要）
TEST_BYTEDANCE_DREAMINA_EMAIL=test@example.com
TEST_BYTEDANCE_DREAMINA_PASSWORD=your_password
```

---

## 9. 风险与注意事项

### 9.1 安全风险

| 风险 | 严重度 | 说明 | 状态 |
|---|---|---|---|
| Session 有效期过长 | ⚠️ 中 | `sid_guard` Max-Age=31536000（365天） | - |
| Cookie 泄露风险 | ⚠️ 中 | SameSite=None 允许跨站请求携带 | - |
| 反爬签名 | ⚠️ 高 | 即梦扫码登录需要 `a_bogus` 签名 | ⚠️ 未解决 |
| 设备指纹 | ⚠️ 中 | `verifyFp`、`ttwid`、`web_id` 等设备标识 | - |

### 9.2 技术限制

| 限制 | 说明 | 状态 |
|---|---|---|
| Sign 签名算法 | `MD5("9e2c\|path[-7:]\|7\|8.4.0\|device_time\|\|11ac")` | ✅ 已解决 |
| WAF 安全参数 | 图片/视频生成需要 X-Bogus + X-Gnarly，已逆向纯 Python 实现 | ✅ 已解决（参考老方案） |
| msToken | 由 bdms.js 浏览器环境生成，未实现纯 Python 生成 | ⚠️ 未解决（仅扫码登录自动获取） |
| `workspace/list` | Dreamina HK 域不支持该端点（始终返回空） | ⚠️ 使用 `get_history_by_ids` 替代 |
| 扫码登录无法自动化 | 即梦扫码登录需要用户手动扫码 | ⚠️ 无法完全自动化 |
| 上传流程非 REST | 图片上传通过 imagex 服务 | 🔍 待逆向 |
| AB 测试配置 | 功能开关可能会随时变化 | ⚠️ 需持续监控 |

### 9.3 WAF 逆向现状

X-Bogus 和 X-Gnarly 的纯 Python 实现已在 `examples/jimeng/老方案/jimeng.py` 中完成：

| 参数 | 行号 | 算法 | 验证状态 |
|---|---|---|---|
| **X-Bogus** | L338-456 | RC4 + CRC32 + 自定义 Base64 + 双 MD5 | ✅ 图像生成通过 |
| **X-Gnarly** | L458-705 | ChaCha20 PRNG + 自定义 Base64 | ✅ 图像生成通过 |
| **msToken** | ❌ 未实现 | 需从 `mssdk.bytedance.com/web/common` 获取 | ⚠️ 生成 API 当前不需要 |

**验证结果**：使用 X-Bogus + X-Gnarly 的图像生成请求成功通过鲨鱼风控（`ret=0`），无需 msToken。

### 9.4 建议

1. **优先实现 Dreamina 版本**：邮箱登录可完全自动化，API 成熟度高
2. **即梦版本作为扩展**：扫码登录需用户交互，可作为可选功能
3. **复用老方案的 WAF 算法**：`sign_x_bogus()` 和 `get_x_gnarly()` 函数可直接移植为 TypeScript
4. **核心轮询端点**：使用 `get_history_by_ids` 而非 `workspace/list`
5. **JSON 格式敏感**：嵌套 JSON 字段（`draft_content`, `metrics_extra`）必须使用紧凑格式
6. **ID 约束**：`main_component_id === component_list[0].id`，`submit_id === generateId`
7. **遵循错误体系**：所有抛错使用 `AISDKError` 子类，携带 `provider` 字段；轮询超时使用 `PollTimeoutError`
8. **实现重试机制**：网络请求失败时使用 `retry()` 工具函数
9. **WAF 算法移植**：`examples/jimeng/老方案/jimeng.py` 中的 `sign_x_bogus()` (L338-456) 和 `get_x_gnarly()` (L458-705) 可直接翻译为 TypeScript，需编写单元测试验证输出一致性

---

## 10. SDK 注册与导出

> 对应 `new-provider-guide.md` 第 6 步和第 7 步。

### 10.1 扩展 `ProviderConfigs`（`src/sdk.ts`）

```typescript
import type { ByteDanceConfig } from './providers/bytedance/index.js'

export interface ProviderConfigs {
  chatgpt?: ChatGPTProviderConfig
  runninghub?: RunningHubProviderOptions
  bytedance?: ByteDanceConfig  // 新增
}
```

### 10.2 构造函数中自动注册（`src/sdk.ts`）

```typescript
import { ByteDanceProvider } from './providers/bytedance/index.js'

// constructor 内部
if (options?.providers?.bytedance) {
  this.addProvider('bytedance', new ByteDanceProvider(options.providers.bytedance))
}
```

### 10.3 如涉及统一路由

如图片生成需要多 Provider 自动选择，更新 `UnifiedImageGeneration` 的构造注入：

```typescript
this._imageGeneration = new UnifiedImageGeneration(
  this.chatgpt?.imageGeneration ?? null,
  this.runninghub?.imageGeneration ?? null,
  this.getProvider('bytedance')?.imageGeneration ?? null,  // 新增
)
```

同时在 `routing/unified-image-generation.ts` 的构造函数和路由策略中增加对应分支。

### 10.4 导出（`src/index.ts`）

```typescript
export { ByteDanceProvider } from './providers/bytedance/index.js'
export type { ByteDanceConfig } from './providers/bytedance/index.js'
```

### 10.5 验证

```bash
npx tsc --noEmit
```

确保零错误后，再运行测试验证。

---

## 11. 实施检查清单

完成实现后逐项确认（对照 `new-provider-guide.md` 检查清单）：

- [x] 继承 `BaseProvider`，实现 `info`（含 `supportedCapabilities`）和 `providerConfig`
- [x] 每个声明的能力都有对应的 `override readonly` 属性和实现类
- [x] 所有抛错使用 `AISDKError` 子类，轮询超时使用 `PollTimeoutError`，认证错误使用 `AuthenticationError`，携带 `provider` 字段
- [x] `submit()` 使用 `createTaskHandle` 工厂，不手写 `TaskHandle`
- [x] 日志使用 `createLogger` 创建的 `Logger` 实例
- [x] HTTP 请求使用 `HttpClient`，不直接 `fetch`
- [x] 实体类型使用 `MediaInput`/`MediaItem`/`FileItem`，不自定义媒体字段
- [x] 在 `sdk.ts` 注册 Provider 并在 `ProviderConfigs` 中添加配置类型
- [x] 在 `index.ts` 导出 Provider 类和配置类型
- [x] 如涉及统一路由，更新 `routing/` 中对应路由器
- [x] `npx tsc --noEmit` 零错误
- [x] 依赖方向单向：只 import 上层（core/capabilities/auth/utils），不反向引用其他 Provider
- [x] 测试文件路径镜像 `src/` 结构
- [x] 单元测试覆盖正常路径、错误路径、边界值
- [x] HTTP 客户端测试覆盖正常响应、HTTP 错误、业务错误三条路径
- [x] 集成测试用 `describe.skipIf` 在缺凭据时跳过
- [x] 集成测试用 `createTestLogger` 记录日志，`afterAll` 中 `flush()`
- [x] 测试用例描述使用中文
- [x] E2E 测试用 `createTestRecord` + `saveInput` + `saveOutput` 归档
- [x] 认证测试用 `saveCredentials` 保存凭据，集成测试用 `loadCredentials` 复用
- [x] 超时设置合理（集成 180s，submit+wait 240s，登录 120s，E2E 180s）

---

## 附录：API 端点速查表

| 功能 | 方法 | URL | 平台 | WAF | 状态 |
|---|---|---|---|---|---|
| 区域检测 | POST | `login-row.www.capcut.com/passport/web/region/` | Dreamina | ❌ | ✅ 已验证 |
| 邮箱登录 | POST | `login-row.www.capcut.com/passport/web/email/login/` | Dreamina | ❌ | ✅ 已验证 |
| 获取二维码 | GET | `open.douyin.com/oauth/get_qrcode/` | 即梦 | 🛡️ a_bogus | ✅ 已验证 |
| 轮询扫码 | GET | `open.douyin.com/oauth/check_qrcode/` | 即梦 | ❌ | ✅ 已验证 |
| 账户信息 | POST | `mweb-api-sg.capcut.com/mweb/v1/cc_data_sync/get_account_info` | Dreamina | ❌ | ✅ 已验证 |
| 积分余额 | POST | `commerce-api-sg.capcut.com/commerce/v1/benefits/user_credit` | Dreamina | ❌ | ✅ 已验证 |
| 工作区列表 | POST | `mweb-api-sg.capcut.com/mweb/v1/workspace/list` | 通用 | ❌ | ✅ 即梦 / ⚠️ Dreamina 不支持 |
| **结果轮询** | **POST** | **`mweb-api-sg.capcut.com/mweb/v1/get_history_by_ids`** | **Dreamina** | **⚠️ 需 WAF** | **✅ 核心端点** |
| **图片生成** | **POST** | **`mweb-api-sg.capcut.com/mweb/v1/aigc_draft/generate`** | **通用** | **⚠️ 需 WAF** | **✅ 纯 Python 已验证** |
| **TTS 生成** | **POST** | **`mweb-api-sg.capcut.com/mweb/v1/tts_generate`** | **通用** | ❌ | **✅ 纯 Python 已验证** |
| 视频生成 | POST | `mweb-api-sg.capcut.com/mweb/v1/aigc_draft/generate` | 通用 | ⚠️ 需 WAF | 🔍 待验证 |
| 未读通知 | POST | `mweb-api-sg.capcut.com/mweb/v1/get_unread_count` | Dreamina | ❌ | ✅ 已验证 |
| 订阅价格 | POST | `commerce-api-sg.capcut.com/commerce/v1/subscription/price_list` | Jimeng | ❌ | ✅ 已验证 |
| 会员信息 | POST | `commerce-api-sg.capcut.com/commerce/v1/subscription/user_info` | Jimeng | ❌ | ✅ 已验证 |

---

> **文档版本**: v3.1  
> **更新日期**: 2026-06-26  
> **变更记录**: 二次审核修改 — supportedCapabilities 补充认证能力、抽取 buildGenerateBody 方法、错误体系细分、E2E 模板补充、凭据管理流程、超时偏离说明  
> **数据来源**:  
> - [examples/jimeng](file:///d:/Code/Project/Nodejs/ai-unified/ai-unified-sdk/examples/jimeng)（含老方案 WAF 算法）  
> - [examples/dreamnia](file:///d:/Code/Project/Nodejs/ai-unified/ai-unified-sdk/examples/dreamnia)  
> - [docs/dev/new-provider-guide.md](file:///d:/Code/Project/Nodejs/ai-unified/ai-unified-sdk/docs/dev/new-provider-guide.md)  
> - [docs/dev/test-guide.md](file:///d:/Code/Project/Nodejs/ai-unified/ai-unified-sdk/docs/dev/test-guide.md)

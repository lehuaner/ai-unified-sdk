# ByteDance Provider 实现计划

> 基于 `docs/bytedance-provider-integration.md` 文档分析与代码库现状，制定分阶段实现计划。

---

## 一、文档代码完整性分析

### 1.1 文档中已提供完整代码的部分 ✅

| 文件 | 完整度 | 说明 |
|------|--------|------|
| `index.ts` (Provider 主类) | 90% | 结构完整，需微调 `getAccountStatus` 返回类型 |
| `client.ts` (HTTP 客户端) | 85% | 核心逻辑完整，`pollGenerationResult` 缺 `sleep` 导入 |
| `constants.ts` | 100% | 完整 |
| `capabilities/image-generation.ts` | 90% | 核心逻辑完整，`getHistoryStatus` 方法未在 client 中定义 |
| `utils/sign.ts` | 100% | 完整 |
| `utils/xor.ts` | 100% | 完整（文档中命名为 `xorEncode`） |

### 1.2 文档中缺失或不完整的部分 ❌

| 文件 | 问题 | 补充来源 |
|------|------|----------|
| **`utils/waf.ts`** | X-Bogus + X-Gnarly 算法未提供 TypeScript 代码，仅提到"参考老方案逆向" | `examples/jimeng/老方案/jimeng.py` L338-705 |
| **`types.ts`** | 仅有接口引用（`ByteDanceConfig`, `CreditBalance`, `HistoryItem` 等），未定义完整类型 | 需参照 runninghub 的 `types.ts` 自行定义 |
| **`auth/register.ts`** | 仅描述了登录流程步骤，无 TypeScript 实现代码 | 需参照 `examples/dreamnia/dreamnia_login.py` 实现 |
| **`auth/oauth-login.ts`** | 仅描述了扫码流程步骤，无 TypeScript 实现代码 | 需参照 `examples/jimeng/jimeng_login.py` 实现 |
| **`capabilities/video-generation.ts`** | 完全缺失，仅标记为 "待验证" | 需参照图片生成模式 + 视频 API 实现 |
| **`capabilities/audio-generation.ts`** | 完全缺失 | 需参照 TTS API (`/mweb/v1/tts_generate`) 实现 |
| **`modules/account.ts`** | 仅在 client 中有 `getAccountInfo()`，未拆分独立模块 | 可内聚到 client 中 |
| **`modules/history.ts`** | 仅在 client 中有 `pollGenerationResult()`，未拆分独立模块 | 可内聚到 client 中 |
| **`modules/upload.ts`** | 完全缺失，标记为"待逆向" | 本期不做 |

### 1.3 文档中的代码错误/不一致 ⚠️

| 问题 | 位置 | 修复方案 |
|------|------|----------|
| `client.ts` 引用 `sleep()` 但未导入 | L666 `await sleep(3000)` | 添加 `import { sleep } from '../../utils/retry.js'`（需在 retry.ts 中导出 sleep） |
| `client.ts` 引用 `AccountStatus` 类型但未导入 | L487 | 添加 `import type { AccountStatus } from '../../core/base-provider.js'` |
| `client.ts` 引用 `RequestOptions` 类型但未定义 | L597 | 在 types.ts 中定义 |
| `image-generation.ts` 调用 `client.getHistoryStatus()` | L816 | 该方法在 client 中未定义，需添加或使用 `pollGenerationResult` |
| `image-generation.ts` 的 `buildGenerateBody` 中 `compact()` 函数 | L721-722 | `JSON.stringify(x, undefined as any, undefined as any)` 不会去除空格，需改用 `JSON.stringify(x)` |
| `index.ts` 的 `API_BASE` / `COMMERCE_BASE` 引用 | 需根据 platform 动态选择 | 需在 client 中根据 `config.platform` 决定 baseUrl |
| 统一路由 `UnifiedImageGeneration` 构造函数 | 文档建议加第3参数 | 当前仅接受2参数，需修改为3参数 |

---

## 二、实现计划（5 个阶段）

### 阶段 1：基础层（工具函数 + 类型定义）

**目标**：建立纯工具层，无外部依赖，可独立测试。

#### 任务 1.1：创建 `src/providers/bytedance/constants.ts`
- **内容**：完全照搬文档 §7.4
- **补充**：添加 `API_BASE` 动态选择函数（根据 platform 返回 jimeng 或 dreamina 的 API 域名）

#### 任务 1.2：创建 `src/providers/bytedance/types.ts`
- **参考**：`src/providers/runninghub/types.ts` 的模式
- **核心类型**：

```typescript
// 平台类型
type ByteDancePlatform = 'jimeng' | 'dreamina'

// Provider 配置
interface ByteDanceConfig {
  platform: ByteDancePlatform
  sessionCookies: string | ByteDanceSessionCookies
  proxy?: string
  timeout?: number
  maxRetries?: number
  logHandler?: LogHandler
  logLevel?: LogLevel
  environment?: 'production' | 'development'
}

// Session Cookies
interface ByteDanceSessionCookies {
  sessionid: string
  sessionid_ss?: string
  sid_tt?: string
  sid_guard?: string
  uid_tt?: string
  uid_tt_ss?: string
  odin_tt?: string
  passport_csrf_token?: string
  ttwid?: string
  msToken?: string
}

// 积分余额
interface CreditBalance {
  vipCredit: number
  giftCredit: number
  purchaseCredit: number
  totalCredits: number
}

// 账户信息
interface AccountInfo {
  email?: string
  nickname?: string
  avatar?: string
  [key: string]: unknown
}

// 生成历史项
interface HistoryItem {
  id: string
  status: number
  failCode?: string | null
  itemList: any[]
}

// 队列信息
interface QueueInfo {
  pending: number
  processing: number
  completed: number
}

// 内部请求选项
interface RequestOptions {
  baseUrl?: string
}

// 邮箱登录选项
interface ByteDanceRegisterOptions extends RegisterOptions {
  mode: 'login' | 'register'
  email: string
  password: string
}

// 扫码登录选项
interface ByteDanceOAuthOptions {
  onQrcode?: (qrcodeUrl: string) => void
  timeout?: number
}
```

#### 任务 1.3：创建 `src/providers/bytedance/utils/sign.ts`
- **内容**：文档中的 `computeSign` 函数，使用 `crypto.createHash('md5')`

#### 任务 1.4：创建 `src/providers/bytedance/utils/xor.ts`
- **内容**：文档中的 `xorEncode` 函数
- **参考**：`examples/dreamnia/dreamnia_login.py` 中的 `xor_encode()`

#### 任务 1.5：创建 `src/providers/bytedance/utils/waf.ts`
- **难度**：高（需移植 Python 算法）
- **来源**：`examples/jimeng/老方案/jimeng.py` L338-705
- **包含**：
  - `computeXBogus(params: string, userAgent: string, data?: string): string`
  - `computeXGnarly(queryString: string, requestBody: string, userAgent: string): string`
- **内部子函数**：
  - `_rc4Encrypt(data, key)` — RC4 加密
  - `_b64EncodeShift(inputBytes)` — 自定义 Base64 编码（SHIFT_ARRAY 字母表）
  - `_b64EncodeStd(inputData)` — 标准 Base64 编码
  - `_md5Double(str)` — 双重 MD5
  - `_chachaBlock(initialState, numRounds)` — ChaCha20 块函数
  - `_chachaEncrypt(keywords, rounds, data)` — ChaCha20 流加密
  - `GnarlyPRNG` 类 — ChaCha20 PRNG 伪随机数生成器
  - `_gnarlyB64Encode(s)` — X-Gnarly 自定义 Base64 编码
- **验证数据**：需编写单元测试，与 Python 实现对比输出一致性

#### 任务 1.6：扩展 `src/utils/retry.ts` 导出 `sleep` 函数
- **方案A**（推荐）：在 `retry.ts` 中添加 `export async function sleep(ms: number)` 导出
- **方案B**：在 bytedance 的 `utils/` 中自定义一个 `sleep` 函数

**阶段 1 文件清单**：
```
src/providers/bytedance/
├── constants.ts          ✅ 新建
├── types.ts              ✅ 新建
└── utils/
    ├── sign.ts           ✅ 新建
    ├── xor.ts            ✅ 新建
    └── waf.ts            ✅ 新建（高难度）
```

---

### 阶段 2：HTTP 客户端层

**目标**：构建封装好的 HTTP 客户端，统一处理签名/WAF/认证/错误。

#### 任务 2.1：创建 `src/providers/bytedance/client.ts`
- **参考**：`src/providers/runninghub/client.ts` 的模式
- **核心功能**：
  1. **Cookie 管理**：通过 `HttpClient.setCookie()` 设置 `sessionid`
  2. **签名头构建**：`buildSignedHeaders()` — 调用 `computeSign()`
  3. **WAF 头构建**：对生成类 API 自动添加 `X-Bogus` + `X-Gnarly`
  4. **统一 POST 方法**：错误码映射（`ret !== '0'` → `AISDKError` 子类）
  5. **平台域名切换**：根据 `config.platform` 选择 API/Commerce 基础域名
- **文档中的代码基本完整**，需要修复的问题：
  - 添加 `sleep` 导入
  - 添加 `AccountStatus` 类型导入
  - 定义 `RequestOptions` 类型
  - 添加 `getHistoryStatus()` 方法（单次查询，不轮询）
  - 修正动态 baseUrl 选择逻辑

#### 任务 2.2：创建 `src/providers/bytedance/utils/index.ts`
- 统一导出 `sign.ts`, `xor.ts`, `waf.ts`

**阶段 2 文件清单**：
```
src/providers/bytedance/
├── client.ts             ✅ 新建
└── utils/
    └── index.ts          ✅ 新建（导出）
```

---

### 阶段 3：认证 + 能力实现层

**目标**：实现各能力接口，按优先级排序。

#### 任务 3.1：创建 `src/providers/bytedance/auth/register.ts` — Dreamina 邮箱登录（P0）
- **实现 `RegisterCapability` 接口**
- **流程**（参照 `examples/dreamnia/dreamnia_login.py`）：
  1. GET `dreamina.capcut.com/ai-tool/home?need_login=true` → 获取 ttwid cookie
  2. POST `/passport/web/region/` → 区域检测
  3. POST `/passport/web/email/login/` → 提交 XOR 5 编码的邮箱密码
  4. 提取 `sessionid` cookie → 返回 `{ accessToken: sessionid }`
- **注意**：需要使用 `HttpClient` 的 Cookie 自动管理功能

#### 任务 3.2：创建 `src/providers/bytedance/auth/oauth-login.ts` — 即梦扫码登录（P0）
- **实现 `OAuthLoginCapability` 接口**
- **流程**（参照 `examples/jimeng/jimeng_login.py`）：
  1. 通过 `BrowserPool` 打开即梦登录页
  2. 拦截 `get_qrcode` API → 提取二维码 base64
  3. 通过 `onQrcode` 回调通知调用方展示二维码
  4. 轮询检测 URL 跳转或 cookie 中出现 `sessionid`
  5. 提取 `sessionid` → 返回 `{ accessToken: sessionid }`
- **依赖**：`src/browser/` 的 BrowserPool（项目已有）

#### 任务 3.3：创建 `src/providers/bytedance/auth/index.ts`
- 导出 `ByteDanceRegister`, `ByteDanceOAuthLogin`

#### 任务 3.4：创建 `src/providers/bytedance/capabilities/image-generation.ts` — 图片生成（P1）
- **实现 `ImageGenerationCapability` 接口**
- **核心方法**：
  - `generate()` — 提交 + 轮询等待
  - `generateStream()` — 流式 yield progress/result
  - `submit()` — 异步提交，返回 `TaskHandle`
- **文档代码基本完整**，需补充：
  - 正确的 `compact` JSON 序列化（`JSON.stringify(x).replace(/\s/g, '')` 不对，应使用 `JSON.stringify(x)`)
  - 正确引用 `client.getHistoryStatus()` 或 `client.pollGenerationResult()`
  - 模型映射（支持多种即梦模型：5.0, 4.7 等）
  - 尺寸/比例参数映射

#### 任务 3.5：创建 `src/providers/bytedance/capabilities/video-generation.ts` — 视频生成（P2）
- **实现 `VideoGenerationCapability` 接口**
- **复用图片生成的提交模式**，修改 `draft_content` 中的 `generate_type` 和模型
- **模型**：`dreamina_ic_generate_video_model_vgfm_3.5_pro` / `dreamina_seedance_40_pro`
- **状态**：标记为 P2，可先提供基础框架

#### 任务 3.6：创建 `src/providers/bytedance/capabilities/audio-generation.ts` — TTS 音频生成（P2）
- **实现 `AudioGenerationCapability` 接口**
- **API**：`POST /mweb/v1/tts_generate`
- **无需 WAF**（文档确认）
- **参数**：文本、语音 ID、语速、音量、音调等

#### 任务 3.7：创建 `src/providers/bytedance/capabilities/index.ts`
- 统一导出

**阶段 3 文件清单**：
```
src/providers/bytedance/
├── auth/
│   ├── index.ts              ✅ 新建
│   ├── register.ts           ✅ 新建（邮箱登录）
│   └── oauth-login.ts        ✅ 新建（扫码登录）
└── capabilities/
    ├── index.ts              ✅ 新建
    ├── image-generation.ts   ✅ 新建（P1，文档代码基本完整）
    ├── video-generation.ts   ✅ 新建（P2）
    └── audio-generation.ts   ✅ 新建（P2）
```

---

### 阶段 4：Provider 主类 + SDK 注册

**目标**：组装 Provider 并注册到 SDK。

#### 任务 4.1：创建 `src/providers/bytedance/index.ts` — Provider 主类
- **继承 `BaseProvider`**
- **文档代码基本完整**，需补充：
  - `healthCheck()` — 调用 `client.getAccountInfo()` 判断连通性
  - `getAccountStatus()` — 返回标准 `AccountStatus`
  - 扩展方法：`getCreditBalance()`, `getGenerationHistory()`, `getQueueInfo()`

#### 任务 4.2：修改 `src/sdk.ts` — 注册 Provider
- **扩展 `ProviderConfigs`**：添加 `bytedance?: ByteDanceConfig`
- **构造函数注册**：
  ```typescript
  if (options?.providers?.bytedance) {
    this.addProvider('bytedance', new ByteDanceProvider(options.providers.bytedance))
  }
  ```

#### 任务 4.3：修改 `src/index.ts` — 导出
- 添加：
  ```typescript
  export { ByteDanceProvider } from './providers/bytedance/index.js'
  export type { ByteDanceConfig } from './providers/bytedance/index.js'
  ```

#### 任务 4.4：修改 `src/routing/unified-image-generation.ts` — 统一路由（可选）
- **构造函数**增加第 3 参数 `bytedance: ImageGenerationCapability | null`
- **路由策略**：增加 `provider: 'bytedance'` 分支
- **更新 `sdk.ts`**：传入 `bytedance` provider

#### 任务 4.5：TypeScript 编译验证
```bash
npx tsc --noEmit
```

**阶段 4 文件清单**：
```
src/providers/bytedance/
├── index.ts              ✅ 新建（Provider 主类）
src/
├── sdk.ts                📝 修改
├── index.ts              📝 修改
└── routing/
    └── unified-image-generation.ts  📝 修改（可选）
```

---

### 阶段 5：测试

**目标**：按测试策略覆盖单元测试、集成测试、E2E 测试。

#### 任务 5.1：环境变量配置
- 在 `test/.env.example` 中添加 ByteDance 相关变量

#### 任务 5.2：单元测试（场景 A）

| 测试文件 | 测试内容 |
|----------|----------|
| `test/providers/bytedance/utils/sign.test.ts` | Sign 算法正确性（使用文档验证数据） |
| `test/providers/bytedance/utils/xor.test.ts` | XOR 5 编码正确性 |
| `test/providers/bytedance/utils/waf.test.ts` | X-Bogus / X-Gnarly 算法正确性（与 Python 输出对比） |

#### 任务 5.3：单元测试（场景 B）

| 测试文件 | 测试内容 |
|----------|----------|
| `test/providers/bytedance/client.test.ts` | HTTP 客户端 mock 测试（正常/错误/WAF header） |

#### 任务 5.4：集成测试（场景 C/D）

| 测试文件 | 测试内容 | 超时 |
|----------|----------|------|
| `test/providers/bytedance/capabilities/image-generation.test.ts` | 图片生成真实 API | 180s |
| `test/providers/bytedance/capabilities/video-generation.test.ts` | 视频生成真实 API | 180s |
| `test/providers/bytedance/capabilities/audio-generation.test.ts` | TTS 生成真实 API | 120s |
| `test/providers/bytedance/auth/register.test.ts` | 邮箱登录 | 120s |
| `test/providers/bytedance/auth/oauth-login.test.ts` | 扫码登录 | 120s |
| `test/providers/bytedance/modules/account.test.ts` | 账户信息 | 60s |
| `test/providers/bytedance/modules/history.test.ts` | 生成历史 | 60s |

#### 任务 5.5：E2E 测试（场景 E）

| 测试文件 | 测试内容 |
|----------|----------|
| `test/providers/bytedance/capabilities/image-generation.e2e.test.ts` | 完整图片生成 + 归档 |

**阶段 5 文件清单**：
```
test/providers/bytedance/
├── utils/
│   ├── sign.test.ts
│   ├── xor.test.ts
│   └── waf.test.ts
├── client.test.ts
├── capabilities/
│   ├── image-generation.test.ts
│   ├── image-generation.e2e.test.ts
│   ├── video-generation.test.ts
│   └── audio-generation.test.ts
├── auth/
│   ├── register.test.ts
│   └── oauth-login.test.ts
└── modules/
    ├── account.test.ts
    └── history.test.ts
```

---

## 三、实施优先级排序

```
阶段 1 → 阶段 2 → 阶段 3(3.1-3.4) → 阶段 4 → 阶段 5(单元) → 阶段 3(3.5-3.6) → 阶段 5(集成/E2E)
```

**最小可用版本（MVP）**：阶段 1 + 2 + 任务 3.1-3.4 + 阶段 4 + 单元测试
- 支持：Dreamina 邮箱登录 + 图片生成
- 验证：TypeScript 编译通过 + 单元测试通过

**完整版本**：全部 5 个阶段
- 支持：即梦扫码登录 + 图片/视频/音频生成 + 统一路由
- 验证：集成测试通过（需真实凭据）

---

## 四、风险与依赖

| 风险项 | 等级 | 应对策略 |
|--------|------|----------|
| WAF 算法移植正确性 | 🔴 高 | 编写 Python↔TypeScript 输出对比测试，使用文档中的验证数据 |
| `sleep` 函数无导出 | 🟡 中 | 在 `retry.ts` 中新增导出或在 bytedance utils 中自定义 |
| 统一路由修改影响范围 | 🟡 中 | 统一路由改为可选（阶段 4.4），不阻塞 MVP |
| 扫码登录依赖 BrowserPool | 🟡 中 | OAuth 登录作为 P0 能力但非 MVP 必需 |
| 视频/音频 API 未验证 | 🟡 中 | 标记为 P2，先提供框架再补充 |
| `AudioGenerationCapability` 接口 | 🟢 低 | 已确认 `src/capabilities/audio-generation.ts` 存在 |

---

## 五、文件总览

### 新建文件（共 19 个）

| # | 文件 | 阶段 | 优先级 |
|---|------|------|--------|
| 1 | `src/providers/bytedance/constants.ts` | 1 | P0 |
| 2 | `src/providers/bytedance/types.ts` | 1 | P0 |
| 3 | `src/providers/bytedance/utils/sign.ts` | 1 | P0 |
| 4 | `src/providers/bytedance/utils/xor.ts` | 1 | P0 |
| 5 | `src/providers/bytedance/utils/waf.ts` | 1 | P0 |
| 6 | `src/providers/bytedance/utils/index.ts` | 1 | P0 |
| 7 | `src/providers/bytedance/client.ts` | 2 | P0 |
| 8 | `src/providers/bytedance/auth/register.ts` | 3 | P0 |
| 9 | `src/providers/bytedance/auth/oauth-login.ts` | 3 | P0 |
| 10 | `src/providers/bytedance/auth/index.ts` | 3 | P0 |
| 11 | `src/providers/bytedance/capabilities/image-generation.ts` | 3 | P1 |
| 12 | `src/providers/bytedance/capabilities/video-generation.ts` | 3 | P2 |
| 13 | `src/providers/bytedance/capabilities/audio-generation.ts` | 3 | P2 |
| 14 | `src/providers/bytedance/capabilities/index.ts` | 3 | P1 |
| 15 | `src/providers/bytedance/index.ts` | 4 | P0 |
| 16-19 | `test/providers/bytedance/**/*.test.ts` | 5 | P1 |

### 修改文件（共 4 个）

| # | 文件 | 修改内容 |
|---|------|----------|
| 1 | `src/utils/retry.ts` | 导出 `sleep` 函数 |
| 2 | `src/sdk.ts` | 添加 `bytedance` ProviderConfigs + 构造函数注册 |
| 3 | `src/index.ts` | 导出 ByteDanceProvider 和 ByteDanceConfig |
| 4 | `src/routing/unified-image-generation.ts` | 增加 bytedance 参数（可选） |

---

## 六、WAF 算法移植详细方案

`utils/waf.ts` 是整个实现中技术难度最高的部分，需要将 Python 实现精确移植为 TypeScript。

### 移植策略

1. **逐函数翻译**：Python 函数 → TypeScript 函数，保持相同的算法逻辑
2. **数值处理**：Python 的整数无溢出，TypeScript 需要使用 `& 0xFFFFFFFF` 模拟 32 位溢出
3. **字节数组**：Python `bytes`/`bytearray` → TypeScript `Uint8Array`/`number[]`
4. **MD5 计算**：使用 Node.js `crypto.createHash('md5')`
5. **验证方法**：使用相同的输入参数，对比 Python 和 TypeScript 的输出

### X-Bogus 移植清单

| Python 函数 | TypeScript 函数 | 行号 |
|-------------|----------------|------|
| `_b64_encode_shift()` | `_b64EncodeShift()` | L346-360 |
| `_rc4_encrypt()` | `_rc4Encrypt()` | L363-377 |
| `_b64encode_std()` | `_b64EncodeStd()` | L380-394 |
| `_filter_list()` | `_filterList()` | L397-399 |
| `_scramble()` | `_scramble()` | L402-404 |
| `_compute_checksum()` | `_computeChecksum()` | L407-411 |
| `_x_bogus()` | `_xBogus()` | L414-449 |
| `sign_x_bogus()` | `computeXBogus()` | L452-455 |

### X-Gnarly 移植清单

| Python 函数 | TypeScript 函数 | 行号 |
|-------------|----------------|------|
| `_ensure32()` | `_ensure32()` | L484-485 |
| `_rotl()` | `_rotl()` | L488-489 |
| `_chacha_qround()` | `_chachaQround()` | L492-501 |
| `_chacha_block()` | `_chachaBlock()` | L503-521 |
| `_init_gnarly_prng()` | `_initGnarlyPrng()` | L524-535 |
| `GnarlyPRNG` 类 | `GnarlyPRNG` 类 | L538-552 |
| `_num_to_bytes()` | `_numToBytes()` | L555-558 |
| `_str_to_be_int()` | `_strToBeInt()` | L561-566 |
| `_chacha_encrypt()` | `_chachaEncrypt()` | L569-611 |
| `_gnarly_b64_encode()` | `_gnarlyB64Encode()` | L614-625 |
| `get_x_gnarly()` | `computeXGnarly()` | L628-705 |

---

> **文档版本**: v1.0  
> **制定日期**: 2026-06-26  
> **依据文档**: `docs/bytedance-provider-integration.md` v3.1

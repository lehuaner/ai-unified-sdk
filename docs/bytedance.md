# ByteDance Provider 使用指南

字节跳动 AI 创作平台 Provider，覆盖即梦（国内）、Dreamina（海外）两大主站，以及小云雀（xyq）、Pippit 两个子产品。所有字节系产品共享同一套签名算法（WAF）、验证码服务和浏览器池基础设施。

## 产品矩阵

```
ByteDance AI 创作平台
├── 即梦 (jimeng.jianying.com)      ← ByteDanceProvider (platform='jimeng')
├── Dreamina (dreamina.capcut.com)   ← ByteDanceProvider (platform='dreamina')
├── 小云雀 (xyq.jianying.com)        ← XiaoYunqueProvider（国内版）
└── Pippit (www.pippit.ai)           ← PippitProvider（海外版）
```

| Provider | 平台 | 认证方式 | 支持能力 | 代理要求 |
|----------|------|----------|----------|----------|
| `ByteDanceProvider` | 即梦 / Dreamina | Session Cookies | 图片/视频/音频生成、邮箱登录、扫码登录 | 可选 |
| `XiaoYunqueProvider` | 小云雀 | Session Cookies | 图片生成 | 通常不需要 |
| `PippitProvider` | Pippit | AK Bearer Token | 图片生成 | **必需**（海外 WAF） |

---

## 快速开始

### 即梦（国内）

```typescript
import { AISDK } from 'ai-sdk'

const sdk = new AISDK({
  providers: {
    bytedance: {
      platform: 'jimeng',
      sessionCookies: 'sessionid=xxxxxxxx',  // 或完整 cookie 对象
    },
  },
})

// 文生图
const result = await sdk.bytedance.imageGeneration.generate({
  provider: 'bytedance',
  prompt: '一只可爱的猫咪',
  model: 'jimeng-5.0',
  size: '1:1',
})
console.log(result.items[0].url)
```

### Dreamina（海外）

```typescript
const sdk = new AISDK({
  providers: {
    bytedance: {
      platform: 'dreamina',
      sessionCookies: 'sessionid=xxxxxxxx',
      proxy: 'http://127.0.0.1:7897',  // 海外站通常需要代理
    },
  },
})
```

### 小云雀

```typescript
const sdk = new AISDK({
  providers: {
    xyq: {
      sessionCookies: 'sessionid=xxxxxxxx',
    },
  },
})

const result = await sdk.xyq.imageGeneration.generate({
  provider: 'xyq',
  prompt: '设计一张海报',
})
```

### Pippit

```typescript
const sdk = new AISDK({
  providers: {
    pippit: {
      accessKey: 'your-ak-bearer-token',
      proxy: 'http://127.0.0.1:7897',  // 必需
    },
  },
})

const result = await sdk.pippit.imageGeneration.generate({
  provider: 'pippit',
  prompt: 'A cute cat',
})
```

---

## 认证

### Session Cookies（即梦 / Dreamina / 小云雀）

即梦、Dreamina、小云雀均通过字节 Passport 的 `sessionid` Cookie 认证。获取方式：

1. 浏览器登录对应平台
2. 从开发者工具 → Application → Cookies 中提取 `sessionid`

可传字符串或完整对象：

```typescript
// 字符串形式（仅需 sessionid）
sessionCookies: 'sessionid=xxxxxxxx'

// 对象形式（包含完整字段）
sessionCookies: {
  sessionid: 'xxxxxxxx',
  sessionid_ss: 'xxxxxxxx',
  sid_tt: 'xxxxxxxx',
  passport_csrf_token: 'xxxxxxxx',
  ttwid: 'xxxxxxxx',
  // ...其他 cookie
}
```

> `sessionid` 是核心认证凭证，仅此一个即可认证所有 API。其他字段为可选项，用于增强风控通过率。

### AK Bearer Token（Pippit）

Pippit 使用 AK（Access Key）认证，需通过登录后调用 `generate_ak` 接口获取。AK 以 Bearer Token 形式携带在请求头中。

### 邮箱登录（Dreamina）

Dreamina 支持邮箱 + 密码登录，自动获取 sessionid：

```typescript
const result = await sdk.bytedance.register.register({
  email: 'user@example.com',
  password: 'your-password',
})

console.log(result.accessToken)  // sessionid
```

### 扫码登录（即梦）

即梦支持扫码登录，需要 BrowserPool（浏览器自动化）：

```typescript
import { ByteDanceQrLogin } from 'ai-sdk'

const qrLogin = new ByteDanceQrLogin({
  browserPool: sdk.browserPool,
  platform: 'jimeng',
})

const session = await qrLogin.start()
console.log('请扫码:', session.qrcodeUrl)

// 展示二维码给用户，等待扫码
const tokens = await session.wait(180000)  // 3 分钟超时
console.log(tokens.accessToken)  // sessionid
```

> Dreamina 不支持扫码登录，仅支持邮箱登录。

---

## 图片生成

### 文生图

```typescript
// 即梦
const result = await sdk.bytedance.imageGeneration.generate({
  provider: 'bytedance',
  prompt: '赛博朋克风格的城市夜景',
  model: 'jimeng-5.0',
  size: '16:9',
})

// result.items[0].url — 图片下载地址
```

### 图生图（Blend）

传入 `inputs` 参数自动走图生图流程：

```typescript
import { readFileSync } from 'fs'

const result = await sdk.bytedance.imageGeneration.generate({
  provider: 'bytedance',
  prompt: '把背景换成海滩',
  inputs: [{ data: readFileSync('input.png'), mimeType: 'image/png' }],
  model: 'jimeng-5.0',
})
```

### 流式生成

```typescript
for await (const event of sdk.bytedance.imageGeneration.generateStream({
  provider: 'bytedance',
  prompt: '一只可爱的猫咪',
  model: 'jimeng-5.0',
})) {
  if (event.type === 'progress') {
    console.log(`[${event.stage}] ${event.progress}%`)
  }
  if (event.type === 'result') {
    console.log(event.data.items)
  }
}
```

### 支持的图片模型

| 模型名 | 内部标识 | 说明 |
|--------|----------|------|
| `jimeng-5.0` | `high_aes_general_v50` | 即梦 5.0（默认推荐） |
| `jimeng-4.7` | `high_aes_general_v43` | 即梦 4.7 |
| `jimeng-4.6` | `high_aes_general_v42` | 即梦 4.6 |
| `jimeng-3.1` | `high_aes_general_v30l_art_fangzhou` | 即梦 3.1 |
| `jimeng-xl-pro` | `text2img_xl_sft` | 即梦 XL Pro |

> Dreamina 默认使用 `dreamina_lib_img_20260423`，也可通过 `model` 字段指定即梦模型。

### 分辨率选项

| 比例 | 分辨率 |
|------|--------|
| `1:1` | 1024×1024 |
| `4:3` | 768×1024 |
| `3:4` | 1024×768 |
| `16:9` | 1024×576 |
| `9:16` | 576×1024 |
| `3:2` | 1024×682 |
| `2:3` | 682×1024 |
| `21:9` | 1195×512 |

---

## 视频生成

### 文生视频

```typescript
const result = await sdk.bytedance.videoGeneration.generate({
  provider: 'bytedance',
  prompt: '人物微笑，微风吹动头发',
  model: 'jimeng-video-3.5-pro',
  duration: 5,
})
```

### 图生视频（首尾帧）

传入 `inputs` 自动走图生视频流程，第一张为首帧，第二张为尾帧：

```typescript
const result = await sdk.bytedance.videoGeneration.generate({
  provider: 'bytedance',
  prompt: '镜头缓缓推进',
  inputs: [
    { data: firstFrameBuffer, mimeType: 'image/png' },
    { data: endFrameBuffer, mimeType: 'image/png' },  // 可选
  ],
  model: 'jimeng-video-3.5-pro',
  duration: 5,
})
```

### 支持的视频模型

| 模型名 | 内部标识 |
|--------|----------|
| `jimeng-video-3.5-pro` | `dreamina_ic_generate_video_model_vgfm_3.5_pro` |
| `jimeng-video-3.0-pro` | `dreamina_ic_generate_video_model_vgfm_3.0_pro` |
| `jimeng-video-2.0` | `dreamina_ic_generate_video_model_vgfm_lite` |
| `seedance-2.0` | `dreamina_seedance_40_pro` |
| `seedance-2.0-fast` | `dreamina_seedance_40` |

---

## 音频生成（TTS）

```typescript
const result = await sdk.bytedance.audioGeneration.generate({
  provider: 'bytedance',
  prompt: '今天天气真好',
  voiceId: 'zh_female_qingxin',
  speed: 1.0,
  volume: 1.0,
  pitch: 0,
})

// result.items[0].url — 音频下载地址
```

---

## 小云雀 / Pippit 图片生成

小云雀和 Pippit 使用 Nest 图像生成引擎（Agent 任务模式），与即梦/Dreamina 的 API 结构不同，但 SDK 接口一致：

```typescript
// 小云雀
const result = await sdk.xyq.imageGeneration.generate({
  provider: 'xyq',
  prompt: '设计一张海报',
  // 默认模型 xyq-nest，无需指定
})

// Pippit
const result = await sdk.pippit.imageGeneration.generate({
  provider: 'pippit',
  prompt: 'A cute cat',
  // 默认模型 pippit-nest，无需指定
})
```

> 小云雀默认模型 `xyq-nest`，Pippit 默认模型 `pippit-nest`，均基于 NestImageGeneration 共享基类。

---

## 账号管理

```typescript
// 获取账号状态
const status = await sdk.bytedance.getAccountStatus()
console.log(status.valid, status.email, status.planType)

// 获取积分余额
const credit = await sdk.bytedance.getCreditBalance()
console.log(`VIP: ${credit.vipCredit}, 赠送: ${credit.giftCredit}, 总计: ${credit.totalCredits}`)

// 获取任务队列状态
const queue = await sdk.bytedance.getQueueInfo()
console.log(`排队中: ${queue.pending}, 处理中: ${queue.processing}`)

// 健康检查
const healthy = await sdk.bytedance.healthCheck()
```

---

## 验证码服务

字节系产品（即梦、小云雀）在登录/注册时可能触发滑块验证码。SDK 内置通用验证码引擎，通过浏览器自动化 + Canvas 缺口检测 + CDP 拖拽轨迹模拟自动完成验证。

### 核心特性

- **通用引擎**：不依赖 WASM Hook，由浏览器内 SDK 自动完成加密
- **共享浏览器池**：`sdk.browserPool` 跨功能复用，避免多 Chrome 实例
- **适配器模式**：产品差异通过 `BaseAdapter` 子类封装，引擎通用
- **会话隔离**：每次 `solveWithAdapter` 使用独立 `CookieJar`，页面复用前清理 cookies
- **并发安全**：信号量 + FIFO 队列控制并发，支持多账号并行

### 基本用法（适配器模式）

```typescript
import { JimengAdapter } from 'ai-sdk'

const sdk = new AISDK({
  browserPool: {
    chromePath: '/path/to/chrome',
    headless: false,  // 验证码建议非 headless
    maxConcurrency: 4,
  },
})

// 即梦短信验证码场景
const adapter = new JimengAdapter({
  logger: sdk['config'] as any,  // 或自定义 logger
})

const result = await sdk.bytedanceCaptcha.solveWithAdapter(
  adapter,
  { phone: '13800138000' },
  { proxy: 'http://127.0.0.1:7897' },
)

console.log(result.success, result.message)
await sdk.close()
```

### 直接解决模式

如果已有验证码参数（detail/fp/verify_ticket 等），可直接调用 `solve`：

```typescript
const result = await sdk.bytedanceCaptcha.solve({
  detail: '...',
  fp: 'verify_xxx',
  verify_ticket: 'xxx',
  server_sdk_env: '{"idc":"lq","region":"CN","server_type":"passport"}',
})
```

### 验证流程

```
solveWithAdapter(adapter, { phone })
  │
  ├─ 1. adapter.triggerCaptcha(phone, cookieJar, httpClient)
  │     └─ POST /passport/web/send_code/ → error_code=1105 (需验证码)
  │     └─ 返回 { detail, fp, verify_ticket, server_sdk_env, ... }
  │
  ├─ 2. engine.solve(captchaParams)
  │     ├─ browserPool.acquirePage() → 获取 Page
  │     ├─ page.goto(captchaUrl)     → 导航到验证码 iframe
  │     ├─ 拦截 captcha/get          → 提取背景图 + 滑块图
  │     ├─ detectGap(page, bg, piece) → Canvas Sobel + NCC 模板匹配
  │     ├─ dragSlider(page, slideX)  → CDP 拖拽（加速→减速→微调）
  │     ├─ 拦截 captcha/verify       → 验证结果
  │     └─ browserPool.release()     → 释放 Page（清理 cookies + JS 变量）
  │
  └─ 3. adapter.onVerified(verifyResponse, ...)
        └─ POST /passport/web/send_code/ (带 verify_data) → 发送短信
```

### 自定义适配器

为新的字节产品创建适配器，继承 `BaseAdapter` 并实现 `triggerCaptcha` 和 `onVerified`：

```typescript
import { BaseAdapter, type TriggerParams, type VerifiedResult } from 'ai-sdk'

class MyAdapter extends BaseAdapter {
  async triggerCaptcha(params: TriggerParams, cookieJar, httpClient) {
    // 1. 调用产品接口触发验证码
    // 2. 返回 CaptchaParams
    return { detail, fp, verify_ticket, server_sdk_env }
  }

  async onVerified(verifyResponse, captchaParams, triggerParams, cookieJar, httpClient) {
    // 3. 验证通过后完成业务
    return { success: true, message: '完成' }
  }
}
```

### 多账号并发

```typescript
const phones = ['13800000001', '13800000002', '13800000003']

const results = await Promise.all(
  phones.map(phone =>
    sdk.bytedanceCaptcha.solveWithAdapter(
      new JimengAdapter({ logger }),
      { phone },
      { proxy: 'http://127.0.0.1:7897' },
    )
  )
)
```

> `browserPool` 的 `maxConcurrency`（默认 4）控制最大并行浏览器页面数。

### 独立使用（不通过 AISDK）

```typescript
import { ByteDanceCaptcha, BrowserPool, JimengAdapter } from 'ai-sdk'

const browserPool = new BrowserPool({ chromePath: '/path/to/chrome' })
const captcha = new ByteDanceCaptcha({ browserPool })

const adapter = new JimengAdapter({ logger: ... })
const result = await captcha.solveWithAdapter(adapter, { phone: '...' })

await captcha.close()  // 关闭浏览器池
```

### 配置

#### BrowserPoolOptions

| 选项 | 默认值 | 说明 |
|------|--------|------|
| `chromePath` | - | Chrome 可执行文件路径 |
| `headless` | `true` | 无头模式（验证码建议 `false`） |
| `maxConcurrency` | `4` | 最大并发页面数 |
| `maxRequestsPerBrowser` | `50` | 单浏览器最大请求数（防内存泄漏） |
| `idleTimeout` | `300000` | 空闲超时自动关闭（ms） |
| `userAgent` | Chrome 137 UA | 自定义 UA |

#### ByteDanceCaptchaOptions

| 选项 | 默认值 | 说明 |
|------|--------|------|
| `browserPool` | - | 外部浏览器池（依赖注入） |
| `timeout` | `30000` | 单步超时（ms） |
| `maxRetries` | `2` | 验证失败重试次数 |

---

## 配置选项

### ByteDanceConfig

| 字段 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `platform` | `'jimeng' \| 'dreamina'` | - | 平台类型（jimeng=国内，dreamina=海外） |
| `sessionCookies` | `string \| ByteDanceSessionCookies` | - | Session Cookies |
| `proxy` | `string` | - | 代理地址 |
| `timeout` | `number` | `300000` | 请求超时（毫秒） |
| `maxRetries` | `number` | `3` | 最大重试次数 |
| `logHandler` | `LogHandler` | - | 日志处理器 |
| `logLevel` | `LogLevel` | `'warn'` | 日志级别 |
| `environment` | `'production' \| 'development'` | `'production'` | 环境标识 |

### XiaoYunqueConfig

| 字段 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `sessionCookies` | `string` | - | Session Cookies（sessionid） |
| `baseUrl` | `string` | `https://xyq.jianying.com` | 基础 URL |
| `proxy` | `string` | - | 代理地址（国内通常不需要） |
| `timeout` | `number` | `300000` | 请求超时 |
| `logLevel` | `LogLevel` | - | 日志级别 |
| `logHandler` | `LogHandler` | - | 日志处理器 |

### PippitProviderConfig

| 字段 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `accessKey` | `string` | - | AK Bearer Token |
| `baseUrl` | `string` | `https://www.pippit.ai` | 基础 URL |
| `proxy` | `string` | - | **必需** — 海外 WAF，国内 IP 被重定向 |
| `timeout` | `number` | `300000` | 请求超时 |
| `environment` | `'production' \| 'development'` | `'production'` | 环境标识 |
| `logLevel` | `LogLevel` | - | 日志级别 |
| `logHandler` | `LogHandler` | - | 日志处理器 |

---

## 错误处理

```typescript
import { AISDKError, AuthenticationError, NetworkError } from 'ai-sdk'

try {
  await sdk.bytedance.imageGeneration.generate({ provider: 'bytedance', prompt: '...' })
} catch (error) {
  if (error instanceof AuthenticationError) {
    console.log('认证失败:', error.authType)
    // sessionid 过期 → 重新登录
  } else if (error instanceof NetworkError) {
    console.log('网络错误:', error.retryable ? '可重试' : '不可重试')
  } else if (error instanceof AISDKError) {
    console.log('SDK 错误:', error.code)
  }
}
```

### 常见错误码

| code | 说明 | 处理建议 |
|------|------|----------|
| `BYTEDANCE_NO_HISTORY_ID` | 生成请求未返回 history_record_id | 检查 sessionid 是否有效 |
| `AUTH_TOKEN_EXPIRED` | sessionid 过期 | 重新登录获取新 sessionid |
| `AUTH_CAPTCHA_REQUIRED` | 触发验证码 | 使用 `sdk.bytedanceCaptcha` 完成 |
| `NETWORK_TEMPORARY` | 网络临时错误 | 自动重试或手动重试 |
| `INVALID_REQUEST` | 请求参数错误 | 检查 model/size 等参数 |

---

## 常见问题

### Q: 如何获取 sessionid？

三种方式：
1. **手动提取**：浏览器登录后从 Cookies 中复制 `sessionid`
2. **邮箱登录**：`sdk.bytedance.register.register({ email, password })`（仅 Dreamina）
3. **扫码登录**：`ByteDanceQrLogin`（仅即梦，需 BrowserPool）

### Q: 即梦和 Dreamina 有什么区别？

即梦（jimeng）面向国内，Dreamina 面向海外。两者 API 结构相同，但域名、App ID、登录方式不同。通过 `platform` 字段切换。

### Q: Pippit 为什么必须用代理？

Pippit（www.pippit.ai）是海外服务，字节云 WAF 会对国内 IP 重定向。必须配置代理才能正常访问。

### Q: 验证码服务和图像生成可以共用浏览器池吗？

可以。`sdk.browserPool` 是 SDK 级共享服务，验证码、扫码登录等功能自动复用同一个浏览器池。验证码引擎通过依赖注入接收 BrowserPool，不独立创建浏览器实例。

### Q: 验证码验证建议 headless 还是非 headless？

建议非 headless（`headless: false`）。虽然引擎支持 headless 模式，但非 headless 模式下验证通过率更高，且便于调试。

---

## 测试

```bash
# 单元测试（无需浏览器）
npx vitest run test/captcha/bytedance/url-builder.test.ts
npx vitest run test/captcha/bytedance/http-client.test.ts
npx vitest run test/browser/browser-pool.test.ts

# 集成测试（需要 Chrome + 手机号）
# 在 test/.env 中配置:
#   TEST_CAPTCHA_E2E=true
#   TEST_CHROME_PATH=/path/to/chrome
#   TEST_JIMENG_PHONE=138xxx
npx vitest run test/captcha/adapters/jimeng-adapter.test.ts
```

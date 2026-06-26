# 新增测试指南

当你为 ai-unified-sdk 新增代码（新能力、新 Provider、新工具函数等）时，需要同步编写测试。本指南说明：新代码对应哪种测试、怎么写、用到哪些现成工具。

---

## 第一步：判断需要写什么测试

根据新增代码的类型，对照下表确定测试类型和数量：

| 新增代码 | 单元测试 | 集成测试 | E2E 测试 |
|---------|---------|---------|---------|
| core/ 下的纯逻辑（错误类、配置合并、事件、任务句柄） | 必须 | 不需要 | 不需要 |
| utils/ 下的工具函数 | 必须 | 不需要 | 不需要 |
| capabilities/ 下的接口定义 | 不需要（纯类型） | 不需要 | 不需要 |
| Provider 的 HTTP 客户端 | 必须（mock fetch） | 可选 | 不需要 |
| Provider 的能力实现 | 可选（mock 客户端） | 必须（需凭据） | 推荐 |
| Provider 的认证实现 | 不需要 | 必须（需凭据） | 不需要 |
| core/middleware.ts 的 withPipeline | 必须（mock 两个 Provider） | 不需要 | 不需要 |
| sdk.ts 的注册/快捷属性 | 必须 | 不需要 | 不需要 |

**核心原则**：无网络依赖的代码必须有单元测试；依赖网络的代码必须有集成测试或 E2E 测试，且在缺少凭据时自动跳过。

---

## 第二步：创建测试文件

测试文件路径镜像 `src/` 目录结构：

```
src/core/errors.ts                → test/core/errors.test.ts
src/utils/retry.ts                → test/utils/retry.test.ts
src/sdk.ts                        → test/sdk.test.ts
src/providers/your-provider/      → test/providers/your-provider/
  client.ts                         client.test.ts
  capabilities/image-generation.ts  capabilities/image-generation.test.ts
  auth/register.ts                  auth/register.test.ts
```

命名规则：
- 单元测试和集成测试：`{模块名}.test.ts`
- E2E 测试：`{场景名}.e2e.test.ts`
- 测试用例描述使用中文

---

## 第三步：选择模板编写

### 场景 A：新增纯逻辑（core/utils/正则/常量）

不依赖网络，测试输入输出。这是最简单的情况。

```typescript
import { describe, it, expect } from 'vitest'
import { YourFunction } from '../../src/utils/your-module.js'

describe('YourFunction', () => {
  it('正常输入应返回预期结果', () => {
    expect(YourFunction('input')).toBe('expected')
  })

  it('空输入应抛出错误', () => {
    expect(() => YourFunction('')).toThrow('不能为空')
  })

  it('边界值应正确处理', () => {
    expect(YourFunction(0)).toBe(0)
    expect(YourFunction(-1)).toBe(-1)
  })
})
```

**要点**：
- 每个公开函数至少 3 个用例：正常路径、错误路径、边界值
- 不需要 `beforeAll`/`afterAll`，保持简单
- 如果测试错误类，用 `toBeInstanceOf` 验证继承链

### 场景 B：新增 HTTP 客户端

用 `vi.stubGlobal('fetch', mockFn)` 拦截网络，测试三条路径：正常响应、HTTP 错误、业务错误。

```typescript
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { YourClient } from '../../../src/providers/your-provider/client.js'
import { NetworkError, AISDKError } from '../../../src/core/errors.js'

describe('YourClient', () => {
  let client: YourClient

  beforeEach(() => {
    client = new YourClient({ apiKey: 'test-key', logLevel: 'silent' })
  })

  it('应发送带认证头的请求并解析响应', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ code: 0, data: { id: '123' } }),
    }))

    const result = await client.post('/api/test', { key: 'value' })

    expect(result).toEqual({ id: '123' })
    expect(fetch).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          'authorization': 'Bearer test-key',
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

    await expect(client.post('/api/test', {})).rejects.toMatchObject({
      code: 'NETWORK_TEMPORARY',
      retryable: true,
    })
    vi.unstubAllGlobals()
  })

  it('API 业务错误码应抛出 AISDKError', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ code: 1001, message: 'Invalid key', data: null }),
    }))

    await expect(client.post('/api/test', {})).rejects.toThrow('Invalid key')
    vi.unstubAllGlobals()
  })
})
```

**要点**：
- `beforeEach` 中重建实例，避免状态泄漏
- `logLevel: 'silent'` 避免日志干扰测试输出
- 每个 `vi.stubGlobal` 用完必须 `vi.unstubAllGlobals()`
- 断言错误时用 `rejects.toMatchObject` 检查 `code`/`retryable` 等字段

### 场景 C：新增能力实现（集成测试）

需要真实 API Key，用 `describe.skipIf` 在缺少凭据时跳过。

```typescript
import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { YourProvider } from '../../../../src/providers/your-provider/index.js'
import { createTestLogger } from '../../../helpers/index.js'

const API_KEY = process.env.TEST_YOUR_PROVIDER_API_KEY ?? ''

describe.skipIf(!API_KEY)('YourProvider 图像生成集成测试', () => {
  let provider: YourProvider
  let logger: ReturnType<typeof createTestLogger>

  beforeAll(() => {
    logger = createTestLogger('your-provider', 'image-generation')
    provider = new YourProvider({
      apiKey: API_KEY,
      logLevel: 'debug',
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
    })
  })

  afterAll(() => {
    logger.flush()
  })

  it('应能生成图片', async () => {
    const result = await provider.imageGeneration.generate({
      provider: 'chatgpt',
      prompt: 'a cat sitting on a chair',
      size: '1024x1024',
    })

    expect(result.items.length).toBeGreaterThan(0)
    expect(result.items[0].data).toBeDefined()
    expect(result.items[0].mimeType).toMatch(/^image\//)
  }, 60000)

  it('流式生成应产出 progress 和 result 事件', async () => {
    const events = []
    for await (const event of provider.imageGeneration.generateStream({
      provider: 'chatgpt',
      prompt: 'a dog',
    })) {
      events.push(event)
    }

    expect(events.some(e => e.type === 'progress')).toBe(true)
    expect(events.some(e => e.type === 'result')).toBe(true)
  }, 60000)

  it('submit 应返回可 wait 的 TaskHandle', async () => {
    const handle = await provider.imageGeneration.submit({
      provider: 'chatgpt',
      prompt: 'a bird',
    })

    expect(handle.meta.taskId).toBeTruthy()
    expect(handle.meta.provider).toBe('your-provider')

    const result = await handle.wait(60000)
    expect(result.items.length).toBeGreaterThan(0)
  }, 90000)
})
```

**要点**：
- `describe.skipIf(!API_KEY)` 确保无凭据时整个 describe 跳过
- `createTestLogger` 记录日志，`afterAll` 中 `flush()`
- 集成测试超时设为 `60000`（1 分钟），`submit` 的 `wait` 设 `90000`
- 至少覆盖三个方法：`generate`、`generateStream`、`submit`

### 场景 D：新增认证流程（集成测试）

认证测试依赖凭据管理工具，注册成功后自动保存供后续测试复用。

```typescript
import { describe, it, expect, beforeAll } from 'vitest'
import { YourRegister } from '../../../../src/providers/your-provider/auth/register.js'
import {
  loadTestEnv,
  canRunIntegrationTest,
  loadCredentials,
  saveCredentials,
  setupProxy,
  createTestLogger,
} from '../../../helpers/index.js'

const env = loadTestEnv()
const shouldRun = canRunIntegrationTest(env)

describe.skipIf(!shouldRun)('YourProvider 注册集成测试', () => {
  let register: YourRegister
  let logger: ReturnType<typeof createTestLogger>

  beforeAll(async () => {
    await setupProxy(env.proxy)
    logger = createTestLogger('your-provider', 'register')
    register = new YourRegister({
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
    })
  })

  it('应能完成注册并获取 token', async () => {
    const email = `test-${Date.now()}@${env.tempMailDomain}`

    const result = await register.register({
      email,
      waitForCode: async () => {
        // 从临时邮箱轮询验证码
        // 具体实现参考 test/helpers/temp-mail.ts
        return 'verification-code'
      },
    })

    expect(result.accessToken).toBeTruthy()
    expect(result.refreshToken).toBeTruthy()

    // 保存凭据，后续测试复用
    saveCredentials({
      provider: 'your-provider',
      email,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
      registeredAt: new Date().toISOString(),
    })

    logger.info('register', '注册成功', { email })
  }, 120000)

  afterAll(() => logger.flush())
})
```

### 场景 E：E2E 测试（完整业务场景 + 记录归档）

文件名以 `.e2e.test.ts` 结尾。用 `createTestRecord` 归档输入输出，用于回归对比。

```typescript
import { describe, it, expect, beforeAll } from 'vitest'
import { YourProvider } from '../../../../src/providers/your-provider/index.js'
import { createTestRecord, saveInput, saveOutput } from '../../../helpers/index.js'

const API_KEY = process.env.TEST_YOUR_PROVIDER_API_KEY

describe('YourProvider E2E', () => {
  let provider: YourProvider

  beforeAll(() => {
    if (!API_KEY) {
      console.warn('跳过 E2E: API_KEY 未设置')
      return
    }
    provider = new YourProvider({ apiKey: API_KEY, logLevel: 'debug' })
  })

  it('完整生成流程', async () => {
    if (!API_KEY) return

    const { recordDir } = createTestRecord('your-provider', 'image-generation', 'e2e-basic')

    const req = { provider: 'chatgpt', prompt: 'a sunset over mountains', size: '1024x1024' }
    saveInput(recordDir, req)

    const result = await provider.imageGeneration.generate(req)

    expect(result.items.length).toBeGreaterThan(0)

    saveOutput(recordDir, {
      id: result.id,
      model: result.model,
      itemCount: result.items.length,
    })
  })
})
```

**E2E 记录目录结构**：

```
test/e2e-records/{provider}/{capability}/{ISO-timestamp}/
├── input.json      # 测试输入参数
├── meta.json       # 测试元信息（Provider、能力、场景、时间）
├── output.json     # 测试输出结果
└── logs/
    └── {date}.jsonl  # 日志记录
```

### 场景 F：withPipeline 统一能力（单元测试）

统一能力通过 `withPipeline` 包装，需要 mock Provider 的能力实现和管线上下文。

```typescript
import { describe, it, expect, vi } from 'vitest'
import { withPipeline, RequestPipeline, type PipelineContext } from '../../../src/core/middleware.js'
import type { ImageGenerationCapability, ImageGenerationRequest, ImageGenerationResponse } from '../../../src/capabilities/image-generation.js'

// mock provider 的能力
function mockCapability(name: string): ImageGenerationCapability {
  return {
    generate: vi.fn().mockResolvedValue({ id: name, created: 0, model: name, items: [] }),
    generateStream: async function* () {
      yield { type: 'progress', stage: 'done' }
      yield { type: 'result', data: { id: name, created: 0, model: name, items: [] } }
    },
    submit: vi.fn(),
  }
}

// mock 管线上下文
function mockCtx(providers: Record<string, ImageGenerationCapability>): PipelineContext {
  return {
    pipeline: new RequestPipeline([]),
    emit: vi.fn(),
    getConfig: () => ({}) as any,
    getCapability: <TCap>(name: string) => providers[name] as TCap | undefined,
  }
}

describe('withPipeline 图像生成', () => {
  it('provider 未注册时应抛出 PROVIDER_NOT_FOUND', async () => {
    const ctx = mockCtx({})
    const cap = withPipeline<ImageGenerationRequest, ImageGenerationResponse, any, ImageGenerationCapability>(
      ctx, '图像生成', 'imageGeneration',
    )

    await expect(cap.generate({ prompt: 'test', provider: 'chatgpt' } as any)).rejects.toMatchObject({
      code: 'PROVIDER_NOT_FOUND',
    })
  })

  it('中间件和事件系统应正确触发', async () => {
    const chatgpt = mockCapability('chatgpt')
    const events: Array<{ event: string; data: unknown }> = []
    const ctx: PipelineContext = {
      pipeline: new RequestPipeline([]),
      emit: (event, data) => events.push({ event: event as string, data }),
      getConfig: () => ({}) as any,
      getCapability: <TCap>() => chatgpt as TCap | undefined,
    }

    const cap = withPipeline<ImageGenerationRequest, ImageGenerationResponse, any, ImageGenerationCapability>(
      ctx, '图像生成', 'imageGeneration',
    )

    await cap.generate({ prompt: 'test', provider: 'chatgpt' })

    expect(events.some(e => e.event === 'request:start')).toBe(true)
    expect(events.some(e => e.event === 'request:end')).toBe(true)
  })
})
```

---

## 可用辅助工具速查

编写测试时直接复用以下工具，不要自行实现等价物。全部从 `test/helpers/index.ts` 导入。

| 工具 | 函数 | 用途 |
|------|------|------|
| 环境变量 | `loadTestEnv()` | 读取 `test/.env`，返回 `env` 对象 |
| 集成测试门控 | `canRunIntegrationTest(env)` | 检查临时邮箱密码是否存在，返回 boolean |
| 凭据读取 | `loadCredentials('chatgpt')` | 从 `.credentials.json` 读取最新凭据 |
| 批量加载凭据 | `loadAllCredentials()` | 加载所有 Provider 的凭据 |
| 凭据保存 | `saveCredentials({...})` | 注册成功后保存凭据 |
| 清除凭据 | `clearCredentials('provider')` | 清除指定 Provider 的凭据 |
| 代理设置 | `setupProxy(proxyUrl)` | `beforeAll` 中调用 |
| 测试日志 | `createTestLogger('provider', 'capability')` | 返回结构化日志器，`afterAll` 中 `flush()` |
| E2E 记录 | `createTestRecord('provider', 'capability', 'scene')` | 返回 `{ recordDir, meta }` |
| 保存输入 | `saveInput(recordDir, data)` | 归档测试输入 JSON |
| 保存输出 | `saveOutput(recordDir, data)` | 归档测试输出 JSON |
| 保存文件 | `saveFile(recordDir, filename, data)` | 保存文件到测试记录目录 |
| 配额检查 | `ensureImageQuota(provider)` | ChatGPT 图片生成前检查配额 |
| 进度写入 | `writeProgress(recordDir, progress)` | 写入测试进度信息 |
| 临时邮箱 | `TempMailHelper` | 临时邮箱辅助类（用于接收验证码） |

**新增工具函数测试要求**：以下反重复工具必须有单元测试覆盖：

| 工具 | 文件 | 测试路径 | 必须覆盖的场景 |
|------|------|---------|---------------|
| `pollUntil` / `pollUntilStream` | `utils/poll.ts` | `test/utils/poll.test.ts` | 成功、失败、超时、onPoll 回调 |
| `safeRequest` | `utils/http-error.ts` | `test/utils/http-error.test.ts` | 正常返回、AISDKError 透传、NetworkError 包装 |
| JWT 工具 | `utils/jwt.ts` | `test/utils/jwt.test.ts` | 解码、过期判断、email 提取、无效 token |
| `guessMimeType` | `utils/mime.ts` | `test/utils/mime.test.ts` | 常见扩展名、无扩展名、大小写 |
| `bufferToDataUri` | `utils/base64.ts` | `test/utils/base64.test.ts` | Buffer 输入、ArrayBuffer 输入 |
| HTTP 常量 | `core/constants.ts` | `test/core/constants.test.ts` | `buildBrowserHeaders` 合并覆盖 |
| HttpClient | `utils/http-client.ts` | `test/utils/http-client.test.ts` | 正常请求、超时、重试、Cookie 管理、代理设置 |
| RequestPipeline + withPipeline | `core/middleware.ts` | `test/core/middleware.test.ts` | 中间件 before/after/onError 执行顺序、空中间件、错误归一化、withPipeline 能力查找与事件触发 |

**withPipeline 测试要求**：统一能力测试必须覆盖以下场景：

| 场景 | 说明 |
|------|------|
| provider 必填校验 | `provider` 为必填字段，未指定时抛出 `PROVIDER_NOT_FOUND` |
| 指定 provider | 显式 `provider` 字段路由到正确实现 |
| Provider 缺失 | 未注册时抛出 `PROVIDER_NOT_FOUND` |
| 事件触发 | `request:start` / `request:end` / `provider:error` 事件正确触发 |
| 中间件执行 | 自定义中间件的 before/after 钩子被调用 |

**验证码测试工具**（仅验证码相关 Provider 需要）：

| 函数 | 用途 |
|------|------|
| `loadCaptchaTestEnv()` | 加载验证码测试环境变量 |
| `canRunCaptchaE2E()` | 检查是否满足验证码 E2E 测试条件 |
| `canRunEngineTest()` | 检查是否满足验证码引擎测试条件 |

**浏览器 Mock 工具**（需要浏览器模拟的测试）：

| 函数 | 用途 |
|------|------|
| `MockBrowserPool` | 浏览器池 Mock 类 |
| `createMockPage()` | 创建 Mock 页面对象 |
| `createMockCDPSession()` | 创建 Mock CDP 会话对象 |

环境变量列表（在 `test/.env` 中配置）：

| 变量 | 用途 |
|------|------|
| `TEST_PROXY` | 代理地址 |
| `TEST_TEMP_MAIL_API_BASE` | 临时邮箱 API 基础 URL |
| `TEST_TEMP_MAIL_ADMIN_PASSWORD` | 临时邮箱密码（有值才运行集成测试） |
| `TEST_TEMP_MAIL_DOMAIN` | 临时邮箱域名 |
| `TEST_RUNNINGHUB_API_KEY` | RunningHub API Key |
| `TEST_RUNNINGHUB_MOBILE` | RunningHub 手机号 |
| `TEST_RUNNINGHUB_PASSWORD` | RunningHub 密码 |
| `TEST_RUNNINGHUB_EMAIL` | RunningHub 邮箱 |
| `TEST_RUNNINGHUB_WORKFLOW_ID` | RunningHub 工作流 ID |
| `TEST_RUNNINGHUB_IMAGE_URL` | RunningHub 测试图片 URL |
| `TEST_RUNNINGHUB_VIDEO_URL` | RunningHub 测试视频 URL |
| `TEST_RUNNINGHUB_AUDIO_URL` | RunningHub 测试音频 URL |
| `TEST_RECORD_DIR` | 测试记录目录 |
| `TEST_CAPTCHA_E2E` | 是否运行验证码 E2E 测试 |
| `TEST_CHROME_PATH` | Chrome 浏览器路径 |
| `TEST_JIMENG_PHONE` | 即梦测试手机号 |
| `TEST_XIAOYUNQUE_PHONE` | 小云雀测试手机号 |

新增 Provider 时，在 `test/.env.example` 中补充对应的环境变量。

---

## 编写规范

### 跳过策略

集成测试和 E2E 测试必须在缺少凭据时自动跳过，不阻塞 CI：

```typescript
// describe 级别
describe.skipIf(!API_KEY)('...', () => { ... })

// it 级别
it('...', async () => {
  if (!API_KEY) return
  // ...
})
```

### 超时

| 测试类型 | 超时 | 设置方式 |
|---------|------|---------|
| 单元测试 | 默认（足够） | 不需要设置 |
| 集成测试 | 30-60 秒 | `it('...', async () => { ... }, 60000)` |
| 注册等长流程 | 2-3 分钟 | `it('...', async () => { ... }, 120000)` |
| submit + wait | 90 秒 | `handle.wait(90000)` |

### Mock 规范

- `vi.stubGlobal('fetch', mockFn)` 拦截网络，用完 `vi.unstubAllGlobals()`
- `beforeEach` 中重建实例，避免状态泄漏
- `logLevel: 'silent'` 避免日志干扰
- withPipeline 测试中 mock 能力接口和管线上下文，不 mock 真实 Provider

### 断言风格

```typescript
expect(x).toBe(y)                    // 基本类型严格相等
expect(x).toEqual({...})             // 对象深度相等
expect(fn).rejects.toThrow('msg')    // 异步拒绝 + 消息匹配
expect(fn).rejects.toMatchObject({   // 异步拒绝 + 字段匹配
  code: 'NETWORK_TEMPORARY',
  retryable: true,
})
expect(x).toBeInstanceOf(Class)      // 类型断言
expect(x).toBeTruthy()               // 存在且非空
expect(arr.length).toBeGreaterThan(0) // 数组非空
```

---

## 配置文件

### Vitest 配置

测试配置文件位于 `vitest.config.ts`，关键配置项：

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    // 测试文件匹配模式
    include: ['test/**/*.test.ts', 'test/**/*.e2e.test.ts'],
    // 排除目录
    exclude: ['node_modules', 'dist', 'e2e-records'],
    // 全局超时（毫秒）
    testTimeout: 60000,
    // 钩子超时
    hookTimeout: 30000,
    // 覆盖率配置
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      // 覆盖率阈值（可选）
      thresholds: {
        branches: 80,
        functions: 80,
        lines: 80,
        statements: 80,
      },
    },
  },
})
```

### 覆盖率要求

- **新增核心代码**（`core/`、`utils/`）：覆盖率不低于 90%
- **新增 Provider 代码**：单元测试覆盖率不低于 80%
- **集成测试和 E2E 测试**：不强制覆盖率要求，但需确保关键路径覆盖

运行覆盖率报告：

```bash
# 生成覆盖率报告
npx vitest run --coverage

# 只查看特定模块覆盖率
npx vitest run --coverage --reporter=text src/core/
```

## 凭据管理

### 凭据文件格式

凭据保存在 `.credentials.json` 文件中，格式如下：

```json
{
  "chatgpt": {
    "accessToken": "eyJ...",
    "refreshToken": "v1...",
    "expiresAt": "2024-01-01T00:00:00.000Z",
    "registeredAt": "2024-01-01T00:00:00.000Z",
    "email": "test@example.com"
  },
  "your-provider": {
    "accessToken": "...",
    "refreshToken": "...",
    "expiresAt": "...",
    "registeredAt": "...",
    "email": "..."
  }
}
```

### 凭据生命周期

1. **首次运行**：`loadCredentials('provider')` 返回 `null`，触发注册流程
2. **注册成功**：`saveCredentials({...})` 保存凭据到 `.credentials.json`
3. **后续运行**：`loadCredentials('provider')` 自动加载已保存的凭据
4. **凭据过期**：检查 `expiresAt` 字段，过期时调用 `token-refresh` 能力刷新
5. **清除凭据**：使用 `clearCredentials('provider')` 清除过期或无效凭据

### 凭据使用示例

```typescript
import { loadCredentials, saveCredentials } from '../../../helpers/index.js'

// 加载凭据
const creds = loadCredentials('your-provider')

if (!creds) {
  // 无凭据，执行注册流程
  const result = await register.register({ email, waitForCode: ... })
  saveCredentials({
    provider: 'your-provider',
    email,
    accessToken: result.accessToken,
    refreshToken: result.refreshToken,
    registeredAt: new Date().toISOString(),
  })
} else if (new Date(creds.expiresAt) < new Date()) {
  // 凭据过期，刷新 Token
  const refreshed = await tokenRefresh.refresh(creds.refreshToken)
  saveCredentials({
    ...creds,
    accessToken: refreshed.accessToken,
    expiresAt: refreshed.expiresAt,
  })
}
```

## 运行与验证

```bash
# 运行全部测试（无凭据时集成/E2E 自动跳过）
npx vitest run

# 只运行单元测试
npx vitest run test/core test/utils

# 按名称过滤
npx vitest run -t "应能生成"

# watch 模式开发
npx vitest

# 生成覆盖率报告
npx vitest run --coverage
```

提交前确认：`npx vitest run` 在无凭据环境下全部跳过或通过，无失败。

---

## 检查清单

新增测试后逐项确认：

- [ ] 测试文件路径镜像 `src/` 结构
- [ ] 单元测试覆盖正常路径、错误路径、边界值
- [ ] HTTP 客户端测试覆盖正常响应、HTTP 错误、业务错误三条路径
- [ ] withPipeline 测试覆盖 provider 必填校验、指定 provider、Provider 缺失、事件触发、中间件执行
- [ ] 集成测试用 `describe.skipIf` 在缺凭据时跳过
- [ ] 集成测试用 `createTestLogger` 记录日志，`afterAll` 中 `flush()`
- [ ] E2E 测试用 `createTestRecord` + `saveInput` + `saveOutput` 归档
- [ ] 测试用例描述使用中文
- [ ] 超时设置合理（集成 60s，注册 120s，wait 90s）
- [ ] `npx vitest run` 无凭据环境下全部跳过或通过

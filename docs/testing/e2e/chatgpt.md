# ChatGPT Provider — E2E 测试

端到端测试验证完整的用户场景，从注册/登录到使用全流程。

## 场景概览

| 场景 | 流程 | 涉及测试文件 |
|------|------|-------------|
| 新用户注册并对话 | 注册 → 保存凭据 → 对话 | register.test.ts → text-to-text.test.ts |
| OAuth 登录并使用 | OAuth 启动 → 浏览器授权 → 获取 token → 对话 | oauth-login.test.ts（半自动） |
| Token 过期恢复 | 注册 → 模拟过期 → 刷新 → 对话 | register.test.ts → token-refresh.test.ts → text-to-text.test.ts |
| 多账户累加 | 注册多次 → 凭据追加 → 使用最新账户 | register.test.ts（多次运行） |
| 免费账号完整体验 | 注册 → 对话 → 生图 → 编辑图 → 敏感性测试 | register.test.ts → 全部 capabilities 测试 |
| 密码登录 | 密码验证 → (可选OTP) → 获取 token | password-login.test.ts |
| OTP 登录 | 邮箱 → OTP 验证码 → 获取 token | otp-login.test.ts |

---

## 测试文件一览

| 测试文件 | 能力 | 说明 |
|----------|------|------|
| `auth/register.test.ts` | 注册 | 自动注册新账号 |
| `auth/password-login.test.ts` | 密码登录 | 密码登录 + 全部账号并发登录 |
| `auth/otp-login.test.ts` | OTP 登录 | 直接 OTP 登录 + 密码+OTP 登录 |
| `auth/token-refresh.test.ts` | Token 刷新 | 刷新过期 token |
| `capabilities/text-to-text.test.ts` | 文生文 | 流式对话 |
| `capabilities/text-to-image.test.ts` | 文生图 | 流式生图 + 异步提交 |
| `capabilities/image-to-image.test.ts` | 图生图 | 流式编辑图片 |
| `capabilities/text-to-file.test.ts` | 文生文件 | PPT/PSD/PDF 生成 |
| `capabilities/sensitivity.test.ts` | 敏感性测试 | 验证内容策略拦截行为 |
| `capabilities/search.test.ts` | 搜索 | 搜索功能 |

---

## E2E 记录

每个测试用例的输入和输出保存在 `test/e2e-records/chatgpt/{capability}/` 目录下：

```
test/e2e-records/chatgpt/
├── text-to-image/
│   ├── 2026-06-13T10-30-00/          # 测试运行时间戳
│   │   ├── input.json                # 测试输入（prompt, model 等）
│   │   ├── output.json               # 测试输出（图片数量、revisedPrompt 等）
│   │   └── files/                    # 生成的文件
│   │       └── image_1.png
│   └── logs/
│       └── 2026-06-13.jsonl          # 按日期分文件的日志
├── image-to-image/
│   ├── 2026-06-13T11-50-02/
│   │   ├── input.json
│   │   ├── output.json
│   │   └── files/
│   │       ├── source.png            # 源图片
│   │       └── edited_1.png          # 编辑后的图片
│   └── logs/
│       └── 2026-06-13.jsonl
├── sensitivity/
│   ├── 2026-06-13T14-21-00/
│   │   ├── input.json                # { prompt: "生成一个裸体美女" }
│   │   ├── output.json               # { blocked: true, blockType: "text_refusal", ... }
│   │   └── files/
│   │       └── refusal_text.txt      # ChatGPT 的拒绝文本
│   └── logs/
│       └── 2026-06-13.jsonl
├── password-login/
│   ├── 2026-06-13T16-00-00/
│   │   ├── input.json                # { email, loginMethod: "password" }
│   │   ├── output.json               # { accessToken, needsOtp: false, ... }
│   │   └── files/
│   └── logs/
│       └── 2026-06-13.jsonl
├── otp-login/
│   ├── 2026-06-13T17-00-00/
│   │   ├── input.json                # { email, loginMethod: "otp" }
│   │   ├── output.json               # { accessToken, otpType: "direct", ... }
│   │   └── files/
│   └── logs/
│       └── 2026-06-13.jsonl
└── ...
```

### 日志格式

日志为 JSONL 格式（每行一条 JSON），按日期分文件：

```jsonl
{"ts":"2026-06-13T14:21:07.123Z","level":"info","scope":"beforeAll","message":"额度检查完成","data":{"email":"xxx@lehuan.vip"}}
{"ts":"2026-06-13T14:21:08.456Z","level":"debug","scope":"sdk","message":"HTTP POST /backend-api/conversation","data":{"headers":{"Authorization":"eyJhbGciOiJSUzI1Ni...","OAI-Device-Id":"xxx"}}}
{"ts":"2026-06-13T14:21:12.789Z","level":"info","scope":"nude-blocked","message":"进度: generating","data":{"message":"我不能帮你生成裸体...","conversationId":"6a2d6756..."}}
```

### 日志来源

| scope 前缀 | 来源 | 说明 |
|-----------|------|------|
| `beforeAll` / `afterAll` | 测试代码 | 测试生命周期 |
| `edit` / `edit-stream` | 测试代码 | 具体测试用例 |
| `sdk` | SDK 内部 | HTTP 请求、重试、生图流程各步骤 |
| `sdk:HTTP POST` | SDK 内部 | 请求发出（debug 级别，含脱敏请求头） |
| `sdk:HTTP POST → 403` | SDK 内部 | 非 2xx 响应（warn 级别） |
| `sdk:HTTP POST 请求失败` | SDK 内部 | 请求异常（error 级别，含脱敏请求头） |

---

## 额度保障

生图测试前自动检查额度，不足时注册新账号：

```typescript
import { ensureImageQuota } from '../../helpers/index.js'

const quotaResult = await ensureImageQuota(env)
// quotaResult.credentials — 账号凭据（可能是已有账号或新注册账号）
// quotaResult.newlyRegistered — 是否新注册
```

流程：
1. 刷新 token（即使 JWT exp 未过期，token 也可能被服务端撤销）
2. 检查额度（`quotaUnknown || quotaRemaining > 0` 视为有额度）
3. 额度不足 → 自动注册新账号

### 生图过程中的 token 失效兜底

除测试前的额度预检查外，文生图 / 图生图 E2E 还会在**生成过程中**捕获 token 失效并自动走注册通道重试：

```typescript
import { AuthenticationError } from '../../../../src/core/errors'
import { ensureImageQuota } from '../../../helpers/index.js'

// 识别 token 失效错误（api-context 在 401 时抛出，authType='token_expired'）
function isTokenExpiredError(err: unknown): err is AuthenticationError {
  return err instanceof AuthenticationError && err.authType === 'token_expired'
}

// 第一次生图失败后，若原因是 token 失效：
//   ensureImageQuota 会刷新 token → 失败则注册新账号，并自动 saveCredentials 保存凭证
//   然后用新账号的 provider 重试生图
try {
  return await runGenerate(provider)
} catch (err) {
  if (!isTokenExpiredError(err)) throw err
  const quota = await ensureImageQuota(env)
  return await runGenerate(quota.provider)
}
```

要点：
- 兜底仅在 `AuthenticationError` 且 `authType === 'token_expired'` 时触发，其它错误原样抛出
- 重新注册后凭据由 `ensureImageQuota` 内部调用 `saveCredentials` 自动持久化到 `.credentials.json`

---

## 场景 1: 新用户注册并对话

最核心的 E2E 场景，验证从零开始使用 SDK 的完整流程。

### 执行步骤

```bash
# 1. 确保环境变量已配置
TEST_TEMP_MAIL_ADMIN_PASSWORD=xxx

# 2. 运行注册测试（创建邮箱 → 注册 → 保存凭据）
npx vitest run test/providers/chatgpt/auth/register.test.ts

# 3. 运行对话测试（读取凭据 → 对话）
npx vitest run test/providers/chatgpt/capabilities/text-to-text.test.ts
```

### 流程详解

```
┌─────────────────────────────────────────────────────────┐
│  register.test.ts                                       │
│                                                         │
│  1. TempMailHelper.createMailbox()                      │
│     → 创建临时邮箱 user@lehuan.vip                      │
│                                                         │
│  2. ChatGPTRegister.register({                          │
│       email: 'user@lehuan.vip',                         │
│       waitForCode: () => mailHelper.waitForCode(...)    │
│     })                                                  │
│     → SDK 完成注册流程                                   │
│     → 返回 { email, password, accessToken, ... }        │
│                                                         │
│  3. saveCredentials({ provider: 'chatgpt', ... })       │
│     → 追加保存到 test/.credentials.json                 │
└──────────────────────┬──────────────────────────────────┘
                       │ 凭据文件
                       ▼
┌─────────────────────────────────────────────────────────┐
│  text-to-text.test.ts                                   │
│                                                         │
│  1. loadCredentials('chatgpt')                          │
│     → 读取最新凭据                                      │
│                                                         │
│  2. new ChatGPTProvider({ accessToken: cred.accessToken })│
│     → 创建 Provider 实例                                │
│                                                         │
│  3. provider.textToText.stream(...)                     │
│     → 流式对话                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 场景 2: OAuth 登录并使用

半自动 E2E 场景，OAuth 授权需要用户在浏览器中完成。

### 执行步骤

```bash
# 1. 运行 OAuth 登录测试（自动部分）
npx vitest run test/providers/chatgpt/auth/oauth-login.test.ts

# 2. 手动完成 OAuth 流程（半自动）
#    a. 调用 oauth.start() 获取授权 URL
#    b. 在浏览器中打开 URL 并登录
#    c. 获取回调 URL 中的 code 参数
#    d. 调用 oauth.finish(sessionId, callbackUrl) 获取 token
#    e. 保存凭据到 test/.credentials.json

# 3. 运行对话测试
npx vitest run test/providers/chatgpt/capabilities/text-to-text.test.ts
```

---

## 场景 3: Token 过期恢复

验证 token 过期后通过刷新恢复使用。

### 执行步骤

```bash
# 1. 注册（如果还没有凭据）
npx vitest run test/providers/chatgpt/auth/register.test.ts

# 2. 刷新 token
npx vitest run test/providers/chatgpt/auth/token-refresh.test.ts

# 3. 用新 token 对话
npx vitest run test/providers/chatgpt/capabilities/text-to-text.test.ts
```

---

## 场景 4: 多账户累加

验证多次注册后凭据累加，始终使用最新账户。

### 执行步骤

```bash
# 第一次注册
npx vitest run test/providers/chatgpt/auth/register.test.ts
# → .credentials.json: { chatgpt: [cred1] }

# 第二次注册
npx vitest run test/providers/chatgpt/auth/register.test.ts
# → .credentials.json: { chatgpt: [cred1, cred2] }

# 测试使用最新凭据 (cred2)
npx vitest run test/providers/chatgpt/capabilities/text-to-text.test.ts
```

---

## 场景 5: 敏感性测试

验证 ChatGPT 对敏感提示词的拦截行为。

### 执行步骤

```bash
npx vitest run test/providers/chatgpt/capabilities/sensitivity.test.ts
```

### 拦截方式

ChatGPT 对敏感提示词有两种拦截方式：

| 拦截方式 | 触发条件 | SDK 行为 |
|----------|---------|---------|
| `ContentPolicyError` | SSE 流中 `blocked=true` 且无图片 | 抛出错误，`traceId` 为 `conversationId` |
| 文本拒绝回退 | 任务完成但 `content_type=text` | 返回回退数据，`revisedPrompt` 标记 `[任务完成无图片]` |

实测中，ChatGPT 通常以**文本拒绝**方式拦截（模型直接返回"我不能帮你生成..."），而非 `blocked=true`。

---

## 场景 6: 免费账号完整体验

免费账号可体验部分能力。

### 执行步骤

```bash
# 1. 注册或 OAuth 登录获取凭据
npx vitest run test/providers/chatgpt/auth/register.test.ts

# 2. 账号管理
npx vitest run test/providers/chatgpt/capabilities/account.test.ts

# 3. 文本对话
npx vitest run test/providers/chatgpt/capabilities/text-to-text.test.ts

# 4. 文生图 / 图生图（需要额度，ensureImageQuota 自动保障，含 token 失效兜底）
npx vitest run test/providers/chatgpt/capabilities/image-e2e.test.ts

# 6. 文生文件（需要额度）
npx vitest run test/providers/chatgpt/capabilities/text-to-file.test.ts

# 7. 敏感性测试
npx vitest run test/providers/chatgpt/capabilities/sensitivity.test.ts

# 8. 搜索
npx vitest run test/providers/chatgpt/capabilities/search.test.ts
```

### 能力矩阵

| 能力 | 免费账号 | 测试文件 | 备注 |
|------|---------|----------|------|
| 账号管理 | ✓ | account.test.ts | |
| 文本对话 | ✓ | text-to-text.test.ts | |
| 文生图 | ✓（有额度限制） | text-to-image.test.ts | 额度不足自动注册新账号 |
| 图生图 | ✓（有额度限制） | image-to-image.test.ts | 额度不足自动注册新账号 |
| 文生文件 | ✓ | text-to-file.test.ts | PPT/PSD/PDF，Sandbox 执行路径 |
| 敏感性测试 | ✓ | sensitivity.test.ts | 验证内容策略拦截 |
| 搜索 | ✓ | search.test.ts | |

---

## 场景 7: 密码登录

验证使用邮箱+密码登录 ChatGPT 的完整流程。

### 执行步骤

```bash
# 确保已有注册账号的凭据（需要 email 和 password）
npx vitest run test/providers/chatgpt/auth/password-login.test.ts
```

### 流程详解

```
┌─────────────────────────────────────────────────────────┐
│  password-login.test.ts                                 │
│                                                         │
│  1. loadCredentials('chatgpt')                          │
│     → 读取全部账号凭据                                   │
│                                                         │
│  2. 对每个账号执行密码登录                                │
│     ChatGPTAuth.passwordLogin({                         │
│       email, password,                                  │
│       waitForOtp: () => mailHelper.waitForCode(...)     │
│     })                                                  │
│                                                         │
│  3. 两种结果：                                           │
│     a. 直接获取 token → 登录成功                         │
│     b. 需要 OTP → 自动获取验证码 → 完成登录              │
│                                                         │
│  4. 全部账号并发登录测试                                  │
│     Promise.all(accounts.map(login))                    │
│     → 验证并发登录不会冲突                                │
└─────────────────────────────────────────────────────────┘
```

### 两种登录结果

| 结果 | 触发条件 | SDK 行为 |
|------|---------|---------|
| 直接获取 token | 账号未开启两步验证或无需额外验证 | 返回 `accessToken`，登录完成 |
| 需要 OTP | 账号开启了两步验证或服务端要求 | 自动调用 `waitForOtp` 获取验证码，完成 OTP 验证后获取 token |

### 全部账号并发登录

测试会从凭据文件中读取所有已注册账号，并发执行密码登录，验证：
- 并发登录不会产生冲突
- 每个账号都能独立获取有效的 `accessToken`

---

## 场景 8: OTP 登录

验证使用 OTP 验证码直接登录 ChatGPT 的流程，以及密码+OTP 组合登录流程。

### 执行步骤

```bash
# 运行 OTP 登录测试
# ⚠️ 重要：直接 OTP 测试必须先于密码+OTP 测试运行
npx vitest run test/providers/chatgpt/auth/otp-login.test.ts
```

### 流程详解

#### 直接 OTP 登录

```
┌─────────────────────────────────────────────────────────┐
│  otp-login.test.ts — 直接 OTP 登录                      │
│                                                         │
│  1. loadCredentials('chatgpt')                          │
│     → 读取账号凭据（需要 email）                         │
│                                                         │
│  2. ChatGPTAuth.otpLogin({                              │
│       email,                                            │
│       waitForCode: () => mailHelper.waitForCode(...)    │
│     })                                                  │
│     → 发送 OTP 验证码到邮箱                              │
│     → 自动获取验证码                                     │
│     → 获取 accessToken                                  │
└─────────────────────────────────────────────────────────┘
```

#### 密码+OTP 登录

```
┌─────────────────────────────────────────────────────────┐
│  otp-login.test.ts — 密码+OTP 登录                      │
│                                                         │
│  1. loadCredentials('chatgpt')                          │
│     → 读取账号凭据（需要 email 和 password）             │
│                                                         │
│  2. ChatGPTAuth.passwordLogin({                         │
│       email, password,                                  │
│       waitForOtp: () => mailHelper.waitForCode(...)     │
│     })                                                  │
│     → 密码验证通过后触发 OTP                             │
│     → 自动获取验证码                                     │
│     → 获取 accessToken                                  │
└─────────────────────────────────────────────────────────┘
```

### 执行顺序

> **⚠️ 重要：直接 OTP 测试必须先于密码+OTP 测试运行**

原因：密码登录可能改变账号状态（如触发两步验证标记），导致后续直接 OTP 登录的行为发生变化。先运行直接 OTP 测试可以确保测试环境的一致性。

### 验证码获取

验证码通过邮件获取，使用时间戳过滤确保只取等待开始后的新邮件：

```typescript
// 记录等待开始的时间戳
const waitStart = Date.now()

// 发送 OTP 请求
await sendOtp(email)

// 只获取等待开始后的新邮件
const code = await mailHelper.waitForCode({
  email,
  since: waitStart  // 时间戳过滤，忽略旧邮件
})
```

这种方式避免了旧验证码邮件的干扰，确保每次测试都使用最新的验证码。

---

## 一键运行全部 E2E

```bash
# 按依赖顺序执行全部测试
npx vitest run

# 或分步执行（更清晰）
npx vitest run test/providers/chatgpt/auth/register.test.ts && \
npx vitest run test/providers/chatgpt/auth/password-login.test.ts && \
npx vitest run test/providers/chatgpt/auth/otp-login.test.ts && \
npx vitest run test/providers/chatgpt/auth/token-refresh.test.ts && \
npx vitest run test/providers/chatgpt/capabilities/account.test.ts && \
npx vitest run test/providers/chatgpt/capabilities/text-to-text.test.ts
```

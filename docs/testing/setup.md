# 准备工作

## 环境变量

集成测试和 E2E 测试依赖环境变量，在 `test/.env` 中配置：

```env
# 代理地址（默认 http://127.0.0.1:7897）
TEST_PROXY=http://127.0.0.1:7897

# 临时邮箱服务（必填，无此变量集成测试自动跳过）
TEST_TEMP_MAIL_ADMIN_PASSWORD=your-password
TEST_TEMP_MAIL_API_BASE=https://temp-mail.lehuan.vip
TEST_TEMP_MAIL_DOMAIN=lehuan.vip
```

无 `TEST_TEMP_MAIL_ADMIN_PASSWORD` 时，所有集成测试和 E2E 测试通过 `describe.skipIf()` 自动跳过，不影响单元测试。

## 凭据管理

### 文件位置

`test/.credentials.json`（已加入 `.gitignore`）

### 文件格式

按 provider 分组，支持多账户累加：

```json
{
  "chatgpt": [
    {
      "provider": "chatgpt",
      "email": "user1@example.com",
      "password": "Abc123!@#...",
      "accessToken": "eyJ...",
      "refreshToken": "v1.xxx...",
      "idToken": "eyJ...",
      "registeredAt": "2026-01-01T00:00:00.000Z"
    },
    {
      "provider": "chatgpt",
      "email": "user2@example.com",
      "password": "Xyz789!@#...",
      "accessToken": "eyJ...",
      "refreshToken": "v1.xxx...",
      "idToken": "eyJ...",
      "registeredAt": "2026-01-02T00:00:00.000Z"
    }
  ]
}
```

### SavedCredentials 字段

| 字段 | 类型 | 说明 |
|------|------|------|
| `provider` | `string` | 服务提供商标识（如 `'chatgpt'`） |
| `email` | `string` | 注册邮箱 |
| `password` | `string` | 注册时生成的密码 |
| `accessToken` | `string` | 访问令牌 |
| `refreshToken` | `string` | 刷新令牌 |
| `idToken` | `string` | ID 令牌 |
| `registeredAt` | `string` | 注册时间（ISO 格式） |

### API

```typescript
import { loadCredentials, loadAllCredentials, saveCredentials, clearCredentials } from './helpers'

// 追加保存（不覆盖已有账户）
saveCredentials({ provider: 'chatgpt', email: '...', password: '...', ... })

// 加载最新的凭据
const cred = loadCredentials('chatgpt')

// 加载某 provider 的所有凭据
const allCreds = loadAllCredentials('chatgpt')

// 清除
clearCredentials('chatgpt')  // 清除指定 provider
clearCredentials()           // 清除全部
```

### 累加机制

- `saveCredentials()` 追加到列表末尾，**不覆盖**已有账户
- `loadCredentials()` 返回最新的一个（列表末尾）
- 兼容旧格式：自动检测单对象格式并迁移

## 临时邮箱

`TempMailHelper` 是测试专用基础设施，不封装进 SDK。

### API

```typescript
import { TempMailHelper } from './helpers'

const mail = new TempMailHelper({
  apiBase: 'https://temp-mail.lehuan.vip',
  adminPassword: 'xxx',
  domain: 'lehuan.vip',
  proxy: 'http://127.0.0.1:7897',
})

// 创建临时邮箱
const mailbox = await mail.createMailbox()
// { address: 'xxx@lehuan.vip', name: 'xxx', jwt: 'eyJ...' }

// 等待验证码（自动从 HTML 中智能提取）
const code = await mail.waitForCode(mailbox, {
  timeoutMs: 120000,
  fromFilter: 'openai',   // 按发件人过滤
})

// 查收邮件
const emails = await mail.fetchMails(mailbox.jwt)

// 清空收件箱
await mail.clearInbox(mailbox.address)
```

### 验证码提取策略

`extractCode()` 支持从 HTML 邮件中智能提取 6 位数字验证码：

1. 优先从纯文本提取：`/\b(\d{6})\b/`
2. HTML 模式 1：验证码关键词附近数字（`verification code`、`验证码`等）
3. HTML 模式 2：`<td>` 标签中的独立数字
4. HTML 模式 3：大字体（`font-size`）显示的数字
5. 回退：取 HTML 中最后一个 6 位数字

## 代理设置

```typescript
import { setupProxy } from './helpers'

// 在 beforeAll 中调用
await setupProxy('http://127.0.0.1:7897')
```

通过 `undici.ProxyAgent` 设置全局代理，所有后续 `fetch` 请求自动走代理。

## 条件跳过

```typescript
import { loadTestEnv, canRunIntegrationTest } from './helpers'

const env = loadTestEnv()
const shouldRun = canRunIntegrationTest(env)  // 检查 TEST_TEMP_MAIL_ADMIN_PASSWORD

describe.skipIf(!shouldRun)('集成测试', () => {
  // 无环境变量时整个 describe 块跳过
})
```

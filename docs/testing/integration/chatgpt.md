# ChatGPT Provider — 集成测试

依赖网络和外部服务，需要 `TEST_TEMP_MAIL_ADMIN_PASSWORD` 环境变量，无此变量自动跳过。

## 文件列表

| 文件 | 测试内容 | 用例数 | 需要付费账号 |
|------|----------|--------|-------------|
| `test/providers/chatgpt/auth/register.test.ts` | 注册流程 + 临时邮箱辅助 | 7 | 否 |
| `test/providers/chatgpt/auth/oauth-login.test.ts` | OAuth 登录流程 | 5 | 否 |
| `test/providers/chatgpt/auth/token-refresh.test.ts` | Token 刷新 | 6 | 否 |
| `test/providers/chatgpt/capabilities/account.test.ts` | 账号管理（状态/健康/用户/模型） | 4 | 否 |
| `test/providers/chatgpt/capabilities/text-to-text.test.ts` | 文本对话（非流式 + 流式） | 2 | 否 |
| `test/providers/chatgpt/capabilities/text-to-image.test.ts` | 文生图（非流式/流式/任务） | 3 | 是 |
| `test/providers/chatgpt/capabilities/image-to-image.test.ts` | 图生图（非流式 + 流式） | 2 | 是 |
| `test/providers/chatgpt/capabilities/text-to-file.test.ts` | 文生文件（PPT/PSD） | 4 | 否 |
| `test/providers/chatgpt/capabilities/search.test.ts` | 搜索 | 1 | 否 |

---

## 1. 注册流程 — register.test.ts

| 测试 | 说明 | 超时 |
|------|------|------|
| 步骤 1: 创建临时邮箱 | TempMailHelper 创建邮箱地址 | - |
| 步骤 2: SDK 注册 | 完整注册流程：邮箱 → 注册 → 验证码 → 保存凭据 | 180s |
| 步骤 3: 邮件接收 | 验证临时邮箱能收到验证码邮件 | 120s |
| 创建多个不同地址的邮箱 | 每次生成不同地址和 JWT | - |
| 查收空收件箱 | 新邮箱收件箱为空 | - |
| 公开 API 查收邮件 | 无需 JWT 的公开接口 | - |
| 清空收件箱 | DELETE 操作不报错 | - |

凭据追加保存到 `test/.credentials.json`，按 provider 分组。

---

## 2. OAuth 登录 — oauth-login.test.ts

| 测试 | 说明 |
|------|------|
| 启动 OAuth 流程并返回授权 URL | 验证 authorizeUrl 包含 PKCE 参数 |
| 传入 emailHint 参数 | URL 包含 login_hint |
| 每次启动生成不同的 sessionId 和 PKCE | 唯一性验证 |
| 无效 sessionId 调用 finish 抛出错误 | OAuthLoginError |
| 缺少 code 的回调 URL 抛出错误 | OAuthLoginError |

**注意**：`finish()` 需要用户在浏览器中完成授权，无法自动化测试。

---

## 3. Token 刷新 — token-refresh.test.ts

依赖注册测试保存的凭据，无凭据时跳过。

| 测试 | 说明 | 依赖凭据 |
|------|------|----------|
| 使用 refresh_token 刷新 access_token | 换取新 accessToken | refreshToken |
| 批量刷新多个 token | refreshBatch 并发刷新 | refreshToken |
| 无效 refresh_token 返回失败 | success=false，不抛异常 | 无 |
| isTokenExpired 判断 token 过期状态 | 构造过期/未过期 JWT | accessToken |
| getTokenEmail 从 token 提取 email | 解析 JWT payload | accessToken |
| refreshIfExpired 智能刷新 | 未过期返回原 token | accessToken + refreshToken |

---

## 4. 账号管理 — account.test.ts

| 测试 | 说明 | 超时 |
|------|------|------|
| 获取账号状态 | getAccountStatus → valid/email/planType/quota | 30s |
| 健康检查 | healthCheck → boolean | 30s |
| 获取用户信息 | getUserInfo → email/type | 30s |
| 列出模型 | listModels → 模型列表 | 30s |

---

## 5. Text-to-Text — text-to-text.test.ts

| 测试 | 说明 | 超时 |
|------|------|------|
| 非流式文本对话 | textToText.complete → 完整回复 | 60s |
| 流式文本对话 | textToText.stream → 逐块 delta | 60s |

---

## 6. Text-to-Image — text-to-image.test.ts

**需要付费账号（Plus/Pro/Team）**，免费账号自动跳过。

| 测试 | 说明 | 超时 |
|------|------|------|
| 生成图片（非流式） | textToImage.generate → b64Json/url | 120s |
| 流式生成图片 | textToImage.generateStream → progress + result 事件 | 120s |
| 提交图片生成任务 | textToImage.submit → TaskHandle → wait | 180s |

---

## 7. Image-to-Image — image-to-image.test.ts

**需要付费账号 + 源图片**，免费账号自动跳过。

| 测试 | 说明 | 超时 |
|------|------|------|
| 编辑图片（非流式） | imageToImage.edit → 修改后的图片 | 120s |
| 流式编辑图片 | imageToImage.editStream → progress + result 事件 | 120s |

源图片在 beforeAll 中通过 textToImage.generate 自动生成。

---

## 8. Text-to-File — text-to-file.test.ts

免费账户和付费账户均可使用。PPT 和 PSD 生成通过 Sandbox 执行路径完成，无需付费。PSD 额外需要源图片。

| 测试 | 说明 | 超时 |
|------|------|------|
| 生成 PPT 文件 | textToFile.generate → .pptx + .zip | 180s |
| 生成 PSD 文件（需要源图片） | textToFile.generate → .psd + .zip | 180s |
| PSD 不提供图片应抛出错误 | 参数校验 | 30s |
| 流式生成 PPT 文件 | textToFile.generateStream → progress + result | 180s |

---

## 9. 搜索 — search.test.ts

| 测试 | 说明 | 超时 |
|------|------|------|
| 执行搜索 | api.search → answer + sources | 120s |

---

## 付费账号检测

图片和文件相关测试在 beforeAll 中检查账号类型：

```typescript
function isPaidAccount(status: { planType?: string }): boolean {
  return status.planType === 'plus' || status.planType === 'pro' || status.planType === 'team'
}

// beforeAll 中
const status = await provider.getAccountStatus()
isPaid = isPaidAccount(status)

// 测试中
if (!isPaid) {
  console.log('[Text-to-Image] 免费账号不支持图片生成，跳过')
  return
}
```


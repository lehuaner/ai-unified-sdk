# Changelog

## v0.3.4 (2026-08-05)

### 新特性

- **ChatGPT 生图 SSE 流中断自动恢复**：`ChatGPTImageGeneration.generateStream` 的 SSE 消费循环外层包裹 try-catch，捕获网络中断类错误（`terminated` / `UND_ERR_ABORTED` / `ECONNRESET` / `fetch failed` / `ETIMEDOUT` / `AbortError` 等）。当捕获到这类错误时：
  - 若已提取到 `conversationId`，不抛错，转而 yield 一个 `stage: 'recovering'` 的 progress 事件，并调用 `resolveImageUrls` 走轮询恢复图片结果（与正常流程的轮询逻辑一致）。
  - 轮询成功 → 继续走 `polling` → `polling-done` → `downloading` → `downloaded` → `result` 流程返回图片。
  - 轮询也失败或无 `conversationId` → 才走原有 fallback（返回文本）或抛错。
  - 设计依据：SSE 流中断不等于生成失败，ChatGPT 后端可能已完成生成，只要拿到 `conversationId` 就能通过轮询 conversation 恢复图片结果。

### 重构

- 抽取 `pollDownloadAndYield` / `yieldFallbackResult` 私有 async generator 方法，统一正常路径与中断恢复路径的轮询+下载+result 流程，消除重复代码。
- 新增 `isStreamInterruption(error)` 辅助函数，识别 undici / node fetch / 系统级网络中断错误。

## v0.3.2 (2026-08-04)

### ⚠️ Breaking Changes

- **ChatGPT 图片轮询/解析改为流式 generator**：`pollImageResults` 与 `resolveImageUrls`（`src/providers/chatgpt/api-image.ts`）由返回 `Promise` 改为 `AsyncGenerator`，每次轮询循环 yield 一个进度事件（含已耗时、第几次尝试、当前累积的 fileIds/sedimentIds），轮询结束后 `resolveImageUrls` 额外 yield 一个 `kind: 'urls'` 事件。`IChatGPTApiClient` 接口签名与 `api.ts` 委托方法同步更新；所有调用方（`image-generation.ts`）已适配。

### 新特性

- **ChatGPT 生图全流程 progress 事件**：`ChatGPTImageGeneration.generateStream` 在整个生成过程中持续 yield `progress` 事件，而非只在开头 yield 一次。覆盖阶段：`starting`（上传图片 + 准备会话）→ `responding`（透传 `iterConversationPayloads` 的 `conversation.progress` 事件）→ `polling-start` → `polling`/`polling-done`（每次轮询循环）→ `downloading` → `downloaded`。每个 progress 事件带 `elapsed`（从 `generateStream` 开始计的毫秒数）与 `detail`（阶段特有明细）。
- **`CapabilityProcessEvent` 扩展**：`progress` 事件新增可选 `elapsed?: number` 与 `detail?: Record<string, unknown>` 字段，增量补充，不破坏现有 `generating` 事件。

### 重构

- `image-generation.ts` 改用 `iterConversationPayloads` 消费 SSE 流，透传 `responding` 事件，并保留原有 ID/文本提取逻辑（防御性递归提取 + 状态合并）。

## v0.3.1 (2026-07-31)

### 修复

- **CJS 类型声明（TS1479）**：修复 `moduleResolution: node16/nodenext` 下 CJS TypeScript 消费者导入时报 `TS1479`（ESM 声明文件无法 `require`）。`exports` 改为按 `import`/`require` 条件嵌套 `types`，CJS 构建（`dist-cjs`）同步输出 `.d.ts` 声明，与运行时模块格式一致。

## v0.3.0 (2026-07-31)

### ⚠️ Breaking Changes

- **移除 ChatGPT 密码登录**：删除 `password-login` 公开认证能力。依赖密码登录的调用方需迁移到 platform 体系的 `otpLogin`（验证码免密登录）或 `oauthLogin`。

### 新特性

- **ChatGPT platform 验证码登录（passwordless_otp）**：新增 `ChatGPTOtpLogin`，流程对齐最新抓包（authorize → password 页建立 passwordless 会话 → passwordless/send-otp 发码 → email-otp/validate 校验 → oauth/token 兑换 token 三件套），返回 access/refresh/id token。
- **ChatGPT platform 注册重写**：重写平台注册流程，新增 Sentinel / Turnstile 令牌求解，对齐最新抓包。

### 重构

- 主分支仅保留 platform 注册，移除 chatgpt 网页端注册路径。

### 发布工程 / 质量

- 发布前清理 `dist`（`build` 与 `prepublishOnly` 先删除再编译），避免 `tsc` 残留已删除文件的旧产物。
- debug 日志脱敏：不再打印完整 cookie 值（OTP 与 auth-base 的 `logCookieSnapshot` 改为仅输出 cookie 名称），降低凭证泄露风险。
- `.gitignore` 忽略 `*.log`，避免临时测试日志被提交。
- 测试：登录 e2e 补充凭证保存；OTP 登录 e2e 与临时邮箱 helper（lehuan / tempmail.lol / temp-mail.io）统一抽象。

## v0.1.0 (2026-07-19)

### 发布前修复

- **中间件**: `withPipeline.generateStream` 的 `request:end` 事件移到 finally 块，确保异常时也触发
- **错误系统**: 提取 `AuthErrorType` 独立类型，消除 `AuthenticationError` 中的重复类型定义
- **请求上下文**: `traceId`/`requestId` 使用同一计数器值，保证 ID 连续性
- **导出精简**: 内部 captcha 工具函数（`hexEncode`/`xorHexEncode`/`genVerifyFp`/`genLogId`/`delay` 等）移至 `ai-sdk/captcha` 子路径，主入口只保留核心类
- **架构文档**: 重写 `sdk-architecture.md`，同步实际代码结构

### 基础设施改进

- **HttpClient 代理重构**: 从 `setGlobalDispatcher` 改为 per-request dispatcher，避免全局污染（PR #?）
- **Provider 工厂校验**: 各工厂函数添加运行时配置校验，配置无效时抛出清晰的 `INVALID_CONFIG` 错误
- **下载工具通用化**: `downloadFile`/`downloadFiles` 的 provider 字段可配置，不再硬编码为 `bytedance`

## v0.1.0-beta (2025-06-14)

### ChatGPT Provider — 首次完成

- **核心 API 客户端**: HttpClient 封装、Cookie 管理、代理/重试/超时、PoW 验证、SSE 流式对话、模型列表、账号信息
- **图片能力**: Azure Blob 三步上传、图片生成 SSE 流、轮询图片结果、图片 URL 解析、并行下载去重
- **文件能力**: 付费账户 PSD/PPT 导出、免费账户 Sandbox 文件生成、产物轮询与下载
- **搜索能力**: 搜索对话、轮询稳定结果
- **认证模块**: 注册、密码登录、OTP 验证码登录、OAuth 登录、Token 刷新
- **协议适配**: OpenAI Chat Completion、Image Generations、Image Edit、Models、Responses API、Anthropic Messages 兼容协议
- **测试覆盖**: 16 个测试文件覆盖能力、认证、协议、常量和正则

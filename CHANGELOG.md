# Changelog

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

#### 核心 API 客户端 (`api.ts`)
- 基于 `HttpClient` 封装的 ChatGPT Web 后端 API 客户端，支持 Cookie 自动管理、代理、重试、超时三层控制
- 完整实现请求/响应日志脱敏（Authorization、Cookie）
- PoW (Proof of Work) 验证支持 — `bootstrap()` 预热首页提取 PoW 脚本，`getChatRequirements()` 获取 Sentinel Token
- SSE 流式对话 — `streamConversation()` 通用对话流接口
- `listModels()` 模型列表获取
- `getUserInfo()` 账号信息获取（含 image_gen 额度解析）
- 图片能力 —
  - `uploadImage()` Azure Blob 三步上传（创建→上传→确认）
  - `prepareImageConversation()` / `startImageGeneration()` 图片生成 SSE 流
  - `pollImageResults()` 轮询图片结果（含超时和 `TaskCompletedNoResultError`）
  - `resolveImageUrls()` / `getFileDownloadUrl()` / `getAttachmentDownloadUrl()` 文件 URL 解析
  - `downloadImageBytes()` 并行图片下载去重
  - `streamPictureConversation()` 流式图片对话（含参考图上传）
- 可编辑文件能力 —
  - `exportEditableFile()` 付费账户 PSD/PPT 导出（`metadata.attachments` 路径）
  - `generateSandboxFile()` 免费账户 Sandbox 文件生成（SSE 流 + 轮询）
  - `waitEditableOutputArtifacts()` 产物轮询
  - `pollSandboxPaths()` / `downloadSandboxFile()` Sandbox 路径提取与下载
  - 可编辑文件 SSE 事件解析（v1 delta 编码、execution_output、assistant text）
- 搜索能力 —
  - `search()` 搜索对话（`force_use_search`），轮询稳定结果（连续一致两次即返回）

#### Generative AI 能力 (`capabilities/`)
- **text-to-text** — 基于 OpenAI v1 Chat Complete 协议的流式文生文
- **text-to-image** — 基于 OpenAI v1 Image Generations 协议的流式文生图，含 submit() 任务式调用
- **image-to-image** — 基于 OpenAI v1 Image Edit 协议的流式图生图，含 submit() 任务式调用
- **text-to-file** — Sandbox 路径的 PSD/PPT 文件生成，含流式进度事件
- **conversation** — 完整多轮对话管理（消息历史维护、流式/非流式）

#### 认证模块 (`auth/`)
- `register` — 注册能力
- `password-login` — 密码登录
- `otp-login` — OTP 验证码登录
- `oauth-login` — OAuth 登录
- `token-refresh` — Token 刷新

#### 协议适配 (`protocol/`)
- `openai-v1-chat-complete` — OpenAI Chat Completion 兼容协议
- `openai-v1-image-generations` — OpenAI Image Generations 兼容协议
- `openai-v1-image-edit` — OpenAI Image Edit 兼容协议
- `openai-v1-models` — 模型列表协议
- `openai-v1-response` — Responses API 协议
- `anthropic-v1-messages` — Anthropic Messages 兼容协议
- `conversation` — ChatGPT Web 原生对话协议
- `error-response` — 错误响应处理
- `chat-completion-cache` — Chat Completion 缓存

#### 工具函数
- **正则表达式工具** — conversation_id 提取、file-service/sediment ID 提取、sandbox 路径提取、内容政策违规检测、Token 失效/TLS/超时/HTTP2 错误检测、图片模型判断
- **类型定义** — Provider 配置、Fingerprint、Sentinel Token、图片上传、对话事件、任务、账号信息、可编辑文件产物、Sandbox 文件、搜索结果、Codex 响应等完整类型
- **常量定义** — 超时分层（15s/30s/60s/150s）、客户端版本、User-Agent、浏览器指纹、图片轮询参数、搜索参数、可编辑文件参数、MIME 类型、内容政策关键词、提示词模板

#### 测试覆盖 (`test/providers/chatgpt/`)
- `capabilities/text-to-text.test.ts` — 文生文能力测试
- `capabilities/text-to-image.test.ts` — 文生图能力测试
- `capabilities/image-to-image.test.ts` — 图生图能力测试
- `capabilities/text-to-file.test.ts` — 文生文件能力测试
- `capabilities/search.test.ts` — 搜索能力测试
- `capabilities/concurrent-image.test.ts` — 并发生图测试
- `capabilities/account.test.ts` — 账号功能测试
- `capabilities/sensitivity.test.ts` — 敏感性检测测试
- `auth/password-login.test.ts` — 密码登录测试
- `auth/oauth-login.test.ts` — OAuth 登录测试
- `auth/otp-login.test.ts` — OTP 登录测试
- `auth/register.test.ts` — 注册测试
- `auth/token-refresh.test.ts` — Token 刷新测试
- `protocol/conversation.test.ts` — 对话协议测试
- `constants.test.ts` — 常量测试
- `regex.test.ts` — 正则测试

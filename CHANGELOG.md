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

- **核心 API 客户端**: HttpClient 封装、Cookie 管理、代理/重试/超时、PoW 验证、SSE 流式对话、模型列表、账号信息
- **图片能力**: Azure Blob 三步上传、图片生成 SSE 流、轮询图片结果、图片 URL 解析、并行下载去重
- **文件能力**: 付费账户 PSD/PPT 导出、免费账户 Sandbox 文件生成、产物轮询与下载
- **搜索能力**: 搜索对话、轮询稳定结果
- **认证模块**: 注册、密码登录、OTP 验证码登录、OAuth 登录、Token 刷新
- **协议适配**: OpenAI Chat Completion、Image Generations、Image Edit、Models、Responses API、Anthropic Messages 兼容协议
- **测试覆盖**: 16 个测试文件覆盖能力、认证、协议、常量和正则

# 测试文档

## 目录结构

```
docs/testing/
└── index.md              ← 本文件，总览与快速入口
```

> 详细的测试编写指南（含环境变量配置、凭据管理、Mock 规范、代码模板等）请参阅 [开发指南 - 测试编写](../dev/test-guide.md)。

## 测试层级

| 层级 | 是否需要网络 | 是否需要环境变量 | 说明 |
|------|-------------|-----------------|------|
| 单元测试 | 否 | 否 | 纯逻辑验证，始终执行 |
| 集成测试 | 是 | 是 | 依赖网络和外部服务，无环境变量自动跳过 |
| E2E 测试 | 是 | 是 | 完整用户场景，串联多个集成测试 |

## 快速命令

```bash
# 全部测试
npm test

# 按层级运行
npx vitest run test/core test/utils test/sdk.test.ts test/providers/chatgpt/constants.test.ts test/providers/chatgpt/regex.test.ts test/providers/chatgpt/protocol   # 单元
npx vitest run test/providers/chatgpt/auth test/providers/chatgpt/capabilities   # 集成

# 按文件运行
npx vitest run test/providers/chatgpt/auth/register.test.ts

# 类型检查
npm run lint
```

## 用例统计

| 层级 | 模块 | 用例数 |
|------|------|--------|
| 单元 | Core（config/context/emitter/errors/sdk 主类） | ~25 |
| 单元 | Utils（base64/concurrency/download/file/pkce/retry） | ~22 |
| 单元 | ChatGPT 纯逻辑（constants/regex/protocol） | ~22 |
| 集成 | ChatGPT 认证（注册/OAuth/密码/OTP/Token 刷新） | ~30 |
| 集成 | ChatGPT 能力（账号/对话/图片/文件/搜索） | ~16 |
| 集成 | RunningHub 能力 | ~15 |
| 集成 | 其他（浏览器池等） | ~6 |
| **合计** | | **~136** |

> 实际用例数随代码变更动态增减。运行 `npx vitest run` 查看最新精确统计。
> 缺少环境变量时集成测试自动跳过，不影响单元测试结果。

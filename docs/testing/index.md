# 测试文档

## 目录结构

```
docs/testing/
├── index.md              ← 本文件，总览与快速入口
├── setup.md              ← 准备工作：环境变量、凭据管理、临时邮箱、代理
├── unit/
│   ├── core.md           ← Core 模块单元测试
│   ├── utils.md          ← Utils 模块单元测试
│   ├── chatgpt.md        ← ChatGPT Provider 单元测试
│   └── sdk.md            ← SDK 主类单元测试
├── integration/
│   └── chatgpt.md        ← ChatGPT Provider 集成测试
└── e2e/
    └── chatgpt.md        ← ChatGPT Provider E2E 测试
```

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
| 单元 | Core | 15 |
| 单元 | Utils | 18 |
| 单元 | ChatGPT 纯逻辑 | 22 |
| 单元 | SDK 主类 | 6 |
| 集成 | ChatGPT 注册 | 7 |
| 集成 | ChatGPT OAuth 登录 | 5 |
| 集成 | ChatGPT Token 刷新 | 6 |
| 集成 | ChatGPT 账号管理 | 4 |
| 集成 | ChatGPT Text-to-Text | 2 |
| 集成 | ChatGPT Text-to-Image | 3 |
| 集成 | ChatGPT Image-to-Image | 2 |
| 集成 | ChatGPT Text-to-File | 4 |
| 集成 | ChatGPT 搜索 | 1 |
| **合计** | | **95** |

# AI Unified SDK

[![NPM Version](https://img.shields.io/npm/v/ai-unified-sdk)](https://www.npmjs.com/package/ai-unified-sdk)
[![License](https://img.shields.io/npm/l/ai-unified-sdk)](https://github.com/lehuaner/ai-unified-sdk/blob/main/LICENSE)
[![GitHub](https://img.shields.io/badge/GitHub-lehuaner%2Fai--unified--sdk-blue)](https://github.com/lehuaner/ai-unified-sdk)

多厂商 AI 能力聚合 SDK，统一封装 ChatGPT、RunningHub 的对话、图片/视频/音频生成、文件生成等能力，提供一致的开发体验。

## 安装

```bash
npm install ai-unified-sdk
```

浏览器自动化功能需要额外安装：

```bash
npm install puppeteer-core
```

## 快速开始

```typescript
import { AISDK } from 'ai-unified-sdk'

const sdk = new AISDK({
  providers: {
    chatgpt: { accessToken: 'your-token' },
    runninghub: { apiKey: 'your-api-key' },
  },
})

// 统一能力：指定 Provider
const result = await sdk.imageGeneration.generate({
  prompt: '一只可爱的猫咪',
  provider: 'runninghub',
})
```

## 文档

- [SDK 使用文档](https://github.com/lehuaner/ai-unified-sdk/blob/main/docs/index.md)
- [ChatGPT Provider 指南](https://github.com/lehuaner/ai-unified-sdk/blob/main/docs/chatgpt.md)
- [RunningHub Provider 指南](https://github.com/lehuaner/ai-unified-sdk/blob/main/docs/runninghub.md)
- [新增 Provider 指南](https://github.com/lehuaner/ai-unified-sdk/blob/main/docs/dev/new-provider-guide.md)
- [测试文档](https://github.com/lehuaner/ai-unified-sdk/blob/main/docs/testing/index.md)

## 支持的能力

| Provider | 对话 | 图片 | 视频 | 音频 | 文件 | 3D | 歌词 | 认证方式 |
|----------|:----:|:----:|:----:|:----:|:----:|:--:|:----:|---------|
| ChatGPT | ✅ | ✅ | - | - | ✅ | - | - | Access Token / OAuth / 密码 / OTP |
| RunningHub | - | ✅ | ✅ | ✅ | - | ✅ | ✅ | API Key / 密码登录 |

## 资源管理

```typescript
// 关闭 SDK 持有的所有资源
await sdk.close()
```

## 许可证

[MIT](LICENSE)

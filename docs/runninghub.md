# RunningHub Provider

RunningHub 是一个云端 AI 创作平台，提供 126+ 标准模型 API（图生视频、文生图、文生音乐等）、ComfyUI 工作流和 AI 应用服务。

## 快速开始

```typescript
import { AISDK } from 'ai-unified-sdk'

const sdk = new AISDK({
  providers: {
    runninghub: {
      apiKey: process.env.RUNNINGHUB_API_KEY,
      environment: 'development', // 开发环境输出详细日志
    },
  },
})

const rh = sdk.runninghub

// 查询账户余额
const account = await rh.account.getInfo()
console.log(`RH 币余额: ${account.remainCoins}`)
```

## 认证配置

### 获取 API Key

1. 访问 https://www.runninghub.cn 注册账号
2. 进入「账户设置」→「API Key」
3. 创建新的 API Key

### 环境变量

```bash
RUNNINGHUB_API_KEY=your_api_key_here
```

### 密码登录

SDK 支持通过手机号/邮箱+密码直接登录，自动获取 Token 和 API Key。

#### CN 版（手机号）

```typescript
import { RHPasswordLogin } from 'ai-unified-sdk/providers/runninghub'

const login = new RHPasswordLogin({ region: 'cn' })

const result = await login.login({
  mobile: 'your_mobile',  // 中国手机号，无需 +86 前缀
  password: 'your_password',
})

// 登录成功，直接获得 API Key
console.log(result.apiKey)      // API Key，可直接用于后续 API 调用
console.log(result.accessToken) // JWT Token
```

#### 国际版（邮箱）

```typescript
const login = new RHPasswordLogin({ region: 'abroad' })

const result = await login.login({
  email: 'user@gmail.com',
  password: 'your_password',
})

console.log(result.apiKey) // API Key
```

#### 返回值

```typescript
interface RHPasswordLoginResult {
  apiKey: string        // API Key（登录后自动获取）
  accessToken: string   // JWT 访问令牌
  refreshToken: string  // JWT 刷新令牌
  expiresIn: number     // 过期时间（毫秒）
  identify: string      // 用户标识
  firstLogin: boolean   // 是否首次登录
}
```

> **注意**：`region` 决定使用哪个平台（`cn` = runninghub.cn，`abroad` = runninghub.ai），两种平台的账号体系独立。

## 标准模型 API

### 列出所有模型

```typescript
const models = rh.listModels()
console.log(`共 ${Object.keys(models).length} 个模型`)

// 按类别查看
const byCategory = rh.listModelsByCategory()
console.log(byCategory['vidu']) // Vidu 系列模型
```

### 图生视频

```typescript
const task = await rh.model.run('vidu-i2v-q2-pro', {
  prompt: '人物微笑，微风吹动头发',
  imageUrl: 'https://example.com/image.jpg',
  duration: 5,
  resolution: '1080p',
})

// 等待完成
const result = await rh.model.waitForTask(task.taskId)
console.log(result.results) // 下载链接
```

### 文生图

```typescript
const task = await rh.model.run('rhart-x-official-t2i', {
  prompt: '一只可爱的猫咪在花园里',
  aspectRatio: '1:1',
})

const result = await rh.model.waitForTask(task.taskId)
```

### 文生音乐

```typescript
const task = await rh.model.run('suno-single-v5', {
  title: 'My Song',
  description: '一首轻快的电子音乐',
  make_instrumental: true,
})

const result = await rh.model.waitForTask(task.taskId)
```

## SDK 能力接口

### TextToVideo

```typescript
const result = await rh.textToVideo.generate({
  prompt: '一只猫在草地上奔跑',
  model: 'omni-t2v-s-pro',
  duration: 8,
})

// 流式
for await (const event of rh.textToVideo.generateStream({
  prompt: '日落时分的海边',
})) {
  if (event.type === 'progress') {
    console.log(`${event.stage}: ${event.progress}%`)
  }
  if (event.type === 'result') {
    console.log(event.data.videos)
  }
}
```

### ImageToVideo

```typescript
const result = await rh.imageToVideo.generate({
  prompt: '人物微笑',
  images: [{ data: 'https://example.com/photo.jpg', mimeType: 'image/jpeg' }],
  model: 'kling-i2v-o3-pro',
})
```

### TextToImage

```typescript
const task = await rh.textToImage.submit({
  prompt: '赛博朋克风格的城市夜景',
  model: 'rhart-x-official-t2i',
  size: '1024x1024',
})

const result = await task.wait()
console.log(result.images)
```

## ComfyUI 工作流

### 运行工作流

```typescript
const task = await rh.comfyui.run({
  workflowId: 'your_workflow_id',
  nodeInfoList: [
    { nodeId: '6', fieldName: 'image', fieldValue: 'https://example.com/img.jpg' },
  ],
  instanceType: 'default',
})

// 等待完成
const result = await rh.model.waitForTask(task.taskId)
```

### 获取工作流 JSON

```typescript
const workflow = await rh.comfyui.getWorkflowJson('workflow_id')
console.log(JSON.parse(workflow.prompt))
```

## AI 应用

### 运行 AI 应用

```typescript
const task = await rh.aiApp.run({
  appId: 'your_app_id',
  nodeInfoList: [
    { nodeId: '67', fieldName: 'image', fieldValue: 'https://example.com/img.jpg' },
  ],
  instanceType: 'default',
})
```

### 获取 API 调用示例

```typescript
const demo = await rh.aiApp.demo('your_app_id')
console.log(demo.nodeInfoList)
```

## 账户管理

```typescript
// 账户信息
const info = await rh.account.getInfo()
console.log(`余额: ${info.remainCoins} RH, 运行中: ${info.currentTaskCounts}`)

// API Key 列表
const keys = await rh.account.getApiKeys()

// 队列状态
const queue = await rh.account.getQueueStatus()
console.log(`运行中: ${queue.runningCount}, 排队中: ${queue.queuedCount}`)
```

## 文件上传

```typescript
const fs = require('fs')
const fileBuffer = fs.readFileSync('photo.jpg')

const result = await rh.upload.upload('photo.jpg', fileBuffer, 'image/jpeg')
console.log(result.downloadUrl)
```

## LoRA 上传

```typescript
const fileBuffer = fs.readFileSync('my-lora.safetensors')
const result = await rh.lora.upload('my-lora.safetensors', fileBuffer)
console.log(`fileName: ${result.fileName}`)
// 在 ComfyUI 中使用 RHLoraLoader 节点引用 fileName
```

## 搜索与浏览

```typescript
// 搜索工作流
const searchResult = await rh.search.search({
  keyword: '文生图',
  page: 1,
  size: 10,
})

// 浏览模板
const templates = await rh.search.browse({
  sort: 'HOT',
  size: 20,
})
```

## Webhook 回调

```typescript
// 获取 Webhook 详情
const detail = await rh.webhook.getDetail(taskId)

// 重试 Webhook
await rh.webhook.retry(webhookId, 'https://your-callback-url.com/webhook')
```

## 日志配置

```typescript
const sdk = new AISDK({
  providers: {
    runninghub: {
      apiKey: 'your_key',
      environment: 'development', // 开发环境：完整日志
      // environment: 'production', // 生产环境：精简日志（过滤敏感信息）
      logLevel: 'debug', // 可选: debug | info | warn | error | silent
    },
  },
})
```

### 日志级别说明

| 级别 | 说明 | 环境 |
|------|------|------|
| `debug` | API 请求/响应详情、WebSocket 消息 | 开发环境 |
| `info` | 操作完成、任务创建/成功 | 开发/生产 |
| `warn` | 重试、降级、Cookie 过期 | 开发/生产 |
| `error` | 请求失败、任务失败 | 开发/生产 |

### 生产环境日志优化

- 过滤 `conversation` 对象（仅显示 keys）
- 精简 meta 信息
- 默认 `warn` 级别

## 支持的模型类别

| 类别 | 数量 | 说明 |
|------|------|------|
| `image-to-video` | ~40 | 图生视频（Vidu/可灵/海螺等） |
| `start-end-frame` | ~8 | 首尾帧生视频 |
| `reference-to-video` | ~10 | 参考生视频 |
| `text-to-video` | ~5 | 文生视频 |
| `text-to-image` | ~40 | 文生图（Seedream/悠船/FLUX等） |
| `image-to-image` | ~5 | 图生图 |
| `text-to-audio` | ~10 | 文生音频/TTS（MiniMax等） |
| `text-to-music` | ~6 | 文生音乐（Suno等） |

## 错误处理

```typescript
import { AISDKError, NetworkError } from 'ai-unified-sdk'

try {
  await rh.model.run('vidu-i2v-q2-pro', { prompt: 'test' })
} catch (error) {
  if (error instanceof NetworkError) {
    console.log(`网络错误 (可重试: ${error.retryable})`)
  } else if (error instanceof AISDKError) {
    console.log(`SDK 错误: ${error.code}`)
  }
}
```

## 下载策略

RunningHub Provider 的下载策略：

1. **无需认证的文件** → 返回 URL，调用者自行下载
2. **需要认证的小文件** → 返回 base64 编码内容
3. **需要认证的大文件** → 返回 URL + 认证 Headers

```typescript
// 通过 client.downloadFile() 获取文件
const { buffer, requiresAuth, authHeaders } = await rh.client.downloadFile(resultUrl)
```

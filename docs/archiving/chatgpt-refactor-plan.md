# ChatGPT 能力导出重构方案与验收标准

## 1. 问题诊断

### 1.1 现状概览

ChatGPT 后端只有一个统一的对话入口（`/backend-api/f/conversation`），输入是文本+图片+文件，输出也是文本+图片+文件。但当前 SDK 把这个同源能力按输出类型强行拆成了 6 个互不兼容的能力：

| 能力 | 底层调用 | 输入 | 输出 |
|------|----------|------|------|
| `text-to-text` | `streamConversation` | 纯文本 | 纯文本流 |
| `conversation` | `streamConversation` | 文本（声明了 images 但未使用） | 纯文本 |
| `text-to-image` | `streamPictureConversation` | 纯文本 | 仅图片 |
| `image-to-image` | `streamPictureConversation` | 文本+图片 | 仅图片 |
| `text-to-file` | `generateSandboxFile` | 文本+图片 | 仅文件 |
| `search` | `/backend-api/f/conversation`（带 `force_use_search`） | 纯文本 | 纯文本 + 空的 sources |

搜索与其他 5 个能力的底层入口完全相同，只是在 payload 中多了 `system_hints: ['search']` 和 `force_use_search: true` 两个标志位。

### 1.2 具体问题清单

**问题 1：`text-to-text` 与 `conversation` 完全冗余**

两者都调用 `streamChatCompletion` → `streamConversation`，走完全相同的链路。`conversation` 只多了内存中的会话管理（`Map<string, messages>`）。`text-to-text` 本质上是 `conversation` 的子集。

**问题 2：`text-to-image` 与 `image-to-image` 完全冗余**

两者都调用 `streamPictureConversation`。唯一区别是 `image-to-image` 传了 reference images。`text-to-image` 就是 `image-to-image` 传空数组的情况。

**问题 3：`conversation` 声明了图片输入但完全忽略**

`ConversationRequest` 定义了 `images?: ImageInput[]`，但 `ConversationImpl.buildMessages()` 只处理 `systemPrompt` 和 `message` 字符串，图片字段被完全丢弃：

```typescript
// conversation.ts buildMessages — images 参数被忽略
private buildMessages(req: ConversationRequest): Array<{ role; content: string }> {
  const messages = []
  if (req.systemPrompt) messages.push({ role: 'system', content: req.systemPrompt })
  messages.push({ role: 'user', content: req.message })  // 只有文本
  return messages
}
```

**问题 4：`text-to-text` 根本不支持图片输入**

`ChatMessage` 的 `content` 是 `string` 类型，无法携带图片。但 ChatGPT 的对话 API 完全支持多模态输入。

**问题 5：输出被强制单一化，无法表达混合输出**

ChatGPT 单次对话可以同时返回文本+图片+文件（例如"分析这张图并做个 PPT"），但当前每个能力只能返回一种类型。`text-to-text` 只有 `TextDeltaEvent`，`text-to-image` 只有 `ImageItem[]`，`text-to-file` 只有 `FileItem[]`，`conversation` 只有 `content: string`。

**问题 6：图片和文件的区分是人为的**

`ImageItem`（b64Json/url）和 `FileItem`（Buffer）本质上是同一种东西——图片就是 MIME 为 `image/*` 的文件。更严重的是，`text-to-image` 的超时回退把 JSON 文本 base64 编码后当作"图片"返回，语义完全错误：

```typescript
// openai-v1-image-generations.ts — 把文本伪装成图片
const images: ImageItem[] = [{
  b64Json: Buffer.from(fallbackText, 'utf-8').toString('base64'),  // 文本不是图片
  revisedPrompt: `[轮询超时回退] conversation_${error.conversationId}`,
}]
```

而 `text-to-file` 的同样场景却正确地返回了 `.json` 文件。

**问题 7：回退逻辑重复且不一致**

相同的轮询超时/任务完成无结果回退模式，在 4 个 protocol 文件中各写了一遍，且处理方式不统一（图片能力返回伪图片，文件能力返回真文件）。

**问题 8：不支持任意文件输入**

ChatGPT 支持上传 PDF、CSV、文档等任意文件，但 SDK 只暴露了 `ImageInput`，没有通用的文件上传输入。

**问题 9：搜索能力与对话同源却被拆成独立能力**

搜索的底层入口是 `/backend-api/f/conversation/prepare` + `/backend-api/f/conversation`，与普通对话完全相同。唯一的差异是 payload 中多了 `system_hints: ['search']` 和 `force_use_search: true`。但 SDK 把它拆成了一个独立的能力，拥有自己的 `api-search.ts`、独立的轮询逻辑、独立的 `SearchResult` 类型。

**问题 10：搜索结果 sources 永远为空**

`SearchResult.sources` 始终返回 `[]`。ChatGPT 的 conversation 数据里包含搜索引用的 URL（在 `metadata` 或 `content.parts` 中），但 `api-search.ts` 完全没有解析这些来源信息：

```typescript
// api-search.ts — sources 硬编码为空数组
return {
  conversationId,
  status: 'finished_successfully',
  answer,
  sources: [],  // 永远为空
  assistantMessageId: lastMsg.id,
  createTime: lastMsg.createTime,
}
```

**问题 11：搜索不流式，且稳定性判定逻辑脆弱**

搜索把 SSE 流"消费完就丢弃"（只用来提取 `conversation_id`），然后改用 `getConversation` 轮询 + 稳定性判定（连续两次轮询结果相同）来拿结果。如果模型输出中间停顿一下恰好相同就会误判，或者模型一直在补充内容就会一直不满足条件直到超时。用户无法看到搜索过程的实时输出。

### 1.3 问题根因

根因在于能力划分维度选错了。当前按"输出类型"划分能力（文本/图片/文件），但 ChatGPT 的输入输出是同源的——一次对话可以混合返回多种类型。正确的划分维度应该是"交互模式"：一次性请求 vs 流式对话 vs 异步任务。

对比 RunningHub Provider，它用 `RHBaseCapability` + `RHCapabilitySpec` 把 19 个能力的公共逻辑收敛到基类中，每个子类只提供 `category` + `buildParams` + `mapResult` 三个差异点。ChatGPT 的 6 个能力连后端入口都一样，却连基类都没有，各写各的。

---

## 2. 重构目标

### 2.1 核心目标

将 6 个割裂的能力直接替换为 1 个统一的对话能力，输入支持文本+图片+文件，输出支持文本+图片+文件+搜索来源的混合流。删除旧的 5 个能力文件和 search 独立实现，不做兼容层。

### 2.2 设计原则

1. **同源同口**：一个入口对应一个后端，不按输出类型拆分
2. **多模态输入**：统一的消息结构，支持文本、图片、文件混合输入
3. **混合输出流**：流式事件可以携带文本增量、图片、文件、搜索来源等多种类型
4. **直接替换**：删除旧能力文件，不做 deprecated 适配层，调用方直接迁移到新 API
5. **回退收敛**：超时/无结果的回退逻辑只写一遍，行为统一

### 2.3 非目标

- 不重构认证能力（register / oauthLogin / tokenRefresh）
- 不重构 RunningHub Provider（其 `RHBaseCapability` 模式已经良好）
- 不改变底层 HTTP/SSE 通信机制

---

## 3. 重构方案

### 3.1 新能力架构总览

```
ChatGPTProvider
├── chat (新 — 统一对话能力，替代以下全部)
│   ├── send()          — 一次性请求，返回完整响应
│   ├── sendStream()    — 流式请求，返回混合事件流
│   └── submit()        — 异步任务，返回 TaskHandle
│
│  （以下全部删除）
├── ✗ textToText
├── ✗ textToImage
├── ✗ imageToImage
├── ✗ textToFile
├── ✗ conversation
└── ✗ search (api-search.ts)
```

### 3.2 统一消息结构

新增 `MessagePart` 联合类型，替代当前 `ChatMessage.content: string` 的限制：

```typescript
// src/capabilities/shared.ts (修改)

/** 文本消息部分 */
export interface TextPart {
  type: 'text'
  text: string
}

/** 图片消息部分 */
export interface ImagePart {
  type: 'image'
  mimeType: string
  data: Buffer | ArrayBuffer | string  // Buffer / ArrayBuffer / Base64 / data URI
}

/** 文件消息部分 */
export interface FilePart {
  type: 'file'
  mimeType: string
  data: Buffer | ArrayBuffer | string
  filename?: string
}

/** 消息内容部分联合类型 */
export type MessagePart = TextPart | ImagePart | FilePart

/** 统一聊天消息 */
export interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string | MessagePart[]
}
```

`ChatMessage.content` 既接受 `string`（纯文本场景），也接受 `MessagePart[]`（多模态场景）。当 `content` 是字符串时，等价于 `[{ type: 'text', text: content }]`。直接修改现有 `ChatMessage` 类型，不新建 `UnifiedChatMessage`。

### 3.3 统一输出事件

新增 `ChatStreamEvent` 联合类型，替代当前每个能力各自定义的事件：

```typescript
// src/capabilities/chat.ts (新增)

/** 文本增量事件 */
export interface ChatTextEvent {
  type: 'text'
  id: string
  delta: string
  finishReason: string | null
}

/** 图片输出事件 */
export interface ChatImageEvent {
  type: 'image'
  id: string
  index: number
  mimeType: string
  data: Buffer          // 统一用 Buffer，不再用 b64Json
  url?: string
}

/** 文件输出事件 */
export interface ChatFileEvent {
  type: 'file'
  id: string
  index: number
  filename: string
  mimeType: string
  data: Buffer
  size: number
}

/** 进度事件 */
export interface ChatProgressEvent {
  type: 'progress'
  stage: string
  message?: string
  conversationId?: string
  progress?: number
}

/** 完成事件 */
export interface ChatDoneEvent {
  type: 'done'
  conversationId: string
  usage?: TokenUsage
}

/** 搜索来源事件 */
export interface ChatSourceEvent {
  type: 'source'
  id: string
  title: string
  url: string
  snippet?: string
}

/** 统一对话流事件 */
export type ChatStreamEvent =
  | ChatTextEvent
  | ChatImageEvent
  | ChatFileEvent
  | ChatSourceEvent
  | ChatProgressEvent
  | ChatDoneEvent
```

### 3.4 统一请求/响应结构

```typescript
// src/capabilities/chat.ts (新增)

/** 统一对话请求 */
export interface ChatRequest {
  messages: ChatMessage[]
  model?: string
  systemPrompt?: string
  /** 期望的输出类型提示（不强制，仅用于引导模型） */
  expectOutput?: 'auto' | 'text' | 'image' | 'file'
  /** 文件类型提示（当 expectOutput 为 'file' 时使用） */
  fileType?: 'ppt' | 'psd' | 'docx' | 'xlsx' | 'pdf' | string
  /** 启用联网搜索 — 在 payload 中注入 system_hints: ['search'] + force_use_search: true */
  search?: boolean
  stream?: boolean
  timeoutMs?: number
}

/** 统一对话响应（非流式） */
export interface ChatResponse {
  id: string
  conversationId: string
  model: string
  /** 文本内容（如果有） */
  text: string
  /** 图片列表（如果有） */
  images: ChatImageEvent[]
  /** 文件列表（如果有） */
  files: ChatFileEvent[]
  /** 搜索来源列表（如果启用了 search） */
  sources: ChatSourceEvent[]
  usage?: TokenUsage
}
```

### 3.5 ChatCapability 接口

```typescript
// src/capabilities/chat.ts (新增)

/** 统一对话能力接口 */
export interface ChatCapability {
  /** 流式对话 — 返回混合事件流 */
  sendStream(req: ChatRequest): AsyncIterable<ChatStreamEvent>
  /** 一次性对话 — 收集所有事件返回完整响应 */
  send(req: ChatRequest): Promise<ChatResponse>
  /** 异步提交 — 返回可取消的任务句柄 */
  submit(req: ChatRequest): Promise<TaskHandle<ChatResponse>>
}
```

### 3.6 ChatImpl 实现结构

```typescript
// src/providers/chatgpt/capabilities/chat.ts (新增)

/** ChatGPT 统一对话能力实现 */
export class ChatImpl implements ChatCapability {
  private api: ChatGPTApiClient

  constructor(api: ChatGPTApiClient) {
    this.api = api
  }

  async *sendStream(req: ChatRequest): AsyncIterable<ChatStreamEvent> {
    // 1. 将 ChatMessage[] 转换为 ChatGPT Web 格式
    //    - string content → text parts
    //    - ImagePart → uploadImage + image_asset_pointer
    //    - FilePart → uploadFile + attachment
    const webMessages = await this.toWebMessages(req.messages)

    // 2. 根据 expectOutput / fileType / search 选择后端路径
    //    - text/auto → streamConversation
    //    - image → streamPictureConversation
    //    - file → generateSandboxFile / exportEditableFile
    //    - auto → streamConversation + 输出解析层检测图片/文件
    //    - search: true → streamConversation + payload 注入 search 标志
    const mode = this.detectMode(req)

    // 3. 统一事件流 — 所有路径都产出 ChatStreamEvent
    yield* this.streamUnified(webMessages, mode, req)
  }

  async send(req: ChatRequest): Promise<ChatResponse> {
    let text = ''
    const images: ChatImageEvent[] = []
    const files: ChatFileEvent[] = []
    const sources: ChatSourceEvent[] = []
    let conversationId = ''
    let usage: TokenUsage | undefined

    for await (const event of this.sendStream(req)) {
      switch (event.type) {
        case 'text': text += event.delta; break
        case 'image': images.push(event); break
        case 'file': files.push(event); break
        case 'source': sources.push(event); break
        case 'done': conversationId = event.conversationId; usage = event.usage; break
      }
    }

    return { id: newUuid(), conversationId, model: req.model ?? 'auto', text, images, files, sources, usage }
  }

  async submit(req: ChatRequest): Promise<TaskHandle<ChatResponse>> {
    // 复用现有 submit 模板，委托 send()
  }

  // ---- 私有方法 ----

  /** 将统一消息转换为 ChatGPT Web 格式，处理图片/文件上传 */
  private async toWebMessages(messages: ChatMessage[]): Promise<WebMessage[]>

  /** 根据请求推断后端调用模式 */
  private detectMode(req: ChatRequest): 'text' | 'image' | 'file' | 'auto'

  /** 统一流式入口 — 所有模式都产出 ChatStreamEvent */
  private async *streamUnified(messages, mode, req): AsyncIterable<ChatStreamEvent>
}
```

### 3.7 统一输出解析层

核心新增组件：一个从 ChatGPT SSE 事件流中解析出混合输出的解析器。

```typescript
// src/providers/chatgpt/protocol/unified-output.ts (新增)

/**
 * 统一输出解析器
 *
 * 从 ChatGPT 的 SSE 事件流中解析出文本增量、图片、文件等混合输出。
 * 替代当前分散在 4 个 protocol 文件中的重复解析逻辑。
 */
export async function* parseUnifiedOutput(
  payloads: AsyncIterable<string>,
  options: {
    api: ChatGPTApiClient
    expectFile?: boolean
    fileType?: string
    search?: boolean
  },
): AsyncIterable<ChatStreamEvent> {
  const state = createConversationState()

  for await (const payload of payloads) {
    // 1. 文本增量检测（复用现有 assistantRawText / applyTextPatch）
    // 2. 图片 ID 检测（复用现有 extractIdsFromContent）
    // 3. 文件路径检测（复用现有 extractSandboxPathsFromEvent）
    // 4. 搜索来源检测（从 metadata.sources / content.parts 中提取 URL + title）
    //    - 仅当 options.search === true 时启用
    // 5. 按类型 yield 对应事件
  }

  // 6. 流结束后，如果有未解析的图片 ID / 文件路径，执行轮询+下载
  //    - 图片 → yield ChatImageEvent
  //    - 文件 → yield ChatFileEvent
  // 7. 统一回退逻辑（只写一遍）
  //    - PollTimeoutError → yield ChatFileEvent (json fallback)
  //    - TaskCompletedNoResultError → yield ChatFileEvent (text fallback)

  yield { type: 'done', conversationId: state.conversationId }
}
```

### 3.8 通用文件上传

新增 `uploadFile` 方法，支持任意类型文件上传（PDF、CSV、文档等），与现有 `uploadImage` 共享底层逻辑：

```typescript
// src/providers/chatgpt/api-file.ts (修改)

/** 上传任意文件（图片/文档/数据文件等） */
export async function uploadFile(
  ctx: ApiContext,
  fileData: string | Buffer,
  fileName: string,
  mimeType: string,
  useCase: 'multimodal' | 'file_upload' = 'multimodal',
): Promise<FileUploadMeta> {
  // 复用 uploadImage 的三步流程：
  // 1. POST /backend-api/files 获取 upload_url
  // 2. PUT 到 Azure Blob
  // 3. POST /backend-api/files/{id}/uploaded 确认
  // 区别：use_case 参数和 mimeType 不限于 image/*
}

export interface FileUploadMeta {
  fileId: string
  fileName: string
  fileSize: number
  mimeType: string
  width?: number   // 图片才有
  height?: number  // 图片才有
}
```

### 3.9 文件变更清单

| 操作 | 文件路径 | 说明 |
|------|----------|------|
| 新增 | `src/capabilities/chat.ts` | ChatCapability 接口 + 请求/响应/事件类型 |
| 修改 | `src/capabilities/shared.ts` | 修改 ChatMessage.content 为 `string \| MessagePart[]`，新增 MessagePart 联合类型 |
| 修改 | `src/capabilities/index.ts` | 导出 chat 模块，删除旧能力导出 |
| 修改 | `src/core/base-provider.ts` | 新增 chat 属性，删除旧 ChatGPT 能力属性，更新 CapabilityType |
| 新增 | `src/providers/chatgpt/capabilities/chat.ts` | ChatImpl 实现 |
| 新增 | `src/providers/chatgpt/protocol/unified-output.ts` | 统一输出解析器 |
| 修改 | `src/providers/chatgpt/api-file.ts` | 新增 uploadFile 通用文件上传 |
| 修改 | `src/providers/chatgpt/api.ts` | 暴露 uploadFile |
| 修改 | `src/providers/chatgpt/client.ts` | 注册 chat 能力，删除旧能力初始化 |
| 修改 | `src/providers/chatgpt/index.ts` | 导出 chat 相关类型，删除旧能力导出 |
| 修改 | `src/providers/chatgpt/types.ts` | 新增 FileUploadMeta 类型 |
| 删除 | `src/providers/chatgpt/capabilities/text-to-text.ts` | 被 chat 替代 |
| 删除 | `src/providers/chatgpt/capabilities/text-to-image.ts` | 被 chat 替代 |
| 删除 | `src/providers/chatgpt/capabilities/image-to-image.ts` | 被 chat 替代 |
| 删除 | `src/providers/chatgpt/capabilities/text-to-file.ts` | 被 chat 替代 |
| 删除 | `src/providers/chatgpt/capabilities/conversation.ts` | 被 chat 替代 |
| 删除 | `src/providers/chatgpt/api-search.ts` | 被 chat (search: true) 替代 |
| 删除 | `src/providers/chatgpt/protocol/openai-v1-chat-complete.ts` | 被 unified-output.ts 替代 |
| 删除 | `src/providers/chatgpt/protocol/openai-v1-image-generations.ts` | 被 unified-output.ts 替代 |
| 删除 | `src/providers/chatgpt/protocol/openai-v1-image-edit.ts` | 被 unified-output.ts 替代 |
| 删除 | `src/providers/chatgpt/protocol/conversation.ts` | 被 unified-output.ts 替代 |
| 删除 | `src/capabilities/text-to-text.ts` | 被 chat.ts 替代 |
| 删除 | `src/capabilities/text-to-image.ts` | 被 chat.ts 替代 |
| 删除 | `src/capabilities/image-to-image.ts` | 被 chat.ts 替代 |
| 删除 | `src/capabilities/text-to-file.ts` | 被 chat.ts 替代 |
| 删除 | `src/capabilities/conversation.ts` | 被 chat.ts 替代 |
| 删除 | `test/providers/chatgpt/capabilities/text-to-text.test.ts` | 旧能力测试 |
| 删除 | `test/providers/chatgpt/capabilities/text-to-image.test.ts` | 旧能力测试 |
| 删除 | `test/providers/chatgpt/capabilities/image-to-image.test.ts` | 旧能力测试 |
| 删除 | `test/providers/chatgpt/capabilities/text-to-file.test.ts` | 旧能力测试 |

---

## 4. SDK 能力层整体修改

当前 `src/capabilities/` 目录下有 21 个文件（重构后含 `chat.ts` 为 22 个），存在严重的结构性重复。本节分析全部能力文件的问题并给出简化方案。

### 4.1 当前能力文件全貌

| 文件 | 使用者 | 接口方法 | 请求核心字段 | 响应输出 |
|------|--------|----------|-------------|----------|
| `shared.ts` | 全部 | — | — | 共享类型 |
| `chat.ts` (新) | ChatGPT | send/sendStream/submit | messages | text+images+files+sources |
| `text-to-text.ts` | ChatGPT | stream/submit | messages | text |
| `text-to-image.ts` | ChatGPT+RH | generateStream/submit | prompt | images |
| `image-to-image.ts` | ChatGPT+RH | editStream/submit | prompt+images | images |
| `text-to-file.ts` | ChatGPT | generate/generateStream/submit | prompt+fileType | files |
| `conversation.ts` | ChatGPT | send/sendStream | message | text |
| `text-to-video.ts` | RH | generate/generateStream/submit | prompt | videos |
| `image-to-video.ts` | RH | generate/generateStream/submit | prompt+images | videos |
| `video-to-video.ts` | RH | generate/generateStream/submit | type+videoUrl | videos |
| `video-to-audio.ts` | RH | generate/generateStream/submit | videoUrl | audio |
| `text-to-3d.ts` | RH | generate/generateStream/submit | prompt | models |
| `image-to-3d.ts` | RH | generate/generateStream/submit | images+prompt | models |
| `reference-to-video.ts` | RH | generate/generateStream/submit | imageUrls+videoUrls | videos |
| `reference-to-image.ts` | RH | generate/generateStream/submit | imageUrls+videoUrls | images |
| `video-edit.ts` | RH | generate/generateStream/submit | prompt+videoUrl | videos |
| `video-tools.ts` | RH | generate/generateStream/submit | type+videoUrl/imageUrl | videos |
| `motion-control.ts` | RH | generate/generateStream/submit | imageUrl+driveVideoUrl | videos |
| `audio-to-video.ts` | RH | generate/generateStream/submit | audioUrl+videoUrl | videos |
| `video-extend.ts` | RH | generate/generateStream/submit | videoUrl | videos |
| `text-to-lyrics.ts` | RH | generate/generateStream/submit | prompt | lyrics |
| `image-tools.ts` | RH | generate/generateStream/submit | prompt+imageUrls | images |

### 4.2 结构性问题

**问题 A：19 个 RunningHub 能力文件的接口签名完全相同**

每个文件都是同一个模板的复制粘贴：

```typescript
export interface XxxCapability {
  generate(req: XxxRequest): Promise<XxxResponse>
  generateStream(req: XxxRequest): AsyncIterable<XxxProcessEvent>
  submit(req: XxxRequest): Promise<TaskHandle<XxxResponse>>
}
```

19 个文件，19 套 `Capability + Request + Response + ProcessEvent`，但 Capability 接口的方法签名完全一致，ProcessEvent 全部是 `CapabilityProcessEvent<T>` 的别名。差异仅在 Request 的字段名和 Response 的输出数组类型。

**问题 B：响应结构高度雷同**

几乎所有响应都是 `{ id, created, model, + 某种输出数组 }`：

```typescript
// text-to-video.ts
export interface VideoResponse { id: string; videos: VideoItem[]; created: number; model: string }

// video-edit.ts
export interface VideoEditResponse { id: string; videos: VideoItem[]; created: number; model: string }

// video-extend.ts
export interface VideoExtendResponse { id: string; videos: VideoItem[]; created: number; model: string }

// audio-to-video.ts
export interface AudioToVideoResponse { id: string; videos: VideoItem[]; created: number; model: string }
```

`VideoResponse`、`VideoEditResponse`、`VideoExtendResponse`、`AudioToVideoResponse`、`ReferenceToVideoResponse`、`VideoToVideoResponse` 的字段完全一样，只是名字不同。

**问题 C：请求字段是 URL/string 的排列组合**

各能力的请求字段本质上都是"输入素材"的不同组合：

| 能力 | prompt | images | videoUrl | audioUrl | imageUrls | videoUrls |
|------|--------|--------|----------|----------|-----------|-----------|
| text-to-video | ✓ | | | | | |
| image-to-video | ✓ | ✓ | | | | |
| video-edit | ✓ | | ✓ | | ✓ | |
| audio-to-video | ✓ | | ✓ | ✓ | ✓ | |
| video-extend | ✓ | | ✓ | ✓ | | |
| reference-to-video | ✓ | | | | ✓ | ✓ |
| reference-to-image | ✓ | | | | ✓ | ✓ |

这些字段可以统一为一个 `MediaInput` 结构。

**问题 D：方法命名不统一**

`text-to-image` 用 `generateStream`，`image-to-image` 用 `editStream`，其余都用 `generateStream`。同样是流式生成，方法名不一致。

**问题 E：video-to-video 已经是"万能"接口**

`video-to-video.ts` 的 `VideoToVideoOpType` 已经包含了 `edit`、`super-resolution`、`frame-rate`、`subtitle-removal`、`motion-control`、`extend`、`audio-to-video` 等操作类型。这说明 `video-tools`、`motion-control`、`video-extend`、`audio-to-video` 等独立能力完全可以合并。

### 4.3 简化方案

#### 4.3.1 泛型基接口收敛

在 `shared.ts` 中定义泛型能力基接口，消除 19 个文件中重复的 Capability 接口和 ProcessEvent 别名：

```typescript
// src/capabilities/shared.ts (修改)

/** 通用生成能力基接口 — 所有 RunningHub 能力共享 */
export interface GenerationCapability<TReq, TResp> {
  generate(req: TReq): Promise<TResp>
  generateStream(req: TReq): AsyncIterable<CapabilityProcessEvent<TResp>>
  submit(req: TReq): Promise<TaskHandle<TResp>>
}

/** 通用生成响应基接口 */
export interface GenerationResponse<TItem> {
  id: string
  created: number
  model: string
  items: TItem[]
}

/** 通用生成请求基接口 */
export interface GenerationRequest {
  model?: string
  extra?: Record<string, unknown>
  timeoutMs?: number
}
```

#### 4.3.2 统一媒体输入

```typescript
// src/capabilities/shared.ts (修改)

/** 媒体输入 — 统一替代 images/videoUrl/audioUrl/imageUrls/videoUrls 等字段 */
export interface MediaInput {
  type: 'image' | 'video' | 'audio'
  url?: string
  data?: Buffer | ArrayBuffer | string
  mimeType?: string
}

/** 媒体输出项 — 统一替代 ImageItem/VideoItem/AudioItem/Model3DItem */
export interface MediaItem {
  url?: string
  data?: Buffer
  mimeType: string
  metadata?: {
    width?: number
    height?: number
    duration?: number
    resolution?: string
    fps?: number
    title?: string
    lyrics?: string
    styleTags?: string[]
  }
}
```

#### 4.3.3 按输出类型合并为 5 个能力文件

将 19 个 RunningHub 能力文件合并为 5 个，按输出类型划分（RunningHub 的每个能力对应不同后端模型，按输出类型合并是合理的）：

```typescript
// src/capabilities/image-generation.ts (合并 4 个文件)
// 合并: text-to-image + image-to-image + reference-to-image + image-tools

export interface ImageGenerationRequest extends GenerationRequest {
  prompt: string
  /** 输入素材（参考图、编辑目标图等） */
  inputs?: MediaInput[]
  size?: string
  quality?: string
  n?: number
  style?: string
  responseFormat?: 'b64_json' | 'url'
}

export type ImageGenerationResponse = GenerationResponse<MediaItem>
export type ImageGenerationCapability = GenerationCapability<ImageGenerationRequest, ImageGenerationResponse>
```

```typescript
// src/capabilities/video-generation.ts (合并 9 个文件)
// 合并: text-to-video + image-to-video + video-to-video + video-edit
//       + video-tools + motion-control + audio-to-video + video-extend + reference-to-video

export type VideoOperationType =
  | 'generate'           // 文生视频 / 图生视频
  | 'edit'               // 视频编辑
  | 'super-resolution'   // 超分
  | 'frame-rate'         // 补帧
  | 'subtitle-removal'   // 去字幕
  | 'transition'         // 转场
  | 'motion-control'     // 动作控制
  | 'extend'             // 视频延长
  | 'audio-to-video'     // 音频驱动视频
  | 'continue'           // 视频续写
  | 'character-upload'   // 角色上传

export interface VideoGenerationRequest extends GenerationRequest {
  prompt?: string
  /** 输入素材（图片、视频、音频、驱动视频等） */
  inputs?: MediaInput[]
  /** 操作类型（默认 generate） */
  operation?: VideoOperationType
  duration?: number
  resolution?: string
  aspectRatio?: string
  fps?: number
}

export type VideoGenerationResponse = GenerationResponse<MediaItem>
export type VideoGenerationCapability = GenerationCapability<VideoGenerationRequest, VideoGenerationResponse>
```

```typescript
// src/capabilities/audio-generation.ts (合并 3 个文件)
// 合并: video-to-audio + text-to-audio + text-to-music

export type AudioOperationType = 'extract' | 'generate' | 'compose'

export interface AudioGenerationRequest extends GenerationRequest {
  prompt?: string
  inputs?: MediaInput[]
  operation?: AudioOperationType
}

export type AudioGenerationResponse = GenerationResponse<MediaItem>
export type AudioGenerationCapability = GenerationCapability<AudioGenerationRequest, AudioGenerationResponse>
```

```typescript
// src/capabilities/model-3d-generation.ts (合并 2 个文件)
// 合并: text-to-3d + image-to-3d

export interface Model3DGenerationRequest extends GenerationRequest {
  prompt?: string
  inputs?: MediaInput[]
  resolution?: string
}

export type Model3DGenerationResponse = GenerationResponse<MediaItem>
export type Model3DGenerationCapability = GenerationCapability<Model3DGenerationRequest, Model3DGenerationResponse>
```

```typescript
// src/capabilities/lyrics-generation.ts (1 个文件，保持独立)
// text-to-lyrics — 输出类型独特，保持独立

export interface LyricsGenerationRequest extends GenerationRequest {
  prompt: string
}

export interface LyricsItem {
  title?: string
  lyrics: string
  styleTags?: string[]
}

export type LyricsGenerationResponse = GenerationResponse<LyricsItem>
export type LyricsGenerationCapability = GenerationCapability<LyricsGenerationRequest, LyricsGenerationResponse>
```

#### 4.3.4 合并后的文件结构

```
src/capabilities/
├── shared.ts                    — 共享类型 + 泛型基接口 + MediaInput/MediaItem
├── chat.ts                      — ChatGPT 统一对话能力（新）
├── image-generation.ts          — 图像生成（合并 4 个）
├── video-generation.ts          — 视频生成（合并 9 个）
├── audio-generation.ts          — 音频生成（合并 3 个）
├── model-3d-generation.ts       — 3D 模型生成（合并 2 个）
└── lyrics-generation.ts         — 歌词生成（1 个）
```

从 22 个文件减少到 7 个文件。

#### 4.3.5 CapabilityType 调整

```typescript
// src/core/base-provider.ts (修改)

export type CapabilityType =
  | 'chat'                    // ChatGPT 统一对话
  | 'image-generation'        // 图像生成（合并 text-to-image/image-to-image/reference-to-image/image-tools）
  | 'video-generation'        // 视频生成（合并 9 个视频能力）
  | 'audio-generation'        // 音频生成（合并 video-to-audio/text-to-audio/text-to-music）
  | 'model-3d-generation'     // 3D 模型生成（合并 text-to-3d/image-to-3d）
  | 'lyrics-generation'       // 歌词生成
  | 'register'                // 认证
  | 'oauth-login'             // 认证
  | 'token-refresh'           // 认证
```

从 25 个类型减少到 9 个。

#### 4.3.6 BaseProvider 属性调整

```typescript
// src/core/base-provider.ts (修改)

export abstract class BaseProvider extends EventEmitter<SDKEvents> {
  abstract readonly info: ProviderInfo

  // ChatGPT
  readonly chat?: ChatCapability

  // RunningHub 生成能力（合并后）
  readonly imageGeneration?: ImageGenerationCapability
  readonly videoGeneration?: VideoGenerationCapability
  readonly audioGeneration?: AudioGenerationCapability
  readonly model3DGeneration?: Model3DGenerationCapability
  readonly lyricsGeneration?: LyricsGenerationCapability

  // 认证能力（不变）
  readonly register?: RegisterCapability
  readonly oauthLogin?: OAuthLoginCapability
  readonly tokenRefresh?: TokenRefreshCapability

  // 删除的属性（19 个 → 5 个）
  // readonly textToText?, textToImage?, imageToImage?, textToFile?, conversation?
  // readonly textToVideo?, imageToVideo?, videoToVideo?, videoToAudio?
  // readonly textTo3D?, imageTo3D?, referenceToVideo?, referenceToImage?
  // readonly videoEdit?, videoTools?, motionControl?, audioToVideo?
  // readonly videoExtend?, textToLyrics?, imageTools?
  // readonly textToAudio?, textToMusic?

  requireCapability(capability: CapabilityType): void {
    const capMap: Record<CapabilityType, unknown> = {
      'chat': this.chat,
      'image-generation': this.imageGeneration,
      'video-generation': this.videoGeneration,
      'audio-generation': this.audioGeneration,
      'model-3d-generation': this.model3DGeneration,
      'lyrics-generation': this.lyricsGeneration,
      'register': this.register,
      'oauth-login': this.oauthLogin,
      'token-refresh': this.tokenRefresh,
    }
    if (!capMap[capability]) {
      throw new CapabilityNotSupportedError(this.info.name, capability)
    }
  }
}
```

#### 4.3.7 RunningHub Provider 改造

RunningHub 的 `RHBaseCapability` 实现层已经收敛了公共逻辑，合并后只需调整 `RHCapabilitySpec` 的 `category` 和 `buildParams`：

```typescript
// src/providers/runninghub/capabilities/image-generation.ts (合并 4 个)

export class RHImageGeneration
  extends RHBaseCapability<ImageGenerationRequest, ImageGenerationResponse, CapabilityProcessEvent<ImageGenerationResponse>>
  implements ImageGenerationCapability
{
  constructor(client: RHClient, model: RHModel) {
    super(client, model, {
      type: 'image-generation',
      category: 'image',  // 匹配 text-to-image / image-to-image / reference-to-image / image-tools
      label: 'Image-generation',
      buildParams: (req) => {
        const params: Record<string, unknown> = { prompt: req.prompt }
        if (req.inputs?.length) {
          params.imageUrls = req.inputs.filter(i => i.type === 'image').map(i => i.url).filter(Boolean)
        }
        if (req.size) {
          const [w, h] = req.size.split('x').map(Number)
          if (w) params.width = w
          if (h) params.height = h
        }
        return params
      },
      mapResult: (taskId, results, modelName) => ({
        id: taskId,
        items: (results ?? []).map(r => ({ url: r.url, mimeType: r.outputType || 'image/png' })),
        created: Date.now(),
        model: modelName,
      }),
    })
  }

  /** 按 category 精确匹配模型 */
  protected override async resolveModel(req: ImageGenerationRequest): Promise<string> {
    if (req.model) {
      const info = await this.model.getModel(req.model)
      if (info) return req.model
    }
    const models = await this.model.list()
    for (const [name, info] of Object.entries(models)) {
      if (info.category.includes('image')) return name
    }
    throw new Error('未找到 image 类型的可用模型')
  }
}
```

```typescript
// src/providers/runninghub/capabilities/video-generation.ts (合并 9 个)

export class RHVideoGeneration
  extends RHBaseCapability<VideoGenerationRequest, VideoGenerationResponse, CapabilityProcessEvent<VideoGenerationResponse>>
  implements VideoGenerationCapability
{
  constructor(client: RHClient, model: RHModel) {
    super(client, model, {
      type: 'video-generation',
      category: 'video',
      label: 'Video-generation',
      buildParams: (req) => {
        const params: Record<string, unknown> = {}
        if (req.prompt) params.prompt = req.prompt

        const images = req.inputs?.filter(i => i.type === 'image') ?? []
        const videos = req.inputs?.filter(i => i.type === 'video') ?? []
        const audios = req.inputs?.filter(i => i.type === 'audio') ?? []

        if (images.length === 1) params.imageUrl = images[0].url
        else if (images.length > 1) {
          params.startImageUrl = images[0].url
          params.endImageUrl = images[images.length - 1].url
        }
        if (videos.length) params.videoUrl = videos[0].url
        if (audios.length) {
          params.audioUrl = audios[0].url
          if (req.operation === 'motion-control') params.driveVideoUrl = videos[0]?.url
        }

        if (req.duration) params.duration = req.duration
        if (req.resolution) params.resolution = req.resolution
        if (req.aspectRatio) params.aspectRatio = req.aspectRatio
        if (req.fps) params.fps = req.fps
        return params
      },
      mapResult: (taskId, results, modelName) => ({
        id: taskId,
        items: (results ?? []).map(r => ({ url: r.url, mimeType: r.outputType || 'video/mp4' })),
        created: Date.now(),
        model: modelName,
      }),
    })
  }

  /** 根据 operation 精确匹配模型 category */
  protected override async resolveModel(req: VideoGenerationRequest): Promise<string> {
    if (req.model) {
      const info = await this.model.getModel(req.model)
      if (info) return req.model
    }

    // 根据 operation 映射到 category 关键词
    const categoryMap: Record<string, string> = {
      'generate': 'video',
      'edit': 'video-edit',
      'super-resolution': 'super-resolution',
      'frame-rate': 'frame-rate',
      'subtitle-removal': 'subtitle-removal',
      'motion-control': 'motion-control',
      'extend': 'video-extend',
      'audio-to-video': 'audio-to-video',
    }
    const category = categoryMap[req.operation ?? 'generate'] ?? 'video'

    const models = await this.model.list()
    for (const [name, info] of Object.entries(models)) {
      if (info.category.includes(category)) return name
    }
    throw new Error(`未找到 ${category} 类型的可用模型`)
  }
}
```

RunningHub Provider 从 19 个能力子类减少到 5 个。

#### 4.3.8 ChatGPTProvider 改造

```typescript
// src/providers/chatgpt/client.ts (修改)

export class ChatGPTProvider extends BaseProvider {
  readonly info: ProviderInfo = {
    name: 'chatgpt',
    displayName: 'ChatGPT',
    supportedCapabilities: [
      'chat',
      'register',
      'oauth-login',
      'token-refresh',
    ] as CapabilityType[],
  }

  override readonly chat: ChatCapability

  constructor(config: ChatGPTProviderConfig = {}) {
    super()
    this.api = new ChatGPTApiClient(config)
    this.chat = new ChatImpl(this.api)
  }
}
```

#### 4.3.9 RunningHub Provider 改造

```typescript
// src/providers/runninghub/index.ts (修改)

export class RunningHubProvider extends BaseProvider {
  readonly info: ProviderInfo = {
    name: 'runninghub',
    displayName: 'RunningHub',
    supportedCapabilities: [
      'image-generation',
      'video-generation',
      'audio-generation',
      'model-3d-generation',
      'lyrics-generation',
    ] as CapabilityType[],
  }

  readonly imageGeneration: RHImageGeneration
  readonly videoGeneration: RHVideoGeneration
  readonly audioGeneration: RHAudioGeneration
  readonly model3DGeneration: RHModel3DGeneration
  readonly lyricsGeneration: RHLyricsGeneration

  // 模块（不变）
  readonly account: RHAccount
  readonly model: RHModel
  // ...

  constructor(options: RunningHubProviderOptions) {
    super()
    // ...
    this.imageGeneration = new RHImageGeneration(this.client, this.model)
    this.videoGeneration = new RHVideoGeneration(this.client, this.model)
    this.audioGeneration = new RHAudioGeneration(this.client, this.model)
    this.model3DGeneration = new RHModel3DGeneration(this.client, this.model)
    this.lyricsGeneration = new RHLyricsGeneration(this.client, this.model)
  }
}
```

#### 4.3.10 SDK 入口调整

```typescript
// src/sdk.ts (修改)

export class AISDK {
  readonly chat?: ChatCapability
  readonly imageGeneration?: ImageGenerationCapability
  readonly videoGeneration?: VideoGenerationCapability
  readonly audioGeneration?: AudioGenerationCapability
  readonly model3DGeneration?: Model3DGenerationCapability
  readonly lyricsGeneration?: LyricsGenerationCapability

  constructor(config: SDKConfig = {}) {
    // ...
    if (this.chatgpt) this.chat = this.chatgpt.chat
    if (this.runninghub) {
      this.imageGeneration = this.runninghub.imageGeneration
      this.videoGeneration = this.runninghub.videoGeneration
      this.audioGeneration = this.runninghub.audioGeneration
      this.model3DGeneration = this.runninghub.model3DGeneration
      this.lyricsGeneration = this.runninghub.lyricsGeneration
    }
  }
}
```

#### 4.3.11 capabilities/index.ts 导出调整

```typescript
// src/capabilities/index.ts (修改)

export * from './shared.js'
export * from './chat.js'
export * from './image-generation.js'
export * from './video-generation.js'
export * from './audio-generation.js'
export * from './model-3d-generation.js'
export * from './lyrics-generation.js'
```

从 21 行减少到 7 行。

#### 4.3.12 完整文件变更清单（SDK 能力层）

| 操作 | 文件路径 | 说明 |
|------|----------|------|
| 修改 | `src/capabilities/shared.ts` | 新增 GenerationCapability 泛型基接口、MediaInput、MediaItem、GenerationResponse/Request；修改 ChatMessage |
| 新增 | `src/capabilities/chat.ts` | ChatGPT 统一对话能力 |
| 新增 | `src/capabilities/image-generation.ts` | 合并 text-to-image + image-to-image + reference-to-image + image-tools |
| 新增 | `src/capabilities/video-generation.ts` | 合并 9 个视频能力 |
| 新增 | `src/capabilities/audio-generation.ts` | 合并 video-to-audio + text-to-audio + text-to-music |
| 新增 | `src/capabilities/model-3d-generation.ts` | 合并 text-to-3d + image-to-3d |
| 新增 | `src/capabilities/lyrics-generation.ts` | text-to-lyrics 重命名 |
| 修改 | `src/capabilities/index.ts` | 7 行导出 |
| 修改 | `src/core/base-provider.ts` | 5 个合并属性 + chat，更新 CapabilityType 和 requireCapability |
| 修改 | `src/sdk.ts` | 5 个合并快捷访问 + chat |
| 修改 | `src/providers/chatgpt/client.ts` | 只注册 chat |
| 修改 | `src/providers/runninghub/index.ts` | 5 个合并能力子类 |
| 新增 | `src/providers/runninghub/capabilities/image-generation.ts` | 合并 4 个 RH 能力 |
| 新增 | `src/providers/runninghub/capabilities/video-generation.ts` | 合并 9 个 RH 能力 |
| 新增 | `src/providers/runninghub/capabilities/audio-generation.ts` | 合并 3 个 RH 能力 |
| 新增 | `src/providers/runninghub/capabilities/model-3d-generation.ts` | 合并 2 个 RH 能力 |
| 新增 | `src/providers/runninghub/capabilities/lyrics-generation.ts` | 1 个 RH 能力重命名 |
| 删除 | `src/capabilities/text-to-text.ts` | 被 chat 替代 |
| 删除 | `src/capabilities/text-to-image.ts` | 被 image-generation 替代 |
| 删除 | `src/capabilities/image-to-image.ts` | 被 image-generation 替代 |
| 删除 | `src/capabilities/text-to-file.ts` | 被 chat 替代 |
| 删除 | `src/capabilities/conversation.ts` | 被 chat 替代 |
| 删除 | `src/capabilities/text-to-video.ts` | 被 video-generation 替代 |
| 删除 | `src/capabilities/image-to-video.ts` | 被 video-generation 替代 |
| 删除 | `src/capabilities/video-to-video.ts` | 被 video-generation 替代 |
| 删除 | `src/capabilities/video-to-audio.ts` | 被 audio-generation 替代 |
| 删除 | `src/capabilities/text-to-3d.ts` | 被 model-3d-generation 替代 |
| 删除 | `src/capabilities/image-to-3d.ts` | 被 model-3d-generation 替代 |
| 删除 | `src/capabilities/reference-to-video.ts` | 被 video-generation 替代 |
| 删除 | `src/capabilities/reference-to-image.ts` | 被 image-generation 替代 |
| 删除 | `src/capabilities/video-edit.ts` | 被 video-generation 替代 |
| 删除 | `src/capabilities/video-tools.ts` | 被 video-generation 替代 |
| 删除 | `src/capabilities/motion-control.ts` | 被 video-generation 替代 |
| 删除 | `src/capabilities/audio-to-video.ts` | 被 video-generation 替代 |
| 删除 | `src/capabilities/video-extend.ts` | 被 video-generation 替代 |
| 删除 | `src/capabilities/text-to-lyrics.ts` | 被 lyrics-generation 替代 |
| 删除 | `src/capabilities/image-tools.ts` | 被 image-generation 替代 |
| 删除 | `src/providers/runninghub/capabilities/` 下 19 个旧文件 | 被合并文件替代 |
| 删除 | `src/providers/chatgpt/capabilities/` 下 5 个旧文件 | 被 chat 替代 |
| 删除 | `src/providers/chatgpt/api-search.ts` | 被 chat (search: true) 替代 |
| 删除 | `src/providers/chatgpt/protocol/` 下 4 个旧文件 | 被 unified-output.ts 替代 |

---

## 5. 实施步骤

### 阶段 1：SDK 公共类型层重构

1. 在 `src/capabilities/shared.ts` 中新增 `GenerationCapability<TReq, TResp>` 泛型基接口、`GenerationResponse<TItem>`、`GenerationRequest`、`MediaInput`、`MediaItem`；修改 `ChatMessage.content` 为 `string | MessagePart[]`，新增 `MessagePart` / `TextPart` / `ImagePart` / `FilePart`
2. 新建 `src/capabilities/chat.ts`，定义 `ChatCapability` / `ChatRequest` / `ChatResponse` / `ChatStreamEvent`
3. 新建 `src/capabilities/image-generation.ts`，合并 4 个图像能力
4. 新建 `src/capabilities/video-generation.ts`，合并 9 个视频能力
5. 新建 `src/capabilities/audio-generation.ts`，合并 3 个音频能力
6. 新建 `src/capabilities/model-3d-generation.ts`，合并 2 个 3D 能力
7. 新建 `src/capabilities/lyrics-generation.ts`，重命名歌词能力
8. 在 `src/capabilities/index.ts` 中替换为 7 行导出
9. 在 `src/core/base-provider.ts` 中更新 `CapabilityType`（9 个）、`BaseProvider` 属性（6 个生成 + 3 个认证）、`requireCapability` 映射

**验证点**：`npm run build` 通过（此时旧文件还在但已不被引用）。

### 阶段 2：ChatGPT 底层能力实现

10. 在 `src/providers/chatgpt/types.ts` 中新增 `FileUploadMeta`
11. 在 `src/providers/chatgpt/api-file.ts` 中新增 `uploadFile` 通用文件上传方法
12. 在 `src/providers/chatgpt/api.ts` 中暴露 `uploadFile`
13. 新建 `src/providers/chatgpt/protocol/unified-output.ts`，实现统一输出解析器
    - 复用 `iterConversationPayloads` 的文本增量解析
    - 复用 `extractIdsFromContent` 的图片 ID 提取
    - 复用 `extractSandboxPathsFromEvent` 的文件路径提取
    - 新增搜索来源解析
    - 实现统一的轮询+下载+回退逻辑

**验证点**：单元测试覆盖解析器的文本/图片/文件/搜索来源/混合输出场景。

### 阶段 3：ChatImpl 实现

14. 新建 `src/providers/chatgpt/capabilities/chat.ts`，实现 `ChatImpl`
    - `toWebMessages()`：统一消息转 Web 格式 + 文件上传
    - `detectMode()`：根据 `expectOutput` / `fileType` / `search` 推断后端路径
    - `streamUnified()`：统一流式入口，当 `search: true` 时注入 search 标志
    - `sendStream()` / `send()` / `submit()`
15. 在 `src/providers/chatgpt/client.ts` 中注册 `chat` 能力
16. 在 `src/providers/chatgpt/index.ts` 中导出 chat 相关类型

**验证点**：集成测试覆盖文本对话、图片生成、文件生成、混合输出、搜索场景。

### 阶段 4：RunningHub 能力合并

17. 新建 `src/providers/runninghub/capabilities/image-generation.ts`，合并 4 个 RH 图像能力
18. 新建 `src/providers/runninghub/capabilities/video-generation.ts`，合并 9 个 RH 视频能力
19. 新建 `src/providers/runninghub/capabilities/audio-generation.ts`，合并 3 个 RH 音频能力
20. 新建 `src/providers/runninghub/capabilities/model-3d-generation.ts`，合并 2 个 RH 3D 能力
21. 新建 `src/providers/runninghub/capabilities/lyrics-generation.ts`，重命名 RH 歌词能力
22. 修改 `src/providers/runninghub/index.ts`，替换 19 个能力属性为 5 个

**验证点**：RunningHub 所有功能测试通过，行为不变。

### 阶段 5：SDK 入口与删除旧代码

23. 在 `src/sdk.ts` 中替换为 6 个快捷访问属性
24. 删除 `src/capabilities/` 下 19 个旧能力接口文件
25. 删除 `src/providers/chatgpt/capabilities/` 下 5 个旧文件
26. 删除 `src/providers/chatgpt/api-search.ts`
27. 删除 `src/providers/chatgpt/protocol/` 下 4 个旧文件
28. 删除 `src/providers/runninghub/capabilities/` 下 19 个旧文件
29. 删除旧测试文件，新建 `chat.test.ts` 和合并后的 RunningHub 能力测试

**验证点**：`npm run build` 零错误零警告。`npm run test` 全部通过。

### 阶段 6：文档与示例

30. 更新 `docs/chatgpt.md`
31. 更新 `docs/` 下涉及 SDK 能力列表的文档
32. 更新 `README.md` 中的示例代码

---

## 6. 验收标准

### 6.1 功能验收

| 编号 | 验收项 | 验证方法 | 通过标准 |
|------|--------|----------|----------|
| F-01 | 纯文本对话 | `provider.chat.send({ messages: [{ role: 'user', content: '你好' }] })` | 返回 `ChatResponse`，`text` 非空，`images` 和 `files` 为空数组 |
| F-02 | 流式文本对话 | `provider.chat.sendStream(...)` 遍历事件 | 产出 `text` 类型事件，最终有 `done` 事件 |
| F-03 | 文生图 | `provider.chat.send({ messages: [...], expectOutput: 'image' })` | 返回 `ChatResponse`，`images` 数组非空，每个 image 的 `data` 是有效图片 Buffer |
| F-04 | 图生图 | `provider.chat.sendStream({ messages: [{ role: 'user', content: [{ type: 'text', text: '修改这张图' }, { type: 'image', mimeType: 'image/png', data: buf }] }], expectOutput: 'image' })` | 产出 `image` 类型事件 |
| F-05 | 文生文件 | `provider.chat.send({ messages: [...], expectOutput: 'file', fileType: 'ppt' })` | 返回 `ChatResponse`，`files` 数组非空，文件 MIME 为 `application/vnd...presentationml.presentation` |
| F-06 | 多模态输入 | 消息包含 `TextPart` + `ImagePart` + `FilePart` | 请求成功发送，后端正常响应 |
| F-07 | 混合输出 | 发送"分析这张图并做个PPT" | 单次响应中 `text` + `images` + `files` 可能同时非空 |
| F-08 | 字符串兼容 | `content: '你好'` 与 `content: [{ type: 'text', text: '你好' }]` 行为一致 | 两者产生相同的后端请求 |
| F-09 | 通用文件上传 | `uploadFile(buf, 'doc.pdf', 'application/pdf')` | 返回 `FileUploadMeta`，`fileId` 非空 |
| F-10 | 异步任务 | `provider.chat.submit(req)` 返回 `TaskHandle` | `wait()` 返回 `ChatResponse`，`cancel()` 可取消 |
| F-11 | 联网搜索 | `provider.chat.send({ messages: [...], search: true })` | 返回 `ChatResponse`，`text` 非空，`sources` 数组非空且包含 title + url |
| F-12 | 流式搜索 | `provider.chat.sendStream({ messages: [...], search: true })` | 产出 `text` 事件 + `source` 事件 + `done` 事件 |
| F-13 | 搜索来源解析 | 检查 `sources` 内容 | 每个 source 有 `title`、`url`，`snippet` 可选，不再是空数组 |

### 6.2 回退行为验收

| 编号 | 验收项 | 验证方法 | 通过标准 |
|------|--------|----------|----------|
| R-01 | 图片轮询超时 | 模拟超时场景 | 返回 `file` 类型事件，filename 为 `conversation_xxx_fallback.json`，不再是伪图片 |
| R-02 | 任务完成无结果 | 模拟 TaskCompletedNoResultError | 返回 `file` 类型事件，filename 为 `task_completed_text_xxx.txt` |
| R-03 | 回退一致性 | 图片路径和文件路径的超时回退行为一致 | 两者都返回 `file` 事件，不再有"文本伪装成图片"的情况 |
| R-04 | 内容策略拦截 | 模拟 blocked 场景 | 抛出 `ContentPolicyError`，不返回伪结果 |

### 6.3 代码质量验收

| 编号 | 验收项 | 验证方法 | 通过标准 |
|------|--------|----------|----------|
| Q-01 | 类型安全 | `npm run build` | 零 TypeScript 编译错误和警告 |
| Q-02 | 无重复回退逻辑 | 搜索 `PollTimeoutError` / `TaskCompletedNoResultError` | 回退处理只在 `unified-output.ts` 中出现一次 |
| Q-03 | 单元测试覆盖 | `npm run test:unit` | 新增模块测试覆盖率 ≥ 80% |
| Q-04 | 集成测试通过 | `npm run test:integration` | 所有集成测试通过 |
| Q-05 | 无 lint 错误 | `npm run lint`（如有） | 零 lint 错误 |
| Q-06 | 旧代码彻底清除 | 搜索 `textToText` / `textToFile` / `ConversationImpl` / `api-search` / `textToVideo` / `imageToVideo` / `videoToVideo` 等 | 项目中无残留引用 |
| Q-07 | 能力文件数量 | 统计 `src/capabilities/*.ts` 文件数 | ≤ 7 个（shared + chat + 5 个生成能力） |
| Q-08 | CapabilityType 数量 | 统计 `CapabilityType` 联合类型成员数 | ≤ 9 个 |

### 6.4 架构验收

| 编号 | 验收项 | 验证方法 | 通过标准 |
|------|--------|----------|----------|
| A-01 | 能力收敛 | 检查 `supportedCapabilities` | ChatGPT 只声明 `chat` + 3 个认证能力 |
| A-02 | 单一解析入口 | 检查 protocol 目录 | `unified-output.ts` 为唯一输出解析入口 |
| A-03 | 依赖方向正确 | 检查 import 关系 | `chat.ts` → `unified-output.ts` → `api-*.ts`，无反向依赖 |
| A-04 | 无循环依赖 | `npm run build` | 无循环依赖警告 |
| A-05 | 轮询逻辑收敛 | 搜索 `getConversation` 调用 | 图片/文件/搜索的轮询逻辑统一在 `unified-output.ts` 中 |
| A-06 | RunningHub 能力合并 | 检查 `src/providers/runninghub/capabilities/` | 5 个合并文件，无旧文件残留 |
| A-07 | SDK 公共类型清洁 | 检查 `capabilities/index.ts` 导出 | 只有 7 行导出，无旧能力导出 |
| A-08 | BaseProvider 属性清洁 | 检查 `BaseProvider` 属性 | 只有 `chat` + 5 个生成能力 + 3 个认证能力 |
| A-09 | 泛型基接口复用 | 搜索 `GenerationCapability` | 5 个 RunningHub 能力接口均使用泛型基接口 |
| A-10 | RunningHub 功能不变 | RunningHub 全量测试 | 所有测试通过，生成/编辑/超分/补帧等功能行为不变 |

---

## 7. 风险与缓解

| 风险 | 影响 | 缓解措施 |
|------|------|----------|
| 调用方代码需要迁移 | 高 | 提供迁移指南（见 8.11）；迁移是机械性的类型替换 |
| `auto` 模式下输出类型检测不准 | 中 | `auto` 模式默认走 `streamConversation` 路径，仅在检测到图片/文件 ID 时才触发下载 |
| 通用文件上传未覆盖所有 MIME | 低 | `uploadFile` 复用 `uploadImage` 的三步流程，MIME 由调用者指定 |
| 混合输出场景后端行为不确定 | 中 | `expectOutput` 参数作为提示而非强制约束，解析层做兜底检测 |
| 搜索来源解析依赖后端数据结构 | 中 | ChatGPT 的搜索来源可能在 `metadata.sources` 或 `content.parts` 中，解析器需兼容多种格式；解析失败时 `sources` 返回空数组，不影响文本输出 |
| RunningHub 能力合并后 `operation` 参数选错模型 | 中 | `resolveModel` 根据 `operation` 映射到 category 关键词精确匹配；匹配失败时抛出明确错误 |
| RunningHub 19 个能力合并为 5 个后调用方迁移量大 | 高 | 迁移是机械性的：旧 `textToVideo.generate()` → 新 `videoGeneration.generate()`，字段名不变，只是入口变了 |
| 删除旧文件后第三方依赖断裂 | 中 | 本次为破坏性变更，需在 CHANGELOG 中标注 major version bump |

---

## 8. 使用示例

### 8.1 纯文本对话

```typescript
const provider = new ChatGPTProvider({ accessToken: '...' })

const res = await provider.chat.send({
  messages: [{ role: 'user', content: '解释量子纠缠' }],
})
console.log(res.text)
```

### 8.2 流式文本

```typescript
for await (const event of provider.chat.sendStream({
  messages: [{ role: 'user', content: '写一首诗' }],
})) {
  if (event.type === 'text') process.stdout.write(event.delta)
  if (event.type === 'done') console.log('\n[完成]')
}
```

### 8.3 文生图

```typescript
const res = await provider.chat.send({
  messages: [{ role: 'user', content: '画一只猫' }],
  expectOutput: 'image',
})
// res.images[0].data 是 Buffer
fs.writeFileSync('cat.png', res.images[0].data)
```

### 8.4 多模态输入（图生图）

```typescript
const res = await provider.chat.send({
  messages: [{
    role: 'user',
    content: [
      { type: 'text', text: '把背景换成海滩' },
      { type: 'image', mimeType: 'image/png', data: fs.readFileSync('input.png') },
    ],
  }],
  expectOutput: 'image',
})
```

### 8.5 文生文件

```typescript
const res = await provider.chat.send({
  messages: [{ role: 'user', content: '做一个关于AI的PPT' }],
  expectOutput: 'file',
  fileType: 'ppt',
})
fs.writeFileSync(res.files[0].filename, res.files[0].data)
```

### 8.6 混合输出

```typescript
const res = await provider.chat.send({
  messages: [{ role: 'user', content: '分析这张图的数据并生成Excel' }],
})
// res.text — 分析说明
// res.files[0] — Excel 文件
```

### 8.7 通用文件输入

```typescript
const res = await provider.chat.send({
  messages: [{
    role: 'user',
    content: [
      { type: 'text', text: '总结这个PDF' },
      { type: 'file', mimeType: 'application/pdf', data: fs.readFileSync('report.pdf'), filename: 'report.pdf' },
    ],
  }],
})
console.log(res.text)
```

### 8.8 联网搜索

```typescript
const res = await provider.chat.send({
  messages: [{ role: 'user', content: '2024年诺贝尔物理学奖获得者是谁？' }],
  search: true,
})
console.log(res.text)
// res.sources[0].title — 来源标题
// res.sources[0].url — 来源 URL
```

### 8.9 流式搜索

```typescript
for await (const event of provider.chat.sendStream({
  messages: [{ role: 'user', content: '最新的AI进展' }],
  search: true,
})) {
  if (event.type === 'text') process.stdout.write(event.delta)
  if (event.type === 'source') console.log(`\n[来源] ${event.title}: ${event.url}`)
  if (event.type === 'done') console.log('\n[完成]')
}
```

### 8.10 迁移对照（ChatGPT）

| 旧 API | 新 API |
|--------|--------|
| `provider.textToText.stream({ messages })` | `provider.chat.sendStream({ messages })` |
| `provider.textToImage.generate({ prompt })` | `provider.chat.send({ messages: [{ role: 'user', content: prompt }], expectOutput: 'image' })` |
| `provider.imageToImage.generate({ prompt, images })` | `provider.chat.send({ messages: [{ role: 'user', content: [{ type: 'text', text: prompt }, ...images.map(i => ({ type: 'image', ...i }))] }], expectOutput: 'image' })` |
| `provider.textToFile.generate({ prompt, fileType })` | `provider.chat.send({ messages: [{ role: 'user', content: prompt }], expectOutput: 'file', fileType })` |
| `provider.conversation.send({ message })` | `provider.chat.send({ messages: [{ role: 'user', content: message }] })` |
| `provider.api.search(prompt)` | `provider.chat.send({ messages: [{ role: 'user', content: prompt }], search: true })` |

### 8.11 迁移对照（RunningHub）

| 旧 API | 新 API |
|--------|--------|
| `provider.textToImage.generate({ prompt })` | `provider.imageGeneration.generate({ prompt })` |
| `provider.imageToImage.generate({ prompt, images })` | `provider.imageGeneration.generate({ prompt, inputs: images.map(i => ({ type: 'image', url: i.url })) })` |
| `provider.referenceToImage.generate({ imageUrls, videoUrls })` | `provider.imageGeneration.generate({ prompt: '', inputs: [...imageUrls.map(u => ({ type: 'image', url: u })), ...videoUrls.map(u => ({ type: 'video', url: u }))] })` |
| `provider.imageTools.generate({ prompt, imageUrls })` | `provider.imageGeneration.generate({ prompt, inputs: imageUrls.map(u => ({ type: 'image', url: u })) })` |
| `provider.textToVideo.generate({ prompt })` | `provider.videoGeneration.generate({ prompt })` |
| `provider.imageToVideo.generate({ prompt, images })` | `provider.videoGeneration.generate({ prompt, inputs: images.map(i => ({ type: 'image', url: i.url })) })` |
| `provider.videoEdit.generate({ prompt, videoUrl })` | `provider.videoGeneration.generate({ prompt, inputs: [{ type: 'video', url: videoUrl }], operation: 'edit' })` |
| `provider.videoTools.generate({ type, videoUrl })` | `provider.videoGeneration.generate({ inputs: [{ type: 'video', url: videoUrl }], operation: type })` |
| `provider.motionControl.generate({ imageUrl, driveVideoUrl })` | `provider.videoGeneration.generate({ inputs: [{ type: 'image', url: imageUrl }, { type: 'video', url: driveVideoUrl }], operation: 'motion-control' })` |
| `provider.audioToVideo.generate({ audioUrl, videoUrl })` | `provider.videoGeneration.generate({ inputs: [{ type: 'audio', url: audioUrl }, { type: 'video', url: videoUrl }], operation: 'audio-to-video' })` |
| `provider.videoExtend.generate({ videoUrl })` | `provider.videoGeneration.generate({ inputs: [{ type: 'video', url: videoUrl }], operation: 'extend' })` |
| `provider.referenceToVideo.generate({ imageUrls, videoUrls })` | `provider.videoGeneration.generate({ inputs: [...imageUrls.map(u => ({ type: 'image', url: u })), ...videoUrls.map(u => ({ type: 'video', url: u }))] })` |
| `provider.videoToVideo.generate({ type, videoUrl })` | `provider.videoGeneration.generate({ inputs: [{ type: 'video', url: videoUrl }], operation: type })` |
| `provider.videoToAudio.generate({ videoUrl })` | `provider.audioGeneration.generate({ inputs: [{ type: 'video', url: videoUrl }], operation: 'extract' })` |
| `provider.textTo3D.generate({ prompt })` | `provider.model3DGeneration.generate({ prompt })` |
| `provider.imageTo3D.generate({ images, prompt })` | `provider.model3DGeneration.generate({ prompt, inputs: images.map(i => ({ type: 'image', url: i.url })) })` |
| `provider.textToLyrics.generate({ prompt })` | `provider.lyricsGeneration.generate({ prompt })` |

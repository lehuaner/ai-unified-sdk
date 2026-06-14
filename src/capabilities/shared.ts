/** 图片输入类型 */
export interface ImageInput {
  /** 图片 MIME 类型 */
  mimeType: string
  /** 图片数据（Buffer / ArrayBuffer / Base64 字符串） */
  data: Buffer | ArrayBuffer | string
}

/** 聊天消息 */
export interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

/** Token 用量 */
export interface TokenUsage {
  promptTokens: number
  completionTokens: number
  totalTokens: number
}

/** 文本增量事件 */
export interface TextDeltaEvent {
  id: string
  delta: string
  finishReason: string | null
  usage?: TokenUsage
  /** 进度阶段（如 'responding' 表示 ChatGPT 开始返回内容） */
  stage?: string
}

/** 图片项 */
export interface ImageItem {
  b64Json?: string
  url?: string
  revisedPrompt?: string
}

/** 图片用量 */
export interface ImageUsage {
  imageCount: number
}

/** 附件 */
export interface Attachment {
  id: string
  mimeType: string
  name: string
  size: number
  url?: string
}

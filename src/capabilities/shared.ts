import type { TaskHandle } from '../core/task.js'

// ── 多模态消息部分 ──

/** 文本消息部分 */
export interface TextPart {
  type: 'text'
  text: string
}

/** 图片消息部分 */
export interface ImagePart {
  type: 'image'
  mimeType: string
  data: Buffer | ArrayBuffer | string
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

// ── 聊天消息 ──

/** 聊天消息（content 既接受纯字符串也接受多模态数组） */
export interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string | MessagePart[]
}

// ── 通用媒体输入/输出 ──

/** 媒体输入 — 统一替代 images/videoUrl/audioUrl/imageUrls/videoUrls 等字段 */
export interface MediaInput {
  type: 'image' | 'video' | 'audio'
  url?: string
  data?: Buffer | ArrayBuffer | string
  mimeType?: string
}

/** 媒体输出项 — 统一替代 ImageItem/VideoItem/AudioItem */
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

// ── 泛型能力基接口 ──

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

/**
 * 能力处理过程事件(泛型)。
 *
 * progress 事件在整个生成流程中持续 yield:
 * - `stage`: 语义化阶段标识（如 'starting' | 'responding' | 'polling' | 'downloading' 等，各 Provider 自定义）
 * - `elapsed`: 从 generateStream 开始计的毫秒数，方便上层统计耗时
 * - `detail`: Provider 特有的进度明细（如轮询次数、已发现的资源 ID 等）
 */
export type CapabilityProcessEvent<T> =
  | { type: 'progress'; stage: string; progress?: number; message?: string; conversationId?: string; elapsed?: number; detail?: Record<string, unknown> }
  | { type: 'result'; data: T }

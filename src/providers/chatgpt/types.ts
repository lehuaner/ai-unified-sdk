/** ChatGPT Provider 类型定义 */

import type { LogHandler } from '../../core/config.js'
import type { HttpClient } from '../../utils/http-client.js'

// ---- 运行环境 ----

/** 运行环境配置 */
export type Environment = 'production' | 'development'

// ---- ChatGPT 客户端配置 ----

/** ChatGPT 客户端配置 */
export interface ChatGPTProviderConfig {
  /** access_token（可选，不传则使用匿名模式） */
  accessToken?: string
  /** 代理地址 */
  proxy?: string
  /** 自定义 User-Agent */
  userAgent?: string
  /** 自定义设备 ID */
  deviceId?: string
  /** 自定义会话 ID */
  sessionId?: string
  /** 账号指纹信息 */
  fingerprint?: ChatGPTFingerprint
  /** Provider 级请求超时（毫秒），覆盖 SDK 全局默认值 */
  timeout?: number
  /** 生图轮询超时（秒） */
  imagePollTimeout?: number
  /** 生图轮询初始等待（秒） */
  imagePollInitialWait?: number
  /** 生图轮询间隔（秒） */
  imagePollInterval?: number
  /** 是否启用图片二次确认 */
  imageCheckBeforeHit?: boolean
  /** 是否启用图片稳定等待 */
  imageSettleEnabled?: boolean
  /** 图片稳定等待时间（秒） */
  imageSettleSecs?: number
  /** 日志处理器，接收 SDK 内部操作日志 */
  logHandler?: LogHandler
  /** 日志级别，默认 'warn'（生产环境）或 'debug'（开发环境） */
  logLevel?: 'debug' | 'info' | 'warn' | 'error' | 'silent'
  /** 运行环境，影响日志详细程度和默认行为。默认 'production' */
  environment?: Environment
}

/** 浏览器指纹 */
export interface ChatGPTFingerprint {
  userAgent?: string
  impersonate?: string
  oaiDeviceId?: string
  oaiSessionId?: string
  secChUa?: string
  secChUaMobile?: string
  secChUaPlatform?: string
}

/** Sentinel Chat Requirements 响应 */
export interface ChatRequirementsResponse {
  token: string
  proofofwork?: { required: boolean; seed: string; difficulty: string }
  turnstile?: { required: boolean; dx?: string }
  arkose?: { required: boolean }
  so_token?: string
}

/** Chat Requirements Token 集合 */
export interface ChatRequirements {
  token: string
  proofToken: string
  turnstileToken: string
  soToken: string
  rawFinalize: Record<string, unknown> | null
}

/** 图片上传元数据 */
export interface ImageUploadMeta {
  fileId: string
  fileName: string
  fileSize: number
  mimeType: string
  width: number
  height: number
}

/** 通用文件上传元数据 */
export interface FileUploadMeta {
  fileId: string
  fileName: string
  fileSize: number
  mimeType: string
  width?: number
  height?: number
}

/** 图片文件下载结果 */
export interface ImageDownloadResult {
  fileId: string
  sedimentId: string
  downloadUrl: string
  data: Buffer
}

/** 图片轮询进度事件（每次轮询循环 yield 一次） */
export interface PollImageProgress {
  /** 从开始轮询计的已耗时（毫秒） */
  elapsed: number
  /** 第几次尝试（从 1 开始） */
  attempt: number
  /** 当前已发现的 file IDs（累积） */
  fileIds: string[]
  /** 当前已发现的 sediment IDs（累积） */
  sedimentIds: string[]
  /** 是否为最终结果（成功完成时为 true） */
  isFinal: boolean
}

/** 解析图片 URL 进度事件 */
export type ResolveImageProgress =
  | { kind: 'poll'; elapsed: number; attempt: number; fileIds: string[]; sedimentIds: string[]; isFinal: boolean }
  | { kind: 'urls'; urls: string[] }

/** 对话 SSE 事件状态 */
export interface ConversationState {
  text: string
  rawText: string
  conversationId: string
  fileIds: string[]
  sedimentIds: string[]
  blocked: boolean
  toolInvoked: boolean | null
  turnUseCase: string
}

/** 对话事件 */
export interface ConversationEvent {
  type: string
  text: string
  conversationId: string
  fileIds: string[]
  sedimentIds: string[]
  blocked: boolean
  toolInvoked: boolean | null
  turnUseCase: string
  delta?: string
  raw?: Record<string, unknown>
  done?: boolean
  payload?: string
  /** 进度阶段（如 'responding' 表示 ChatGPT 开始返回内容） */
  stage?: string
}

/** 图片输出 */
export interface ImageOutput {
  kind: 'progress' | 'message' | 'result'
  model: string
  index: number
  total: number
  created: number
  text: string
  upstreamEventType: string
  data: Array<Record<string, unknown>>
  accountEmail: string
  conversationId: string
}

/** 后端任务 */
export interface BackendTask {
  taskId?: string
  conversationId?: string
  originalConversationId?: string
  imageGenMessage?: {
    metadata?: Record<string, unknown>
    content?: {
      content_type?: string
      parts?: unknown[]
    }
    author?: {
      role?: string
    }
  }
  [key: string]: unknown
}

/** 账号信息 */
export interface ChatGPTUserInfo {
  email?: string
  userId?: string
  type: string
  quota: number
  imageQuotaUnknown: boolean
  limitsProgress: unknown[]
  defaultModelSlug?: string
  restoreAt?: string
  status: string
}

/** 可编辑文件产物 */
export interface EditableFileArtifact {
  attachmentId: string
  fileId: string
  name: string
  mimeType: string
  createTime: number
  authorRole: string
  sandboxPath: string
  messageId: string
}

/** 可编辑文件导出结果（付费账户路径 — @untested） */
export interface EditableFileExportResult {
  conversationId: string
  primaryPath: string
  zipPath: string
}

/** Sandbox 文件生成结果（免费账户路径） */
export interface SandboxFileResult {
  conversationId: string
  /** 所有提取到的 sandbox 文件路径 */
  sandboxPaths: string[]
  /** 主文件路径（如 /mnt/data/xxx.pptx 或 /mnt/data/xxx.psd） */
  primaryPath: string
  /** ZIP 资源包路径（可能为 null） */
  zipPath: string | null
  /** assistant 最终消息 ID（用于 sandbox 文件下载 API 的 message_id 参数） */
  messageId: string
}

/** 搜索结果 */
export interface SearchResult {
  conversationId: string
  status: string
  answer: string
  sources: Array<{
    title: string
    url: string
    snippet: string
    sourceType: string
  }>
  assistantMessageId: string
  createTime: number
}

/** Codex 响应事件 */
export interface CodexResponseEvent {
  type?: string
  id?: string
  status?: string
  response?: Record<string, unknown>
  item?: Record<string, unknown>
  output?: unknown[]
  delta?: string
  error?: { type?: string; code?: string; message?: string }
  [key: string]: unknown
}

// ---- ChatGPT 对话数据结构（替换 Record<string, unknown>） ----

/** 消息作者 */
export interface ChatGPTAuthor {
  role: string
}

/** 消息内容 */
export interface ChatGPTTextContent {
  content_type: 'text'
  parts: string[]
}

/** 多模态文本内容 */
export interface ChatGPTMultimodalContent {
  content_type: 'multimodal_text'
  parts: unknown[]
}

/** 代码执行输出 */
export interface ChatGPTExecutionContent {
  content_type: 'execution_output'
  text: string
}

/** 模型可编辑上下文 */
export interface ChatGPTModelEditableContext {
  content_type: 'model_editable_context'
  parts: unknown[]
}

/** 代码内容 */
export interface ChatGPTCodeContent {
  content_type: 'code'
  text: string
}

/** 消息内容联合类型 */
export type ChatGPTMessageContent =
  | ChatGPTTextContent
  | ChatGPTMultimodalContent
  | ChatGPTExecutionContent
  | ChatGPTModelEditableContext
  | ChatGPTCodeContent
  | ({ content_type: string; [key: string]: unknown })

/** 附件元数据 */
export interface ChatGPTAttachment {
  id?: string
  file_id?: string
  name?: string
  file_name?: string
  filename?: string
  mime_type?: string
  mimeType?: string
  asset_pointer?: string
  sandbox_path?: string
  size?: number
  width?: number
  height?: number
  source?: string
  is_big_paste?: boolean
}

/** 消息元数据 */
export interface ChatGPTMessageMetadata {
  attachments?: ChatGPTAttachment[]
  async_task_type?: string
  is_error?: boolean
  developer_mode_connector_ids?: string[]
  selected_sources?: string[]
  selected_github_repos?: string[]
  selected_all_github_repos?: boolean
  serialization_metadata?: { custom_symbol_offsets: string[] }
  [key: string]: unknown
}

/** ChatGPT 消息 */
export interface ChatGPTMessage {
  id: string
  author: ChatGPTAuthor
  content: ChatGPTMessageContent
  status: string
  end_turn?: boolean
  channel?: string
  create_time?: number
  metadata?: ChatGPTMessageMetadata
  [key: string]: unknown
}

/** 对话映射节点 */
export interface ChatGPTConversationNode {
  message?: ChatGPTMessage
  children?: string[]
  parent?: string
  [key: string]: unknown
}

/** ChatGPT 对话完整结构 */
export interface ChatGPTConversation {
  mapping: Record<string, ChatGPTConversationNode>
  conversation_id?: string
  title?: string
  create_time?: number
  update_time?: number
  [key: string]: unknown
}

// ---- 请求选项 ----

/** HTTP 请求选项 */
export interface RequestOptions {
  headers?: Record<string, string>
  body?: unknown
  /** 单次请求超时（毫秒），第三层：覆盖 Provider 级默认值 */
  timeout?: number
}

// ---- IChatGPTApiClient 接口 ----

/** ChatGPT API 客户端接口 */
export interface IChatGPTApiClient {
  // Getters / Setters
  baseUrl: string
  clientVersion: string
  clientBuildNumber: string
  accessToken: string
  userAgent: string
  imagePollTimeout: number
  imagePollInitialWait: number
  imagePollInterval: number
  client: HttpClient
  defaultTimeout: number

  // 核心方法
  buildHeaders(path: string, extra?: Record<string, string>): Record<string, string>
  request(method: string, path: string, options?: RequestOptions): Promise<Response>

  // 对话方法
  bootstrap(): Promise<void>
  getChatRequirements(): Promise<ChatRequirements>
  conversationHeaders(path: string, requirements: ChatRequirements): Record<string, string>
  chatTarget(): { path: string; timezone: string; timezoneOffsetMin: number }
  streamConversation(messages?: Array<Record<string, unknown>>, model?: string, prompt?: string): AsyncIterable<string>
  getConversation(conversationId: string): Promise<ChatGPTConversation>
  queryBackendTasks(conversationId?: string, taskId?: string): Promise<BackendTask[]>
  checkTaskError(task: BackendTask): { isError: boolean; errorMsg: string; metadata: Record<string, unknown> }
  isAssistantTurnComplete(conversation: ChatGPTConversation): { completed: boolean; messageId: string; contentType: string; text: string }

  // 图片方法
  imageModelSlug(model: string): string
  pollImageResults(conversationId: string, timeoutSecs?: number, initialFileIds?: string[], initialSedimentIds?: string[]): AsyncGenerator<PollImageProgress>
  resolveImageUrls(conversationId: string, fileIds: string[], sedimentIds: string[], poll?: boolean): AsyncGenerator<ResolveImageProgress>
  getFileDownloadUrl(fileId: string): Promise<string>
  getAttachmentDownloadUrl(conversationId: string, attachmentId: string): Promise<string>
  downloadImageBytes(urls: string[]): Promise<Buffer[]>
  uploadImage(imageData: string, fileName?: string): Promise<ImageUploadMeta>
  prepareImageConversation(prompt: string, requirements: ChatRequirements, model: string): Promise<string>
  startImageGeneration(prompt: string, requirements: ChatRequirements, conduitToken: string, model: string, references?: ImageUploadMeta[]): Promise<Response>
  streamPictureConversation(prompt: string, model: string, images: string[]): AsyncIterable<string>

  // 文件方法
  exportEditableFile(prompt: string, fileType: 'psd' | 'ppt', images?: string[]): Promise<EditableFileExportResult>
  downloadEditableFile(url: string): Promise<Buffer>
  downloadSandboxFile(conversationId: string, sandboxPath: string, messageId?: string): Promise<Buffer>
  generateSandboxFile(prompt: string, fileType: 'psd' | 'ppt', images?: string[]): Promise<SandboxFileResult>
  uploadFile(fileData: string | Buffer, fileName: string, mimeType: string, useCase?: 'multimodal' | 'file_upload'): Promise<FileUploadMeta>

  // 用户方法
  getUserInfo(): Promise<ChatGPTUserInfo>
  listModels(): Promise<{ object: string; data: Array<Record<string, unknown>> }>
}

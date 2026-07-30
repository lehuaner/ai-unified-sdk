/** RunningHub 专属类型定义 */

// ── 基础响应 ──

export interface RHResponse<T = unknown> {
  code: number
  message: string
  data: T
}

// ── Provider 配置 ──

export interface RunningHubProviderConfig {
  apiKey: string
  baseUrl?: string
  proxy?: string
  cookie?: string
  environment?: 'production' | 'development'
  logLevel?: 'debug' | 'info' | 'warn' | 'error' | 'silent'
}

// ── 任务相关 ──

export type TaskStatus = 'RUNNING' | 'SUCCESS' | 'FAILED' | 'CANCELLED'

export interface TaskCreateResult {
  taskId: string
  status?: string
}

export interface TaskResult {
  url: string
  nodeId: string
  outputType: string
  fileUrl?: string
  fileName?: string
}

export interface TaskUsage {
  consumeMoney?: number
  consumeCoins?: number
  thirdPartyConsumeMoney?: number
  taskCostTime?: number
}

export interface TaskQueryResult {
  taskId: string
  status: TaskStatus
  results?: TaskResult[]
  usage?: TaskUsage
  errorMessage?: string
  failedReason?: unknown
  errorCode?: string
}

// ── 模型定义 ──

export interface ModelInfo {
  name: string
  endpoint: string
  description: string
  category: string
  docUrl: string
  params?: Array<{ name: string; type: string; required: boolean; enum?: string[]; default?: string; description?: string }>
}

export type ModelCategory =
  | 'image-to-video'
  | 'start-end-frame'
  | 'reference-to-video'
  | 'text-to-video'
  | 'video-edit'
  | 'video-tools'
  | 'motion-control'
  | 'audio-to-video'
  | 'video-extend'
  | 'video-to-video'
  | 'text-to-image'
  | 'image-to-image'
  | 'image-tools'
  | 'reference-to-image'
  | 'text-to-audio'
  | 'text-to-music'
  | 'text-to-lyrics'
  | 'video-to-audio'
  | 'text-to-3d'
  | 'image-to-3d'
  | 'text-to-text'

export type VideoToVideoType =
  | 'edit'
  | 'super-resolution'
  | 'frame-rate'
  | 'subtitle-removal'
  | 'motion-control'
  | 'extend'
  | 'audio-to-video'

// ── 账户状态 ──

export interface AccountStatus {
  remainCoins: number
  remainMoney: number
  currency: string
  currentTaskCounts: number
  apiType: string
}

export interface ApiKeyInfo {
  key: string
  status: string
  quotaUsed: number
}

export interface QueueStatus {
  apiKeyType: string
  concurrentLimit: number
  runningCount: number
  queuedCount: number
  totalCurrentTasks: number
}

// ── ComfyUI ──

export interface ComfyUIWorkflow {
  workflowId: string
  prompt: string
}

export interface ComfyUINodeInfo {
  nodeId: string
  fieldName: string
  fieldValue: string
}

export interface ComfyUITaskOptions {
  workflowId: string
  nodeInfoList?: ComfyUINodeInfo[]
  instanceType?: 'default' | 'plus'
  usePersonalQueue?: boolean
  addMetadata?: boolean
  webhookUrl?: string
  workflow?: Record<string, unknown>
  retainSeconds?: number
}

// ── AI App ──

export interface AIAppRunOptions {
  appId: string
  nodeInfoList: ComfyUINodeInfo[]
  instanceType?: 'default' | 'plus'
  usePersonalQueue?: boolean
  webhookUrl?: string
  retainSeconds?: number
}

export interface AIAppDemo {
  nodeInfoList: ComfyUINodeInfo[]
}

// ── 搜索/浏览 ──

export interface WorkflowRecord {
  id: string
  name: string
  owner: { id: string; name: string }
  statisticsInfo: { useCount: number; likeCount: number }
  tags: Array<{ name: string }>
  instanceType?: string
  avgRunningSeconds?: number
}

export interface SearchResult {
  records: WorkflowRecord[]
  total: number
  pages: number
  current: number
}

// ── Webhook ──

export interface WebhookDetail {
  id: string
  callbackStatus: string
  retryCount: number
  webhookUrl: string
}

// ── LoRA ──

export interface LoRAUploadUrl {
  fileName: string
  url: string
}

// ── WebSocket ──
//
// WSS 进度事件类型统一定义在 utils/wss-monitor.ts 的 WssProgressEvent（含 execution_failed）。
// 此处不再重复定义，避免两份枚举不一致导致消费者无法窄化失败分支。
// 使用方式：import type { WssProgressEvent } from './utils/wss-monitor.js'

// ── 下载结果 ──

export interface DownloadResult {
  url: string
  filename: string
  mimeType?: string
  requiresAuth: boolean
  authHeaders?: Record<string, string>
}

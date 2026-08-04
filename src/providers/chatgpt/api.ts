/**
 * ChatGPT Web 后端 API 客户端
 *
 * 重构后的薄委托层：所有业务逻辑已拆分到子模块，
 * 本文件仅负责组装 ApiContext 和委托调用。
 *
 * 子模块：
 * - api-context.ts    — 共享状态与核心方法（HTTP、日志、bootstrap）
 * - api-helpers.ts    — 通用工具函数（SSE、payload、去重）
 * - api-conversation.ts — 对话方法
 * - api-image.ts      — 图片方法
 * - api-file.ts       — 文件方法
 */

import type {
  ChatGPTProviderConfig,
  ChatRequirements,
  ChatGPTUserInfo,
  ChatGPTConversation,
  BackendTask,
  ImageUploadMeta,
  FileUploadMeta,
  EditableFileExportResult,
  SandboxFileResult,
  IChatGPTApiClient,
  PollImageProgress,
  ResolveImageProgress,
  RequestOptions,
} from './types.js'
import { ApiContext } from './api-context.js'
import {
  isAssistantTurnComplete,
  buildConversationPayload,
} from './api-helpers.js'
import {
  streamConversation,
  getConversation,
  queryBackendTasks,
  checkTaskError,
} from './api-conversation.js'
import {
  imageModelSlug,
  pollImageResults,
  resolveImageUrls,
  getFileDownloadUrl,
  getAttachmentDownloadUrl,
  downloadImageBytes,
  uploadImage,
  prepareImageConversation,
  startImageGeneration,
  streamPictureConversation,
} from './api-image.js'
import {
  exportEditableFile,
  downloadEditableFile,
  downloadSandboxFile,
  generateSandboxFile,
  uploadFile,
} from './api-file.js'
import {
  SHORT_TIMEOUT_MS,
  NORMAL_TIMEOUT_MS,
} from './constants.js'
import { AuthenticationError, NetworkError } from '../../core/errors.js'

/** ChatGPT Web 后端 API 客户端 */
export class ChatGPTApiClient implements IChatGPTApiClient {
  private _ctx: ApiContext

  /** 获取内部 ApiContext（供能力实现使用） */
  get ctx(): ApiContext { return this._ctx }

  // ---- Public Getters ----
  get baseUrl() { return this._ctx.baseUrl }
  get clientVersion() { return this._ctx.clientVersion }
  set clientVersion(v: string) { this._ctx.clientVersion = v }
  get clientBuildNumber() { return this._ctx.clientBuildNumber }
  set clientBuildNumber(v: string) { this._ctx.clientBuildNumber = v }
  get accessToken() { return this._ctx.accessToken }
  get userAgent() { return this._ctx.userAgent }
  get imagePollTimeout() { return this._ctx.imagePollTimeout }
  get imagePollInitialWait() { return this._ctx.imagePollInitialWait }
  get imagePollInterval() { return this._ctx.imagePollInterval }
  get client() { return this._ctx.client }
  get defaultTimeout() { return this._ctx.defaultTimeout }

  constructor(config: ChatGPTProviderConfig = {}) {
    this._ctx = new ApiContext(config)
  }

  // ---- 核心方法（委托给 ApiContext） ----

  buildHeaders(path: string, extra?: Record<string, string>): Record<string, string> {
    return this._ctx.buildHeaders(path, extra)
  }

  request(method: string, path: string, options?: RequestOptions): Promise<Response> {
    return this._ctx.request(method, path, options)
  }

  // ---- 对话方法（委托给 api-conversation） ----

  bootstrap(): Promise<void> {
    return this._ctx.bootstrap()
  }

  getChatRequirements(): Promise<ChatRequirements> {
    return this._ctx.getChatRequirements()
  }

  conversationHeaders(path: string, requirements: ChatRequirements): Record<string, string> {
    return this._ctx.conversationHeaders(path, requirements)
  }

  chatTarget(): { path: string; timezone: string; timezoneOffsetMin: number } {
    return this._ctx.chatTarget()
  }

  conversationPayload(messages: Array<Record<string, unknown>>, model: string, timezone: string): Record<string, unknown> {
    const { timezoneOffsetMin } = this._ctx.chatTarget()
    return buildConversationPayload(messages, model, timezone, timezoneOffsetMin)
  }

  streamConversation(messages?: Array<Record<string, unknown>>, model?: string, prompt?: string): AsyncIterable<string> {
    return streamConversation(this._ctx, messages, model, prompt)
  }

  getConversation(conversationId: string): Promise<ChatGPTConversation> {
    return getConversation(this._ctx, conversationId)
  }

  queryBackendTasks(conversationId?: string, taskId?: string): Promise<BackendTask[]> {
    return queryBackendTasks(this._ctx, conversationId, taskId)
  }

  checkTaskError(task: BackendTask): { isError: boolean; errorMsg: string; metadata: Record<string, unknown> } {
    return checkTaskError(task)
  }

  isAssistantTurnComplete(conversation: ChatGPTConversation): { completed: boolean; messageId: string; contentType: string; text: string } {
    return isAssistantTurnComplete(conversation)
  }

  // ---- 图片方法（委托给 api-image） ----

  imageModelSlug(model: string): string {
    return imageModelSlug(model)
  }

  pollImageResults(conversationId: string, timeoutSecs?: number, initialFileIds?: string[], initialSedimentIds?: string[]): AsyncGenerator<PollImageProgress> {
    return pollImageResults(this._ctx, conversationId, timeoutSecs, initialFileIds, initialSedimentIds)
  }

  resolveImageUrls(conversationId: string, fileIds: string[], sedimentIds: string[], poll?: boolean): AsyncGenerator<ResolveImageProgress> {
    return resolveImageUrls(this._ctx, conversationId, fileIds, sedimentIds, poll)
  }

  getFileDownloadUrl(fileId: string): Promise<string> {
    return getFileDownloadUrl(this._ctx, fileId)
  }

  getAttachmentDownloadUrl(conversationId: string, attachmentId: string): Promise<string> {
    return getAttachmentDownloadUrl(this._ctx, conversationId, attachmentId)
  }

  downloadImageBytes(urls: string[]): Promise<Buffer[]> {
    return downloadImageBytes(this._ctx, urls)
  }

  uploadImage(imageData: string, fileName?: string): Promise<ImageUploadMeta> {
    return uploadImage(this._ctx, imageData, fileName)
  }

  prepareImageConversation(prompt: string, requirements: ChatRequirements, model: string): Promise<string> {
    return prepareImageConversation(this._ctx, prompt, requirements, model)
  }

  startImageGeneration(prompt: string, requirements: ChatRequirements, conduitToken: string, model: string, references?: ImageUploadMeta[]): Promise<Response> {
    return startImageGeneration(this._ctx, prompt, requirements, conduitToken, model, references)
  }

  streamPictureConversation(prompt: string, model: string, images: string[]): AsyncIterable<string> {
    return streamPictureConversation(this._ctx, prompt, model, images)
  }

  // ---- 文件方法（委托给 api-file） ----

  exportEditableFile(prompt: string, fileType: 'psd' | 'ppt', images?: string[]): Promise<EditableFileExportResult> {
    return exportEditableFile(this._ctx, prompt, fileType, images)
  }

  downloadEditableFile(url: string): Promise<Buffer> {
    return downloadEditableFile(this._ctx, url)
  }

  downloadSandboxFile(conversationId: string, sandboxPath: string, messageId?: string): Promise<Buffer> {
    return downloadSandboxFile(this._ctx, conversationId, sandboxPath, messageId)
  }

  generateSandboxFile(prompt: string, fileType: 'psd' | 'ppt', images?: string[]): Promise<SandboxFileResult> {
    return generateSandboxFile(this._ctx, prompt, fileType, images)
  }

  uploadFile(fileData: string | Buffer, fileName: string, mimeType: string, useCase?: 'multimodal' | 'file_upload'): Promise<FileUploadMeta> {
    return uploadFile(this._ctx, fileData, fileName, mimeType, useCase)
  }

  // ---- 用户方法 ----

  /** 获取账号信息 */
  async getUserInfo(): Promise<ChatGPTUserInfo> {
    this._ctx.logger.log('debug', '获取用户信息')
    if (!this.accessToken) throw new AuthenticationError({ message: '需要 access_token', authType: 'token_expired', provider: 'chatgpt' })

    const [meRes, initRes, accountRes] = await Promise.all([
      this._ctx.request('GET', '/backend-api/me', { timeout: SHORT_TIMEOUT_MS }),
      this._ctx.request('POST', '/backend-api/conversation/init', {
        headers: { 'Content-Type': 'application/json' },
        body: { gizmo_id: null, requested_default_model: null, conversation_id: null, timezone_offset_min: -480 },
        timeout: SHORT_TIMEOUT_MS,
      }),
      this._ctx.request('GET', '/backend-api/accounts/check/v4-2023-04-27?timezone_offset_min=-480', { timeout: SHORT_TIMEOUT_MS }),
    ])

    const mePayload = await meRes.json() as Record<string, unknown>
    const initPayload = await initRes.json() as Record<string, unknown>
    const accountPayload = await accountRes.json() as Record<string, unknown>

    const defaultAccount = ((accountPayload.accounts as Record<string, unknown>)?.default as Record<string, unknown>)?.account as Record<string, unknown> ?? {}
    const planType = String(defaultAccount.plan_type ?? 'free')
    const limitsProgress = Array.isArray(initPayload.limits_progress) ? initPayload.limits_progress : []

    let quota = 0
    let restoreAt: string | undefined
    let imageQuotaUnknown = true
    for (const item of limitsProgress) {
      const entry = item as Record<string, unknown>
      if (entry.feature_name === 'image_gen') {
        quota = Number(entry.remaining ?? 0)
        restoreAt = entry.reset_after ? String(entry.reset_at ?? entry.reset_after) : undefined
        imageQuotaUnknown = false
        break
      }
    }

    const result: ChatGPTUserInfo = {
      email: mePayload.email as string | undefined,
      userId: mePayload.id as string | undefined,
      type: planType,
      quota,
      imageQuotaUnknown,
      limitsProgress,
      defaultModelSlug: initPayload.default_model_slug as string | undefined,
      restoreAt,
      status: imageQuotaUnknown && planType.toLowerCase() !== 'free' ? '正常' : (quota === 0 ? '限流' : '正常'),
    }
    this._ctx.logger.log('info', '获取用户信息完成', { email: result.email, type: result.type, quota: result.quota, status: result.status })
    return result
  }

  /** 获取模型列表 */
  async listModels(): Promise<{ object: string; data: Array<Record<string, unknown>> }> {
    await this._ctx.bootstrap()
    const path = this.accessToken
      ? '/backend-api/models?history_and_training_disabled=false'
      : '/backend-anon/models?iim=false&is_gizmo=false'
    const route = this.accessToken ? '/backend-api/models' : '/backend-anon/models'
    const response = await this._ctx.request('GET', path, {
      headers: this._ctx.buildHeaders(route),
      timeout: NORMAL_TIMEOUT_MS,
    })
    if (!response.ok) throw new NetworkError({ message: `获取模型列表失败: HTTP ${response.status}`, retryable: true, provider: 'chatgpt' })
    const data = await response.json() as { models?: Array<Record<string, unknown>> }
    const result: Array<Record<string, unknown>> = []
    const seen = new Set<string>()
    for (const item of data.models ?? []) {
      const slug = String(item.slug ?? '').trim()
      if (!slug || seen.has(slug)) continue
      seen.add(slug)
      result.push({
        id: slug,
        object: 'model',
        created: Number(item.created ?? 0),
        owned_by: String(item.owned_by ?? 'chatgpt'),
        permission: [],
        root: slug,
        parent: null,
      })
    }
    result.sort((a, b) => String(a.id).localeCompare(String(b.id)))
    return { object: 'list', data: result }
  }
}

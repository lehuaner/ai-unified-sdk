/** AI SDK - 多厂商AI能力聚合SDK */

// Core
export * from './core/index.js'

// Capabilities
export * from './capabilities/index.js'

// Auth
export * from './auth/index.js'

// Utils (选择性导出)
export { parseSSEStream, iterSSEPayloads, type SSEEvent } from './utils/sse.js'
export { retry, sleep } from './utils/retry.js'
export { pollUntil, pollUntilStream, type PollUntilOptions, type PollResult } from './utils/poll.js'
export { safeRequest, checkHttpStatus } from './utils/http-error.js'
export { decodeJwtPayload, getJwtExpiry, isJwtExpired, getJwtEmail } from './utils/jwt.js'
export { guessMimeType } from './utils/mime.js'
export { bufferToDataUri } from './utils/base64.js'
export { DEFAULT_USER_AGENT, DEFAULT_SEC_CH_UA, buildBrowserHeaders } from './core/constants.js'
export { pLimit, pMap } from './utils/concurrency.js'
export { base64ToBuffer, bufferToBase64, isDataUri, extractMimeFromDataUri } from './utils/base64.js'
export { toBuffer, validateImage, validateFile } from './utils/file.js'
export { newUuid } from './utils/uuid.js'

export { HttpClient, type HttpClientOptions, type RetryStrategy } from './utils/http-client.js'

// Browser Pool（共享浏览器池，页面抓取等功能复用）
export { BrowserPool, BrowserWrapper, getAntiDetectionScript, BrowserPoolError } from './browser/index.js'
export type { BrowserPoolOptions, PageHandle } from './browser/index.js'

// Providers
export { ChatGPTProvider, ChatGPTApiClient } from './providers/chatgpt/index.js'
export type { ChatGPTProviderConfig, ChatRequirements, ChatRequirementsResponse, ImageUploadMeta, FileUploadMeta, ConversationState, ConversationEvent, ChatGPTUserInfo, ChatGPTFingerprint } from './providers/chatgpt/types.js'

export { RunningHubProvider } from './providers/runninghub/index.js'
export type { RunningHubProviderOptions } from './providers/runninghub/index.js'
export { API_PATHS } from './providers/runninghub/constants.js'
export type {
  RHResponse,
  TaskStatus,
  TaskCreateResult,
  TaskQueryResult,
  ModelInfo,
  ModelCategory,
  AccountStatus as RHAccountStatus,
  ApiKeyInfo,
  QueueStatus,
  ComfyUITaskOptions,
  AIAppRunOptions,
  SearchResult as RHSearchResult,
  WorkflowRecord,
  DownloadResult,
} from './providers/runninghub/types.js'

// SDK 主类
export { AISDK, type ProviderConfigs } from './sdk.js'

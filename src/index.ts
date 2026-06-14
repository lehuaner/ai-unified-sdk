/** AI SDK - 多厂商AI能力聚合SDK */

// Core
export * from './core/index.js'

// Capabilities
export * from './capabilities/index.js'

// Auth
export * from './auth/index.js'

// Utils (选择性导出)
export { parseSSEStream, iterSSEPayloads, type SSEEvent } from './utils/sse.js'
export { retry } from './utils/retry.js'
export { pLimit, pMap } from './utils/concurrency.js'
export { base64ToBuffer, bufferToBase64, isDataUri, extractMimeFromDataUri } from './utils/base64.js'
export { toBuffer, validateImage, validateFile } from './utils/file.js'
export { newUuid } from './utils/uuid.js'

export { HttpClient, type HttpClientOptions, type RetryStrategy } from './utils/http-client.js'

// Providers
export { ChatGPTProvider, ChatGPTApiClient } from './providers/chatgpt/index.js'
export type { ChatGPTProviderConfig, ChatRequirements, ChatRequirementsResponse, ImageUploadMeta, ConversationState, ConversationEvent, ImageOutput, BackendTask, ChatGPTUserInfo, SearchResult, EditableFileArtifact, EditableFileExportResult, CodexResponseEvent, ChatGPTFingerprint } from './providers/chatgpt/types.js'

// SDK 主类
export { AISDK, type ProviderConfigs } from './sdk.js'

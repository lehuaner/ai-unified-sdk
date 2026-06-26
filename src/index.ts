/** AI SDK - 多厂商AI能力聚合SDK */

// Core
export * from './core/index.js'
export * from './routing/index.js'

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

// Browser Pool（共享浏览器池，验证码与页面抓取等功能复用）
export { BrowserPool, BrowserWrapper, getAntiDetectionScript, BrowserPoolError } from './browser/index.js'
export type { BrowserPoolOptions, PageHandle } from './browser/index.js'

// Captcha（字节验证码服务 + 产品适配器）
export {
  ByteDanceCaptcha,
  CaptchaEngine,
  CookieJar,
  CaptchaHttpClient,
  buildCaptchaUrl,
  DEFAULTS,
  detectGap,
  findSliderButton,
  dragSlider,
  delay,
  CaptchaError,
  BaseAdapter,
  JimengAdapter,
  XiaoYunqueAdapter,
  hexEncode,
  xorHexEncode,
  genVerifyFp,
  genLogId,
} from './providers/bytedance/captcha/index.js'

export type {
  CaptchaChallenge,
  CaptchaSolution,
  SolveOptions,
  ByteDanceCaptchaOptions,
  CaptchaParams,
  SolveResult,
  CaptchaUrlParams,
  GapResult,
  SliderButtonInfo,
  DragOptions,
  RequestOptions,
  HttpResponse,
  TriggerParams,
  VerifiedResult,
  BaseAdapterOptions,
  JimengAdapterOptions,
  XiaoYunqueAdapterOptions,
} from './providers/bytedance/captcha/index.js'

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

export { ByteDanceProvider } from './providers/bytedance/index.js'
export type { ByteDanceConfig } from './providers/bytedance/index.js'
export { ByteDanceQrLogin } from './providers/bytedance/index.js'
export type { ByteDanceQrLoginOptions, UploadResult } from './providers/bytedance/index.js'

export { PippitProvider } from './providers/bytedance/pippit/index.js'
export type { PippitProviderConfig } from './providers/bytedance/pippit/index.js'
export { XiaoYunqueProvider } from './providers/bytedance/xyq/index.js'
export type { XiaoYunqueConfig } from './providers/bytedance/xyq/index.js'

// SDK 主类
export { AISDK, type ProviderConfigs } from './sdk.js'

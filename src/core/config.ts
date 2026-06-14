/** SDK 全局配置体系 */
export interface SDKConfig {
  timeout: number
  maxRetries: number
  retryDelay: number
  sseReconnectAttempts: number
  sseReconnectDelay: number
  maxConcurrency: number
  maxContextLength: number
  logLevel: 'debug' | 'info' | 'warn' | 'error' | 'silent'
  logHandler?: LogHandler
  cacheEnabled: boolean
  cacheTTL: number
  maxImageSize: number
  maxFileSize: number
  allowedImageTypes: string[]
  allowedFileTypes: string[]
}

/** 日志处理器类型 */
export type LogHandler = (level: string, message: string, meta: Record<string, unknown>) => void

/** 默认配置 */
export const DEFAULT_CONFIG: SDKConfig = {
  timeout: 30000,
  maxRetries: 3,
  retryDelay: 1000,
  sseReconnectAttempts: 2,
  sseReconnectDelay: 2000,
  maxConcurrency: 3,
  maxContextLength: 128000,
  logLevel: 'warn',
  cacheEnabled: false,
  cacheTTL: 60,
  maxImageSize: 20 * 1024 * 1024,
  maxFileSize: 50 * 1024 * 1024,
  allowedImageTypes: ['image/png', 'image/jpeg', 'image/webp', 'image/gif'],
  allowedFileTypes: [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'image/vnd.adobe.photoshop',
    'application/zip',
  ],
}

/** 合并配置（三层覆盖：全局默认 → SDK实例 → Provider → 单次请求） */
export function mergeConfig(
  base: SDKConfig,
  ...overrides: Array<Partial<SDKConfig> | undefined>
): SDKConfig {
  let result = { ...base }
  for (const override of overrides) {
    if (override) result = { ...result, ...override }
  }
  return result
}

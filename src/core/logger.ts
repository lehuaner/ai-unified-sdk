import type { LogHandler } from './config.js'

export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'silent'

export const LOG_LEVELS: Record<string, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
  silent: 4,
}

export interface LoggerOptions {
  logHandler?: LogHandler
  logLevel?: LogLevel
  environment?: 'production' | 'development'
}

export interface Logger {
  log(level: string, message: string, meta?: Record<string, unknown>): void
  isDev: boolean
}

export function createLogger(options: LoggerOptions): Logger {
  const handler = options.logHandler
  const level = options.logLevel ?? (options.environment === 'development' ? 'debug' : 'warn')
  const isDev = options.environment === 'development'

  function log(levelStr: string, message: string, meta?: Record<string, unknown>): void {
    if (!handler) return
    const currentPriority = LOG_LEVELS[level] ?? 2
    const msgPriority = LOG_LEVELS[levelStr] ?? 0
    if (msgPriority < currentPriority) return

    if (!isDev && meta) {
      const filtered: Record<string, unknown> = {}
      for (const [key, value] of Object.entries(meta)) {
        if (key === 'conversation' && typeof value === 'object' && value !== null) {
          filtered[key] = `{conversation, keys=${Object.keys(value).join(',')}}`
        } else {
          filtered[key] = value
        }
      }
      handler(levelStr, message, filtered)
      return
    }
    handler(levelStr, message, meta ?? {})
  }

  return { log, isDev }
}

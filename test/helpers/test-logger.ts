/**
 * 测试日志辅助
 *
 * 在 E2E 测试期间启用最细粒度日志，保存到 e2e records 目录。
 * 日志按日期分文件，格式为 JSONL（每行一条 JSON 记录）。
 *
 * 使用方式：
 *   const logger = createTestLogger('chatgpt', 'image-to-image')
 *   logger.debug('uploadImage', { fileId: 'xxx', width: 1024 })
 *   logger.flush()  // 测试结束时确保日志写入磁盘
 */

import { writeFileSync, mkdirSync, existsSync, appendFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dirname } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const RECORDS_ROOT = join(__dirname, '..', 'e2e-records')

export type LogLevel = 'debug' | 'info' | 'warn' | 'error'

interface LogEntry {
  ts: string
  level: LogLevel
  scope: string
  message: string
  data?: Record<string, unknown>
}

export interface TestLogger {
  debug(scope: string, message: string, data?: Record<string, unknown>): void
  info(scope: string, message: string, data?: Record<string, unknown>): void
  warn(scope: string, message: string, data?: Record<string, unknown>): void
  error(scope: string, message: string, data?: Record<string, unknown>): void
  /** 通用日志方法（SDK logHandler 回调使用） */
  log(level: string, scope: string, message: string, data?: Record<string, unknown>): void
  /** 获取日志目录路径 */
  getLogDir(): string
  /** 刷新缓冲区到磁盘 */
  flush(): void
  /** 获取最后一次捕获的 conversation JSON（从 SDK debug 日志中提取） */
  getLastConversation(): Record<string, unknown> | undefined
}

/**
 * 创建测试日志器
 *
 * @param provider 提供者名称（如 'chatgpt'）
 * @param capability 能力名称（如 'image-to-image'）
 * @param subDir 可选子目录（如 'accounts/user@xx.com'），日志将保存到 {provider}/{capability}/{subDir}/logs/
 * @returns TestLogger 实例
 */
/** 获取 UTC+8 时区的日期字符串 (YYYY-MM-DD) */
function getUTC8DateStr(now: Date): string {
  const utc8 = new Date(now.getTime() + 8 * 3600_000)
  const y = utc8.getUTCFullYear()
  const m = String(utc8.getUTCMonth() + 1).padStart(2, '0')
  const d = String(utc8.getUTCDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/** 获取 UTC+8 时区的 ISO 格式时间戳 */
function getUTC8Timestamp(now: Date): string {
  const utc8 = new Date(now.getTime() + 8 * 3600_000)
  const y = utc8.getUTCFullYear()
  const m = String(utc8.getUTCMonth() + 1).padStart(2, '0')
  const d = String(utc8.getUTCDate()).padStart(2, '0')
  const h = String(utc8.getUTCHours()).padStart(2, '0')
  const min = String(utc8.getUTCMinutes()).padStart(2, '0')
  const s = String(utc8.getUTCSeconds()).padStart(2, '0')
  const ms = String(utc8.getUTCMilliseconds()).padStart(3, '0')
  return `${y}-${m}-${d}T${h}:${min}:${s}.${ms}+08:00`
}

export function createTestLogger(provider: string, capability: string, subDir?: string): TestLogger {
  const dateStr = getUTC8DateStr(new Date())
  const logDir = subDir
    ? join(RECORDS_ROOT, provider, capability, subDir, 'logs')
    : join(RECORDS_ROOT, provider, capability, 'logs')
  mkdirSync(logDir, { recursive: true })

  const logFile = join(logDir, `${dateStr}.jsonl`)
  const buffer: LogEntry[] = []
  let writeTimer: ReturnType<typeof setInterval> | null = null
  let lastConversation: Record<string, unknown> | undefined

  // 每 2 秒刷新一次缓冲区
  writeTimer = setInterval(() => {
    if (buffer.length > 0) flushBuffer()
  }, 2000)

  function log(level: LogLevel, scope: string, message: string, data?: Record<string, unknown>): void {
    const entry: LogEntry = {
      ts: getUTC8Timestamp(new Date()),
      level,
      scope,
      message,
      ...(data ? { data } : {}),
    }
    buffer.push(entry)

    // 捕获 conversation 数据（SDK 在 debug 级别记录）
    if (data?.conversation && typeof data.conversation === 'object') {
      lastConversation = data.conversation as Record<string, unknown>
    }

    // 同时输出到 stderr（方便实时查看）
    const prefix = level === 'error' ? '✗' : level === 'warn' ? '⚠' : level === 'info' ? '●' : '·'
    const dataStr = data ? ` ${JSON.stringify(data)}` : ''
    process.stderr.write(`\r\x1b[K[${prefix}][${scope}] ${message}${dataStr}\n`)

    // error 级别立即刷新
    if (level === 'error') flushBuffer()
  }

  function flushBuffer(): void {
    if (buffer.length === 0) return
    const lines = buffer.splice(0).map(e => JSON.stringify(e)).join('\n') + '\n'
    appendFileSync(logFile, lines, 'utf-8')
  }

  return {
    debug: (scope, message, data) => log('debug', scope, message, data),
    info: (scope, message, data) => log('info', scope, message, data),
    warn: (scope, message, data) => log('warn', scope, message, data),
    error: (scope, message, data) => log('error', scope, message, data),
    log: (level, scope, message, data) => {
      const validLevel = ['debug', 'info', 'warn', 'error'].includes(level) ? level as LogLevel : 'info'
      log(validLevel, scope, message, data)
    },
    getLogDir: () => logDir,
    getLastConversation: () => lastConversation,
    flush: () => {
      flushBuffer()
      if (writeTimer) {
        clearInterval(writeTimer)
        writeTimer = null
      }
    },
  }
}

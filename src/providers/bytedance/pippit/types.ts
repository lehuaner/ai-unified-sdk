/** Pippit Provider 配置类型 */

import type { LogHandler } from '../../../core/config.js'
import type { LogLevel } from '../../../core/logger.js'

export interface PippitProviderConfig {
  /** AK Bearer Token（从登录 + generate_ak 获取） */
  accessKey: string
  /** 基础 URL（默认 https://www.pippit.ai） */
  baseUrl?: string
  /** 代理地址（必需 — pippit.ai 海外服务，国内 IP 被 WAF 重定向） */
  proxy: string
  /** 请求超时（毫秒），默认 300000 */
  timeout?: number
  /** 环境标识（影响日志脱敏），默认 production */
  environment?: 'production' | 'development'
  /** 日志级别 */
  logLevel?: LogLevel
  /** 日志处理器 */
  logHandler?: LogHandler
}

/** 小云雀 (XiaoYunque) Provider 配置类型 */

import type { LogHandler } from '../../../core/config.js'
import type { LogLevel } from '../../../core/logger.js'

export interface XiaoYunqueConfig {
  /** Session Cookies（字符串形式的 sessionid） */
  sessionCookies: string
  /** 基础 URL（默认 https://xyq.jianying.com） */
  baseUrl?: string
  /** 代理地址（国内通常不需要） */
  proxy?: string
  /** 请求超时（毫秒），默认 300000 */
  timeout?: number
  /** 环境标识（影响日志脱敏），默认 production */
  environment?: 'production' | 'development'
  /** 日志级别 */
  logLevel?: LogLevel
  /** 日志处理器 */
  logHandler?: LogHandler
}

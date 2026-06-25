import { AISDKError } from '../core/errors.js'

/** 浏览器池错误 */
export class BrowserPoolError extends AISDKError {
  constructor(options: {
    message: string
    code: 'BROWSER_NOT_FOUND' | 'BROWSER_LAUNCH_FAILED' | 'BROWSER_ACQUIRE_TIMEOUT' | 'BROWSER_CLOSED'
    traceId?: string
    cause?: Error
  }) {
    super({ ...options, code: options.code })
  }
}

// src/providers/bytedance/captcha/errors.ts
import { AISDKError } from '../../../core/errors.js'

/**
 * 验证码错误。
 *
 * 构造参数对齐 AISDKError 基类 `{ message, code, traceId?, cause? }`
 * （验证码非 provider，不携带 `provider`/`capability` 字段）。
 */
export class CaptchaError extends AISDKError {
  constructor(options: {
    message: string
    code: 'CAPTCHA_SOLVE_FAILED' | 'CAPTCHA_TIMEOUT' | 'CAPTCHA_BROWSER_ERROR' | 'CAPTCHA_NOT_INITIALIZED'
    traceId?: string
    cause?: Error
  }) {
    super({ ...options, code: options.code })
  }
}

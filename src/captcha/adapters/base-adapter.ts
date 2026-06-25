// src/captcha/adapters/base-adapter.ts
/**
 * 产品适配器基类
 *
 * 不同字节产品（即梦/小云雀/抖音/头条）各自继承此基类，
 * 封装产品特定的触发逻辑（triggerCaptcha）和验证后回调（onVerified）。
 *
 * 适配器通过依赖注入接收 CaptchaHttpClient 与 CookieJar，
 * 自身不创建 HTTP 客户端，也不直接依赖 puppeteer。
 *
 * CaptchaParams 类型从 captcha-engine.ts 以 `import type` 方式引入，
 * 仅用于类型标注，不会产生运行时循环依赖。
 */
import type { Logger } from '../../core/logger.js'
import type { CookieJar } from '../bytedance/types.js'
import type { CaptchaHttpClient } from '../bytedance/http-client.js'
import type { CaptchaParams } from '../bytedance/captcha-engine.js'

/** 适配器触发参数（产品特定，如 { phone }） */
export interface TriggerParams {
  [key: string]: unknown
}

/** 适配器验证结果 */
export interface VerifiedResult {
  success: boolean
  message: string
  [key: string]: unknown
}

/** 适配器构造选项 */
export interface BaseAdapterOptions {
  /** 应用 ID（默认 513695） */
  aid?: number
  /** 验证事件（默认 'tt_send_sms_login'） */
  verifyEvent?: string
  /** 验证场景（默认 'passport'） */
  verifyScene?: string
  /** 产品 host */
  productHost?: string
  /** 日志记录器（依赖注入） */
  logger: Logger
}

/**
 * 适配器基类
 *
 * 子类必须实现 triggerCaptcha，可选实现 onVerified。
 */
export abstract class BaseAdapter {
  protected aid: number
  protected verifyEvent: string
  protected verifyScene: string
  protected productHost: string
  protected logger: Logger

  constructor(options: BaseAdapterOptions) {
    this.aid = options.aid ?? 513695
    this.verifyEvent = options.verifyEvent ?? 'tt_send_sms_login'
    this.verifyScene = options.verifyScene ?? 'passport'
    this.productHost = options.productHost ?? ''
    this.logger = options.logger
  }

  /**
   * 子类必须实现：触发验证码，返回验证码参数。
   *
   * 调用产品特定接口（如 send_code），返回验证码引擎所需的通用参数。
   *
   * @param params 产品特定的触发参数（如 phone）
   * @param cookieJar Cookie 管理（依赖注入）
   * @param httpClient 验证码 HTTP 客户端（依赖注入）
   */
  abstract triggerCaptcha(
    params: TriggerParams,
    cookieJar: CookieJar,
    httpClient: CaptchaHttpClient,
  ): Promise<CaptchaParams>

  /**
   * 子类可选实现：验证通过后的回调。
   *
   * 调用产品特定接口完成业务流程（如即梦的二次 send_code 发送短信）。
   * 默认实现直接返回成功。
   *
   * @param verifyResponse captcha/verify 的响应
   * @param captchaParams triggerCaptcha 返回的参数
   * @param triggerParams 原始触发参数
   * @param cookieJar Cookie 管理（依赖注入）
   * @param httpClient 验证码 HTTP 客户端（依赖注入）
   */
  async onVerified(
    _verifyResponse: Record<string, unknown>,
    _captchaParams: CaptchaParams,
    _triggerParams: TriggerParams,
    _cookieJar: CookieJar,
    _httpClient: CaptchaHttpClient,
  ): Promise<VerifiedResult> {
    return { success: true, message: '验证通过' }
  }
}

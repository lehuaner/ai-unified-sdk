/**
 * ByteDanceCaptcha — 字节系验证码 SDK 级服务
 *
 * 将字节滑块验证码封装为通用服务，供即梦、小云雀等字节产品共享。
 * 通过 BrowserPool 依赖注入复用浏览器实例，支持多账号并发与会话隔离。
 *
 * 使用方式:
 *   1. 直接解决: sdk.bytedanceCaptcha.solve(params)
 *   2. 适配器模式: sdk.bytedanceCaptcha.solveWithAdapter(adapter, triggerParams)
 */
import { BrowserPool } from '../../../browser/browser-pool.js'
import { createLogger } from '../../../core/logger.js'
import type { Logger } from '../../../core/logger.js'
import { CaptchaEngine, type CaptchaParams, type SolveResult } from './captcha-engine.js'
import { CookieJar, CaptchaHttpClient } from './http-client.js'
import type { ByteDanceCaptchaOptions, SolveOptions, CookieJar as ICookieJar } from './types.js'
import type { BaseAdapter, TriggerParams, VerifiedResult } from './adapters/base-adapter.js'

/**
 * 字节验证码服务
 *
 * 组合 BrowserPool + CaptchaEngine，提供两种验证模式:
 * - solve(): 直接使用已有验证码参数解决
 * - solveWithAdapter(): 适配器模式，完整业务流程（触发→验证→回调）
 */
export class ByteDanceCaptcha {
  private readonly browserPool: BrowserPool
  private readonly engine: CaptchaEngine
  private readonly logger: Logger
  private readonly options: Required<Pick<ByteDanceCaptchaOptions, 'timeout' | 'maxRetries'>>

  constructor(options: ByteDanceCaptchaOptions = {}) {
    this.browserPool = options.browserPool ?? new BrowserPool({
      logHandler: options.logHandler,
      logLevel: options.logLevel,
      environment: options.environment,
    })

    this.logger = createLogger({
      logHandler: options.logHandler,
      logLevel: options.logLevel ?? 'info',
      environment: options.environment,
    })

    this.options = {
      timeout: options.timeout ?? 30000,
      maxRetries: options.maxRetries ?? 2,
    }

    this.engine = new CaptchaEngine(this.browserPool, this.logger, {
      timeout: this.options.timeout,
      maxRetries: this.options.maxRetries,
    })
  }

  /**
   * 方式1: 直接解决验证码
   *
   * 调用方已持有验证码参数（detail/fp/verify_ticket 等），直接驱动引擎解决。
   *
   * @param params 验证码参数
   * @returns 验证结果
   */
  async solve(params: CaptchaParams): Promise<SolveResult> {
    return this.engine.solve(params)
  }

  /**
   * 方式2: 适配器模式（完整业务流程）
   *
   *   1. adapter.triggerCaptcha() → 获取验证码参数
   *   2. engine.solve() → 解决滑块
   *   3. adapter.onVerified() → 完成业务回调
   *
   * @param adapter 产品适配器（JimengAdapter / XiaoYunqueAdapter / 自定义）
   * @param triggerParams 触发参数（如 { phone: '13xxx' }）
   * @param opts 解决选项（cookieJar / skipCallback / proxy）
   */
  async solveWithAdapter(
    adapter: BaseAdapter,
    triggerParams: TriggerParams,
    opts: SolveOptions & { proxy?: string } = {},
  ): Promise<VerifiedResult> {
    const cookieJar: ICookieJar = opts.cookieJar ?? new CookieJar()
    const httpClient = new CaptchaHttpClient({
      proxy: opts.proxy,
      logHandler: undefined,
    })

    // 1. 触发验证码
    const captchaParams = await adapter.triggerCaptcha(triggerParams, cookieJar, httpClient)

    // 跳过验证码（产品端判断无需验证）
    if (captchaParams._skip_captcha) {
      return { success: true, message: captchaParams._message ?? '无需验证码' }
    }

    // 2. 解决滑块
    const verifyResult = await this.engine.solve(captchaParams)
    if (!verifyResult.success) {
      return {
        success: false,
        message: verifyResult.message,
        verify_response: verifyResult.verify_response,
      }
    }

    // 跳过回调（仅需验证结果，不执行后续业务）
    if (opts.skipCallback) {
      return {
        success: true,
        message: '验证通过（跳过回调）',
        verify_response: verifyResult.verify_response,
      }
    }

    // 3. 验证后回调
    return adapter.onVerified(
      verifyResult.verify_response ?? {},
      captchaParams,
      triggerParams,
      cookieJar,
      httpClient,
    )
  }

  /**
   * 关闭浏览器池，释放资源
   *
   * 如果 BrowserPool 由外部传入（依赖注入），调用方应自行关闭。
   * 此方法仅在 ByteDanceCaptcha 自行创建 BrowserPool 时有效。
   */
  async close(): Promise<void> {
    await this.browserPool.close()
  }
}

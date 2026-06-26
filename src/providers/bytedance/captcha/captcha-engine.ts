// src/providers/bytedance/captcha/captcha-engine.ts
/**
 * 核心验证引擎
 *
 * 流程（不依赖 WASM Hook，完全由浏览器内 SDK 自动加密）:
 *   1. 构造 iframe URL → 浏览器导航
 *   2. 拦截 captcha/get → 取图片 URL + tipY
 *   3. Canvas 缺口检测 → slideX
 *   4. CDP 拖拽滑块 → SDK 自动捕获鼠标事件 → 自动加密 → 自动发 verify
 *   5. 拦截 captcha/verify → 返回结果
 *
 * 不读取/修改 payload，不 Hook WASM，让 SDK 自己完成加密。
 */
import type { Page, HTTPResponse } from 'puppeteer-core'
import type { BrowserPool } from '../../../browser/browser-pool.js'
import type { Logger } from '../../../core/logger.js'
import { buildCaptchaUrl } from './url-builder.js'
import { detectGap } from './gap-detector.js'
import { findSliderButton, dragSlider, delay } from './slider-dragger.js'

/** 验证码参数（与 CaptchaUrlParams 字段一致，附带控制字段） */
export interface CaptchaParams {
  /** 验证码 detail */
  detail: string
  /** 指纹 */
  fp: string
  /** 验证票据 */
  verify_ticket: string
  /** 服务端 SDK 环境 JSON */
  server_sdk_env: string
  /** 日志 ID */
  log_id?: string
  /** 应用 ID（默认 513695） */
  aid?: number
  /** 验证事件 */
  verify_event?: string
  /** 验证场景 */
  verify_scene?: string
  /** 产品 host */
  product_host?: string
  /** 跳过验证码（直接返回） */
  _skip_captcha?: boolean
  /** 自定义消息 */
  _message?: string
  [key: string]: unknown
}

/** 验证结果 */
export interface SolveResult {
  success: boolean
  code?: number
  message: string
  /** 验证响应原始数据 */
  verify_response?: Record<string, unknown>
}

export class CaptchaEngine {
  private readonly browserPool: BrowserPool
  private readonly logger: Logger
  private readonly timeout: number
  private readonly maxRetries: number

  /**
   * @param browserPool 共享浏览器池（依赖注入）
   * @param logger 日志记录器
   * @param options 选项
   */
  constructor(
    browserPool: BrowserPool,
    logger: Logger,
    options?: { timeout?: number; maxRetries?: number },
  ) {
    this.browserPool = browserPool
    this.logger = logger
    this.timeout = options?.timeout ?? 30000
    this.maxRetries = options?.maxRetries ?? 2
  }

  /**
   * 解决滑块验证码（带重试循环）
   * @param params 验证码参数
   */
  async solve(params: CaptchaParams): Promise<SolveResult> {
    let lastError: SolveResult | null = null

    for (let attempt = 0; attempt <= this.maxRetries; attempt++) {
      try {
        this.logger.log('debug', `尝试 ${attempt + 1}/${this.maxRetries + 1}`)
        const result = await this._solveOnce(params)
        if (result.success) return result

        lastError = result
        // 验证失败，等待后重试
        if (attempt < this.maxRetries) {
          this.logger.log('debug', '验证失败，等待重试...', { message: result.message })
          await delay(1500 + Math.random() * 1000)
        }
      } catch (e) {
        lastError = { success: false, message: (e as Error).message }
        if (attempt < this.maxRetries) {
          this.logger.log('debug', '异常，等待重试...', { error: (e as Error).message })
          await delay(1000)
        }
      }
    }

    return lastError ?? { success: false, message: '未知错误' }
  }

  /** 单次验证尝试 */
  private async _solveOnce(params: CaptchaParams): Promise<SolveResult> {
    const handle = await this.browserPool.acquirePage(this.timeout)
    let page: Page | null = null

    try {
      page = await this.browserPool.ensurePage(handle)

      // 1. 构造 URL 并导航
      const captchaUrl = buildCaptchaUrl(params)
      this.logger.log('debug', '导航到验证码页面...')

      // 设置响应拦截
      let captchaGetData: Record<string, unknown> | null = null
      let verifyResult: Record<string, unknown> | null = null

      const responseHandler = async (response: HTTPResponse): Promise<void> => {
        try {
          const url = response.url()
          if (url.includes('captcha/get') && !captchaGetData) {
            const body = await response.json()
            captchaGetData = body
            this.logger.log('debug', '拦截到 captcha/get')
          }
          if (url.includes('captcha/verify') && !verifyResult) {
            const body = await response.json()
            verifyResult = body
            this.logger.log('debug', '拦截到 captcha/verify', { code: body.code })
          }
        } catch {
          // 忽略非 JSON 响应
        }
      }
      page.on('response', responseHandler)

      // 导航
      await page.goto(captchaUrl, {
        waitUntil: 'domcontentloaded',
        timeout: this.timeout,
      })

      // 2. 等待 captcha/get
      const waitStart = Date.now()
      while (!captchaGetData && Date.now() - waitStart < 20000) {
        await delay(300)
      }
      if (!captchaGetData) {
        return { success: false, message: '未拦截到 captcha/get 响应' }
      }

      // 3. 提取图片 URL + tipY
      // TypeScript 无法追踪闭包内对 let 变量的赋值，需断言恢复类型
      const captchaData = captchaGetData as Record<string, unknown>
      const data = captchaData.data as Record<string, unknown> | undefined
      const question = (data?.question || data?.urls) as Record<string, unknown> | undefined
      if (!question) {
        return { success: false, message: 'captcha/get 响应中无 question' }
      }

      const bgUrl = (question.url1 || question.bg || question.bgUrl) as string
      const pieceUrl = (question.url2 || question.piece || question.pieceUrl) as string
      const tipY = question.tip_y !== undefined ? question.tip_y : 80

      if (!bgUrl || !pieceUrl) {
        return { success: false, message: '未获取到验证码图片URL' }
      }

      this.logger.log('debug', '背景图: ' + String(bgUrl).substring(0, 60))
      this.logger.log('debug', '拼图块: ' + String(pieceUrl).substring(0, 60))
      this.logger.log('debug', 'tipY: ' + String(tipY))

      // 4. 缺口检测
      let slideX = 0
      try {
        const gap = await detectGap(page, bgUrl, pieceUrl, 340)
        slideX = gap.gap_x_display
        this.logger.log('debug', '缺口检测完成', {
          slideX,
          raw: gap.gap_x_raw,
          score: gap.best_score,
        })
      } catch (e) {
        this.logger.log('debug', '缺口检测失败', { error: (e as Error).message })
      }

      if (slideX <= 0) {
        // 回退: 从滑块轨道宽度估算
        const trackWidth = (await page.evaluate(() => {
          const track = (globalThis as typeof globalThis & { document?: Document }).document?.querySelector('.captcha-slider-box')
          return track ? track.clientWidth : 0
        })) as number
        slideX = Math.floor((trackWidth || 300) * 0.6)
        this.logger.log('debug', '使用估算 slideX: ' + String(slideX))
      }
      if (slideX <= 0) slideX = 150

      // 5. 等待滑块按钮出现
      const btn = await findSliderButton(page, 30)
      if (!btn.found) {
        return { success: false, message: '未找到滑块按钮' }
      }

      // 6. CDP 拖拽（SDK 自动捕获事件 → 加密 → 发 verify）
      this.logger.log('debug', '拖拽滑块 ' + slideX + 'px...')
      await dragSlider(page, slideX, { startX: btn.x, startY: btn.y })

      // 7. 等待 verify 响应
      this.logger.log('debug', '等待验证结果...')
      const verifyWaitStart = Date.now()
      while (!verifyResult && Date.now() - verifyWaitStart < 15000) {
        await delay(300)
      }

      if (!verifyResult) {
        return { success: false, message: '未拦截到验证结果' }
      }

      // TypeScript 无法追踪闭包内对 let 变量的赋值，需断言恢复类型
      const verifyData = verifyResult as Record<string, unknown>
      const code = (verifyData.code as number) || 0
      const success = code === 200

      return {
        success,
        code,
        message: success
          ? '验证通过'
          : `验证失败: code=${code}, msg=${String(verifyData.msg ?? '')}`,
        verify_response: verifyData,
      }
    } finally {
      // 清理: 移除监听器，释放 Page 回池
      if (page && !page.isClosed()) {
        try {
          page.removeAllListeners('response')
        } catch {
          // 忽略
        }
      }
      await handle.release()
    }
  }
}

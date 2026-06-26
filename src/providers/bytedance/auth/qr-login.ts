/**
 * ByteDance 扫码登录实现
 *
 * 即梦国内站通过浏览器打开抖音 OAuth 页面，拦截 get_qrcode API 获取二维码。
 * 海外站（Dreamina）不支持扫码登录，仅支持邮箱登录。
 *
 * 移植自 examples/jimeng/jimeng_login.py 的核心流程。
 */

import type { Page } from 'puppeteer-core'
import type { BrowserPool } from '../../../browser/browser-pool.js'
import type { PageHandle } from '../../../browser/types.js'
import type { Logger } from '../../../core/logger.js'
import type { LoggerOptions } from '../../../core/logger.js'
import { createLogger } from '../../../core/logger.js'
import { AISDKError, AuthenticationError } from '../../../core/errors.js'
import { newUuid } from '../../../utils/uuid.js'
import { sleep } from '../../../utils/retry.js'
import type {
  QrLoginSession,
  QrLoginStatus,
  QrLoginTokens,
  QrLoginCapability,
} from '../../../auth/qr-login.js'

/** 扫码登录配置 */
export interface ByteDanceQrLoginOptions extends LoggerOptions {
  /** BrowserPool 实例（必需 — 二维码需浏览器获取） */
  browserPool: BrowserPool
  /** 平台：'jimeng'（国内，默认）— Dreamina 不支持扫码 */
  platform?: 'jimeng'
  /** 代理 */
  proxy?: string
}

/** 登录页 URL */
const LOGIN_PAGE_URL = 'https://jimeng.jianying.com/passport/web/web_login/'

/**
 * 即梦扫码登录。
 *
 * 流程：
 * 1. 通过 browserPool 获取浏览器页面
 * 2. 导航到即梦登录页，页面自动跳转到抖音 OAuth
 * 3. 拦截 get_qrcode API 响应，提取二维码 base64 图片
 * 4. 返回 QrLoginSession（含二维码图片）
 * 5. 调用方展示二维码，session.wait() 阻塞等待扫码完成
 * 6. 扫码成功后从页面 cookies 提取 sessionid
 */
export class ByteDanceQrLogin implements QrLoginCapability {
  private readonly logger: Logger
  private readonly browserPool: BrowserPool
  private readonly platform: string

  constructor(options: ByteDanceQrLoginOptions) {
    this.browserPool = options.browserPool
    this.platform = options.platform ?? 'jimeng'
    this.logger = createLogger(options)

    if (this.platform !== 'jimeng') {
      throw new AISDKError({
        message: '海外站（Dreamina）不支持扫码登录，请使用邮箱登录',
        code: 'QR_LOGIN_NOT_SUPPORTED',
        provider: 'bytedance',
      })
    }
  }

  async startQrLogin(): Promise<QrLoginSession> {
    this.logger.log('info', '开始扫码登录流程')

    // 1. 获取浏览器页面
    const handle = await this.browserPool.acquirePage(30000)
    const page = handle.page
    if (!page) {
      throw new AISDKError({
        message: '获取浏览器页面失败',
        code: 'BROWSER_PAGE_FAILED',
        provider: 'bytedance',
      })
    }

    // 2. 设置响应拦截器 — 拦截 get_qrcode 响应
    let qrResolve: ((value: { qrImage: string; qrUrl: string; token: string }) => void) | null = null
    const qrPromise = new Promise<{ qrImage: string; qrUrl: string; token: string }>(resolve => {
      qrResolve = resolve
    })

    page.on('response', async (response) => {
      const url = response.url()
      if (url.includes('get_qrcode') || url.includes('qrcode')) {
        try {
          const data = await response.json() as any
          if (data?.data?.qrcode) {
            const qrBase64 = data.data.qrcode
            const qrImage = qrBase64.startsWith('data:')
              ? qrBase64
              : `data:image/png;base64,${qrBase64}`
            const token = data.data.token || data.data.qrcode_token || ''
            qrResolve?.({
              qrImage,
              qrUrl: token,
              token,
            })
          }
        } catch {
          // 忽略解析失败的响应
        }
      }
    })

    // 3. 导航到登录页
    await page.goto(LOGIN_PAGE_URL, { waitUntil: 'networkidle2', timeout: 30000 })
    this.logger.log('debug', '已导航到登录页', { url: page.url() })

    // 4. 等待二维码出现
    const qrData = await Promise.race([
      qrPromise,
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new AISDKError({
          message: '获取二维码超时（15s）',
          code: 'QR_TIMEOUT',
          provider: 'bytedance',
        })), 15000),
      ),
    ])

    this.logger.log('info', '已获取二维码', { token: qrData.token })

    // 5. 返回会话对象
    return new ByteDanceQrSession(
      handle,
      page,
      qrData.qrImage,
      qrData.qrUrl,
      this.logger,
      Date.now() + 180_000, // 3 分钟过期
    )
  }
}

/**
 * 扫码登录会话实现。
 *
 * 内部通过轮询页面 URL 和 cookies 判断登录状态。
 */
class ByteDanceQrSession implements QrLoginSession {
  readonly sessionId: string
  readonly qrImage: string
  readonly qrUrl: string
  readonly expireAt: number
  private cancelled = false

  constructor(
    private handle: PageHandle,
    private page: Page,
    qrImage: string,
    qrUrl: string,
    private logger: Logger,
    expireAt: number,
  ) {
    this.sessionId = newUuid()
    this.qrImage = qrImage
    this.qrUrl = qrUrl
    this.expireAt = expireAt
  }

  async getStatus(): Promise<QrLoginStatus> {
    if (this.cancelled) return 'cancelled'
    if (Date.now() > this.expireAt) return 'expired'

    try {
      const url = this.page.url()
      const cookies = await this.page.cookies()

      // 检查是否已登录 — URL 跳回即梦 或 有 sessionid
      if (url.includes('jimeng.jianying.com') && !url.includes('passport')) {
        const sessionCookie = cookies.find(c => c.name === 'sessionid' && c.value)
        if (sessionCookie) return 'confirmed'
      }

      // 检查是否有扫码确认的中间状态
      const confirmCookie = cookies.find(c => c.name === 'qrcode_confirm' && c.value)
      if (confirmCookie) return 'scanned'

      return 'waiting'
    } catch {
      return 'error'
    }
  }

  async wait(timeoutMs?: number): Promise<QrLoginTokens> {
    const timeout = timeoutMs ?? 180_000
    const startTime = Date.now()
    const interval = 2000

    while (Date.now() - startTime < timeout) {
      if (this.cancelled) {
        throw new AISDKError({
          message: '扫码登录已取消',
          code: 'QR_CANCELLED',
          provider: 'bytedance',
        })
      }

      const status = await this.getStatus()
      this.logger.log('debug', '扫码状态轮询', { status, elapsed: Date.now() - startTime })

      if (status === 'confirmed') {
        // 提取 cookies
        const cookies = await this.page.cookies()
        const sessionCookies: Record<string, string> = {}
        const importantNames = ['sessionid', 'sid_tt', 'uid_tt', 'uid_tt_ss', 'odin_tt', 'sid_guard']
        for (const cookie of cookies) {
          if (importantNames.includes(cookie.name) || cookie.name.startsWith('passport')) {
            sessionCookies[cookie.name] = cookie.value
          }
        }
        const sessionId = sessionCookies['sessionid']
        if (!sessionId) {
          throw new AuthenticationError({
            message: '扫码成功但未获取到 sessionid',
            authType: 'qr_login_failed',
            provider: 'bytedance',
          })
        }
        this.logger.log('info', '扫码登录成功', { sessionKeys: Object.keys(sessionCookies) })
        await this.cleanup()
        return { sessionCookies }
      }

      if (status === 'expired' || status === 'error') {
        throw new AuthenticationError({
          message: `二维码${status === 'expired' ? '已过期' : '状态异常'}`,
          authType: 'qr_login_failed',
          provider: 'bytedance',
        })
      }

      await sleep(interval)
    }

    await this.cleanup()
    throw new AuthenticationError({
      message: `扫码登录超时（${Math.round(timeout / 1000)}s）`,
      authType: 'qr_timeout',
      provider: 'bytedance',
    })
  }

  async cancel(): Promise<void> {
    this.cancelled = true
    await this.cleanup()
    this.logger.log('info', '扫码登录已取消')
  }

  /** 清理浏览器页面资源 */
  private async cleanup(): Promise<void> {
    try {
      await this.handle.release()
    } catch {
      // ignore
    }
  }
}

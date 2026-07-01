/**
 * Pippit 邮箱登录
 *
 * 使用邮箱 + 密码登录 Pippit 账号，获取 sessionid 和 cookies。
 * 登录域名 login-row.www.capcut.com（无需代理），与 API 域名 www.pippit.ai（需代理）不同。
 */

import { HttpClient } from '../../../../utils/http-client.js'
import { createLogger, type Logger } from '../../../../core/logger.js'
import { AuthenticationError } from '../../../../core/errors.js'
import { xorEncode } from '../../utils/xor.js'
import { DEFAULT_USER_AGENT } from '../../constants.js'
import {
  PIPPIT_LOGIN_BASE,
  PIPPIT_AID,
  PIPPIT_LOGIN_PATHS,
} from '../constants.js'
import type { PippitLoginResult } from '../types.js'

export class PippitLogin {
  private logger: Logger

  constructor(options?: { logHandler?: (level: string, message: string, meta?: Record<string, unknown>) => void; logLevel?: string }) {
    this.logger = createLogger({
      logHandler: options?.logHandler,
      logLevel: options?.logLevel as 'debug' | 'info' | 'warn' | 'error' | 'silent' | undefined,
    })
  }

  /**
   * 执行邮箱登录
   *
   * @param email - 登录邮箱
   * @param password - 登录密码
   * @returns sessionid 和 cookies
   * @throws {AuthenticationError} 登录失败时
   */
  async login(email: string, password: string): Promise<PippitLoginResult> {
    const httpClient = new HttpClient({
      defaultHeaders: {
        'User-Agent': DEFAULT_USER_AGENT,
        'Accept': 'application/json, text/plain, */*',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.5',
        'Origin': 'https://www.pippit.ai',
        'Referer': 'https://www.pippit.ai/',
      },
      timeout: 30000,
    })

    // Step 1: 获取初始 cookies
    this.logger.log('info', 'Step 1: 获取初始 cookies')
    try {
      const resp = await httpClient.request('https://www.capcut.com/', { method: 'GET' })
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
    } catch (error) {
      throw new AuthenticationError({
        message: `获取初始 cookies 失败: ${(error as Error).message}`,
        authType: 'password_login_failed',
        provider: 'pippit',
      })
    }

    // Step 2: 区域检测（非致命，失败则降级继续）
    this.logger.log('info', 'Step 2: 区域检测')
    const regionParams = new URLSearchParams({
      aid: PIPPIT_AID,
      account_sdk_source: 'web',
      sdk_version: '2.1.10-tiktok',
      language: 'zh-Hant-TW',
      timezone_name: 'Asia/Shanghai',
      browser_language: 'zh-CN',
      browser_name: 'Mozilla',
      browser_platform: 'Win32',
      browser_version: DEFAULT_USER_AGENT.replace('Mozilla/', ''),
      cookie_enabled: 'true',
      screen_height: '1080',
      screen_width: '1920',
      mix_mode: '1',
    })
    try {
      const resp = await httpClient.request(
        `${PIPPIT_LOGIN_BASE}${PIPPIT_LOGIN_PATHS.REGION}?${regionParams}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: 'type=2',
        },
      )
      const data = await resp.json() as { message?: string; data?: { country_code?: string } }
      if (data.message === 'success') {
        this.logger.log('info', `区域: ${data.data?.country_code ?? 'unknown'}`)
      }
    } catch (error) {
      this.logger.log('warn', `区域检测失败（非致命）: ${(error as Error).message}`)
    }

    // Step 3: 邮箱登录
    this.logger.log('info', 'Step 3: 邮箱登录')
    const emailEncoded = xorEncode(email)
    const pwdEncoded = xorEncode(password)

    const loginParams = new URLSearchParams({
      aid: PIPPIT_AID,
      account_sdk_source: 'web',
      sdk_version: '2.1.10-tiktok',
      language: 'zh-Hant-TW',
      timezone_name: 'Asia/Shanghai',
      browser_language: 'zh-CN',
      browser_name: 'Mozilla',
      browser_platform: 'Win32',
      browser_version: DEFAULT_USER_AGENT.replace('Mozilla/', ''),
      cookie_enabled: 'true',
      screen_height: '1080',
      screen_width: '1920',
    })
    const loginBody = `mix_mode=1&email=${emailEncoded}&password=${pwdEncoded}&fixed_mix_mode=1`

    try {
      const resp = await httpClient.request(
        `${PIPPIT_LOGIN_BASE}${PIPPIT_LOGIN_PATHS.EMAIL_LOGIN}?${loginParams}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: loginBody,
        },
      )
      const data = await resp.json() as {
        message?: string
        data?: { screen_name?: string; email?: string; [key: string]: unknown }
      }

      if (data.message !== 'success') {
        throw new AuthenticationError({
          message: `邮箱登录失败: ${data.message ?? 'unknown'}`,
          authType: 'password_login_failed',
          provider: 'pippit',
        })
      }

      this.logger.log('info', `登录成功: ${data.data?.screen_name ?? data.data?.email ?? 'unknown'}`)

      // Step 4: 提取 sessionid 和 cookies
      const cookies = httpClient.getCookieSnapshot()
      const sessionId = cookies.get('sessionid')

      if (!sessionId) {
        throw new AuthenticationError({
          message: '登录成功但未获取到 sessionid',
          authType: 'password_login_failed',
          provider: 'pippit',
        })
      }

      const cookieMap: Record<string, string> = {}
      for (const [key, value] of cookies) {
        cookieMap[key] = value
      }

      return { sessionid: sessionId, cookies: cookieMap }
    } catch (error) {
      if (error instanceof AuthenticationError) throw error
      throw new AuthenticationError({
        message: `邮箱登录请求失败: ${(error as Error).message}`,
        authType: 'password_login_failed',
        provider: 'pippit',
      })
    }
  }
}

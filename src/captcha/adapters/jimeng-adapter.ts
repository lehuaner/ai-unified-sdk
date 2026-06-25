// src/captcha/adapters/jimeng-adapter.ts
/**
 * 即梦 AI 适配器
 *
 * 流程（从 83 脚本移植 send_code 逻辑）:
 *   1. triggerCaptcha: send_code 首次请求 → error_code=1105 → 返回验证码参数
 *   2. onVerified: send_code 二次请求（带 verify_data）→ 短信发送成功
 *
 * 迁移改动:
 *   - 使用 CaptchaHttpClient（依赖注入）替代原始 request/postForm
 *   - 使用 CookieJar（来自 bytedance/http-client.ts）管理 Cookie
 *   - 使用 Logger 替代 console.error
 *   - 工具函数使用 node:buffer 的 Buffer
 */
import { Buffer } from 'node:buffer'
import type { Logger } from '../../core/logger.js'
import type { CaptchaHttpClient, CookieJar } from '../bytedance/http-client.js'
import type { CaptchaParams } from '../bytedance/captcha-engine.js'
import { BaseAdapter } from './base-adapter.js'
import type { TriggerParams, VerifiedResult } from './base-adapter.js'

const JIMENG_BASE = 'https://jimeng.jianying.com'
const JIMENG_HOST = 'jimeng.jianying.com'
const DEFAULT_AID = 513695
const DEFAULT_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36'
const DEFAULT_SERVER_SDK_ENV = '{"idc":"lq","region":"CN","server_type":"passport"}'

// ============================================================
// 工具函数
// ============================================================

/** 字符串转 hex */
export function hexEncode(s: string): string {
  return Buffer.from(s, 'utf-8').toString('hex')
}

/** XOR + hex 编码（即梦对手机号的处理） */
export function xorHexEncode(s: string, key = 0x05): string {
  let result = ''
  for (const c of s) {
    result += (c.charCodeAt(0) ^ key).toString(16).padStart(2, '0')
  }
  return result
}

/** 生成 verify_fp */
export function genVerifyFp(): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
  const segments: string[] = []
  for (let i = 0; i < 5; i++) {
    let seg = ''
    for (let j = 0; j < 12; j++) {
      seg += chars[Math.floor(Math.random() * chars.length)]
    }
    segments.push(seg)
  }
  return 'verify_' + segments.join('_')
}

/** 生成 log_id */
export function genLogId(): string {
  const ts = Math.floor(Date.now()).toString(16)
  let rand = ''
  for (let i = 0; i < 13; i++) {
    rand += '0123456789abcdef'[Math.floor(Math.random() * 16)]
  }
  return ts + rand
}

// ============================================================
// 即梦适配器
// ============================================================

/** 即梦适配器构造选项 */
export interface JimengAdapterOptions {
  /** 应用 ID（默认 513695） */
  aid?: number
  /** 自定义 User-Agent */
  userAgent?: string
  /** 日志记录器（依赖注入） */
  logger: Logger
}

/**
 * 即梦 AI 适配器
 */
export class JimengAdapter extends BaseAdapter {
  protected ua: string

  constructor(options: JimengAdapterOptions) {
    super({
      aid: options.aid ?? DEFAULT_AID,
      verifyEvent: 'tt_send_sms_login',
      verifyScene: 'passport',
      productHost: JIMENG_HOST,
      logger: options.logger,
    })
    this.ua = options.userAgent ?? DEFAULT_UA
  }

  /**
   * 确保 passport_csrf_token cookie 存在
   *
   * 访问 account/info 触发服务端设置 cookie。
   */
  protected async _ensureCsrfToken(
    cookieJar: CookieJar,
    httpClient: CaptchaHttpClient,
  ): Promise<string> {
    const existing = cookieJar.get('passport_csrf_token', JIMENG_HOST)
    if (existing) return existing

    try {
      await httpClient.request(`${JIMENG_BASE}/passport/web/account/info/`, cookieJar, {
        headers: { 'User-Agent': this.ua },
        cookieDomains: [JIMENG_HOST],
      })
    } catch (e) {
      this.logger.log('error', '获取 csrf token 失败', { error: (e as Error).message })
    }

    return cookieJar.get('passport_csrf_token', JIMENG_HOST) || ''
  }

  /**
   * send_code 首次请求（触发滑块验证）
   *
   * error_code=1105 表示需要验证码，解析验证码参数返回；
   * error_code=0 表示无需验证码（短信已直接发送）。
   */
  async triggerCaptcha(
    params: TriggerParams,
    cookieJar: CookieJar,
    httpClient: CaptchaHttpClient,
  ): Promise<CaptchaParams> {
    const phone = params.phone as string | undefined
    if (!phone) throw new Error('triggerCaptcha 需要 phone 参数')

    // 确保 verify_fp
    const verifyFp = (params.verify_fp as string | undefined) || genVerifyFp()
    cookieJar.set('s_v_web_id', verifyFp, JIMENG_HOST)

    // 获取 csrf token
    const csrfToken = await this._ensureCsrfToken(cookieJar, httpClient)

    // 构造请求
    const url = new URL(`${JIMENG_BASE}/passport/web/send_code/`)
    url.searchParams.set('aid', String(this.aid))
    url.searchParams.set('account_sdk_source', 'web')
    url.searchParams.set('sdk_version', '2.2.6')
    url.searchParams.set('verifyFp', verifyFp)
    url.searchParams.set('fp', verifyFp)

    const body: Record<string, string> = {
      mix_mode: '1',
      mobile: xorHexEncode(phone),
      type: hexEncode('71'),
      fixed_mix_mode: '1',
    }

    const headers: Record<string, string> = {
      Accept: 'application/json, text/plain, */*',
      'Content-Type': 'application/x-www-form-urlencoded',
      Origin: JIMENG_BASE,
      Referer: `${JIMENG_BASE}/ai-tool/home`,
      'User-Agent': this.ua,
    }
    if (csrfToken) headers['x-tt-passport-csrf-token'] = csrfToken

    this.logger.log('debug', 'send_code 首次请求', {
      phone: phone.substring(0, 3) + '****' + phone.slice(-4),
    })

    const resp = await httpClient.postForm(url.toString(), body, cookieJar, {
      headers,
      cookieDomains: [JIMENG_HOST],
    })

    const data = (resp.data as Record<string, unknown> | undefined) ?? {}
    const respMessage = (resp.message as string | undefined) ?? ''

    // error_code=1105 表示需要验证码
    const errorCode = data.error_code as number | undefined
    if (errorCode !== 1105) {
      if (errorCode === 0) {
        return {
          detail: '',
          fp: verifyFp,
          verify_ticket: '',
          server_sdk_env: DEFAULT_SERVER_SDK_ENV,
          _skip_captcha: true,
          _message: '短信已发送（无需验证码）',
          raw_response: resp,
        }
      }
      throw new Error(`send_code 返回未知 error_code=${errorCode}: ${respMessage}`)
    }

    // 解析验证码参数
    const rawConf: unknown = data.verify_center_decision_conf
    let conf: Record<string, unknown>
    if (typeof rawConf === 'string') {
      try {
        conf = JSON.parse(rawConf) as Record<string, unknown>
      } catch {
        conf = {}
      }
    } else if (rawConf && typeof rawConf === 'object') {
      conf = rawConf as Record<string, unknown>
    } else {
      conf = {}
    }

    const detail = conf.detail as string | undefined
    const fp = (conf.fp as string | undefined) || verifyFp

    // server_sdk_env 可能是字符串或对象
    const rawEnv: unknown = conf.server_sdk_env
    let serverSdkEnv: string
    if (rawEnv && typeof rawEnv === 'object') {
      serverSdkEnv = JSON.stringify(rawEnv)
    } else if (typeof rawEnv === 'string') {
      serverSdkEnv = rawEnv
    } else {
      serverSdkEnv = DEFAULT_SERVER_SDK_ENV
    }

    const verifyTicket =
      (data.verify_ticket as string | undefined) ||
      (conf.verify_ticket as string | undefined) ||
      ''
    const logId =
      (data.log_id as string | undefined) || (conf.log_id as string | undefined) || ''

    if (!detail) throw new Error('未获取到 detail')

    this.logger.log('debug', '获取验证码参数', {
      detail: detail.substring(0, 30),
      fp,
    })

    return {
      detail,
      fp,
      verify_ticket: verifyTicket,
      server_sdk_env: serverSdkEnv,
      log_id: logId,
      aid: this.aid,
      verify_event: this.verifyEvent,
      verify_scene: this.verifyScene,
      product_host: this.productHost,
      // 额外信息供 onVerified 使用
      _phone: phone,
      _verify_fp: verifyFp,
      raw_response: resp,
    }
  }

  /**
   * 验证通过后: send_code 二次请求（带 verify_data）→ 发送短信
   */
  async onVerified(
    _verifyResponse: Record<string, unknown>,
    captchaParams: CaptchaParams,
    triggerParams: TriggerParams,
    cookieJar: CookieJar,
    httpClient: CaptchaHttpClient,
  ): Promise<VerifiedResult> {
    if (captchaParams._skip_captcha) {
      return {
        success: true,
        message: captchaParams._message || '验证通过',
        raw_response: captchaParams.raw_response,
      }
    }

    const phone =
      (captchaParams._phone as string | undefined) ||
      (triggerParams.phone as string | undefined)
    const verifyFp =
      (captchaParams._verify_fp as string | undefined) ||
      (triggerParams.verify_fp as string | undefined) ||
      ''

    const csrfToken = cookieJar.get('passport_csrf_token', JIMENG_HOST) || ''

    const url = new URL(`${JIMENG_BASE}/passport/web/send_code/`)
    url.searchParams.set('aid', String(this.aid))
    url.searchParams.set('account_sdk_source', 'web')
    url.searchParams.set('sdk_version', '2.2.6')
    url.searchParams.set('verifyFp', verifyFp)
    url.searchParams.set('fp', verifyFp)

    const verifyData = JSON.stringify({
      detail: captchaParams.detail,
      fp: captchaParams.fp || '',
      verify_ticket: captchaParams.verify_ticket || '',
      server_sdk_env: captchaParams.server_sdk_env || '',
      verify_event: this.verifyEvent,
      verify_scene: this.verifyScene,
      subtype: 'slide',
      log_id: genLogId(),
      login_status: 0,
      aid: 0,
    })

    const body: Record<string, string> = {
      mix_mode: '1',
      mobile: xorHexEncode(phone || ''),
      type: hexEncode('71'),
      fixed_mix_mode: '1',
      verify_data: verifyData,
    }

    const headers: Record<string, string> = {
      Accept: 'application/json, text/plain, */*',
      'Content-Type': 'application/x-www-form-urlencoded',
      Origin: JIMENG_BASE,
      Referer: `${JIMENG_BASE}/ai-tool/home`,
      'User-Agent': this.ua,
    }
    if (csrfToken) headers['x-tt-passport-csrf-token'] = csrfToken

    this.logger.log('debug', 'send_code 二次请求（带 verify_data）')

    const resp = await httpClient.postForm(url.toString(), body, cookieJar, {
      headers,
      cookieDomains: [JIMENG_HOST],
    })

    const data = (resp.data as Record<string, unknown> | undefined) ?? {}
    const msg = (resp.message as string | undefined) ?? ''
    const errCode = data.error_code as number | undefined

    if (msg === 'success' || errCode === 0) {
      return { success: true, message: '短信已发送', send_code_response: resp }
    }

    return {
      success: false,
      message: `二次发送失败: message=${msg}, error_code=${errCode}, desc=${data.description ?? ''}`,
      send_code_response: resp,
    }
  }
}

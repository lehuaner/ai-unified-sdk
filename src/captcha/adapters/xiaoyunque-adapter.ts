// src/captcha/adapters/xiaoyunque-adapter.ts
/**
 * 小云雀适配器
 *
 * 与即梦共用字节 verify.zijieapi.com 验证系统，逻辑结构参照 JimengAdapter，
 * 仅产品常量（域名/aid）不同。具体 API 接口若与即梦不同，需在 TODO 处调整。
 *
 * 工具函数（hexEncode/xorHexEncode/genVerifyFp/genLogId）复用自 jimeng-adapter.ts。
 */
import type { Logger } from '../../core/logger.js'
import type { CaptchaHttpClient, CookieJar } from '../bytedance/http-client.js'
import type { CaptchaParams } from '../bytedance/captcha-engine.js'
import { BaseAdapter } from './base-adapter.js'
import type { TriggerParams, VerifiedResult } from './base-adapter.js'
import { hexEncode, xorHexEncode, genVerifyFp, genLogId } from './jimeng-adapter.js'

// TODO: 确认小云雀实际域名（暂用 xiaoyunque.jianying.com）
const XIAOYUNQUE_BASE = 'https://xiaoyunque.jianying.com'
const XIAOYUNQUE_HOST = 'xiaoyunque.jianying.com'
// TODO: 小云雀 aid 可能与即梦不同，需确认（字节系默认 513695）
const DEFAULT_AID = 513695
const DEFAULT_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36'
const DEFAULT_SERVER_SDK_ENV = '{"idc":"lq","region":"CN","server_type":"passport"}'

// ============================================================
// 小云雀适配器
// ============================================================

/** 小云雀适配器构造选项 */
export interface XiaoYunqueAdapterOptions {
  /** 应用 ID（默认 513695） */
  aid?: number
  /** 自定义 User-Agent */
  userAgent?: string
  /** 日志记录器（依赖注入） */
  logger: Logger
}

/**
 * 小云雀适配器
 *
 * 结构与 JimengAdapter 一致，区别仅在产品常量。
 */
export class XiaoYunqueAdapter extends BaseAdapter {
  protected ua: string

  constructor(options: XiaoYunqueAdapterOptions) {
    super({
      aid: options.aid ?? DEFAULT_AID,
      verifyEvent: 'tt_send_sms_login',
      verifyScene: 'passport',
      productHost: XIAOYUNQUE_HOST,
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
    const existing = cookieJar.get('passport_csrf_token', XIAOYUNQUE_HOST)
    if (existing) return existing

    try {
      // TODO: 确认小云雀 account/info 接口路径是否一致
      await httpClient.request(`${XIAOYUNQUE_BASE}/passport/web/account/info/`, cookieJar, {
        headers: { 'User-Agent': this.ua },
        cookieDomains: [XIAOYUNQUE_HOST],
      })
    } catch (e) {
      this.logger.log('error', '获取 csrf token 失败', { error: (e as Error).message })
    }

    return cookieJar.get('passport_csrf_token', XIAOYUNQUE_HOST) || ''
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
    cookieJar.set('s_v_web_id', verifyFp, XIAOYUNQUE_HOST)

    // 获取 csrf token
    const csrfToken = await this._ensureCsrfToken(cookieJar, httpClient)

    // 构造请求
    // TODO: 确认小云雀 send_code 接口路径是否一致
    const url = new URL(`${XIAOYUNQUE_BASE}/passport/web/send_code/`)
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
      Origin: XIAOYUNQUE_BASE,
      // TODO: 确认小云雀 Referer 路径
      Referer: `${XIAOYUNQUE_BASE}/ai-tool/home`,
      'User-Agent': this.ua,
    }
    if (csrfToken) headers['x-tt-passport-csrf-token'] = csrfToken

    this.logger.log('debug', 'send_code 首次请求', {
      phone: phone.substring(0, 3) + '****' + phone.slice(-4),
    })

    const resp = await httpClient.postForm(url.toString(), body, cookieJar, {
      headers,
      cookieDomains: [XIAOYUNQUE_HOST],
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

    const csrfToken = cookieJar.get('passport_csrf_token', XIAOYUNQUE_HOST) || ''

    // TODO: 确认小云雀 send_code 接口路径是否一致
    const url = new URL(`${XIAOYUNQUE_BASE}/passport/web/send_code/`)
    url.searchParams.set('aid', String(this.aid))
    url.searchParams.set('account_sdk_source', 'web')
    url.searchParams.set('sdk_version', '2.2.6')
    url.searchParams.set('verifyFp', verifyFp)
    url.searchParams.set('fp', verifyFp)

    // TODO: 确认小云雀 verify_data 结构是否与即梦一致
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
      Origin: XIAOYUNQUE_BASE,
      // TODO: 确认小云雀 Referer 路径
      Referer: `${XIAOYUNQUE_BASE}/ai-tool/home`,
      'User-Agent': this.ua,
    }
    if (csrfToken) headers['x-tt-passport-csrf-token'] = csrfToken

    this.logger.log('debug', 'send_code 二次请求（带 verify_data）')

    const resp = await httpClient.postForm(url.toString(), body, cookieJar, {
      headers,
      cookieDomains: [XIAOYUNQUE_HOST],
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

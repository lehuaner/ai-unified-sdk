// src/providers/bytedance/captcha/url-builder.ts
/**
 * 验证码 iframe URL 构造器
 *
 * 从 83 脚本 build_captcha_iframe_url() 移植，参数化 aid/verify_event/verify_scene。
 */

/** 默认常量（host / 验证码页面 / SDK 版本号） */
export const DEFAULTS = {
  HOST: 'https://verify.zijieapi.com',
  CAPTCHA_PAGE: 'https://rmc.bytedance.com/verifycenter/captcha/v2',
  VC_VERSION: '1.0.0.350',
  H5_CHECK_VERSION: '3.8.6',
} as const

/** 构造验证码 iframe URL 所需参数 */
export interface CaptchaUrlParams {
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
  /** 验证事件（默认 'tt_send_sms_login'） */
  verify_event?: string
  /** 验证场景（默认 'passport'） */
  verify_scene?: string
  /** 产品 host（默认 'jimeng.jianying.com'） */
  product_host?: string
}

/**
 * 构造验证码 iframe URL
 * @param params 验证码参数
 * @returns 完整 URL
 */
export function buildCaptchaUrl(params: CaptchaUrlParams): string {
  const {
    detail,
    fp,
    verify_ticket,
    server_sdk_env,
    log_id = '',
    aid = 513695,
    verify_event = 'tt_send_sms_login',
    verify_scene = 'passport',
    product_host = 'jimeng.jianying.com',
  } = params

  const verifyData = {
    code: '10000',
    from: 'shark_admin',
    type: 'verify',
    version: '1',
    region: 'cn',
    subtype: 'slide',
    ui_type: '',
    detail,
    verify_event,
    fp,
    verify_ticket,
    server_sdk_env,
    log_id,
    is_assist_mobile: false,
    is_complex_sms: false,
    identity_action: '',
    identity_scene: '',
    verify_scene,
    login_status: 0,
    aid: 0,
    replay_data: { 'x-tt-passport-replay-params': '{}' },
  }

  const env = {
    screen: { w: 1920, h: 1080 },
    browser: { w: 1920, h: 1040 },
    page: { w: 1920, h: 969 },
    document: { width: 1920 },
    product_host,
    vc_version: DEFAULTS.VC_VERSION,
    maskTime: Date.now(),
    h5_check_version: DEFAULTS.H5_CHECK_VERSION,
  }

  const qs = new URLSearchParams({
    from: 'iframe',
    fp,
    env: JSON.stringify(env),
    aid: String(aid),
    scene_level: 'p2',
    host: DEFAULTS.HOST,
    verify_data: JSON.stringify(verifyData),
    extraConfig: '{}',
  })

  return `${DEFAULTS.CAPTCHA_PAGE}?${qs.toString()}`
}

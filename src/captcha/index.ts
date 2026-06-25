/**
 * 验证码模块入口
 *
 * 导出字节验证码服务和产品适配器。
 */
// ByteDance 验证码引擎与服务
export {
  ByteDanceCaptcha,
  CaptchaEngine,
  CookieJar,
  CaptchaHttpClient,
  buildCaptchaUrl,
  DEFAULTS,
  detectGap,
  findSliderButton,
  dragSlider,
  delay,
  CaptchaError,
} from './bytedance/index.js'

export type {
  CaptchaChallenge,
  CaptchaSolution,
  SolveOptions,
  ByteDanceCaptchaOptions,
  CaptchaParams,
  SolveResult,
  CaptchaUrlParams,
  GapResult,
  SliderButtonInfo,
  DragOptions,
  RequestOptions,
  HttpResponse,
} from './bytedance/index.js'

// 产品适配器
export {
  BaseAdapter,
  JimengAdapter,
  XiaoYunqueAdapter,
  hexEncode,
  xorHexEncode,
  genVerifyFp,
  genLogId,
} from './adapters/index.js'

export type {
  TriggerParams,
  VerifiedResult,
  BaseAdapterOptions,
  JimengAdapterOptions,
  XiaoYunqueAdapterOptions,
} from './adapters/index.js'

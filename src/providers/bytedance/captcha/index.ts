// src/providers/bytedance/captcha/index.ts
/**
 * 字节验证码模块入口
 *
 * 引擎迁移（url-builder / gap-detector / slider-dragger /
 *   http-client / captcha-engine）+ 主服务 ByteDanceCaptcha
 */
export { ByteDanceCaptcha } from './bytedance-captcha.js'
export { CaptchaEngine } from './captcha-engine.js'
export { detectGap, type GapResult } from './gap-detector.js'
export {
  findSliderButton,
  dragSlider,
  delay,
  type SliderButtonInfo,
  type DragOptions,
} from './slider-dragger.js'
export { buildCaptchaUrl, DEFAULTS, type CaptchaUrlParams } from './url-builder.js'
export {
  CookieJar,
  CaptchaHttpClient,
  type RequestOptions,
  type HttpResponse,
} from './http-client.js'
export { CaptchaError } from './errors.js'
export type {
  CaptchaChallenge,
  CaptchaSolution,
  SolveOptions,
  ByteDanceCaptchaOptions,
} from './types.js'
export type { CaptchaParams, SolveResult } from './captcha-engine.js'

// 适配器
export { BaseAdapter, type TriggerParams, type VerifiedResult, type BaseAdapterOptions } from './adapters/base-adapter.js'
export { JimengAdapter, type JimengAdapterOptions, hexEncode, xorHexEncode, genVerifyFp, genLogId } from './adapters/jimeng-adapter.js'
export { XiaoYunqueAdapter, type XiaoYunqueAdapterOptions } from './adapters/xiaoyunque-adapter.js'

// src/captcha/adapters/index.ts
/**
 * 字节产品适配器集合
 *
 * 所有适配器继承 BaseAdapter，通过依赖注入接收 CaptchaHttpClient 与 CookieJar。
 */
export {
  BaseAdapter,
  type TriggerParams,
  type VerifiedResult,
  type BaseAdapterOptions,
} from './base-adapter.js'
export {
  JimengAdapter,
  hexEncode,
  xorHexEncode,
  genVerifyFp,
  genLogId,
  type JimengAdapterOptions,
} from './jimeng-adapter.js'
export { XiaoYunqueAdapter, type XiaoYunqueAdapterOptions } from './xiaoyunque-adapter.js'

/**
 * Sign 签名算法
 *
 * 所有 API 请求（登录除外）必须携带 Sign header。
 * 算法: MD5("9e2c|{path[-7:]}|7|8.4.0|{device_time}||11ac")
 *
 * 实现位于 ./bytedance-waf.ts，此处仅做重新导出，
 * 供 bytedance 内部及其他需要字节云 WAF 签名的 Provider 共享。
 */

export { computeSign } from './bytedance-waf.js'

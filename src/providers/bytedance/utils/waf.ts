/**
 * WAF 签名算法 — X-Bogus + X-Gnarly
 *
 * 从 Python 实现精确移植（examples/jimeng/老方案/jimeng.py L338-705）。
 * 图片/视频生成等写入类 API 需要携带 X-Bogus 和 X-Gnarly header。
 *
 * 实现位于 ./bytedance-waf.ts，此处仅做重新导出，
 * 供 bytedance 内部及其他需要字节云 WAF 签名的 Provider 共享。
 */

export { computeXBogus, computeXGnarly } from './bytedance-waf.js'

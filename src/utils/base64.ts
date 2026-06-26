/** Base64 编解码工具 */

/** Base64 字符串转 Buffer */
export function base64ToBuffer(b64: string): Buffer {
  const payload = b64.includes(',') ? b64.split(',')[1] : b64
  return Buffer.from(payload, 'base64')
}

/** Buffer 转 Base64 字符串 */
export function bufferToBase64(buf: Buffer): string {
  return buf.toString('base64')
}

/** 判断是否为 Base64 编码的 data URI */
export function isDataUri(str: string): boolean {
  return str.startsWith('data:') && str.includes(';base64,')
}

/** 从 data URI 中提取 MIME 类型 */
export function extractMimeFromDataUri(str: string): string {
  const match = str.match(/^data:([^;]+);base64,/)
  return match ? match[1] : ''
}

/** 将 Buffer 或 ArrayBuffer 转为 data URI 字符串 */
export function bufferToDataUri(data: Buffer | ArrayBuffer, mimeType: string): string {
  const buf = data instanceof ArrayBuffer ? Buffer.from(data) : data
  return `data:${mimeType};base64,${buf.toString('base64')}`
}

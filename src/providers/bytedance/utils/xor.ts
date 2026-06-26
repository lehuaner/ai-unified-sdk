/**
 * XOR 5 编码工具
 *
 * Dreamina 邮箱登录使用 XOR 5 编码对邮箱和密码进行编码。
 * 匹配前端 JS 逻辑: t.push((5 ^ a[s]).toString(16))
 */

/**
 * XOR 5 编码
 *
 * 将字符串编码为 UTF-8 字节序列，每个字节与 5 进行 XOR 运算，
 * 然后转换为两位十六进制字符串。
 *
 * @param raw - 原始字符串
 * @returns 编码后的十六进制字符串
 */
export function xorEncode(raw: string): string {
  const bytes: number[] = []
  for (const ch of raw) {
    const code = ch.charCodeAt(0)
    if (code <= 0x7F) {
      // ASCII 字符（1 字节）
      bytes.push(code)
    } else if (code <= 0x7FF) {
      // 2 字节 UTF-8
      bytes.push(0xC0 | (code >> 6))
      bytes.push(0x80 | (code & 0x3F))
    } else {
      // 3 字节 UTF-8
      bytes.push(0xE0 | (code >> 12))
      bytes.push(0x80 | ((code >> 6) & 0x3F))
      bytes.push(0x80 | (code & 0x3F))
    }
  }
  return bytes.map(b => (5 ^ b).toString(16).padStart(2, '0')).join('')
}

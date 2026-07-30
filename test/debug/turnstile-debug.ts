/**
 * turnstile.ts 调试脚本
 *
 * 用 7月29日 抓包的真实 dx 和 p 值测试 solveTurnstileToken
 */
import { readFileSync } from 'node:fs'
import { solveTurnstileToken } from '../../src/providers/chatgpt/utils/turnstile.js'

// 读取 7月29日抓包的 sentinel/req 响应
const respPath = 'examples/chatgpt/2026年7月29日/注册2_解析结果/926_POST https___sentinel.openai.com_backend-api_sentinel_req/响应体.json'
const reqBodyPath = 'examples/chatgpt/2026年7月29日/注册2_解析结果/926_POST https___sentinel.openai.com_backend-api_sentinel_req/请求体.txt'

const resp = JSON.parse(readFileSync(respPath, 'utf-8'))
const reqBody = JSON.parse(readFileSync(reqBodyPath, 'utf-8'))

const dx = resp.turnstile.dx
const p = reqBody.p  // 注意：p 是请求体中的，不是响应中的

console.log('=== 输入数据 ===')
console.log('dx 长度:', dx.length)
console.log('p 长度:', p.length)
console.log('p 前缀:', p.substring(0, 50))
console.log('turnstile.required:', resp.turnstile.required)

// 解码 dx 看指令序列
const decoded = Buffer.from(dx, 'base64').toString('utf-8')

// 用 p 作为 key 进行 XOR 解密
function xorString(text: string, key: string): string {
  if (!key) return text
  let result = ''
  for (let i = 0; i < text.length; i++) {
    result += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length))
  }
  return result
}

const decrypted = xorString(decoded, p)
console.log('\n=== 解密后的指令序列（前 500 字符） ===')
console.log(decrypted.substring(0, 500))

let tokenList: unknown[]
try {
  tokenList = JSON.parse(decrypted)
  console.log('\n=== 指令序列解析 ===')
  console.log('指令数量:', tokenList.length)
  console.log('前 10 条指令:', JSON.stringify(tokenList.slice(0, 10)).substring(0, 800))
  
  // 统计 opcode 分布
  const opcodes: Record<number, number> = {}
  for (const token of tokenList) {
    if (Array.isArray(token) && token.length > 0) {
      const op = token[0] as number
      opcodes[op] = (opcodes[op] || 0) + 1
    }
  }
  console.log('\nopcode 分布:', opcodes)
} catch (err) {
  console.log('\nJSON 解析失败:', err instanceof Error ? err.message : String(err))
  console.log('解密后内容前 200 字符的 charCode:')
  for (let i = 0; i < Math.min(200, decrypted.length); i++) {
    process.stdout.write(`${decrypted.charCodeAt(i)} `)
  }
  console.log()
}

// 调用求解函数
console.log('\n=== 调用 solveTurnstileToken ===')
const result = solveTurnstileToken(dx, p)
console.log('结果:', result ? `成功, 长度=${result.length}, 前缀=${result.substring(0, 60)}...` : 'null (失败)')

/**
 * 对比 6/13、7/18 和 7/29 的 turnstile 协议格式
 */
import { readFileSync } from 'node:fs'
import { solveTurnstileToken } from '../../src/providers/chatgpt/utils/turnstile.js'

function xorString(text: string, key: string): string {
  if (!key) return text
  let result = ''
  for (let i = 0; i < text.length; i++) {
    result += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length))
  }
  return result
}

function analyzeCapture(label: string, respPath: string, reqBodyPath: string) {
  console.log(`\n========== ${label} ==========`)
  try {
    const resp = JSON.parse(readFileSync(respPath, 'utf-8'))
    const reqBody = JSON.parse(readFileSync(reqBodyPath, 'utf-8'))

    const dx = resp.turnstile?.dx
    const p = reqBody.p

    if (!dx) {
      console.log('无 turnstile.dx 字段')
      console.log('响应体顶层字段:', Object.keys(resp))
      return
    }

    console.log('dx 长度:', dx.length)
    console.log('p 长度:', p?.length ?? 'N/A')
    console.log('turnstile.required:', resp.turnstile?.required)

    const decoded = Buffer.from(dx, 'base64').toString('utf-8')
    const decrypted = xorString(decoded, p)

    let tokenList: unknown[]
    try {
      tokenList = JSON.parse(decrypted)
      console.log('指令数量:', tokenList.length)

      const opcodes: Record<string, number> = {}
      let isAllInt = true
      let has3 = false
      for (const token of tokenList) {
        if (Array.isArray(token) && token.length > 0) {
          const op = token[0] as number
          const key = String(op)
          opcodes[key] = (opcodes[key] || 0) + 1
          if (!Number.isInteger(op)) isAllInt = false
          if (op === 3) has3 = true
        }
      }
      console.log('opcode 分布:', opcodes)
      console.log('全部整数 opcode?', isAllInt)
      console.log('包含 opcode 3 (func3)?', has3)
      console.log('前 5 条:', JSON.stringify(tokenList.slice(0, 5)))

      const result = solveTurnstileToken(dx, p)
      console.log('求解结果:', result ? `成功, 长度=${result.length}, 前缀=${result.substring(0, 60)}...` : 'null (失败)')
    } catch (err) {
      console.log('JSON 解析失败:', err instanceof Error ? err.message : String(err))
      console.log('解密后前 200 字符:', decrypted.substring(0, 200))
    }
  } catch (err) {
    console.log('文件读取失败:', err instanceof Error ? err.message : String(err))
  }
}

// 6/13 数据 - 两个 sentinel_req
analyzeCapture(
  '6月13日 #432',
  'examples/chatgpt/2026年6月13日/密码登陆后触发otp和直接otp_解析结果/432_POST https___sentinel.openai.com_backend-api_sentinel_req/响应体.json',
  'examples/chatgpt/2026年6月13日/密码登陆后触发otp和直接otp_解析结果/432_POST https___sentinel.openai.com_backend-api_sentinel_req/请求体.txt',
)

analyzeCapture(
  '6月13日 #438',
  'examples/chatgpt/2026年6月13日/密码登陆后触发otp和直接otp_解析结果/438_POST https___sentinel.openai.com_backend-api_sentinel_req/响应体.json',
  'examples/chatgpt/2026年6月13日/密码登陆后触发otp和直接otp_解析结果/438_POST https___sentinel.openai.com_backend-api_sentinel_req/请求体.txt',
)

// 7/18 数据
analyzeCapture(
  '7月18日',
  'examples/chatgpt/2026年7月18日/密码注册、修改密码_解析结果/1090_POST https___sentinel.openai.com_backend-api_sentinel_req/响应体.json',
  'examples/chatgpt/2026年7月18日/密码注册、修改密码_解析结果/1090_POST https___sentinel.openai.com_backend-api_sentinel_req/请求体.txt',
)

// 7/29 数据
analyzeCapture(
  '7月29日',
  'examples/chatgpt/2026年7月29日/注册2_解析结果/926_POST https___sentinel.openai.com_backend-api_sentinel_req/响应体.json',
  'examples/chatgpt/2026年7月29日/注册2_解析结果/926_POST https___sentinel.openai.com_backend-api_sentinel_req/请求体.txt',
)

/**
 * Sentinel Token 生成器
 *
 * 用于密码登录等需要 openai-sentinel-token 请求头的 Auth0 流程。
 * 对齐 Python examples/chatgpt/utils/sentinel.py 的实现。
 */

import { newUuid } from '../../../utils/uuid.js'

const CORES = [4, 8, 12, 16]
const DOCUMENT_KEYS = ['location', 'implementation', 'URL', 'documentURI', 'compatMode']
const WINDOW_KEYS = ['Object', 'Function', 'Array', 'Number', 'parseFloat', 'undefined']
const NAVIGATOR_KEYS = [
  'vendorSub-undefined', 'plugins-undefined', 'mimeTypes-undefined',
  'hardwareConcurrency-undefined', 'cookieEnabled-true',
]

const DEFAULT_SENTINEL_USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ' +
  'AppleWebKit/537.36 (KHTML, like Gecko) ' +
  'Chrome/145.0.0.0 Safari/537.36'

const DEFAULT_SENTINEL_SEC_CH_UA = '"Chromium";v="145", "Google Chrome";v="145", "Not/A)Brand";v="99"'

const SENTINEL_REQ_URL = 'https://sentinel.openai.com/backend-api/sentinel/req'

function randomChoice<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

/** FNV-1a 32-bit hash */
function fnv1a32(text: string): string {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  h ^= h >>> 16
  h = Math.imul(h, 2246822507)
  h ^= h >>> 13
  h = Math.imul(h, 3266489909)
  h ^= h >>> 16
  return (h >>> 0).toString(16).padStart(8, '0')
}

/** Base64 编码 JSON */
function b64Json(data: unknown): string {
  return Buffer.from(JSON.stringify(data, null, 0)).toString('base64')
}

/** 生成 sentinel config 数组 */
function getConfig(userAgent: string, sid: string): unknown[] {
  const perfNow = Math.random() * 49000 + 1000
  return [
    '1920x1080',
    new Date().toUTCString().replace('GMT', 'GMT+0000 (Coordinated Universal Time)'),
    4294705152,
    Math.random(),
    userAgent,
    'https://sentinel.openai.com/sentinel/20260124ceb8/sdk.js',
    null,
    null,
    'en-US',
    Math.random(),
    randomChoice(NAVIGATOR_KEYS),
    randomChoice(DOCUMENT_KEYS),
    randomChoice(WINDOW_KEYS),
    perfNow,
    sid,
    '',
    randomChoice(CORES),
    Date.now() - perfNow,
  ]
}

/** 生成 requirements token (gAAAAAC 前缀) */
function generateRequirementsToken(userAgent: string, sid: string): string {
  const data = getConfig(userAgent, sid)
  data[3] = 1
  data[9] = Math.floor(Math.random() * 45 + 5)
  return 'gAAAAAC' + b64Json(data)
}

/** 生成 PoW token (gAAAAAB 前缀) */
function generateToken(seed: string, difficulty: string, userAgent: string, sid: string): string {
  const maxAttempts = 500_000
  const data = getConfig(userAgent, sid)
  const diffStr = String(difficulty || '0')
  const start = Date.now()

  for (let i = 0; i < maxAttempts; i++) {
    data[3] = i
    data[9] = Math.floor((Date.now() - start))
    const payload = b64Json(data)
    if (fnv1a32(seed + payload).substring(0, diffStr.length) <= diffStr) {
      return 'gAAAAAB' + payload + '~S'
    }
  }
  // Fallback
  return 'gAAAAABwQ8Lk5FbGpA2NcR9dShT6gYjU7VxZ4D' + b64Json(String(null))
}

/** Sentinel 请求结果 */
export interface SentinelTokenResult {
  /** openai-sentinel-token 请求头值 */
  sentinelHeaderValue: string
  /** oai-sc Cookie 值 */
  oaiScValue: string
}

/**
 * 请求 sentinel token 并生成 PoW 证明
 *
 * @param deviceId 设备 ID
 * @param flow 流程标识（如 "password_verify"）
 * @param proxy 可选代理
 * @param userAgent 可选 User-Agent 覆盖
 * @param secChUa 可选 sec-ch-ua 覆盖
 */
export async function buildSentinelToken(
  deviceId: string,
  flow: string,
  proxy?: string,
  userAgent?: string,
  secChUa?: string,
): Promise<SentinelTokenResult> {
  const ua = userAgent || DEFAULT_SENTINEL_USER_AGENT
  const chUa = secChUa || DEFAULT_SENTINEL_SEC_CH_UA
  const sid = newUuid()

  const requirementsToken = generateRequirementsToken(ua, sid)

  // 请求 sentinel challenge
  const reqBody = JSON.stringify({
    p: requirementsToken,
    id: deviceId,
    flow,
  })

  const fetchOptions: RequestInit = {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=UTF-8',
      'Referer': 'https://sentinel.openai.com/backend-api/sentinel/frame.html',
      'Origin': 'https://sentinel.openai.com',
      'User-Agent': ua,
      'sec-ch-ua': chUa,
      'sec-ch-ua-mobile': '?0',
      'sec-ch-ua-platform': '"Windows"',
    },
    body: reqBody,
  }

  // 代理支持（Node.js fetch 不原生支持代理，需要动态 import）
  if (proxy) {
    try {
      const { ProxyAgent } = await import('undici')
      fetchOptions.dispatcher = new ProxyAgent(proxy)
    } catch {
      // undici 不可用则忽略代理
    }
  }

  const resp = await fetch(SENTINEL_REQ_URL, fetchOptions)

  let data: Record<string, unknown> = {}
  try {
    data = await resp.json() as Record<string, unknown>
  } catch {
    // 解析失败，使用 fallback
    const fallback = JSON.stringify({
      p: generateRequirementsToken(ua, sid),
      t: '',
      c: '',
      id: deviceId,
      flow,
    })
    return { sentinelHeaderValue: fallback, oaiScValue: '' }
  }

  const token = String(data.token || '').trim()
  if (!resp.ok || !token) {
    throw new Error(`sentinel_req_failed_${resp.status}`)
  }

  const powData = (data.proofofwork || {}) as { required?: boolean; seed?: string; difficulty?: string }
  const pValue = (powData.required && powData.seed)
    ? generateToken(String(powData.seed), String(powData.difficulty || '0'), ua, sid)
    : generateRequirementsToken(ua, sid)

  const sentinelHeaderValue = JSON.stringify({
    p: pValue,
    t: '',
    c: token,
    id: deviceId,
    flow,
  })

  // oai-sc cookie = "0" + sentinel token "c" value
  const oaiScValue = '0' + token

  return { sentinelHeaderValue, oaiScValue }
}

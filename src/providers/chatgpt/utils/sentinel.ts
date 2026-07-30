/**
 * Sentinel Token 生成器
 *
 * 用于密码登录等需要 openai-sentinel-token 请求头的 Auth0 流程。
 * 对齐 Python examples/chatgpt/utils/sentinel.py 的实现。
 */

import { newUuid } from '../../../utils/uuid.js'
import { DEFAULT_USER_AGENT, DEFAULT_SEC_CH_UA } from '../constants.js'
import { solveTurnstileToken } from './turnstile.js'

const CORES = [4, 8, 12, 16]
const DOCUMENT_KEYS = ['location', 'implementation', 'URL', 'documentURI', 'compatMode']
const WINDOW_KEYS = ['Object', 'Function', 'Array', 'Number', 'parseFloat', 'undefined']
const NAVIGATOR_KEYS = [
  'vendorSub-undefined', 'plugins-undefined', 'mimeTypes-undefined',
  'hardwareConcurrency-undefined', 'cookieEnabled-true',
]

/** Sentinel 请求使用的 UA/sec-ch-ua，与主流程保持一致以避免服务端检测到不一致 */
const DEFAULT_SENTINEL_USER_AGENT = DEFAULT_USER_AGENT
const DEFAULT_SENTINEL_SEC_CH_UA = DEFAULT_SEC_CH_UA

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
    'https://sentinel.openai.com/sentinel/20260219f9f6/sdk.js',
    null,
    null,
    'zh-CN',
    'zh-CN,zh',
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

/** Sentinel 响应中的 so 字段（用于生成 openai-sentinel-so-token 头） */
export interface SentinelSoData {
  required: boolean
  collector_dx?: string
  snapshot_dx?: string
}

/** Sentinel 请求结果 */
export interface SentinelTokenResult {
  /** openai-sentinel-token 请求头值 */
  sentinelHeaderValue: string
  /** oai-sc Cookie 值 */
  oaiScValue: string
  /** so 字段数据（用于生成 openai-sentinel-so-token 头） */
  soData?: SentinelSoData
  /** sentinel 响应中的 token（gAAAAAB 前缀），用于 so-token 的 c 字段 */
  token?: string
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

  // 执行 turnstile.dx 指令序列生成真实 t 值（对齐浏览器行为）
  // 注意：t 值由 turnstile.ts 内部生成；若失败则保持空字符串，由调用方决定是否中断流程
  const turnstileData = (data.turnstile || {}) as { required?: boolean; dx?: string }
  let tValue = ''
  if (turnstileData.required && turnstileData.dx) {
    try {
      // dx 由服务端用请求体中的 p（requirementsToken）加密，必须用同一个 p 解密
      tValue = solveTurnstileToken(turnstileData.dx, requirementsToken) ?? ''
    } catch {
      // 解析异常时保持空 t 值，避免污染主流程；上层通过 t 值长度可判断是否成功
      tValue = ''
    }
  }

  const sentinelHeaderValue = JSON.stringify({
    p: pValue,
    t: tValue,
    c: token,
    id: deviceId,
    flow,
  })

  // oai-sc cookie = "0" + sentinel token "c" value
  const oaiScValue = '0' + token

  // 提取 so 字段（用于生成 openai-sentinel-so-token 头）
  const soData = (data.so || {}) as SentinelSoData

  return { sentinelHeaderValue, oaiScValue, soData, token }
}

/**
 * 生成 openai-sentinel-so-token 请求头值。
 *
 * so-token 结构: {"so":"<base64-encoded-collector-data>","c":"<token>","id":"<deviceId>","flow":"<flow>"}
 *
 * 注意: `so` 值通常由浏览器端 sentinel SDK 执行 `collector_dx` 脚本收集指纹数据后生成。
 * 此处生成合成值作为占位，生产环境应通过浏览器池执行真实 SDK 获取。
 *
 * @param soData sentinel 响应中的 so 字段
 * @param token sentinel 响应中的 token（gAAAAAB 前缀）
 * @param deviceId 设备 ID
 * @param flow 流程标识
 * @returns openai-sentinel-so-token 头值，若 so 未要求则返回空字符串
 */
export function buildSoTokenHeaderValue(
  soData: SentinelSoData | undefined,
  token: string | undefined,
  deviceId: string,
  flow: string,
): string {
  if (!soData || !soData.required) {
    return ''
  }

  // 生成合成 so 值（基于常见浏览器属性）
  // 真实环境应通过浏览器池执行 collector_dx 脚本生成
  const soValue = generateSyntheticSoValue()

  return JSON.stringify({
    so: soValue,
    c: token || '',
    id: deviceId,
    flow,
  })
}

/**
 * 生成合成 so 值。
 *
 * so 值是浏览器指纹数据的 base64 编码，格式由 sentinel SDK 的 collector_dx 脚本定义。
 * 此处生成一个包含常见浏览器属性的合成值，可能无法通过严格的服务端校验。
 * 生产环境应替换为浏览器池执行真实 SDK 生成的值。
 */
function generateSyntheticSoValue(): string {
  // so 值格式: 一系列编码的浏览器属性键值对
  // 基于抓包数据观察，so 值包含 navigator、screen 等浏览器属性
  const properties = [
    'navigator.userAgent',
    'navigator.language',
    'navigator.platform',
    'screen.width',
    'screen.height',
    'screen.colorDepth',
    'navigator.hardwareConcurrency',
    'navigator.deviceMemory',
    'navigator.maxTouchPoints',
    'Intl.DateTimeFormat().resolvedOptions().timeZone',
  ]

  const values = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36',
    'zh-CN',
    'Win32',
    '1920',
    '1080',
    '24',
    '8',
    '8',
    '0',
    'Asia/Shanghai',
  ]

  // 编码为二进制格式再 base64
  const parts: Buffer[] = []
  for (let i = 0; i < properties.length; i++) {
    const key = properties[i]
    const val = values[i]
    // 简单的 TLV 格式: type(1) + key_length(1) + key + value_length(2) + value
    const keyBuf = Buffer.from(key, 'utf-8')
    const valBuf = Buffer.from(val, 'utf-8')
    const header = Buffer.alloc(4)
    header.writeUInt8(0x04, 0) // type
    header.writeUInt8(keyBuf.length, 1)
    header.writeUInt16BE(valBuf.length, 2)
    parts.push(header, keyBuf, valBuf)
  }

  return Buffer.concat(parts).toString('base64')
}

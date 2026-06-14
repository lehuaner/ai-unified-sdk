/**
 * Proof of Work 计算工具
 *
 * 对齐 Python examples/chatgpt/utils/pow.py 的实现：
 * - 使用 SHA3-512 哈希
 * - 构建浏览器指纹 config 数组
 * - 字节级难度比较
 */

import { createHash } from 'node:crypto'
import { newUuid } from '../../../utils/uuid.js'

const CORES = [8, 16, 24, 32]
const DOCUMENT_KEYS = ['_reactListeningo743lnnpvdg', 'location']

const NAVIGATOR_KEYS = [
  'registerProtocolHandler−function registerProtocolHandler() { [native code] }',
  'storage−[object StorageManager]',
  'locks−[object LockManager]',
  'appCodeName−Mozilla',
  'permissions−[object Permissions]',
  'share−function share() { [native code] }',
  'webdriver−false',
  'managed−[object NavigatorManagedData]',
  'canShare−function canShare() { [native code] }',
  'vendor−Google Inc.',
  'mediaDevices−[object MediaDevices]',
  'vibrate−function vibrate() { [native code] }',
  'storageBuckets−[object StorageBucketManager]',
  'mediaCapabilities−[object MediaCapabilities]',
  'cookieEnabled−true',
  'virtualKeyboard−[object VirtualKeyboard]',
  'product−Gecko',
  'presentation−[object Presentation]',
  'onLine−true',
  'mimeTypes−[object MimeTypeArray]',
  'credentials−[object CredentialsContainer]',
  'serviceWorker−[object ServiceWorkerContainer]',
  'keyboard−[object Keyboard]',
  'gpu−[object GPU]',
  'doNotTrack',
  'serial−[object Serial]',
  'pdfViewerEnabled−true',
  'language−zh-CN',
  'geolocation−[object Geolocation]',
  'userAgentData−[object NavigatorUAData]',
  'getUserMedia−function getUserMedia() { [native code] }',
  'sendBeacon−function sendBeacon() { [native code] }',
  'hardwareConcurrency−32',
  'windowControlsOverlay−[object WindowControlsOverlay]',
]

const WINDOW_KEYS = [
  '0', 'window', 'self', 'document', 'name', 'location', 'customElements',
  'history', 'navigation', 'innerWidth', 'innerHeight', 'scrollX', 'scrollY',
  'visualViewport', 'screenX', 'screenY', 'outerWidth', 'outerHeight',
  'devicePixelRatio', 'screen', 'chrome', 'navigator', 'onresize',
  'performance', 'crypto', 'indexedDB', 'sessionStorage', 'localStorage',
  'scheduler', 'alert', 'atob', 'btoa', 'fetch', 'matchMedia', 'postMessage',
  'queueMicrotask', 'requestAnimationFrame', 'setInterval', 'setTimeout',
  'caches', '__NEXT_DATA__', '__BUILD_MANIFEST', '__NEXT_PRELOADREADY',
]

function randomChoice<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

/** 生成 EST 时区的时间字符串 */
function legacyParseTime(): string {
  const now = new Date()
  // UTC-5 (EST)
  const est = new Date(now.getTime() - 5 * 60 * 60 * 1000)
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const day = days[est.getUTCDay()]
  const month = months[est.getUTCMonth()]
  const date = est.getUTCDate()
  const year = est.getUTCFullYear()
  const h = String(est.getUTCHours()).padStart(2, '0')
  const m = String(est.getUTCMinutes()).padStart(2, '0')
  const s = String(est.getUTCSeconds()).padStart(2, '0')
  return `${day} ${month} ${date} ${year} ${h}:${m}:${s} GMT-0500 (Eastern Standard Time)`
}

/** 构建 PoW config 数组（浏览器指纹） */
function buildPowConfig(
  userAgent: string,
  scriptSources: readonly string[] = [],
  dataBuild: string = '',
): unknown[] {
  const scriptSource = scriptSources.length > 0
    ? scriptSources[Math.floor(Math.random() * scriptSources.length)]
    : 'https://chatgpt.com/backend-api/sentinel/sdk.js'
  const perfNow = performance.now()
  return [
    randomChoice([3000, 4000, 5000]),   // [0]
    legacyParseTime(),                    // [1]
    4294705152,                           // [2]
    0,                                    // [3] - counter, will be replaced
    userAgent,                            // [4]
    scriptSource,                         // [5]
    dataBuild,                            // [6]
    'en-US',                              // [7]
    'en-US,es-US,en,es',                  // [8]
    0,                                    // [9] - will be replaced
    randomChoice(NAVIGATOR_KEYS),         // [10]
    randomChoice(DOCUMENT_KEYS),          // [11]
    randomChoice(WINDOW_KEYS),            // [12]
    perfNow,                              // [13]
    newUuid(),                            // [14]
    '',                                   // [15]
    randomChoice(CORES),                  // [16]
    Date.now() - perfNow,                 // [17]
  ]
}

/**
 * PoW 求解器
 *
 * 对齐 Python _pow_generate：
 * - 将 config 分成三段静态部分 + 两个计数器
 * - Base64 编码后与 seed 拼接做 SHA3-512
 * - 字节级难度比较
 */
function powGenerate(
  seed: string,
  difficulty: string,
  config: unknown[],
  limit: number = 500000,
): { answer: string; solved: boolean } {
  // 解析难度为字节
  const diffBytes = Buffer.from(difficulty, 'hex')
  const diffLen = diffBytes.length
  const seedBytes = Buffer.from(seed, 'utf-8')

  // 预计算静态部分
  // Python: static_1 = (json.dumps(config[:3], ...)[:-1] + ",").encode()
  // Python: static_2 = ("," + json.dumps(config[4:9], ...)[1:-1] + ",").encode()
  // Python: static_3 = ("," + json.dumps(config[10:], ...)[1:]).encode()
  const part1 = JSON.stringify(config.slice(0, 3))
  const part4to9 = JSON.stringify(config.slice(4, 9))
  const part10plus = JSON.stringify(config.slice(10))

  // static_1: config[:3] 的 JSON，去掉最后的 ']'，加上 ','
  const static1 = part1.slice(0, -1) + ','
  // static_2: ',' + config[4:9] 的 JSON 去掉首尾的 '[' 和 ']'，加上 ','
  const static2 = ',' + part4to9.slice(1, -1) + ','
  // static_3: ',' + config[10:] 的 JSON 去掉首部的 '['
  const static3 = ',' + part10plus.slice(1)

  for (let i = 0; i < limit; i++) {
    // Python: final_json = static_1 + str(i) + static_2 + str(i >> 1) + static_3
    const finalJson = static1 + String(i) + static2 + String(i >> 1) + static3
    const encoded = Buffer.from(finalJson, 'utf-8').toString('base64')

    // SHA3-512(seed_bytes + encoded)
    const hash = createHash('sha3-512')
      .update(seedBytes)
      .update(encoded, 'utf-8')
      .digest()

    // 字节级比较: digest[:diffLen] <= target
    if (bufferLessThanOrEqual(hash.subarray(0, diffLen), diffBytes)) {
      return { answer: encoded, solved: true }
    }
  }

  // Fallback
  const fallback = 'wQ8Lk5FbGpA2NcR9dShT6gYjU7VxZ4D' + Buffer.from(`"${seed}"`, 'utf-8').toString('base64')
  return { answer: fallback, solved: false }
}

/** 字节级比较 a <= b */
function bufferLessThanOrEqual(a: Uint8Array, b: Uint8Array): boolean {
  for (let i = 0; i < a.length; i++) {
    if (a[i] < b[i]) return true
    if (a[i] > b[i]) return false
  }
  return true // equal
}

/** 解析 PoW 资源 */
export function parsePoWResources(html: string): { scriptSources: string[]; dataBuild: string } {
  const scriptSources: string[] = []
  const scriptRe = /<script[^>]+src=["']([^"']+)["']/g
  let match: RegExpExecArray | null
  while ((match = scriptRe.exec(html)) !== null) {
    scriptSources.push(match[1])
  }

  // 从 script src 中提取 dataBuild（如 c/xxx/_）
  let dataBuild = ''
  for (const src of scriptSources) {
    const m = src.match(/c\/[^/]*\/_/)
    if (m) {
      dataBuild = m[0]
      break
    }
  }

  // 回退：从 html 标签的 data-build 属性提取
  if (!dataBuild) {
    const dataBuildMatch = html.match(/<html[^>]*data-build="([^"]*)"/)
    if (dataBuildMatch) {
      dataBuild = dataBuildMatch[1]
    }
  }

  return { scriptSources, dataBuild }
}

/** 构建 PoW proof token（用于 chat-requirements 返回的 proofofwork） */
export function buildProofToken(
  seed: string,
  difficulty: string,
  userAgent: string,
  scriptSources: readonly string[] = [],
  dataBuild: string = '',
): string {
  const config = buildPowConfig(userAgent, scriptSources, dataBuild)
  const { answer, solved } = powGenerate(seed, difficulty, config)
  if (!solved) {
    throw new Error(`failed to solve proof token: difficulty=${difficulty}`)
  }
  return 'gAAAAAB' + answer
}

/** 构建 legacy requirements token（用于 chat-requirements 请求体） */
export function buildLegacyRequirementsToken(
  userAgent: string,
  scriptSources: readonly string[] = [],
  dataBuild: string = '',
): string {
  const seed = String(Math.random())
  const config = buildPowConfig(userAgent, scriptSources, dataBuild)
  const { answer } = powGenerate(seed, '0fffff', config)
  return 'gAAAAAC' + answer
}

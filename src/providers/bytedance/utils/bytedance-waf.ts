/**
 * 共享 ByteDance WAF 签名工具
 *
 * 将原 bytedance/utils/sign.ts 与 bytedance/utils/waf.ts 的签名算法集中于此，
 * 供 bytedance 与 xyq 等需要字节云 WAF 签名（Sign + X-Bogus + X-Gnarly）的
 * Provider 共享，消除 xyq 对 bytedance 的跨 Provider 依赖。
 *
 * - computeSign: MD5("9e2c|{path[-7:]}|7|8.4.0|{device_time}||11ac")
 * - computeXBogus / computeXGnarly: 从 Python 实现精确移植
 *   （examples/jimeng/老方案/jimeng.py L338-705）。
 */

import { createHash } from 'crypto'

// ── Sign 签名常量（固定协议值，与 bytedance/constants.ts 保持一致） ──

/** Sign 签名密钥 */
const SIGN_SECRET = '9e2c'

/** Sign 签名盐值 */
const SIGN_SALT = '11ac'

/** 平台代码（Web） */
const PF = '7'

/** 应用版本号 */
const APP_VERSION = '8.4.0'

// ============================================================
// Sign 签名算法
// ============================================================

/**
 * 计算 Sign 签名
 *
 * 所有 API 请求（登录除外）必须携带 Sign header。
 * 算法: MD5("9e2c|{path[-7:]}|7|8.4.0|{device_time}||11ac")
 *
 * @param path - URL 路径（如 `/mweb/v1/aigc_draft/generate`）
 * @param deviceTime - 当前 Unix 时间戳（秒），需与 Device-Time header 一致
 * @returns 32 位小写 MD5 哈希值
 */
export function computeSign(path: string, deviceTime: string): string {
  const pathSuffix = path.slice(-7)
  const raw = `${SIGN_SECRET}|${pathSuffix}|${PF}|${APP_VERSION}|${deviceTime}||${SIGN_SALT}`
  return createHash('md5').update(raw).digest('hex')
}

// ============================================================
// WAF 签名算法 — X-Bogus + X-Gnarly
// ============================================================
//
// 图片/视频生成等写入类 API 需要携带 X-Bogus 和 X-Gnarly header。

// ── 通用工具 ──

function md5Hex(s: string | Uint8Array): string {
  const buf = typeof s === 'string' ? Buffer.from(s, 'utf-8') : Buffer.from(s)
  return createHash('md5').update(buf).digest('hex')
}

function md5Double(s: string): string {
  const first = createHash('md5').update(s, 'utf-8').digest()
  return createHash('md5').update(first).digest('hex')
}

// ============================================================
// X-Bogus 签名算法
// ============================================================

const SHIFT_ARRAY = 'Dkdpgh4ZKsQB80/Mfvw36XI1R25-WUAlEi7NLboqYTOPuzmFjJnryx9HVGcaStCe'
const BOGUS_MAGIC = 536919696
const STD_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/='

function b64EncodeShift(inputBytes: number[]): string {
  const result: string[] = []
  for (let i = 0; i < inputBytes.length; i += 3) {
    const b1 = inputBytes[i]
    const b2 = i + 1 < inputBytes.length ? inputBytes[i + 1] : -1
    const b3 = i + 2 < inputBytes.length ? inputBytes[i + 2] : -1
    const a1 = b1 >> 2
    const a2 = b2 >= 0 ? ((3 & b1) << 4) | (b2 >> 4) : (3 & b1) << 4
    const a3 = b2 >= 0 ? ((15 & b2) << 2) | (b3 >> 6) : 64
    const a4 = b3 >= 0 ? 63 & b3 : 64
    result.push(SHIFT_ARRAY[a1])
    result.push(SHIFT_ARRAY[a2])
    result.push(b2 >= 0 ? SHIFT_ARRAY[a3] : '=')
    result.push(b3 >= 0 ? SHIFT_ARRAY[a4] : '=')
  }
  return result.join('')
}

function rc4Encrypt(data: number[], key: number[]): number[] {
  const s = Array.from({ length: 256 }, (_, i) => i)
  let j = 0
  for (let i = 0; i < 256; i++) {
    j = (j + s[i] + key[i % key.length]) & 0xFF
    const tmp = s[i]; s[i] = s[j]; s[j] = tmp
  }
  let i2 = 0, j2 = 0
  const result: number[] = []
  for (let k = 0; k < data.length; k++) {
    i2 = (i2 + 1) & 0xFF
    j2 = (j2 + s[i2]) & 0xFF
    const tmp = s[i2]; s[i2] = s[j2]; s[j2] = tmp
    const keystream = s[(s[i2] + s[j2]) & 0xFF]
    result.push(data[k] ^ keystream)
  }
  return result
}

function b64EncodeStd(inputData: number[]): string {
  const result: string[] = []
  for (let i = 0; i < inputData.length; i += 3) {
    const b1 = inputData[i]
    const b2 = i + 1 < inputData.length ? inputData[i + 1] : -1
    const b3 = i + 2 < inputData.length ? inputData[i + 2] : -1
    const a1 = b1 >> 2
    const a2 = b2 >= 0 ? ((3 & b1) << 4) | (b2 >> 4) : (3 & b1) << 4
    const a3 = b2 >= 0 ? ((15 & b2) << 2) | (b3 >> 6) : 64
    const a4 = b3 >= 0 ? 63 & b3 : 64
    result.push(STD_ALPHABET[a1])
    result.push(STD_ALPHABET[a2])
    result.push(b2 >= 0 ? STD_ALPHABET[a3] : '=')
    result.push(b3 >= 0 ? STD_ALPHABET[a4] : '=')
  }
  return result.join('')
}

function filterList(numList: number[]): number[] {
  const indices = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 3, 5, 7, 9, 11, 13, 15, 17, 19]
  return indices.map(i => numList[i])
}

function scramble(chars: number[]): number[] {
  const indices = [0, 10, 1, 11, 2, 12, 3, 13, 4, 14, 5, 15, 6, 16, 7, 17, 8, 18, 9]
  return indices.map(i => chars[i])
}

function computeChecksum(saltList: number[]): number {
  let cs = 64
  for (let i = 3; i < saltList.length; i++) {
    cs ^= saltList[i]
  }
  return cs
}

function xBogus(params: string, userAgent: string, timestamp: number, data = ''): string {
  const md5Data = md5Double(data)
  const md5Params = md5Double(params)
  const rc4Ua = rc4Encrypt(
    Array.from(Buffer.from(userAgent, 'utf-8')),
    [0, 1, 14],
  )
  const b64Ua = b64EncodeStd(rc4Ua)
  const md5Ua = md5Hex(b64Ua)

  const md5p = Buffer.from(md5Params, 'hex')
  const md5d = Buffer.from(md5Data, 'hex')
  const md5u = Buffer.from(md5Ua, 'hex')

  const saltList: number[] = [
    timestamp,
    BOGUS_MAGIC,
    64, 0, 1, 14,
    md5p.length >= 2 ? md5p[md5p.length - 2] : 0,
    md5p.length >= 1 ? md5p[md5p.length - 1] : 0,
    md5d.length >= 2 ? md5d[md5d.length - 2] : 0,
    md5d.length >= 1 ? md5d[md5d.length - 1] : 0,
    md5u.length >= 2 ? md5u[md5u.length - 2] : 0,
    md5u.length >= 1 ? md5u[md5u.length - 1] : 0,
  ]

  for (const shift of [24, 16, 8, 0]) {
    saltList.push((timestamp >> shift) & 0xFF)
  }
  saltList.push((BOGUS_MAGIC >> 24) & 0xFF)
  saltList.push((BOGUS_MAGIC >> 16) & 0xFF)
  saltList.push((BOGUS_MAGIC >> 8) & 0xFF)
  saltList.push(BOGUS_MAGIC & 0xFF)
  saltList.push(computeChecksum(saltList))
  saltList.push(255)

  const numList = filterList(saltList)
  const rc4Result = rc4Encrypt(scramble(numList), [255])
  const prefixed = [0x02, 0xff, ...rc4Result]
  return b64EncodeShift(prefixed)
}

/**
 * 计算 X-Bogus 签名
 *
 * @param params - 查询参数字符串
 * @param userAgent - User-Agent
 * @param data - 请求体（可选，默认空）
 * @returns X-Bogus 签名值
 */
export function computeXBogus(params: string, userAgent: string, data = ''): string {
  const ts = Math.floor(Date.now() / 1000)
  return xBogus(params, userAgent, ts, data)
}

// ============================================================
// X-Gnarly 签名算法 (ChaCha20 PRNG)
// ============================================================

const CUSTOM_GNARLY_ALPHABET = 'u09tbS3UvgDEe6r-ZVMXzLpsAohTn7mdINQlW412GqBjfYiyk8JORCF5/xKHwacP='
const MASK_32 = 0xFFFFFFFF

const CRYPTO_CONSTANTS: number[] = [
  0xFFFFFFFF, 138, 1498001188, 211147047, 253, 0, 203, 288, 9,
  1196819126, 3212677781, 135, 263, 193, 58, 18, 244, 2931180889, 240, 173,
  268, 2157053261, 261, 175, 14, 5, 171, 270, 156, 258, 13, 15, 3732962506,
  185, 169, 2, 6, 132, 162, 200, 3, 160, 217618912, 62, 2517678443, 44, 164,
  4, 96, 183, 2903579748, 3863347763, 119, 181, 10, 190, 8, 2654435769, 259,
  104, 230, 128, 2633865432, 225, 1, 257, 143, 179, 16, 600974999, 185100057,
  32, 188, 53, 2718276124, 177, 196, 4294967296, 147, 117, 17, 49, 7, 28, 12,
  266, 216, 11, 0, 45, 166, 247, 1451689750,
]

// Python 中 CRYPTO_CONSTANTS[5] 是 None，这里用 0 替代（在 _init_gnarly_prng 中索引 5 未被使用）
// 索引 77 的值是 1451689750

const CHACHA_INITIAL_STATE = [
  CRYPTO_CONSTANTS[9],
  CRYPTO_CONSTANTS[69],
  CRYPTO_CONSTANTS[51],
  CRYPTO_CONSTANTS[92],
]

function ensure32(v: number): number {
  return v & MASK_32
}

function rotl(v: number, s: number): number {
  return ensure32((v << s) | (v >>> (32 - s)))
}

function chachaQround(state: number[], a: number, b: number, c: number, d: number): void {
  state[a] = ensure32(state[a] + state[b])
  state[d] = rotl(state[d] ^ state[a], 16)
  state[c] = ensure32(state[c] + state[d])
  state[b] = rotl(state[b] ^ state[c], 12)
  state[a] = ensure32(state[a] + state[b])
  state[d] = rotl(state[d] ^ state[a], 8)
  state[c] = ensure32(state[c] + state[d])
  state[b] = rotl(state[b] ^ state[c], 7)
}

function chachaBlock(initialState: number[], numRounds: number): number[] {
  const working = [...initialState]
  let rc = 0
  while (rc < numRounds) {
    chachaQround(working, 0, 4, 8, 12)
    chachaQround(working, 1, 5, 9, 13)
    chachaQround(working, 2, 6, 10, 14)
    chachaQround(working, 3, 7, 11, 15)
    rc++
    if (rc >= numRounds) break
    chachaQround(working, 0, 5, 10, 15)
    chachaQround(working, 1, 6, 11, 12)
    chachaQround(working, 2, 7, 12, 13)
    chachaQround(working, 3, 4, 13, 14)
    rc++
  }
  for (let i = 0; i < 16; i++) {
    working[i] = ensure32(working[i] + initialState[i])
  }
  return working
}

function initGnarlyPrng(): number[] {
  const ts = Math.floor(Date.now() * 1000) & MASK_32
  return [
    CRYPTO_CONSTANTS[44], CRYPTO_CONSTANTS[74], CRYPTO_CONSTANTS[10],
    CRYPTO_CONSTANTS[62], CRYPTO_CONSTANTS[42], CRYPTO_CONSTANTS[17],
    CRYPTO_CONSTANTS[2], CRYPTO_CONSTANTS[21], CRYPTO_CONSTANTS[3],
    CRYPTO_CONSTANTS[70], CRYPTO_CONSTANTS[50], CRYPTO_CONSTANTS[32],
    CRYPTO_CONSTANTS[0] & ts,
    Math.floor(Math.random() * (CRYPTO_CONSTANTS[77] - 1)),
    Math.floor(Math.random() * (CRYPTO_CONSTANTS[77] - 1)),
    Math.floor(Math.random() * (CRYPTO_CONSTANTS[77] - 1)),
  ]
}

class GnarlyPRNG {
  private _state: number[]
  private _idx = 0

  constructor() {
    this._state = initGnarlyPrng()
  }

  generateFloat(): number {
    const block = chachaBlock(this._state, 8)
    const rv = block[this._idx]
    const hi = (block[this._idx + 8] & 0xFFFFFFF0) >>> 11
    if (this._idx === 7) {
      this._state[12] = ensure32(this._state[12] + 1)
      this._idx = 0
    } else {
      this._idx++
    }
    return (rv + 4294967296 * hi) / (2 ** 53)
  }
}

function numToBytes(v: number): number[] {
  if (v < 255 * 255) {
    return [(v >> 8) & 0xFF, v & 0xFF]
  }
  return [(v >> 24) & 0xFF, (v >> 16) & 0xFF, (v >> 8) & 0xFF, v & 0xFF]
}

function strToBeInt(s: string): number {
  const buf = Buffer.from(s.slice(0, 4), 'utf-8')
  let acc = 0
  for (let i = 0; i < buf.length; i++) {
    acc = ((acc << 8) | buf[i]) & MASK_32
  }
  return acc
}

function chachaEncrypt(keywords: number[], rounds: number, data: number[]): number[] {
  const fullLen = data.length
  const nWords = Math.floor((fullLen + 3) / 4)
  const words = new Array<number>(nWords).fill(0)
  for (let i = 0; i < Math.floor(fullLen / 4); i++) {
    const off = 4 * i
    words[i] = (data[off] | (data[off + 1] << 8) | (data[off + 2] << 16) | (data[off + 3] << 24)) & MASK_32
  }
  const rem = fullLen % 4
  if (rem) {
    let partial = 0
    const base = fullLen - rem
    for (let b = 0; b < rem; b++) {
      partial |= data[base + b] << (8 * b)
    }
    words[nWords - 1] = partial
  }

  const fullState = [...CHACHA_INITIAL_STATE, ...keywords]
  let off = 0
  while (off + 16 < nWords) {
    const ks = chachaBlock(fullState, rounds)
    fullState[12] = ensure32(fullState[12] + 1)
    for (let k = 0; k < 16; k++) {
      words[off + k] = (words[off + k] ^ ks[k]) & MASK_32
    }
    off += 16
  }
  const remaining = nWords - off
  if (remaining > 0) {
    const ks = chachaBlock(fullState, rounds)
    for (let k = 0; k < remaining; k++) {
      words[off + k] = (words[off + k] ^ ks[k]) & MASK_32
    }
  }

  const out = new Array<number>(fullLen).fill(0)
  for (let i = 0; i < Math.floor(fullLen / 4); i++) {
    const w = words[i]
    const o = 4 * i
    out[o] = w & 0xFF
    out[o + 1] = (w >> 8) & 0xFF
    out[o + 2] = (w >> 16) & 0xFF
    out[o + 3] = (w >> 24) & 0xFF
  }
  if (rem) {
    const w = words[nWords - 1]
    const base = fullLen - rem
    for (let b = 0; b < rem; b++) {
      out[base + b] = (w >> (8 * b)) & 0xFF
    }
  }
  return out
}

function gnarlyB64Encode(s: number[]): string {
  const result: string[] = []
  const fl = Math.floor(s.length / 3) * 3
  for (let i = 0; i < fl; i += 3) {
    const block = (s[i] << 16) | (s[i + 1] << 8) | s[i + 2]
    result.push(CUSTOM_GNARLY_ALPHABET[(block >> 18) & 63])
    result.push(CUSTOM_GNARLY_ALPHABET[(block >> 12) & 63])
    result.push(CUSTOM_GNARLY_ALPHABET[(block >> 6) & 63])
    result.push(CUSTOM_GNARLY_ALPHABET[block & 63])
  }
  return result.join('')
}

/**
 * 计算 X-Gnarly 签名
 *
 * @param queryString - 查询参数字符串
 * @param requestBody - 请求体字符串
 * @param userAgent - User-Agent
 * @returns X-Gnarly 签名值
 */
export function computeXGnarly(queryString: string, requestBody: string, userAgent: string): string {
  const prng = new GnarlyPRNG()
  const tsMs = Date.now()
  const md5Query = md5Hex(queryString)
  const md5Body = md5Hex(requestBody)
  const md5Ua = md5Hex(userAgent)

  const dataObj: Record<number, number | string> = {}
  const keyOrder: number[] = []

  function add(key: number, value: number | string): void {
    dataObj[key] = value
    if (!keyOrder.includes(key)) keyOrder.push(key)
  }

  add(1, 1)
  add(2, 14)
  add(3, md5Query)
  add(4, md5Body)
  add(5, md5Ua)
  add(6, Math.floor(tsMs / 1000))
  add(7, 1938040196)
  add(8, tsMs % 2147483648)
  add(9, '5.1.2')
  add(10, '1.0.0.316')
  add(11, 1)

  let checksum = 0
  for (let i = 1; i <= 11; i++) {
    const v = dataObj[i] ?? 0
    const xv = typeof v === 'number' ? v : strToBeInt(v)
    checksum ^= xv
  }
  add(12, ensure32(checksum))

  let finalCs = 0
  for (const k of keyOrder) {
    const v = dataObj[k]
    if (typeof v === 'number') {
      finalCs ^= v
    }
  }
  add(0, ensure32(finalCs))

  const payload: number[] = []
  payload.push(keyOrder.length)
  for (const k of keyOrder) {
    payload.push(k)
    const v = dataObj[k]
    let vb: number[]
    if (typeof v === 'number') {
      vb = numToBytes(v)
    } else {
      vb = Array.from(Buffer.from(v, 'utf-8'))
    }
    payload.push(...numToBytes(vb.length))
    payload.push(...vb)
  }

  const baseStr = payload

  const encKeys: number[] = []
  const keyBytes: number[] = []
  let ra = 0
  for (let i = 0; i < 12; i++) {
    const rv = prng.generateFloat()
    const w = Math.floor(rv * 4294967296) & MASK_32
    encKeys.push(w)
    ra = (ra + (w & 15)) & 15
    keyBytes.push(w & 0xFF, (w >> 8) & 0xFF, (w >> 16) & 0xFF, (w >> 24) & 0xFF)
  }
  const encRounds = ra + 5

  const encrypted = chachaEncrypt(encKeys, encRounds, baseStr)

  let ip = 0
  for (const b of keyBytes) {
    ip = (ip + b) % (encrypted.length + 1)
  }
  for (const b of encrypted) {
    ip = (ip + b) % (encrypted.length + 1)
  }

  const control = [((1 << 6) ^ (1 << 3) ^ 3) & 0xFF]
  const final = [...control, ...encrypted.slice(0, ip), ...keyBytes, ...encrypted.slice(ip)]

  return gnarlyB64Encode(final)
}

/**
 * 精简追踪：打印每条指令执行后的关键状态变化和最终 map 状态
 */
import { readFileSync } from 'node:fs'
import { solveTurnstileToken } from '../../src/providers/chatgpt/utils/turnstile.js'

const respPath = 'examples/chatgpt/2026年7月29日/注册2_解析结果/926_POST https___sentinel.openai.com_backend-api_sentinel_req/响应体.json'
const reqBodyPath = 'examples/chatgpt/2026年7月29日/注册2_解析结果/926_POST https___sentinel.openai.com_backend-api_sentinel_req/请求体.txt'

const resp = JSON.parse(readFileSync(respPath, 'utf-8'))
const reqBody = JSON.parse(readFileSync(reqBodyPath, 'utf-8'))

const dx = resp.turnstile.dx
const p = reqBody.p

function xorString(text: string, key: string): string {
  if (!key) return text
  let result = ''
  for (let i = 0; i < text.length; i++) {
    result += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length))
  }
  return result
}

const decoded = Buffer.from(dx, 'base64').toString('utf-8')
const decrypted = xorString(decoded, p)
const tokenList = JSON.parse(decrypted) as unknown[]

console.log(`指令总数: ${tokenList.length}`)

// 复制 turnstile.ts 的完整实现，加入追踪
class OrderedMap {
  private _keys: string[] = []
  private _values: Map<string, unknown> = new Map()
  add(key: string, value: unknown): void {
    if (!this._values.has(key)) this._keys.push(key)
    this._values.set(key, value)
  }
  get(key: string): unknown { return this._values.get(key) }
  has(key: string): boolean { return this._values.has(key) }
  keys(): string[] { return [...this._keys] }
}

function turnstileToStr(value: unknown): string {
  if (value === null || value === undefined) return 'undefined'
  if (typeof value === 'number') return String(value)
  if (typeof value === 'string') {
    const special: Record<string, string> = {
      'window.Math': '[object Math]',
      'window.Reflect': '[object Reflect]',
      'window.performance': '[object Performance]',
      'window.localStorage': '[object Storage]',
      'window.Object': 'function Object() { [native code] }',
      'window.Reflect.set': 'function set() { [native code] }',
      'window.performance.now': 'function () { [native code] }',
      'window.Object.create': 'function create() { [native code] }',
      'window.Object.keys': 'function keys() { [native code] }',
      'window.Math.random': 'function random() { [native code] }',
    }
    return special[value] ?? value
  }
  if (Array.isArray(value) && value.every((item) => typeof item === 'string')) return value.join(',')
  return String(value)
}

const processMap: Map<number, unknown> = new Map()
const startTime = Date.now()
let result = ''
let func3Called = false

const func1 = (e: number, t: number) => {
  const cur = processMap.get(e); const tv = processMap.get(t)
  if (cur !== undefined && tv !== undefined) {
    processMap.set(e, xorString(turnstileToStr(cur), turnstileToStr(tv)))
  }
}
const func2 = (e: number, t: unknown) => { processMap.set(e, t) }
const func3 = (e: string) => { result = Buffer.from(e, 'utf-8').toString('base64'); func3Called = true }
const func5 = (e: number, t: number) => {
  const current = processMap.get(e); const incoming = processMap.get(t)
  if (Array.isArray(current)) { processMap.set(e, [...current, incoming]); return }
  if (typeof current === 'string' || typeof current === 'number' || typeof incoming === 'string' || typeof incoming === 'number') {
    processMap.set(e, turnstileToStr(current) + turnstileToStr(incoming)); return
  }
  processMap.set(e, 'NaN')
}
const func6 = (e: number, t: number, n: number) => {
  const tv = processMap.get(t); const nv = processMap.get(n)
  if (typeof tv === 'string' && typeof nv === 'string') {
    const value = `${tv}.${nv}`
    processMap.set(e, value === 'window.document.location' ? 'https://chatgpt.com/' : value)
  }
}
const func7 = (e: number, ...args: number[]) => {
  const target = processMap.get(e); const values = args.map(a => processMap.get(a))
  if (target === 'window.Reflect.set') {
    const [obj, keyName, val] = values
    if (obj instanceof OrderedMap && typeof keyName === 'string') obj.add(keyName, val)
  } else if (typeof target === 'function') (target as any)(...values)
}
const func8 = (e: number, t: number) => { processMap.set(e, processMap.get(t)) }
const func14 = (e: number, t: number) => {
  const tv = processMap.get(t)
  if (typeof tv === 'string') { try { processMap.set(e, JSON.parse(tv)) } catch {} }
}
const func15 = (e: number, t: number) => {
  const v = processMap.get(t)
  processMap.set(e, v === undefined ? 'null' : JSON.stringify(v))
}
const func17 = (e: number, t: number, ...args: number[]) => {
  const callArgs = args.map(a => processMap.get(a)); const target = processMap.get(t)
  if (target === 'window.performance.now') {
    processMap.set(e, ((Date.now() - startTime) * 1e6 + Math.floor(Math.random() * 1000)) / 1e6)
  } else if (target === 'window.Object.create') { processMap.set(e, new OrderedMap()) }
  else if (target === 'window.Object.keys') {
    if (callArgs[0] === 'window.localStorage') {
      processMap.set(e, ['STATSIG_LOCAL_STORAGE_INTERNAL_STORE_V4', 'STATSIG_LOCAL_STORAGE_STABLE_ID', 'client-correlated-secret', 'oai/apps/capExpiresAt', 'oai-did', 'STATSIG_LOCAL_STORAGE_LOGGING_REQUEST', 'UiState.isNavigationCollapsed.1'])
    }
  } else if (target === 'window.Math.random') { processMap.set(e, Math.random()) }
  else if (typeof target === 'function') { processMap.set(e, (target as any)(...callArgs)) }
}
const func18 = (e: number) => {
  const s = turnstileToStr(processMap.get(e))
  try { processMap.set(e, Buffer.from(s, 'base64').toString('utf-8')) } catch {}
}
const func19 = (e: number) => {
  const s = turnstileToStr(processMap.get(e))
  processMap.set(e, Buffer.from(s, 'utf-8').toString('base64'))
}
const func20 = (e: number, t: number, n: number, ...args: number[]) => {
  if (processMap.get(e) === processMap.get(t)) {
    const target = processMap.get(n)
    if (typeof target === 'function') (target as any)(...args.map(a => processMap.get(a)))
  }
}
const func21 = (..._: any[]) => {}
const func23 = (e: number, t: number, ...args: number[]) => {
  const target = processMap.get(t)
  if (processMap.get(e) !== undefined && typeof target === 'function') (target as any)(...args)
}
const func24 = (e: number, t: number, n: number) => {
  const tv = processMap.get(t); const nv = processMap.get(n)
  if (typeof tv === 'string' && typeof nv === 'string') processMap.set(e, `${tv}.${nv}`)
}

// 注册
processMap.set(1, func1); processMap.set(2, func2); processMap.set(3, func3); processMap.set(5, func5)
processMap.set(6, func6); processMap.set(7, func7); processMap.set(8, func8); processMap.set(9, tokenList)
processMap.set(10, 'window'); processMap.set(14, func14); processMap.set(15, func15); processMap.set(16, p)
processMap.set(17, func17); processMap.set(18, func18); processMap.set(19, func19); processMap.set(20, func20)
processMap.set(21, func21); processMap.set(23, func23); processMap.set(24, func24)

// 执行并追踪
tokenList.forEach((token, i) => {
  if (!Array.isArray(token) || token.length === 0) return
  const opcode = token[0] as number
  const fn = processMap.get(opcode)
  if (typeof fn === 'function') {
    const args = token.slice(1)
    // 只打印关键指令（非 func8 引用赋值的）
    const funcName = fn === func1 ? 'func1' : fn === func2 ? 'func2' : fn === func3 ? 'func3' :
      fn === func5 ? 'func5' : fn === func6 ? 'func6' : fn === func7 ? 'func7' : fn === func8 ? 'func8' :
      fn === func14 ? 'func14' : fn === func15 ? 'func15' : fn === func17 ? 'func17' :
      fn === func18 ? 'func18' : fn === func19 ? 'func19' : fn === func20 ? 'func20' :
      fn === func21 ? 'func21' : fn === func23 ? 'func23' : fn === func24 ? 'func24' : 'unknown'

    // 对 func8 只打印简略信息
    if (fn === func8) {
      const src = processMap.get(args[1] as number)
      const srcType = typeof src === 'function' ? src.name || 'func' : typeof src === 'string' ? `"${String(src).substring(0, 30)}"` : typeof src
      console.log(`[${i}] ${funcName}(${args.join(',')}) → map[${args[0]}] = ${srcType}`)
    } else {
      console.log(`[${i}] ${funcName}(${args.map(a => JSON.stringify(a)).join(', ')})`)
    }
    try { (fn as any)(...args) } catch (err) {
      console.log(`  ERROR: ${err instanceof Error ? err.message : String(err)}`)
    }
  } else {
    console.log(`[${i}] opcode=${opcode} → SKIP (value: ${typeof fn === 'string' ? `"${String(fn).substring(0, 30)}..."` : String(fn)})`)
  }
})

console.log('\n=== 最终 processMap 状态 ===')
for (const [key, value] of processMap) {
  const type = typeof value
  let display: string
  if (type === 'function') display = 'function'
  else if (type === 'string') display = `"${value.substring(0, 80)}${value.length > 80 ? '...' : ''}" (len=${value.length})`
  else if (type === 'number') display = String(value)
  else if (Array.isArray(value)) display = `Array(${value.length})`
  else if (value instanceof OrderedMap) display = `OrderedMap(${JSON.stringify(value.keys())})`
  else display = String(value)
  console.log(`  map[${key}] = ${display}`)
}

console.log(`\nfunc3 被调用: ${func3Called}`)
console.log(`result: ${result ? `len=${result.length}, prefix=${result.substring(0, 80)}...` : 'null'}`)

// 也用实际的 solveTurnstileToken 验证
const actual = solveTurnstileToken(dx, p)
console.log(`\nsolveTurnstileToken 结果: ${actual ? `len=${actual.length}` : 'null'}`)

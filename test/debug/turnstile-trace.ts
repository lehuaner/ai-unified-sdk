/**
 * turnstile.ts 全指令追踪脚本
 *
 * 打印所有指令并追踪执行过程，定位 t 值生成失败的根因
 */
import { readFileSync } from 'node:fs'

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

console.log('=== 全部指令 ===')
tokenList.forEach((token, i) => {
  console.log(`[${i}] ${JSON.stringify(token)}`)
})

console.log('\n=== 追踪执行 ===')

// 模拟 process_map
const processMap: Map<number, unknown> = new Map()
let result = ''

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

class OrderedMap {
  private _keys: string[] = []
  private _values: Map<string, unknown> = new Map()
  add(key: string, value: unknown): void {
    if (!this._values.has(key)) this._keys.push(key)
    this._values.set(key, value)
  }
  get(key: string): unknown { return this._values.get(key) }
  has(key: string): boolean { return this._values.has(key) }
}

const startTime = Date.now()

// 简化版函数，带日志
const func1 = (e: number, t: number): void => {
  const cur = processMap.get(e)
  const tv = processMap.get(t)
  if (cur !== undefined && tv !== undefined) {
    const r = xorString(turnstileToStr(cur), turnstileToStr(tv))
    processMap.set(e, r)
    console.log(`  func1: map[${e}] = XOR(map[${e}], map[${t}]) = ${String(r).substring(0, 50)}...`)
  } else {
    console.log(`  func1: SKIP map[${e}]=${String(cur)?.substring(0, 20)}, map[${t}]=${String(tv)?.substring(0, 20)}`)
  }
}

const func2 = (e: number, t: unknown): void => {
  processMap.set(e, t)
  console.log(`  func2: map[${e}] = ${JSON.stringify(t)?.substring(0, 60)}`)
}

const func3 = (e: string): void => {
  result = Buffer.from(e, 'utf-8').toString('base64')
  console.log(`  func3: result = base64("${String(e).substring(0, 50)}...") len=${result.length}`)
}

const func5 = (e: number, t: number): void => {
  const current = processMap.get(e)
  const incoming = processMap.get(t)
  if (Array.isArray(current)) {
    processMap.set(e, [...current, incoming])
    console.log(`  func5: map[${e}] = [...map[${e}], map[${t}]]`)
    return
  }
  if (typeof current === 'string' || typeof current === 'number' || typeof incoming === 'string' || typeof incoming === 'number') {
    processMap.set(e, turnstileToStr(current) + turnstileToStr(incoming))
    console.log(`  func5: map[${e}] = str(map[${e}]) + str(map[${t}]) = ${String(processMap.get(e)).substring(0, 50)}...`)
    return
  }
  processMap.set(e, 'NaN')
  console.log(`  func5: map[${e}] = 'NaN'`)
}

const func6 = (e: number, t: number, n: number): void => {
  const tv = processMap.get(t)
  const nv = processMap.get(n)
  if (typeof tv === 'string' && typeof nv === 'string') {
    const value = `${tv}.${nv}`
    processMap.set(e, value === 'window.document.location' ? 'https://chatgpt.com/' : value)
    console.log(`  func6: map[${e}] = "${tv}.${nv}"`)
  } else {
    console.log(`  func6: SKIP map[${t}]=${typeof tv}, map[${n}]=${typeof nv}`)
  }
}

const func7 = (e: number, ...args: number[]): void => {
  const target = processMap.get(e)
  const values = args.map((arg) => processMap.get(arg))
  if (target === 'window.Reflect.set') {
    const [obj, keyName, val] = values
    if (obj instanceof OrderedMap && typeof keyName === 'string') {
      obj.add(keyName, val)
      console.log(`  func7: Reflect.set(obj, "${keyName}", ${String(val)?.substring(0, 30)})`)
    }
  } else if (typeof target === 'function') {
    console.log(`  func7: call map[${e}](${args.join(',')})`)
    ;(target as (...a: unknown[]) => void)(...values)
  } else {
    console.log(`  func7: SKIP target=${String(target)?.substring(0, 30)}`)
  }
}

const func8 = (e: number, t: number): void => {
  processMap.set(e, processMap.get(t))
  console.log(`  func8: map[${e}] = map[${t}] (= ${String(processMap.get(e))?.substring(0, 40)})`)
}

const func14 = (e: number, t: number): void => {
  const tv = processMap.get(t)
  if (typeof tv === 'string') {
    try {
      processMap.set(e, JSON.parse(tv))
      console.log(`  func14: map[${e}] = JSON.parse(map[${t}])`)
    } catch { console.log(`  func14: JSON.parse FAILED`) }
  }
}

const func15 = (e: number, t: number): void => {
  processMap.set(e, JSON.stringify(processMap.get(t)))
  console.log(`  func15: map[${e}] = JSON.stringify(map[${t}])`)
}

const func17 = (e: number, t: number, ...args: number[]): void => {
  const callArgs = args.map((arg) => processMap.get(arg))
  const target = processMap.get(t)
  if (target === 'window.performance.now') {
    const elapsedNs = (Date.now() - startTime) * 1e6 + Math.floor(Math.random() * 1000)
    processMap.set(e, elapsedNs / 1e6)
    console.log(`  func17: map[${e}] = performance.now() = ${processMap.get(e)}`)
  } else if (target === 'window.Object.create') {
    processMap.set(e, new OrderedMap())
    console.log(`  func17: map[${e}] = Object.create() (OrderedMap)`)
  } else if (target === 'window.Object.keys') {
    if (callArgs[0] === 'window.localStorage') {
      processMap.set(e, ['STATSIG_LOCAL_STORAGE_INTERNAL_STORE_V4', 'STATSIG_LOCAL_STORAGE_STABLE_ID', 'client-correlated-secret', 'oai/apps/capExpiresAt', 'oai-did', 'STATSIG_LOCAL_STORAGE_LOGGING_REQUEST', 'UiState.isNavigationCollapsed.1'])
      console.log(`  func17: map[${e}] = Object.keys(localStorage)`)
    }
  } else if (target === 'window.Math.random') {
    processMap.set(e, Math.random())
    console.log(`  func17: map[${e}] = Math.random() = ${processMap.get(e)}`)
  } else if (typeof target === 'function') {
    console.log(`  func17: call map[${t}](${args.join(',')})`)
    processMap.set(e, (target as (...a: unknown[]) => unknown)(...callArgs))
  } else {
    console.log(`  func17: SKIP target=${String(target)?.substring(0, 30)}`)
  }
}

const func18 = (e: number): void => {
  const cur = processMap.get(e)
  if (typeof cur === 'string') {
    try {
      processMap.set(e, Buffer.from(cur, 'base64').toString('utf-8'))
      console.log(`  func18: map[${e}] = base64decode(map[${e}])`)
    } catch { console.log(`  func18: base64decode FAILED`) }
  }
}

const func19 = (e: number): void => {
  const cur = processMap.get(e)
  if (typeof cur === 'string') {
    processMap.set(e, Buffer.from(cur, 'utf-8').toString('base64'))
    console.log(`  func19: map[${e}] = base64encode(map[${e}]) len=${String(processMap.get(e)).length}`)
  } else {
    console.log(`  func19: SKIP map[${e}] is ${typeof cur}`)
  }
}

const func20 = (e: number, t: number, n: number, ...args: number[]): void => {
  if (processMap.get(e) === processMap.get(t)) {
    const target = processMap.get(n)
    if (typeof target === 'function') {
      console.log(`  func20: EQUAL, calling map[${n}]`)
      target(...args.map((arg) => processMap.get(arg)))
    } else { console.log(`  func20: EQUAL but target not function`) }
  } else { console.log(`  func20: NOT EQUAL`) }
}

const func21 = (..._: unknown[]): void => { console.log(`  func21: noop`) }

const func23 = (e: number, t: number, ...args: number[]): void => {
  const target = processMap.get(t)
  if (processMap.get(e) !== undefined && typeof target === 'function') {
    console.log(`  func23: calling map[${t}] with raw args ${JSON.stringify(args)}`)
    ;(target as (...a: unknown[]) => void)(...args)
  } else { console.log(`  func23: SKIP`) }
}

const func24 = (e: number, t: number, n: number): void => {
  const tv = processMap.get(t)
  const nv = processMap.get(n)
  if (typeof tv === 'string' && typeof nv === 'string') {
    processMap.set(e, `${tv}.${nv}`)
    console.log(`  func24: map[${e}] = "${tv}.${nv}"`)
  } else { console.log(`  func24: SKIP`) }
}

// 注册
processMap.set(1, func1)
processMap.set(2, func2)
processMap.set(3, func3)
processMap.set(5, func5)
processMap.set(6, func6)
processMap.set(7, func7)
processMap.set(8, func8)
processMap.set(9, tokenList)
processMap.set(10, 'window')
processMap.set(14, func14)
processMap.set(15, func15)
processMap.set(16, p)
processMap.set(17, func17)
processMap.set(18, func18)
processMap.set(19, func19)
processMap.set(20, func20)
processMap.set(21, func21)
processMap.set(23, func23)
processMap.set(24, func24)

// 执行
tokenList.forEach((token, i) => {
  if (!Array.isArray(token) || token.length === 0) return
  const opcode = token[0] as number
  const fn = processMap.get(opcode)
  if (typeof fn === 'function') {
    console.log(`\n[${i}] opcode=${opcode}, args=${JSON.stringify(token.slice(1))}`)
    try {
      ;(fn as (...a: unknown[]) => void)(...token.slice(1))
    } catch (err) {
      console.log(`  ERROR: ${err instanceof Error ? err.message : String(err)}`)
    }
  } else {
    console.log(`\n[${i}] opcode=${opcode} → NOT A FUNCTION (value: ${String(fn)?.substring(0, 40)})`)
  }
})

console.log(`\n=== 最终结果 ===`)
console.log('result:', result ? `len=${result.length}, prefix=${result.substring(0, 60)}...` : 'null')

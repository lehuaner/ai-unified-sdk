/**
 * Turnstile Token 求解器
 *
 * 移植自 Python examples/chatgpt/2026年6月13日/utils/turnstile.py
 *
 * OpenAI 的 sentinel/req 响应中包含 turnstile.dx 字段（base64 编码的指令序列），
 * 浏览器执行这些指令后生成 "t" 字段值（用于 openai-sentinel-token 头）。
 *
 * 指令格式：token_list = [[opcode, ...args], ...]
 * 指令解码：base64(dx) → XOR(p) → JSON.parse
 *
 * 共 24 种指令类型，对应不同的操作（赋值、XOR、函数调用、base64 编解码等）。
 */

// ── 辅助类型 ──

/** 有序 Map（保持插入顺序），对应 Python 中的 OrderedMap */
class OrderedMap {
  private _keys: string[] = []
  private _values: Map<string, unknown> = new Map()

  add(key: string, value: unknown): void {
    if (!this._values.has(key)) {
      this._keys.push(key)
    }
    this._values.set(key, value)
  }

  get(key: string): unknown {
    return this._values.get(key)
  }

  has(key: string): boolean {
    return this._values.has(key)
  }
}

// ── 工具函数 ──

/** 将任意值转换为 turnstile 字符串表示 */
function turnstileToStr(value: unknown): string {
  if (value === null || value === undefined) {
    return 'undefined'
  }
  if (typeof value === 'number') {
    return String(value)
  }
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
  if (Array.isArray(value) && value.every((item) => typeof item === 'string')) {
    return value.join(',')
  }
  return String(value)
}

/** XOR 字符串（key 循环使用） */
function xorString(text: string, key: string): string {
  if (!key) {
    return text
  }
  let result = ''
  for (let i = 0; i < text.length; i++) {
    result += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length))
  }
  return result
}

// ── 主求解函数 ──

/**
 * 求解 turnstile token（生成 sentinel-token 的 "t" 字段值）。
 *
 * @param dx base64 编码的指令序列（来自 sentinel/req 响应的 turnstile.dx）
 * @param p PoW 计算后的 p 值（gAAAAAB...~S 格式），作为 XOR 解密的 key
 * @returns 生成的 t 值（base64 字符串），失败返回 null
 */
export function solveTurnstileToken(dx: string, p: string): string | null {
  // 1. 解码并解密指令序列
  let tokenList: unknown[]
  try {
    const decoded = Buffer.from(dx, 'base64').toString('utf-8')
    const decrypted = xorString(decoded, p)
    tokenList = JSON.parse(decrypted)
    if (!Array.isArray(tokenList)) {
      return null
    }
  } catch {
    return null
  }

  // 2. 初始化执行环境
  const processMap: Map<number, unknown> = new Map()
  const startTime = Date.now()
  let result = ''

  // 3. 定义指令处理函数
  type Args = number[]

  // 指令 1: process_map[e] = XOR(process_map[e], process_map[t])
  const func1 = (e: number, t: number): void => {
    const cur = processMap.get(e)
    const tv = processMap.get(t)
    if (cur !== undefined && tv !== undefined) {
      processMap.set(e, xorString(turnstileToStr(cur), turnstileToStr(tv)))
    }
  }

  // 指令 2: process_map[e] = t (直接赋值)
  const func2 = (e: number, t: unknown): void => {
    processMap.set(e, t)
  }

  // 指令 3: 输出结果（base64 编码）
  const func3 = (e: string): void => {
    result = Buffer.from(e, 'utf-8').toString('base64')
  }

  // 指令 5: 拼接 process_map[e] 和 process_map[t]
  const func5 = (e: number, t: number): void => {
    const current = processMap.get(e)
    const incoming = processMap.get(t)
    if (Array.isArray(current)) {
      processMap.set(e, [...current, incoming])
      return
    }
    if (
      typeof current === 'string' || typeof current === 'number' ||
      typeof incoming === 'string' || typeof incoming === 'number'
    ) {
      processMap.set(e, turnstileToStr(current) + turnstileToStr(incoming))
      return
    }
    processMap.set(e, 'NaN')
  }

  // 指令 6: 拼接为 "t.n" 形式
  const func6 = (e: number, t: number, n: number): void => {
    const tv = processMap.get(t)
    const nv = processMap.get(n)
    if (typeof tv === 'string' && typeof nv === 'string') {
      const value = `${tv}.${nv}`
      processMap.set(e, value === 'window.document.location' ? 'https://chatgpt.com/' : value)
    }
  }

  // 指令 7: 函数调用（支持 Reflect.set 和普通函数）
  const func7 = (e: number, ...args: Args): void => {
    const target = processMap.get(e)
    const values = args.map((arg) => processMap.get(arg))
    if (target === 'window.Reflect.set') {
      const [obj, keyName, val] = values
      if (obj instanceof OrderedMap && typeof keyName === 'string') {
        obj.add(keyName, val)
      }
    } else if (typeof target === 'function') {
      ;(target as (...a: unknown[]) => void)(...values)
    }
  }

  // 指令 8: process_map[e] = process_map[t] (引用赋值)
  const func8 = (e: number, t: number): void => {
    processMap.set(e, processMap.get(t))
  }

  // 指令 14: JSON.parse(process_map[t])
  const func14 = (e: number, t: number): void => {
    const tv = processMap.get(t)
    if (typeof tv === 'string') {
      try {
        processMap.set(e, JSON.parse(tv))
      } catch {
        // 解析失败保持不变
      }
    }
  }

  // 指令 15: JSON.stringify(process_map[t]) — 注意 None/undefined → "null"
  const func15 = (e: number, t: number): void => {
    const v = processMap.get(t)
    processMap.set(e, v === undefined ? 'null' : JSON.stringify(v))
  }

  // 指令 17: 函数调用（带返回值）
  const func17 = (e: number, t: number, ...args: Args): void => {
    const callArgs = args.map((arg) => processMap.get(arg))
    const target = processMap.get(t)
    if (target === 'window.performance.now') {
      const elapsedNs = (Date.now() - startTime) * 1e6 + Math.floor(Math.random() * 1000)
      processMap.set(e, elapsedNs / 1e6)
    } else if (target === 'window.Object.create') {
      processMap.set(e, new OrderedMap())
    } else if (target === 'window.Object.keys') {
      if (callArgs[0] === 'window.localStorage') {
        processMap.set(e, [
          'STATSIG_LOCAL_STORAGE_INTERNAL_STORE_V4',
          'STATSIG_LOCAL_STORAGE_STABLE_ID',
          'client-correlated-secret',
          'oai/apps/capExpiresAt',
          'oai-did',
          'STATSIG_LOCAL_STORAGE_LOGGING_REQUEST',
          'UiState.isNavigationCollapsed.1',
        ])
      }
    } else if (target === 'window.Math.random') {
      processMap.set(e, Math.random())
    } else if (typeof target === 'function') {
      processMap.set(e, (target as (...a: unknown[]) => unknown)(...callArgs))
    }
  }

  // 指令 18: base64 解码 — Python 先调用 _turnstile_to_str 转换值
  const func18 = (e: number): void => {
    const cur = processMap.get(e)
    const s = turnstileToStr(cur)
    try {
      processMap.set(e, Buffer.from(s, 'base64').toString('utf-8'))
    } catch {
      // 解码失败保持不变
    }
  }

  // 指令 19: base64 编码 — Python 先调用 _turnstile_to_str 转换值
  const func19 = (e: number): void => {
    const cur = processMap.get(e)
    const s = turnstileToStr(cur)
    processMap.set(e, Buffer.from(s, 'utf-8').toString('base64'))
  }

  // 指令 20: 条件相等判断后调用函数
  const func20 = (e: number, t: number, n: number, ...args: Args): void => {
    if (processMap.get(e) === processMap.get(t)) {
      const target = processMap.get(n)
      if (typeof target === 'function') {
        target(...args.map((arg) => processMap.get(arg)))
      }
    }
  }

  // 指令 21: 空操作
  const func21 = (..._: unknown[]): void => {
    return
  }

  // 指令 23: 条件函数调用（process_map[e] 非空时调用 process_map[t]）
  // 注意：与 func7/func17/func20 不同，func23 传递原始参数（slot 索引），不解引用为值
  const func23 = (e: number, t: number, ...args: Args): void => {
    const target = processMap.get(t)
    if (processMap.get(e) !== undefined && typeof target === 'function') {
      ;(target as (...a: unknown[]) => void)(...args)
    }
  }

  // 指令 24: 拼接为 "t.n" 形式（同指令 6 但不带 location 特殊处理）
  const func24 = (e: number, t: number, n: number): void => {
    const tv = processMap.get(t)
    const nv = processMap.get(n)
    if (typeof tv === 'string' && typeof nv === 'string') {
      processMap.set(e, `${tv}.${nv}`)
    }
  }

  // 注册指令处理函数到 process_map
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

  // 4. 执行指令序列（支持多层级嵌套）
  // 外层指令序列执行后，可能将下一级指令序列写入 map[9]，需要循环执行直到
  // func3 被调用（result 被赋值）或 map[9] 不再是新的指令序列。
  let currentTokens: unknown[] = tokenList
  const MAX_LEVELS = 10

  for (let level = 0; level < MAX_LEVELS; level++) {
    for (const token of currentTokens) {
      if (!Array.isArray(token) || token.length === 0) {
        continue
      }
      const opcode = token[0] as number
      const fn = processMap.get(opcode)
      if (typeof fn === 'function') {
        try {
          ;(fn as (...a: unknown[]) => void)(...token.slice(1))
        } catch {
          // 单条指令执行失败不影响整体
          continue
        }
      }
    }

    if (result) {
      return result
    }

    // 检查 map[9] 是否包含下一级指令序列
    const nextTokens = processMap.get(9)
    if (Array.isArray(nextTokens) && nextTokens !== currentTokens) {
      const isInstructionSeq =
        nextTokens.length > 0 &&
        nextTokens.every((t) => Array.isArray(t) && typeof t[0] === 'number')
      if (isInstructionSeq) {
        currentTokens = nextTokens as unknown[]
        continue
      }
    }

    break
  }

  return result || null
}

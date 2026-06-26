/**
 * 全局类型声明
 *
 * 补充 Node.js 环境下 fetch API 类型的缺失：
 * - Headers.entries()/keys()/values(): 运行时可用但 TypeScript 类型定义未包含
 * - RequestInit.dispatcher: undici 扩展的代理调度器属性
 */

// Headers 迭代方法（运行时可用，TS 类型缺失）
interface Headers {
  entries(): IterableIterator<[string, string]>
  keys(): IterableIterator<string>
  values(): IterableIterator<string>
}

// undici 扩展：允许在 RequestInit 中指定 dispatcher（代理调度器）
interface RequestInit {
  dispatcher?: unknown
}

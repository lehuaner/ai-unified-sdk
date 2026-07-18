/**
 * 代理 fetch 工具
 *
 * 为使用 raw fetch() 的组件提供简洁的代理支持。
 * 不使用全局 setGlobalDispatcher，而是每次请求创建 ProxyAgent 作为 dispatcher。
 *
 * 用法:
 *   const fetcher = await createProxyFetch('http://127.0.0.1:7890')
 *   const res = await fetcher(url, init)
 *
 * 无需代理时直接使用全局 fetch 即可。
 */

/**
 * 创建带代理的 fetch 函数
 *
 * 内部使用 undici 的 ProxyAgent，通过 dispatcher 选项注入 fetch 请求。
 * 每个 fetcher 函数独立持有 ProxyAgent 实例，互不干扰。
 */
export async function createProxyFetch(proxyUrl: string): Promise<typeof fetch> {
  const { ProxyAgent } = await import('undici')
  const agent = new ProxyAgent(proxyUrl)

  return async (input: string | URL | Request, init?: RequestInit): Promise<Response> => {
    return fetch(input, { ...init, dispatcher: agent as any })
  }
}

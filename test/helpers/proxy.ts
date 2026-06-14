/**
 * 代理辅助
 *
 * 为集成测试的 fetch 请求设置全局代理。
 * 支持 HTTP/HTTPS 代理，默认连接 127.0.0.1:7897。
 */

let proxySet = false

/** 设置全局代理（只需调用一次） */
export async function setupProxy(proxyUrl?: string): Promise<void> {
  if (proxySet) return
  const proxy = proxyUrl || process.env.TEST_PROXY || 'http://127.0.0.1:7897'
  try {
    const { ProxyAgent, setGlobalDispatcher } = await import('undici')
    const dispatcher = new ProxyAgent(proxy)
    setGlobalDispatcher(dispatcher)
    proxySet = true
  } catch {
    console.warn(`[代理] 无法设置代理 ${proxy}，undici 可能不可用。直接连接。`)
  }
}

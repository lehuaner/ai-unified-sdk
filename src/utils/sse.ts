/** SSE 事件 */
export interface SSEEvent {
  event?: string
  data: string
  id?: string
  retry?: number
}

/** 解析 SSE 流文本 */
export async function* parseSSEStream(
  stream: AsyncIterable<Uint8Array>,
): AsyncGenerator<SSEEvent> {
  const decoder = new TextDecoder()
  let buffer = ''
  let currentEvent: Partial<SSEEvent> = {}

  for await (const chunk of stream) {
    buffer += decoder.decode(chunk, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() ?? ''

    for (const line of lines) {
      if (line === '') {
        if (currentEvent.data !== undefined) {
          yield { event: currentEvent.event, data: currentEvent.data, id: currentEvent.id, retry: currentEvent.retry }
        }
        currentEvent = {}
        continue
      }
      if (line.startsWith(':')) continue
      const colonIndex = line.indexOf(':')
      if (colonIndex === -1) continue
      const field = line.slice(0, colonIndex)
      const value = line.slice(colonIndex + 1).replace(/^ /, '')
      switch (field) {
        case 'event': currentEvent.event = value; break
        case 'data': currentEvent.data = (currentEvent.data ?? '') + (currentEvent.data ? '\n' : '') + value; break
        case 'id': currentEvent.id = value; break
        case 'retry': currentEvent.retry = Number(value) || undefined; break
      }
    }
  }
  if (buffer.trim()) {
    const data = buffer.replace(/^data:\s*/, '')
    if (data && data !== '[DONE]') {
      yield { data }
    }
  }
}

/** 从 SSE 文本中提取 JSON 载荷 */
export function* iterSSEPayloads(text: string): Generator<string> {
  const lines = text.split('\n')
  let current = ''
  for (const line of lines) {
    if (line.startsWith('data:')) {
      const payload = line.slice(5).trim()
      if (payload === '[DONE]') return
      current += payload
    } else if (line === '' && current) {
      yield current
      current = ''
    }
  }
  if (current) yield current
}

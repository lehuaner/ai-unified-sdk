/** SSE 事件 */
export interface SSEEvent {
  event?: string
  data: string
  id?: string
  retry?: number
}

/** 解析 SSE 流文本（兼容 \n 和 \r\n 行尾，正确刷新尾部事件） */
export async function* parseSSEStream(
  stream: AsyncIterable<Uint8Array>,
): AsyncGenerator<SSEEvent> {
  const decoder = new TextDecoder()
  let buffer = ''
  let currentEvent: Partial<SSEEvent> = {}

  /** 处理单行：返回待派发的事件（或 null） */
  const processLine = (rawLine: string): SSEEvent | null => {
    // 兼容 \r\n 行尾：去除行尾 \r
    const line = rawLine.endsWith('\r') ? rawLine.slice(0, -1) : rawLine

    if (line === '') {
      // 空行 → 派发当前事件
      if (currentEvent.data !== undefined) {
        const evt: SSEEvent = {
          event: currentEvent.event,
          data: currentEvent.data,
          id: currentEvent.id,
          retry: currentEvent.retry,
        }
        currentEvent = {}
        return evt
      }
      currentEvent = {}
      return null
    }
    // 注释行（以 : 开头）忽略
    if (line.startsWith(':')) return null
    const colonIndex = line.indexOf(':')
    if (colonIndex === -1) return null
    const field = line.slice(0, colonIndex)
    const value = line.slice(colonIndex + 1).replace(/^ /, '')
    switch (field) {
      case 'event': currentEvent.event = value; break
      case 'data': currentEvent.data = (currentEvent.data ?? '') + (currentEvent.data ? '\n' : '') + value; break
      case 'id': currentEvent.id = value; break
      case 'retry': currentEvent.retry = Number(value) || undefined; break
    }
    return null
  }

  for await (const chunk of stream) {
    buffer += decoder.decode(chunk, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() ?? ''
    for (const line of lines) {
      const evt = processLine(line)
      if (evt) yield evt
    }
  }

  // Finalize TextDecoder，刷新内部残留字节
  buffer += decoder.decode()

  // 处理尾部 buffer 中的最后一条不完整行
  if (buffer) {
    const evt = processLine(buffer)
    if (evt) yield evt
  }

  // 流结束时若仍有未派发的事件（无尾部空行），补发
  if (currentEvent.data !== undefined) {
    yield {
      event: currentEvent.event,
      data: currentEvent.data,
      id: currentEvent.id,
      retry: currentEvent.retry,
    }
  }
}

/** 从 SSE 文本中提取 JSON 载荷（兼容 \r\n 行尾） */
export function* iterSSEPayloads(text: string): Generator<string> {
  const lines = text.split('\n')
  let current = ''
  for (const rawLine of lines) {
    const line = rawLine.endsWith('\r') ? rawLine.slice(0, -1) : rawLine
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

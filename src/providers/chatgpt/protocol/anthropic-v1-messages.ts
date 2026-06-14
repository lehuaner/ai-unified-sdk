import type { ChatGPTApiClient } from '../api.js'
import type { ChatMessage, TextDeltaEvent } from '../../../capabilities/index.js'
import { streamChatCompletion } from './openai-v1-chat-complete.js'

/** Anthropic 工具定义 */
export interface AnthropicTool {
  name?: string
  description?: string
  input_schema?: Record<string, unknown>
  parameters?: Record<string, unknown>
  function?: { name?: string; description?: string; input_schema?: Record<string, unknown>; parameters?: Record<string, unknown> }
}

/** Anthropic 内容块 */
export type AnthropicContentBlock =
  | { type: 'text'; text: string }
  | { type: 'tool_use'; id: string; name: string; input: Record<string, unknown> }

/** Anthropic 消息响应 */
export interface AnthropicMessageResponse {
  id: string
  type: 'message'
  role: 'assistant'
  model: string
  content: AnthropicContentBlock[]
  stop_reason: 'end_turn' | 'tool_use' | 'max_tokens' | null
  stop_sequence: string | null
  usage: { input_tokens: number; output_tokens: number }
}

/** Anthropic SSE 事件 */
export type AnthropicSSEEvent =
  | { type: 'message_start'; message: Partial<AnthropicMessageResponse> }
  | { type: 'content_block_start'; index: number; content_block: Partial<AnthropicContentBlock> }
  | { type: 'content_block_delta'; index: number; delta: { type: string; text?: string; partial_json?: string } }
  | { type: 'content_block_stop'; index: number }
  | { type: 'message_delta'; delta: { stop_reason: string | null; stop_sequence: string | null }; usage: { output_tokens: number } }
  | { type: 'message_stop'; created?: number }

/** 构建工具调用系统提示 */
export function buildToolPrompt(tools: unknown): string {
  if (!Array.isArray(tools) || tools.length === 0) return ''
  const blocks: string[] = []
  for (const tool of tools) {
    if (typeof tool !== 'object' || tool === null) continue
    const t = tool as AnthropicTool
    const fn = t.function ?? {}
    const name = t.name ?? fn.name ?? ''
    const desc = t.description ?? fn.description ?? ''
    const schema = t.input_schema ?? t.parameters ?? fn.input_schema ?? fn.parameters ?? {}
    if (name) {
      blocks.push(`Tool: ${name}\nDescription: ${desc}\nParameters: ${JSON.stringify(schema)}`)
    }
  }
  if (blocks.length === 0) return ''
  return 'Available tools:\n' + blocks.join('\n') + '\n\nTool use rules:\n- If the user asks to list/read/search files, inspect project state, run a command, or answer from local code, you MUST call a suitable tool first.\n- To call tools, output ONLY XML and no prose/markdown:\n<tool_calls>\n<tool_name>TOOL_NAME</tool_name><parameters><PARAM><![CDATA[value]]></PARAM></parameters>\n</tool_calls>\n- Put parameters under <parameters> using the exact schema names.'
}

/** 合并系统提示 */
export function mergeSystem(system: unknown, extra: string): unknown {
  if (!extra) return system
  if (typeof system === 'string' && system.trim()) {
    return `${system.trim()}\n\n${extra}`
  }
  if (Array.isArray(system)) {
    return [...system, { type: 'text', text: extra }]
  }
  return extra
}

/** 预处理 Anthropic 消息列表，将 tool_use/tool_result 转换为 XML */
export function preprocessMessages(messages: unknown[]): unknown[] {
  return messages.map(msg => {
    if (typeof msg !== 'object' || msg === null) return msg
    const item = { ...(msg as Record<string, unknown>) }
    const content = item.content
    if (typeof content === 'string') {
      // 保持不变
    } else if (Array.isArray(content)) {
      item.content = content.map(block => {
        if (typeof block !== 'object' || block === null) return block
        const b = block as Record<string, unknown>
        if (b.type === 'tool_use') {
          return { type: 'text', text: `<tool_calls>\n<tool_name>${b.name ?? ''}</tool_name><parameters>${JSON.stringify(b.input ?? {}, undefined, 2)}</parameters>\n</tool_calls>` }
        }
        if (b.type === 'tool_result') {
          return { type: 'text', text: `Tool result ${b.tool_use_id ?? ''}: ${typeof b.content === 'string' ? b.content : JSON.stringify(b.content)}` }
        }
        return block
      })
    }
    return item
  })
}

/** 从文本中解析工具调用 */
export function parseToolCalls(text: string): Array<{ name: string; args: Record<string, unknown> }> {
  // 去除代码块
  const cleaned = text.replace(/```[\s\S]*?```/g, '').trim()
  const result: Array<{ name: string; args: Record<string, unknown> }> = []

  // 匹配 <tool_call...>...</tool_call_> 或 <function_call>...</function_call> 或 <invoke>...</invoke>
  const blockRe = /<(?:tool_call|function_call|invoke)\b[^>]*>([\s\S]*?)<\/(?:tool_call|function_call|invoke)>/gi
  let match: RegExpExecArray | null
  while ((match = blockRe.exec(cleaned)) !== null) {
    const block = match[1] ?? ''
    const name = xmlValue(block, 'tool_name') || xmlValue(block, 'name') || xmlValue(block, 'function')
    const paramsStr = xmlValue(block, 'parameters') || xmlValue(block, 'input') || xmlValue(block, 'arguments') || '{}'
    if (name) {
      result.push({ name, args: parseToolParams(paramsStr) })
    }
  }

  // 匹配 <tool_calls>...</tool_calls> 包裹的多个调用
  const callsRe = /<tool_calls\b[^>]*>([\s\S]*?)<\/tool_calls>/gi
  while ((match = callsRe.exec(cleaned)) !== null) {
    const block = match[1] ?? ''
    const name = xmlValue(block, 'tool_name') || xmlValue(block, 'name')
    const paramsStr = xmlValue(block, 'parameters') || xmlValue(block, 'input') || '{}'
    if (name) {
      result.push({ name, args: parseToolParams(paramsStr) })
    }
  }

  return result
}

/** 去除文本中的工具调用 XML 标记 */
export function stripToolMarkup(text: string): string {
  return text
    .replace(/<tool_calls\b[^>]*>[\s\S]*?<\/tool_calls>/gi, '')
    .replace(/<tool_call\b[^>]*>[\s\S]*?<\/tool_call>/gi, '')
    .replace(/<function_call\b[^>]*>[\s\S]*?<\/function_call>/gi, '')
    .replace(/<invoke\b[^>]*>[\s\S]*?<\/invoke>/gi, '')
    .trim()
}

/** 提取可流式传输的文本（工具标记之前的部分） */
export function streamableText(text: string): string {
  const match = text.search(/<(?:tool_calls|tool_call|function_call|invoke)\b/i)
  return match >= 0 ? text.slice(0, match).trim() : text
}

/** 构造内容块列表 */
export function contentBlocks(text: string, tools?: unknown[]): [AnthropicContentBlock[], string] {
  const calls = Array.isArray(tools) && tools.length > 0 ? parseToolCalls(text) : []
  const cleanText = stripToolMarkup(text)
  if (calls.length > 0) {
    const content: AnthropicContentBlock[] = []
    if (cleanText) content.push({ type: 'text', text: cleanText })
    for (const call of calls) {
      content.push({ type: 'tool_use', id: `toolu_${crypto.randomUUID()}`, name: call.name, input: call.args })
    }
    return [content, 'tool_use']
  }
  return [[{ type: 'text', text: cleanText }], 'end_turn']
}

/** 构造 Anthropic 非流式消息响应 */
export function messageResponse(
  model: string,
  text: string,
  inputTokens: number,
  outputTokens: number,
  tools?: unknown[],
): AnthropicMessageResponse {
  const [content, stopReason] = contentBlocks(text, tools)
  return {
    id: `msg_${crypto.randomUUID()}`,
    type: 'message',
    role: 'assistant',
    model,
    content,
    stop_reason: stopReason as AnthropicMessageResponse['stop_reason'],
    stop_sequence: null,
    usage: { input_tokens: inputTokens, output_tokens: outputTokens },
  }
}

/** Anthropic Messages 兼容流式接口（含工具调用支持） */
export async function* streamAnthropicMessages(
  api: ChatGPTApiClient,
  messages: ChatMessage[],
  model: string = 'auto',
  systemPrompt?: string,
  tools?: unknown[],
): AsyncIterable<TextDeltaEvent> {
  const toolPrompt = buildToolPrompt(tools)
  const mergedSystem = mergeSystem(systemPrompt, toolPrompt)
  const allMessages = mergedSystem
    ? [{ role: 'system' as const, content: typeof mergedSystem === 'string' ? mergedSystem : JSON.stringify(mergedSystem) }, ...messages]
    : messages
  yield* streamChatCompletion(api, allMessages, model)
}

/** Anthropic Messages 兼容流式事件接口（生成 Anthropic SSE 事件） */
export async function* streamAnthropicSSEEvents(
  api: ChatGPTApiClient,
  messages: ChatMessage[],
  model: string = 'auto',
  systemPrompt?: string,
  tools?: unknown[],
  inputTokens: number = 0,
): AsyncIterable<AnthropicSSEEvent> {
  const messageId = `msg_${crypto.randomUUID()}`
  const created = Math.floor(Date.now() / 1000)
  const toolMode = Array.isArray(tools) && tools.length > 0
  let currentText = ''
  let streamedText = ''
  let toolStarted = false
  let textOpen = false

  yield {
    type: 'message_start',
    message: {
      id: messageId,
      type: 'message',
      role: 'assistant',
      model,
      content: [],
      stop_reason: null,
      stop_sequence: null,
      usage: { input_tokens: inputTokens, output_tokens: 0 },
    },
  }

  if (!toolMode) {
    textOpen = true
    yield { type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } }
  }

  for await (const chunk of streamAnthropicMessages(api, messages, model, systemPrompt, tools)) {
    if (chunk.delta) {
      currentText += chunk.delta
      if (!toolStarted) {
        const visibleText = toolMode ? streamableText(currentText) : currentText
        if (visibleText.startsWith(streamedText)) {
          const delta = visibleText.slice(streamedText.length)
          if (delta) {
            if (!textOpen) {
              textOpen = true
              yield { type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } }
            }
            streamedText = visibleText
            yield { type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: delta } }
          }
          toolStarted = toolMode && visibleText !== currentText
        }
      }
    }
    if (chunk.finishReason) {
      const [content, stopReason] = contentBlocks(currentText, tools)
      if (textOpen) {
        yield { type: 'content_block_stop', index: 0 }
      }
      if (stopReason === 'tool_use') {
        let startIndex = textOpen ? 1 : 0
        if (content.length > 0 && content[0].type === 'text') {
          const remaining = content[0].text.slice(streamedText.length)
          if (remaining) {
            if (!textOpen) {
              yield { type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } }
            }
            yield { type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: remaining } }
            if (!textOpen) {
              yield { type: 'content_block_stop', index: 0 }
            }
          }
          startIndex = 1
        }
        // 流式输出工具调用块
        for (let offset = 0; offset < content.length; offset++) {
          const block = content[offset]
          if (block.type === 'text' && offset < (textOpen ? 1 : 0)) continue
          const index = startIndex + offset - (textOpen ? 1 : 0)
          if (block.type === 'tool_use') {
            yield {
              type: 'content_block_start',
              index,
              content_block: { type: 'tool_use', id: block.id, name: block.name, input: {} },
            }
            yield {
              type: 'content_block_delta',
              index,
              delta: { type: 'input_json_delta', partial_json: JSON.stringify(block.input) },
            }
            yield { type: 'content_block_stop', index }
          } else if (block.type === 'text' && offset >= (textOpen ? 1 : 0)) {
            yield { type: 'content_block_start', index, content_block: { type: 'text', text: '' } }
            yield { type: 'content_block_delta', index, delta: { type: 'text_delta', text: block.text } }
            yield { type: 'content_block_stop', index }
          }
        }
      }
      yield {
        type: 'message_delta',
        delta: { stop_reason: stopReason, stop_sequence: null },
        usage: { output_tokens: Math.ceil(currentText.length / 4) },
      }
      break
    }
  }

  yield { type: 'message_stop', created }
}

// ---- 内部工具函数 ----

/** 从 XML 文本中提取指定标签的值 */
function xmlValue(text: string, tag: string): string {
  const re = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i')
  const match = re.exec(text)
  if (!match) return ''
  let value = match[1]!.trim()
  // 处理 CDATA
  const cdataRe = /^<!\[CDATA\[([\s\S]*?)]]>$/
  const cdataMatch = cdataRe.exec(value)
  if (cdataMatch) value = cdataMatch[1]!
  return decodeHTMLEntities(value).trim()
}

/** 解码 HTML 实体 */
function decodeHTMLEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
}

/** 解析工具参数 */
function parseToolParams(raw: string): Record<string, unknown> {
  const trimmed = raw.trim()
  try {
    const parsed = JSON.parse(trimmed)
    return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed) ? parsed as Record<string, unknown> : {}
  } catch {
    // 回退到 XML 参数解析
    const result: Record<string, unknown> = {}
    const paramRe = /<([\w.-]+)\b[^>]*>([\\s\\S]*?)<\/\1>/g
    let m: RegExpExecArray | null
    while ((m = paramRe.exec(trimmed)) !== null) {
      const key = m[1]!
      const val = m[2]!.trim()
      result[key] = parseToolValue(val)
    }
    return result
  }
}

/** 解析单个工具参数值 */
function parseToolValue(raw: string): unknown {
  const value = xmlValue(`<x>${raw}</x>`, 'x') || raw.trim()
  try {
    return JSON.parse(value)
  } catch {
    return value
  }
}

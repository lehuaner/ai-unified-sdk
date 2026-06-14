/** ChatGPT Provider 正则表达式常量 */

/** conversation_id 提取 */
export const CONVERSATION_ID_RE = /"conversation_id"\s*:\s*"([^"]+)"/

/** file-service:// ID 提取 */
export const FILE_SERVICE_ID_RE = /file-service:\/\/([A-Za-z0-9_-]+)/

/** 真正的图片文件 ID（file_00000000 + 24位十六进制） */
export const REAL_IMAGE_FILE_ID_RE = /\bfile_00000000[a-f0-9]{24}\b/

/** 通用文件 ID */
export const FILE_ID_RE = /\b(file[-_](?!service\b)[A-Za-z0-9_-]+)\b/

/** sediment:// ID 提取 */
export const SEDIMENT_ID_RE = /sediment:\/\/([A-Za-z0-9_-]+)/

/** 可编辑资源指针 */
export const EDITABLE_ASSET_POINTER_RE = /(?:file-service|sediment):\/\/([A-Za-z0-9_-]+)/

/** PSD 导出路径 */
export const EDITABLE_PSD_EXPORT_FILE_RE = /(?:sandbox:)?(\/mnt\/data\/[^\s"')\]]+\.(?:psd|zip))/i

/** PPT 导出路径 */
export const EDITABLE_PPT_EXPORT_FILE_RE = /(?:sandbox:)?(\/mnt\/data\/[^\s"')\]]+\.(?:pptx?|zip))/i

/** referenced_image_ids 检测 */
export const REFERENCED_IMAGE_IDS_RE = /"referenced_image_ids"\s*:\s*\[([^\]]+)\]/

/** 工具参数 JSON 检测 */
export const TOOL_PARAMS_JSON_RE = /\{\s*"size"\s*:\s*"\d+x\d+"\s*,\s*"n"\s*:\s*\d+\s*\}/

/** 搜索 URL 提取 */
export const SEARCH_URL_RE = /https?:\/\/[^\s"'<>）)\]}]+/

/** 内容政策违规检测 */
export function isContentPolicyError(message: string): boolean {
  if (!message) return false
  const lower = message.toLowerCase()
  const keywords = [
    '内容政策', '防护限制', '违反', 'moderation', 'policy', 'blocked',
    '不能生成', '无法生成', '不能帮助', '无法帮助',
    '裸体', '裸露', '色情', '性内容', '未成年',
    '抱歉，我不能', '不被允许', '抱歉，这个请求',
    'cannot generate', 'cannot help', 'cannot create', 'not able to generate',
    'sexually explicit', 'sexual content', 'explicit content', 'inappropriate content',
    'nudity', 'sexualize', 'sexualized', 'safe and respectful',
  ]
  return keywords.some(kw => lower.includes(kw))
}

/** 检测模型是否返回文本描述而非图片 */
export function isModelTextReplyInsteadOfImage(message: string): boolean {
  if (!message) return false
  if (REFERENCED_IMAGE_IDS_RE.test(message)) return true
  if (TOOL_PARAMS_JSON_RE.test(message)) return true
  return false
}

/** 检测 token 失效错误 */
export function isTokenInvalidError(message: string): boolean {
  const text = message.toLowerCase()
  return (
    text.includes('token_invalidated') ||
    text.includes('token_revoked') ||
    text.includes('authentication token has been invalidated') ||
    text.includes('invalidated oauth token')
  )
}

/** 检测 TLS 连接错误 */
export function isTlsConnectionError(message: string): boolean {
  const text = message.toLowerCase()
  return (
    text.includes('curl: (35)') ||
    text.includes('tls connect error') ||
    text.includes('openssl_internal') ||
    text.includes('ssl: wrong_version_number') ||
    text.includes('ssl: certificate_verify_failed') ||
    text.includes('connection aborted') ||
    text.includes('remote disconnected') ||
    text.includes('connection reset by peer')
  )
}

/** 检测连接超时错误 */
export function isConnectionTimeoutError(message: string): boolean {
  const text = message.toLowerCase()
  return (
    text.includes('curl: (28)') ||
    text.includes('operation timed out') ||
    text.includes('connection timed out') ||
    text.includes('read timed out') ||
    text.includes('connect timeout')
  )
}

/** 检测 HTTP/2 协议错误 */
export function isHttp2ProtocolError(message: string): boolean {
  const text = message.toLowerCase()
  return (
    text.includes('curl: (92)') ||
    text.includes('protocol_error') ||
    text.includes('http/2 stream')
  )
}

/** 判断是否为支持的图片模型 */
export function isSupportedImageModel(model: string): boolean {
  const imageModels = ['gpt-image-2', 'codex-gpt-image-2', 'auto']
  return imageModels.includes(model)
}

/** 判断是否为 codex 图片模型 */
export function isCodexImageModel(model: string): boolean {
  return model === 'codex-gpt-image-2'
}

/** 拆分图片模型前缀 */
export function splitImageModel(model: string): [string, string] {
  const parts = model.split(':')
  if (parts.length >= 2) return [parts[0], parts.slice(1).join(':')]
  return ['', model]
}

/** 从 SSE payload 提取 conversation_id */
export function extractConversationId(payload: string): string {
  const match = CONVERSATION_ID_RE.exec(payload)
  return match?.[1] ?? ''
}

/** 从 SSE payload 提取 file IDs */
export function extractFileIds(payload: string): string[] {
  const ids: string[] = []
  for (const match of payload.matchAll(new RegExp(FILE_SERVICE_ID_RE.source, 'g'))) {
    if (match[1] && !ids.includes(match[1])) ids.push(match[1])
  }
  for (const match of payload.matchAll(new RegExp(REAL_IMAGE_FILE_ID_RE.source, 'g'))) {
    if (match[0] && !ids.includes(match[0])) ids.push(match[0])
  }
  return ids
}

/** 从 SSE payload 提取 sediment IDs */
export function extractSedimentIds(payload: string): string[] {
  const ids: string[] = []
  for (const match of payload.matchAll(new RegExp(SEDIMENT_ID_RE.source, 'g'))) {
    if (match[1] && !ids.includes(match[1])) ids.push(match[1])
  }
  return ids
}

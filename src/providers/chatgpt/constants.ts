/** ChatGPT Provider 常量定义 */

/** ChatGPT Web 基础 URL */
export const BASE_URL = 'https://chatgpt.com'

/** Auth0 / OAuth Token 端点（用于 OTP/密码登录流程的 token 交换与刷新） */
export const AUTH0_TOKEN_URL = 'https://auth0.openai.com/oauth/token'

/** Auth0 / OAuth authorize 端点 */
export const AUTH0_AUTHORIZE_URL = 'https://auth0.openai.com/authorize'

/**
 * Auth0 公共 client_id（用于 OTP/密码登录的 token 交换与刷新）。
 *
 * 注意：与浏览器注册流程使用的 `app_X8zY6vW2pQ9tR3dE7nK1jL5gH`（定义在 auth-base.ts 的 PLATFORM_OAUTH_CLIENT_ID）不同，
 * 后者是 ChatGPT Web 应用的 OAuth client_id，走 NextAuth 流程；此处用于直接调用 Auth0 /oauth/token 端点。
 */
export const AUTH0_CLIENT_ID = 'DRivsnm2Mu42T3KOpqdtwB3NYviHYzwD'

// ---- 超时分层常量（毫秒） ----

/** SDK 全局默认请求超时（30秒） */
export const DEFAULT_TIMEOUT_MS = 30000

/** 短请求超时（15秒）— 账号信息、模型列表等轻量 API */
export const SHORT_TIMEOUT_MS = 15000

/** 普通请求超时（30秒）— bootstrap、chat-requirements 等 */
export const NORMAL_TIMEOUT_MS = 30000

/** 长请求超时（60秒）— 文件上传、prepare 对话等 */
export const LONG_TIMEOUT_MS = 60000

/** 下载超时（60秒）— 图片/文件下载 */
export const DOWNLOAD_TIMEOUT_MS = 60000

/** SSE 对话超时（150秒）— 对话流、图片生成流 */
export const SSE_TIMEOUT_MS = 150000

/** 默认客户端版本 */
export const DEFAULT_CLIENT_VERSION = 'prod-a194cd50d4416d3c0b47c740f206b12ce60f5887'

/** 默认客户端构建号 */
export const DEFAULT_CLIENT_BUILD_NUMBER = '6708908'

/** 默认 PoW 脚本地址 */
export const DEFAULT_POW_SCRIPT = 'https://chatgpt.com/backend-api/sentinel/sdk.js'

/** Codex 图片模型 */
export const CODEX_IMAGE_MODEL = 'codex-gpt-image-2'

/** 搜索模型 */
export const SEARCH_MODEL = 'gpt-5-5'

/** 搜索超时（秒） */
export const SEARCH_TIMEOUT_SECS = 120

/** 搜索轮询间隔（秒） */
export const SEARCH_POLL_INTERVAL_SECS = 3

/** 可编辑文件模型 */
export const EDITABLE_FILE_MODEL = 'gpt-5-5-thinking'

/** 可编辑文件思考力度 */
export const EDITABLE_FILE_THINKING_EFFORT = 'extended'

/** 可编辑文件超时（秒） */
export const EDITABLE_FILE_TIMEOUT_SECS = 120

/** 可编辑文件轮询间隔（秒） */
export const EDITABLE_FILE_POLL_INTERVAL_SECS = 5

/** 可编辑文件客户端版本 */
export const EDITABLE_FILE_CLIENT_VERSION = 'prod-bede35f9dcd856d080e012478f0c1031faa2588e'

/** 可编辑文件客户端构建号 */
export const EDITABLE_FILE_CLIENT_BUILD_NUMBER = '6631702'

/** PSD 生成提示词后缀 — 引导模型生成 PSD 格式文件 */
export const EDITABLE_FILE_PSD_HINT = '（请生成 PSD/Photoshop 格式的可编辑文件）'

/** PPT 生成提示词后缀 — 引导模型生成 PPT 格式文件 */
export const EDITABLE_FILE_PPT_HINT = '（请生成 PPT/PowerPoint 格式的演示文稿文件）'

/** 图片轮询默认超时（秒） */
export const IMAGE_POLL_TIMEOUT_SECS = 90

/** 图片轮询初始等待（秒） */
export const IMAGE_POLL_INITIAL_WAIT_SECS = 5

/** 图片轮询间隔（秒） */
export const IMAGE_POLL_INTERVAL_SECS = 5

/** 默认 User-Agent（对齐 2026-07-29 抓包: Chrome 150） */
export const DEFAULT_USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36'

/** 默认 Sec-Ch-Ua（对齐抓包: Chrome 150） */
export const DEFAULT_SEC_CH_UA = '"Not;A=Brand";v="8", "Chromium";v="150", "Google Chrome";v="150"'

/** 默认 Sec-Ch-Ua-Full-Version（对齐抓包） */
export const DEFAULT_SEC_CH_UA_FULL_VERSION = '"150.0.7871.187"'

/** 默认 Sec-Ch-Ua-Full-Version-List（对齐抓包） */
export const DEFAULT_SEC_CH_UA_FULL_VERSION_LIST = '"Not;A=Brand";v="8.0.0.0", "Chromium";v="150.0.7871.187", "Google Chrome";v="150.0.7871.187"'

/** 默认 Sec-Ch-Ua-Mobile */
export const DEFAULT_SEC_CH_UA_MOBILE = '?0'

/** 默认 Sec-Ch-Ua-Platform */
export const DEFAULT_SEC_CH_UA_PLATFORM = '"Windows"'

/** 可编辑 ZIP MIME 类型 */
export const EDITABLE_ZIP_MIME_TYPES = new Set([
  'application/zip',
  'application/x-zip-compressed',
])

/** 可编辑 PSD MIME 类型 */
export const EDITABLE_PSD_MIME_TYPES = new Set([
  'image/vnd.adobe.photoshop',
  'application/vnd.adobe.photoshop',
])

/** 可编辑 PPT MIME 类型 */
export const EDITABLE_PPT_MIME_TYPES = new Set([
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/vnd.ms-powerpoint',
])

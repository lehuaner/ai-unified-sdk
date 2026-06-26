/** RunningHub API 常量 */

import { DEFAULT_USER_AGENT as SHARED_UA, DEFAULT_SEC_CH_UA as SHARED_SEC_CH_UA, DEFAULT_SEC_CH_UA_MOBILE as SHARED_MOBILE, DEFAULT_SEC_CH_UA_PLATFORM as SHARED_PLATFORM } from '../../core/constants.js'

export const RUNNINGHUB_BASE_URL_CN = 'https://www.runninghub.cn'
export const RUNNINGHUB_BASE_URL_ABROAD = 'https://www.runninghub.ai'
export const RUNNINGHUB_BASE_URL = RUNNINGHUB_BASE_URL_CN

/** 复用 SDK 通用 User-Agent */
export const DEFAULT_USER_AGENT = SHARED_UA
export const DEFAULT_SEC_CH_UA = SHARED_SEC_CH_UA
export const DEFAULT_SEC_CH_UA_MOBILE = SHARED_MOBILE
export const DEFAULT_SEC_CH_UA_PLATFORM = SHARED_PLATFORM

export const TRACKING_COOKIE_PREFIXES = [
  '183559298e888165ed7493cc9bde965d',
  'ef8abc11ed7bb3f79918144f9ccf3dae',
] as const

export const TRACKING_COOKIE_GA_PREFIX = '_ga_M7HK0PR04Z'

export const REGION_CONFIGS = {
  cn: {
    baseUrl: RUNNINGHUB_BASE_URL_CN,
    loginPath: '/uc/pwdLogin',
    cookiePrefix: '183559298e888165ed7493cc9bde965d',
  },
  abroad: {
    baseUrl: RUNNINGHUB_BASE_URL_ABROAD,
    loginPath: '/uc/abroad/pwdLogin',
    cookiePrefix: 'ef8abc11ed7bb3f79918144f9ccf3dae',
  },
} as const

export const API_PATHS = {
  query: '/openapi/v2/query',
  upload: '/openapi/v2/media/upload/binary',
  pricePreview: '/openapi/v2/price-preview',
  comfyuiCreate: '/task/openapi/create',
  comfyuiCancel: '/task/openapi/cancel',
  comfyuiOutputs: '/task/openapi/outputs',
  comfyuiJson: '/api/openapi/getJsonApiFormat',
  aiAppRun: '/openapi/v2/run/ai-app',
  aiAppDemo: '/api/webapp/apiCallDemo',
  workflowRun: '/openapi/v2/run/workflow',
  accountStatus: '/uc/openapi/accountStatus',
  apiKeyList: '/openapi/v2/api-key/list',
  queueStatus: '/openapi/v2/queue/status',
  webhookDetail: '/task/openapi/getWebhookDetail',
  webhookRetry: '/task/openapi/retryWebhook',
  loraUploadUrl: '/api/openapi/getLoraUploadUrl',
  resourceList: '/openapi/v2/resource/list',
  webAppList: '/api/webapp/list',
  templateList: '/api/portal/template/list',
  webAppDetail: '/api/webapp/detail',
  webAppPriceEstimate: '/api/workflow/webapp-price-estimate',
  costAverage: '/api/cost/average',
  systemConfig: '/api/system/getConfig',
} as const

export const INSTANCE_TYPE_LABELS: Record<string, string> = {
  lite: '轻量',
  standard: '标准',
  pro: '专业',
  max: '旗舰',
  default: '默认(24G)',
  plus: '增强(48G)',
}

// ── 模型发现 ──

export const LLMS_TXT_URL = 'https://www.runninghub.cn/runninghub-api-doc-cn/llms.txt'
export const DOC_BASE_URL = 'https://www.runninghub.cn/runninghub-api-doc-cn'
export const MODEL_CACHE_TTL_MS = 24 * 60 * 60 * 1000
export const MODEL_DISCOVERY_CONCURRENCY = 5

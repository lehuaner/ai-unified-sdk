/** ByteDance Provider 常量定义 */

import { DEFAULT_USER_AGENT as SHARED_UA } from '../../core/constants.js'

// ── API 基础路径 ──

/** 即梦 API 基础路径（国内） */
export const JIMENG_API_BASE = 'https://jimeng.jianying.com'

/** Dreamina MWeb API 基础路径（海外） */
export const DREAMINA_MWEB_API_BASE = 'https://mweb-api-sg.capcut.com'

/** Dreamina 商业化 API 基础路径 */
export const COMMERCE_BASE_DREAMINA = 'https://commerce-api-sg.capcut.com'

/** 即梦商业化 API 基础路径 */
export const COMMERCE_BASE_JIMENG = 'https://jimeng.jianying.com'

/** Dreamina 登录 API 基础路径 */
export const LOGIN_BASE = 'https://login-row.www.capcut.com'

// ── ImageX / VOD 上传常量 ──

/** ImageX API host（国内） */
export const IMAGEX_HOST_CN = 'https://imagex.bytedanceapi.com'

/** ImageX API host（新加坡/亚太） */
export const IMAGEX_HOST_SG = 'https://imagex-normal-sg.capcutapi.com'

/** ImageX API host（美国） */
export const IMAGEX_HOST_US = 'https://imagex16-normal-us-ttp.capcutapi.us'

/** VOD 上传 host（国内） */
export const VOD_HOST_CN = 'https://vod.bytedanceapi.com'

/** VOD 上传 host（海外） */
export const VOD_HOST_SG = 'https://vod-api-sg.capcutapi.com'

/** 默认 ImageX service_id */
export const IMAGEX_SERVICE_ID = 'tb4s082cfz'

// ── App ID ──

/** 即梦 App ID */
export const JIMENG_AID = '513695'

/** Dreamina App ID */
export const DREAMINA_AID = '513641'

// ── 签名常量 ──

/** Sign 签名密钥 */
export const SIGN_SECRET = '9e2c'

/** Sign 签名盐值 */
export const SIGN_SALT = '11ac'

/** 平台代码（Web） */
export const PF = '7'

/** 应用版本号 */
export const APP_VERSION = '8.4.0'

/** SDK 版本号 */
export const SDK_VERSION = '48.0.0'

// ── 默认 User-Agent ──

/** 复用 SDK 通用 User-Agent */
export const DEFAULT_USER_AGENT = SHARED_UA

// ── API 路径 ──

export const API_PATHS = {
  /** 图片/视频/音频生成 */
  GENERATE: '/mweb/v1/aigc_draft/generate',
  /** TTS 音频生成 */
  TTS_GENERATE: '/mweb/v1/tts_generate',
  /** 按 ID 查询生成结果 */
  GET_HISTORY_BY_IDS: '/mweb/v1/get_history_by_ids',
  /** 账户信息 */
  GET_ACCOUNT_INFO: '/mweb/v1/cc_data_sync/get_account_info',
  /** 用户信息 */
  GET_USER_INFO: '/mweb/v1/get_user_info',
  /** 工作区列表 */
  WORKSPACE_LIST: '/mweb/v1/workspace/list',
  /** 未读消息数 */
  GET_UNREAD_COUNT: '/mweb/v1/get_unread_count',
  /** 积分余额查询 */
  USER_CREDIT: '/commerce/v1/benefits/user_credit',
  /** 积分使用历史 */
  USER_CREDIT_HISTORY: '/commerce/v1/benefits/user_credit_history',
  /** 会员信息 */
  SUBSCRIPTION_USER_INFO: '/commerce/v1/subscription/user_info',
  /** 价格列表 */
  SUBSCRIPTION_PRICE_LIST: '/commerce/v1/subscription/price_list',
  /** 区域检测 */
  REGION: '/passport/web/region/',
  /** 邮箱登录 */
  EMAIL_LOGIN: '/passport/web/email/login/',
  /** 获取上传令牌（scene=2 图片，scene=1 视频/音频） */
  GET_UPLOAD_TOKEN: '/mweb/v1/get_upload_token',
  /** 应用设置查询 */
  GET_SETTINGS: '/mweb/v1/get_settings',
  /** 通知列表 */
  NOTICE_LIST: '/mweb/v1/notice/list',
  /** 素材列表查询 */
  GET_LOCAL_ITEM_LIST: '/mweb/v1/get/local/item/list',
  /** 批量收藏 */
  BATCH_COLLECT: '/mweb/v1/batch/collect',
} as const

// ── 图片模型映射 ──

export const IMAGE_MODEL_MAP: Record<string, string> = {
  'jimeng-5.0': 'high_aes_general_v50',
  'jimeng-4.7': 'high_aes_general_v43',
  'jimeng-4.6': 'high_aes_general_v42',
  'jimeng-4.5': 'high_aes_general_v40l',
  'jimeng-4.1': 'high_aes_general_v41',
  'jimeng-4.0': 'high_aes_general_v40',
  'jimeng-3.1': 'high_aes_general_v30l_art_fangzhou:general_v3.0_18b',
  'jimeng-3.0': 'high_aes_general_v30l:general_v3.0_18b',
  'jimeng-2.1': 'high_aes_general_v21_L:general_v2.1_L',
  'jimeng-2.0-pro': 'high_aes_general_v20_L:general_v2.0_L',
  'jimeng-2.0': 'high_aes_general_v20:general_v2.0',
  'jimeng-1.4': 'high_aes_general_v14:general_v1.4',
  'jimeng-xl-pro': 'text2img_xl_sft',
}

/** Dreamina 默认图片模型 */
export const DEFAULT_IMAGE_MODEL = 'dreamina_lib_img_20260423'

// ── 视频模型映射 ──

export const VIDEO_MODEL_MAP: Record<string, string> = {
  'jimeng-video-3.5-pro': 'dreamina_ic_generate_video_model_vgfm_3.5_pro',
  'jimeng-video-3.0-pro': 'dreamina_ic_generate_video_model_vgfm_3.0_pro',
  'jimeng-video-3.0': 'dreamina_ic_generate_video_model_vgfm_3.0',
  'jimeng-video-2.0': 'dreamina_ic_generate_video_model_vgfm_lite',
  'jimeng-video-2.0-pro': 'dreamina_ic_generate_video_model_vgfm1.0',
  'seedance-2.0': 'dreamina_seedance_40_pro',
  'seedance-2.0-fast': 'dreamina_seedance_40',
}

// ── 分辨率映射 ──

export interface ResolutionInfo {
  width: number
  height: number
  ratioCode: number
}

/** 1K 分辨率选项 */
export const RESOLUTION_1K: Record<string, ResolutionInfo> = {
  '1:1': { width: 1024, height: 1024, ratioCode: 1 },
  '4:3': { width: 768, height: 1024, ratioCode: 4 },
  '3:4': { width: 1024, height: 768, ratioCode: 2 },
  '16:9': { width: 1024, height: 576, ratioCode: 3 },
  '9:16': { width: 576, height: 1024, ratioCode: 5 },
  '3:2': { width: 1024, height: 682, ratioCode: 7 },
  '2:3': { width: 682, height: 1024, ratioCode: 6 },
  '21:9': { width: 1195, height: 512, ratioCode: 8 },
}

// ── Agent API 路径（xyq/pippit 共用，原 _shared/api-paths.ts） ──

/**
 * xyq/pippit 共享 API 路径
 *
 * 两平台使用相同的 API 端点结构。
 */
export const AGENT_API_PATHS = {
  SUBMIT_RUN: '/api/biz/v1/agent/submit_run',
  GET_THREAD: '/api/biz/v1/agent/get_thread',
  LIST_THREAD_FILE: '/api/biz/v1/agent/list_thread_file',
  USER_CREDIT: '/commerce/v1/benefits/user/credit',
  CREDIT_RECEIVE: '/commerce/v1/benefits/credit/receive',
  BATCH_GET_USER_BENEFIT: '/commerce/v3/benefits/batch_get_user_benefit',
  BATCH_CHECK_WITHHOLD_DEDUCT: '/commerce/v3/benefits/batch_check_withhold_deduct',
  REWARD_TASK_LIST: '/api/biz/v1/reward_task/list',
  REWARD_TASK_FINISH: '/api/biz/v1/reward_task/finish',
  REWARD_TASK_CLAIM: '/api/biz/v1/reward_task/claim',
  SUBSCRIPTION_USER_INFO: '/commerce/v1/subscription/user_info',
  CC_PRICE_LIST: '/commerce/v1/subscription/cc_price_list',
  APPLY_FREE_TRIAL: '/api/biz/v1/subscribe/apply_free_trial',
  USER_PROFILE: '/api/biz/v1/user/profile',
  GENERATE_AK: '/api/biz/v1/user/generate_ak',
  QUERY_AK: '/api/biz/v1/user/query_ak',
} as const

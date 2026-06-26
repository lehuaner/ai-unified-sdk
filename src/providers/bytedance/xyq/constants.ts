/** 小云雀 (XiaoYunque) Provider 常量定义 */

// ── 小云雀常量 ──

export const XIAOYUNQUE_BASE_URL = 'https://xyq.jianying.com'

/** 小云雀 App ID（与即梦 jimeng 相同，已对照 src/providers/bytedance/constants.ts 确认） */
export const XIAOYUNQUE_AID = '513695'

/** 小云雀默认模型 */
export const XYQ_DEFAULT_MODEL = 'xyq-nest'

// ── 共享 API 路径（xyq/pippit 共用，定义在 bytedance/constants.ts） ──

export { AGENT_API_PATHS as API_PATHS } from '../constants.js'

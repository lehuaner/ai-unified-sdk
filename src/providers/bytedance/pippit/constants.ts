/** Pippit Provider 常量定义 */

// ── Pippit 常量 ──

export const PIPPIT_BASE_URL = 'https://www.pippit.ai'

/** Pippit 登录域名（与 API 域名不同，无需代理） */
export const PIPPIT_LOGIN_BASE = 'https://login-row.www.capcut.com'

/** Pippit App ID（注意：与 x-subject-appid 不同） */
export const PIPPIT_AID = '573081'

/** Pippit Subject App ID（与 appid 不同） */
export const PIPPIT_SUBJECT_APPID = '578071'

/** Pippit IDC 区域 */
export const PIPPIT_IDC_REGION = 'sg1'

/** Pippit 默认请求头（含 AK 定制头 + 浏览器指纹由 buildBrowserHeaders 合并） */
export const PIPPIT_DEFAULT_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json',
  'appid': PIPPIT_AID,
  'x-subject-appid': PIPPIT_SUBJECT_APPID,
  'x-idc-region': PIPPIT_IDC_REGION,
  'x-capcut-channel': 'release-commerce@1.1810.7-1.0.3.677',
  'ccweb-dispatcher-set-upstream-target': '1',
}

/** Pippit 默认模型 */
export const PIPPIT_DEFAULT_MODEL = 'pippit-nest'

/** Pippit 登录相关端点 */
export const PIPPIT_LOGIN_PATHS = {
  /** 区域检测 */
  REGION: '/passport/web/region/',
  /** 邮箱登录 */
  EMAIL_LOGIN: '/passport/web/email/login/',
  /** 发送验证码 */
  SEND_CODE: '/passport/web/email/send_code/',
  /** 验证验证码 */
  CODE_VERIFY: '/passport/web/email/register/code_verify/',
  /** 注册+自动登录 */
  REGISTER_VERIFY_LOGIN: '/passport/web/email/register_verify_login/',
} as const

// ── 共享 API 路径（xyq/pippit 共用，定义在 bytedance/constants.ts） ──

export { AGENT_API_PATHS as API_PATHS } from '../constants.js'

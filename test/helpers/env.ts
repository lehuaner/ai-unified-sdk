/**
 * 集成测试环境变量辅助
 * 从 test/.env 或 process.env 读取测试所需的凭据和配置
 */

/** 临时邮箱服务类型 */
export type TempMailProvider = 'lehuan' | 'tempmail-lol' | 'temp-mail-io'

/** 测试环境配置 */
export interface TestEnv {
  /** 代理地址 */
  proxy: string
  /** 临时邮箱服务类型 */
  tempMailProvider: TempMailProvider
  /** 临时邮箱 API 基础 URL（lehuan 专用） */
  tempMailApiBase: string
  /** 临时邮箱管理密码（lehuan 专用） */
  tempMailAdminPassword: string
  /** 临时邮箱域名（lehuan 专用） */
  tempMailDomain: string
  /** temp-mail.io 域名后缀（默认 ruutukf.com） */
  tempMailIoDomain?: string
  /** tempmail.lol 域名后缀（可指定规避 OpenAI 限制） */
  tempMailLolDomain?: string
}

/** 持久化的账号凭据 */
export interface SavedCredentials {
  /** 服务提供商标识（如 chatgpt, facebook） */
  provider: string
  /** 注册邮箱 */
  email: string
  /** 注册密码 */
  password: string
  /** 访问令牌（Facebook 场景存放 fbUserId） */
  accessToken: string
  /** 刷新令牌 */
  refreshToken: string
  /** ID 令牌 */
  idToken: string
  /** 注册来源类型（'web' | 'platform'），保留以便 e2e 区分账号体系 */
  sourceType?: string
  /** Cookie 凭据（Facebook 等 cookie-based 认证使用） */
  cookies?: Record<string, string>
  /** 注册时间 */
  registeredAt: string
}

/** 凭据文件格式（支持多账户累加） */
export interface CredentialsFile {
  /** 按服务提供商分组的凭据列表 */
  [provider: string]: SavedCredentials[]
}

const TEMP_MAIL_BASE = 'https://temp-mail.lehuan.vip'
const DEFAULT_PROXY = 'http://127.0.0.1:7897'

/** 加载测试环境配置 */
export function loadTestEnv(): TestEnv {
  const proxy = process.env.TEST_PROXY || DEFAULT_PROXY
  const tempMailProvider = (process.env.TEST_TEMP_MAIL_PROVIDER || 'temp-mail-io') as TempMailProvider
  const tempMailApiBase = process.env.TEST_TEMP_MAIL_API_BASE || TEMP_MAIL_BASE
  const tempMailAdminPassword = process.env.TEST_TEMP_MAIL_ADMIN_PASSWORD || ''
  const tempMailDomain = process.env.TEST_TEMP_MAIL_DOMAIN || 'lehuan.vip'
  const tempMailIoDomain = process.env.TEST_TEMP_MAIL_DOMAIN || 'ruutukf.com'
  const tempMailLolDomain = process.env.TEST_TEMP_MAIL_DOMAIN || undefined

  return {
    proxy,
    tempMailProvider,
    tempMailApiBase,
    tempMailAdminPassword,
    tempMailDomain,
    tempMailIoDomain,
    tempMailLolDomain,
  }
}

/** 判断是否具备运行网络集成测试的条件 */
export function canRunIntegrationTest(env: TestEnv): boolean {
  // tempmail.lol 和 temp-mail-io 不需要 admin password
  if (env.tempMailProvider === 'tempmail-lol') return true
  if (env.tempMailProvider === 'temp-mail-io') return true
  return !!env.tempMailAdminPassword
}

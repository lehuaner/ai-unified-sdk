/**
 * 额度保障辅助
 *
 * 在生图测试前检查账号额度，额度不足时自动注册新账号。
 * Token 过期时自动刷新，刷新失败则注册新账号。
 * 注册成功后凭据自动持久化到 .credentials.json。
 */

import { ChatGPTProvider } from '../../src/providers/chatgpt/index.js'
import { ChatGPTRegister } from '../../src/providers/chatgpt/auth/register.js'
import { ChatGPTTokenRefresh } from '../../src/providers/chatgpt/auth/token-refresh.js'
import { TempMailHelper } from './temp-mail.js'
import { loadCredentials, saveCredentials } from './credentials.js'
import { setupProxy } from './proxy.js'
import type { SavedCredentials } from './env.js'
import type { TestEnv } from './env.js'

/** 额度检查结果 */
export interface QuotaCheckResult {
  /** 是否有额度 */
  hasQuota: boolean
  /** 使用的凭据 */
  credentials: SavedCredentials
  /** 使用的 Provider */
  provider: ChatGPTProvider
  /** 是否新注册了账号 */
  newlyRegistered: boolean
}

/**
 * 确保有图片生成额度
 *
 * 1. 检查 token 是否过期 → 过期则刷新
 * 2. 检查当前账号额度
 * 3. 额度不足 → 注册新账号
 * 4. 返回可用的 provider 和凭据
 */
export async function ensureImageQuota(env: TestEnv): Promise<QuotaCheckResult> {
  await setupProxy(env.proxy)

  // 1. 尝试使用已有凭据
  let credentials = loadCredentials('chatgpt')
  if (credentials?.accessToken) {
    log(`已有账号: ${credentials.email}`)

    // 检查 token 是否过期，过期则刷新
    // 始终尝试刷新 token，确保拿到最新 token（即使 JWT exp 未过期，token 也可能被服务端撤销）
    if (credentials?.accessToken && credentials.refreshToken) {
      log('尝试刷新 token 以确保有效...')
      try {
        const refresher = new ChatGPTTokenRefresh()
        const result = await refresher.refresh(credentials.refreshToken)
        if (result.success && result.accessToken) {
          credentials = {
            ...credentials,
            accessToken: result.accessToken,
            refreshToken: result.refreshToken ?? credentials.refreshToken,
            idToken: result.idToken ?? credentials.idToken,
          }
          saveCredentials(credentials)
          log('Token 刷新成功')
        } else {
          // 刷新失败（refresh_token_invalidated 等），需要注册新账号
          log(`Token 刷新失败: ${result.error}，需要注册新账号`)
          credentials = null
        }
      } catch (error) {
        log(`Token 刷新异常: ${error instanceof Error ? error.message : String(error)}，需要注册新账号`)
        credentials = null
      }
    } else if (credentials?.accessToken && ChatGPTTokenRefresh.isTokenExpired(credentials.accessToken)) {
      log('Token 已过期且无 refreshToken，需要注册新账号')
      credentials = null
    }

    // 检查账号额度
    if (credentials?.accessToken) {
      const provider = new ChatGPTProvider({ accessToken: credentials.accessToken, proxy: env.proxy })
      try {
        const status = await provider.getAccountStatus()
        const quotaRemaining = status.quota?.remaining
        const quotaUnknown = status.quota?.unknown
        // 额度判断：quota=unknown 视为有额度，quota=0 视为无额度
        const hasQuota = quotaUnknown || (quotaRemaining === undefined) || quotaRemaining > 0
        log(`账号状态: valid=${status.valid}, planType=${status.planType}, quota=${quotaRemaining ?? 'unknown'}`)

        if (!hasQuota) {
          log('额度不足，需要注册新账号')
          // 跳到注册流程
          credentials = null
        } else {
          log('额度充足，使用现有账号')
          return { hasQuota: true, credentials, provider, newlyRegistered: false }
        }
      } catch (error) {
        log(`账号检查失败: ${error instanceof Error ? error.message : String(error)}`)
        // 检查失败不等于额度不足，可能是网络问题，仍然尝试使用
        log('仍尝试使用当前账号')
        return { hasQuota: true, credentials, provider, newlyRegistered: false }
      }
    }
  } else {
    log('无已有凭据，需要注册新账号')
  }

  // 2. 注册新账号
  log('正在注册新账号...')
  const newCreds = await registerNewAccount(env)
  if (!newCreds) {
    throw new Error('注册新账号失败，无法继续测试')
  }

  // 3. 用新账号验证额度
  const provider = new ChatGPTProvider({ accessToken: newCreds.accessToken, proxy: env.proxy })
  try {
    const status = await provider.getAccountStatus()
    const hasQuota = status.valid
    log(`新账号状态: valid=${status.valid}, quota=${status.quota?.remaining ?? 'unknown'}`)
    return { hasQuota, credentials: newCreds, provider, newlyRegistered: true }
  } catch {
    return { hasQuota: true, credentials: newCreds, provider, newlyRegistered: true }
  }
}

/** 注册新 ChatGPT 账号 */
async function registerNewAccount(env: TestEnv): Promise<SavedCredentials | null> {
  if (!env.tempMailAdminPassword) {
    log('缺少临时邮箱配置 (TEST_TEMP_MAIL_ADMIN_PASSWORD)，无法注册')
    return null
  }

  const mailHelper = new TempMailHelper({
    apiBase: env.tempMailApiBase,
    adminPassword: env.tempMailAdminPassword,
    domain: env.tempMailDomain,
    proxy: env.proxy,
  })

  const register = new ChatGPTRegister({ proxy: env.proxy })

  try {
    // 创建临时邮箱
    log('创建临时邮箱...')
    const mailbox = await mailHelper.createMailbox()
    log(`邮箱: ${mailbox.address}`)

    // 注册
    log('提交注册...')
    const result = await register.register({
      email: mailbox.address,
      waitForCode: async () => {
        log('等待验证码...')
        const code = await mailHelper.waitForCode(mailbox, {
          timeoutMs: 120000,
          intervalMs: 3000,
          fromFilter: 'openai.com',
        })
        if (code) log(`收到验证码: ${code}`)
        return code
      },
      proxy: env.proxy,
    })

    // 持久化凭据
    const creds: SavedCredentials = {
      provider: 'chatgpt',
      email: result.email,
      password: result.password,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
      idToken: result.idToken,
      registeredAt: result.createdAt,
    }
    saveCredentials(creds)

    log(`注册成功: ${result.email}`)
    return creds
  } catch (error) {
    log(`注册失败: ${error instanceof Error ? error.message : String(error)}`)
    return null
  }
}

/** 输出日志 */
function log(message: string): void {
  console.error(`[ensure-quota] ${message}`)
}

/** 写入进度（覆盖当前行，不换行；若终端不支持则换行输出） */
export function writeProgress(message: string): void {
  if (process.stderr.isTTY) {
    process.stderr.write(`\r\x1b[K${message}`)
  } else {
    process.stderr.write(`${message}\n`)
  }
}

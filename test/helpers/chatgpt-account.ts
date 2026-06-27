/**
 * ChatGPT 测试账号健康管理器
 *
 * 在测试启动时自动验证所有凭据，移除失效账号（仅保留一个异常账号供排查），
 * 测试过程中发现账号异常时标记并清理，若完全无可用账号则自动注册新账号。
 *
 * 使用方式：
 *   import { chatgptAccountManager } from '../../../helpers/chatgpt-account.js'
 *   const cred = await chatgptAccountManager.getCredential()
 */

import { ChatGPTProvider } from '../../src/providers/chatgpt/index.js'
import { ChatGPTRegister } from '../../src/providers/chatgpt/auth/register.js'
import {
  loadAllCredentials,
  saveCredentials,
  removeCredential,
} from './credentials.js'
import { TempMailHelper } from './temp-mail.js'
import { TempMailLolHelper } from './temp-mail-lol.js'
import type { SavedCredentials, TestEnv } from './env.js'
import type { TestLogger } from './test-logger.js'
import { createTestLogger } from './test-logger.js'

class ChatGPTAccountManager {
  private healthy: SavedCredentials[] = []
  private bad: SavedCredentials[] = []
  private initialized = false
  private registering = false
  private registerAttempted = false
  private logger: TestLogger

  constructor() {
    this.logger = createTestLogger('chatgpt', 'account-manager')
  }

  /** 初始化：加载全部凭据，逐一验证健康状态，清理异常账号 */
  async initialize(env: TestEnv): Promise<void> {
    if (this.initialized) return
    this.initialized = true

    const all = loadAllCredentials('chatgpt')
    if (all.length === 0) {
      this.logger.info('init', '没有找到任何 ChatGPT 凭据，将尝试自动注册')
      await this.autoRegister(env)
      return
    }

    this.logger.info('init', `开始验证 ${all.length} 个 ChatGPT 凭据的健康状态`)

    // 并发验证所有账号
    const results = await Promise.allSettled(
      all.map(async cred => {
        const isHealthy = await this.checkHealth(cred, env.proxy)
        return { cred, isHealthy }
      }),
    )

    for (const result of results) {
      if (result.status === 'fulfilled' && result.value.isHealthy) {
        this.healthy.push(result.value.cred)
      } else {
        const cred = result.status === 'fulfilled' ? result.value.cred : null
        if (cred) this.bad.push(cred)
      }
    }

    this.logger.info('init', `验证完成: ${this.healthy.length} 健康, ${this.bad.length} 异常`, {
      healthy: this.healthy.map(c => c.email),
      bad: this.bad.map(c => c.email),
    })

    // 清理异常账号（保留最后一个作为参考）
    if (this.bad.length > 1) {
      this.purgeBadAccounts()
    }

    // 如果没有健康账号，自动注册
    if (this.healthy.length === 0) {
      this.logger.warn('init', '没有健康的 ChatGPT 账号，将尝试自动注册')
      await this.autoRegister(env)
    }
  }

  /** 获取一个健康的凭据，如果没有则尝试自动注册 */
  async getCredential(env?: TestEnv): Promise<SavedCredentials> {
    if (this.healthy.length === 0) {
      if (env && !this.registerAttempted) {
        await this.autoRegister(env)
      }
      if (this.healthy.length === 0) {
        throw new Error('没有可用的 ChatGPT 健康账号，且自动注册失败或不可用')
      }
    }
    return this.healthy[0]
  }

  /** 获取所有健康凭据 */
  getHealthyCredentials(): SavedCredentials[] {
    return [...this.healthy]
  }

  /** 标记某账号为异常并从健康列表移除 */
  async markBad(email: string, env?: TestEnv): Promise<void> {
    const index = this.healthy.findIndex(c => c.email === email)
    if (index === -1) return

    const [cred] = this.healthy.splice(index, 1)
    this.bad.push(cred)
    this.logger.warn('markBad', `账号 ${email} 已标记为异常`, {
      remainingHealthy: this.healthy.length,
    })

    // 清理多余异常账号
    if (this.bad.length > 1) {
      this.purgeBadAccounts()
    }

    // 如果没有健康账号了，自动注册
    if (this.healthy.length === 0 && env && !this.registerAttempted) {
      this.logger.warn('markBad', '所有健康账号已耗尽，尝试自动注册新账号')
      await this.autoRegister(env)
    }
  }

  /** 是否已初始化 */
  get isInitialized(): boolean {
    return this.initialized
  }

  /** 健康账号数量 */
  get healthyCount(): number {
    return this.healthy.length
  }

  // ─── 私有方法 ──────────────────────────────────────────────

  /** 检查单个账号是否健康 */
  private async checkHealth(cred: SavedCredentials, proxy?: string): Promise<boolean> {
    try {
      const provider = new ChatGPTProvider({
        accessToken: cred.accessToken,
        proxy,
      })
      const status = await provider.getAccountStatus()
      return status.valid === true && !!status.email
    } catch {
      return false
    }
  }

  /** 清理异常账号，只保留最后一个（最新的） */
  private purgeBadAccounts(): void {
    // 保留最后一个异常账号作为参考，移除其余
    const toRemove = this.bad.slice(0, -1)
    for (const cred of toRemove) {
      removeCredential('chatgpt', cred.email)
      this.logger.info('purge', `已移除异常账号: ${cred.email}`)
    }
    this.bad = [this.bad[this.bad.length - 1]]
  }

  /** 自动注册新 ChatGPT 账号 */
  private async autoRegister(env: TestEnv): Promise<void> {
    if (this.registering || this.registerAttempted) return
    this.registering = true
    this.registerAttempted = true

    const register = new ChatGPTRegister({
      proxy: env.proxy,
      logHandler: (level, message, meta) => this.logger.log(level, 'register', message, meta),
      logLevel: 'debug',
    })

    try {
      if (env.tempMailProvider === 'tempmail-lol') {
        await this.autoRegisterWithTempMailLol(env, register)
      } else {
        await this.autoRegisterWithLehuan(env, register)
      }
    } catch (error) {
      this.logger.error('autoRegister', `自动注册失败: ${(error as Error).message}`)
    } finally {
      this.registering = false
    }
  }

  /** 使用 tempmail.lol 自动注册 */
  private async autoRegisterWithTempMailLol(env: TestEnv, register: ChatGPTRegister): Promise<void> {
    const tempMail = new TempMailLolHelper({ proxy: env.proxy })

    this.logger.info('autoRegister', '创建 tempmail.lol 临时邮箱...')
    const mailbox = await tempMail.createMailbox()
    this.logger.info('autoRegister', `临时邮箱已创建: ${mailbox.address}`)

    this.logger.info('autoRegister', '开始注册流程...')
    const result = await register.register({
      email: mailbox.address,
      waitForCode: () => tempMail.waitForCode(mailbox, {
        timeoutMs: 120000,
        fromFilter: 'openai',
      }).then(code => {
        if (!code) throw new Error('未收到注册验证码')
        return code
      }),
      proxy: env.proxy,
    })

    const cred: SavedCredentials = {
      provider: 'chatgpt',
      email: result.email,
      password: result.password,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
      // 保存 tempmail.lol 的 inbox token，供 OTP 登录测试查收验证码用
      idToken: mailbox.token,
      registeredAt: result.createdAt,
    }

    saveCredentials(cred)
    this.healthy.push(cred)
    this.logger.info('autoRegister', `注册成功: ${result.email}`, {
      accessTokenPrefix: result.accessToken.substring(0, 20) + '...',
    })
  }

  /** 使用 lehuan 临时邮箱自动注册 */
  private async autoRegisterWithLehuan(env: TestEnv, register: ChatGPTRegister): Promise<void> {
    if (!env.tempMailApiBase || !env.tempMailAdminPassword) {
      this.logger.error('autoRegister', '无法自动注册: 缺少临时邮箱配置 (TEST_TEMP_MAIL_API_BASE / TEST_TEMP_MAIL_ADMIN_PASSWORD)')
      return
    }

    const tempMail = new TempMailHelper({
      apiBase: env.tempMailApiBase,
      adminPassword: env.tempMailAdminPassword,
      domain: env.tempMailDomain,
      proxy: env.proxy,
    })

    this.logger.info('autoRegister', '创建 lehuan 临时邮箱...')
    const mailbox = await tempMail.createMailbox()
    this.logger.info('autoRegister', `临时邮箱已创建: ${mailbox.address}`)

    this.logger.info('autoRegister', '开始注册流程...')
    const result = await register.register({
      email: mailbox.address,
      waitForCode: () => tempMail.waitForCode(mailbox, {
        timeoutMs: 120000,
        fromFilter: 'openai',
      }).then(code => {
        if (!code) throw new Error('未收到注册验证码')
        return code
      }),
      proxy: env.proxy,
    })

    const cred: SavedCredentials = {
      provider: 'chatgpt',
      email: result.email,
      password: result.password,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
      idToken: result.idToken,
      registeredAt: result.createdAt,
    }

    saveCredentials(cred)
    this.healthy.push(cred)
    this.logger.info('autoRegister', `注册成功: ${result.email}`, {
      accessTokenPrefix: result.accessToken.substring(0, 20) + '...',
    })
  }
}

/** 全局单例，供所有 ChatGPT 测试共享 */
export const chatgptAccountManager = new ChatGPTAccountManager()

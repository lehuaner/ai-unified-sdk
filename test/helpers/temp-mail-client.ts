/**
 * 临时邮箱服务商统一抽象
 *
 * 将三个临时邮箱服务商统一为同一接口，使 ChatGPT 等测试通过配置（env.tempMailProvider）
 * 选择服务商，而非在多处硬编码 if/else 分支。
 *
 * 服务商实际说明（名称即实际标识）：
 *   - lehuan       : lehuan.vip   —— 自建 Cloudflare Workers 服务，需 admin 密码 + 域名
 *   - tempmail-lol : tempmail.lol —— 免费公共 API，无需 Key
 *   - temp-mail-io : temp-mail.io —— 内部 v3 接口，无需 Key，支持指定域名（规避 OpenAI 整域拒绝）
 */

import { TempMailHelper, type TempMailbox } from './temp-mail.js'
import { TempMailLolHelper, type TempMailLolMailbox } from './temp-mail-lol.js'
import { TempMailIoHelper, type TempMailIoMailbox } from './temp-mail-io.js'
import type { TestEnv } from './env.js'

/** 统一后的邮箱对象（createMailbox 的返回） */
export interface TempMailCreated {
  /** 完整邮箱地址 */
  address: string
  /**
   * 凭据用收件箱标识（存为 SavedCredentials.idToken，OTP 登录时查收用）：
   *   - temp-mail.io -> 邮箱地址（用地址本身作为收件箱标识）
   *   - tempmail.lol -> inbox token
   *   - lehuan       -> jwt
   */
  jwt: string
  /** 原始服务商邮箱对象 */
  raw: unknown
}

/** 统一后的临时邮箱客户端接口 */
export interface TempMailClient {
  /** 服务商标识（与 env.tempMailProvider 对应） */
  readonly id: string
  /** 人类可读名称（实际服务商域名） */
  readonly label: string
  /** 创建邮箱 */
  createMailbox(): Promise<TempMailCreated>
  /** 等待注册验证码邮件 */
  waitForCode(
    mailbox: TempMailCreated,
    options?: { timeoutMs?: number; intervalMs?: number; fromFilter?: string },
  ): Promise<string | null>
  /** 等待 OTP 登录验证码（sinceMs 之后） */
  waitForOtpCode(
    tokenOrEmail: string,
    sinceMs: number,
    options?: { timeoutMs?: number; intervalMs?: number; fromFilter?: string },
  ): Promise<string>
  /** 按邮箱地址等待 OTP 登录验证码（无需 JWT，使用公开 inbox API；用于登录既有账号） */
  waitForOtpByAddress(
    address: string,
    options?: { timeoutMs?: number; intervalMs?: number; fromFilter?: string; sinceMs?: number },
  ): Promise<string | null>
}

/** lehuan.vip：自建 Cloudflare Workers 服务 */
class LehuanTempMailClient implements TempMailClient {
  readonly id = 'lehuan'
  readonly label = 'lehuan.vip'

  constructor(private helper: TempMailHelper) {}

  async createMailbox(): Promise<TempMailCreated> {
    const m = await this.helper.createMailbox()
    return { address: m.address, jwt: m.jwt, raw: m }
  }

  waitForCode(
    mailbox: TempMailCreated,
    options?: { timeoutMs?: number; intervalMs?: number; fromFilter?: string },
  ): Promise<string | null> {
    return this.helper.waitForCode(mailbox.raw as TempMailbox, options)
  }

  // lehuan 无原生 waitForOtpCode，用 waitForCode 兜底（按 jwt 查收最新邮件）
  async waitForOtpCode(
    tokenOrEmail: string,
    _sinceMs: number,
    options?: { timeoutMs?: number; intervalMs?: number; fromFilter?: string },
  ): Promise<string> {
    const code = await this.helper.waitForCode(
      { address: '', name: '', jwt: tokenOrEmail } as TempMailbox,
      options,
    )
    if (!code) throw new Error('未收到 OTP 验证码邮件')
    return code
  }

  // lehuan 支持按地址读取公开收件箱，无需 JWT
  waitForOtpByAddress(
    address: string,
    options?: { timeoutMs?: number; intervalMs?: number; fromFilter?: string },
  ): Promise<string | null> {
    return this.helper.waitForOtpByAddress(address, options)
  }
}

/** tempmail.lol：免费公共 API */
class TempMailLolClient implements TempMailClient {
  readonly id = 'tempmail-lol'
  readonly label = 'tempmail.lol'

  constructor(private helper: TempMailLolHelper, private domain?: string) {}

  async createMailbox(): Promise<TempMailCreated> {
    const m = this.domain
      ? await this.helper.createMailboxWithDomain(this.domain)
      : await this.helper.createMailbox()
    return { address: m.address, jwt: m.token, raw: m }
  }

  waitForCode(
    mailbox: TempMailCreated,
    options?: { timeoutMs?: number; intervalMs?: number; fromFilter?: string },
  ): Promise<string | null> {
    return this.helper.waitForCode(mailbox.raw as TempMailLolMailbox, options)
  }

  waitForOtpCode(
    tokenOrEmail: string,
    sinceMs: number,
    options?: { timeoutMs?: number; intervalMs?: number; fromFilter?: string },
  ): Promise<string> {
    return this.helper.waitForOtpCode(tokenOrEmail, sinceMs, options)
  }

  waitForOtpByAddress(
    address: string,
    options?: { timeoutMs?: number; intervalMs?: number; fromFilter?: string; sinceMs?: number },
  ): Promise<string | null> {
    // temp-mail.io 以邮箱地址本身作为收件箱标识
    return this.helper.waitForOtpCode(address, options?.sinceMs ?? 0, options)
  }
}

/** temp-mail.io：内部 v3 接口，支持指定域名 */
class TempMailIoClient implements TempMailClient {
  readonly id = 'temp-mail-io'
  readonly label = 'temp-mail.io'

  constructor(private helper: TempMailIoHelper, private domain?: string) {}

  async createMailbox(): Promise<TempMailCreated> {
    const m = await this.helper.createMailbox(this.domain ? { domain: this.domain } : {})
    // temp-mail.io 用邮箱地址本身作为收件箱标识（无 token）
    return { address: m.address, jwt: m.address, raw: m }
  }

  waitForCode(
    mailbox: TempMailCreated,
    options?: { timeoutMs?: number; intervalMs?: number; fromFilter?: string },
  ): Promise<string | null> {
    return this.helper.waitForCode(mailbox.raw as TempMailIoMailbox, options)
  }

  waitForOtpCode(
    tokenOrEmail: string,
    sinceMs: number,
    options?: { timeoutMs?: number; intervalMs?: number; fromFilter?: string },
  ): Promise<string> {
    return this.helper.waitForOtpCode(tokenOrEmail, sinceMs, options)
  }

  // tempmail.lol 以 inbox token 标识收件箱，无法按地址读取，OTP 登录既有账号场景不支持
  async waitForOtpByAddress(): Promise<string | null> {
    throw new Error('tempmail.lol 不支持按地址读取 OTP，请改用 lehuan 或 temp-mail-io 运行 OTP 登录测试')
  }
}

/**
 * 按 env 配置创建对应的临时邮箱客户端。
 * 服务商由 env.tempMailProvider 决定，可配置；默认 temp-mail-io。
 * temp-mail-io 的域名由 env.tempMailIoDomain 指定（默认 ruutukf.com）。
 */
export function createTempMailClient(env: TestEnv): TempMailClient {
  switch (env.tempMailProvider) {
    case 'lehuan':
      return new LehuanTempMailClient(
        new TempMailHelper({
          apiBase: env.tempMailApiBase,
          adminPassword: env.tempMailAdminPassword,
          domain: env.tempMailDomain,
          proxy: env.proxy,
        }),
      )
    case 'tempmail-lol':
      return new TempMailLolClient(
        new TempMailLolHelper({ proxy: env.proxy }),
        env.tempMailLolDomain,
      )
    case 'temp-mail-io':
    default:
      return new TempMailIoClient(
        new TempMailIoHelper({ proxy: env.proxy }),
        env.tempMailIoDomain || undefined,
      )
  }
}

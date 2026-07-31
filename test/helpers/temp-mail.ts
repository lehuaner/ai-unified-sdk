/**
 * 临时邮箱测试辅助 - 基于 Cloudflare Workers 临时邮箱服务
 *
 * 这是测试专用基础设施，不封装进 SDK。
 * 用于：创建临时邮箱 → 接收验证码 → 提取验证码
 *
 * 后续其他 Provider（如 Kling、OpenAI 等）如需邮箱注册，可复用此 helper。
 */

/** 临时邮箱地址信息 */
export interface TempMailbox {
  /** 完整邮箱地址 */
  address: string
  /** 邮箱前缀 */
  name: string
  /** JWT Token（用于查收邮件，24h 有效） */
  jwt: string
}

/** 邮件内容 */
export interface TempEmail {
  id: string
  from: string
  to: string
  subject: string
  text: string
  html: string
  date: string
  read: boolean
}

/** 收件箱响应 */
export interface TempInbox {
  address: string
  count: number
  emails: TempEmail[]
}

export class TempMailHelper {
  private apiBase: string
  private adminPassword: string
  private domain: string
  private proxy?: string

  constructor(options: {
    apiBase: string
    adminPassword: string
    domain: string
    proxy?: string
  }) {
    this.apiBase = options.apiBase.replace(/\/$/, '')
    this.adminPassword = options.adminPassword
    this.domain = options.domain
    this.proxy = options.proxy
  }

  /** 创建临时邮箱地址 */
  async createMailbox(username?: string): Promise<TempMailbox> {
    const name = username ?? this.randomName()
    const res = await this.fetch(`${this.apiBase}/admin/new_address`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-auth': this.adminPassword,
      },
      body: JSON.stringify({ name, domain: this.domain }),
    })

    if (!res.ok) {
      const body = await res.text().catch(() => '')
      throw new Error(`创建临时邮箱失败: HTTP ${res.status} - ${body}`)
    }

    const data = await res.json() as { address?: string; name?: string; jwt?: string }
    if (!data.address || !data.jwt) {
      throw new Error(`创建临时邮箱返回数据异常: ${JSON.stringify(data)}`)
    }

    return {
      address: data.address,
      name: data.name ?? name,
      jwt: data.jwt,
    }
  }

  /** 通过 JWT 查收邮件 */
  async fetchMails(jwt: string, limit = 10): Promise<TempEmail[]> {
    const res = await this.fetch(`${this.apiBase}/api/mails?limit=${limit}&offset=0`, {
      headers: { 'Authorization': `Bearer ${jwt}` },
    })

    if (!res.ok) return []
    const data = await res.json() as { results?: TempEmail[]; emails?: TempEmail[] }
    return data.results ?? data.emails ?? []
  }

  /** 通过公开 API 查收邮件（无需 JWT） */
  async fetchInbox(address: string): Promise<TempInbox> {
    const encoded = encodeURIComponent(address)
    const res = await this.fetch(`${this.apiBase}/api/inbox/${encoded}`)

    if (!res.ok) {
      return { address, count: 0, emails: [] }
    }

    return await res.json() as TempInbox
  }

  /** 等待验证码邮件，轮询直到收到或超时 */
  async waitForCode(
    mailbox: TempMailbox,
    options: {
      timeoutMs?: number
      intervalMs?: number
      /** 从哪个发件人过滤（可选，如 "noreply@openai.com"） */
      fromFilter?: string
      /** 仅接受该时间戳之后的邮件（用于跳过注册验证码等更早的邮件） */
      sinceMs?: number
    } = {},
  ): Promise<string | null> {
    const { timeoutMs = 120000, intervalMs = 3000, fromFilter, sinceMs } = options
    const deadline = Date.now() + timeoutMs

    while (Date.now() < deadline) {
      // 优先用 JWT 查收，回退到公开 API
      let emails: TempEmail[]
      try {
        emails = await this.fetchMails(mailbox.jwt)
      } catch {
        const inbox = await this.fetchInbox(mailbox.address)
        emails = inbox.emails
      }

      // 按发件人过滤，并跳过早于 sinceMs 的邮件（避免误取注册验证码）
      const filtered = (emails ?? [])
        .filter(e => (fromFilter ? e.from.toLowerCase().includes(fromFilter.toLowerCase()) : true))
        .filter(e => (sinceMs ? new Date(e.date).getTime() > sinceMs : true))
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

      for (const email of filtered) {
        const code = this.extractCode(email)
        if (code) return code
      }

      await new Promise(r => setTimeout(r, intervalMs))
    }

    return null
  }

  /**
   * 通过邮箱地址（公开 API）等待 OTP 验证码，无需 JWT。
   * 用于 OTP 登录等「读取既有账号验证码」的场景：不新建邮箱，
   * 直接按地址读取公开收件箱。按邮件时间倒序取最新一条验证码，规避陈旧邮件干扰。
   */
  async waitForOtpByAddress(
    address: string,
    options: {
      timeoutMs?: number
      intervalMs?: number
      fromFilter?: string
      /** 仅接受该时间戳之后的邮件（用于跳过注册验证码等更早的邮件） */
      sinceMs?: number
    } = {},
  ): Promise<string | null> {
    const { timeoutMs = 120000, intervalMs = 3000, fromFilter, sinceMs } = options
    const deadline = Date.now() + timeoutMs

    while (Date.now() < deadline) {
      const inbox = await this.fetchInbox(address)
      const emails = (inbox.emails ?? [])
        .filter(e => (fromFilter ? e.from.toLowerCase().includes(fromFilter.toLowerCase()) : true))
        .filter(e => (sinceMs ? new Date(e.date).getTime() > sinceMs : true))
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

      for (const email of emails) {
        const code = this.extractCode(email)
        if (code) return code
      }

      await new Promise(r => setTimeout(r, intervalMs))
    }

    return null
  }

  /** 等待特定主题的邮件 */
  async waitForEmail(
    mailbox: TempMailbox,
    options: {
      subjectContains?: string
      fromFilter?: string
      timeoutMs?: number
      intervalMs?: number
    } = {},
  ): Promise<TempEmail | null> {
    const { subjectContains, fromFilter, timeoutMs = 120000, intervalMs = 3000 } = options
    const deadline = Date.now() + timeoutMs

    while (Date.now() < deadline) {
      let emails: TempEmail[]
      try {
        emails = await this.fetchMails(mailbox.jwt)
      } catch {
        const inbox = await this.fetchInbox(mailbox.address)
        emails = inbox.emails
      }

      for (const email of emails) {
        if (fromFilter && !email.from.toLowerCase().includes(fromFilter.toLowerCase())) continue
        if (subjectContains && !email.subject.toLowerCase().includes(subjectContains.toLowerCase())) continue
        return email
      }

      await new Promise(r => setTimeout(r, intervalMs))
    }

    return null
  }

  /** 清空收件箱 */
  async clearInbox(address: string): Promise<void> {
    const encoded = encodeURIComponent(address)
    await this.fetch(`${this.apiBase}/api/inbox/${encoded}`, { method: 'DELETE' }).catch(() => {})
  }

  /** 从邮件内容提取验证码（支持 5~8 位数字，支持 HTML 智能提取） */
  protected extractCode(email: TempEmail): string | null {
    // 优先从纯文本提取
    const textContent = `${email.subject}\n${email.text}`.trim()
    if (textContent) {
      const match = textContent.match(/\b(\d{5,8})\b/)
      if (match) return match[1]
    }

    // 从 HTML 提取：寻找验证码关键词附近的数字
    const html = email.html
    if (html) {
      // 查找 "verification code" / "验证码" 等关键词附近的数字
      const codePatterns = [
        /(?:verification\s+code|verify|code|验证码|OTP)[^\d]{0,100}?(\d{5,8})/i,
        /(\d{5,8})[^\d]{0,50}(?:verification|code|验证码|OTP)/i,
        /<td[^>]*>\s*(\d{5,8})\s*<\/td>/i,  // 验证码通常在独立的 td 中
        /font-size:\s*\d+px[^>]*>\s*(\d{5,8})\s*</i,  // 大字体显示的验证码
      ]
      for (const pattern of codePatterns) {
        const match = html.match(pattern)
        if (match) return match[1]
      }

      // 回退：取 HTML 中最后一个 5~8 位数字（通常验证码在邮件正文末尾）
      const allMatches = [...html.matchAll(/\b(\d{5,8})\b/g)]
      if (allMatches.length > 0) {
        return allMatches[allMatches.length - 1][1]
      }
    }

    return null
  }

  /** 生成随机邮箱前缀 */
  private randomName(): string {
    const chars = 'abcdefghijklmnopqrstuvwxyz'
    const nums = '0123456789'
    const alpha = Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
    const digits = Array.from({ length: 3 }, () => nums[Math.floor(Math.random() * nums.length)]).join('')
    return `test${alpha}${digits}`
  }

  /** 带代理的 fetch */
  private async fetch(url: string, init?: RequestInit): Promise<Response> {
    // Node.js 原生 fetch 不支持代理，需要通过环境变量或 undici 设置
    // 这里通过设置全局代理 dispatcher 来实现
    if (this.proxy) {
      const { ProxyAgent, setGlobalDispatcher } = await import('undici')
      const dispatcher = new ProxyAgent(this.proxy)
      setGlobalDispatcher(dispatcher)
    }
    return fetch(url, init)
  }
}

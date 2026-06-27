/**
 * 临时邮箱测试辅助 - 基于 tempmail.lol API
 *
 * 免费、无需 API Key、支持公共域名。
 * API 文档: https://tempmail.lol/en/api
 *
 * 接口:
 *   GET /generate           → 创建随机邮箱 { address, token }
 *   GET /generate/{domain}  → 创建指定域名邮箱 { address, token }
 *   GET /auth/{token}       → 查收邮件 { email: [...] }
 *
 * 注意: 免费 inbox 有效期 1 小时，不支持清空收件箱。
 */

/** tempmail.lol 创建的邮箱信息 */
export interface TempMailLolMailbox {
  /** 完整邮箱地址 */
  address: string
  /** 查收邮件用的 token（1h 有效） */
  token: string
}

/** tempmail.lol 邮件内容 */
export interface TempMailLolEmail {
  from: string
  to: string
  subject: string
  body: string
  html: string | null
  /** Unix 毫秒时间戳 */
  date: number
  /** 发件人 IP */
  ip: string
}

export class TempMailLolHelper {
  private apiBase = 'https://api.tempmail.lol'
  private proxy?: string

  constructor(options?: { proxy?: string }) {
    this.proxy = options?.proxy
  }

  /** 创建随机临时邮箱 */
  async createMailbox(): Promise<TempMailLolMailbox> {
    const res = await this.fetch(`${this.apiBase}/generate`)
    if (!res.ok) {
      const body = await res.text().catch(() => '')
      throw new Error(`创建临时邮箱失败: HTTP ${res.status} - ${body}`)
    }
    const data = await res.json() as { address?: string; token?: string }
    if (!data.address || !data.token) {
      throw new Error(`创建临时邮箱返回数据异常: ${JSON.stringify(data)}`)
    }
    return { address: data.address, token: data.token }
  }

  /** 创建指定域名的临时邮箱 */
  async createMailboxWithDomain(domain: string): Promise<TempMailLolMailbox> {
    const res = await this.fetch(`${this.apiBase}/generate/${encodeURIComponent(domain)}`)
    if (!res.ok) {
      const body = await res.text().catch(() => '')
      throw new Error(`创建域名邮箱失败: HTTP ${res.status} - ${body}`)
    }
    const data = await res.json() as { address?: string; token?: string; error?: string }
    if (data.error) {
      throw new Error(`创建域名邮箱失败: ${data.error}`)
    }
    if (!data.address || !data.token) {
      throw new Error(`创建域名邮箱返回数据异常: ${JSON.stringify(data)}`)
    }
    return { address: data.address, token: data.token }
  }

  /** 通过 token 查收邮件 */
  async fetchMails(token: string): Promise<TempMailLolEmail[]> {
    const res = await this.fetch(`${this.apiBase}/auth/${token}`)
    if (!res.ok) return []
    const data = await res.json() as { email?: TempMailLolEmail[]; token?: string }
    // 如果 token 无效/过期，返回 { token: "..." } 而非邮件列表
    return data.email ?? []
  }

  /** 等待验证码邮件，轮询直到收到或超时 */
  async waitForCode(
    mailbox: TempMailLolMailbox,
    options: {
      timeoutMs?: number
      intervalMs?: number
      /** 发件人过滤（如 "openai"） */
      fromFilter?: string
    } = {},
  ): Promise<string | null> {
    const { timeoutMs = 120000, intervalMs = 3000, fromFilter } = options
    const deadline = Date.now() + timeoutMs

    while (Date.now() < deadline) {
      const emails = await this.fetchMails(mailbox.token)

      if (emails.length > 0) {
        console.log(`[tempmail.lol] 收到 ${emails.length} 封邮件:`)
        for (const e of emails) {
          console.log(`  - from=${e.from}, subject="${e.subject}", bodyLen=${e.body?.length ?? 0}, htmlLen=${e.html?.length ?? 0}`)
        }
      }

      const filtered = fromFilter
        ? emails.filter(e => e.from.toLowerCase().includes(fromFilter.toLowerCase()))
        : emails

      for (const email of filtered) {
        const code = this.extractCode(email)
        if (code) return code
      }

      await new Promise(r => setTimeout(r, intervalMs))
    }

    return null
  }

  /** 等待指定时间之后的 OTP 验证码（用于 OTP 登录测试） */
  async waitForOtpCode(
    token: string,
    sinceMs: number,
    options: {
      timeoutMs?: number
      intervalMs?: number
      fromFilter?: string
    } = {},
  ): Promise<string> {
    const { timeoutMs = 120000, intervalMs = 3000, fromFilter = 'openai' } = options
    const deadline = Date.now() + timeoutMs
    let attempt = 0

    while (Date.now() < deadline) {
      attempt++
      const emails = await this.fetchMails(token)

      const filtered = emails
        .filter(e => e.from.toLowerCase().includes(fromFilter.toLowerCase()))
        .filter(e => e.date > sinceMs)
        .sort((a, b) => b.date - a.date)

      if (attempt <= 3 || filtered.length > 0) {
        console.log(`[tempmail.lol] 轮询 #${attempt}, 邮件数=${emails.length}, 匹配=${filtered.length}`)
      }

      for (const email of filtered) {
        const code = this.extractCode(email)
        if (code) return code
      }

      await new Promise(r => setTimeout(r, intervalMs))
    }

    throw new Error(`未收到 OTP 验证码邮件（超时 ${timeoutMs / 1000}s）`)
  }

  /** 从邮件内容提取 6 位数字验证码 */
  protected extractCode(email: TempMailLolEmail): string | null {
    console.log(`[tempmail.lol] 提取验证码: from=${email.from}, subject="${email.subject}"`)
    console.log(`[tempmail.lol] body 长度=${email.body?.length ?? 0}, html 长度=${email.html?.length ?? 0}`)

    // 优先使用 html 字段
    let html = email.html

    // 如果 html 为空但 body 看起来像 HTML（包含 < 标签），说明是 quoted-printable 编码
    if (!html && email.body && email.body.includes('<')) {
      html = this.decodeQuotedPrintable(email.body)
      console.log(`[tempmail.lol] body 包含 HTML，已解码 quoted-printable，解码后长度=${html.length}`)
    }

    // 从 HTML 提取验证码
    if (html) {
      // 策略 1: 查找验证码关键词附近的 6 位数字
      const codePatterns = [
        /(?:verification\s+code|verify|code|验证码|OTP)[^\d]{0,200}?(\d{6})/i,
        /(\d{6})[^\d]{0,50}(?:verification|code|验证码|OTP)/i,
        /<td[^>]*>\s*(\d{6})\s*<\/td>/i,
        /font-size:\s*\d+px[^>]*>\s*(\d{6})\s*</i,
        /<strong[^>]*>\s*(\d{6})\s*<\/strong>/i,
        /<span[^>]*>\s*(\d{6})\s*<\/span>/i,
        /<div[^>]*>\s*(\d{6})\s*<\/div>/i,
        /<h[1-4][^>]*>\s*(\d{6})\s*<\/h[1-4]>/i,
        /<p[^>]*>\s*(\d{6})\s*<\/p>/i,
        // 匹配大号字体的数字（OpenAI 验证码通常用大号字体显示）
        /font-size:\s*(?:2[4-9]|[3-9]\d)px[^>]*>\s*(\d{6})\s*</i,
        /letter-spacing:\s*\d+px[^>]*>\s*(\d{6})\s*</i,
      ]
      for (const pattern of codePatterns) {
        const match = html.match(pattern)
        if (match) {
          // 确保匹配到的不是 CSS 颜色值（#xxxxxx）
          const matchIdx = match.index ?? 0
          const before = html.substring(Math.max(0, matchIdx - 1), matchIdx)
          if (before === '#') continue
          console.log(`[tempmail.lol] HTML 模式匹配到验证码: ${match[1]}`)
          return match[1]
        }
      }

      // 策略 2: 收集所有 6 位数字，排除 CSS 颜色值，取第一个
      const allMatches = [...html.matchAll(/(?<!#)\b(\d{6})\b/g)]
      if (allMatches.length > 0) {
        const code = allMatches[0][1]
        console.log(`[tempmail.lol] HTML 中找到 ${allMatches.length} 个6位数（排除颜色值），取第一个: ${code}`)
        return code
      }
    }

    // 回退：从 subject + body 纯文本提取
    const textContent = `${email.subject}\n${email.body}`.trim()
    if (textContent) {
      const textPatterns = [
        /(?:verification\s+code|verify|code|验证码|OTP)[^\d]{0,100}?(\d{6})/i,
        /(\d{6})[^\d]{0,50}(?:verification|code|验证码|OTP)/i,
      ]
      for (const pattern of textPatterns) {
        const match = textContent.match(pattern)
        if (match) {
          console.log(`[tempmail.lol] 文本模式匹配到验证码: ${match[1]}`)
          return match[1]
        }
      }

      // 排除 CSS 颜色值 (#xxxxxx)
      const allMatches = [...textContent.matchAll(/(?<!#)\b(\d{6})\b/g)]
      if (allMatches.length > 0) {
        const code = allMatches[0][1]
        console.log(`[tempmail.lol] 文本中找到 ${allMatches.length} 个6位数，取第一个: ${code}`)
        return code
      }
    }

    console.log(`[tempmail.lol] 未找到验证码`)
    return null
  }

  /** 解码 quoted-printable 编码的文本 */
  private decodeQuotedPrintable(input: string): string {
    // 先处理软换行（=\r\n 或 =\n）
    let decoded = input.replace(/=\r?\n/g, '')
    // 解码 =XX 形式的十六进制编码
    decoded = decoded.replace(/=([0-9A-Fa-f]{2})/g, (_, hex) => {
      return String.fromCharCode(parseInt(hex, 16))
    })
    return decoded
  }

  /** 带代理的 fetch */
  private async fetch(url: string, init?: RequestInit): Promise<Response> {
    if (this.proxy) {
      const { ProxyAgent, setGlobalDispatcher } = await import('undici')
      const dispatcher = new ProxyAgent(this.proxy)
      setGlobalDispatcher(dispatcher)
    }
    return fetch(url, init)
  }
}

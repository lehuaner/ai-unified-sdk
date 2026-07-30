/**
 * 临时邮箱测试辅助 - 基于 temp-mail.io v3 内部接口（无需 API Key）
 *
 * 接口（对齐 examples/tempmal.io/get_temp_mail.py 抓包还原）:
 *   POST https://api.internal.temp-mail.io/api/v3/email/new
 *        请求体(随机分配域名): {"min_name_length": 10, "max_name_length": 10}
 *        请求体(指定域名):     {"name": "<随机名>", "domain": "<可用域名>"}
 *        响应  : {"email": "xxxx@xxxx.com", "token": "xxxx"}
 *   GET  https://api.internal.temp-mail.io/api/v3/domains
 *        响应  : {"domains": [{"name":"xxx.com","type":"public", ...}, ...]}
 *   GET  https://api.internal.temp-mail.io/api/v3/email/{email}/messages
 *        响应  : [{"id","from","subject","created_at", ...}, ...]
 *   GET  https://api.internal.temp-mail.io/api/v3/message/{id}
 *        响应  : {"id","from","to","subject","body_text","body_html","created_at","attachments"}
 *
 * 与 tempmail.lol / lehuan 不同：本接口无需 API Key，改用一组固定的请求头即可访问。
 * 收件箱以「邮箱地址」标识，OTP 查收直接以 email 作为参数（token 字段保留备用）。
 *
 * 关于域名：OpenAI 会整域拒绝部分临时邮箱域名（unsupported_email）。createMailbox 支持
 * 指定式——传入 domain 即可精确创建到该域名的邮箱；是否使用由调用者决定（例如先
 * listDomains() 再挑选一个 OpenAI 支持的域名），本 helper 不强制。
 */

/** temp-mail.io 创建的邮箱信息 */
export interface TempMailIoMailbox {
  /** 完整邮箱地址 */
  address: string
  /** 创建时返回的 token（备用，列表/详情查询使用 email 本身） */
  token: string
}

/** temp-mail.io 邮件内容（已归一化，与 TempEmail 兼容） */
export interface TempMailIoEmail {
  id: string
  from: string
  to: string
  subject: string
  text: string
  html: string
  /** ISO 时间字符串 */
  date: string
  read: boolean
}

/** 邮件列表项（messages 接口返回，不含正文） */
interface TempMailIoMessageMeta {
  id: string
  from: string
  subject: string
  created_at: string
}

/** 邮件详情（message/{id} 接口返回） */
interface TempMailIoMessageDetail {
  id: string
  from: string
  to: string
  subject: string
  body_text: string
  body_html: string
  created_at: string
  attachments?: Array<{ id: string; name: string; size: number }>
}

/** 创建邮箱所需请求头（对齐抓包，无需 API Key） */
const TEMP_MAIL_HEADERS: Record<string, string> = {
  'application-name': 'web',
  'application-version': '4.0.0',
  'x-cors-header': 'iaWg3pchvFx48fY',
  'content-type': 'application/json',
  accept: '*/*',
  origin: 'https://temp-mail.io',
  referer: 'https://temp-mail.io/',
  'user-agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
    '(KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36',
}

/** 生成指定长度的随机邮箱名（小写字母+数字，对齐抓包中的 name 字段，如 "07bwtmt14t"） */
function randomName(len = 10): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
  let s = ''
  for (let i = 0; i < len; i++) {
    s += chars[Math.floor(Math.random() * chars.length)]
  }
  return s
}

export class TempMailIoHelper {
  private apiBase = 'https://api.internal.temp-mail.io'
  private proxy?: string

  constructor(options: { proxy?: string } = {}) {
    this.proxy = options.proxy
  }

  /**
   * 创建临时邮箱。
   * - 不传 domain：服务端随机分配域名（请求体 min/max name length = 10）。
   * - 传 domain：指定式，精确创建到该域名（请求体 { name, domain }），可规避 OpenAI 整域拒绝。
   * 是否指定域名由调用者决定。
   */
  async createMailbox(options: { domain?: string } = {}): Promise<TempMailIoMailbox> {
    const body = options.domain
      ? { name: randomName(10), domain: options.domain }
      : { min_name_length: 10, max_name_length: 10 }

    const res = await this.fetch(`${this.apiBase}/api/v3/email/new`, {
      method: 'POST',
      body: JSON.stringify(body),
    })
    if (!res.ok) {
      const respBody = await res.text().catch(() => '')
      throw new Error(`创建临时邮箱失败: HTTP ${res.status} - ${respBody}`)
    }
    const data = (await res.json()) as { email?: string; token?: string }
    if (!data.email) {
      throw new Error(`创建临时邮箱返回数据异常: ${JSON.stringify(data)}`)
    }
    return { address: data.email, token: data.token ?? '' }
  }

  /** 列出当前可用的收件域名（调用者可用其挑选 OpenAI 支持的域名，规避 unsupported_email） */
  async listDomains(): Promise<string[]> {
    const res = await this.fetch(`${this.apiBase}/api/v3/domains`)
    if (!res.ok) {
      const respBody = await res.text().catch(() => '')
      throw new Error(`获取域名列表失败: HTTP ${res.status} - ${respBody}`)
    }
    const data = (await res.json()) as { domains?: Array<{ name: string }> }
    return (data.domains ?? []).map(d => d.name)
  }

  /** 通过邮箱地址查收邮件（自动拉取每封邮件的正文） */
  async fetchMails(address: string): Promise<TempMailIoEmail[]> {
    // 注意：邮箱地址的 @ 不能编码为 %40，否则服务端返回 "Email not found"（对齐抓包）
    const res = await this.fetch(`${this.apiBase}/api/v3/email/${address}/messages`)
    if (!res.ok) {
      const body = await res.text().catch(() => '')
      console.warn(`[temp-mail.io] 邮件列表接口异常: HTTP ${res.status} ${body.slice(0, 200)}`)
      return []
    }

    const raw = (await res.json()) as TempMailIoMessageMeta[] | { messages?: TempMailIoMessageMeta[] }
    // 接口返回 JSON 数组；防御性处理 { messages: [...] } 结构
    let metas: TempMailIoMessageMeta[] = []
    if (Array.isArray(raw)) {
      metas = raw
    } else if (raw && Array.isArray(raw.messages)) {
      metas = raw.messages
    }
    metas = metas.filter(m => !!m && !!m.id)
    if (metas.length === 0) return []

    // 并发拉取每封邮件的详情（含正文）
    const details = await Promise.all(
      metas.map(async (m): Promise<TempMailIoEmail | null> => {
        try {
          return await this.fetchMessageDetail(m.id, m)
        } catch {
          return null
        }
      }),
    )

    return details.filter((d): d is TempMailIoEmail => d !== null)
  }

  /** 获取单封邮件详情并归一化为 TempMailIoEmail */
  private async fetchMessageDetail(
    id: string,
    meta: TempMailIoMessageMeta,
  ): Promise<TempMailIoEmail | null> {
    const res = await this.fetch(`${this.apiBase}/api/v3/message/${id}`)
    if (!res.ok) {
      const body = await res.text().catch(() => '')
      console.warn(`[temp-mail.io] 邮件详情接口异常: HTTP ${res.status} ${body.slice(0, 120)}`)
      return null
    }
    const d = (await res.json()) as TempMailIoMessageDetail
    return {
      id: d.id ?? meta.id,
      from: d.from ?? meta.from,
      to: d.to ?? '',
      subject: d.subject ?? meta.subject,
      text: d.body_text ?? '',
      html: d.body_html ?? '',
      date: d.created_at ?? meta.created_at,
      read: false,
    }
  }

  /** 等待验证码邮件，轮询直到收到或超时 */
  async waitForCode(
    mailbox: TempMailIoMailbox,
    options: {
      timeoutMs?: number
      intervalMs?: number
      /** 发件人过滤（如 "openai"） */
      fromFilter?: string
    } = {},
  ): Promise<string | null> {
    const { timeoutMs = 120000, intervalMs = 3000, fromFilter } = options
    const deadline = Date.now() + timeoutMs
    let attempt = 0

    while (Date.now() < deadline) {
      attempt++
      const emails = await this.fetchMails(mailbox.address)
      console.log(`[temp-mail.io] 轮询 #${attempt}: 邮件数=${emails.length}`)
      if (emails.length > 0) {
        console.log(`[temp-mail.io] 收到 ${emails.length} 封邮件:`)
        for (const e of emails) {
          console.log(`  - from=${e.from}, subject="${e.subject}", textLen=${e.text?.length ?? 0}, htmlLen=${e.html?.length ?? 0}`)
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
    address: string,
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
      const emails = await this.fetchMails(address)

      const filtered = emails
        .filter(e => e.from.toLowerCase().includes(fromFilter.toLowerCase()))
        .filter(e => new Date(e.date).getTime() > sinceMs)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

      if (attempt <= 3 || filtered.length > 0) {
        console.log(`[temp-mail.io] 轮询 #${attempt}, 邮件数=${emails.length}, 匹配=${filtered.length}`)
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
  protected extractCode(email: TempMailIoEmail): string | null {
    console.log(`[temp-mail.io] 提取验证码: from=${email.from}, subject="${email.subject}"`)
    console.log(`[temp-mail.io] body 长度=${email.text?.length ?? 0}, html 长度=${email.html?.length ?? 0}`)

    // 优先使用 html 字段
    const html = email.html

    if (html) {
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
        /font-size:\s*(?:2[4-9]|[3-9]\d)px[^>]*>\s*(\d{6})\s*</i,
        /letter-spacing:\s*\d+px[^>]*>\s*(\d{6})\s*</i,
      ]
      for (const pattern of codePatterns) {
        const match = html.match(pattern)
        if (match) {
          const matchIdx = match.index ?? 0
          const before = html.substring(Math.max(0, matchIdx - 1), matchIdx)
          if (before === '#') continue
          console.log(`[temp-mail.io] HTML 模式匹配到验证码: ${match[1]}`)
          return match[1]
        }
      }

      const allMatches = [...html.matchAll(/(?<!#)\b(\d{6})\b/g)]
      if (allMatches.length > 0) {
        const code = allMatches[0][1]
        console.log(`[temp-mail.io] HTML 中找到 ${allMatches.length} 个6位数（排除颜色值），取第一个: ${code}`)
        return code
      }
    }

    // 回退：从 subject + text 纯文本提取
    const textContent = `${email.subject}\n${email.text}`.trim()
    if (textContent) {
      const textPatterns = [
        /(?:verification\s+code|verify|code|验证码|OTP)[^\d]{0,100}?(\d{6})/i,
        /(\d{6})[^\d]{0,50}(?:verification|code|验证码|OTP)/i,
      ]
      for (const pattern of textPatterns) {
        const match = textContent.match(pattern)
        if (match) {
          console.log(`[temp-mail.io] 文本模式匹配到验证码: ${match[1]}`)
          return match[1]
        }
      }

      const allMatches = [...textContent.matchAll(/(?<!#)\b(\d{6})\b/g)]
      if (allMatches.length > 0) {
        const code = allMatches[0][1]
        console.log(`[temp-mail.io] 文本中找到 ${allMatches.length} 个6位数，取第一个: ${code}`)
        return code
      }
    }

    console.log(`[temp-mail.io] 未找到验证码`)
    return null
  }

  /** 带默认请求头与代理的 fetch */
  private async fetch(url: string, init?: RequestInit): Promise<Response> {
    const headers: Record<string, string> = {
      ...TEMP_MAIL_HEADERS,
      ...(init?.headers as Record<string, string> | undefined),
    }
    if (this.proxy) {
      const { ProxyAgent, setGlobalDispatcher } = await import('undici')
      setGlobalDispatcher(new ProxyAgent(this.proxy))
    }
    return fetch(url, { ...init, headers })
  }
}

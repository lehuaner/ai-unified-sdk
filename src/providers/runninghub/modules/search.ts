/** RunningHub 搜索/浏览模块 (网页端 Cookie 模拟) */

import type { RHClient } from '../client.js'
import type { SearchResult } from '../types.js'
import { API_PATHS } from '../constants.js'

export interface SearchOptions {
  keyword: string
  page?: number
  size?: number
  sort?: string
  includeDetails?: boolean
}

export interface BrowseOptions {
  page?: number
  size?: number
  sort?: 'RECOMMEND' | 'LATEST' | 'HOT'
  includeDetails?: boolean
}

export class RHSearch {
  private browserSession: {
    headers: Record<string, string>
    initialized: boolean
  } = {
    headers: {},
    initialized: false,
  }

  constructor(private client: RHClient) {}

  /** 初始化浏览器会话 (模拟浏览器 Cookie) */
  private async initBrowserSession(cookie?: string): Promise<void> {
    if (this.browserSession.initialized) return

    const userAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36'

    this.browserSession.headers = {
      'accept': 'application/json, text/plain, */*',
      'accept-language': 'zh-CN,zh;q=0.9',
      'content-type': 'application/json',
      'origin': 'https://www.runninghub.cn',
      'referer': 'https://www.runninghub.cn/',
      'user-agent': userAgent,
    }

    if (cookie) {
      this.browserSession.headers['cookie'] = cookie
    } else {
      // 生成模拟 Cookie
      const gaId = `GA1.1.${Math.floor(Math.random() * 900000000 + 100000000)}.${Math.floor(Date.now() / 1000)}`
      this.browserSession.headers['cookie'] = `_ga=${gaId}; i18n_redirected=zh; rh_cpu_menu_show=true`
    }

    this.browserSession.initialized = true
    this.client.logger.log('debug', 'Browser session initialized')
  }

  /** 搜索工作流 */
  async search(options: SearchOptions): Promise<SearchResult> {
    await this.initBrowserSession()

    this.client.logger.log('info', 'Searching workflows', {
      keyword: options.keyword,
      page: options.page ?? 1,
      size: options.size ?? 30,
    })

    try {
      const resp = await fetch('https://www.runninghub.cn' + API_PATHS.webAppList, {
        method: 'POST',
        headers: this.browserSession.headers,
        body: JSON.stringify({
          size: options.size ?? 30,
          current: options.page ?? 1,
          search: options.keyword,
          sort: options.sort,
        }),
      })

      if (!resp.ok) {
        this.client.logger.log('error', 'Search failed', { status: resp.status })
        throw new Error(`搜索失败 (HTTP ${resp.status})`)
      }

      const data = await resp.json() as { code: number; data: SearchResult }
      if (data.code !== 0) {
        this.client.logger.log('error', 'Search API error', { code: data.code })
        throw new Error(`搜索 API 错误: ${data.code}`)
      }

      this.client.logger.log('info', 'Search results', {
        keyword: options.keyword,
        total: data.data.total,
        count: data.data.records.length,
      })

      return data.data
    } catch (error) {
      this.client.logger.log('error', 'Search error', { error: (error as Error).message })
      throw error
    }
  }

  /** 浏览模板列表 */
  async browse(options: BrowseOptions = {}): Promise<SearchResult> {
    await this.initBrowserSession()

    this.client.logger.log('info', 'Browsing templates', {
      page: options.page ?? 1,
      size: options.size ?? 30,
      sort: options.sort ?? 'RECOMMEND',
    })

    try {
      const resp = await fetch('https://www.runninghub.cn' + API_PATHS.templateList, {
        method: 'POST',
        headers: this.browserSession.headers,
        body: JSON.stringify({
          size: options.size ?? 30,
          current: options.page ?? 1,
          tags: [],
          sort: options.sort ?? 'RECOMMEND',
        }),
      })

      if (!resp.ok) {
        this.client.logger.log('error', 'Browse failed', { status: resp.status })
        throw new Error(`浏览失败 (HTTP ${resp.status})`)
      }

      const data = await resp.json() as { code: number; data: SearchResult }
      if (data.code !== 0) {
        this.client.logger.log('error', 'Browse API error', { code: data.code })
        throw new Error(`浏览 API 错误: ${data.code}`)
      }

      this.client.logger.log('info', 'Browse results', {
        total: data.data.total,
        count: data.data.records.length,
      })

      return data.data
    } catch (error) {
      this.client.logger.log('error', 'Browse error', { error: (error as Error).message })
      throw error
    }
  }

  /** 设置浏览器 Cookie (用于需要认证的搜索) */
  setCookie(cookie: string): void {
    this.browserSession.headers['cookie'] = cookie
    // 从 cookie 中提取 Rh-Accesstoken
    for (const part of cookie.split(';')) {
      const trimmed = part.trim()
      if (trimmed.startsWith('Rh-Accesstoken=')) {
        let token = trimmed.slice('Rh-Accesstoken='.length)
        if (!token.startsWith('Bearer ')) {
          token = 'Bearer ' + token
        }
        this.browserSession.headers['authorization'] = token
        this.client.logger.log('debug', 'Rh-Accesstoken extracted from cookie')
        break
      }
    }
    this.browserSession.initialized = true
  }
}

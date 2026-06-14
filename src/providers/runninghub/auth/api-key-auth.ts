/** RunningHub API Key 认证模块 */

import type { RHClient } from '../client.js'

export interface RHAuthInfo {
  apiKey: string
  valid: boolean
}

export class RHAuth {
  constructor(private client: RHClient) {}

  /** 验证 API Key 是否有效 */
  async validate(apiKey: string): Promise<RHAuthInfo> {
    this.client.logger.log('info', 'Validating API key', {
      keyPrefix: apiKey.slice(0, 8),
    })

    try {
      // 使用账户信息接口验证 Key 有效性
      const resp = await fetch('https://www.runninghub.cn/uc/openapi/accountStatus', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({ apikey: apiKey }),
      })

      if (!resp.ok) {
        this.client.logger.log('warn', 'API key validation failed', { status: resp.status })
        return { apiKey, valid: false }
      }

      const data = await resp.json() as { code: number; data?: { remainCoins?: number } }

      if (data.code !== 0) {
        this.client.logger.log('warn', 'API key invalid', { code: data.code })
        return { apiKey, valid: false }
      }

      this.client.logger.log('info', 'API key valid', {
        coins: data.data?.remainCoins,
      })

      return { apiKey, valid: true }
    } catch (error) {
      this.client.logger.log('error', 'API key validation error', { error: (error as Error).message })
      return { apiKey, valid: false }
    }
  }

  // ── 预留 OAuth/注册接口 (当前未实现) ──

  // async startOAuth(options?: { emailHint?: string }): Promise<OAuthSession> {
  //   throw new NotImplementedError('RunningHub OAuth 登录暂未实现')
  // }

  // async register(options: { email: string; password: string }): Promise<RegisterResult> {
  //   throw new NotImplementedError('RunningHub 注册暂未实现')
  // }
}

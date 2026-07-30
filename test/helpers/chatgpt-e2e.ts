/**
 * ChatGPT E2E 测试辅助函数
 *
 * prepareChatGptE2E 基于 chatgptAccountManager 自动获取一个健康账号，
 * 无可用账号时通过 skipReason 优雅跳过测试，而非直接抛错。
 */

import { ChatGPTProvider } from '../../src/providers/chatgpt/index.js'
import { chatgptAccountManager } from './chatgpt-account.js'
import type { TestEnv } from './env.js'

/** ChatGPT E2E 测试上下文 */
export interface ChatGptE2EContext {
  /** 跳过原因（无可用账号时设置），测试通过该字段决定是否跳过 */
  skipReason?: string
  /** 已认证的 ChatGPTProvider 实例，可用时非空 */
  provider?: ChatGPTProvider
}

/**
 * 准备 ChatGPT E2E 测试上下文
 *
 * 自动初始化账号管理器、获取健康凭据并创建 Provider。
 * 若没有任何可用账号，返回的 context.skipReason 会被置为非空字符串，
 * 测试用例据此优雅跳过。
 */
export async function prepareChatGptE2E(env: TestEnv): Promise<ChatGptE2EContext> {
  await chatgptAccountManager.initialize(env)

  try {
    const cred = await chatgptAccountManager.getCredential(env)

    const provider = new ChatGPTProvider({
      accessToken: cred.accessToken,
      proxy: env.proxy,
    })

    return { provider }
  } catch {
    return { skipReason: '无可用的健康 ChatGPT 账号' }
  }
}

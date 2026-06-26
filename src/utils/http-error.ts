/**
 * HTTP 错误处理工具
 *
 * 统一各 Provider HTTP 客户端中重复的 try/catch + AISDKError 透传 + NetworkError 转换模式。
 */

import { NetworkError, AISDKError } from '../core/errors.js'

/**
 * 包装 HTTP 请求函数，统一处理错误：
 * - AISDKError 及其子类直接透传
 * - 其他错误包装为 NetworkError（retryable: true）
 *
 * @param fn 请求执行函数
 * @param provider Provider 名称
 * @param context 错误上下文描述（如路径或方法名）
 */
export async function safeRequest<T>(
  fn: () => Promise<T>,
  provider: string,
  context?: string,
): Promise<T> {
  try {
    return await fn()
  } catch (error) {
    if (error instanceof AISDKError) throw error
    throw new NetworkError({
      message: `${provider} 网络请求失败${context ? `: ${context}` : ''}: ${(error as Error).message}`,
      retryable: true,
      provider,
      cause: error as Error,
    })
  }
}

/**
 * 检查 HTTP 响应状态码，失败时抛出 NetworkError。
 *
 * @param status HTTP 状态码
 * @param text 响应体文本（用于错误消息）
 * @param provider Provider 名称
 */
export function checkHttpStatus(
  status: number,
  text: string,
  provider: string,
): void {
  if (status >= 400) {
    throw new NetworkError({
      message: `${provider} API 请求失败 (HTTP ${status}): ${text.slice(0, 200)}`,
      retryable: status >= 500,
      provider,
    })
  }
}

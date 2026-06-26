/** 通用重试工具 */

/** 延迟指定毫秒 */
export function sleep(ms: number): Promise<void> {
  return new Promise(r => setTimeout(r, ms))
}

export async function retry<T>(
  fn: () => Promise<T>,
  options: {
    maxRetries?: number
    delay?: number
    backoff?: boolean
    shouldRetry?: (error: Error) => boolean
  } = {},
): Promise<T> {
  const { maxRetries = 3, delay = 1000, backoff = true, shouldRetry } = options
  let lastError: Error = new Error('retry failed')
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn()
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error))
      if (shouldRetry && !shouldRetry(lastError)) throw lastError
      if (attempt >= maxRetries) throw lastError
      const waitMs = backoff ? delay * Math.pow(2, attempt) : delay
      await new Promise(r => setTimeout(r, waitMs))
    }
  }
  throw lastError
}

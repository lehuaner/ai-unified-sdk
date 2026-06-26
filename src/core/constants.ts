/**
 * SDK 通用 HTTP 常量
 *
 * 统一各 Provider 中重复定义的 User-Agent、Sec-Ch-Ua 等浏览器指纹常量。
 * 各 Provider 可按需覆盖。
 */

/** 默认 User-Agent（Chrome 149 on Windows） */
export const DEFAULT_USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36'

/** 默认 Sec-Ch-Ua */
export const DEFAULT_SEC_CH_UA = '"Not?A_Brand";v="8", "Chromium";v="149", "Google Chrome";v="149"'

/** 默认 Sec-Ch-Ua-Mobile */
export const DEFAULT_SEC_CH_UA_MOBILE = '?0'

/** 默认 Sec-Ch-Ua-Platform */
export const DEFAULT_SEC_CH_UA_PLATFORM = '"Windows"'

/** 默认 Accept-Language */
export const DEFAULT_ACCEPT_LANGUAGE = 'zh-CN,zh;q=0.9,en;q=0.8'

/** 默认 Accept-Encoding */
export const DEFAULT_ACCEPT_ENCODING = 'gzip, deflate, br'

/**
 * 构建标准的浏览器请求头集合。
 *
 * @param overrides 需要覆盖的头字段
 * @returns 合并后的请求头
 */
export function buildBrowserHeaders(overrides: Record<string, string> = {}): Record<string, string> {
  return {
    'User-Agent': DEFAULT_USER_AGENT,
    'Accept': '*/*',
    'Accept-Language': DEFAULT_ACCEPT_LANGUAGE,
    'Accept-Encoding': DEFAULT_ACCEPT_ENCODING,
    'Sec-Ch-Ua': DEFAULT_SEC_CH_UA,
    'Sec-Ch-Ua-Mobile': DEFAULT_SEC_CH_UA_MOBILE,
    'Sec-Ch-Ua-Platform': DEFAULT_SEC_CH_UA_PLATFORM,
    ...overrides,
  }
}

/**
 * JWT 解码工具
 *
 * 统一各 Provider 中重复的 JWT payload 解码逻辑。
 */

/** JWT payload 结构 */
export interface JwtPayload {
  [key: string]: unknown
}

/**
 * 解码 JWT token 的 payload 部分。
 *
 * 支持 base64url 和 base64 两种编码方式。
 *
 * @param token JWT token 字符串
 * @returns 解码后的 payload 对象
 * @throws {Error} token 格式无效时抛出
 */
export function decodeJwtPayload(token: string): JwtPayload {
  const parts = token.split('.')
  if (parts.length !== 3) {
    throw new Error('Invalid JWT format: expected 3 parts')
  }
  const payloadStr = parts[1]
  // 优先使用 base64url（JWT 标准），回退到 base64
  try {
    return JSON.parse(Buffer.from(payloadStr, 'base64url').toString('utf8'))
  } catch {
    try {
      return JSON.parse(Buffer.from(payloadStr, 'base64').toString('utf8'))
    } catch {
      throw new Error(`Invalid JWT payload: unable to decode base64/base64url payload`)
    }
  }
}

/**
 * 从 JWT token 中提取过期时间（exp 字段）。
 *
 * @param token JWT token 字符串
 * @returns 过期时间戳（秒），无 exp 字段时返回 0
 */
export function getJwtExpiry(token: string): number {
  const payload = decodeJwtPayload(token)
  return typeof payload.exp === 'number' ? payload.exp : 0
}

/**
 * 判断 JWT token 是否已过期。
 *
 * @param token JWT token 字符串
 * @param leewaySeconds 容忍秒数（提前判定过期），默认 30 秒
 */
export function isJwtExpired(token: string, leewaySeconds = 30): boolean {
  const exp = getJwtExpiry(token)
  if (exp === 0) return false // 无 exp 字段，不判定过期
  return Date.now() / 1000 >= exp - leewaySeconds
}

/**
 * 从 JWT token 中提取 email 字段。
 *
 * @param token JWT token 字符串
 * @returns email 地址，无则返回 undefined
 */
export function getJwtEmail(token: string): string | undefined {
  const payload = decodeJwtPayload(token)
  const email = (payload as Record<string, unknown>).email
  const profile = (payload as Record<string, unknown>)['https://api.openai.com/profile'] as Record<string, unknown> | undefined
  const profileEmail = profile?.email
  return typeof email === 'string' ? email : (typeof profileEmail === 'string' ? profileEmail : undefined)
}

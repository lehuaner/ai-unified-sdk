/**
 * RunningHub 密码哈希工具
 *
 * 当前使用标准 MD5，将来可能变动（加盐、SHA256 等）
 * 统一在此处管理，便于后期修改
 */

import { createHash } from 'node:crypto'

/**
 * 对密码进行哈希处理
 * @param password 明文密码
 * @returns 哈希后的密码
 */
export function hashPassword(password: string): string {
  return createHash('md5').update(password).digest('hex')
}

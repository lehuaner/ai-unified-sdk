/** 生成 UUID v4 */
export function newUuid(): string {
  return crypto.randomUUID()
}

/** PKCE (Proof Key for Code Exchange) 生成工具 */

/** 生成 PKCE code_verifier 和 code_challenge (S256) */
export async function generatePKCE(): Promise<{ codeVerifier: string; codeChallenge: string }> {
  const array = new Uint8Array(32)
  crypto.getRandomValues(array)
  const codeVerifier = base64UrlEncode(array)
  const encoder = new TextEncoder()
  const data = encoder.encode(codeVerifier)
  const hash = await crypto.subtle.digest('SHA-256', data)
  const codeChallenge = base64UrlEncode(new Uint8Array(hash))
  return { codeVerifier, codeChallenge }
}

/** Base64 URL 编码 */
function base64UrlEncode(buffer: Uint8Array): string {
  return Buffer.from(buffer).toString('base64url')
}

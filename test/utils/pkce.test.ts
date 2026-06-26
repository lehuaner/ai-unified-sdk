import { describe, it, expect } from 'vitest'
import { generatePKCE } from '../../src/providers/chatgpt/utils/pkce'

describe('PKCE', () => {
  it('generatePKCE 应生成 codeVerifier 和 codeChallenge', async () => {
    const { codeVerifier, codeChallenge } = await generatePKCE()
    expect(codeVerifier).toBeTruthy()
    expect(codeChallenge).toBeTruthy()
    expect(codeVerifier.length).toBeGreaterThan(0)
    expect(codeChallenge.length).toBeGreaterThan(0)
    expect(codeVerifier).not.toBe(codeChallenge)
  })

  it('generatePKCE 每次应生成不同的值', async () => {
    const first = await generatePKCE()
    const second = await generatePKCE()
    expect(first.codeVerifier).not.toBe(second.codeVerifier)
  })
})

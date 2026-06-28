import { describe, it, expect } from 'vitest'
import { AISDK } from '../../src/sdk'
import { ChatGPTProvider } from '../../src/providers/chatgpt/index'

describe('AISDK', () => {
  it('应正确创建 SDK 实例', () => {
    const sdk = new AISDK()
    expect(sdk).toBeInstanceOf(AISDK)
    expect(sdk.getConfig()).toBeDefined()
    expect(sdk.getConfig().timeout).toBe(30000)
  })

  it('应支持自定义配置', () => {
    const sdk = new AISDK({ config: { timeout: 60000 } })
    expect(sdk.getConfig().timeout).toBe(60000)
  })

  it('应支持注册 ChatGPT Provider', () => {
    const sdk = new AISDK({
      providers: {
        chatgpt: { accessToken: 'test-token' },
      },
    })
    expect(sdk.chatgpt).toBeInstanceOf(ChatGPTProvider)
    expect(sdk.listProviders().length).toBe(1)
    expect(sdk.listProviders()[0].name).toBe('chatgpt')
  })

  it('listCapabilities 应返回已注册 Provider 的能力', () => {
    const sdk = new AISDK({
      providers: {
        chatgpt: {},
      },
    })
    const caps = sdk.listCapabilities()
    expect(caps.length).toBeGreaterThan(0)
    expect(caps.some(c => c.capability === 'chat')).toBe(true)
    expect(caps.some(c => c.capability === 'image-generation')).toBe(true)
  })

  it('getProvider 应在未注册时抛出错误', () => {
    const sdk = new AISDK()
    expect(() => sdk.getProvider('nonexistent')).toThrow()
  })

  it('updateConfig 应更新配置', () => {
    const sdk = new AISDK()
    sdk.updateConfig({ timeout: 120000 })
    expect(sdk.getConfig().timeout).toBe(120000)
  })
})

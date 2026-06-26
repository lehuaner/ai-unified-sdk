/**
 * ByteDance 账户模块单元测试
 *
 * 测试场景：mock ByteDanceClient，验证 AccountModule 正确委托
 */

import { describe, it, expect, vi } from 'vitest'
import { AccountModule } from '../../../../src/providers/bytedance/modules/account.js'
import type { ByteDanceClient } from '../../../../src/providers/bytedance/client.js'
import type { AccountInfo, CreditBalance } from '../../../../src/providers/bytedance/types.js'

function createMockClient(): Pick<ByteDanceClient, 'getAccountInfo' | 'getCreditBalance'> {
  return {
    getAccountInfo: vi.fn(),
    getCreditBalance: vi.fn(),
  }
}

describe('AccountModule', () => {
  it('getAccountInfo 应委托给 ByteDanceClient', async () => {
    const mockClient = createMockClient()
    const expectedInfo: AccountInfo = { email: 'test@example.com', nickname: 'TestUser' }
    mockClient.getAccountInfo = vi.fn().mockResolvedValue(expectedInfo)

    const module = new AccountModule(mockClient as ByteDanceClient)
    const result = await module.getAccountInfo()

    expect(result).toEqual(expectedInfo)
    expect(mockClient.getAccountInfo).toHaveBeenCalledOnce()
  })

  it('getCreditBalance 应委托给 ByteDanceClient', async () => {
    const mockClient = createMockClient()
    const expectedBalance: CreditBalance = {
      vipCredit: 100,
      giftCredit: 50,
      purchaseCredit: 200,
      totalCredits: 350,
    }
    mockClient.getCreditBalance = vi.fn().mockResolvedValue(expectedBalance)

    const module = new AccountModule(mockClient as ByteDanceClient)
    const result = await module.getCreditBalance()

    expect(result).toEqual(expectedBalance)
    expect(mockClient.getCreditBalance).toHaveBeenCalledOnce()
  })

  it('getAccountInfo 失败时应透传错误', async () => {
    const mockClient = createMockClient()
    const error = new Error('网络错误')
    mockClient.getAccountInfo = vi.fn().mockRejectedValue(error)

    const module = new AccountModule(mockClient as ByteDanceClient)
    await expect(module.getAccountInfo()).rejects.toThrow('网络错误')
  })
})

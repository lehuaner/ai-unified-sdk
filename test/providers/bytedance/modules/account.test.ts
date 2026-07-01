/**
 * ByteDance 账户模块单元测试
 *
 * 测试场景：mock ByteDanceClient，验证 AccountModule 正确委托
 * 包括原有方法（getAccountInfo/getCreditBalance）和新增方法
 */

import { describe, it, expect, vi } from 'vitest'
import { AccountModule } from '../../../../src/providers/bytedance/modules/account.js'
import type { ByteDanceClient } from '../../../../src/providers/bytedance/client.js'
import type { AccountInfo, CreditBalance, CreditHistoryItem, UserInfo, SubscriptionInfo, PriceListItem } from '../../../../src/providers/bytedance/types.js'

function createMockClient() {
  return {
    getAccountInfo: vi.fn(),
    getCreditBalance: vi.fn(),
    post: vi.fn(),
    getCommerceBase: vi.fn().mockReturnValue('https://commerce.example.com'),
    getAppId: vi.fn().mockReturnValue('513695'),
    logger: { log: vi.fn() },
  }
}

describe('AccountModule', () => {
  it('getAccountInfo 应委托给 ByteDanceClient', async () => {
    const mockClient = createMockClient()
    const expectedInfo: AccountInfo = { email: 'test@example.com', nickname: 'TestUser' }
    mockClient.getAccountInfo = vi.fn().mockResolvedValue(expectedInfo)

    const module = new AccountModule(mockClient as unknown as ByteDanceClient)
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

    const module = new AccountModule(mockClient as unknown as ByteDanceClient)
    const result = await module.getCreditBalance()

    expect(result).toEqual(expectedBalance)
    expect(mockClient.getCreditBalance).toHaveBeenCalledOnce()
  })

  it('getAccountInfo 失败时应透传错误', async () => {
    const mockClient = createMockClient()
    const error = new Error('网络错误')
    mockClient.getAccountInfo = vi.fn().mockRejectedValue(error)

    const module = new AccountModule(mockClient as unknown as ByteDanceClient)
    await expect(module.getAccountInfo()).rejects.toThrow('网络错误')
  })

  // ── 新增方法测试 ──

  it('getCreditHistory 应调用 POST 并返回积分历史列表', async () => {
    const mockClient = createMockClient()
    const historyList: CreditHistoryItem[] = [
      { id: 'c1', amount: -10, type: 'deduct', description: '生成图片', createdAt: '2026-07-01T00:00:00Z' },
      { id: 'c2', amount: 100, type: 'recharge', description: '充值', createdAt: '2026-06-30T00:00:00Z' },
    ]
    mockClient.post.mockResolvedValue({ ret: '0', data: { list: historyList } })

    const module = new AccountModule(mockClient as unknown as ByteDanceClient)
    const result = await module.getCreditHistory(10, '0')

    expect(result).toEqual(historyList)
    expect(mockClient.post).toHaveBeenCalledWith(
      '/commerce/v1/benefits/user_credit_history',
      { count: 10, cursor: '0' },
      { baseUrl: 'https://commerce.example.com' },
    )
  })

  it('getCreditHistory 应使用默认参数', async () => {
    const mockClient = createMockClient()
    mockClient.post.mockResolvedValue({ ret: '0', data: { list: [] } })

    const module = new AccountModule(mockClient as unknown as ByteDanceClient)
    await module.getCreditHistory()

    expect(mockClient.post).toHaveBeenCalledWith(
      '/commerce/v1/benefits/user_credit_history',
      { count: 20, cursor: '0' },
      { baseUrl: 'https://commerce.example.com' },
    )
  })

  it('getUserInfo 应调用 POST 并返回用户信息', async () => {
    const mockClient = createMockClient()
    const userInfo: UserInfo = { userId: 'u1', nickname: '测试用户', avatar: 'https://example.com/avatar.png', email: 'test@test.com' }
    mockClient.post.mockResolvedValue({ ret: '0', data: userInfo })

    const module = new AccountModule(mockClient as unknown as ByteDanceClient)
    const result = await module.getUserInfo()

    expect(result).toEqual(userInfo)
    expect(mockClient.post).toHaveBeenCalledWith(
      '/mweb/v1/get_user_info',
      {},
    )
  })

  it('getUserInfo 响应无 data 时降级使用顶层字段', async () => {
    const mockClient = createMockClient()
    const resp = { ret: '0', userId: 'u1', nickname: '测试' }
    mockClient.post.mockResolvedValue(resp)

    const module = new AccountModule(mockClient as unknown as ByteDanceClient)
    const result = await module.getUserInfo()

    expect(result).toMatchObject({ userId: 'u1', nickname: '测试' })
  })

  it('getSubscriptionInfo 应调用 POST 并返回会员信息', async () => {
    const mockClient = createMockClient()
    const subInfo: SubscriptionInfo = { level: 'vip', expireTime: '2027-07-01T00:00:00Z', autoRenew: true }
    mockClient.post.mockResolvedValue({ ret: '0', data: subInfo })

    const module = new AccountModule(mockClient as unknown as ByteDanceClient)
    const result = await module.getSubscriptionInfo()

    expect(result).toEqual(subInfo)
    expect(mockClient.post).toHaveBeenCalledWith(
      '/commerce/v1/subscription/user_info',
      { aid: 513695, scene: 'vip', need_sign_info: true },
      { baseUrl: 'https://commerce.example.com' },
    )
  })

  it('getPriceList 应调用 POST 并返回价格列表', async () => {
    const mockClient = createMockClient()
    const priceList: PriceListItem[] = [
      { id: 'p1', name: '月卡', price: 29.9, originalPrice: 49.9, credits: 500 },
    ]
    mockClient.post.mockResolvedValue({ ret: '0', data: { list: priceList } })

    const module = new AccountModule(mockClient as unknown as ByteDanceClient)
    const result = await module.getPriceList()

    expect(result).toEqual(priceList)
    expect(mockClient.post).toHaveBeenCalledWith(
      '/commerce/v1/subscription/price_list',
      { aid: 513695, region: 'cn', platform: 7, scene: 'vip' },
      { baseUrl: 'https://commerce.example.com' },
    )
  })

  it('getPriceList 响应 data 无 list 时返回空数组', async () => {
    const mockClient = createMockClient()
    mockClient.post.mockResolvedValue({ ret: '0', data: {} })

    const module = new AccountModule(mockClient as unknown as ByteDanceClient)
    const result = await module.getPriceList()

    expect(result).toEqual([])
  })

  it('getUnreadCount 应调用 POST 并返回未读消息数', async () => {
    const mockClient = createMockClient()
    mockClient.post.mockResolvedValue({ ret: '0', data: { count: 5 } })

    const module = new AccountModule(mockClient as unknown as ByteDanceClient)
    const result = await module.getUnreadCount()

    expect(result).toBe(5)
    expect(mockClient.post).toHaveBeenCalledWith(
      '/mweb/v1/get_unread_count',
      {},
    )
  })

  it('getUnreadCount 响应无 count 时返回 0', async () => {
    const mockClient = createMockClient()
    mockClient.post.mockResolvedValue({ ret: '0', data: {} })

    const module = new AccountModule(mockClient as unknown as ByteDanceClient)
    const result = await module.getUnreadCount()

    expect(result).toBe(0)
  })

  it('API 业务错误时应抛出错误', async () => {
    const mockClient = createMockClient()
    const error = new Error('API 错误')
    mockClient.post.mockRejectedValue(error)

    const module = new AccountModule(mockClient as unknown as ByteDanceClient)
    await expect(module.getUserInfo()).rejects.toThrow('API 错误')
  })
})

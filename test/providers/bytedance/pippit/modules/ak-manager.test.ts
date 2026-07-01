/**
 * Pippit AK 管理模块单元测试
 *
 * 测试场景 B：mock PippitClient，验证 AkManager 正确调用 API。
 *
 * 覆盖场景：
 * - listAk() 正常返回 AK 列表
 * - createAk() 创建成功，返回新 AK 信息
 * - 创建 AK 时验证 expireDays 和 tokenName 参数透传
 * - API 返回非零 ret 时抛 AISDKError
 */

import { describe, it, expect, vi } from 'vitest'
import { PippitAkManager } from '../../../../../src/providers/bytedance/pippit/modules/ak-manager.js'
import { AISDKError } from '../../../../../src/core/errors.js'
import type { AkInfo, AkCreateResult } from '../../../../../src/providers/bytedance/pippit/types.js'

function createMockClient() {
  return {
    post: vi.fn(),
    logger: { log: vi.fn() },
  }
}

describe('PippitAkManager', () => {
  it('listAk 应返回 AK 列表', async () => {
    const mockClient = createMockClient()
    const akList: AkInfo[] = [
      { akId: 'ak1', token: 'token1', tokenName: 'apikey', tokenStatus: 'active', expiredAt: 1767225600 },
      { akId: 'ak2', token: 'token2', tokenName: 'test-key', tokenStatus: 'active', expiredAt: 1767225600 },
    ]
    mockClient.post.mockResolvedValue({ ak_list: akList })

    const manager = new PippitAkManager(mockClient as any)
    const result = await manager.listAk()

    expect(result).toEqual(akList)
    expect(result).toHaveLength(2)
    expect(mockClient.post).toHaveBeenCalledWith('/api/biz/v1/user/query_ak', {})
  })

  it('listAk 无数据时应返回空数组', async () => {
    const mockClient = createMockClient()
    mockClient.post.mockResolvedValue({})

    const manager = new PippitAkManager(mockClient as any)
    const result = await manager.listAk()

    expect(result).toEqual([])
  })

  it('createAk 应创建成功并返回 AK 信息', async () => {
    const mockClient = createMockClient()
    const expectedResult: AkCreateResult = {
      akId: 'ak3',
      token: 'new_token_abc',
      tokenName: 'apikey',
      expiredAt: 1767225600,
    }
    mockClient.post.mockResolvedValue(expectedResult)

    const manager = new PippitAkManager(mockClient as any)
    const result = await manager.createAk()

    expect(result).toEqual(expectedResult)
    expect(mockClient.post).toHaveBeenCalledWith('/api/biz/v1/user/generate_ak', {
      token_name: 'apikey',
      expire_days: 365,
    })
  })

  it('createAk 应透传 expireDays 和 tokenName 参数', async () => {
    const mockClient = createMockClient()
    mockClient.post.mockResolvedValue({ akId: 'ak4', token: 'token4', tokenName: 'custom-key', expiredAt: 1700000000 })

    const manager = new PippitAkManager(mockClient as any)
    await manager.createAk('custom-key', 30)

    expect(mockClient.post).toHaveBeenCalledWith('/api/biz/v1/user/generate_ak', {
      token_name: 'custom-key',
      expire_days: 30,
    })
  })

  it('createAk 返回缺少 akId 时应抛 AISDKError', async () => {
    const mockClient = createMockClient()
    mockClient.post.mockResolvedValue({ token: 'partial_token' })

    const manager = new PippitAkManager(mockClient as any)
    await expect(manager.createAk()).rejects.toThrow(AISDKError)
  })

  it('API 业务错误时应透传', async () => {
    const mockClient = createMockClient()
    const error = new Error('API 错误')
    mockClient.post.mockRejectedValue(error)

    const manager = new PippitAkManager(mockClient as any)
    await expect(manager.listAk()).rejects.toThrow('API 错误')
  })
})

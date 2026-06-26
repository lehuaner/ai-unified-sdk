/**
 * ByteDance 历史模块单元测试
 *
 * 测试场景：mock ByteDanceClient，验证 HistoryModule 正确委托
 * 以及 getQueueInfo 的错误降级逻辑
 */

import { describe, it, expect, vi } from 'vitest'
import { HistoryModule } from '../../../../src/providers/bytedance/modules/history.js'
import { AISDKError } from '../../../../src/core/errors.js'
import type { ByteDanceClient } from '../../../../src/providers/bytedance/client.js'
import type { HistoryItem } from '../../../../src/providers/bytedance/types.js'

function createMockClient(overrides?: Partial<ByteDanceClient>): ByteDanceClient {
  return {
    getHistoryStatus: vi.fn(),
    pollGenerationResult: vi.fn(),
    post: vi.fn(),
    getAppId: vi.fn().mockReturnValue('513695'),
    logger: { log: vi.fn() },
    ...overrides,
  } as unknown as ByteDanceClient
}

describe('HistoryModule', () => {
  it('getHistoryStatus 应委托给 ByteDanceClient', async () => {
    const mockClient = createMockClient()
    const expectedItem: HistoryItem = { id: 'test-id', status: 50, itemList: [] }
    mockClient.getHistoryStatus = vi.fn().mockResolvedValue(expectedItem)

    const module = new HistoryModule(mockClient)
    const result = await module.getHistoryStatus('test-id')

    expect(result).toEqual(expectedItem)
    expect(mockClient.getHistoryStatus).toHaveBeenCalledWith('test-id')
  })

  it('pollGenerationResult 应委托给 ByteDanceClient', async () => {
    const mockClient = createMockClient()
    const expectedItem: HistoryItem = { id: 'test-id', status: 50, itemList: [] }
    mockClient.pollGenerationResult = vi.fn().mockResolvedValue(expectedItem)

    const module = new HistoryModule(mockClient)
    const result = await module.pollGenerationResult('test-id', 60000)

    expect(result).toEqual(expectedItem)
    expect(mockClient.pollGenerationResult).toHaveBeenCalledWith('test-id', 60000)
  })

  it('getQueueInfo 正常响应应解析队列状态', async () => {
    const mockClient = createMockClient()
    mockClient.post = vi.fn().mockResolvedValue({
      ret: '0',
      data: {
        workspace_list: [
          { status: 20 },
          { status: 20 },
          { status: 30 },
          { status: 50 },
        ],
      },
    })

    const module = new HistoryModule(mockClient)
    const result = await module.getQueueInfo()

    expect(result).toEqual({ pending: 2, processing: 1, completed: 1 })
  })

  it('getQueueInfo 空工作区列表应返回全零', async () => {
    const mockClient = createMockClient()
    mockClient.post = vi.fn().mockResolvedValue({
      ret: '0',
      data: { workspace_list: [] },
    })

    const module = new HistoryModule(mockClient)
    const result = await module.getQueueInfo()

    expect(result).toEqual({ pending: 0, processing: 0, completed: 0 })
  })

  it('getQueueInfo AISDKError 时应降级返回零值（Dreamina HK 不支持）', async () => {
    const mockClient = createMockClient()
    mockClient.post = vi.fn().mockRejectedValue(
      new AISDKError({ message: 'API 错误', code: 'BYTEDANCE_API_ERROR', provider: 'bytedance' }),
    )

    const module = new HistoryModule(mockClient)
    const result = await module.getQueueInfo()

    expect(result).toEqual({ pending: 0, processing: 0, completed: 0 })
  })

  it('getQueueInfo 非 AISDKError 时应透传错误', async () => {
    const mockClient = createMockClient()
    mockClient.post = vi.fn().mockRejectedValue(new Error('网络断开'))

    const module = new HistoryModule(mockClient)
    await expect(module.getQueueInfo()).rejects.toThrow('网络断开')
  })
})

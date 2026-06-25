/** RunningHub Model 模块单元测试 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { RHModel } from '../../../../src/providers/runninghub/modules/model.js'

describe('RHModel', () => {
  let model: RHModel

  beforeEach(() => {
    const mockLogger = { log: vi.fn() }
    model = new RHModel({
      post: vi.fn(),
      postJson: vi.fn(),
      getRaw: vi.fn().mockResolvedValue(''),
      logger: mockLogger,
    } as any)
  })

  describe('run', () => {
    it('should throw for unknown model', async () => {
      await expect(model.run('nonexistent', {})).rejects.toThrow('未知模型')
    })
  })

  describe('discovery', () => {
    it('should have a model discovery instance', () => {
      expect(model.discovery).toBeDefined()
    })
  })
})

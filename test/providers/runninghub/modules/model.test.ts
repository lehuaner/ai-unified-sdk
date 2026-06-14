/** RunningHub Model 模块单元测试 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { RHModel } from '../../../../src/providers/runninghub/modules/model.js'
import { MODEL_REGISTRY } from '../../../../src/providers/runninghub/constants.js'

describe('RHModel', () => {
  let model: RHModel

  beforeEach(() => {
    const mockLogger = { log: vi.fn() }
    model = new RHModel({
      post: vi.fn(),
      logger: mockLogger,
    } as any)
  })

  describe('list', () => {
    it('should return all models', () => {
      const models = model.list()
      expect(Object.keys(models).length).toBeGreaterThan(0)
      expect(models['vidu-i2v-q2-pro']).toBeDefined()
      expect(models['suno-single-v5']).toBeDefined()
    })
  })

  describe('listByCategory', () => {
    it('should group models by category', () => {
      const categories = model.listByCategory()
      expect(categories['vidu']).toBeDefined()
      expect(categories['kling']).toBeDefined()
      expect(categories['hailuo']).toBeDefined()
      expect(categories['suno']).toBeDefined()
    })
  })

  describe('getModel', () => {
    it('should return model info for valid model', () => {
      const info = model.getModel('vidu-i2v-q2-pro')
      expect(info).toBeDefined()
      expect(info?.endpoint).toBe('/openapi/v2/vidu/image-to-video-q2-pro')
      expect(info?.description).toBe('Vidu 图生视频 Q2 Pro')
    })

    it('should return undefined for invalid model', () => {
      const info = model.getModel('nonexistent-model')
      expect(info).toBeUndefined()
    })
  })

  describe('run', () => {
    it('should throw for unknown model', async () => {
      await expect(model.run('nonexistent', {})).rejects.toThrow('未知模型')
    })
  })
})

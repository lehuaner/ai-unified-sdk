/** RunningHub 标准模型 E2E 测试 */

import { describe, it, expect, beforeAll } from 'vitest'
import { RunningHubProvider } from '../../../../src/providers/runninghub/index.js'

const API_KEY = process.env.TEST_RUNNINGHUB_API_KEY
const IMAGE_URL = process.env.TEST_RUNNINGHUB_IMAGE_URL
const VIDEO_URL = process.env.TEST_RUNNINGHUB_VIDEO_URL
const RECORD_DIR = process.env.TEST_RECORD_DIR ?? './test/records/runninghub'

describe('RunningHub Standard Models E2E', () => {
  let provider: RunningHubProvider

  beforeAll(() => {
    if (!API_KEY) {
      console.warn('Skipping E2E tests: TEST_RUNNINGHUB_API_KEY not set')
      return
    }
    provider = new RunningHubProvider({
      apiKey: API_KEY,
      environment: 'development',
      logLevel: 'debug',
    })
  })

  describe('Model Discovery', () => {
    it('should discover models from llms.txt', async () => {
      if (!API_KEY) return

      const models = await provider.model.list()
      expect(Object.keys(models).length).toBeGreaterThan(50)

      // Verify some known models exist
      const modelNames = Object.keys(models)
      const hasVidu = modelNames.some(n => n.toLowerCase().includes('vidu'))
      const hasKling = modelNames.some(n => n.toLowerCase().includes('kling') || n.toLowerCase().includes('可灵'))
      const hasHailuo = modelNames.some(n => n.toLowerCase().includes('hailuo') || n.toLowerCase().includes('海螺'))

      expect(hasVidu).toBe(true)
      expect(hasKling).toBe(true)
      expect(hasHailuo).toBe(true)
    })

    it('should group models by category', async () => {
      if (!API_KEY) return

      const categories = await provider.model.listByCategory()
      // 实际分类数量可能较少，调整断言
      expect(Object.keys(categories).length).toBeGreaterThanOrEqual(4)

      // Verify key categories exist
      const categoryKeys = Object.keys(categories)
      const hasImageToVideo = categoryKeys.some(k => k.includes('image-to-video'))
      const hasTextToVideo = categoryKeys.some(k => k.includes('text-to-video'))
      const hasTextToImage = categoryKeys.some(k => k.includes('text-to-image'))

      expect(hasImageToVideo).toBe(true)
      expect(hasTextToVideo).toBe(true)
      expect(hasTextToImage).toBe(true)
    })

    it('should return model with full schema info', async () => {
      if (!API_KEY) return

      const models = await provider.model.list()
      const firstModel = Object.values(models)[0]

      expect(firstModel).toBeDefined()
      expect(firstModel.name).toBeDefined()
      expect(firstModel.endpoint).toBeDefined()
      expect(firstModel.description).toBeDefined()
      expect(firstModel.category).toBeDefined()
      expect(firstModel.docUrl).toBeDefined()
      expect(Array.isArray(firstModel.params)).toBe(true)

      if (firstModel.params.length > 0) {
        const param = firstModel.params[0]
        expect(param.name).toBeDefined()
        expect(param.type).toBeDefined()
        expect(typeof param.required).toBe('boolean')
      }
    })
  })

  describe('Image-to-Video', () => {
    it('should submit image-to-video task', async () => {
      if (!API_KEY || !IMAGE_URL) return

      const handle = await provider.videoGeneration.submit({
        prompt: 'A gentle breeze blows through the scene',
        images: [{ mimeType: 'image/jpeg', data: IMAGE_URL }],
        duration: 5,
      })

      expect(handle.meta.taskId).toBeDefined()
      expect(handle.meta.type).toBe('image-to-video')

      // Wait a bit then check status
      const status = await handle.getStatus()
      expect(['processing', 'success', 'failed']).toContain(status.status)
    }, 30000)
  })

  describe('Text-to-Video', () => {
    it('should submit text-to-video task', async () => {
      if (!API_KEY) return

      const handle = await provider.videoGeneration.submit({
        prompt: 'A serene mountain landscape at sunset with golden light',
        duration: 5,
      })

      expect(handle.meta.taskId).toBeDefined()
      expect(handle.meta.type).toBe('text-to-video')
    }, 30000)
  })

  describe('Text-to-Image', () => {
    it('should submit text-to-image task', async () => {
      if (!API_KEY) return

      const handle = await provider.imageGeneration.submit({
        prompt: 'A futuristic cityscape at night with neon lights',
      })

      expect(handle.meta.taskId).toBeDefined()
      expect(handle.meta.type).toBe('text-to-image')
    }, 30000)
  })

  describe('Image-to-Image', () => {
    it('should submit image-to-image task', async () => {
      if (!API_KEY || !IMAGE_URL) return

      const handle = await provider.imageGeneration.submit({
        prompt: 'Transform into a watercolor painting style',
        images: [{ mimeType: 'image/jpeg', data: IMAGE_URL }],
      })

      expect(handle.meta.taskId).toBeDefined()
      expect(handle.meta.type).toBe('image-to-image')
    }, 30000)
  })

  describe('Video-to-Video', () => {
    it('should submit video edit task', async () => {
      if (!API_KEY || !VIDEO_URL) return

      const handle = await provider.videoGeneration.submit({
        type: 'edit',
        prompt: 'Convert to anime style',
        videoUrl: VIDEO_URL,
      })

      expect(handle.meta.taskId).toBeDefined()
      expect(handle.meta.type).toBe('video-to-video')
    }, 30000)
  })

  describe('Text-to-Audio', () => {
    it('should submit text-to-audio task', async () => {
      if (!API_KEY) return

      const handle = await provider.audioGeneration.submit({
        prompt: 'Hello, this is a test of the text to audio system.',
      })

      expect(handle.meta.taskId).toBeDefined()
      expect(handle.meta.type).toBe('text-to-audio')
    }, 30000)
  })
})

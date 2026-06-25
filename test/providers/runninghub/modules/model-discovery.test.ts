/** RunningHub ModelDiscovery 单元测试 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ModelDiscovery } from '../../../../src/providers/runninghub/modules/model-discovery.js'

describe('ModelDiscovery', () => {
  let discovery: ModelDiscovery
  const mockLogger = { log: vi.fn() }
  const mockClient = { logger: mockLogger, getRaw: vi.fn() }

  beforeEach(() => {
    vi.clearAllMocks()
    discovery = new ModelDiscovery(mockClient as any)
  })

  describe('parseLlmsTxt', () => {
    it('should parse standard model API entries from llms.txt', async () => {
      const llmsTxt = `# RunningHub-API

## API Docs
- 标准模型API > 视频生成与处理 > image-to-video > Vidu [Vidu-图生视频-q2-pro](https://example.com/api-123.md): 这是一个测试描述
- 标准模型API > 视频生成与处理 > text-to-video > 海螺 [海螺-02-pro](https://example.com/api-456.md): 另一个测试描述
- AI 应用 [发起AI应用任务](https://example.com/api-789.md): 这不是标准模型API
`

      // Access private method via (discovery as any)
      const entries = (discovery as any).parseLlmsTxt(llmsTxt)

      expect(entries).toHaveLength(2)
      expect(entries[0].name).toBe('Vidu-图生视频-q2-pro')
      expect(entries[0].category).toBe('视频生成与处理/image-to-video')
      expect(entries[0].url).toBe('https://example.com/api-123.md')
      expect(entries[1].name).toBe('海螺-02-pro')
      expect(entries[1].category).toBe('视频生成与处理/text-to-video')
    })

    it('should return empty array for content with no standard model entries', async () => {
      const llmsTxt = `- AI 应用 [发起AI应用任务](https://example.com/api.md): 测试
- ComfyUI 工作流 [发起任务](https://example.com/api2.md): 测试`

      const entries = (discovery as any).parseLlmsTxt(llmsTxt)
      expect(entries).toHaveLength(0)
    })
  })

  describe('parseOpenApiSpec', () => {
    it('should extract endpoint and params from OpenAPI YAML', async () => {
      const yaml = `
paths:
  /openapi/v2/vidu/image-to-video-q2-pro:
    post:
      summary: Vidu-图生视频-q2-pro
      requestBody:
        content:
          application/json:
            schema:
              type: object
              properties:
                prompt:
                  type: string
                  description: prompt
                imageUrl:
                  type: string
                  format: uri
                  description: imageUrl
                duration:
                  type: string
                  enum:
                    - '5'
                    - '10'
                  default: '5'
                  description: duration
              required:
                - prompt
                - imageUrl
                - duration
`

      const spec = (discovery as any).parseOpenApiSpec(yaml)

      expect(spec).not.toBeNull()
      expect(spec.endpoint).toBe('/openapi/v2/vidu/image-to-video-q2-pro')
      expect(spec.params).toHaveLength(3)

      const promptParam = spec.params.find((p: any) => p.name === 'prompt')
      expect(promptParam.type).toBe('string')
      expect(promptParam.required).toBe(true)

      const durationParam = spec.params.find((p: any) => p.name === 'duration')
      expect(durationParam.enum).toEqual(['5', '10'])
      expect(durationParam.default).toBe('5')
    })

    it('should return null for invalid YAML', async () => {
      const spec = (discovery as any).parseOpenApiSpec('not valid yaml')
      expect(spec).toBeNull()
    })
  })

  describe('isCacheValid', () => {
    it('should return false when cache is empty', () => {
      const valid = (discovery as any).isCacheValid()
      expect(valid).toBe(false)
    })

    it('should return true when cache is fresh', () => {
      ;(discovery as any).cache = {
        models: new Map([['test', { name: 'test' }]]),
        lastUpdated: Date.now(),
      }
      const valid = (discovery as any).isCacheValid()
      expect(valid).toBe(true)
    })

    it('should return false when cache is expired', () => {
      ;(discovery as any).cache = {
        models: new Map([['test', { name: 'test' }]]),
        lastUpdated: Date.now() - 25 * 60 * 60 * 1000, // 25 hours ago
      }
      const valid = (discovery as any).isCacheValid()
      expect(valid).toBe(false)
    })
  })
})

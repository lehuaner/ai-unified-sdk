TEST_PROXY=http://127.0.0.1:7890
TEST_TEMP_MAIL_API_BASE=https://temp-mail.xxxxx.com
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { RHClient } from '../../../src/providers/runninghub/client.js'

describe('RHClient', () => {
  let client: RHClient

  beforeEach(() => {
    client = new RHClient({
      apiKey: 'test-api-key',
      logLevel: 'silent',
    })
  })

  describe('post', () => {
    it('should send POST request with auth headers', async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ code: 0, message: 'ok', data: { taskId: '123' } }),
      })
      vi.stubGlobal('fetch', mockFetch)

      const result = await client.post('/test', { key: 'value' })

      expect(mockFetch).toHaveBeenCalledWith(
        'https://www.runninghub.cn/test',
        expect.objectContaining({
          method: 'POST',
          headers: expect.objectContaining({
            'Authorization': 'Bearer test-api-key',
          }),
        }),
      )
      expect(result).toEqual({ taskId: '123' })

      vi.unstubAllGlobals()
    })

    it('should throw NetworkError on HTTP error', async () => {
      vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        text: () => Promise.resolve('Internal Server Error'),
      }))

      await expect(client.post('/test', {})).rejects.toThrow('RunningHub API 请求失败')

      vi.unstubAllGlobals()
    })

    it('should throw AISDKError on API error code', async () => {
      vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ code: 1001, message: 'Invalid API key', data: null }),
      }))

      await expect(client.post('/test', {})).rejects.toThrow('RunningHub API 错误')

      vi.unstubAllGlobals()
    })
  })

  describe('get', () => {
    it('should send GET request with query params', async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ code: 0, data: { list: [] } }),
      })
      vi.stubGlobal('fetch', mockFetch)

      const result = await client.get('/test', { page: '1', size: '10' })

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('/test?page=1&size=10'),
        expect.anything(),
      )
      expect(result).toEqual({ list: [] })

      vi.unstubAllGlobals()
    })
  })
})

import { describe, it, expect } from 'vitest'
import { mergeConfig, DEFAULT_CONFIG } from '../../src/core/config'

describe('SDKConfig', () => {
  it('DEFAULT_CONFIG 应包含所有必要字段', () => {
    expect(DEFAULT_CONFIG.timeout).toBe(30000)
    expect(DEFAULT_CONFIG.maxRetries).toBe(3)
    expect(DEFAULT_CONFIG.retryDelay).toBe(1000)
    expect(DEFAULT_CONFIG.maxConcurrency).toBe(3)
    expect(DEFAULT_CONFIG.logLevel).toBe('warn')
    expect(DEFAULT_CONFIG.cacheEnabled).toBe(false)
    expect(DEFAULT_CONFIG.maxImageSize).toBe(20 * 1024 * 1024)
    expect(DEFAULT_CONFIG.maxFileSize).toBe(50 * 1024 * 1024)
    expect(DEFAULT_CONFIG.allowedImageTypes).toContain('image/png')
    expect(DEFAULT_CONFIG.allowedFileTypes).toContain('application/pdf')
  })

  it('mergeConfig 应正确覆盖配置', () => {
    const merged = mergeConfig(DEFAULT_CONFIG, { timeout: 60000 }, { maxRetries: 5 })
    expect(merged.timeout).toBe(60000)
    expect(merged.maxRetries).toBe(5)
    expect(merged.retryDelay).toBe(DEFAULT_CONFIG.retryDelay)
  })

  it('mergeConfig 应跳过 undefined 覆盖', () => {
    const merged = mergeConfig(DEFAULT_CONFIG, undefined, { timeout: 60000 })
    expect(merged.timeout).toBe(60000)
    expect(merged.maxRetries).toBe(DEFAULT_CONFIG.maxRetries)
  })
})

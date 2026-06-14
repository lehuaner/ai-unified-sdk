import { describe, it, expect } from 'vitest'
import {
  BASE_URL,
  DEFAULT_CLIENT_VERSION,
  DEFAULT_CLIENT_BUILD_NUMBER,
  CODEX_IMAGE_MODEL,
  SEARCH_MODEL,
  IMAGE_POLL_TIMEOUT_SECS,
  EDITABLE_ZIP_MIME_TYPES,
  EDITABLE_PSD_MIME_TYPES,
  EDITABLE_PPT_MIME_TYPES,
} from '../../../src/providers/chatgpt/constants'

describe('ChatGPT Constants', () => {
  it('BASE_URL 应为 ChatGPT 官网', () => {
    expect(BASE_URL).toBe('https://chatgpt.com')
  })

  it('DEFAULT_CLIENT_VERSION 应为非空字符串', () => {
    expect(DEFAULT_CLIENT_VERSION).toBeTruthy()
    expect(typeof DEFAULT_CLIENT_VERSION).toBe('string')
  })

  it('EDITABLE_ZIP_MIME_TYPES 应包含 zip 类型', () => {
    expect(EDITABLE_ZIP_MIME_TYPES.has('application/zip')).toBe(true)
  })

  it('IMAGE_POLL_TIMEOUT_SECS 应为正数', () => {
    expect(IMAGE_POLL_TIMEOUT_SECS).toBeGreaterThan(0)
  })
})

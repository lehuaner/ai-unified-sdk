import { describe, it, expect } from 'vitest'
import { base64ToBuffer, bufferToBase64, isDataUri, extractMimeFromDataUri } from '../../src/utils/base64'

describe('Base64 Utils', () => {
  it('base64ToBuffer 应正确解码', () => {
    const b64 = Buffer.from('hello world').toString('base64')
    const buf = base64ToBuffer(b64)
    expect(buf.toString()).toBe('hello world')
  })

  it('base64ToBuffer 应处理 data URI', () => {
    const b64 = Buffer.from('hello').toString('base64')
    const buf = base64ToBuffer(`data:image/png;base64,${b64}`)
    expect(buf.toString()).toBe('hello')
  })

  it('bufferToBase64 应正确编码', () => {
    const buf = Buffer.from('test')
    const b64 = bufferToBase64(buf)
    expect(Buffer.from(b64, 'base64').toString()).toBe('test')
  })

  it('isDataUri 应正确判断', () => {
    expect(isDataUri('data:image/png;base64,abc')).toBe(true)
    expect(isDataUri('not a data uri')).toBe(false)
  })

  it('extractMimeFromDataUri 应提取 MIME', () => {
    expect(extractMimeFromDataUri('data:image/png;base64,abc')).toBe('image/png')
    expect(extractMimeFromDataUri('data:text/plain;base64,abc')).toBe('text/plain')
  })
})

import { describe, it, expect } from 'vitest'
import { toBuffer, validateImage, validateFile } from '../../src/utils/file'
import { FileValidationError } from '../../src/core/errors'

describe('File Utils', () => {
  it('toBuffer 应转换 Buffer', () => {
    const buf = Buffer.from('test')
    expect(toBuffer(buf)).toBe(buf)
  })

  it('toBuffer 应转换 ArrayBuffer', () => {
    const ab = new ArrayBuffer(4)
    const buf = toBuffer(ab)
    expect(buf).toBeInstanceOf(Buffer)
  })

  it('toBuffer 应转换 base64 字符串', () => {
    const b64 = Buffer.from('test').toString('base64')
    const buf = toBuffer(b64)
    expect(buf.toString()).toBe('test')
  })

  it('validateImage 应拒绝不支持的 MIME 类型', () => {
    expect(() =>
      validateImage({ data: Buffer.from('test'), mimeType: 'text/plain' }),
    ).toThrow(FileValidationError)
  })

  it('validateImage 应拒绝超大图片', () => {
    const bigData = Buffer.alloc(21 * 1024 * 1024)
    expect(() =>
      validateImage({ data: bigData, mimeType: 'image/png' }, { maxSize: 20 * 1024 * 1024 }),
    ).toThrow(FileValidationError)
  })

  it('validateFile 应拒绝不支持的文件类型', () => {
    expect(() =>
      validateFile(Buffer.from('test'), 'application/exe', { allowedTypes: ['application/pdf'] }),
    ).toThrow(FileValidationError)
  })
})

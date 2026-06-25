import { FileValidationError } from '../core/errors.js'
import { base64ToBuffer } from './base64.js'

const DEFAULT_MAX_IMAGE_SIZE = 20 * 1024 * 1024
const DEFAULT_MAX_FILE_SIZE = 50 * 1024 * 1024
const DEFAULT_ALLOWED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif']

/** 图片输入（校验用） */
export interface ImageInput {
  mimeType: string
  data: Buffer | ArrayBuffer | string
}

/** 将 Buffer/ArrayBuffer/base64 统一转为 Buffer */
export function toBuffer(input: Buffer | ArrayBuffer | string): Buffer {
  if (Buffer.isBuffer(input)) return input
  if (input instanceof ArrayBuffer) return Buffer.from(input)
  return base64ToBuffer(input)
}

/** 校验图片 */
export function validateImage(
  input: ImageInput,
  options?: { maxSize?: number; allowedTypes?: string[] },
): void {
  const maxSize = options?.maxSize ?? DEFAULT_MAX_IMAGE_SIZE
  const allowedTypes = options?.allowedTypes ?? DEFAULT_ALLOWED_IMAGE_TYPES
  if (!allowedTypes.includes(input.mimeType)) {
    throw new FileValidationError({
      message: `不支持的图片格式: ${input.mimeType}，允许: ${allowedTypes.join(', ')}`,
    })
  }
  const buf = toBuffer(input.data)
  if (buf.length > maxSize) {
    throw new FileValidationError({
      message: `图片大小 ${buf.length} 超过限制 ${maxSize}`,
    })
  }
}

/** 校验文件 */
export function validateFile(
  data: Buffer,
  mimeType: string,
  options?: { maxSize?: number; allowedTypes?: string[] },
): void {
  const maxSize = options?.maxSize ?? DEFAULT_MAX_FILE_SIZE
  const allowedTypes = options?.allowedTypes
  if (allowedTypes && !allowedTypes.includes(mimeType)) {
    throw new FileValidationError({ message: `不支持的文件格式: ${mimeType}` })
  }
  if (data.length > maxSize) {
    throw new FileValidationError({ message: `文件大小 ${data.length} 超过限制 ${maxSize}` })
  }
}

/**
 * 从图片二进制数据中解析宽高（支持 PNG、JPEG、GIF、WebP）
 *
 * 不依赖外部库，直接读取文件头：
 * - PNG: IHDR chunk 中 bytes 16-23
 * - JPEG: 扫描 SOF0/SOF2 marker
 * - GIF: logical screen descriptor bytes 6-9
 * - WebP: VP8/VP8L chunk
 */
export function parseImageDimensions(data: Buffer): { width: number; height: number } {
  // PNG: signature (8 bytes) + IHDR chunk length (4) + type (4) + width (4) + height (4)
  if (data.length >= 24 && data[0] === 0x89 && data[1] === 0x50) {
    return {
      width: data.readUInt32BE(16),
      height: data.readUInt32BE(20),
    }
  }

  // GIF: GIF87a/GIF89a + logical screen width (2 LE) + height (2 LE)
  if (data.length >= 10 && data[0] === 0x47 && data[1] === 0x49 && data[2] === 0x46) {
    return {
      width: data.readUInt16LE(6),
      height: data.readUInt16LE(8),
    }
  }

  // JPEG: scan for SOF0 (0xFFC0) or SOF2 (0xFFC2) marker
  if (data.length >= 2 && data[0] === 0xFF && data[1] === 0xD8) {
    let offset = 2
    while (offset < data.length - 9) {
      if (data[offset] !== 0xFF) break
      const marker = data[offset + 1]
      // SOF0, SOF1, SOF2 (progressive)
      if (marker === 0xC0 || marker === 0xC1 || marker === 0xC2) {
        return {
          height: data.readUInt16BE(offset + 5),
          width: data.readUInt16BE(offset + 7),
        }
      }
      // Skip to next marker (length is big-endian uint16 at offset+2)
      if (marker === 0xD8 || marker === 0xD9 || (marker >= 0xD0 && marker <= 0xD7)) {
        offset += 2 // no length field
      } else {
        const segLen = data.readUInt16BE(offset + 2)
        offset += 2 + segLen
      }
    }
  }

  // WebP: RIFF header + VP8/VP8L chunk
  if (data.length >= 30 && data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP') {
    const chunkFourCC = data.toString('ascii', 12, 16)
    if (chunkFourCC === 'VP8 ' && data.length >= 30) {
      // Lossy VP8: width/height in bits parser, at offset 26-29
      const w = data.readUInt16LE(26) & 0x3FFF
      const h = data.readUInt16LE(28) & 0x3FFF
      return { width: w, height: h }
    }
    if (chunkFourCC === 'VP8L' && data.length >= 25) {
      // Lossless VP8L: width/height packed in 28 bits at offset 21
      const bits = data.readUInt32LE(21)
      return {
        width: (bits & 0x3FFF) + 1,
        height: ((bits >> 14) & 0x3FFF) + 1,
      }
    }
  }

  return { width: 0, height: 0 }
}

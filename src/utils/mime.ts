/**
 * MIME 类型猜测工具
 *
 * 统一各 Provider 中重复的文件扩展名到 MIME 类型映射逻辑。
 */

/** 常见文件扩展名到 MIME 类型的映射 */
const MIME_MAP: Record<string, string> = {
  // 图片
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.bmp': 'image/bmp',
  '.svg': 'image/svg+xml',
  '.tiff': 'image/tiff',
  // 视频
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.avi': 'video/x-msvideo',
  '.mov': 'video/quicktime',
  '.mkv': 'video/x-matroska',
  '.flv': 'video/x-flv',
  // 音频
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.flac': 'audio/flac',
  '.aac': 'audio/aac',
  '.m4a': 'audio/mp4',
  // 3D
  '.gltf': 'model/gltf+json',
  '.glb': 'model/gltf-binary',
  '.obj': 'model/obj',
  '.fbx': 'model/fbx',
  // 文档
  '.pdf': 'application/pdf',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.psd': 'image/vnd.adobe.photoshop',
  '.zip': 'application/zip',
}

/**
 * 根据文件名猜测 MIME 类型。
 *
 * @param filename 文件名或文件路径
 * @returns MIME 类型字符串，无法识别时返回 'application/octet-stream'
 */
export function guessMimeType(filename: string): string {
  const lower = filename.toLowerCase()
  const dotIndex = lower.lastIndexOf('.')
  if (dotIndex < 0) return 'application/octet-stream'
  const ext = lower.slice(dotIndex)
  return MIME_MAP[ext] ?? 'application/octet-stream'
}

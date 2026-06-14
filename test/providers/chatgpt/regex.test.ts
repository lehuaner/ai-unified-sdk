import { describe, it, expect } from 'vitest'
import {
  isContentPolicyError,
  isModelTextReplyInsteadOfImage,
  isTokenInvalidError,
  isTlsConnectionError,
  isConnectionTimeoutError,
  isHttp2ProtocolError,
  isSupportedImageModel,
  isCodexImageModel,
  splitImageModel,
  extractConversationId,
  extractFileIds,
  extractSedimentIds,
} from '../../../src/providers/chatgpt/regex'

describe('ChatGPT Regex Utils', () => {
  describe('isContentPolicyError', () => {
    it('应检测内容政策违规', () => {
      expect(isContentPolicyError('内容政策违规')).toBe(true)
      expect(isContentPolicyError('moderation blocked')).toBe(true)
      expect(isContentPolicyError('cannot generate nudity')).toBe(true)
      expect(isContentPolicyError('正常消息')).toBe(false)
    })
  })

  describe('isTokenInvalidError', () => {
    it('应检测 token 失效', () => {
      expect(isTokenInvalidError('token_invalidated')).toBe(true)
      expect(isTokenInvalidError('token_revoked')).toBe(true)
      expect(isTokenInvalidError('正常错误')).toBe(false)
    })
  })

  describe('isSupportedImageModel', () => {
    it('应判断支持的图片模型', () => {
      expect(isSupportedImageModel('gpt-image-2')).toBe(true)
      expect(isSupportedImageModel('codex-gpt-image-2')).toBe(true)
      expect(isSupportedImageModel('auto')).toBe(true)
      expect(isSupportedImageModel('gpt-4')).toBe(false)
    })
  })

  describe('isCodexImageModel', () => {
    it('应判断 codex 图片模型', () => {
      expect(isCodexImageModel('codex-gpt-image-2')).toBe(true)
      expect(isCodexImageModel('gpt-image-2')).toBe(false)
    })
  })

  describe('splitImageModel', () => {
    it('应拆分模型前缀', () => {
      expect(splitImageModel('plus:gpt-image-2')).toEqual(['plus', 'gpt-image-2'])
      expect(splitImageModel('gpt-image-2')).toEqual(['', 'gpt-image-2'])
    })
  })

  describe('extractConversationId', () => {
    it('应提取 conversation_id', () => {
      const payload = '{"conversation_id":"abc-123","model":"auto"}'
      expect(extractConversationId(payload)).toBe('abc-123')
    })

    it('无 conversation_id 应返回空字符串', () => {
      expect(extractConversationId('{"model":"auto"}')).toBe('')
    })
  })

  describe('extractFileIds', () => {
    it('应提取 file-service:// ID', () => {
      const payload = '"asset_pointer":"file-service://file_abc123"'
      const ids = extractFileIds(payload)
      expect(ids).toContain('file_abc123')
    })
  })

  describe('extractSedimentIds', () => {
    it('应提取 sediment:// ID', () => {
      const payload = '"asset_pointer":"sediment://sed_xyz789"'
      const ids = extractSedimentIds(payload)
      expect(ids).toContain('sed_xyz789')
    })
  })
})

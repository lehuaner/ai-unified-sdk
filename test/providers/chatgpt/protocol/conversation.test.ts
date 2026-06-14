import { describe, it, expect } from 'vitest'
import {
  createConversationState,
  sanitizeOutputText,
  stripHistory,
  updateConversationState,
} from '../../../../src/providers/chatgpt/protocol/conversation'

describe('Conversation Protocol', () => {
  describe('createConversationState', () => {
    it('应创建空状态', () => {
      const state = createConversationState()
      expect(state.text).toBe('')
      expect(state.conversationId).toBe('')
      expect(state.fileIds).toEqual([])
      expect(state.sedimentIds).toEqual([])
      expect(state.blocked).toBe(false)
      expect(state.toolInvoked).toBeNull()
    })
  })

  describe('sanitizeOutputText', () => {
    it('应清理富文本标注标记', () => {
      const text = 'hello\uE200url\uE202Google\uE202https://example.com\uE201world'
      const result = sanitizeOutputText(text)
      expect(result).toContain('Google')
      expect(result).toContain('world')
      expect(result).not.toContain('\uE200')
    })

    it('应修复标点前空格', () => {
      expect(sanitizeOutputText('hello , world')).toBe('hello, world')
    })
  })

  describe('stripHistory', () => {
    it('应去除历史前缀', () => {
      expect(stripHistory('hello world', 'hello')).toBe(' world')
    })

    it('无历史前缀应原样返回', () => {
      expect(stripHistory('hello', 'xyz')).toBe('hello')
    })
  })

  describe('updateConversationState', () => {
    it('应提取 conversation_id', () => {
      const state = createConversationState()
      updateConversationState(state, '{"conversation_id":"conv-123"}', null)
      expect(state.conversationId).toBe('conv-123')
    })

    it('应检测 moderation 拦截', () => {
      const state = createConversationState()
      updateConversationState(state, '{}', { type: 'moderation', moderation_response: { blocked: true } })
      expect(state.blocked).toBe(true)
    })

    it('应检测 tool_invoked', () => {
      const state = createConversationState()
      updateConversationState(state, '{}', { type: 'server_ste_metadata', metadata: { tool_invoked: true } })
      expect(state.toolInvoked).toBe(true)
    })
  })
})

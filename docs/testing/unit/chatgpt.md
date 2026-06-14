# ChatGPT Provider — 单元测试

不依赖网络，纯逻辑验证，始终执行。

## 文件列表

| 文件 | 测试内容 | 用例数 |
|------|----------|--------|
| `test/providers/chatgpt/constants.test.ts` | 常量值验证 | 5 |
| `test/providers/chatgpt/regex.test.ts` | 正则工具函数 | 9 |
| `test/providers/chatgpt/protocol/conversation.test.ts` | 对话协议解析 | 8 |

---

## constants.test.ts

验证 ChatGPT Provider 的常量定义。

### BASE_URL 应为 ChatGPT 官网

```typescript
expect(BASE_URL).toBe('https://chatgpt.com')
```

### DEFAULT_CLIENT_VERSION 应为非空字符串

```typescript
expect(DEFAULT_CLIENT_VERSION).toBeTruthy()
expect(typeof DEFAULT_CLIENT_VERSION).toBe('string')
```

### IMAGE_MODELS 应包含核心图片模型

```typescript
expect(IMAGE_MODELS).toContain('gpt-image-2')
expect(IMAGE_MODELS).toContain('codex-gpt-image-2')
expect(IMAGE_MODELS).toContain('auto')
```

### EDITABLE_ZIP_MIME_TYPES 应包含 zip 类型

```typescript
expect(EDITABLE_ZIP_MIME_TYPES.has('application/zip')).toBe(true)
```

### IMAGE_POLL_TIMEOUT_SECS 应为正数

```typescript
expect(IMAGE_POLL_TIMEOUT_SECS).toBeGreaterThan(0)
```

---

## regex.test.ts

验证 ChatGPT 正则工具函数。

### isContentPolicyError

检测内容政策违规关键词：

```typescript
expect(isContentPolicyError('内容政策违规')).toBe(true)
expect(isContentPolicyError('moderation blocked')).toBe(true)
expect(isContentPolicyError('cannot generate nudity')).toBe(true)
expect(isContentPolicyError('正常消息')).toBe(false)
```

### isTokenInvalidError

检测 token 失效关键词：

```typescript
expect(isTokenInvalidError('token_invalidated')).toBe(true)
expect(isTokenInvalidError('token_revoked')).toBe(true)
expect(isTokenInvalidError('正常错误')).toBe(false)
```

### isSupportedImageModel

判断图片模型支持：

```typescript
expect(isSupportedImageModel('gpt-image-2')).toBe(true)
expect(isSupportedImageModel('codex-gpt-image-2')).toBe(true)
expect(isSupportedImageModel('auto')).toBe(true)
expect(isSupportedImageModel('gpt-4')).toBe(false)
```

### isCodexImageModel

判断 Codex 图片模型：

```typescript
expect(isCodexImageModel('codex-gpt-image-2')).toBe(true)
expect(isCodexImageModel('gpt-image-2')).toBe(false)
```

### splitImageModel

拆分模型前缀：

```typescript
expect(splitImageModel('plus:gpt-image-2')).toEqual(['plus', 'gpt-image-2'])
expect(splitImageModel('gpt-image-2')).toEqual(['', 'gpt-image-2'])
```

### extractConversationId

从 JSON payload 提取 conversation_id：

```typescript
expect(extractConversationId('{"conversation_id":"abc-123","model":"auto"}')).toBe('abc-123')
expect(extractConversationId('{"model":"auto"}')).toBe('')
```

### extractFileIds

提取 `file-service://` ID：

```typescript
const ids = extractFileIds('"asset_pointer":"file-service://file_abc123"')
expect(ids).toContain('file_abc123')
```

### extractSedimentIds

提取 `sediment://` ID：

```typescript
const ids = extractSedimentIds('"asset_pointer":"sediment://sed_xyz789"')
expect(ids).toContain('sed_xyz789')
```

---

## conversation.test.ts

验证对话协议解析逻辑。

### createConversationState 应创建空状态

```typescript
const state = createConversationState()
expect(state.text).toBe('')
expect(state.conversationId).toBe('')
expect(state.fileIds).toEqual([])
expect(state.sedimentIds).toEqual([])
expect(state.blocked).toBe(false)
expect(state.toolInvoked).toBeNull()
```

### sanitizeOutputText 应清理富文本标注标记

ChatGPT 内部使用 `\uE200...\uE201` 标记富文本，需清理为可读格式：

```typescript
const text = 'hello\uE200url\uE202Google\uE202https://example.com\uE201world'
const result = sanitizeOutputText(text)
expect(result).toContain('Google')
expect(result).toContain('world')
expect(result).not.toContain('\uE200')
```

### sanitizeOutputText 应修复标点前空格

```typescript
expect(sanitizeOutputText('hello , world')).toBe('hello, world')
```

### stripHistory 应去除历史前缀

```typescript
expect(stripHistory('hello world', 'hello')).toBe(' world')
expect(stripHistory('hello', 'xyz')).toBe('hello')
```

### updateConversationState 应提取 conversation_id

```typescript
const state = createConversationState()
updateConversationState(state, '{"conversation_id":"conv-123"}', null)
expect(state.conversationId).toBe('conv-123')
```

### updateConversationState 应检测 moderation 拦截

```typescript
const state = createConversationState()
updateConversationState(state, '{}', { type: 'moderation', moderation_response: { blocked: true } })
expect(state.blocked).toBe(true)
```

### updateConversationState 应检测 tool_invoked

```typescript
const state = createConversationState()
updateConversationState(state, '{}', { type: 'server_ste_metadata', metadata: { tool_invoked: true } })
expect(state.toolInvoked).toBe(true)
```

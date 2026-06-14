# SDK 主类 — 单元测试

不依赖网络，纯逻辑验证，始终执行。

## 文件

| 文件 | 测试内容 | 用例数 |
|------|----------|--------|
| `test/sdk.test.ts` | SDK 实例创建、Provider 注册、能力列表 | 6 |

---

## sdk.test.ts

### 应正确创建 SDK 实例

```typescript
const sdk = new AISDK()
expect(sdk).toBeInstanceOf(AISDK)
expect(sdk.getConfig()).toBeDefined()
expect(sdk.getConfig().timeout).toBe(30000)
```

### 应支持自定义配置

```typescript
const sdk = new AISDK({ config: { timeout: 60000 } })
expect(sdk.getConfig().timeout).toBe(60000)
```

### 应支持注册 ChatGPT Provider

```typescript
const sdk = new AISDK({
  providers: {
    chatgpt: { accessToken: 'test-token' },
  },
})
expect(sdk.chatgpt).toBeInstanceOf(ChatGPTProvider)
expect(sdk.listProviders().length).toBe(1)
expect(sdk.listProviders()[0].name).toBe('chatgpt')
```

### listCapabilities 应返回已注册 Provider 的能力

```typescript
const sdk = new AISDK({ providers: { chatgpt: {} } })
const caps = sdk.listCapabilities()
expect(caps.length).toBeGreaterThan(0)
expect(caps.some(c => c.capability === 'text-to-text')).toBe(true)
expect(caps.some(c => c.capability === 'text-to-image')).toBe(true)
```

### getProvider 应在未注册时抛出错误

```typescript
const sdk = new AISDK()
expect(() => sdk.getProvider('nonexistent')).toThrow()
```

### updateConfig 应更新配置

```typescript
const sdk = new AISDK()
sdk.updateConfig({ timeout: 120000 })
expect(sdk.getConfig().timeout).toBe(120000)
```

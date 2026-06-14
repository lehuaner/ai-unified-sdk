# Core 模块 — 单元测试

不依赖网络，纯逻辑验证，始终执行。

## 文件列表

| 文件 | 测试内容 | 用例数 |
|------|----------|--------|
| `test/core/config.test.ts` | SDK 配置合并、默认值 | 3 |
| `test/core/context.test.ts` | 请求上下文生成、traceId | 2 |
| `test/core/emitter.test.ts` | 事件发射器 on/once/off | 4 |
| `test/core/errors.test.ts` | 错误类构造、字段验证 | 6 |

---

## config.test.ts

测试 SDK 配置系统。

### DEFAULT_CONFIG 应包含所有必要字段

验证默认配置的完整性：

```typescript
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
```

### mergeConfig 应正确覆盖配置

多个 partial config 按顺序合并，未指定的字段保留默认值：

```typescript
const merged = mergeConfig(DEFAULT_CONFIG, { timeout: 60000 }, { maxRetries: 5 })
expect(merged.timeout).toBe(60000)
expect(merged.maxRetries).toBe(5)
expect(merged.retryDelay).toBe(DEFAULT_CONFIG.retryDelay)  // 未覆盖，保留默认
```

### mergeConfig 应跳过 undefined 覆盖

传入 `undefined` 的参数被忽略：

```typescript
const merged = mergeConfig(DEFAULT_CONFIG, undefined, { timeout: 60000 })
expect(merged.timeout).toBe(60000)
expect(merged.maxRetries).toBe(DEFAULT_CONFIG.maxRetries)
```

---

## context.test.ts

测试请求上下文生成。

### createRequestContext 应生成完整上下文

```typescript
const ctx = createRequestContext('chatgpt', 'text-to-text', DEFAULT_CONFIG)
expect(ctx.provider).toBe('chatgpt')
expect(ctx.capability).toBe('text-to-text')
expect(ctx.traceId).toBeTruthy()
expect(ctx.requestId).toBeTruthy()
expect(ctx.startTime).toBeLessThanOrEqual(Date.now())
```

### createRequestContext 应支持自定义 traceId

```typescript
const ctx = createRequestContext('chatgpt', 'text-to-text', DEFAULT_CONFIG, 'my-trace')
expect(ctx.traceId).toBe('my-trace')
```

---

## emitter.test.ts

测试泛型事件发射器。

### on/emit 应正确触发事件

```typescript
const emitter = new EventEmitter<{ test: string }>()
let received = ''
emitter.on('test', (data) => { received = data })
emitter.emit('test', 'hello')
expect(received).toBe('hello')
```

### once 应只触发一次

```typescript
let sum = 0
emitter.once('test', (data) => { sum += data })
emitter.emit('test', 1)
emitter.emit('test', 2)
expect(sum).toBe(1)  // 第二次不触发
```

### off 应移除监听

```typescript
const handler = (data: number) => { sum += data }
emitter.on('test', handler)
emitter.emit('test', 1)
emitter.off('test', handler)
emitter.emit('test', 2)
expect(sum).toBe(1)  // off 后不再触发
```

### removeAllListeners 应清空监听

```typescript
emitter.on('test', (data) => { sum += data })
emitter.removeAllListeners('test')
emitter.emit('test', 1)
expect(sum).toBe(0)
```

---

## errors.test.ts

测试所有错误类的构造和字段。

### AISDKError 应包含所有字段

```typescript
const error = new AISDKError({
  message: 'test error',
  code: 'TEST_ERROR',
  provider: 'chatgpt',
  capability: 'text-to-text',
  traceId: 'trace-123',
})
expect(error.code).toBe('TEST_ERROR')
expect(error.provider).toBe('chatgpt')
expect(error).toBeInstanceOf(Error)
expect(error).toBeInstanceOf(AISDKError)
```

### CapabilityNotSupportedError

```typescript
const error = new CapabilityNotSupportedError('chatgpt', 'text-to-video')
expect(error.code).toBe('CAPABILITY_NOT_SUPPORTED')
expect(error.message).toContain('chatgpt')
```

### AuthenticationError 应包含 authType

```typescript
const error = new AuthenticationError({
  message: 'token expired',
  authType: 'token_expired',
  provider: 'chatgpt',
})
expect(error.authType).toBe('token_expired')
expect(error.code).toBe('AUTH_TOKEN_EXPIRED')
```

### NetworkError 应区分可重试

```typescript
const retryable = new NetworkError({ message: 'timeout', retryable: true, provider: 'chatgpt' })
const permanent = new NetworkError({ message: 'not found', retryable: false, provider: 'chatgpt' })
expect(retryable.retryable).toBe(true)
expect(retryable.code).toBe('NETWORK_TEMPORARY')
expect(permanent.retryable).toBe(false)
expect(permanent.code).toBe('NETWORK_PERMANENT')
```

### ContentPolicyError

```typescript
const error = new ContentPolicyError({ message: 'blocked', provider: 'chatgpt' })
expect(error.code).toBe('CONTENT_POLICY_VIOLATION')
```

### TaskError 应包含 taskId 和 taskStatus

```typescript
const error = new TaskError({
  message: 'task failed',
  code: 'TASK_FAILED',
  taskId: 'task-123',
  taskStatus: 'failed',
  provider: 'chatgpt',
})
expect(error.taskId).toBe('task-123')
expect(error.taskStatus).toBe('failed')
```

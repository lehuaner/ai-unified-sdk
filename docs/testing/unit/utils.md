# Utils 模块 — 单元测试

不依赖网络，纯逻辑验证，始终执行。

## 文件列表

| 文件 | 测试内容 | 用例数 |
|------|----------|--------|
| `test/utils/base64.test.ts` | Base64 编解码、Data URI 解析 | 5 |
| `test/utils/concurrency.test.ts` | 并发限制 pLimit/pMap | 2 |
| `test/utils/file.test.ts` | 文件转换、图片/文件校验 | 6 |
| `test/utils/pkce.test.ts` | PKCE 生成 | 2 |
| `test/utils/retry.test.ts` | 重试策略 | 3 |

---

## base64.test.ts

### base64ToBuffer 应正确解码

```typescript
const b64 = Buffer.from('hello world').toString('base64')
const buf = base64ToBuffer(b64)
expect(buf.toString()).toBe('hello world')
```

### base64ToBuffer 应处理 data URI

```typescript
const b64 = Buffer.from('hello').toString('base64')
const buf = base64ToBuffer(`data:image/png;base64,${b64}`)
expect(buf.toString()).toBe('hello')
```

### bufferToBase64 应正确编码

```typescript
const buf = Buffer.from('test')
const b64 = bufferToBase64(buf)
expect(Buffer.from(b64, 'base64').toString()).toBe('test')
```

### isDataUri 应正确判断

```typescript
expect(isDataUri('data:image/png;base64,abc')).toBe(true)
expect(isDataUri('not a data uri')).toBe(false)
```

### extractMimeFromDataUri 应提取 MIME

```typescript
expect(extractMimeFromDataUri('data:image/png;base64,abc')).toBe('image/png')
expect(extractMimeFromDataUri('data:text/plain;base64,abc')).toBe('text/plain')
```

---

## concurrency.test.ts

### pLimit 应限制并发数

```typescript
const limit = pLimit(2)
let active = 0, maxActive = 0
const tasks = Array.from({ length: 10 }, () =>
  limit.run(async () => {
    active++
    maxActive = Math.max(maxActive, active)
    await new Promise(r => setTimeout(r, 50))
    active--
  }),
)
await Promise.all(tasks)
expect(maxActive).toBeLessThanOrEqual(2)
```

### pMap 应并发映射

```typescript
const results = await pMap([1, 2, 3, 4, 5], async (item) => item * 2, 2)
expect(results).toEqual([2, 4, 6, 8, 10])
```

---

## file.test.ts

### toBuffer 应转换 Buffer

```typescript
const buf = Buffer.from('test')
expect(toBuffer(buf)).toBe(buf)
```

### toBuffer 应转换 ArrayBuffer

```typescript
const ab = new ArrayBuffer(4)
const buf = toBuffer(ab)
expect(buf).toBeInstanceOf(Buffer)
```

### toBuffer 应转换 base64 字符串

```typescript
const b64 = Buffer.from('test').toString('base64')
const buf = toBuffer(b64)
expect(buf.toString()).toBe('test')
```

### validateImage 应拒绝不支持的 MIME 类型

```typescript
expect(() =>
  validateImage({ data: Buffer.from('test'), mimeType: 'text/plain' }),
).toThrow(FileValidationError)
```

### validateImage 应拒绝超大图片

```typescript
const bigData = Buffer.alloc(21 * 1024 * 1024)
expect(() =>
  validateImage({ data: bigData, mimeType: 'image/png' }, { maxSize: 20 * 1024 * 1024 }),
).toThrow(FileValidationError)
```

### validateFile 应拒绝不支持的文件类型

```typescript
expect(() =>
  validateFile(Buffer.from('test'), 'application/exe', { allowedTypes: ['application/pdf'] }),
).toThrow(FileValidationError)
```

---

## pkce.test.ts

### generatePKCE 应生成 codeVerifier 和 codeChallenge

```typescript
const { codeVerifier, codeChallenge } = await generatePKCE()
expect(codeVerifier).toBeTruthy()
expect(codeChallenge).toBeTruthy()
expect(codeVerifier).not.toBe(codeChallenge)
```

### generatePKCE 每次应生成不同的值

```typescript
const first = await generatePKCE()
const second = await generatePKCE()
expect(first.codeVerifier).not.toBe(second.codeVerifier)
```

---

## retry.test.ts

### retry 应在成功时直接返回

```typescript
const result = await retry(() => Promise.resolve('ok'))
expect(result).toBe('ok')
```

### retry 应在重试后成功

```typescript
let attempt = 0
const result = await retry(
  () => { attempt++; if (attempt < 3) throw new Error('not yet'); return 'ok' },
  { maxRetries: 3, delay: 10, backoff: false },
)
expect(result).toBe('ok')
expect(attempt).toBe(3)
```

### retry 应在超过重试次数后抛出

```typescript
await expect(
  retry(() => { throw new Error('always fail') }, { maxRetries: 2, delay: 10 }),
).rejects.toThrow('always fail')
```

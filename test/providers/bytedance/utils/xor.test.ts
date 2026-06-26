/**
 * XOR 5 编码单元测试
 *
 * 测试场景 A：纯逻辑测试，验证 XOR 编码的正确性
 */

import { describe, it, expect } from 'vitest'
import { xorEncode } from '../../../../src/providers/bytedance/utils/xor.js'

describe('xorEncode', () => {
  it('应正确编码 ASCII 邮箱', () => {
    // 文档验证数据: s2384335609@gmail.com → 7637363d3136363033353c456268646c692b666a68
    const encoded = xorEncode('s2384335609@gmail.com')
    expect(encoded).toBe('7637363d3136363033353c456268646c692b666a68')
  })

  it('应正确编码 ASCII 密码', () => {
    // 文档验证数据: 2003726asd → 37353536323733647661
    const encoded = xorEncode('2003726asd')
    expect(encoded).toBe('37353536323733647661')
  })

  it('每个字节应与 5 进行 XOR 运算', () => {
    // 'a' = 97, 97 XOR 5 = 100 = 0x64
    const encoded = xorEncode('a')
    expect(encoded).toBe('64')
  })

  it('空字符串应返回空字符串', () => {
    const encoded = xorEncode('')
    expect(encoded).toBe('')
  })

  it('编码结果应为偶数长度的十六进制字符串', () => {
    const encoded = xorEncode('test@example.com')
    expect(encoded).toMatch(/^[0-9a-f]+$/)
    expect(encoded.length % 2).toBe(0)
  })

  it('相同输入应产生相同输出', () => {
    const e1 = xorEncode('test@example.com')
    const e2 = xorEncode('test@example.com')
    expect(e1).toBe(e2)
  })

  it('不同输入应产生不同输出', () => {
    const e1 = xorEncode('user1@example.com')
    const e2 = xorEncode('user2@example.com')
    expect(e1).not.toBe(e2)
  })
})

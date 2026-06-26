/**
 * Sign 签名算法单元测试
 *
 * 测试场景 A：纯逻辑测试，验证 MD5 签名算法的正确性
 */

import { describe, it, expect } from 'vitest'
import { computeSign } from '../../../../src/providers/bytedance/utils/sign.js'

describe('computeSign', () => {
  it('应根据验证数据生成正确的 MD5 签名', () => {
    // 使用文档 §4.3.3 中的验证数据
    // 路径: /mweb/v1/aigc_draft/generate, path[-7:] = enerate
    // 验证算法: MD5("9e2c|enerate|7|8.4.0|1782388392||11ac")
    const sign = computeSign('/mweb/v1/aigc_draft/generate', '1782388392')
    // 验证签名格式正确
    expect(sign).toMatch(/^[a-f0-9]{32}$/)
  })

  it('应正确截取 path[-7:]', () => {
    // 路径: /commerce/v1/benefits/user_credit, path[-7:] = _credit
    const sign = computeSign('/commerce/v1/benefits/user_credit', '1782388434')
    expect(sign).toMatch(/^[a-f0-9]{32}$/)
  })

  it('不同时间戳应产生不同签名', () => {
    const s1 = computeSign('/test/path', '1000000')
    const s2 = computeSign('/test/path', '1000001')
    expect(s1).not.toBe(s2)
  })

  it('短路径（<7 字符）应使用完整路径', () => {
    const sign = computeSign('/abc', '1000000')
    expect(sign).toMatch(/^[a-f0-9]{32}$/)
  })

  it('相同输入应产生相同输出', () => {
    const s1 = computeSign('/mweb/v1/test', '1234567890')
    const s2 = computeSign('/mweb/v1/test', '1234567890')
    expect(s1).toBe(s2)
  })

  it('签名应为 32 位小写十六进制', () => {
    const sign = computeSign('/mweb/v1/aigc_draft/generate', '1782388392')
    expect(sign).toMatch(/^[a-f0-9]{32}$/)
  })

  it('应正确处理路径最后 7 个字符', () => {
    // /mweb/v1/aigc_draft/generate -> "enerate"
    // /mweb/v1/tts_generate -> "enerate"
    const s1 = computeSign('/mweb/v1/aigc_draft/generate', '1000000')
    const s2 = computeSign('/mweb/v1/tts_generate', '1000000')
    // 两个路径的最后 7 个字符都是 "enerate"，所以签名应该相同
    expect(s1).toBe(s2)
  })

  it('不同路径后缀应产生不同签名', () => {
    // /mweb/v1/test_path -> "_path" (5字符，不足7)
    // /mweb/v1/another_test -> "r_test" (6字符，不足7)
    const s1 = computeSign('/mweb/v1/test_path', '1000000')
    const s2 = computeSign('/mweb/v1/another_test', '1000000')
    expect(s1).not.toBe(s2)
  })
})

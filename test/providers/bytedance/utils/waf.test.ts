/**
 * WAF 签名算法单元测试
 *
 * 测试场景 A：纯逻辑测试，验证 X-Bogus 和 X-Gnarly 算法的正确性
 *
 * 注意：WAF 算法依赖时间戳和随机数，因此无法验证精确输出，
 * 只能验证输出格式和基本属性。
 */

import { describe, it, expect } from 'vitest'
import { computeXBogus, computeXGnarly } from '../../../../src/providers/bytedance/utils/waf.js'

describe('computeXBogus', () => {
  it('应返回非空字符串', () => {
    const bogus = computeXBogus(
      'aid=513641&device_platform=web&region=HK',
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      '{"prompt":"test"}',
    )
    expect(bogus).toBeTruthy()
    expect(typeof bogus).toBe('string')
  })

  it('不同参数应产生不同输出', () => {
    const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
    const b1 = computeXBogus('param1=value1', ua, '{}')
    const b2 = computeXBogus('param2=value2', ua, '{}')
    expect(b1).not.toBe(b2)
  })

  it('不同 User-Agent 应产生不同输出', () => {
    const b1 = computeXBogus('test=1', 'UA-1', '{}')
    const b2 = computeXBogus('test=1', 'UA-2', '{}')
    expect(b1).not.toBe(b2)
  })

  it('不同请求体应产生不同输出', () => {
    const ua = 'Mozilla/5.0'
    const b1 = computeXBogus('test=1', ua, '{"a":1}')
    const b2 = computeXBogus('test=1', ua, '{"a":2}')
    expect(b1).not.toBe(b2)
  })

  it('data 参数应为可选', () => {
    const bogus = computeXBogus('test=1', 'Mozilla/5.0')
    expect(bogus).toBeTruthy()
  })
})

describe('computeXGnarly', () => {
  it('应返回非空字符串', () => {
    const gnarly = computeXGnarly(
      'aid=513641&device_platform=web',
      '{"prompt":"test"}',
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    )
    expect(gnarly).toBeTruthy()
    expect(typeof gnarly).toBe('string')
  })

  it('不同参数应产生不同输出', () => {
    const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
    const g1 = computeXGnarly('param1=value1', '{}', ua)
    const g2 = computeXGnarly('param2=value2', '{}', ua)
    expect(g1).not.toBe(g2)
  })

  it('不同 User-Agent 应产生不同输出', () => {
    const g1 = computeXGnarly('test=1', '{}', 'UA-1')
    const g2 = computeXGnarly('test=1', '{}', 'UA-2')
    expect(g1).not.toBe(g2)
  })

  it('不同请求体应产生不同输出', () => {
    const ua = 'Mozilla/5.0'
    const g1 = computeXGnarly('test=1', '{"a":1}', ua)
    const g2 = computeXGnarly('test=1', '{"a":2}', ua)
    expect(g1).not.toBe(g2)
  })

  it('空请求体应正常工作', () => {
    const gnarly = computeXGnarly('test=1', '', 'Mozilla/5.0')
    expect(gnarly).toBeTruthy()
  })
})

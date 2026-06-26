import { describe, it, expect } from 'vitest'
import { detectGap, type GapResult } from '../../../src/providers/bytedance/captcha/gap-detector.js'

describe('缺口检测', () => {
  it('应能导出 detectGap 函数', () => {
    expect(typeof detectGap).toBe('function')
  })

  it('GapResult 接口类型应正确（编译期检查 + 运行期结构校验）', () => {
    // 编译期：以下赋值通过类型检查即验证接口字段
    const result: GapResult = {
      gap_x_raw: 120,
      gap_x_display: 96,
      best_score: 0.95,
    }

    // 运行期：校验字段存在且类型正确
    expect(result).toHaveProperty('gap_x_raw')
    expect(result).toHaveProperty('gap_x_display')
    expect(result).toHaveProperty('best_score')
    expect(typeof result.gap_x_raw).toBe('number')
    expect(typeof result.gap_x_display).toBe('number')
    expect(typeof result.best_score).toBe('number')
  })
})

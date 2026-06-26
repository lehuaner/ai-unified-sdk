import { describe, it, expect, vi } from 'vitest'
import {
  delay,
  findSliderButton,
  dragSlider,
} from '../../../src/providers/bytedance/captcha/slider-dragger.js'
import { createMockPage } from '../../helpers/index.js'

describe('滑块拖拽', () => {
  it('delay 函数应能等待指定毫秒', async () => {
    const start = Date.now()
    await delay(60)
    const elapsed = Date.now() - start
    // setTimeout 至少等待指定时长，留少量误差
    expect(elapsed).toBeGreaterThanOrEqual(50)
  })

  it('findSliderButton 应能导出', () => {
    expect(typeof findSliderButton).toBe('function')
  })

  it('dragSlider 应能导出', () => {
    expect(typeof dragSlider).toBe('function')
  })

  it('应能创建 CDP session 并发送 mousePressed → mouseMoved → mouseReleased 事件后 detach', async () => {
    const page = createMockPage()
    const createCDPSpy = vi.spyOn(page, 'createCDPSession')
    const detachSpy = vi.spyOn(page._cdpSession, 'detach')

    // 传入 startX/startY 以跳过 findSliderButton（其依赖浏览器 DOM）
    await dragSlider(page, 20, { startX: 100, startY: 200 })

    // 应创建 CDP session
    expect(createCDPSpy).toHaveBeenCalledTimes(1)

    // 应发送 CDP 鼠标事件
    const sentEvents = page._cdpSession.sentEvents as Array<{
      method: string
      params: Record<string, unknown>
    }>
    expect(sentEvents.length).toBeGreaterThan(0)
    // 所有事件方法均为 Input.dispatchMouseEvent
    expect(sentEvents.every((e) => e.method === 'Input.dispatchMouseEvent')).toBe(true)

    const types = sentEvents.map((e) => e.params.type)
    // 事件类型序列：包含按下、移动、释放
    expect(types).toContain('mousePressed')
    expect(types).toContain('mouseMoved')
    expect(types).toContain('mouseReleased')
    // 按下必须在释放之前
    expect(types.indexOf('mousePressed')).toBeLessThan(types.indexOf('mouseReleased'))

    // 按下事件的坐标应为起始坐标
    const pressedEvent = sentEvents.find((e) => e.params.type === 'mousePressed')
    expect(pressedEvent!.params.x).toBe(100)
    expect(pressedEvent!.params.y).toBe(200)

    // 释放事件的坐标应为起始 + 滑动距离
    const releasedEvent = sentEvents.find((e) => e.params.type === 'mouseReleased')
    expect(releasedEvent!.params.x).toBe(120)
    expect(releasedEvent!.params.y).toBe(200)

    // 拖拽结束后应 detach CDP session
    expect(detachSpy).toHaveBeenCalledTimes(1)
  })
})

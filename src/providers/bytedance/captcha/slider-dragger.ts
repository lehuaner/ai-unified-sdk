// src/providers/bytedance/captcha/slider-dragger.ts
/// <reference lib="dom" />
/**
 * CDP 滑块拖拽器
 *
 * 用 Chrome DevTools Protocol 模拟人类拖拽滑块。
 * SDK 在页面内自动捕获鼠标事件 → 生成轨迹 → 加密 → 发送 verify。
 */
import type { Page, CDPSession } from 'puppeteer-core'
import { sleep as delay } from '../../../utils/retry.js'

// re-export for backward compatibility
export { delay }

/** 滑块按钮查找结果 */
export interface SliderButtonInfo {
  /** 是否找到滑块按钮 */
  found: boolean
  /** 滑块按钮中心 X 坐标 */
  x?: number
  /** 滑块按钮中心 Y 坐标 */
  y?: number
}

/** 拖拽选项 */
export interface DragOptions {
  /** 滑块起始 X（不传则自动检测） */
  startX?: number
  /** 滑块起始 Y（不传则自动检测） */
  startY?: number
}

/**
 * 查找滑块按钮位置
 * @param page puppeteer Page
 * @param maxAttempts 最大尝试次数（默认 30）
 */
export async function findSliderButton(
  page: Page,
  maxAttempts: number = 30,
): Promise<SliderButtonInfo> {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const info = await page.evaluate(() => {
      let btn = document.querySelector('.captcha-slider-btn');
      if (!btn)
        btn = document.querySelector(
          '[class*="slider-btn"], [class*="sliderButton"], [class*="drag-btn"]'
        );
      if (!btn) {
        const all = document.querySelectorAll('div, span, button');
        for (let i = 0; i < all.length; i++) {
          const el = all[i] as HTMLElement;
          const cls = el.className || '';
          if (
            typeof cls === 'string' &&
            cls.includes('slider') &&
            !cls.includes('track') &&
            !cls.includes('container')
          ) {
            const rect = el.getBoundingClientRect();
            if (rect.width > 20 && rect.width < 100 && rect.height > 20 && rect.height < 80) {
              btn = el;
              break;
            }
          }
        }
      }
      if (!btn) return { found: false };
      const rect = btn.getBoundingClientRect();
      return { found: true, x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
    }) as SliderButtonInfo
    if (info && info.found) return info
    await delay(300)
  }
  return { found: false }
}

/**
 * CDP 拖拽滑块到指定距离
 *
 * 拖拽轨迹: 快速加速(前 55-75%) → 减速(后段) → 微调到位
 * 模拟人类拖拽的加速度变化和随机抖动。
 *
 * @param page puppeteer Page
 * @param slideX 目标滑动距离（像素）
 * @param opts 拖拽选项
 */
export async function dragSlider(
  page: Page,
  slideX: number,
  opts: DragOptions = {},
): Promise<void> {
  let startX = opts.startX
  let startY = opts.startY

  if (startX === undefined || startY === undefined) {
    const btn = await findSliderButton(page)
    if (!btn.found) throw new Error('未找到滑块按钮')
    startX = btn.x
    startY = btn.y
  }

  // 确保坐标已定义（btn.found 为 true 时 x/y 必定存在）
  if (startX === undefined || startY === undefined) {
    throw new Error('未找到滑块按钮')
  }

  const cdp: CDPSession = await page.createCDPSession()

  try {
    // 按下
    await cdp.send('Input.dispatchMouseEvent', {
      type: 'mousePressed',
      x: startX,
      y: startY,
      button: 'left',
      clickCount: 1,
    })
    await delay(80)

    // 拖拽
    let currentX = 0
    const mid = slideX * (0.55 + Math.random() * 0.2)

    while (currentX < slideX) {
      let step: number, stepDelay: number
      if (currentX < mid) {
        // 加速阶段
        step = Math.floor(3 + (currentX / mid) * 8) + Math.floor(Math.random() * 3)
        stepDelay = 8 + Math.floor(Math.random() * 8)
      } else {
        // 减速阶段
        const remaining = slideX - currentX
        if (remaining < 5) {
          step = 1
          stepDelay = 20 + Math.floor(Math.random() * 25)
        } else if (remaining < 15) {
          step = 1 + Math.floor(Math.random() * 2)
          stepDelay = 15 + Math.floor(Math.random() * 20)
        } else {
          step =
            Math.max(1, Math.floor(5 * (1 - (currentX - mid) / (slideX - mid)))) +
            Math.floor(Math.random() * 2)
          stepDelay = 10 + Math.floor(Math.random() * 12)
        }
      }

      currentX += step
      if (currentX > slideX) currentX = slideX

      await cdp.send('Input.dispatchMouseEvent', {
        type: 'mouseMoved',
        x: startX + currentX,
        y: startY - 2 + Math.floor(Math.random() * 5),
        button: 'left',
        buttons: 1,
      })
      await delay(stepDelay)
    }

    await delay(50)

    // 释放
    await cdp.send('Input.dispatchMouseEvent', {
      type: 'mouseReleased',
      x: startX + slideX,
      y: startY,
      button: 'left',
      clickCount: 1,
    })
  } finally {
    await cdp.detach().catch(() => {})
  }
}

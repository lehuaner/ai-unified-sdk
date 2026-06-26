import { describe, it, expect } from 'vitest'
import {
  buildCaptchaUrl,
  DEFAULTS,
  type CaptchaUrlParams,
} from '../../../src/providers/bytedance/captcha/url-builder.js'

describe('URL 构造器', () => {
  const baseParams: CaptchaUrlParams = {
    detail: 'test-detail',
    fp: 'test-fp-123',
    verify_ticket: 'test-ticket',
    server_sdk_env: '{"os":"web"}',
  }

  it('应能构造正确的验证码 URL（包含 from=iframe, fp, env, aid, scene_level, host, verify_data, extraConfig 等参数）', () => {
    const url = buildCaptchaUrl(baseParams)

    // 必需查询参数均存在
    expect(url).toContain('from=iframe')
    expect(url).toContain('fp=test-fp-123')
    expect(url).toContain('aid=513695')
    expect(url).toContain('scene_level=p2')
    expect(url).toContain(`host=${encodeURIComponent(DEFAULTS.HOST)}`)
    expect(url).toContain('extraConfig=')
    expect(url).toContain('verify_data=')
    expect(url).toContain('env=')
    // URL 前缀为验证码页面
    expect(url.startsWith(DEFAULTS.CAPTCHA_PAGE)).toBe(true)
  })

  it('应能使用默认值（aid=513695, verify_event=tt_send_sms_login 等）', () => {
    const url = buildCaptchaUrl(baseParams)
    const parsed = new URL(url)
    const params = parsed.searchParams

    // 顶层默认参数
    expect(params.get('aid')).toBe('513695')
    expect(params.get('from')).toBe('iframe')
    expect(params.get('scene_level')).toBe('p2')
    expect(params.get('host')).toBe(DEFAULTS.HOST)

    // verify_data 内默认字段
    const verifyData = JSON.parse(params.get('verify_data')!)
    expect(verifyData.verify_event).toBe('tt_send_sms_login')
    expect(verifyData.verify_scene).toBe('passport')
    expect(verifyData.aid).toBe(0)
    expect(verifyData.fp).toBe('test-fp-123')
    expect(verifyData.detail).toBe('test-detail')
    expect(verifyData.code).toBe('10000')
    expect(verifyData.subtype).toBe('slide')

    // env 内默认字段
    const env = JSON.parse(params.get('env')!)
    expect(env.product_host).toBe('jimeng.jianying.com')
    expect(env.vc_version).toBe(DEFAULTS.VC_VERSION)
    expect(env.h5_check_version).toBe(DEFAULTS.H5_CHECK_VERSION)
    expect(env.screen).toEqual({ w: 1920, h: 1080 })
  })

  it('应能正确处理自定义参数（product_host, log_id, aid 等）', () => {
    const url = buildCaptchaUrl({
      ...baseParams,
      aid: 999999,
      verify_event: 'custom_event',
      verify_scene: 'custom_scene',
      product_host: 'custom.example.com',
      log_id: 'log-abc',
    })
    const parsed = new URL(url)
    const params = parsed.searchParams

    // 自定义 aid
    expect(params.get('aid')).toBe('999999')

    // verify_data 内自定义字段
    const verifyData = JSON.parse(params.get('verify_data')!)
    expect(verifyData.verify_event).toBe('custom_event')
    expect(verifyData.verify_scene).toBe('custom_scene')
    expect(verifyData.log_id).toBe('log-abc')

    // env 内自定义 product_host
    const env = JSON.parse(params.get('env')!)
    expect(env.product_host).toBe('custom.example.com')
  })

  it('应能生成合法的 URL（URLSearchParams 可解析）', () => {
    const url = buildCaptchaUrl(baseParams)

    // new URL 可解析，不抛异常
    expect(() => new URL(url)).not.toThrow()

    const parsed = new URL(url)
    expect(parsed.origin + parsed.pathname).toBe(DEFAULTS.CAPTCHA_PAGE)

    // URLSearchParams 可解析所有参数
    const sp = new URLSearchParams(parsed.search)
    expect(sp.get('from')).toBe('iframe')
    expect(sp.get('fp')).toBe('test-fp-123')
    expect(sp.has('verify_data')).toBe(true)
    expect(sp.has('env')).toBe(true)
    expect(sp.has('aid')).toBe(true)
    expect(sp.has('scene_level')).toBe(true)
    expect(sp.has('host')).toBe(true)
    expect(sp.has('extraConfig')).toBe(true)

    // verify_data 与 env 均为可解析的 JSON
    expect(() => JSON.parse(sp.get('verify_data')!)).not.toThrow()
    expect(() => JSON.parse(sp.get('env')!)).not.toThrow()
  })

  it('DEFAULTS 常量应包含 HOST, CAPTCHA_PAGE, VC_VERSION, H5_CHECK_VERSION', () => {
    expect(DEFAULTS.HOST).toBeDefined()
    expect(typeof DEFAULTS.HOST).toBe('string')
    expect(DEFAULTS.HOST.startsWith('http')).toBe(true)

    expect(DEFAULTS.CAPTCHA_PAGE).toBeDefined()
    expect(typeof DEFAULTS.CAPTCHA_PAGE).toBe('string')
    expect(DEFAULTS.CAPTCHA_PAGE.startsWith('http')).toBe(true)

    expect(DEFAULTS.VC_VERSION).toBeDefined()
    expect(typeof DEFAULTS.VC_VERSION).toBe('string')
    expect(DEFAULTS.VC_VERSION.length).toBeGreaterThan(0)

    expect(DEFAULTS.H5_CHECK_VERSION).toBeDefined()
    expect(typeof DEFAULTS.H5_CHECK_VERSION).toBe('string')
    expect(DEFAULTS.H5_CHECK_VERSION.length).toBeGreaterThan(0)
  })
})

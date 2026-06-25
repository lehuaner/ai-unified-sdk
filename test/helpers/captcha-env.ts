/**
 * 验证码测试环境辅助
 *
 * 从 test/.env 或 process.env 读取验证码 E2E 测试所需的环境变量。
 */

/** 验证码测试环境配置 */
export interface CaptchaTestEnv {
  /** 是否启用 E2E 测试 */
  e2eEnabled: boolean
  /** Chrome 可执行文件路径 */
  chromePath: string
  /** 即梦测试手机号 */
  jimengPhone: string
  /** 小云雀测试手机号 */
  xiaoyunquePhone: string
  /** 代理地址 */
  proxy: string
}

/**
 * 加载验证码测试环境配置
 *
 * 环境变量:
 *   TEST_CAPTCHA_E2E=true          — 启用 E2E 测试
 *   TEST_CHROME_PATH=/path/to/chrome — Chrome 可执行文件路径
 *   TEST_JIMENG_PHONE=13xxx         — 即梦测试手机号
 *   TEST_XIAOYUNQUE_PHONE=13xxx     — 小云雀测试手机号
 *   TEST_PROXY=http://127.0.0.1:7897 — 代理地址
 */
export function loadCaptchaTestEnv(): CaptchaTestEnv {
  return {
    e2eEnabled: process.env.TEST_CAPTCHA_E2E === 'true',
    chromePath: process.env.TEST_CHROME_PATH || '',
    jimengPhone: process.env.TEST_JIMENG_PHONE || '',
    xiaoyunquePhone: process.env.TEST_XIAOYUNQUE_PHONE || '',
    proxy: process.env.TEST_PROXY || 'http://127.0.0.1:7897',
  }
}

/**
 * 判断是否可以运行验证码 E2E 测试
 *
 * 需要: E2E 开关打开 + Chrome 路径配置 + 手机号配置
 */
export function canRunCaptchaE2E(env: CaptchaTestEnv): boolean {
  return env.e2eEnabled && !!env.chromePath && (!!env.jimengPhone || !!env.xiaoyunquePhone)
}

/**
 * 判断是否可以运行引擎级测试（需要浏览器但不需要手机号）
 *
 * 需要: Chrome 路径配置
 */
export function canRunEngineTest(env: CaptchaTestEnv): boolean {
  return !!env.chromePath
}

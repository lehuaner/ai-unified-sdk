import { defineConfig } from 'vitest/config'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'
import { existsSync, readFileSync } from 'fs'

const __dirname = dirname(fileURLToPath(import.meta.url))

// 加载 test/.env 文件中的环境变量
const envPath = resolve(__dirname, 'test', '.env')
if (existsSync(envPath)) {
  const content = readFileSync(envPath, 'utf-8')
  for (const line of content.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eqIndex = trimmed.indexOf('=')
    if (eqIndex === -1) continue
    const key = trimmed.slice(0, eqIndex).trim()
    const value = trimmed.slice(eqIndex + 1).trim()
    // 只设置尚未定义的环境变量（不覆盖系统环境变量）
    if (key && !process.env[key]) {
      process.env[key] = value
    }
  }
}

export default defineConfig({
  test: {
    include: ['test/**/*.test.ts'],
    // 集成测试超时时间（默认 30s 太短，注册流程可能需要 2-3 分钟）
    testTimeout: 180000,
    // 单个测试文件的 hook 超时（账号管理器初始化 + 自动注册可能耗时较长）
    hookTimeout: 300000,
  },
  resolve: {
    extensions: ['.ts', '.js', '.mjs'],
  },
})

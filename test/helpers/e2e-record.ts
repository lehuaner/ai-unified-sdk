/**
 * E2E 测试记录辅助
 *
 * 将测试的输入和输出保存到独立文件夹，附带元信息（日期、版本等）。
 * 记录目录结构：
 *   test/e2e-records/{provider}/{capability}/{timestamp}/
 *     meta.json       — 测试元信息
 *     input.json      — 测试输入
 *     output.json     — 测试输出（文本信息）
 *     files/          — 生成的文件（二进制）
 */

import { writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { dirname } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const RECORDS_ROOT = join(__dirname, '..', 'e2e-records')

/** 测试元信息 */
export interface TestRecordMeta {
  /** 测试日期 (ISO 8601) */
  date: string
  /** SDK 版本 */
  version: string
  /** 测试提供者 */
  provider: string
  /** 测试能力 */
  capability: string
  /** 测试用例名称 */
  testName: string
  /** Node.js 版本 */
  nodeVersion: string
  /** 测试平台 */
  platform: string
}

/** 创建测试记录目录并保存元信息 */
export function createTestRecord(
  provider: string,
  capability: string,
  testName: string,
): { recordDir: string; filesDir: string; meta: TestRecordMeta } {
  const now = new Date()
  // 使用 UTC+8 时区
  const utc8 = new Date(now.getTime() + 8 * 3600_000)
  const pad = (n: number) => String(n).padStart(2, '0')
  const timestamp = `${utc8.getUTCFullYear()}-${pad(utc8.getUTCMonth() + 1)}-${pad(utc8.getUTCDate())}T${pad(utc8.getUTCHours())}-${pad(utc8.getUTCMinutes())}-${pad(utc8.getUTCSeconds())}`
  const recordDir = join(RECORDS_ROOT, provider, capability, timestamp)
  const filesDir = join(recordDir, 'files')

  mkdirSync(recordDir, { recursive: true })
  mkdirSync(filesDir, { recursive: true })

  // 读取 SDK 版本
  let version = 'unknown'
  try {
    const pkgPath = join(__dirname, '..', '..', 'package.json')
    if (existsSync(pkgPath)) {
      const pkg = JSON.parse(require('fs').readFileSync(pkgPath, 'utf-8'))
      version = pkg.version ?? 'unknown'
    }
  } catch { /* ignore */ }

  const meta: TestRecordMeta = {
    date: `${utc8.getUTCFullYear()}-${pad(utc8.getUTCMonth() + 1)}-${pad(utc8.getUTCDate())}T${pad(utc8.getUTCHours())}:${pad(utc8.getUTCMinutes())}:${pad(utc8.getUTCSeconds())}+08:00`,
    version,
    provider,
    capability,
    testName,
    nodeVersion: process.version,
    platform: process.platform,
  }

  writeFileSync(join(recordDir, 'meta.json'), JSON.stringify(meta, null, 2), 'utf-8')

  return { recordDir, filesDir, meta }
}

/** 保存测试输入 */
export function saveInput(recordDir: string, input: unknown): void {
  writeFileSync(join(recordDir, 'input.json'), JSON.stringify(input, null, 2), 'utf-8')
}

/** 保存测试输出 */
export function saveOutput(recordDir: string, output: unknown): void {
  writeFileSync(join(recordDir, 'output.json'), JSON.stringify(output, null, 2), 'utf-8')
}

/** 保存二进制文件 */
export function saveFile(filesDir: string, fileName: string, data: Buffer): void {
  writeFileSync(join(filesDir, fileName), data)
}

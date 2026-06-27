/**
 * 凭据持久化辅助
 *
 * 注册成功后保存凭据到本地文件，后续测试（登录、API 调用等）可直接读取，
 * 无需每次重新注册。
 *
 * 凭据文件路径: test/.credentials.json（已加入 .gitignore）
 *
 * 支持多账户累加：按 provider 分组，新注册的账号追加到列表末尾，
 * 不会覆盖已有账户。
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { SavedCredentials, CredentialsFile } from './env.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const CREDENTIALS_FILE = join(__dirname, '..', '.credentials.json')

/** 读取凭据文件 */
function readCredentialsFile(): CredentialsFile {
  try {
    if (!existsSync(CREDENTIALS_FILE)) return {}
    const raw = readFileSync(CREDENTIALS_FILE, 'utf-8')
    const data = JSON.parse(raw) as CredentialsFile | SavedCredentials
    // 兼容旧格式（单个对象）
    if (data && 'provider' in data && typeof data.provider === 'string') {
      const old = data as unknown as SavedCredentials
      return { [old.provider]: [old] }
    }
    return data as CredentialsFile
  } catch {
    return {}
  }
}

/** 写入凭据文件 */
function writeCredentialsFile(data: CredentialsFile): void {
  const dir = dirname(CREDENTIALS_FILE)
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
  writeFileSync(CREDENTIALS_FILE, JSON.stringify(data, null, 2), 'utf-8')
}

/**
 * 加载指定 provider 的最新凭据
 * @param provider 服务提供商标识，如 'chatgpt'
 * @returns 最新的凭据，如果没有则返回 undefined
 */
export function loadCredentials(provider: string = 'chatgpt'): SavedCredentials | undefined {
  const file = readCredentialsFile()
  const list = file[provider]
  if (!Array.isArray(list) || list.length === 0) return undefined
  const latest = list[list.length - 1]
  if (!latest.email || !latest.accessToken) return undefined
  return latest
}

/**
 * 加载指定 provider 的所有凭据
 * @param provider 服务提供商标识
 */
export function loadAllCredentials(provider: string = 'chatgpt'): SavedCredentials[] {
  const file = readCredentialsFile()
  return file[provider] ?? []
}

/**
 * 保存凭据（按 email 去重更新）
 *
 * 如果同 email 已存在，更新该条记录；否则追加到列表末尾。
 * @param credentials 账号凭据
 */
export function saveCredentials(credentials: SavedCredentials): void {
  const file = readCredentialsFile()
  const provider = credentials.provider
  if (!file[provider]) {
    file[provider] = []
  }
  const list = file[provider]
  const existingIndex = list.findIndex(c => c.email === credentials.email)
  if (existingIndex >= 0) {
    list[existingIndex] = credentials
  } else {
    list.push(credentials)
  }
  writeCredentialsFile(file)
}

/** 清除指定 provider 的凭据 */
export function clearCredentials(provider?: string): void {
  if (!provider) {
    writeCredentialsFile({})
    return
  }
  const file = readCredentialsFile()
  delete file[provider]
  writeCredentialsFile(file)
}

/**
 * 移除指定 provider 的某个 email 的凭据
 * @param provider 服务提供商标识
 * @param email 要移除的邮箱地址
 */
export function removeCredential(provider: string, email: string): void {
  const file = readCredentialsFile()
  const list = file[provider]
  if (!list) return
  file[provider] = list.filter(c => c.email !== email)
  if (file[provider].length === 0) delete file[provider]
  writeCredentialsFile(file)
}

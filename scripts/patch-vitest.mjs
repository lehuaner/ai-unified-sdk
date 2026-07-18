/**
 * Vitest 补丁脚本（仅开发环境使用）
 *
 * 修复 @vitest/utils 的 toArray([undefined]) 返回 [null] 的 bug，
 * 该 bug 会导致 wildcardPatternToRegExp(null) 崩溃。
 *
 * 支持 vitest v2 和 v3。
 *
 * 仅在安装 vitest 的开发环境下执行，不会影响生产消费者。
 */

import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const projectRoot = resolve(__dirname, '..')

// 仅在开发环境（有 vitest）下执行补丁
if (!existsSync(resolve(projectRoot, 'node_modules/vitest'))) {
  console.log('[patch-vitest] ℹ️ vitest 未安装，跳过补丁（生产环境安装）')
  process.exit(0)
}

let patched = false

// ─── vitest v2 文件 (resolveConfig.rBxzbVsl.js) ───────────────────
const V2_COVERAGE_PATH = resolve(
  projectRoot,
  'node_modules/vitest/dist/chunks/resolveConfig.rBxzbVsl.js',
)
const V2_CLI_API_PATH = resolve(
  projectRoot,
  'node_modules/vitest/dist/chunks/cli-api.DqsSTaIi.js',
)

if (existsSync(V2_COVERAGE_PATH)) {
  let code = readFileSync(V2_COVERAGE_PATH, 'utf-8')

  const searchStr = 'function wildcardPatternToRegExp(pattern) {'
  const idx = code.indexOf(searchStr)

  if (idx >= 0) {
    const funcEnd = code.indexOf('}', idx)
    const funcBody = code.substring(idx, funcEnd + 1)

    if (!funcBody.includes('pattern == null')) {
      const patchedFunc = funcBody.replace(
        'return new RegExp(',
        'if (pattern == null) return /^$/;\n  return new RegExp(',
      )
      code = code.substring(0, idx) + patchedFunc + code.substring(funcEnd + 1)
      writeFileSync(V2_COVERAGE_PATH, code, 'utf-8')
      console.log('[patch-vitest] ✅ v2 wildcardPatternToRegExp null 防护已添加')
      patched = true
    } else {
      console.log('[patch-vitest] ✅ v2 已打过补丁')
    }
  }

  // v2 cli-api: filters.map 前添加 filter
  if (existsSync(V2_CLI_API_PATH)) {
    let cliCode = readFileSync(V2_CLI_API_PATH, 'utf-8')
    const filterStr =
      'const filters = toArray(resolved.project).map((s) => wildcardPatternToRegExp(s));'

    if (cliCode.includes(filterStr)) {
      cliCode = cliCode.replace(
        filterStr,
        'const filters = toArray(resolved.project).filter(v => v != null).map((s) => wildcardPatternToRegExp(s));',
      )
      writeFileSync(V2_CLI_API_PATH, cliCode, 'utf-8')
      console.log('[patch-vitest] ✅ v2 cli-api filters 防护已添加')
      patched = true
    }
  }
}

// ─── vitest v3 文件 (coverage.DfSpMS-b.js) ───────────────────────
const V3_FILES = [
  'coverage.DfSpMS-b.js',
  'coverage.4js2SJVO.js',
  'coverage.CVFxOSVx.js',
]

for (const filename of V3_FILES) {
  const filepath = resolve(projectRoot, 'node_modules/vitest/dist/chunks', filename)
  if (!existsSync(filepath)) continue

  let code = readFileSync(filepath, 'utf-8')

  // v3 的 wildcardPatternToRegExp 在 line ~50
  // function wildcardPatternToRegExp(pattern) {
  //   const negated = pattern.startsWith("!");
  //   if (negated) pattern = pattern.slice(1);
  //   let regexp = `${pattern.split("*").map(escapeRegExp).join(".*")}$`;
  //   if (negated) regexp = `(?!${regexp})`;
  //   return new RegExp(`^${regexp}`, "i");
  // }

  const searchStr = 'function wildcardPatternToRegExp(pattern) {'
  const idx = code.indexOf(searchStr)

  if (idx >= 0) {
    const funcEnd = code.indexOf('}', idx)
    const funcBody = code.substring(idx, funcEnd + 1)

    if (funcBody.includes('pattern == null')) {
      console.log(`[patch-vitest] ✅ ${filename} 已打过补丁`)
      continue
    }

    // 在 const negated = ... 之前插入 null check
    const patchedFunc = funcBody.replace(
      "const negated = pattern.startsWith",
      'if (pattern == null) return /^$/;\n\tconst negated = pattern.startsWith',
    )
    code = code.substring(0, idx) + patchedFunc + code.substring(funcEnd + 1)
    writeFileSync(filepath, code, 'utf-8')
    console.log(`[patch-vitest] ✅ ${filename} wildcardPatternToRegExp null 防护已添加`)
    patched = true
  }
}

// ─── vitest v3 resolveConfig: 过滤 project 中的 null/undefined ───
const V3_COVERAGE_CONFIG = resolve(
  projectRoot,
  'node_modules/vitest/dist/chunks/coverage.DfSpMS-b.js',
)

if (existsSync(V3_COVERAGE_CONFIG)) {
  let code = readFileSync(V3_COVERAGE_CONFIG, 'utf-8')

  // 查找: resolved.project = toArray(resolved.project);
  // 替换为添加 .filter(v => v != null)
  const search = 'resolved.project = toArray(resolved.project);'
  const replacement =
    'resolved.project = toArray(resolved.project).filter(v => v != null);'

  if (code.includes(search)) {
    if (code.includes('.filter(v => v != null)')) {
      console.log('[patch-vitest] ✅ v3 resolveConfig 已打过补丁')
    } else {
      code = code.replace(search, replacement)
      writeFileSync(V3_COVERAGE_CONFIG, code, 'utf-8')
      console.log('[patch-vitest] ✅ v3 resolveConfig project 过滤已添加')
      patched = true
    }
  }
}

// ─── vitest v3 cli-api 中的 matchesProjectFilter 防护 ────────────
const V3_CLI_API = resolve(
  projectRoot,
  'node_modules/vitest/dist/chunks/cli-api.DWGBtMmz.js',
)

if (existsSync(V3_CLI_API)) {
  let code = readFileSync(V3_CLI_API, 'utf-8')

  // 查找: const regexp = wildcardPatternToRegExp(project);
  // 在 .some((project) => { 中添加 null check
  const pattern = 'const regexp = wildcardPatternToRegExp(project);'

  if (code.includes(pattern) && !code.includes('if (project == null)')) {
    code = code.replace(
      `return toArray(projects).some((project) => {\n\t\t\tconst regexp = wildcardPatternToRegExp(project);`,
      `return toArray(projects).some((project) => {\n\t\t\tif (project == null) return false;\n\t\t\tconst regexp = wildcardPatternToRegExp(project);`,
    )
    writeFileSync(V3_CLI_API, code, 'utf-8')
    console.log('[patch-vitest] ✅ v3 cli-api matchesProjectFilter 防护已添加')
    patched = true
  } else if (code.includes('if (project == null)')) {
    console.log('[patch-vitest] ✅ v3 cli-api 已打过补丁')
  }
}

// ─── vitest v3 cli-api 中的 getModuleSpecifications Windows 路径归一化 ──
// 扩展传入的路径是 D:\...（反斜杠），但 vitest 内部缓存使用 D:/...（正斜杠）
// 导致 getModuleSpecifications 查找缓存失败，返回空数组
if (existsSync(V3_CLI_API)) {
  let code = readFileSync(V3_CLI_API, 'utf-8')

  const searchMethod = 'getModuleSpecifications(moduleId) {'
  const idx = code.indexOf(searchMethod)

  if (idx >= 0) {
    // 检查是否已打补丁
    const afterMethod = code.substring(idx, idx + 200)
    if (afterMethod.includes('moduleId.replace')) {
      console.log('[patch-vitest] ✅ v3 cli-api getModuleSpecifications 路径归一化已打过补丁')
    } else {
      // 在 "const _cached = this.getCachedSpecifications(moduleId);" 前插入归一化
      const searchLine = 'const _cached = this.getCachedSpecifications(moduleId);'
      const replaceWith = `moduleId = moduleId.replace(/\\\\/g, '/');\n\t\tconst _cached = this.getCachedSpecifications(moduleId);`
      code = code.replace(searchLine, replaceWith)
      writeFileSync(V3_CLI_API, code, 'utf-8')
      console.log('[patch-vitest] ✅ v3 cli-api getModuleSpecifications 路径归一化已添加')
      patched = true
    }
  }
}

if (patched) {
  console.log('[patch-vitest] ✅ 补丁应用完成')
} else {
  console.log('[patch-vitest] ⚠️ 没有应用新补丁（可能已补丁或版本不匹配）')
}

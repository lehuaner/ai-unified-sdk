/** RunningHub 模型自动发现与缓存 */

import { LLMS_TXT_URL, MODEL_CACHE_TTL_MS, MODEL_DISCOVERY_CONCURRENCY } from '../constants.js'
import type { ModelInfo } from '../types.js'
import type { RHClient } from '../client.js'

interface ModelDiscoveryCache {
  models: Map<string, ModelInfo>
  lastUpdated: number
}

export class ModelDiscovery {
  private cache: ModelDiscoveryCache = { models: new Map(), lastUpdated: 0 }
  private fetching: Promise<void> | null = null

  constructor(private client: RHClient) {}

  async getModels(): Promise<Map<string, ModelInfo>> {
    if (this.isCacheValid()) return this.cache.models
    await this.refresh()
    return this.cache.models
  }

  async getModel(name: string): Promise<ModelInfo | undefined> {
    const models = await this.getModels()
    return models.get(name)
  }

  async getModelsByCategory(): Promise<Map<string, ModelInfo[]>> {
    const models = await this.getModels()
    const byCategory = new Map<string, ModelInfo[]>()
    for (const model of models.values()) {
      const existing = byCategory.get(model.category) ?? []
      existing.push(model)
      byCategory.set(model.category, existing)
    }
    return byCategory
  }

  async refresh(): Promise<void> {
    if (this.fetching) return this.fetching
    this.fetching = this.doFetch()
    try {
      await this.fetching
    } finally {
      this.fetching = null
    }
  }

  private isCacheValid(): boolean {
    return this.cache.models.size > 0
      && (Date.now() - this.cache.lastUpdated) < MODEL_CACHE_TTL_MS
  }

  private async doFetch(): Promise<void> {
    this.client.logger.log('info', 'Refreshing model registry from llms.txt')

    const llmsTxt = await this.client.getRaw(LLMS_TXT_URL)

    const entries = this.parseLlmsTxt(llmsTxt)
    this.client.logger.log('info', `Found ${entries.length} standard model entries in llms.txt`)

    const models = new Map<string, ModelInfo>()

    for (let i = 0; i < entries.length; i += MODEL_DISCOVERY_CONCURRENCY) {
      const batch = entries.slice(i, i + MODEL_DISCOVERY_CONCURRENCY)
      const results = await Promise.allSettled(
        batch.map(entry => this.fetchModelSpec(entry)),
      )
      for (const result of results) {
        if (result.status === 'fulfilled' && result.value) {
          models.set(result.value.name, result.value)
        }
      }
      this.client.logger.log('debug', `Model discovery progress: ${Math.min(i + MODEL_DISCOVERY_CONCURRENCY, entries.length)}/${entries.length}`)
    }

    this.cache = { models, lastUpdated: Date.now() }
    this.client.logger.log('info', `Model registry updated: ${models.size} models`)
  }

  private parseLlmsTxt(content: string): Array<{ name: string; url: string; category: string; description: string }> {
    const entries: Array<{ name: string; url: string; category: string; description: string }> = []
    const lines = content.split('\n')

    for (const line of lines) {
      const match = line.match(
        /^- 标准模型API\s*>\s*(.+?)\s*>\s*(.+?)\s*>\s*(.+?)\s*\[(.+?)\]\((.+?)\)\s*:\s*(.*)$/,
      )
      if (match) {
        const [, group, subGroup, , name, url, description] = match
        const category = `${group.trim()}/${subGroup.trim()}`
        entries.push({ name: name.trim(), url, category, description: description.trim() })
      }
    }

    return entries
  }

  private async fetchModelSpec(entry: { name: string; url: string; category: string; description: string }): Promise<ModelInfo | null> {
    try {
      const text = await this.client.getRaw(entry.url)

      const specMatch = text.match(/```yaml\n([\s\S]*?)\n```/)
      if (!specMatch) return null

      const spec = this.parseOpenApiSpec(specMatch[1])
      if (!spec) return null

      return {
        name: entry.name,
        endpoint: spec.endpoint,
        description: entry.description || entry.name,
        category: entry.category,
        docUrl: entry.url,
        params: spec.params ?? [],
      }
    } catch (error) {
      this.client.logger.log('warn', `Failed to fetch model spec: ${entry.name}`, { error: (error as Error).message })
      return null
    }
  }

  private parseOpenApiSpec(yamlContent: string): {
    endpoint: string
    params: Array<{ name: string; type: string; required: boolean; enum?: string[]; default?: string; description?: string }>
  } | null {
    const pathMatch = yamlContent.match(/paths:\s*\n\s+(\/\S+):/)
    if (!pathMatch) return null

    const endpoint = pathMatch[1]
    const params: Array<{ name: string; type: string; required: boolean; enum?: string[]; default?: string; description?: string }> = []

    // 解析 required 列表
    const requiredMatch = yamlContent.match(/required:\s*\n((?:\s+-\s+\S+\n?)*)/m)
    const requiredFields = new Set<string>()
    if (requiredMatch) {
      const fieldMatches = requiredMatch[1].matchAll(/-\s+(\S+)/g)
      for (const m of fieldMatches) requiredFields.add(m[1])
    }

    // 解析 properties - 找到 properties: 位置，提取到 required: 或同级/上级缩进的键
    const propsIdx = yamlContent.indexOf('properties:')
    if (propsIdx === -1) return { endpoint, params }

    // 确定 properties 的缩进级别
    const lineStart = yamlContent.lastIndexOf('\n', propsIdx) + 1
    const propsIndent = propsIdx - lineStart

    // 提取从 properties: 开始到下一个同级或更高级别键的文本
    const afterProps = yamlContent.substring(propsIdx)
    // 匹配 required: 或同级/更少缩进的键（排除属性名下的子键）
    const endMatch = afterProps.match(new RegExp(`\\n\\s{0,${propsIndent}}\\w+:`))
    const propsBlock = endMatch
      ? afterProps.substring(0, endMatch.index!)
      : afterProps

    // 解析每个属性块（属性名后跟缩进的详情）
    const propPattern = new RegExp(
      `^(\\s{${propsIndent + 2},})(\\w+):\\s*\\n((?:\\1\\s+.*\\n?)*)`,
      'gm'
    )
    const propMatches = propsBlock.matchAll(propPattern)
    for (const match of propMatches) {
      const [, , name, details] = match
      const typeMatch = details.match(/type:\s*(\S+)/)
      const descMatch = details.match(/description:\s*(.+)/)
      const enumMatch = details.match(/enum:\s*\n((?:\s+-\s*.+\n?)*)/m)
      const defaultMatch = details.match(/default:\s*['"]?([^'"\s\n]+)['"]?/)

      const param: { name: string; type: string; required: boolean; enum?: string[]; default?: string; description?: string } = {
        name,
        type: typeMatch?.[1] ?? 'string',
        required: requiredFields.has(name),
      }
      if (descMatch) param.description = descMatch[1].trim()
      if (enumMatch) {
        param.enum = [...enumMatch[1].matchAll(/-\s*['"]?(\S+?)['"]?\s*$/gm)].map(m => m[1])
      }
      if (defaultMatch) param.default = defaultMatch[1]
      params.push(param)
    }

    return { endpoint, params }
  }
}

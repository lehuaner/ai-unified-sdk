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
      }
    } catch (error) {
      this.client.logger.log('warn', `Failed to fetch model spec: ${entry.name}`, { error: (error as Error).message })
      return null
    }
  }

  private parseOpenApiSpec(yamlContent: string): { endpoint: string } | null {
    const pathMatch = yamlContent.match(/paths:\s*\n\s+(\/\S+):/)
    if (!pathMatch) return null
    return { endpoint: pathMatch[1] }
  }
}

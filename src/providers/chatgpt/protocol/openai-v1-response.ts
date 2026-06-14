import type { ChatGPTApiClient } from '../api.js'
import type { SearchResult } from '../types.js'

/** 执行搜索（OpenAI Responses 兼容） */
export async function search(api: ChatGPTApiClient, prompt: string, model?: string): Promise<SearchResult> {
  return api.search(prompt, model)
}

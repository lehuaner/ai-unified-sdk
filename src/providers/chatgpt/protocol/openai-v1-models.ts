import type { ChatGPTApiClient } from '../api.js'

/** 获取模型列表（OpenAI 兼容格式） */
export async function listModels(api: ChatGPTApiClient) {
  return api.listModels()
}

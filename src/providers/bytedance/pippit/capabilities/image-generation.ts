/**
 * Pippit 图像生成能力
 *
 * 使用共享 NestImageGeneration 基类，仅提供 Pippit 特定配置。
 */
import { NestImageGeneration } from '../../capabilities/nest-image-generation.js'
import type { PippitClient } from '../client.js'
import { API_PATHS } from '../constants.js'
import { PIPPIT_DEFAULT_MODEL } from '../constants.js'

export class PippitImageGeneration extends NestImageGeneration {
  constructor(client: PippitClient) {
    super(
      (path, body) => client.post(path, body),
      { providerName: 'pippit', defaultModel: PIPPIT_DEFAULT_MODEL, paths: API_PATHS },
    )
  }
}

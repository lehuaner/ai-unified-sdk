/**
 * 小云雀图像生成能力
 *
 * 使用共享 NestImageGeneration 基类，仅提供小云雀特定配置。
 */
import { NestImageGeneration } from '../../capabilities/nest-image-generation.js'
import type { XiaoYunqueClient } from '../client.js'
import { API_PATHS } from '../constants.js'
import { XYQ_DEFAULT_MODEL } from '../constants.js'

export class XiaoYunqueImageGeneration extends NestImageGeneration {
  constructor(client: XiaoYunqueClient) {
    super(
      (path, body) => client.post(path, body),
      { providerName: 'xyq', defaultModel: XYQ_DEFAULT_MODEL, paths: API_PATHS },
    )
  }
}

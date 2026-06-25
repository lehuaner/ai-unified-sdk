/** RunningHub 3D 模型生成能力适配 — 合并 text-to-3d + image-to-3d */

import type { RHClient } from '../client.js'
import type { RHModel } from '../modules/model.js'
import { RHBaseCapability, type RHCapabilitySpec } from '../base-capability.js'
import type {
  Model3DGenerationCapability,
  Model3DGenerationRequest,
  Model3DGenerationResponse,
  Model3DGenerationProcessEvent,
} from '../../../capabilities/index.js'
import type { MediaInput, MediaItem } from '../../../capabilities/shared.js'

export class RHModel3DGeneration
  extends RHBaseCapability<Model3DGenerationRequest, Model3DGenerationResponse, Model3DGenerationProcessEvent>
  implements Model3DGenerationCapability
{
  constructor(client: RHClient, model: RHModel) {
    super(client, model, RHModel3DGeneration.spec)
  }

  static spec: RHCapabilitySpec<Model3DGenerationRequest, Model3DGenerationResponse> = {
    type: 'model-3d-generation',
    category: '3D',
    label: 'Model-3D-generation',
    buildParams: (req) => {
      const params: Record<string, unknown> = { ...req.extra }
      if (req.prompt) params.prompt = req.prompt
      if (req.resolution) params.resolution = req.resolution

      // 图片输入 -> imageUrl / imageUrls
      const inputs: MediaInput[] = req.inputs ?? []
      const imageUrls = inputs
        .filter((i) => i.type === 'image')
        .map((i) => i.url)
        .filter((u): u is string => typeof u === 'string')
      if (imageUrls.length === 1) {
        params.imageUrl = imageUrls[0]
      } else if (imageUrls.length > 1) {
        params.imageUrls = imageUrls
      }

      return params
    },
    mapResult: (taskId, results, modelName) => ({
      id: taskId,
      created: Date.now(),
      model: modelName,
      items: (results ?? []).map<MediaItem>((r) => ({
        url: r.url,
        mimeType: r.outputType || 'model/gltf-binary',
      })),
    }),
  }

  /** 匹配 category 含 '3d' 的模型（大小写不敏感） */
  protected override async resolveModel(req: Model3DGenerationRequest): Promise<string> {
    if (req.model) {
      const info = await this.model.getModel(req.model)
      if (info) return req.model
    }

    const models = await this.model.list()
    for (const [name, info] of Object.entries(models)) {
      if (info.category.toLowerCase().includes('3d')) return name
    }

    throw new Error('未找到 3D 类型的可用模型')
  }
}

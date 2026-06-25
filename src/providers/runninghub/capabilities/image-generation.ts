/** RunningHub 图像生成能力适配 — 合并 text-to-image + image-to-image + reference-to-image + image-tools */

import type { RHClient } from '../client.js'
import type { RHModel } from '../modules/model.js'
import { RHBaseCapability, type RHCapabilitySpec } from '../base-capability.js'
import type {
  ImageGenerationCapability,
  ImageGenerationRequest,
  ImageGenerationResponse,
  ImageGenerationProcessEvent,
} from '../../../capabilities/index.js'
import type { MediaInput, MediaItem } from '../../../capabilities/shared.js'

export class RHImageGeneration
  extends RHBaseCapability<ImageGenerationRequest, ImageGenerationResponse, ImageGenerationProcessEvent>
  implements ImageGenerationCapability
{
  constructor(client: RHClient, model: RHModel) {
    super(client, model, RHImageGeneration.spec)
  }

  static spec: RHCapabilitySpec<ImageGenerationRequest, ImageGenerationResponse> = {
    type: 'image-generation',
    category: 'image',
    label: 'Image-generation',
    buildParams: (req) => {
      const params: Record<string, unknown> = { ...req.extra }
      if (req.prompt) params.prompt = req.prompt

      // 输入图片 -> imageUrl / imageUrls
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

      // size -> width/height（同时保留 size 以兼容不同工作流）
      if (req.size) {
        params.size = req.size
        const [w, h] = req.size.split('x').map(Number)
        if (w) params.width = w
        if (h) params.height = h
      }
      if (req.quality) params.quality = req.quality
      if (req.n) params.n = req.n
      if (req.style) params.style = req.style

      return params
    },
    mapResult: (taskId, results, modelName) => ({
      id: taskId,
      created: Date.now(),
      model: modelName,
      items: (results ?? []).map<MediaItem>((r) => ({
        url: r.url,
        mimeType: r.outputType || 'image/png',
      })),
    }),
  }

  /** 匹配 category 含 'image' 的模型（排除 video / 3d 类别，避免误匹配） */
  protected override async resolveModel(req: ImageGenerationRequest): Promise<string> {
    if (req.model) {
      const info = await this.model.getModel(req.model)
      if (info) return req.model
    }

    const models = await this.model.list()
    for (const [name, info] of Object.entries(models)) {
      const cat = info.category.toLowerCase()
      if (cat.includes('image') && !cat.includes('video') && !cat.includes('3d')) {
        return name
      }
    }

    throw new Error('未找到 image 类型的可用模型')
  }
}

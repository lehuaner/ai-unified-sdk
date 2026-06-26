import type {
  ImageGenerationCapability,
  ImageGenerationRequest,
  ImageGenerationResponse,
  ImageGenerationProcessEvent,
} from '../../../capabilities/image-generation.js'
import type { MediaItem, MediaInput } from '../../../capabilities/shared.js'
import type { HistoryItem } from '../types.js'
import { ByteDanceBaseCapability, type ByteDanceCapabilitySpec } from './base-capability.js'
import { DEFAULT_IMAGE_MODEL, IMAGE_MODEL_MAP, RESOLUTION_1K } from '../constants.js'
import { UploadModule } from '../modules/upload.js'
import { buildBlendGenerateBody, type BlendImageInput } from '../utils/draft-builder.js'
import { toBuffer } from '../../../utils/file.js'
import { AISDKError } from '../../../core/errors.js'

export class ByteDanceImageGeneration
  extends ByteDanceBaseCapability<ImageGenerationRequest, ImageGenerationResponse, ImageGenerationProcessEvent>
  implements ImageGenerationCapability
{
  private static spec: ByteDanceCapabilitySpec<ImageGenerationRequest, ImageGenerationResponse, ImageGenerationProcessEvent> = {
    type: 'image-generation',
    componentType: 'image_base_component',
    pollTimeout: 300000,

    resolveModel: (req) => {
      if (!req.model) return DEFAULT_IMAGE_MODEL
      return IMAGE_MODEL_MAP[req.model] ?? req.model
    },

    buildCoreParam: (req) => {
      const size = (() => {
        if (req.size && RESOLUTION_1K[req.size]) return RESOLUTION_1K[req.size]
        return RESOLUTION_1K['1:1']
      })()
      return {
        model: IMAGE_MODEL_MAP[req.model ?? ''] ?? DEFAULT_IMAGE_MODEL,
        prompt: req.prompt ?? '',
        negative_prompt: '',
        seed: Math.floor(Math.random() * 2000000000),
        sample_strength: 0.5,
        image_ratio: size.ratioCode,
        large_image_info: {
          type: '',
          id: Math.random().toString(36),
          height: size.height,
          width: size.width,
          resolution_type: '1k',
        },
        intelligent_ratio: false,
        generate_type: 0,
      }
    },

    mapItems: (itemList: HistoryItem['itemList']): MediaItem[] => {
      return itemList.map((item: any) => ({
        url: item.image?.large_images?.[0]?.image_url || item.common_attr?.cover_url,
        mimeType: 'image/webp',
        metadata: { width: 1080, height: 1080 },
      }))
    },

    buildProgressEvent: (stage, progress) => ({ type: 'progress', stage, progress }),
    buildResultEvent: (data) => ({ type: 'result', data }),
  }

  private uploadModule: UploadModule

  constructor(client: import('../client.js').ByteDanceClient) {
    super(client, ByteDanceImageGeneration.spec)
    this.uploadModule = new UploadModule(client, client.getLogger(), client.getPlatform())
  }

  /** 覆盖 generate: 有 inputs 时走图生图 (blend) 流程 */
  override async generate(req: ImageGenerationRequest): Promise<ImageGenerationResponse> {
    if (!req.inputs?.length) {
      return super.generate(req)
    }
    return this.generateBlend(req)
  }

  /** 覆盖 generateStream: 有 inputs 时走图生图 (blend) 流程 */
  override async *generateStream(req: ImageGenerationRequest): AsyncIterable<ImageGenerationProcessEvent> {
    if (!req.inputs?.length) {
      yield* super.generateStream(req)
      return
    }

    yield { type: 'progress', stage: 'uploading', progress: 5 }

    // 上传参考图
    const uploadedImages = await this.uploadInputs(req.inputs!)
    yield { type: 'progress', stage: 'submitting', progress: 10 }

    // 构建 blend 请求体并提交
    const model = this.spec.resolveModel(req)
    const size = (() => {
      if (req.size && RESOLUTION_1K[req.size]) return RESOLUTION_1K[req.size]
      return RESOLUTION_1K['1:1']
    })()

    const coreParam = {
      sample_strength: 0.5,
      image_ratio: size.ratioCode,
      large_image_info: {
        type: '',
        id: Math.random().toString(36),
        height: size.height,
        width: size.width,
        resolution_type: '1k',
      },
      resolution_type: '1k',
    }

    const body = buildBlendGenerateBody(model, req.prompt, uploadedImages, coreParam, this.client.getAppId())
    const genResult = await this.client.post<{ aigc_data?: { history_record_id?: string } }>(
      '/mweb/v1/aigc_draft/generate',
      body,
    )
    const historyId = genResult.data?.aigc_data?.history_record_id
    if (!historyId) {
      throw new AISDKError({
        message: '图生图未获取到 history_record_id',
        code: 'BYTEDANCE_NO_HISTORY_ID',
        provider: 'bytedance',
        capability: 'image-generation',
      })
    }

    yield { type: 'progress', stage: 'processing', progress: 20 }

    // 轮询等待结果（复用基类的 waitForResult）
    const result = await this.waitForResult(historyId, model)
    yield { type: 'progress', stage: 'completed', progress: 100 }
    yield { type: 'result', data: result }
  }

  /** 图生图同步流程 */
  private async generateBlend(req: ImageGenerationRequest): Promise<ImageGenerationResponse> {
    const uploadedImages = await this.uploadInputs(req.inputs!)
    const model = this.spec.resolveModel(req)
    const size = (() => {
      if (req.size && RESOLUTION_1K[req.size]) return RESOLUTION_1K[req.size]
      return RESOLUTION_1K['1:1']
    })()

    const coreParam = {
      sample_strength: 0.5,
      image_ratio: size.ratioCode,
      large_image_info: {
        type: '',
        id: Math.random().toString(36),
        height: size.height,
        width: size.width,
        resolution_type: '1k',
      },
      resolution_type: '1k',
    }

    const body = buildBlendGenerateBody(model, req.prompt, uploadedImages, coreParam, this.client.getAppId())
    const genResult = await this.client.post<{ aigc_data?: { history_record_id?: string } }>(
      '/mweb/v1/aigc_draft/generate',
      body,
    )
    const historyId = genResult.data?.aigc_data?.history_record_id
    if (!historyId) {
      throw new AISDKError({
        message: '图生图未获取到 history_record_id',
        code: 'BYTEDANCE_NO_HISTORY_ID',
        provider: 'bytedance',
        capability: 'image-generation',
      })
    }

    return this.waitForResult(historyId, model)
  }

  /** 上传参考图列表，返回 ImageX uri 数组 */
  private async uploadInputs(inputs: MediaInput[]): Promise<BlendImageInput[]> {
    const results: BlendImageInput[] = []
    for (const input of inputs) {
      const src = input.data ?? input.url
      if (!src) {
        throw new AISDKError({
          message: '参考图缺少 data 或 url',
          code: 'NO_INPUT_DATA',
          provider: 'bytedance',
          capability: 'image-generation',
        })
      }
      const buffer = toBuffer(src)
      const result = await this.uploadModule.uploadImage(buffer)
      results.push({ uri: result.uri, strength: 0.5 })
    }
    return results
  }
}

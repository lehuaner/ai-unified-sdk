import type {
  VideoGenerationCapability,
  VideoGenerationRequest,
  VideoGenerationResponse,
  VideoGenerationProcessEvent,
} from '../../../capabilities/video-generation.js'
import type { MediaItem, MediaInput } from '../../../capabilities/shared.js'
import type { HistoryItem } from '../types.js'
import { ByteDanceBaseCapability, type ByteDanceCapabilitySpec } from './base-capability.js'
import { VIDEO_MODEL_MAP } from '../constants.js'
import { UploadModule } from '../modules/upload.js'
import { buildVideoGenerateBodyWithFrames, type VideoFrameInput } from '../utils/draft-builder.js'
import { toBuffer } from '../../../utils/file.js'
import { AISDKError, InvalidRequestError } from '../../../core/errors.js'

export class ByteDanceVideoGeneration
  extends ByteDanceBaseCapability<VideoGenerationRequest, VideoGenerationResponse, VideoGenerationProcessEvent>
  implements VideoGenerationCapability
{
  private static spec: ByteDanceCapabilitySpec<VideoGenerationRequest, VideoGenerationResponse, VideoGenerationProcessEvent> = {
    type: 'video-generation',
    componentType: 'video_base_component',
    pollTimeout: 600000,

    resolveModel: (req) => {
      if (!req.model) return 'dreamina_ic_generate_video_model_vgfm_3.5_pro'
      return VIDEO_MODEL_MAP[req.model] ?? req.model
    },

    buildCoreParam: (req) => {
      return {
        model: VIDEO_MODEL_MAP[req.model ?? ''] ?? 'dreamina_ic_generate_video_model_vgfm_3.5_pro',
        prompt: req.prompt ?? '',
        negative_prompt: '',
        seed: Math.floor(Math.random() * 2000000000),
        sample_strength: 0.5,
        duration: req.duration ?? 5,
      }
    },

    mapItems: (itemList: HistoryItem['itemList']): MediaItem[] => {
      return itemList.map((item: any) => ({
        url: item.video?.video_url || item.common_attr?.cover_url,
        mimeType: 'video/mp4',
        metadata: {},
      }))
    },

    buildProgressEvent: (stage, progress) => ({ type: 'progress', stage, progress }),
    buildResultEvent: (data) => ({ type: 'result', data }),
  }

  private uploadModule: UploadModule

  constructor(client: import('../client.js').ByteDanceClient) {
    super(client, ByteDanceVideoGeneration.spec)
    this.uploadModule = new UploadModule(client, client.getLogger(), client.getPlatform())
  }

  /** 覆盖 generate: 有 inputs 时走图生视频流程 */
  override async generate(req: VideoGenerationRequest): Promise<VideoGenerationResponse> {
    if (!req.prompt && !req.inputs?.length) {
      throw new InvalidRequestError({ message: '视频生成需要 prompt 或 inputs', provider: 'bytedance', capability: 'video-generation' })
    }
    if (!req.inputs?.length) {
      return super.generate(req)
    }
    return this.generateWithFrames(req)
  }

  /** 覆盖 generateStream: 有 inputs 时走图生视频流程 */
  override async *generateStream(req: VideoGenerationRequest): AsyncIterable<VideoGenerationProcessEvent> {
    if (!req.prompt && !req.inputs?.length) {
      throw new InvalidRequestError({ message: '视频生成需要 prompt 或 inputs', provider: 'bytedance', capability: 'video-generation' })
    }
    if (!req.inputs?.length) {
      yield* super.generateStream(req)
      return
    }

    yield { type: 'progress', stage: 'uploading', progress: 5 }

    const { firstFrame, endFrame } = await this.uploadFrames(req.inputs!)
    yield { type: 'progress', stage: 'submitting', progress: 10 }

    const model = this.spec.resolveModel(req)
    const coreParam = {
      duration_ms: (req.duration ?? 5) * 1000,
      resolution: '720p',
      aspect_ratio: '1:1',
      width: 720,
      height: 720,
    }

    const body = buildVideoGenerateBodyWithFrames(
      model, req.prompt ?? '', coreParam, firstFrame, endFrame, this.client.getAppId(),
    )
    const genResult = await this.client.post<{ aigc_data?: { history_record_id?: string } }>(
      '/mweb/v1/aigc_draft/generate',
      body,
    )
    const historyId = genResult.data?.aigc_data?.history_record_id
    if (!historyId) {
      throw new AISDKError({
        message: '图生视频未获取到 history_record_id',
        code: 'BYTEDANCE_NO_HISTORY_ID',
        provider: 'bytedance',
        capability: 'video-generation',
      })
    }

    yield { type: 'progress', stage: 'processing', progress: 20 }

    const result = await this.waitForResult(historyId, model)
    yield { type: 'progress', stage: 'completed', progress: 100 }
    yield { type: 'result', data: result }
  }

  /** 图生视频同步流程 */
  private async generateWithFrames(req: VideoGenerationRequest): Promise<VideoGenerationResponse> {
    const { firstFrame, endFrame } = await this.uploadFrames(req.inputs!)
    const model = this.spec.resolveModel(req)
    const coreParam = {
      duration_ms: (req.duration ?? 5) * 1000,
      resolution: '720p',
      aspect_ratio: '1:1',
      width: 720,
      height: 720,
    }

    const body = buildVideoGenerateBodyWithFrames(
      model, req.prompt ?? '', coreParam, firstFrame, endFrame, this.client.getAppId(),
    )
    const genResult = await this.client.post<{ aigc_data?: { history_record_id?: string } }>(
      '/mweb/v1/aigc_draft/generate',
      body,
    )
    const historyId = genResult.data?.aigc_data?.history_record_id
    if (!historyId) {
      throw new AISDKError({
        message: '图生视频未获取到 history_record_id',
        code: 'BYTEDANCE_NO_HISTORY_ID',
        provider: 'bytedance',
        capability: 'video-generation',
      })
    }

    return this.waitForResult(historyId, model)
  }

  /** 上传首帧/尾帧图片 */
  private async uploadFrames(inputs: MediaInput[]): Promise<{ firstFrame?: VideoFrameInput; endFrame?: VideoFrameInput }> {
    if (inputs.length === 0) return {}

    // 第一张作为首帧，第二张作为尾帧
    const firstSrc = inputs[0].data ?? inputs[0].url
    if (!firstSrc) {
      throw new AISDKError({
        message: '首帧图片缺少 data 或 url',
        code: 'NO_INPUT_DATA',
        provider: 'bytedance',
        capability: 'video-generation',
      })
    }
    const firstResult = await this.uploadModule.uploadImage(toBuffer(firstSrc))
    const firstFrame: VideoFrameInput = { uri: firstResult.uri }

    let endFrame: VideoFrameInput | undefined
    if (inputs.length > 1) {
      const endSrc = inputs[1].data ?? inputs[1].url
      if (!endSrc) {
        throw new AISDKError({
          message: '尾帧图片缺少 data 或 url',
          code: 'NO_INPUT_DATA',
          provider: 'bytedance',
          capability: 'video-generation',
        })
      }
      const endResult = await this.uploadModule.uploadImage(toBuffer(endSrc))
      endFrame = { uri: endResult.uri }
    }

    return { firstFrame, endFrame }
  }
}

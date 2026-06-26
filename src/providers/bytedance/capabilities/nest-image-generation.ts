/**
 * xyq/pippit 共享 Nest 图像生成能力基类
 *
 * 两平台的图像生成流程完全相同，仅 provider 名称和默认模型不同。
 * 默认模型为 pippit-nest / xyq-nest，"Nest" 为产品线名称。
 */

import type {
  ImageGenerationCapability,
  ImageGenerationRequest,
  ImageGenerationResponse,
  ImageGenerationProcessEvent,
} from '../../../capabilities/image-generation.js'
import type { TaskHandle } from '../../../core/task.js'
import { createTaskHandle } from '../../../core/task.js'
import { newUuid } from '../../../utils/uuid.js'
import { submitAgentTask, pollAgentTask, type AgentApiPaths } from './agent-task.js'

/** 共享 POST 函数签名 */
type PostFn = (path: string, body: Record<string, unknown>) => Promise<unknown>

/** Nest 图像生成基类配置 */
export interface NestImageGenConfig {
  providerName: string
  defaultModel: string
  paths: Pick<AgentApiPaths, 'SUBMIT_RUN' | 'GET_THREAD' | 'LIST_THREAD_FILE'>
}

/** Nest 图像生成基类 */
export class NestImageGeneration implements ImageGenerationCapability {
  constructor(
    private postFn: PostFn,
    private config: NestImageGenConfig,
  ) {}

  async generate(req: ImageGenerationRequest): Promise<ImageGenerationResponse> {
    const { threadId, runId } = await submitAgentTask(
      this.postFn,
      this.config.paths,
      { prompt: req.prompt, model: req.model },
    )
    const assets = await pollAgentTask(
      this.postFn,
      this.config.paths,
      threadId,
      runId,
      this.config.providerName,
      req.timeoutMs,
    )
    return {
      id: newUuid(),
      created: Date.now(),
      model: req.model ?? this.config.defaultModel,
      items: assets.map((a) => ({
        url: a.downloadUrl || a.url,
        mimeType: a.mimeType,
        metadata: a.metadata,
      })),
    }
  }

  async *generateStream(req: ImageGenerationRequest): AsyncIterable<ImageGenerationProcessEvent> {
    yield { type: 'progress', stage: 'submitting', progress: 0 }
    const { threadId, runId } = await submitAgentTask(
      this.postFn,
      this.config.paths,
      { prompt: req.prompt, model: req.model },
    )
    yield { type: 'progress', stage: 'processing', progress: 20 }

    const assets = await pollAgentTask(
      this.postFn,
      this.config.paths,
      threadId,
      runId,
      this.config.providerName,
      req.timeoutMs,
    )

    yield { type: 'progress', stage: 'completed', progress: 100 }
    yield {
      type: 'result',
      data: {
        id: newUuid(),
        created: Date.now(),
        model: req.model ?? this.config.defaultModel,
        items: assets.map((a) => ({
          url: a.downloadUrl || a.url,
          mimeType: a.mimeType,
          metadata: a.metadata,
        })),
      },
    }
  }

  async submit(req: ImageGenerationRequest): Promise<TaskHandle<ImageGenerationResponse>> {
    return createTaskHandle({
      taskId: newUuid(),
      type: 'image-generation',
      provider: this.config.providerName,
      run: () => this.generate(req),
    })
  }
}

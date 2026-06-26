/**
 * xyq/pippit 共享 Agent 任务管理
 *
 * 两平台的图像/视频生成均通过 `agent/submit_run` API 完成异步任务式生成，
 * 流程为：submit_run → 轮询 get_thread → list_thread_file 获取产物。
 *
 * 与即梦/Dreamina 的 `aigc_draft/generate` + `get_history_by_ids` 模式不同，
 * xyq/pippit 的产物 URL 不在 get_thread 响应中，需额外调用 list_thread_file。
 * 因此不继承 ByteDanceBaseCapability，但复用 pollUntil 工具进行轮询。
 */

import { AISDKError } from '../../../core/errors.js'
import { pollUntil } from '../../../utils/poll.js'

/** Agent 任务提交请求 */
export interface AgentSubmitRequest {
  prompt: string
  model?: string
  threadId?: string
  agentName?: string
  extra?: Record<string, unknown>
}

/** Agent 任务提交响应 */
export interface AgentSubmitResponse {
  threadId: string
  runId: string
}

/** Agent 产物资源 */
export interface AgentAsset {
  url: string
  downloadUrl?: string
  caption?: string
  mimeType: string
  metadata?: { width?: number; height?: number; format?: string; duration?: number }
}

/** API 路径集合（由各 Provider 的 constants 传入） */
export interface AgentApiPaths {
  SUBMIT_RUN: string
  GET_THREAD: string
  LIST_THREAD_FILE: string
}

/** POST 函数签名（由各 Provider 的 client.post 适配） */
export type AgentPostFn = (path: string, body: Record<string, unknown>) => Promise<any>

/**
 * 提交创意任务（agent/submit_run）
 *
 * prompt 包装在 message.content[] 中，每项 data 为 JSON 字符串。
 */
export async function submitAgentTask(
  postFn: AgentPostFn,
  paths: Pick<AgentApiPaths, 'SUBMIT_RUN'>,
  req: AgentSubmitRequest,
): Promise<AgentSubmitResponse> {
  const content: Record<string, unknown>[] = [
    { type: 'data', sub_type: 'biz/x_data_prompt_text', data: JSON.stringify({ content: req.prompt }) },
  ]
  if (req.model) {
    content.push({ type: 'data', sub_type: 'biz/general_agent_settings', data: JSON.stringify({ image_model: req.model }) })
  }

  const body: Record<string, unknown> = {
    message: { role: 'user', content },
    agent_name: req.agentName ?? 'pippit_nest_agent',
    entrance_from: 'web',
  }
  if (req.threadId) (body.message as Record<string, unknown>).thread_id = req.threadId
  if (req.extra) Object.assign(body, req.extra)

  const data = await postFn(paths.SUBMIT_RUN, body)
  return {
    threadId: data.run.thread_id,
    runId: data.run.run_id,
  }
}

/**
 * 轮询任务状态 + 获取产物
 *
 * 以 3 秒间隔轮询 get_thread，状态完成后通过 list_thread_file 获取产物 URL。
 */
export async function pollAgentTask(
  postFn: AgentPostFn,
  paths: Pick<AgentApiPaths, 'GET_THREAD' | 'LIST_THREAD_FILE'>,
  threadId: string,
  runId: string,
  provider: string,
  timeoutMs = 300000,
): Promise<AgentAsset[]> {
  await pollUntil(
    async () => {
      const data = await postFn(paths.GET_THREAD, {
        scopes: ['run_list.entry_list'],
        thread_id: threadId,
      })
      const run = data.thread?.run_list?.find((r: any) => r.run_id === runId)
      return run ? { status: normalizeStatus(run.state), run } : { status: 'running', run: null }
    },
    {
      interval: 3000,
      timeout: timeoutMs,
      isSuccess: (s) => s.status === 'completed',
      isFailed: (s) =>
        s.status === 'failed' || s.status === 'canceled'
          ? new AISDKError({ message: `任务${s.status}`, code: 'TASK_FAILED', provider })
          : false,
    },
  )

  // 任务完成后，通过 list_thread_file 获取产物 URL
  return extractAssets(postFn, paths.LIST_THREAD_FILE, threadId)
}

/** 将 API 返回的 state 值归一化为状态字符串 */
function normalizeStatus(state: unknown): string {
  const s = String(state)
  // 抓包确认：1=queued, 2=running；3=completed, 4=failed, 5=canceled 为推测值，需在实际接入中验证
  if (['3', 'completed', 'succeeded'].includes(s)) return 'completed'
  if (['4', 'failed'].includes(s)) return 'failed'
  if (['5', 'canceled'].includes(s)) return 'canceled'
  return 'running'
}

/**
 * 从 list_thread_file 响应中提取产物资源
 *
 * list_thread_file 返回 data.Files[]，每个 file 的 Raw.AgentAsset 包含 Image/Audio。
 * 关键字段：data.Files[].Raw.AgentAsset.Image.url（预览图）、
 * .dowmload_url（下载地址，注意 API 拼写为 dowm 非 down）、.metadata.format。
 */
async function extractAssets(
  postFn: AgentPostFn,
  listPath: string,
  threadId: string,
): Promise<AgentAsset[]> {
  const data = await postFn(listPath, {
    thread_id: threadId,
    PageSize: 300,
    PageNum: 1,
    Base: { Client: 'web' },
  })

  const files: any[] = data.Files ?? []
  return files
    .map((f): AgentAsset | null => {
      const asset = f.Raw?.AgentAsset
      if (!asset) return null

      // 图像产物：AgentAsset.Image
      if (asset.Image) {
        const img = asset.Image
        const fmt = img.metadata?.format ?? 'jpeg'
        return {
          url: img.url,
          // 注意：API 字段拼写为 dowmload_url（API 本身的 typo，必须照搬）
          downloadUrl: img.dowmload_url ?? img.download_url,
          caption: img.caption,
          mimeType: `image/${fmt}`,
          metadata: { width: img.metadata?.width, height: img.metadata?.height, format: fmt },
        }
      }

      // 音频/视频产物：AgentAsset.Audio
      if (asset.Audio?.download_url) {
        return {
          url: asset.Audio.preview_url ?? asset.Audio.download_url,
          downloadUrl: asset.Audio.download_url,
          caption: asset.Audio.caption,
          mimeType: 'audio/mpeg',
        }
      }

      return null
    })
    .filter((a): a is AgentAsset => a !== null)
}

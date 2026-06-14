/**
 * RunningHub 工作流（图生图）集成测试
 *
 * 测试流程：使用工作流 ID 运行图生图任务
 *
 * 运行条件：
 * - 需要网络连接
 * - 需要设置 TEST_RUNNINGHUB_API_KEY 环境变量
 * - 工作流 ID: 2066065531106586625
 */

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { RunningHubProvider } from '../../../../src/providers/runninghub/index.js'
import { createTestLogger, type TestLogger } from '../../../helpers/test-logger.js'

const API_KEY = process.env.TEST_RUNNINGHUB_API_KEY ?? ''
const WORKFLOW_ID = process.env.TEST_RUNNINGHUB_WORKFLOW_ID ?? '2066065531106586625'
const PROXY = process.env.TEST_PROXY

// 测试用的图片 URL（公开可访问的示例图片）
const TEST_IMAGE_URL = 'https://rh-images-1252422369.cos.ap-beijing.myqcloud.com/22820eb19d5010de41dbf6856e984340/2026-06-08/c03641e7802eb8fa06e5f8b2c0e5a5f7.jpg'

describe.skipIf(!API_KEY)('RunningHub 工作流集成测试', () => {
  let rh: RunningHubProvider
  let logger: TestLogger

  beforeAll(async () => {
    logger = createTestLogger('runninghub', 'workflow')
    rh = new RunningHubProvider({
      apiKey: API_KEY,
      proxy: PROXY,
      logLevel: 'debug',
      logHandler: (level, message, meta) => logger.log(level, 'sdk', message, meta),
    })

    logger.info('beforeAll', '初始化 RunningHub Provider', {
      workflowId: WORKFLOW_ID,
    })
  })

  afterAll(() => {
    logger.info('afterAll', '工作流测试结束')
    logger.flush()
  })

  it('应能获取工作流详情', async () => {
    logger.info('getDetail', '获取工作流详情', { workflowId: WORKFLOW_ID })

    const detail = await rh.workflow.getDetail(WORKFLOW_ID)

    expect(detail).not.toBeNull()
    expect(detail?.instanceType).toBeTruthy()
    expect(detail?.inputs).toBeDefined()

    logger.info('getDetail', '工作流详情获取成功', {
      workflowId: WORKFLOW_ID,
      instanceType: detail?.instanceType,
      inputCount: detail?.inputs?.length,
    })

    console.log(`[工作流详情] instanceType=${detail?.instanceType}, inputs=${detail?.inputs?.length}`)

    if (detail?.inputs) {
      for (const input of detail.inputs) {
        console.log(`  - nodeId=${input.nodeId}, fieldName=${input.fieldName}, fieldValue=${input.fieldValue}`)
      }
    }
  }, 30000)

  it.skip('应能运行图生图任务并获取结果（需要企业级 API Key）', async () => {
    logger.info('run', '运行图生图任务', { model: 'seedream-v5-lite-i2i' })

    const startTime = Date.now()

    // 使用标准模型 API 运行图生图
    const task = await rh.model.run('seedream-v5-lite-i2i', {
      prompt: '一只可爱的猫咪在花园里玩耍',
      imageUrls: [TEST_IMAGE_URL],
      width: 1600,
      height: 1600,
    })

    logger.info('run', '任务已提交', { taskId: task.taskId })
    console.log(`[图生图] 任务已提交: ${task.taskId}`)

    // 等待任务完成（最多 5 分钟）
    const result = await rh.model.waitForTask(task.taskId, { timeout: 300 })
    const duration = Date.now() - startTime

    logger.info('run', '任务完成', {
      taskId: task.taskId,
      status: result.status,
      resultCount: result.results?.length,
      duration: `${(duration / 1000).toFixed(1)}s`,
    })

    console.log(`[图生图] 完成! status=${result.status}, 耗时 ${(duration / 1000).toFixed(1)}s`)

    if (result.results?.length) {
      for (const r of result.results) {
        console.log(`  - ${r.url}`)
      }
    }

    if (result.usage) {
      console.log(`  费用: ${result.usage.consumeCoins ?? 0} coins`)
    }

    expect(result.status).toBe('SUCCESS')
    expect(result.results?.length).toBeGreaterThan(0)
  }, 360000) // 6 分钟超时
})

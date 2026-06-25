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

  it('应能运行工作流并获取结果', async () => {
    logger.info('run', '运行工作流', { workflowId: WORKFLOW_ID })

    // 先获取工作流详情，了解需要哪些输入
    const detail = await rh.workflow.getDetail(WORKFLOW_ID)
    if (detail) {
      console.log(`[工作流] instanceType=${detail.instanceType}, inputs:`)
      for (const input of detail.inputs) {
        console.log(`  - nodeId=${input.nodeId}, fieldName=${input.fieldName}, fieldValue=${input.fieldValue}`)
      }
    }

    // 构建 nodeInfoList（使用工作流默认值）
    const nodeInfoList = detail?.inputs?.map(input => ({
      nodeId: input.nodeId,
      fieldName: input.fieldName,
      fieldValue: input.fieldValue,
    })) ?? []

    const startTime = Date.now()

    const task = await rh.workflow.run({
      workflowId: WORKFLOW_ID,
      nodeInfoList,
      instanceType: detail?.instanceType ?? 'default',
    })

    logger.info('run', '任务已提交', { taskId: task.taskId })
    console.log(`[工作流] 任务已提交: ${task.taskId}`)

    // 等待任务完成（最多 5 分钟）
    const result = await rh.model.waitForTask(task.taskId, { timeout: 300 })
    const duration = Date.now() - startTime

    logger.info('run', '任务完成', {
      taskId: task.taskId,
      status: result.status,
      resultCount: result.results?.length,
      duration: `${(duration / 1000).toFixed(1)}s`,
    })

    console.log(`[工作流] 完成! status=${result.status}, 耗时 ${(duration / 1000).toFixed(1)}s`)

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

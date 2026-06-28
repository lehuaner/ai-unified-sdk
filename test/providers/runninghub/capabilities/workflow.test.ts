/**
 * RunningHub 工作流集成测试
 *
 * 测试流程：使用工作流 ID 运行任务
 *
 * 运行条件：
 * - 需要网络连接
 * - 需要设置 TEST_RUNNINGHUB_API_KEY 环境变量
 * - 工作流 ID 从 TEST_RUNNINGHUB_WORKFLOW_ID 读取，默认使用官方文档示例 ID
 *
 * 官方文档：https://www.runninghub.cn/openapi/v2/run/workflow/{workflowId}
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

    // 按官方文档示例，直接提交工作流（nodeInfoList 为空时使用工作流默认值）
    const startTime = Date.now()

    const task = await rh.workflow.run({
      workflowId: WORKFLOW_ID,
      nodeInfoList: [],
      instanceType: 'default',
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

    if (result.errorMessage) {
      console.log(`[工作流] 错误: ${result.errorMessage}`)
    }

    if (result.usage) {
      console.log(`  费用: ${result.usage.consumeCoins ?? 0} coins`)
    }

    expect(result.status).toBe('SUCCESS')
    expect(result.results?.length).toBeGreaterThan(0)
  }, 360000) // 6 分钟超时
})

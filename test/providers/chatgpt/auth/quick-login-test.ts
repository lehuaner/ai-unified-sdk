/**
 * 快速测试：用指定账号密码直接登录 ChatGPT
 * 支持推送认证（push_auth_verification）流程
 *
 * 使用前设置环境变量：
 *   TEST_CHATGPT_EMAIL=your@email.com
 *   TEST_CHATGPT_PASSWORD=your-password
 *   TEST_PROXY=http://127.0.0.1:7897  （可选）
 */
import { ChatGPTPasswordLogin } from '../../../../src/providers/chatgpt/auth/password-login.js'
import { setupProxy } from '../../../helpers/index.js'

const EMAIL = process.env.TEST_CHATGPT_EMAIL
const PASSWORD = process.env.TEST_CHATGPT_PASSWORD
const PROXY = process.env.TEST_PROXY ?? 'http://127.0.0.1:7897'

if (!EMAIL || !PASSWORD) {
  console.error('请设置环境变量 TEST_CHATGPT_EMAIL 和 TEST_CHATGPT_PASSWORD')
  process.exit(1)
}

async function main() {
  await setupProxy(PROXY)

  const login = new ChatGPTPasswordLogin({
    proxy: PROXY,
    logLevel: 'debug',
    logHandler: (level, message, meta) => {
      const prefix = `[${level}]`
      const metaStr = meta && Object.keys(meta).length > 0 ? ' ' + JSON.stringify(meta) : ''
      console.log(`${prefix} ${message}${metaStr}`)
    },
  })

  console.log(`\n=== 尝试登录 ${EMAIL} ===\n`)

  try {
    const result = await login.login({
      email: EMAIL,
      password: PASSWORD,
      proxy: PROXY,
      pushAuthApprover: async () => {
        console.log('\n========================================')
        console.log('  请在手机上打开 ChatGPT App')
        console.log('  点击「允许/确认」按钮完成登录验证')
        console.log('========================================\n')
      },
    })

    console.log('\n=== 登录成功! ===')
    console.log(`email: ${result.email}`)
    console.log(`sourceType: ${result.sourceType}`)
    console.log(`accessToken: ${result.accessToken.substring(0, 30)}...`)
    console.log(`refreshToken: ${result.refreshToken.substring(0, 20)}...`)
    console.log(`idToken: ${result.idToken ? result.idToken.substring(0, 20) + '...' : 'none'}`)
  } catch (error) {
    console.log('\n=== 登录失败 ===')
    console.log(`error: ${error instanceof Error ? error.message : String(error)}`)
    if (error && typeof error === 'object' && 'authType' in error) {
      console.log(`authType: ${(error as any).authType}`)
    }
  }
}

main().catch(console.error)

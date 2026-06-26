# new-pippit-provider.md 审核报告

审核对象：`docs/new-pippit-provider.md`（小云雀 / Pippit 双平台 Provider 接入指南）。
审核依据：`examples/xiaoyunque/` 内的示例脚本与抓包解析结果、`src/` 现有基础设施源码、`docs/dev/new-provider-guide.md` 与 `docs/dev/test-guide.md` 的项目约定。

总体结论：指南的业务理解与架构方向正确，对 `xorEncode`、`HttpClient`、`safeRequest`、`pollUntil`、`createLogger`、`createTaskHandle`、`computeSign`、`computeXBogus/computeXGnarly` 等基础设施的引用签名均与源码一致。但在示例代码可运行性、与抓包数据的事实一致性、以及基础设施复用完整度三方面存在需修订的问题，其中 5 处会导致示例代码无法编译或运行，必须修正。

---

## 问题分级总览

| 级别 | 数量 | 含义 |
|------|------|------|
| P0 阻断 | 5 | 示例代码无法通过 `tsc` 或运行时直接失败 |
| P1 事实错误 | 4 | 与示例脚本 / 抓包数据不符的错误值或路径 |
| P2 复用缺口 | 6 | 未复用既有基础设施，或偏离 `docs/dev` 约定 |
| P3 文档一致性 | 5 | 链接失效、描述过时、代码异味 |

---

## P0 阻断：示例代码无法编译或运行

### P0-1 `import type` 后以值方式 `new AISDKError`

`_shared/skill-task.ts` 示例（指南第 486、545 行）：

```typescript
import type { AISDKError } from '../../../core/errors.js'   // 仅类型导入
// ...
? new AISDKError({ message: `任务${s.status}`, code: 'TASK_FAILED', provider: 'xyq' } as any)
```

`import type` 只引入类型，不能作为值 `new`。`tsc` 会报 "AISDKError cannot be used as a value because it was imported using 'import type'"。此外 `as any` 也无必要——`AISDKError` 构造参数本就接受 `{ message, code, provider }`。

修订：改为 `import { AISDKError } from '../../core/errors.js'`（注意路径层级见 P0-2），并删除 `as any`。

### P0-2 `_shared/skill-task.ts` 相对路径多一层

该文件位于 `src/providers/_shared/skill-task.ts`，目录为 `src/providers/_shared/`，向上两级即到 `src/`。指南写成 `../../../core/errors.js`、`../../../utils/poll.js`（三级），实际指向仓库根目录下的 `core/`、`utils/`，不存在。

修订：

```typescript
import { AISDKError } from '../../core/errors.js'
import { pollUntil } from '../../utils/poll.js'
```

### P0-3 能力文件引用 `_shared` 路径少一层

`pippit/capabilities/image-generation.ts`（指南第 584 行）：

```typescript
import { submitSkillTask, pollSkillTask } from '../_shared/skill-task.js'
```

从 `src/providers/pippit/capabilities/` 出发，`../_shared/` 解析为 `src/providers/pippit/_shared/`（不存在）；`_shared` 在 `src/providers/` 下，正确路径是 `../../_shared/skill-task.js`。`xyq` 能力文件同理。

### P0-4 验证码示例调用了不存在的 `getAdapter`

指南第 810-827 行：

```typescript
const captcha = sdk.bytedanceCaptcha
const adapter = captcha.getAdapter('xiaoyunque')   // ← 不存在
const params = await adapter.triggerCaptcha(...)
const result = await adapter.onVerified(...)
```

`ByteDanceCaptcha`（`src/captcha/bytedance/bytedance-captcha.ts`）公开方法只有 `solve`、`solveWithAdapter`、`close`，没有 `getAdapter`。源码注释明确推荐用法为 `sdk.bytedanceCaptcha.solveWithAdapter(adapter, triggerParams)`。手动 `triggerCaptcha` → `onVerified` 的串联也不是该服务的预期调用方式。

修订（与 `src/captcha/bytedance/bytedance-captcha.ts` 第 9、79 行一致）：

```typescript
import { XiaoYunqueAdapter } from '../../captcha/adapters/xiaoyunque-adapter.js'

const adapter = new XiaoYunqueAdapter({ aid: 513695, logger })
const result = await sdk.bytedanceCaptcha.solveWithAdapter(adapter, {
  phone: '138xxxx', countryCode: '+86',
})
```

适配器构造与 `triggerCaptcha`/`onVerified` 的真实签名见 `src/captcha/adapters/base-adapter.ts`（`triggerCaptcha(params, cookieJar, httpClient)`、`onVerified(verifyResponse, captchaParams, triggerParams, cookieJar, httpClient)`）。

### P0-5 使用示例依赖未声明的 `sdk.pippit` 快捷属性

使用示例（第 885、905 行）写 `sdk.pippit.imageGeneration.generate(...)`，但 `src/sdk.ts` 只为 `chatgpt`/`runninghub`/`bytedance` 提供了类型化 getter，第 7 步注册只做了 `this.addProvider('pippit', ...)`，并未新增 `get pippit(): PippitProvider`。因此 `sdk.pippit` 为 `undefined`，示例无法运行。

修订二选一：

- 在 `src/sdk.ts` 补 `get pippit(): PippitProvider { return this.getProvider('pippit') }` 与 `get xyq(): XiaoYunqueProvider`，并在第 7 步说明；
- 或示例改用 `sdk.getProvider<PippitProvider>('pippit').imageGeneration.generate(...)`。

---

## P1 事实错误：与示例 / 抓包不符

### P1-1 `x-subject-appid` 取值错误

`PIPPIT_DEFAULT_HEADERS`（第 278 行）令 `'x-subject-appid': PIPPIT_AID`（即 `'573081'`）。而 `examples/xiaoyunque/pippit-ak-manager.mjs`、`pippit-register.mjs` 中 `appid='573081'`、`x-subject-appid='578071'`，两者是不同数值。指南把它们合并为一个常量，会导致 AK 相关接口请求头与真实抓包不一致。

修订：

```typescript
export const PIPPIT_AID = '573081'
export const PIPPIT_SUBJECT_APPID = '578071'
// ...
'appid': PIPPIT_AID,
'x-subject-appid': PIPPIT_SUBJECT_APPID,
```

### P1-2 积分接口路径与抓包不符

`xyq图片_解析结果/` 与 `xyq扫码登录、验证码登录_解析结果/` 抓包目录名显示真实路径为 `/commerce/v1/benefits/user/credit` 与 `/commerce/v1/benefits/credit/receive`。指南写成 `/commerce/v1/benefits/user_credit`、`/commerce/v1/benefits/credit_receive`（第 172-173 行端点表、第 298 行 `API_PATHS.USER_CREDIT`、第 688 行 `healthCheck`）。三处均需改：

- `USER_CREDIT: '/commerce/v1/benefits/user/credit'`
- `CREDIT_RECEIVE: '/commerce/v1/benefits/credit/receive'`
- `healthCheck` 调用同一 `/commerce/v1/benefits/user/credit` 路径

`/commerce/v1/subscription/user_info`、`/commerce/v3/benefits/batch_get_user_benefit` 与抓包一致，无需改。

### P1-3 登录 / 区域检测主机不明确

指南端点表（第 197-202 行）只列了 `/passport/web/email/login/` 等路径，未标注主机；认证流程表（第 802 行）写 "POST passport/web/region/ (capcut.com)"。示例脚本实际区分两台主机：

- 区域检测：`https://login-row.www.capcut.com/passport/web/region/`，直连不走代理；
- 邮箱登录：`pippit-ak-manager.mjs` 走 `login-row.www.capcut.com`（直连），`pippit-register.mjs` 走 `www.pippit.ai`（代理）。

修订：在端点表与认证表中显式标注区域检测主机为 `login-row.www.capcut.com`，并说明登录主机在两个示例中存在差异、需以目标平台实际可达性为准。

### P1-4 `ccweb-dispatcher-set-upstream-target` 头缺失

第 1 步（第 216 行）提到示例发送 `ccweb-dispatcher-set-upstream-target: 1`，但 `PIPPIT_DEFAULT_HEADERS`（第 275-281 行）并未包含该头。示例脚本在 `query_ak`/`generate_ak` 上均发送此头。修订：将其加入默认头或在调用 AK 接口时显式附加。

---

## P2 复用缺口：未对齐 `docs/dev` 约定

### P2-1 列出 `ByteDanceBaseCapability` 却未复用

指南将 `ByteDanceBaseCapability` 列入「可直接复用的工具函数」与「可参考的能力实现模式」（第 67、84 行），但实际能力实现并未继承它，而是另写了 `_shared/skill-task.ts` 重复「提交 → 轮询 → 取结果」骨架。`docs/dev/new-provider-guide.md` 明确要求「禁止自行实现等价逻辑」。

`skill/submit_run` + `get_thread` 的任务模型与即梦 `aigc_draft/generate` + `get_history_by_ids` 确实不同，直接继承 `ByteDanceBaseCapability` 不一定合适，但指南需把这一判断写明：要么说明「因任务模型不同，不继承 `ByteDanceBaseCapability`，改用 `_shared/skill-task.ts` 作为两平台共享骨架」，要么评估能否以 `ByteDanceCapabilitySpec` 适配。当前表述让「可直接复用」与「另起炉灶」自相矛盾。

另外指南对 `ByteDanceBaseCapability` 骨架的描述（第 84 行「generate → submitTask → pollUntil → mapItems」）过时：真实流程为 `generate → submitTask → waitForResult(内部调 pollUntil) → buildResponse(调 spec.mapItems)`，`mapItems` 是 `ByteDanceCapabilitySpec` 的回调，不是类方法。

### P2-2 `UnifiedRouter` 列出但未集成

第 68 行列出 `UnifiedRouter`，但第 7 步注册只做 `addProvider`，未触及 `docs/dev/new-provider-guide.md` 第 6 步要求的统一路由更新。若 xyq/pippit 需参与 `UnifiedImageGeneration` 自动选择，应同步修改 `routing/unified-image-generation.ts` 构造函数与 `sdk.ts` 装配；若不需要，应在指南中说明「不接入统一路由」并从复用表中移除 `UnifiedRouter`，避免误导。

### P2-3 Pippit 客户端缺浏览器指纹头

`PippitClient`（第 339-346 行）只设置了 `Content-Type` 与 appid 系列头，未设置 `User-Agent` 与 `Sec-Ch-Ua`，而示例脚本发送完整浏览器指纹。`HttpClient` 不会自动补 UA。`docs/dev/new-provider-guide.md` 要求复用 `buildBrowserHeaders` / `DEFAULT_USER_AGENT`，禁止在 Provider 内重复定义指纹常量。修订：默认头改用 `buildBrowserHeaders({ ...PIPPIT_DEFAULT_HEADERS, Authorization: ... })`，或至少补 `DEFAULT_USER_AGENT`。

### P2-4 认证流程未沉淀为 Provider 内能力

指南的认证章节（第 792-829 行）只指向 `examples/xiaoyunque/*.mjs` 与 `bytedance/auth/register.ts`，未给出 xyq/pippit Provider 内的 `RegisterCapability` / AK 生成模块设计。`PippitProviderConfig` 要求直接传入 `accessKey`，但获取 AK 的完整链路（首页取 cookie → 区域检测 → 邮箱登录 → `generate_ak`）仍在示例脚本里，未作为 Provider 能力暴露。`docs/dev/new-provider-guide.md` 提供了 `RegisterCapability` 契约与 `auth-base` 模式，建议补一节「认证能力实现」，至少给出 `pippit/auth/ak-manager.ts` 的骨架。

### P2-5 测试章节薄于 `docs/dev/test-guide.md`

指南测试部分（第 833-865 行）只列了单元 / 集成测试要点与环境变量，未引用 `test/helpers` 的 `createTestLogger`、`loadCredentials`/`saveCredentials`、`setupProxy`、`describe.skipIf` 模板，也未说明需在 `test/.env.example` 补变量（`test-guide.md` 末尾明确要求）。建议改写为「参照 `docs/dev/test-guide.md` 场景 B/C/D」并补上 `TEST_PIPPIT_*` 在 `.env.example` 的登记。

### P2-6 `environment` 配置项缺失

`PippitProviderConfig` / `XiaoYunqueConfig`（第 231-263 行）与对应 `createLogger` 调用均未透传 `environment`，而 `docs/dev/new-provider-guide.md` 的配置模板包含 `environment?: 'production' | 'development'`。日志脱敏行为依赖该字段，建议补上。

---

## P3 文档一致性

### P3-1 参考资料链接失效

第 947-948 行：

```
[新增 Provider 指南](./new-provider-guide.md)
[新增测试指南](./test-guide.md)
```

`docs/` 根目录下并无这两个文件，它们位于 `docs/dev/`。链接应改为 `./dev/new-provider-guide.md`、`./dev/test-guide.md`。第 835 行用绝对 `file:///` 指向 `docs/dev/test-guide.md` 是对的，全文链接风格需统一。另可补充引用 `docs/captcha-usage.md`（验证码用法）与 `docs/bytedance-provider-integration.md`（同源 ByteDance 体系）。

### P3-2 `XIAOYUNQUE_AID` 未核实

第 286 行 `XIAOYUNQUE_AID = '513695'  // 与即梦相同，TODO: 确认`。示例脚本不含 xyq 的 aid，抓包目录未直接暴露 aid 常量；「与即梦相同」需对照 `src/providers/bytedance/constants.ts` 确认后再去除 TODO，否则不应作为既定值写入指南。

### P3-3 检查清单缺关键校验项

Pippit 特有清单（第 931-935 行）未包含：`x-subject-appid` 与 `appid` 取值不同、`ccweb-dispatcher-set-upstream-target` 必发、区域检测走 `login-row.www.capcut.com`。小云雀清单（第 937-941 行）未提示登录主机与代理策略。建议补齐。

### P3-4 示例响应硬编码 `mimeType: 'image/png'`

`PippitImageGeneration`（第 604、631 行）把所有产物 `mimeType` 写成 `'image/png'`，视频生成场景会出错。`MediaItem.mimeType` 为必填，应按产物实际类型映射，或从 `entry_list`/`artifact` 解析。

### P3-5 `extractAssets` 返回空数组占位

第 561-565 行 `extractAssets` 直接 `return []`，仅留注释让读者自行参考抓包。指南是「接入指南」而非占位草稿，至少应给出 `entry_list` / `artifact` 的字段映射骨架（可基于 `xyq图片_解析结果/` 的响应体），否则图像/视频能力的产出永远为空。

---

## 已核对正确的内容

以下引用经源码核对准确，无需改动：

- 基础设施表（第 56-68 行）：`xorEncode`、`HttpClient`（含 `bareRequest`/`setCookie`/`proxy`/`timeout`/`defaultHeaders`）、`safeRequest`、`createLogger`、`createTaskHandle`、`pollUntil`/`pollUntilStream`（返回 `{ result, waitedSecs }`，`isFailed` 接受 `boolean | Error`）、`newUuid`、`sleep`、`buildBrowserHeaders`、`UnifiedRouter`、`BrowserPool`、`sdk.bytedanceCaptcha` 懒加载 getter——签名与暴露方式均与源码一致。
- xyq 客户端 WAF 签名调用（第 441-442 行）：`computeXBogus(qs, ua, bodyStr)`、`computeXGnarly(qs, bodyStr, ua)` 参数顺序正确（两者 userAgent 分别在第 2、第 3 位）。
- `computeSign(path, deviceTime)`、`AISDKError({ message, code, provider })`、`AuthenticationError({ message, authType, provider })` 构造形状正确。
- 常量 `PIPPIT_AID='573081'`、`PIPPIT_IDC_REGION='sg1'`、`x-capcut-channel` 值、XOR 5 编码说明、AK 端点 `/api/biz/v1/user/generate_ak` 及其 `{ token_name, expired_at }` 请求体与 `data.ak`/`data.token_id` 响应结构——均与示例脚本一致。
- 示例引用的 `pippit创建密钥_解析结果/`、`xyq图片_解析结果/` 目录确实存在（`examples/xiaoyunque/` 下共 4 个 `_解析结果` 子目录与 2 个 `.saz` 归档）。

---

## 修订优先级建议

1. 先修 P0-1 ~ P0-3（示例代码无法编译），保证 `npx tsc --noEmit` 通过——这也是指南自身检查清单的硬性项。
2. 修 P0-4、P0-5（运行时失败），让验证码与使用示例可实际跑通。
3. 修 P1-1 ~ P1-4（事实错误），避免接入者照抄得到错误请求。
4. 补 P2-1 ~ P2-6（复用缺口），使指南与 `docs/dev` 的反重复约定对齐。
5. 收尾 P3 文档一致性。

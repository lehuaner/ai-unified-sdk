# ByteDance Provider 架构审查问题清单

> **日期**: 2026-07-01
> **目标架构**: bytedance 下应有 4 个独立 Provider：jimeng、xiaoyunque、dreamina、pippit

---

## 一、Provider 命名问题

### 1. xiaoyunque 目录和内部名称为 `xyq` 而非完整名称

| 位置 | 当前值 | 应改为 |
|---|---|---|
| 目录名 | `src/providers/bytedance/xyq/` | `xiaoyunque/` |
| `XiaoYunqueProvider.info.name` | `'xyq'` | `'xiaoyunque'` |
| `XiaoYunqueClient` 中错误标识 | `provider: 'xyq'` | `provider: 'xiaoyunque'` |
| 类名 `XiaoYunqueProvider` | ✅ 正确 | - |
| 类名 `XiaoYunqueClient`/`XiaoYunqueConfig` | ✅ 正确 | - |

**涉及文件**:
- `src/providers/bytedance/xyq/index.ts` — `info.name = 'xyq'`
- `src/providers/bytedance/xyq/client.ts` — 多处 `'xyq'` 字符串
- 整个 `src/providers/bytedance/xyq/` 目录名

---

## 二、架构级问题：当前 3 个 Provider，应有 4 个独立 Provider

| 产品 | 要求 | 当前状态 | 问题 |
|---|---|---|---|
| **jimeng**（国内版即梦） | 独立 Provider | ❌ 合并在 `ByteDanceProvider` | 通过 `platform: 'jimeng'` 分支，缺独立目录和类 |
| **xiaoyunque**（国内版小云雀） | 独立 Provider | ⚠️ 存在但命名为 `xyq` | 目录和 `info.name` 需重命名 |
| **dreamina**（海外版即梦） | 独立 Provider | ❌ 合并在 `ByteDanceProvider` | 通过 `platform: 'dreamina'` 分支，缺独立目录和类 |
| **pippit**（海外版小云雀） | 独立 Provider | ✅ `PippitProvider` 存在 | - |

**当前合并架构**:

```
bytedance/
├── ByteDanceProvider  ← jimeng + dreamina 合体，用 platform 字段切换
├── xyq/               ← xiaoyunque（命名不符）
└── pippit/            ← pippit ✅
```

**目标架构**:

```
bytedance/
├── jimeng/            ← 国内版即梦，独立 Provider
├── xiaoyunque/        ← 国内版小云雀，独立 Provider（原 xyq/）
├── dreamina/          ← 海外版即梦，独立 Provider
└── pippit/            ← 海外版小云雀 ✅（已有）
```

**涉及文件**:
- `src/providers/bytedance/index.ts` — `ByteDanceProvider` 合并了 jimeng + dreamina
- `src/providers/bytedance/client.ts` — `ByteDanceClient` 通过 `platform` 路由
- `src/providers/bytedance/types.ts` — `ByteDancePlatform = 'jimeng' | 'dreamina'`

---

## 三、登录能力缺失

### 3. xiaoyunque 完全缺失登录能力

当前 `XiaoYunqueProvider` 只支持 `image-generation`，国内版应支持：

| 能力 | 状态 |
|---|---|
| 图片生成 | ✅ 已有 |
| **登录（手机号/密码）** | ❌ 缺失 |
| **扫码登录** | ❌ 缺失 |
| **验证码/短信登录** | ❌ 缺失 |

**涉及文件**:
- `src/providers/bytedance/xyq/index.ts` — `supportedCapabilities` 中只有 `image-generation`

### 4. jimeng 国内版缺失手机号/验证码登录

当前 `ByteDanceProvider` 中的登录能力归属混乱：

| 能力 | 实际归属 | 问题 |
|---|---|---|
| `ByteDanceRegister` | dreamina 海外邮箱登录 | 不应出现在 jimeng 国内版 |
| `ByteDanceOAuthLogin` | jimeng 扫码登录 | ✅ 可复用 |
| `ByteDanceQrLogin` | jimeng 浏览器扫码登录 | ✅ 可复用 |
| **手机号/密码登录** | - | ❌ 缺失 |
| **验证码/短信登录** | - | ❌ 缺失 |

### 5. pippit 缺少邀请码注册

Pippit 注册流程中没有任何邀请码相关的参数或请求体字段：

**涉及文件**:
- `src/providers/bytedance/pippit/types.ts` — `PippitRegisterOptions` 接口缺少 `invitationCode` / `inviteCode` 字段
- `src/providers/bytedance/pippit/auth/pippit-register.ts` — 注册请求体中未携带邀请码参数

---

## 四、问题优先级

| 优先级 | 问题 | 影响范围 | 工作量预估 |
|---|---|---|---|
| P0 | xyq/ → xiaoyunque/ 目录重命名 + info.name 修正 | 目录+2个文件 | 小 |
| P0 | 拆分 ByteDanceProvider 为独立的 JimengProvider + DreaminaProvider | 大量文件重构 | 大 |
| P0 | xiaoyunque 补充登录能力（注册 + 扫码 + 验证码） | 新建 auth/ 模块 | 中 |
| P1 | jimeng 补充手机号/验证码登录 | 新建登录模块 | 中 |
| P1 | pippit 补充邀请码注册 | 修改 types + register 流程 | 小 |

# RunningHub API CLI (`rhcli`)

一键调用 RunningHub 全平台 API — 搜索工作流、管理账户、运行任务一站式完成。

```bash
pip install requests websocket-client
set RUNNINGHUB_API_KEY=your_key_here
python rhcli.py --help
```

> 搜索和浏览功能使用网页端 API（Cookie 模拟），无需 API Key；
> 运行任务、账户管理等操作需要 API Key。

---



## `upload` — 上传文件

```bash
python rhcli.py upload <file>
```

| 参数 | 必填 | 说明 |
|------|------|------|
| `file` | ✅ | 文件路径 |

上传到 RH 云端，返回 `download_url`。

---

## `query` — 查询任务

```bash
python rhcli.py query <task_id>
```

| 参数 | 必填 | 说明 |
|------|------|------|
| `task_id` | ✅ | 任务 ID |

返回完整 JSON + RH 消耗汇总。

---

## `download` — 下载结果

```bash
python rhcli.py download <task_id> [-o OUTPUT]
```

| 参数 | 必填 | 说明 |
|------|------|------|
| `task_id` | ✅ | 任务 ID |
| `-o, --output` | 否 | 输出目录（默认 `./output`） |

---

## `ai-app` — AI 应用

### `ai-app run`

```bash
python rhcli.py ai-app run <app_id> -n <nodeId:fieldName:value> [options]
```

| 参数 | 必填 | 说明 |
|------|------|------|
| `app_id` | ✅ | AI 应用 ID |
| `-n, --node` | ✅ | 节点参数，格式 `nodeId:fieldName:fieldValue`（可多次使用） |
| `--instance-type` | 否 | `default`(24G) / `plus`(48G) |
| `--personal-queue` | 否 | 使用个人独占队列 |
| `--webhook-url` | 否 | 任务完成回调地址 |
| `--retain-seconds` | 否 | 实例保留时长 10~180s |
| `--wait` | 否 | 自动轮询到完成并下载结果 |
| `--poll-interval` | 否 | 轮询间隔秒数（默认 3） |
| `--timeout` | 否 | 超时秒数（默认 600） |
| `--output-dir` | 否 | 结果下载目录（默认 `./output`） |

### `ai-app demo`

```bash
python rhcli.py ai-app demo <app_id>
```

| 参数 | 必填 | 说明 |
|------|------|------|
| `app_id` | ✅ | AI 应用 ID |

### `ai-app models`

```bash
python rhcli.py ai-app models [options]
```

| 参数 | 必填 | 说明 |
|------|------|------|
| `--resource-type` | 否 | `UNET` / `CHECKPOINT` / `LORA` / `GGUF` |
| `--resource-name` | 否 | 按名称搜索 |
| `--current` | 否 | 页码（默认 1） |
| `--size` | 否 | 每页条数（默认 10，最大 50） |

---

## `comfyui` — ComfyUI 工作流

### `comfyui run`

```bash
python rhcli.py comfyui run <workflow_id> [-n <nodeId:fieldName:value> ...] [options]
```

| 参数 | 必填 | 说明 |
|------|------|------|
| `workflow_id` | ✅ | 工作流 ID |
| `-n, --node` | 否 | 节点参数 `nodeId:fieldName:fieldValue`（可多次使用） |
| `--instance-type` | 否 | `default`(24G) / `plus`(48G) |
| `--personal-queue` | 否 | 独占类型任务入队 |
| `--no-metadata` | 否 | 不在图片中写入元信息 |
| `--webhook-url` | 否 | 任务完成回调地址 |
| `--workflow-json` | 否 | 自定义完整工作流 JSON（指定后忽略 workflowId） |
| `--retain-seconds` | 否 | 实例保留时长 10~180s |
| `--wait` | 否 | 自动轮询并实时显示节点进度（需 `pip install websocket-client`），完成后下载结果 |
| `--poll-interval` | 否 | 轮询间隔秒数（默认 3） |
| `--timeout` | 否 | 超时秒数（默认 600） |
| `--output-dir` | 否 | 结果下载目录（默认 `./output`） |

### `comfyui json`

```bash
python rhcli.py comfyui json <workflow_id>
```

| 参数 | 必填 | 说明 |
|------|------|------|
| `workflow_id` | ✅ | 工作流 ID |

### `comfyui cancel`

```bash
python rhcli.py comfyui cancel <task_id>
```

| 参数 | 必填 | 说明 |
|------|------|------|
| `task_id` | ✅ | 任务 ID |

---

## `account` — 账户管理

```bash
python rhcli.py account info          # RH币余额、运行中任务数、API类型
python rhcli.py account api-keys      # API Key 列表及已用额度
python rhcli.py account queue         # 队列状态：并发数/运行中/排队中
```

三个子命令均无额外参数。

---

## `webhook` — Webhook 调试

```bash
python rhcli.py webhook detail <task_id>
python rhcli.py webhook retry <webhook_id> <webhook_url>
```

| 命令 | 参数 | 必填 | 说明 |
|------|------|------|------|
| `detail` | `task_id` | ✅ | 任务 ID |
| `retry` | `webhook_id` | ✅ | Webhook 事件 ID |
| `retry` | `webhook_url` | ✅ | Webhook 回调地址 |

---

## `lora` — LoRA 模型上传

```bash
# 仅获取上传地址（需自行 PUT 文件到返回的 url）
python rhcli.py lora upload-url <lora_name> <md5_hex>

# 自动计算 MD5 并上传 .safetensors 文件
python rhcli.py lora upload <file> [--lora-name NAME]
```

| 命令 | 参数 | 必填 | 说明 |
|------|------|------|------|
| `upload-url` | `lora_name` | ✅ | LoRA 名称 |
| `upload-url` | `md5_hex` | ✅ | 文件 MD5 值 |
| `upload` | `file` | ✅ | `.safetensors` 文件路径 |
| `upload` | `--lora-name` | 否 | LoRA 名称（默认使用文件名） |

上传后返回 `fileName`，填入 `RHLoraLoader` 节点即可使用。

---

## `price` — 价格预估

```bash
python rhcli.py price <model_path> [-p key=value ...]
```

| 参数 | 必填 | 说明 |
|------|------|------|
| `model_path` | ✅ | 模型 API 路径后缀，如 `vidu/image-to-video-q2-pro` |
| `-p, --param` | ✅ | 请求参数 `key=value`（可多次使用），需包含模型必填参数 |

> **注意**：标准模型 API 的价格查询仅限**企业级-共享 API Key** 调用，消费级 Key 会返回 `Access Denied`。需传入模型要求的必填参数（如 `prompt`、`resolution` 等）才能正确估价，参数值需符合模型允许范围。
>
> 也可用 `model price <model_name>` 代替，自动映射路径。

---

## `model` — 标准模型 API

### `model list`

```bash
python rhcli.py model list
```

列出全部 126 个可用模型（按厂商分组）。覆盖以下类别：

| 类别 | 数量 |
|------|------|
| `image-to-video` 图生视频 | ~40 |
| `reference-to-video` 参考生视频 | 5 |
| `start-end-frame` 首尾帧生视频 | 8 |
| `text-to-video` 文生视频 | 1 |
| `text-to-image` 文生图 | ~40 |
| `image-to-image` 图生图 | 2 |
| `image-tools` 图片工具 | 2 |
| `reference-to-image` 参考生图 | 1 |
| `text-to-audio` 文生音频/TTS | 9 |
| `text-to-music` 文生音乐 | 6 |
| `text-to-lyrics` 文生歌词 | 1 |

### `model price`

```bash
python rhcli.py model price <model_name> -p key=value ...
```

| 参数 | 必填 | 说明 |
|------|------|------|
| `model_name` | ✅ | 模型名称（通过 `model list` 查看） |
| `-p, --param` | ❓ | 模型参数 `key=value`（部分模型需传必填参数才能估价） |

> **注意**：标准模型 API 的价格查询**仅限企业级-共享 API Key**调用。参数值需符合模型允许范围。

### `model run`

```bash
python rhcli.py model run <model_name> -p key=value [options]
```

| 参数 | 必填 | 说明 |
|------|------|------|
| `model_name` | ✅ | 模型名称（通过 `model list` 查看） |
| `-p, --param` | ✅ | 模型参数 `key=value`（可多次使用） |
| `--wait` | 否 | 自动轮询到完成并下载结果 |
| `--poll-interval` | 否 | 轮询间隔秒数（默认 3） |
| `--timeout` | 否 | 超时秒数（默认 600） |
| `--output-dir` | 否 | 结果下载目录（默认 `./output`） |

---

## `workflow price` — 查询工作流预估费用

```bash
python rhcli.py workflow price <workflow_id> [-n nodeId:fieldName:fieldValue ...]
```

| 参数 | 必填 | 说明 |
|------|------|------|
| `workflow_id` | ✅ | 工作流 ID |
| `-n, --node` | 否 | 节点参数（可选，用于更精确的实时估价） |

> 需要登录网页后将完整 Cookie（含 `Rh-Accesstoken`）复制到 `cookies.txt` 中。

---

## `search` — 搜索工作流

```bash
python rhcli.py search <keyword> [options]
```

| 参数 | 必填 | 说明 |
|------|------|------|
| `keyword` | ✅ | 搜索关键词（如"文生图""图生视频"） |
| `--page` | 否 | 页码（默认 1） |
| `--size` | 否 | 每页条数（默认 30） |
| `--sort` | 否 | 排序字段 |
| `--price` | 否 | 额外查询实例类型、平均用时和预估费用（较慢，逐个请求详情） |

**示例：**
```bash
# 搜索文生图工作流
python rhcli.py search 文生图

# 显示实例类型（轻量/标准/专业/旗舰）、平均运行时间和预估费用（需登录）
python rhcli.py search 文生图 --price

# 浏览首页模板推荐
python rhcli.py browse

# 按热度浏览模板
python rhcli.py browse --sort HOT --price
```

> 使用 `cookies.txt` 中的 Cookie（可选），不存在时自动生成；可在文件中放入 `Bearer <token>` 行启用认证。

---

## `browse` — 浏览模板列表

```bash
python rhcli.py browse [options]
```

| 参数 | 必填 | 说明 |
|------|------|------|
| `--page` | 否 | 页码（默认 1） |
| `--size` | 否 | 每页条数（默认 30） |
| `--sort` | 否 | 排序: `RECOMMEND`(推荐) / `LATEST`(最新) / `HOT`(热门) |
| `--price` | 否 | 额外查询实例类型和平均用时（较慢） |

---

## 图生视频（原 img2video）快速示例

```bash
# 1. 上传图片
python rhcli.py upload demo.jpg

# 2. 提交任务（替换 <URL> 为 upload 返回的 download_url）
python rhcli.py ai-app run 1952662283954663425 \
  -n 67:image:<URL> \
  -n 111:int:480 \
  -n 112:int:848 \
  --instance-type default \
  --wait
```

最终自动显示 RH 消耗。

---

## 环境变量 / 配置文件

| 变量/文件 | 说明 |
|-----------|------|
| `RUNNINGHUB_API_KEY` | API Key（也可用 `--api-key` 参数指定） |
| `cookies.txt` | （可选）浏览器 Cookie 字符串，用于搜索/浏览；不存在时自动生成 |
| `cookies.txt` 中的 `Bearer <token>` 行 | （可选）搜索/浏览时的 Authorization 令牌 |

---

## 常见用法组合

```bash
# AI应用：上传 → 提交 → 轮询 → 下载一条龙
URL=$(python rhcli.py upload input.jpg | python -c "import sys,json;print(json.load(sys.stdin)['data']['download_url'])")
python rhcli.py ai-app run <appId> -n 67:image:$URL --wait

# 快速查看任务 RH 消耗
python rhcli.py query <taskId> | python -c "
import sys,json
d=json.load(sys.stdin)
u=d.get('usage',{})
print(f\"消耗: {u.get('consumeCoins','?')} RH, 耗时: {u.get('taskCostTime','?')}s\")"
```

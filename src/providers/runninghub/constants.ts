/** RunningHub API 常量 + 模型注册表 */

import type { ModelInfo } from './types.js'

export const RUNNINGHUB_BASE_URL = 'https://www.runninghub.cn'

export const API_PATHS = {
  // 标准模型 API
  query: '/openapi/v2/query',
  upload: '/openapi/v2/media/upload/binary',
  pricePreview: '/openapi/v2/price-preview',

  // ComfyUI
  comfyuiCreate: '/task/openapi/create',
  comfyuiCancel: '/task/openapi/cancel',
  comfyuiOutputs: '/task/openapi/outputs',
  comfyuiJson: '/api/openapi/getJsonApiFormat',

  // AI App
  aiAppRun: '/openapi/v2/run/ai-app',
  aiAppDemo: '/api/webapp/apiCallDemo',

  // 账户
  accountStatus: '/uc/openapi/accountStatus',
  apiKeyList: '/openapi/v2/api-key/list',
  queueStatus: '/openapi/v2/queue/status',

  // Webhook
  webhookDetail: '/task/openapi/getWebhookDetail',
  webhookRetry: '/task/openapi/retryWebhook',

  // LoRA
  loraUploadUrl: '/api/openapi/getLoraUploadUrl',

  // 模型资源
  resourceList: '/openapi/v2/resource/list',

  // 搜索/浏览 (网页端)
  webAppList: '/api/webapp/list',
  templateList: '/api/portal/template/list',
  webAppDetail: '/api/webapp/detail',
  webAppPriceEstimate: '/api/workflow/webapp-price-estimate',
  costAverage: '/api/cost/average',
  systemConfig: '/api/system/getConfig',
} as const

export const INSTANCE_TYPE_LABELS: Record<string, string> = {
  lite: '轻量',
  standard: '标准',
  pro: '专业',
  max: '旗舰',
  default: '默认(24G)',
  plus: '增强(48G)',
}

export const MODEL_REGISTRY: Record<string, ModelInfo> = {
  // ── Vidu ──
  'vidu-i2v-q2-pro': {
    endpoint: '/openapi/v2/vidu/image-to-video-q2-pro',
    description: 'Vidu 图生视频 Q2 Pro',
    params: ['prompt', 'imageUrl', 'duration', 'resolution', 'movementAmplitude', 'bgm'],
  },
  'vidu-i2v-q2-turbo': {
    endpoint: '/openapi/v2/vidu/image-to-video-q2-turbo',
    description: 'Vidu 图生视频 Q2 Turbo',
    params: ['prompt', 'imageUrl', 'duration', 'resolution', 'movementAmplitude', 'bgm'],
  },
  'vidu-i2v-q2-pro-fast': {
    endpoint: '/openapi/v2/vidu/image-to-video-q2-pro-fast',
    description: 'Vidu 图生视频 Q2 Pro Fast',
    params: ['prompt', 'imageUrl', 'duration', 'resolution', 'movementAmplitude', 'bgm'],
  },
  'vidu-i2v-q3-pro': {
    endpoint: '/openapi/v2/vidu/image-to-video-q3-pro',
    description: 'Vidu 图生视频 Q3 Pro',
    params: ['prompt', 'imageUrl', 'duration', 'resolution', 'movementAmplitude', 'bgm'],
  },
  'vidu-i2v-q3-turbo': {
    endpoint: '/openapi/v2/vidu/image-to-video-q3-turbo',
    description: 'Vidu 图生视频 Q3 Turbo',
    params: ['prompt', 'imageUrl', 'duration', 'resolution', 'movementAmplitude', 'bgm'],
  },
  'vidu-sef-q2-pro': {
    endpoint: '/openapi/v2/vidu/start-end-frame-q2-pro',
    description: 'Vidu 首尾帧生视频 Q2 Pro',
    params: ['startImageUrl', 'endImageUrl', 'prompt', 'duration', 'resolution'],
  },
  'vidu-sef-q2-turbo': {
    endpoint: '/openapi/v2/vidu/start-end-frame-q2-turbo',
    description: 'Vidu 首尾帧生视频 Q2 Turbo',
    params: ['startImageUrl', 'endImageUrl', 'prompt', 'duration', 'resolution'],
  },
  'vidu-sef-q3-pro': {
    endpoint: '/openapi/v2/vidu/start-end-frame-q3-pro',
    description: 'Vidu 首尾帧生视频 Q3 Pro',
    params: ['startImageUrl', 'endImageUrl', 'prompt', 'duration', 'resolution'],
  },
  'vidu-sef-q3-turbo': {
    endpoint: '/openapi/v2/vidu/start-end-frame-q3-turbo',
    description: 'Vidu 首尾帧生视频 Q3 Turbo',
    params: ['startImageUrl', 'endImageUrl', 'prompt', 'duration', 'resolution'],
  },
  'vidu-sef-q2-pro-fast': {
    endpoint: '/openapi/v2/vidu/start-end-frame-q2-pro-fast',
    description: 'Vidu 首尾帧生视频 Q2 Pro Fast',
    params: ['startImageUrl', 'endImageUrl', 'prompt', 'duration', 'resolution'],
  },
  'vidu-ref-q3': {
    endpoint: '/openapi/v2/vidu/reference-to-video-q3',
    description: 'Vidu 参考生视频 Q3',
    params: ['imageUrls', 'prompt', 'duration', 'resolution'],
  },
  'vidu-ref-q3-mix': {
    endpoint: '/openapi/v2/vidu/reference-to-video-q3-mix',
    description: 'Vidu 参考生视频 Q3 Mix',
    params: ['imageUrls', 'prompt', 'duration', 'resolution'],
  },

  // ── 可灵 (Kling) ──
  'kling-i2v-2-5-turbo-std': {
    endpoint: '/openapi/v2/kling/image-to-video-2-5-turbo-std',
    description: '可灵图生视频 2.5 Turbo Standard',
    params: ['prompt', 'imageUrl', 'duration'],
  },
  'kling-i2v-2-5-turbo-pro': {
    endpoint: '/openapi/v2/kling/image-to-video-2-5-turbo-pro',
    description: '可灵图生视频 2.5 Turbo Pro',
    params: ['prompt', 'imageUrl', 'duration', 'endImageUrl'],
  },
  'kling-i2v-3-0-std': {
    endpoint: '/openapi/v2/kling/image-to-video-3-0-std',
    description: '可灵图生视频 3.0 Standard',
    params: ['prompt', 'imageUrl', 'duration', 'endImageUrl'],
  },
  'kling-i2v-3-0-pro': {
    endpoint: '/openapi/v2/kling/image-to-video-3-0-pro',
    description: '可灵图生视频 3.0 Pro',
    params: ['prompt', 'imageUrl', 'duration', 'endImageUrl'],
  },
  'kling-i2v-o3-std': {
    endpoint: '/openapi/v2/kling/image-to-video-o3-std',
    description: '可灵图生视频 O3 Standard',
    params: ['prompt', 'imageUrl', 'duration', 'endImageUrl'],
  },
  'kling-i2v-o3-pro': {
    endpoint: '/openapi/v2/kling/image-to-video-o3-pro',
    description: '可灵图生视频 O3 Pro',
    params: ['prompt', 'imageUrl', 'duration', 'endImageUrl'],
  },
  'kling-i2v-o3-4k': {
    endpoint: '/openapi/v2/kling/image-to-video-o3-4k',
    description: '可灵图生视频 O3 4K',
    params: ['prompt', 'imageUrl', 'duration', 'endImageUrl'],
  },
  'kling-i2v-2-6-pro': {
    endpoint: '/openapi/v2/kling/image-to-video-2-6-pro',
    description: '可灵图生视频 2.6 Pro',
    params: ['prompt', 'imageUrl', 'duration', 'endImageUrl'],
  },
  'kling-i2v-3-4k': {
    endpoint: '/openapi/v2/kling/image-to-video-v3-4k',
    description: '可灵图生视频 V3 4K',
    params: ['prompt', 'imageUrl', 'duration', 'endImageUrl'],
  },
  'kling-i2v-o1': {
    endpoint: '/openapi/v2/kling/image-to-video-o1',
    description: '可灵图生视频 O1',
    params: ['prompt', 'imageUrl', 'duration'],
  },
  'kling-sef-o1': {
    endpoint: '/openapi/v2/kling/start-end-frame-o1',
    description: '可灵首尾帧生视频 O1',
    params: ['prompt', 'startImageUrl', 'endImageUrl', 'duration'],
  },
  'kling-elements': {
    endpoint: '/openapi/v2/kling/elements',
    description: '可灵 Elements 元素锁定',
    params: ['prompt', 'imageUrls', 'elements'],
  },
  'kling-ref-o3-pro': {
    endpoint: '/openapi/v2/kling/reference-to-video-o3-pro',
    description: '可灵参考生视频 O3 Pro',
    params: ['imageUrls', 'referenceVideoUrl', 'prompt', 'duration'],
  },
  'kling-ref-o3-4k': {
    endpoint: '/openapi/v2/kling/reference-to-video-o3-4k',
    description: '可灵参考生视频 O3 4K',
    params: ['imageUrls', 'referenceVideoUrl', 'prompt', 'duration'],
  },

  // ── 海螺 (Hailuo) ──
  'hailuo-i2v-02-std': {
    endpoint: '/openapi/v2/hailuo/image-to-video-02-std',
    description: '海螺 02 图生视频 标准',
    params: ['prompt', 'imageUrl', 'duration'],
  },
  'hailuo-i2v-02-pro': {
    endpoint: '/openapi/v2/hailuo/image-to-video-02-pro',
    description: '海螺 02 图生视频 Pro',
    params: ['prompt', 'imageUrl', 'duration'],
  },
  'hailuo-i2v-02-fast': {
    endpoint: '/openapi/v2/hailuo/image-to-video-02-fast',
    description: '海螺 02 Fast',
    params: ['prompt', 'imageUrl', 'duration'],
  },
  'hailuo-i2v-2-3-std': {
    endpoint: '/openapi/v2/hailuo/image-to-video-2-3-std',
    description: '海螺 2.3 图生视频 标准',
    params: ['prompt', 'imageUrl', 'duration'],
  },
  'hailuo-i2v-2-3-pro': {
    endpoint: '/openapi/v2/hailuo/image-to-video-2-3-pro',
    description: '海螺 2.3 图生视频 Pro',
    params: ['prompt', 'imageUrl', 'duration'],
  },
  'hailuo-i2v-2-3-fast': {
    endpoint: '/openapi/v2/hailuo/image-to-video-2-3-fast',
    description: '海螺 2.3 Fast 图生视频',
    params: ['prompt', 'imageUrl', 'duration'],
  },
  'hailuo-i2v-2-3-fast-pro': {
    endpoint: '/openapi/v2/hailuo/image-to-video-2-3-fast-pro',
    description: '海螺 2.3 Fast Pro 图生视频',
    params: ['prompt', 'imageUrl', 'duration'],
  },

  // ── 万相 (Wan) ──
  'wan-i2v-2-2': {
    endpoint: '/openapi/v2/wan/image-to-video-2-2',
    description: '万相 2.2 图生视频',
    params: ['prompt', 'imageUrl', 'duration', 'resolution'],
  },
  'wan-sef-2-2': {
    endpoint: '/openapi/v2/wan/start-end-frame-2-2',
    description: '万相 2.2 首尾帧生视频',
    params: ['prompt', 'startImageUrl', 'endImageUrl', 'duration', 'resolution'],
  },
  'wan-i2v-2-6': {
    endpoint: '/openapi/v2/wan/image-to-video-2-6',
    description: '万相 2.6 图生视频',
    params: ['prompt', 'imageUrl', 'duration', 'resolution'],
  },
  'wan-i2v-2-6-flash': {
    endpoint: '/openapi/v2/wan/image-to-video-2-6-flash',
    description: '万相 2.6 图生视频 Flash',
    params: ['prompt', 'imageUrl', 'duration', 'resolution'],
  },
  'wan-i2v-2-7': {
    endpoint: '/openapi/v2/wan/image-to-video-2-7',
    description: '万相 2.7 图生视频',
    params: ['prompt', 'imageUrl', 'duration', 'resolution', 'endImageUrl'],
  },
  'wan-i2v-2-5-preview': {
    endpoint: '/openapi/v2/wan/image-to-video-2-5-preview',
    description: '万相 2.5 Preview 图生视频',
    params: ['prompt', 'imageUrl', 'duration', 'resolution'],
  },
  'wan-ref-2-6': {
    endpoint: '/openapi/v2/wan/reference-to-video-2-6',
    description: '万相 2.6 参考生视频',
    params: ['imageUrls', 'prompt', 'duration', 'resolution'],
  },
  'wan-ref-2-6-flash': {
    endpoint: '/openapi/v2/wan/reference-to-video-2-6-flash',
    description: '万相 2.6 参考生视频 Flash',
    params: ['imageUrls', 'prompt', 'duration', 'resolution'],
  },
  'wan-ref-2-7': {
    endpoint: '/openapi/v2/wan/reference-to-video-2-7',
    description: '万相 2.7 参考生视频',
    params: ['imageUrls', 'prompt', 'duration', 'resolution'],
  },

  // ── Seedance ──
  'seedance-i2v-1-5-pro': {
    endpoint: '/openapi/v2/seedance/image-to-video-1-5-pro',
    description: 'Seedance 1.5 Pro 图生视频',
    params: ['prompt', 'imageUrl', 'duration'],
  },
  'seedance-i2v-1-5-pro-fast': {
    endpoint: '/openapi/v2/seedance/image-to-video-1-5-pro-fast',
    description: 'Seedance 1.5 Pro Fast 图生视频',
    params: ['prompt', 'imageUrl', 'duration'],
  },
  'seedance2-i2v': {
    endpoint: '/openapi/v2/seedance2/image-to-video',
    description: 'Seedance 2.0 图生视频',
    params: ['prompt', 'imageUrl', 'duration', 'endImageUrl'],
  },
  'seedance2-i2v-fast': {
    endpoint: '/openapi/v2/seedance2/image-to-video-fast',
    description: 'Seedance 2.0 Fast 图生视频',
    params: ['prompt', 'imageUrl', 'duration', 'endImageUrl'],
  },
  'seedance2-multimodal': {
    endpoint: '/openapi/v2/seedance2/multimodal',
    description: 'Seedance 2.0 多模态视频',
    params: ['prompt', 'imageUrls', 'videoUrls', 'audioUrls', 'duration'],
  },
  'seedance2-multimodal-fast': {
    endpoint: '/openapi/v2/seedance2/multimodal-fast',
    description: 'Seedance 2.0 Fast 多模态视频',
    params: ['prompt', 'imageUrls', 'videoUrls', 'audioUrls', 'duration'],
  },

  // ── 全能视频 (OmniVideo) ──
  'omni-i2v-v3-1-lite': {
    endpoint: '/openapi/v2/omnivideo/image-to-video-v3-1-lite',
    description: '全能视频 V3.1 Lite 图生视频 (官方稳定版)',
    params: ['prompt', 'imageUrl', 'duration', 'resolution'],
  },
  'omni-i2v-v3-1-pro': {
    endpoint: '/openapi/v2/omnivideo/image-to-video-v3-1-pro',
    description: '全能视频 V3.1 Pro 图生视频 (官方稳定版)',
    params: ['prompt', 'imageUrl', 'duration', 'resolution'],
  },
  'omni-i2v-v3-1-fast': {
    endpoint: '/openapi/v2/omnivideo/image-to-video-v3-1-fast',
    description: '全能视频 V3.1 Fast 图生视频 (官方稳定版)',
    params: ['prompt', 'imageUrl', 'duration', 'resolution'],
  },
  'omni-i2v-v3-1-pro-ref': {
    endpoint: '/openapi/v2/omnivideo/reference-to-video-v3-1-pro',
    description: '全能视频 V3.1 Pro 参考生视频 (官方稳定版)',
    params: ['imageUrls', 'prompt', 'duration', 'resolution'],
  },
  'omni-sef-v3-1-pro': {
    endpoint: '/openapi/v2/omnivideo/start-end-frame-v3-1-pro',
    description: '全能视频 V3.1 Pro 首尾帧生视频 (低价渠道版)',
    params: ['startImageUrl', 'endImageUrl', 'prompt', 'duration'],
  },
  'omni-sef-v3-1-fast': {
    endpoint: '/openapi/v2/omnivideo/start-end-frame-v3-1-fast',
    description: '全能视频 V3.1 Fast 首尾帧生视频 (低价渠道版)',
    params: ['startImageUrl', 'endImageUrl', 'prompt', 'duration'],
  },
  'omni-i2v-s-std': {
    endpoint: '/openapi/v2/omnivideo-s/image-to-video-std',
    description: '全能视频 S 图生视频 (官方稳定版)',
    params: ['prompt', 'imageUrl', 'duration'],
  },
  'omni-i2v-s-pro': {
    endpoint: '/openapi/v2/omnivideo-s/image-to-video-pro',
    description: '全能视频 S 图生视频 Pro (官方稳定版)',
    params: ['prompt', 'imageUrl', 'duration'],
  },
  'omni-t2v-s-pro': {
    endpoint: '/openapi/v2/omnivideo-s/text-to-video-pro',
    description: '全能视频 S 文生视频 Pro (官方稳定版)',
    params: ['prompt', 'duration'],
  },
  'omni-i2v-x-std': {
    endpoint: '/openapi/v2/omnivideo-x/image-to-video-std',
    description: '全能视频 X 图生视频 (官方稳定版)',
    params: ['prompt', 'imageUrl', 'duration'],
  },

  // ── 悠船 (YouChuan) ──
  'youchuan-i2v': {
    endpoint: '/openapi/v2/youchuan/image-to-video',
    description: '悠船图生视频',
    params: ['imageUrl', 'endImageUrl', 'prompt', 'resolution'],
  },

  // ── PixVerse ──
  'pixverse-i2v-v6': {
    endpoint: '/openapi/v2/pixverse/image-to-video-v6',
    description: 'PixVerse V6 图生视频',
    params: ['prompt', 'imageUrl', 'duration', 'resolution'],
  },

  // ── LTX ──
  'ltx-i2v-2-3': {
    endpoint: '/openapi/v2/ltx/image-to-video-2-3',
    description: 'LTX 2.3 图生视频',
    params: ['prompt', 'imageUrl', 'duration'],
  },
  'ltx-i2v-2-3-lora': {
    endpoint: '/openapi/v2/ltx/image-to-video-2-3-lora',
    description: 'LTX 2.3 图生视频 LoRA',
    params: ['prompt', 'imageUrl', 'duration', 'loraUrls'],
  },

  // ── SkyReels ──
  'skyreels-i2v-v4-std': {
    endpoint: '/openapi/v2/skyreels/image-to-video-v4-std',
    description: 'SkyReels V4 图生视频 标准版',
    params: ['prompt', 'imageUrl', 'duration'],
  },
  'skyreels-i2v-v4-fast': {
    endpoint: '/openapi/v2/skyreels/image-to-video-v4-fast',
    description: 'SkyReels V4 图生视频 Fast',
    params: ['prompt', 'imageUrl', 'duration'],
  },

  // ── HappyHorse ──
  'happyhorse-i2v-1-0': {
    endpoint: '/openapi/v2/happyhorse/image-to-video-1-0',
    description: 'HappyHorse 1.0 图生视频',
    params: ['prompt', 'imageUrl', 'duration', 'resolution'],
  },

  // ── Seedream 文生图 ──
  'seedream-v5-lite-t2i': {
    endpoint: '/openapi/v2/seedream-v5-lite/text-to-image',
    description: 'Seedream V5 Lite 文生图',
    params: ['prompt', 'width', 'height', 'sequentialImageGeneration', 'maxImages', 'toolsType', 'resolution'],
  },
  'seedream-v4-t2i': {
    endpoint: '/openapi/v2/seedream-v4/text-to-image',
    description: 'Seedream V4 文生图',
    params: ['prompt', 'width', 'height', 'sequentialImageGeneration', 'maxImages', 'resolution'],
  },
  'seedream-v4-5-t2i': {
    endpoint: '/openapi/v2/seedream-v4.5/text-to-image',
    description: 'Seedream V4.5 文生图',
    params: ['prompt', 'width', 'height', 'sequentialImageGeneration', 'maxImages', 'resolution'],
  },

  // ── 全能图片X 文生图 ──
  'rhart-x-g-t2i': {
    endpoint: '/openapi/v2/rhart-image-g/text-to-image',
    description: '全能图片X 文生图 (低价渠道版)',
    params: ['model', 'prompt', 'aspectRatio'],
  },
  'rhart-x-official-t2i': {
    endpoint: '/openapi/v2/rhart-image-x-official/text-to-image',
    description: '全能图片X 文生图片 (官方稳定版)',
    params: ['prompt', 'aspectRatio', 'outputFormat'],
  },
  'rhart-x-quality-t2i': {
    endpoint: '/openapi/v2/rhart-imagine-image-quality/text-to-image',
    description: '全能图片X 高质量文生图 (官方稳定版)',
    params: ['prompt', 'aspectRatio', 'resolution', 'numImages', 'outputFormat'],
  },

  // ── Qwen 文生图 ──
  'qwen-image-2512-t2i': {
    endpoint: '/openapi/v2/rhart-image/qwen-image/text-to-image-2512',
    description: 'Qwen-Image 2512 文生图',
    params: ['3##text', '25##select', '23##value', '24##value', '31##file_type'],
  },
  'qwen-image-2512-lora-t2i': {
    endpoint: '/openapi/v2/rhart-image/qwen-image/text-to-image-2512-lora',
    description: 'Qwen-Image 2512 文生图 LoRA',
    params: ['24##select', '6##text', '10##lora_name', '10##strength_model', '30##file_type'],
  },

  // ── Z-Image 文生图 ──
  'z-image-turbo-t2i': {
    endpoint: '/openapi/v2/rhart-image/z-image/turbo',
    description: 'Z-Image Turbo 文生图',
    params: ['10##text', '28##select', '29##file_type'],
  },
  'z-image-turbo-lora-t2i': {
    endpoint: '/openapi/v2/rhart-image/z-image/turbo-lora',
    description: 'Z-Image Turbo 文生图 LoRA',
    params: ['6##text', '30##select', '38##lora_name', '38##strength_model', '34##file_type'],
  },

  // ── F 系列 (FLUX) 文生图 ──
  'f-krea-dev-lora': {
    endpoint: '/openapi/v2/rhart-image/f-krea-dev-lora',
    description: 'F-Krea-Dev 文生图 LoRA',
    params: ['133##select', '45##text', '115##lora_name', '115##strength_model', '135##file_type'],
  },
  'f-dev-lora': {
    endpoint: '/openapi/v2/rhart-image/f-dev-lora',
    description: 'F-Dev 文生图 LoRA',
    params: ['104##select', '105##text', '107##lora_name', '107##strength_model', '106##file_type'],
  },
  'f-dev': {
    endpoint: '/openapi/v2/rhart-image/f-dev',
    description: 'F-Dev 文生图 (FLUX.1-dev)',
    params: ['23##text', '43##select', '48##file_type'],
  },
  'f-2-dev-t2i': {
    endpoint: '/openapi/v2/rhart-image/f-2-dev/text-to-image',
    description: 'F-2-Dev 文生图 (FLUX.2)',
    params: ['12##text', '41##select', '30##value', '29##value', '43##file_type'],
  },
  'f-2-dev-t2i-lora': {
    endpoint: '/openapi/v2/rhart-image/f-2-dev/text-to-image-lora',
    description: 'F-2-Dev 文生图 LoRA (FLUX.2)',
    params: ['12##text', '42##select', '43##value', '30##value', '16##lora_name', '16##strength_model', '44##file_type'],
  },
  'f-2-klein-9b-t2i': {
    endpoint: '/openapi/v2/rhart-image/f-2-klein-9b/text-to-image',
    description: 'F-2-Klein-9B 文生图 (FLUX.2)',
    params: ['36##text', '51##select', '35##value', '34##value', '54##file_type'],
  },
  'f-2-klein-9b-t2i-lora': {
    endpoint: '/openapi/v2/rhart-image/f-2-klein-9b/text-to-image-lora',
    description: 'F-2-Klein-9B 文生图 LoRA (FLUX.2)',
    params: ['52##select', '36##value', '35##value', '37##text', '59##lora_name', '59##strength_model', '55##file_type'],
  },
  'f-2-klein-4b-t2i': {
    endpoint: '/openapi/v2/rhart-image/f-2-klein-4b/text-to-image',
    description: 'F-2-Klein-4B 文生图 (FLUX.2)',
    params: ['9##text', '25##value', '26##value', '94##select', '103##file_type'],
  },
  'f-2-klein-4b-t2i-lora': {
    endpoint: '/openapi/v2/rhart-image/f-2-klein-4b/text-to-image-lora',
    description: 'F-2-Klein-4B 文生图 LoRA (FLUX.2)',
    params: ['9##text', '33##select', '15##lora_name', '15##strength_model'],
  },

  // ── Wan 文生图 ──
  'wan-2-2-t2i-lora': {
    endpoint: '/openapi/v2/rhart-video/wan-2.2/text-to-image-lora',
    description: '万相 2.2 文生图 LoRA',
    params: ['79##text', '225##select', '216##value', '215##value', '229##lora_name', '229##strength_model', '201##file_type'],
  },
  'wan-2-7-t2i': {
    endpoint: '/openapi/v2/alibaba/wan-2.7/text-to-image',
    description: '万相 2.7 文生图',
    params: ['prompt', 'width', 'height', 'thinkingMode'],
  },
  'wan-2-7-t2i-pro': {
    endpoint: '/openapi/v2/alibaba/wan-2.7/text-to-image-pro',
    description: '万相 2.7 文生图 Pro',
    params: ['prompt', 'width', 'height', 'thinkingMode'],
  },
  'wan-2-5-preview-t2i': {
    endpoint: '/openapi/v2/alibaba/wan-2.5-preview/text-to-image',
    description: '万相 2.5 Preview 文生图',
    params: ['prompt', 'negativePrompt', 'size', 'n', 'promptExtend', 'seed'],
  },

  // ── 悠船 文生图 ──
  'youchuan-t2i-niji6': {
    endpoint: '/openapi/v2/youchuan/text-to-image-niji6',
    description: '悠船文生图 Niji 6',
    params: ['prompt', 'chaos', 'quality', 'stylize', 'weird', 'raw', 'imageUrl', 'iw', 'cref', 'cw', 'sref', 'sw', 'sv', 'stop', 'tile', 'aspectRatio'],
  },
  'youchuan-t2i-v61': {
    endpoint: '/openapi/v2/youchuan/text-to-image-v61',
    description: '悠船文生图 V6.1',
    params: ['prompt', 'negativePrompt', 'chaos', 'quality', 'stylize', 'weird', 'raw', 'imageUrl', 'iw', 'cref', 'cw', 'sref', 'sw', 'sv', 'stop', 'tile', 'aspectRatio'],
  },
  'youchuan-t2i-v7': {
    endpoint: '/openapi/v2/youchuan/text-to-image-v7',
    description: '悠船文生图 V7',
    params: ['prompt', 'negativePrompt', 'chaos', 'quality', 'stylize', 'weird', 'raw', 'imageUrl', 'iw', 'sref', 'sw', 'sv', 'oref', 'ow', 'tile', 'aspectRatio'],
  },
  'youchuan-t2i-niji7': {
    endpoint: '/openapi/v2/youchuan/text-to-image-niji7',
    description: '悠船文生图 Niji 7',
    params: ['prompt', 'chaos', 'stylize', 'weird', 'raw', 'imageUrl', 'iw', 'sref', 'sw', 'sv', 'aspectRatio'],
  },

  // ── 全能图片V1 文生图 ──
  'rhart-v1-official-t2i': {
    endpoint: '/openapi/v2/rhart-image-v1-official/text-to-image',
    description: '全能图片V1 文生图 (官方稳定版)',
    params: ['prompt', 'aspectRatio'],
  },
  'rhart-v1-t2i': {
    endpoint: '/openapi/v2/rhart-image-v1/text-to-image',
    description: '全能图片V1 文生图 (低价渠道版)',
    params: ['prompt', 'aspectRatio'],
  },

  // ── 全能图片PRO 文生图 ──
  'rhart-n-pro-official-t2i': {
    endpoint: '/openapi/v2/rhart-image-n-pro-official/text-to-image',
    description: '全能图片PRO 文生图 (官方稳定版)',
    params: ['resolution', 'prompt', 'aspectRatio'],
  },
  'rhart-n-pro-t2i': {
    endpoint: '/openapi/v2/rhart-image-n-pro/text-to-image',
    description: '全能图片PRO 文生图 (低价渠道版)',
    params: ['prompt', 'aspectRatio', 'resolution'],
  },
  'rhart-n-pro-ultra-t2i': {
    endpoint: '/openapi/v2/rhart-image-n-pro-official/text-to-image-ultra',
    description: '全能图片PRO 文生图 Ultra (官方稳定版)',
    params: ['prompt', 'resolution', 'aspectRatio'],
  },

  // ── 千问2.0 文生图 ──
  'qwen-2-0-t2i': {
    endpoint: '/openapi/v2/alibaba/qwen-image-2.0/text-to-image',
    description: '千问 2.0 文生图',
    params: ['prompt', 'negativePrompt', 'size', 'imageNum', 'promptExtend'],
  },
  'qwen-2-0-pro-t2i': {
    endpoint: '/openapi/v2/alibaba/qwen-image-2.0-pro/text-to-image',
    description: '千问 2.0 Pro 文生图',
    params: ['prompt', 'negativePrompt', 'size', 'imageNum', 'promptExtend'],
  },

  // ── 全能图片V2 文生图 ──
  'rhart-v2-official-t2i': {
    endpoint: '/openapi/v2/rhart-image-n-g31-flash-official/text-to-image',
    description: '全能图片V2 文生图 (官方稳定版)',
    params: ['prompt', 'aspectRatio', 'resolution'],
  },
  'rhart-v2-t2i': {
    endpoint: '/openapi/v2/rhart-image-n-g31-flash/text-to-image',
    description: '全能图片V2 文生图 (低价渠道版)',
    params: ['prompt', 'aspectRatio', 'resolution'],
  },

  // ── 全能图片G 文生图 ──
  'rhart-g-2-official-t2i': {
    endpoint: '/openapi/v2/rhart-image-g-2-official/text-to-image',
    description: '全能图片G-2 文生图 (官方稳定版)',
    params: ['prompt', 'aspectRatio', 'resolution', 'quality'],
  },
  'rhart-g-2-t2i': {
    endpoint: '/openapi/v2/rhart-image-g-2/text-to-image',
    description: '全能图片G-2.0 文生图 (低价渠道版)',
    params: ['prompt', 'aspectRatio', 'resolution'],
  },
  'rhart-g-1-5-official-t2i': {
    endpoint: '/openapi/v2/rhart-image-g-1.5-official/text-to-image',
    description: '全能图片G-1.5 文生图 (官方稳定版)',
    params: ['prompt', 'size', 'quality', 'background'],
  },
  'rhart-g-1-5-t2i': {
    endpoint: '/openapi/v2/rhart-image-g-1.5/text-to-image-[Deprecated]',
    description: '全能图片G-1.5 文生图 (低价渠道版-已下架)',
    params: ['prompt', 'aspectRatio'],
  },

  // ── Image-to-Image (图生图) ──
  'seedream-v5-lite-i2i': {
    endpoint: '/openapi/v2/seedream-v5-lite/image-to-image',
    description: 'Seedream V5 Lite 图生图',
    params: ['prompt', 'width', 'height', 'imageUrls', 'sequentialImageGeneration', 'maxImages', 'resolution'],
  },
  'rhart-x-g-i2i': {
    endpoint: '/openapi/v2/rhart-image-g/image-to-image',
    description: '全能图片X 图生图 (低价渠道版)',
    params: ['model', 'prompt', 'imageUrl'],
  },

  // ── Image Tools (图片工具) ──
  'wan-2-7-image-edit': {
    endpoint: '/openapi/v2/alibaba/wan-2.7/image-edit',
    description: '万相 2.7 图像编辑',
    params: ['imageUrls', 'prompt', 'width', 'height'],
  },
  'wan-2-7-image-edit-pro': {
    endpoint: '/openapi/v2/alibaba/wan-2.7/image-edit-pro',
    description: '万相 2.7 图像编辑 Pro',
    params: ['imageUrls', 'prompt', 'width', 'height'],
  },

  // ── Reference-to-Image (参考生图) ──
  'vidu-ref-q2-pro': {
    endpoint: '/openapi/v2/vidu/reference-to-video-q2-pro',
    description: 'Vidu 参考生视频 Q2 Pro',
    params: ['prompt', 'imageUrls', 'videos', 'aspectRatio', 'resolution', 'duration', 'movementAmplitude'],
  },

  // ── Text-to-Audio (文生音频/TTS) ──
  'minimax-speech-2-8-turbo': {
    endpoint: '/openapi/v2/rhart-audio/text-to-audio/speech-2.8-turbo',
    description: 'MiniMax Speech 2.8 Turbo TTS',
    params: ['text', 'pronunciation_dict', 'voice_id', 'speed', 'volume', 'pitch', 'emotion', 'enable_base64_output', 'english_normalization'],
  },
  'minimax-speech-2-8-hd': {
    endpoint: '/openapi/v2/rhart-audio/text-to-audio/speech-2.8-hd',
    description: 'MiniMax Speech 2.8 HD TTS',
    params: ['text', 'pronunciation_dict', 'voice_id', 'speed', 'volume', 'pitch', 'emotion', 'enable_base64_output', 'english_normalization'],
  },
  'minimax-speech-2-6-turbo': {
    endpoint: '/openapi/v2/rhart-audio/text-to-audio/speech-2.6-turbo',
    description: 'MiniMax Speech 2.6 Turbo TTS',
    params: ['text', 'pronunciation_dict', 'voice_id', 'speed', 'volume', 'pitch', 'emotion', 'enable_base64_output', 'english_normalization'],
  },
  'minimax-speech-2-6-hd': {
    endpoint: '/openapi/v2/rhart-audio/text-to-audio/speech-2.6-hd',
    description: 'MiniMax Speech 2.6 HD TTS',
    params: ['text', 'pronunciation_dict', 'voice_id', 'speed', 'volume', 'pitch', 'emotion', 'enable_base64_output', 'english_normalization'],
  },
  'minimax-speech-02-turbo': {
    endpoint: '/openapi/v2/rhart-audio/text-to-audio/speech-02-turbo',
    description: 'MiniMax Speech 02 Turbo TTS',
    params: ['text', 'pronunciation_dict', 'voice_id', 'speed', 'volume', 'pitch', 'emotion', 'enable_base64_output', 'english_normalization'],
  },
  'minimax-speech-02-hd': {
    endpoint: '/openapi/v2/rhart-audio/text-to-audio/speech-02-hd',
    description: 'MiniMax Speech 02 HD TTS',
    params: ['text', 'pronunciation_dict', 'voice_id', 'speed', 'volume', 'pitch', 'emotion', 'enable_base64_output', 'english_normalization'],
  },
  'minimax-music-2-5': {
    endpoint: '/openapi/v2/rhart-audio/text-to-audio/music-2.5',
    description: 'MiniMax Music 2.5 音乐生成',
    params: ['prompt', 'lyrics', 'bitrate', 'sampleRate'],
  },
  'kling-lip-sync-tts': {
    endpoint: '/openapi/v2/kling-lip-sync/tts',
    description: '可灵对口型 语音合成',
    params: ['text', 'voiceId', 'voiceLanguage', 'voiceSpeed'],
  },
  'minimax-voice-clone': {
    endpoint: '/openapi/v2/rhart-audio/text-to-audio/voice-clone',
    description: 'MiniMax 声音克隆',
    params: ['text', 'voice_id', 'speed', 'volume', 'pitch', 'emotion', 'enable_base64_output', 'english_normalization'],
  },

  // ── Text-to-Music (文生音乐) ──
  'suno-single-v5-5': {
    endpoint: '/openapi/v2/rhart-audio/suno-v5.5/single',
    description: 'Suno Single V5.5 文生音乐',
    params: ['title', 'description', 'make_instrumental'],
  },
  'suno-custom-v5-5': {
    endpoint: '/openapi/v2/rhart-audio/suno-v5.5/custom',
    description: 'Suno Custom V5.5 文生音乐 (自定义歌词)',
    params: ['title', 'description', 'lyrics', 'make_instrumental'],
  },
  'suno-single-v5': {
    endpoint: '/openapi/v2/rhart-audio/suno-v5/single',
    description: 'Suno Single V5 文生音乐',
    params: ['title', 'description', 'make_instrumental'],
  },
  'suno-custom-v5': {
    endpoint: '/openapi/v2/rhart-audio/suno-v5/custom',
    description: 'Suno Custom V5 文生音乐 (自定义歌词)',
    params: ['title', 'description', 'lyrics', 'make_instrumental'],
  },
  'suno-single-v4-5': {
    endpoint: '/openapi/v2/rhart-audio/suno-v4.5/single',
    description: 'Suno Single V4.5 文生音乐',
    params: ['title', 'description', 'make_instrumental'],
  },
  'suno-custom-v4-5': {
    endpoint: '/openapi/v2/rhart-audio/suno-v4.5/custom',
    description: 'Suno Custom V4.5 文生音乐 (自定义歌词)',
    params: ['title', 'description', 'lyrics', 'make_instrumental'],
  },

  // ── Text-to-Lyrics (文生歌词) ──
  'suno-lyrics': {
    endpoint: '/openapi/v2/rhart-audio/suno/lyrics',
    description: 'Suno 歌词生成',
    params: ['prompt'],
  },
}

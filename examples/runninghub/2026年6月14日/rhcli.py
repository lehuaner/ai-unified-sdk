#!/usr/bin/env python3
"""RunningHub API CLI - 管理 AI 应用、ComfyUI 工作流及标准模型 API"""

import argparse
import json
import mimetypes
import os
import random
import sys
import time
import uuid
from urllib.parse import urlparse

import requests

try:
    import websocket
    HAS_WEBSOCKET = True
except ImportError:
    HAS_WEBSOCKET = False

BASE_URL = "https://www.runninghub.cn"

MODEL_REGISTRY = {
    # ── Vidu ──
    "vidu-i2v-q2-pro": {
        "endpoint": "/openapi/v2/vidu/image-to-video-q2-pro",
        "description": "Vidu 图生视频 Q2 Pro",
        "params": ["prompt", "imageUrl", "duration", "resolution", "movementAmplitude", "bgm"],
    },
    "vidu-i2v-q2-turbo": {
        "endpoint": "/openapi/v2/vidu/image-to-video-q2-turbo",
        "description": "Vidu 图生视频 Q2 Turbo",
        "params": ["prompt", "imageUrl", "duration", "resolution", "movementAmplitude", "bgm"],
    },
    "vidu-i2v-q2-pro-fast": {
        "endpoint": "/openapi/v2/vidu/image-to-video-q2-pro-fast",
        "description": "Vidu 图生视频 Q2 Pro Fast",
        "params": ["prompt", "imageUrl", "duration", "resolution", "movementAmplitude", "bgm"],
    },
    "vidu-i2v-q3-pro": {
        "endpoint": "/openapi/v2/vidu/image-to-video-q3-pro",
        "description": "Vidu 图生视频 Q3 Pro",
        "params": ["prompt", "imageUrl", "duration", "resolution", "movementAmplitude", "bgm"],
    },
    "vidu-i2v-q3-turbo": {
        "endpoint": "/openapi/v2/vidu/image-to-video-q3-turbo",
        "description": "Vidu 图生视频 Q3 Turbo",
        "params": ["prompt", "imageUrl", "duration", "resolution", "movementAmplitude", "bgm"],
    },
    "vidu-sef-q2-pro": {
        "endpoint": "/openapi/v2/vidu/start-end-frame-q2-pro",
        "description": "Vidu 首尾帧生视频 Q2 Pro",
        "params": ["startImageUrl", "endImageUrl", "prompt", "duration", "resolution"],
    },
    "vidu-sef-q2-turbo": {
        "endpoint": "/openapi/v2/vidu/start-end-frame-q2-turbo",
        "description": "Vidu 首尾帧生视频 Q2 Turbo",
        "params": ["startImageUrl", "endImageUrl", "prompt", "duration", "resolution"],
    },
    "vidu-sef-q3-pro": {
        "endpoint": "/openapi/v2/vidu/start-end-frame-q3-pro",
        "description": "Vidu 首尾帧生视频 Q3 Pro",
        "params": ["startImageUrl", "endImageUrl", "prompt", "duration", "resolution"],
    },
    "vidu-sef-q3-turbo": {
        "endpoint": "/openapi/v2/vidu/start-end-frame-q3-turbo",
        "description": "Vidu 首尾帧生视频 Q3 Turbo",
        "params": ["startImageUrl", "endImageUrl", "prompt", "duration", "resolution"],
    },
    "vidu-sef-q2-pro-fast": {
        "endpoint": "/openapi/v2/vidu/start-end-frame-q2-pro-fast",
        "description": "Vidu 首尾帧生视频 Q2 Pro Fast",
        "params": ["startImageUrl", "endImageUrl", "prompt", "duration", "resolution"],
    },
    "vidu-ref-q3": {
        "endpoint": "/openapi/v2/vidu/reference-to-video-q3",
        "description": "Vidu 参考生视频 Q3",
        "params": ["imageUrls", "prompt", "duration", "resolution"],
    },
    "vidu-ref-q3-mix": {
        "endpoint": "/openapi/v2/vidu/reference-to-video-q3-mix",
        "description": "Vidu 参考生视频 Q3 Mix",
        "params": ["imageUrls", "prompt", "duration", "resolution"],
    },
    # ── 可灵 (Kling) ──
    "kling-i2v-2-5-turbo-std": {
        "endpoint": "/openapi/v2/kling/image-to-video-2-5-turbo-std",
        "description": "可灵图生视频 2.5 Turbo Standard",
        "params": ["prompt", "imageUrl", "duration"],
    },
    "kling-i2v-2-5-turbo-pro": {
        "endpoint": "/openapi/v2/kling/image-to-video-2-5-turbo-pro",
        "description": "可灵图生视频 2.5 Turbo Pro",
        "params": ["prompt", "imageUrl", "duration", "endImageUrl"],
    },
    "kling-i2v-3-0-std": {
        "endpoint": "/openapi/v2/kling/image-to-video-3-0-std",
        "description": "可灵图生视频 3.0 Standard",
        "params": ["prompt", "imageUrl", "duration", "endImageUrl"],
    },
    "kling-i2v-3-0-pro": {
        "endpoint": "/openapi/v2/kling/image-to-video-3-0-pro",
        "description": "可灵图生视频 3.0 Pro",
        "params": ["prompt", "imageUrl", "duration", "endImageUrl"],
    },
    "kling-i2v-o3-std": {
        "endpoint": "/openapi/v2/kling/image-to-video-o3-std",
        "description": "可灵图生视频 O3 Standard",
        "params": ["prompt", "imageUrl", "duration", "endImageUrl"],
    },
    "kling-i2v-o3-pro": {
        "endpoint": "/openapi/v2/kling/image-to-video-o3-pro",
        "description": "可灵图生视频 O3 Pro",
        "params": ["prompt", "imageUrl", "duration", "endImageUrl"],
    },
    "kling-i2v-o3-4k": {
        "endpoint": "/openapi/v2/kling/image-to-video-o3-4k",
        "description": "可灵图生视频 O3 4K",
        "params": ["prompt", "imageUrl", "duration", "endImageUrl"],
    },
    "kling-i2v-2-6-pro": {
        "endpoint": "/openapi/v2/kling/image-to-video-2-6-pro",
        "description": "可灵图生视频 2.6 Pro",
        "params": ["prompt", "imageUrl", "duration", "endImageUrl"],
    },
    "kling-i2v-3-4k": {
        "endpoint": "/openapi/v2/kling/image-to-video-v3-4k",
        "description": "可灵图生视频 V3 4K",
        "params": ["prompt", "imageUrl", "duration", "endImageUrl"],
    },
    "kling-i2v-o1": {
        "endpoint": "/openapi/v2/kling/image-to-video-o1",
        "description": "可灵图生视频 O1",
        "params": ["prompt", "imageUrl", "duration"],
    },
    "kling-sef-o1": {
        "endpoint": "/openapi/v2/kling/start-end-frame-o1",
        "description": "可灵首尾帧生视频 O1",
        "params": ["prompt", "startImageUrl", "endImageUrl", "duration"],
    },
    "kling-elements": {
        "endpoint": "/openapi/v2/kling/elements",
        "description": "可灵 Elements 元素锁定",
        "params": ["prompt", "imageUrls", "elements"],
    },
    "kling-ref-o3-pro": {
        "endpoint": "/openapi/v2/kling/reference-to-video-o3-pro",
        "description": "可灵参考生视频 O3 Pro",
        "params": ["imageUrls", "referenceVideoUrl", "prompt", "duration"],
    },
    "kling-ref-o3-4k": {
        "endpoint": "/openapi/v2/kling/reference-to-video-o3-4k",
        "description": "可灵参考生视频 O3 4K",
        "params": ["imageUrls", "referenceVideoUrl", "prompt", "duration"],
    },
    # ── 海螺 (Hailuo) ──
    "hailuo-i2v-02-std": {
        "endpoint": "/openapi/v2/hailuo/image-to-video-02-std",
        "description": "海螺 02 图生视频 标准",
        "params": ["prompt", "imageUrl", "duration"],
    },
    "hailuo-i2v-02-pro": {
        "endpoint": "/openapi/v2/hailuo/image-to-video-02-pro",
        "description": "海螺 02 图生视频 Pro",
        "params": ["prompt", "imageUrl", "duration"],
    },
    "hailuo-i2v-02-fast": {
        "endpoint": "/openapi/v2/hailuo/image-to-video-02-fast",
        "description": "海螺 02 Fast",
        "params": ["prompt", "imageUrl", "duration"],
    },
    "hailuo-i2v-2-3-std": {
        "endpoint": "/openapi/v2/hailuo/image-to-video-2-3-std",
        "description": "海螺 2.3 图生视频 标准",
        "params": ["prompt", "imageUrl", "duration"],
    },
    "hailuo-i2v-2-3-pro": {
        "endpoint": "/openapi/v2/hailuo/image-to-video-2-3-pro",
        "description": "海螺 2.3 图生视频 Pro",
        "params": ["prompt", "imageUrl", "duration"],
    },
    "hailuo-i2v-2-3-fast": {
        "endpoint": "/openapi/v2/hailuo/image-to-video-2-3-fast",
        "description": "海螺 2.3 Fast 图生视频",
        "params": ["prompt", "imageUrl", "duration"],
    },
    "hailuo-i2v-2-3-fast-pro": {
        "endpoint": "/openapi/v2/hailuo/image-to-video-2-3-fast-pro",
        "description": "海螺 2.3 Fast Pro 图生视频",
        "params": ["prompt", "imageUrl", "duration"],
    },
    # ── 万相 (Wan) ──
    "wan-i2v-2-2": {
        "endpoint": "/openapi/v2/wan/image-to-video-2-2",
        "description": "万相 2.2 图生视频",
        "params": ["prompt", "imageUrl", "duration", "resolution"],
    },
    "wan-sef-2-2": {
        "endpoint": "/openapi/v2/wan/start-end-frame-2-2",
        "description": "万相 2.2 首尾帧生视频",
        "params": ["prompt", "startImageUrl", "endImageUrl", "duration", "resolution"],
    },
    "wan-i2v-2-6": {
        "endpoint": "/openapi/v2/wan/image-to-video-2-6",
        "description": "万相 2.6 图生视频",
        "params": ["prompt", "imageUrl", "duration", "resolution"],
    },
    "wan-i2v-2-6-flash": {
        "endpoint": "/openapi/v2/wan/image-to-video-2-6-flash",
        "description": "万相 2.6 图生视频 Flash",
        "params": ["prompt", "imageUrl", "duration", "resolution"],
    },
    "wan-i2v-2-7": {
        "endpoint": "/openapi/v2/wan/image-to-video-2-7",
        "description": "万相 2.7 图生视频",
        "params": ["prompt", "imageUrl", "duration", "resolution", "endImageUrl"],
    },
    "wan-i2v-2-5-preview": {
        "endpoint": "/openapi/v2/wan/image-to-video-2-5-preview",
        "description": "万相 2.5 Preview 图生视频",
        "params": ["prompt", "imageUrl", "duration", "resolution"],
    },
    "wan-ref-2-6": {
        "endpoint": "/openapi/v2/wan/reference-to-video-2-6",
        "description": "万相 2.6 参考生视频",
        "params": ["imageUrls", "prompt", "duration", "resolution"],
    },
    "wan-ref-2-6-flash": {
        "endpoint": "/openapi/v2/wan/reference-to-video-2-6-flash",
        "description": "万相 2.6 参考生视频 Flash",
        "params": ["imageUrls", "prompt", "duration", "resolution"],
    },
    "wan-ref-2-7": {
        "endpoint": "/openapi/v2/wan/reference-to-video-2-7",
        "description": "万相 2.7 参考生视频",
        "params": ["imageUrls", "prompt", "duration", "resolution"],
    },
    # ── Seedance ──
    "seedance-i2v-1-5-pro": {
        "endpoint": "/openapi/v2/seedance/image-to-video-1-5-pro",
        "description": "Seedance 1.5 Pro 图生视频",
        "params": ["prompt", "imageUrl", "duration"],
    },
    "seedance-i2v-1-5-pro-fast": {
        "endpoint": "/openapi/v2/seedance/image-to-video-1-5-pro-fast",
        "description": "Seedance 1.5 Pro Fast 图生视频",
        "params": ["prompt", "imageUrl", "duration"],
    },
    "seedance2-i2v": {
        "endpoint": "/openapi/v2/seedance2/image-to-video",
        "description": "Seedance 2.0 图生视频",
        "params": ["prompt", "imageUrl", "duration", "endImageUrl"],
    },
    "seedance2-i2v-fast": {
        "endpoint": "/openapi/v2/seedance2/image-to-video-fast",
        "description": "Seedance 2.0 Fast 图生视频",
        "params": ["prompt", "imageUrl", "duration", "endImageUrl"],
    },
    "seedance2-multimodal": {
        "endpoint": "/openapi/v2/seedance2/multimodal",
        "description": "Seedance 2.0 多模态视频",
        "params": ["prompt", "imageUrls", "videoUrls", "audioUrls", "duration"],
    },
    "seedance2-multimodal-fast": {
        "endpoint": "/openapi/v2/seedance2/multimodal-fast",
        "description": "Seedance 2.0 Fast 多模态视频",
        "params": ["prompt", "imageUrls", "videoUrls", "audioUrls", "duration"],
    },
    # ── 全能视频 (OmniVideo) ──
    "omni-i2v-v3-1-lite": {
        "endpoint": "/openapi/v2/omnivideo/image-to-video-v3-1-lite",
        "description": "全能视频 V3.1 Lite 图生视频 (官方稳定版)",
        "params": ["prompt", "imageUrl", "duration", "resolution"],
    },
    "omni-i2v-v3-1-pro": {
        "endpoint": "/openapi/v2/omnivideo/image-to-video-v3-1-pro",
        "description": "全能视频 V3.1 Pro 图生视频 (官方稳定版)",
        "params": ["prompt", "imageUrl", "duration", "resolution"],
    },
    "omni-i2v-v3-1-fast": {
        "endpoint": "/openapi/v2/omnivideo/image-to-video-v3-1-fast",
        "description": "全能视频 V3.1 Fast 图生视频 (官方稳定版)",
        "params": ["prompt", "imageUrl", "duration", "resolution"],
    },
    "omni-i2v-v3-1-pro-ref": {
        "endpoint": "/openapi/v2/omnivideo/reference-to-video-v3-1-pro",
        "description": "全能视频 V3.1 Pro 参考生视频 (官方稳定版)",
        "params": ["imageUrls", "prompt", "duration", "resolution"],
    },
    "omni-sef-v3-1-pro": {
        "endpoint": "/openapi/v2/omnivideo/start-end-frame-v3-1-pro",
        "description": "全能视频 V3.1 Pro 首尾帧生视频 (低价渠道版)",
        "params": ["startImageUrl", "endImageUrl", "prompt", "duration"],
    },
    "omni-sef-v3-1-fast": {
        "endpoint": "/openapi/v2/omnivideo/start-end-frame-v3-1-fast",
        "description": "全能视频 V3.1 Fast 首尾帧生视频 (低价渠道版)",
        "params": ["startImageUrl", "endImageUrl", "prompt", "duration"],
    },
    "omni-i2v-s-std": {
        "endpoint": "/openapi/v2/omnivideo-s/image-to-video-std",
        "description": "全能视频 S 图生视频 (官方稳定版)",
        "params": ["prompt", "imageUrl", "duration"],
    },
    "omni-i2v-s-pro": {
        "endpoint": "/openapi/v2/omnivideo-s/image-to-video-pro",
        "description": "全能视频 S 图生视频 Pro (官方稳定版)",
        "params": ["prompt", "imageUrl", "duration"],
    },
    "omni-t2v-s-pro": {
        "endpoint": "/openapi/v2/omnivideo-s/text-to-video-pro",
        "description": "全能视频 S 文生视频 Pro (官方稳定版)",
        "params": ["prompt", "duration"],
    },
    "omni-i2v-x-std": {
        "endpoint": "/openapi/v2/omnivideo-x/image-to-video-std",
        "description": "全能视频 X 图生视频 (官方稳定版)",
        "params": ["prompt", "imageUrl", "duration"],
    },
    # ── 悠船 (YouChuan) ──
    "youchuan-i2v": {
        "endpoint": "/openapi/v2/youchuan/image-to-video",
        "description": "悠船图生视频",
        "params": ["imageUrl", "endImageUrl", "prompt", "resolution"],
    },
    # ── PixVerse ──
    "pixverse-i2v-v6": {
        "endpoint": "/openapi/v2/pixverse/image-to-video-v6",
        "description": "PixVerse V6 图生视频",
        "params": ["prompt", "imageUrl", "duration", "resolution"],
    },
    # ── LTX ──
    "ltx-i2v-2-3": {
        "endpoint": "/openapi/v2/ltx/image-to-video-2-3",
        "description": "LTX 2.3 图生视频",
        "params": ["prompt", "imageUrl", "duration"],
    },
    "ltx-i2v-2-3-lora": {
        "endpoint": "/openapi/v2/ltx/image-to-video-2-3-lora",
        "description": "LTX 2.3 图生视频 LoRA",
        "params": ["prompt", "imageUrl", "duration", "loraUrls"],
    },
    # ── SkyReels ──
    "skyreels-i2v-v4-std": {
        "endpoint": "/openapi/v2/skyreels/image-to-video-v4-std",
        "description": "SkyReels V4 图生视频 标准版",
        "params": ["prompt", "imageUrl", "duration"],
    },
    "skyreels-i2v-v4-fast": {
        "endpoint": "/openapi/v2/skyreels/image-to-video-v4-fast",
        "description": "SkyReels V4 图生视频 Fast",
        "params": ["prompt", "imageUrl", "duration"],
    },
    # ── HappyHorse ──
    "happyhorse-i2v-1-0": {
        "endpoint": "/openapi/v2/happyhorse/image-to-video-1-0",
        "description": "HappyHorse 1.0 图生视频",
        "params": ["prompt", "imageUrl", "duration", "resolution"],
    },
    # ── Seedream 文生图 ──
    "seedream-v5-lite-t2i": {
        "endpoint": "/openapi/v2/seedream-v5-lite/text-to-image",
        "description": "Seedream V5 Lite 文生图",
        "params": ["prompt", "width", "height", "sequentialImageGeneration", "maxImages", "toolsType", "resolution"],
    },
    "seedream-v4-t2i": {
        "endpoint": "/openapi/v2/seedream-v4/text-to-image",
        "description": "Seedream V4 文生图",
        "params": ["prompt", "width", "height", "sequentialImageGeneration", "maxImages", "resolution"],
    },
    "seedream-v4-5-t2i": {
        "endpoint": "/openapi/v2/seedream-v4.5/text-to-image",
        "description": "Seedream V4.5 文生图",
        "params": ["prompt", "width", "height", "sequentialImageGeneration", "maxImages", "resolution"],
    },
    # ── 全能图片X 文生图 ──
    "rhart-x-g-t2i": {
        "endpoint": "/openapi/v2/rhart-image-g/text-to-image",
        "description": "全能图片X 文生图 (低价渠道版)",
        "params": ["model", "prompt", "aspectRatio"],
    },
    "rhart-x-official-t2i": {
        "endpoint": "/openapi/v2/rhart-image-x-official/text-to-image",
        "description": "全能图片X 文生图片 (官方稳定版)",
        "params": ["prompt", "aspectRatio", "outputFormat"],
    },
    "rhart-x-quality-t2i": {
        "endpoint": "/openapi/v2/rhart-imagine-image-quality/text-to-image",
        "description": "全能图片X 高质量文生图 (官方稳定版)",
        "params": ["prompt", "aspectRatio", "resolution", "numImages", "outputFormat"],
    },
    # ── Qwen 文生图 ──
    "qwen-image-2512-t2i": {
        "endpoint": "/openapi/v2/rhart-image/qwen-image/text-to-image-2512",
        "description": "Qwen-Image 2512 文生图",
        "params": ["3##text", "25##select", "23##value", "24##value", "31##file_type"],
    },
    "qwen-image-2512-lora-t2i": {
        "endpoint": "/openapi/v2/rhart-image/qwen-image/text-to-image-2512-lora",
        "description": "Qwen-Image 2512 文生图 LoRA",
        "params": ["24##select", "6##text", "10##lora_name", "10##strength_model", "30##file_type"],
    },
    # ── Z-Image 文生图 ──
    "z-image-turbo-t2i": {
        "endpoint": "/openapi/v2/rhart-image/z-image/turbo",
        "description": "Z-Image Turbo 文生图",
        "params": ["10##text", "28##select", "29##file_type"],
    },
    "z-image-turbo-lora-t2i": {
        "endpoint": "/openapi/v2/rhart-image/z-image/turbo-lora",
        "description": "Z-Image Turbo 文生图 LoRA",
        "params": ["6##text", "30##select", "38##lora_name", "38##strength_model", "34##file_type"],
    },
    # ── F 系列 (FLUX) 文生图 ──
    "f-krea-dev-lora": {
        "endpoint": "/openapi/v2/rhart-image/f-krea-dev-lora",
        "description": "F-Krea-Dev 文生图 LoRA",
        "params": ["133##select", "45##text", "115##lora_name", "115##strength_model", "135##file_type"],
    },
    "f-dev-lora": {
        "endpoint": "/openapi/v2/rhart-image/f-dev-lora",
        "description": "F-Dev 文生图 LoRA",
        "params": ["104##select", "105##text", "107##lora_name", "107##strength_model", "106##file_type"],
    },
    "f-dev": {
        "endpoint": "/openapi/v2/rhart-image/f-dev",
        "description": "F-Dev 文生图 (FLUX.1-dev)",
        "params": ["23##text", "43##select", "48##file_type"],
    },
    "f-2-dev-t2i": {
        "endpoint": "/openapi/v2/rhart-image/f-2-dev/text-to-image",
        "description": "F-2-Dev 文生图 (FLUX.2)",
        "params": ["12##text", "41##select", "30##value", "29##value", "43##file_type"],
    },
    "f-2-dev-t2i-lora": {
        "endpoint": "/openapi/v2/rhart-image/f-2-dev/text-to-image-lora",
        "description": "F-2-Dev 文生图 LoRA (FLUX.2)",
        "params": ["12##text", "42##select", "43##value", "30##value", "16##lora_name", "16##strength_model", "44##file_type"],
    },
    "f-2-klein-9b-t2i": {
        "endpoint": "/openapi/v2/rhart-image/f-2-klein-9b/text-to-image",
        "description": "F-2-Klein-9B 文生图 (FLUX.2)",
        "params": ["36##text", "51##select", "35##value", "34##value", "54##file_type"],
    },
    "f-2-klein-9b-t2i-lora": {
        "endpoint": "/openapi/v2/rhart-image/f-2-klein-9b/text-to-image-lora",
        "description": "F-2-Klein-9B 文生图 LoRA (FLUX.2)",
        "params": ["52##select", "36##value", "35##value", "37##text", "59##lora_name", "59##strength_model", "55##file_type"],
    },
    "f-2-klein-4b-t2i": {
        "endpoint": "/openapi/v2/rhart-image/f-2-klein-4b/text-to-image",
        "description": "F-2-Klein-4B 文生图 (FLUX.2)",
        "params": ["9##text", "25##value", "26##value", "94##select", "103##file_type"],
    },
    "f-2-klein-4b-t2i-lora": {
        "endpoint": "/openapi/v2/rhart-image/f-2-klein-4b/text-to-image-lora",
        "description": "F-2-Klein-4B 文生图 LoRA (FLUX.2)",
        "params": ["9##text", "33##select", "15##lora_name", "15##strength_model"],
    },
    # ── Wan 文生图 ──
    "wan-2-2-t2i-lora": {
        "endpoint": "/openapi/v2/rhart-video/wan-2.2/text-to-image-lora",
        "description": "万相 2.2 文生图 LoRA",
        "params": ["79##text", "225##select", "216##value", "215##value", "229##lora_name", "229##strength_model", "201##file_type"],
    },
    "wan-2-7-t2i": {
        "endpoint": "/openapi/v2/alibaba/wan-2.7/text-to-image",
        "description": "万相 2.7 文生图",
        "params": ["prompt", "width", "height", "thinkingMode"],
    },
    "wan-2-7-t2i-pro": {
        "endpoint": "/openapi/v2/alibaba/wan-2.7/text-to-image-pro",
        "description": "万相 2.7 文生图 Pro",
        "params": ["prompt", "width", "height", "thinkingMode"],
    },
    "wan-2-5-preview-t2i": {
        "endpoint": "/openapi/v2/alibaba/wan-2.5-preview/text-to-image",
        "description": "万相 2.5 Preview 文生图",
        "params": ["prompt", "negativePrompt", "size", "n", "promptExtend", "seed"],
    },
    # ── 悠船 文生图 ──
    "youchuan-t2i-niji6": {
        "endpoint": "/openapi/v2/youchuan/text-to-image-niji6",
        "description": "悠船文生图 Niji 6",
        "params": ["prompt", "chaos", "quality", "stylize", "weird", "raw", "imageUrl", "iw", "cref", "cw", "sref", "sw", "sv", "stop", "tile", "aspectRatio"],
    },
    "youchuan-t2i-v61": {
        "endpoint": "/openapi/v2/youchuan/text-to-image-v61",
        "description": "悠船文生图 V6.1",
        "params": ["prompt", "negativePrompt", "chaos", "quality", "stylize", "weird", "raw", "imageUrl", "iw", "cref", "cw", "sref", "sw", "sv", "stop", "tile", "aspectRatio"],
    },
    "youchuan-t2i-v7": {
        "endpoint": "/openapi/v2/youchuan/text-to-image-v7",
        "description": "悠船文生图 V7",
        "params": ["prompt", "negativePrompt", "chaos", "quality", "stylize", "weird", "raw", "imageUrl", "iw", "sref", "sw", "sv", "oref", "ow", "tile", "aspectRatio"],
    },
    "youchuan-t2i-niji7": {
        "endpoint": "/openapi/v2/youchuan/text-to-image-niji7",
        "description": "悠船文生图 Niji 7",
        "params": ["prompt", "chaos", "stylize", "weird", "raw", "imageUrl", "iw", "sref", "sw", "sv", "aspectRatio"],
    },
    # ── 全能图片V1 文生图 ──
    "rhart-v1-official-t2i": {
        "endpoint": "/openapi/v2/rhart-image-v1-official/text-to-image",
        "description": "全能图片V1 文生图 (官方稳定版)",
        "params": ["prompt", "aspectRatio"],
    },
    "rhart-v1-t2i": {
        "endpoint": "/openapi/v2/rhart-image-v1/text-to-image",
        "description": "全能图片V1 文生图 (低价渠道版)",
        "params": ["prompt", "aspectRatio"],
    },
    # ── 全能图片PRO 文生图 ──
    "rhart-n-pro-official-t2i": {
        "endpoint": "/openapi/v2/rhart-image-n-pro-official/text-to-image",
        "description": "全能图片PRO 文生图 (官方稳定版)",
        "params": ["resolution", "prompt", "aspectRatio"],
    },
    "rhart-n-pro-t2i": {
        "endpoint": "/openapi/v2/rhart-image-n-pro/text-to-image",
        "description": "全能图片PRO 文生图 (低价渠道版)",
        "params": ["prompt", "aspectRatio", "resolution"],
    },
    "rhart-n-pro-ultra-t2i": {
        "endpoint": "/openapi/v2/rhart-image-n-pro-official/text-to-image-ultra",
        "description": "全能图片PRO 文生图 Ultra (官方稳定版)",
        "params": ["prompt", "resolution", "aspectRatio"],
    },
    # ── 千问2.0 文生图 ──
    "qwen-2-0-t2i": {
        "endpoint": "/openapi/v2/alibaba/qwen-image-2.0/text-to-image",
        "description": "千问 2.0 文生图",
        "params": ["prompt", "negativePrompt", "size", "imageNum", "promptExtend"],
    },
    "qwen-2-0-pro-t2i": {
        "endpoint": "/openapi/v2/alibaba/qwen-image-2.0-pro/text-to-image",
        "description": "千问 2.0 Pro 文生图",
        "params": ["prompt", "negativePrompt", "size", "imageNum", "promptExtend"],
    },
    # ── 全能图片V2 文生图 ──
    "rhart-v2-official-t2i": {
        "endpoint": "/openapi/v2/rhart-image-n-g31-flash-official/text-to-image",
        "description": "全能图片V2 文生图 (官方稳定版)",
        "params": ["prompt", "aspectRatio", "resolution"],
    },
    "rhart-v2-t2i": {
        "endpoint": "/openapi/v2/rhart-image-n-g31-flash/text-to-image",
        "description": "全能图片V2 文生图 (低价渠道版)",
        "params": ["prompt", "aspectRatio", "resolution"],
    },
    # ── 全能图片G 文生图 ──
    "rhart-g-2-official-t2i": {
        "endpoint": "/openapi/v2/rhart-image-g-2-official/text-to-image",
        "description": "全能图片G-2 文生图 (官方稳定版)",
        "params": ["prompt", "aspectRatio", "resolution", "quality"],
    },
    "rhart-g-2-t2i": {
        "endpoint": "/openapi/v2/rhart-image-g-2/text-to-image",
        "description": "全能图片G-2.0 文生图 (低价渠道版)",
        "params": ["prompt", "aspectRatio", "resolution"],
    },
    "rhart-g-1-5-official-t2i": {
        "endpoint": "/openapi/v2/rhart-image-g-1.5-official/text-to-image",
        "description": "全能图片G-1.5 文生图 (官方稳定版)",
        "params": ["prompt", "size", "quality", "background"],
    },
    "rhart-g-1-5-t2i": {
        "endpoint": "/openapi/v2/rhart-image-g-1.5/text-to-image-[Deprecated]",
        "description": "全能图片G-1.5 文生图 (低价渠道版-已下架)",
        "params": ["prompt", "aspectRatio"],
    },
    # ── Image-to-Image (图生图/图像编辑) ──
    "seedream-v5-lite-i2i": {
        "endpoint": "/openapi/v2/seedream-v5-lite/image-to-image",
        "description": "Seedream V5 Lite 图生图",
        "params": ["prompt", "width", "height", "imageUrls", "sequentialImageGeneration", "maxImages", "resolution"],
    },
    "rhart-x-g-i2i": {
        "endpoint": "/openapi/v2/rhart-image-g/image-to-image",
        "description": "全能图片X 图生图 (低价渠道版)",
        "params": ["model", "prompt", "imageUrl"],
    },
    # ── Image Tools (图片工具) ──
    "wan-2-7-image-edit": {
        "endpoint": "/openapi/v2/alibaba/wan-2.7/image-edit",
        "description": "万相 2.7 图像编辑",
        "params": ["imageUrls", "prompt", "width", "height"],
    },
    "wan-2-7-image-edit-pro": {
        "endpoint": "/openapi/v2/alibaba/wan-2.7/image-edit-pro",
        "description": "万相 2.7 图像编辑 Pro",
        "params": ["imageUrls", "prompt", "width", "height"],
    },
    # ── Reference-to-Image (参考生图) ──
    "vidu-ref-q2-pro": {
        "endpoint": "/openapi/v2/vidu/reference-to-video-q2-pro",
        "description": "Vidu 参考生视频 Q2 Pro",
        "params": ["prompt", "imageUrls", "videos", "aspectRatio", "resolution", "duration", "movementAmplitude"],
    },
    # ── Text-to-Audio (文生音频/TTS) ──
    "minimax-speech-2-8-turbo": {
        "endpoint": "/openapi/v2/rhart-audio/text-to-audio/speech-2.8-turbo",
        "description": "MiniMax Speech 2.8 Turbo TTS",
        "params": ["text", "pronunciation_dict", "voice_id", "speed", "volume", "pitch", "emotion", "enable_base64_output", "english_normalization"],
    },
    "minimax-speech-2-8-hd": {
        "endpoint": "/openapi/v2/rhart-audio/text-to-audio/speech-2.8-hd",
        "description": "MiniMax Speech 2.8 HD TTS",
        "params": ["text", "pronunciation_dict", "voice_id", "speed", "volume", "pitch", "emotion", "enable_base64_output", "english_normalization"],
    },
    "minimax-speech-2-6-turbo": {
        "endpoint": "/openapi/v2/rhart-audio/text-to-audio/speech-2.6-turbo",
        "description": "MiniMax Speech 2.6 Turbo TTS",
        "params": ["text", "pronunciation_dict", "voice_id", "speed", "volume", "pitch", "emotion", "enable_base64_output", "english_normalization"],
    },
    "minimax-speech-2-6-hd": {
        "endpoint": "/openapi/v2/rhart-audio/text-to-audio/speech-2.6-hd",
        "description": "MiniMax Speech 2.6 HD TTS",
        "params": ["text", "pronunciation_dict", "voice_id", "speed", "volume", "pitch", "emotion", "enable_base64_output", "english_normalization"],
    },
    "minimax-speech-02-turbo": {
        "endpoint": "/openapi/v2/rhart-audio/text-to-audio/speech-02-turbo",
        "description": "MiniMax Speech 02 Turbo TTS",
        "params": ["text", "pronunciation_dict", "voice_id", "speed", "volume", "pitch", "emotion", "enable_base64_output", "english_normalization"],
    },
    "minimax-speech-02-hd": {
        "endpoint": "/openapi/v2/rhart-audio/text-to-audio/speech-02-hd",
        "description": "MiniMax Speech 02 HD TTS",
        "params": ["text", "pronunciation_dict", "voice_id", "speed", "volume", "pitch", "emotion", "enable_base64_output", "english_normalization"],
    },
    "minimax-music-2-5": {
        "endpoint": "/openapi/v2/rhart-audio/text-to-audio/music-2.5",
        "description": "MiniMax Music 2.5 音乐生成",
        "params": ["prompt", "lyrics", "bitrate", "sampleRate"],
    },
    "kling-lip-sync-tts": {
        "endpoint": "/openapi/v2/kling-lip-sync/tts",
        "description": "可灵对口型 语音合成",
        "params": ["text", "voiceId", "voiceLanguage", "voiceSpeed"],
    },
    "minimax-voice-clone": {
        "endpoint": "/openapi/v2/rhart-audio/text-to-audio/voice-clone",
        "description": "MiniMax 声音克隆",
        "params": ["text", "voice_id", "speed", "volume", "pitch", "emotion", "enable_base64_output", "english_normalization"],
    },
    # ── Text-to-Music (文生音乐) ──
    "suno-single-v5-5": {
        "endpoint": "/openapi/v2/rhart-audio/suno-v5.5/single",
        "description": "Suno Single V5.5 文生音乐",
        "params": ["title", "description", "make_instrumental"],
    },
    "suno-custom-v5-5": {
        "endpoint": "/openapi/v2/rhart-audio/suno-v5.5/custom",
        "description": "Suno Custom V5.5 文生音乐 (自定义歌词)",
        "params": ["title", "description", "lyrics", "make_instrumental"],
    },
    "suno-single-v5": {
        "endpoint": "/openapi/v2/rhart-audio/suno-v5/single",
        "description": "Suno Single V5 文生音乐",
        "params": ["title", "description", "make_instrumental"],
    },
    "suno-custom-v5": {
        "endpoint": "/openapi/v2/rhart-audio/suno-v5/custom",
        "description": "Suno Custom V5 文生音乐 (自定义歌词)",
        "params": ["title", "description", "lyrics", "make_instrumental"],
    },
    "suno-single-v4-5": {
        "endpoint": "/openapi/v2/rhart-audio/suno-v4.5/single",
        "description": "Suno Single V4.5 文生音乐",
        "params": ["title", "description", "make_instrumental"],
    },
    "suno-custom-v4-5": {
        "endpoint": "/openapi/v2/rhart-audio/suno-v4.5/custom",
        "description": "Suno Custom V4.5 文生音乐 (自定义歌词)",
        "params": ["title", "description", "lyrics", "make_instrumental"],
    },
    # ── Text-to-Lyrics (文生歌词) ──
    "suno-lyrics": {
        "endpoint": "/openapi/v2/rhart-audio/suno/lyrics",
        "description": "Suno 歌词生成",
        "params": ["prompt"],
    },
}

# ── 搜索/浏览辅助 (网页端 Cookie 模拟) ──

COOKIE_FILE = os.path.join(os.path.dirname(__file__), "cookies.txt")

BROWSER_HEADERS = {
    "accept": "application/json, text/plain, */*",
    "accept-language": "zh-CN,zh;q=0.9",
    "authorization": "Bearer null",
    "content-type": "application/json",
    "origin": "https://www.runninghub.cn",
    "referer": "https://www.runninghub.cn/",
    "sec-ch-ua": '"Chromium";v="148", "Google Chrome";v="148", "Not/A)Brand";v="99"',
    "sec-ch-ua-mobile": "?0",
    "sec-ch-ua-platform": '"Windows"',
    "sec-fetch-dest": "empty",
    "sec-fetch-mode": "cors",
    "sec-fetch-site": "same-origin",
    "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36",
    "user-language": "zh_CN",
}


def _random_ga_id():
    return f"GA1.1.{random.randint(100000000, 999999999)}.{int(time.time())}"


def _random_ga4_sid():
    ts = int(time.time())
    return f"GS2.1.s{ts}$o1$g1$t{ts}$j59$l0$h{random.randint(100000000, 999999999)}"


def generate_fake_cookies():
    cookies = (
        f"_ga={_random_ga_id()}; "
        f"_ga_M7HK0PR04Z={_random_ga4_sid()}; "
        f"AGL_USER_ID={uuid.uuid4()}; "
        f"HMACCOUNT={''.join(random.choices('0123456789ABCDEF', k=16))}; "
        f"Hm_lvt_183559298e888165ed7493cc9bde965d={int(time.time())}; "
        f"Hm_lpvt_183559298e888165ed7493cc9bde965d={int(time.time())}; "
        f"i18n_redirected=zh; "
        f"rh_cpu_menu_show=true"
    )
    return cookies


INSTANCE_TYPE_LABELS = {
    "lite": "轻量",
    "standard": "标准",
    "pro": "专业",
    "max": "旗舰",
}


def init_session():
    session = requests.Session()
    session.headers.update(BROWSER_HEADERS)

    if os.path.exists(COOKIE_FILE):
        with open(COOKIE_FILE, encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line or line.startswith("#"):
                    continue
                if line.startswith("Bearer "):
                    session.headers["authorization"] = line
                else:
                    session.headers["cookie"] = line
                    # 从 cookie 中提取 Rh-Accesstoken 用于价格查询接口
                    for part in line.split(";"):
                        part = part.strip()
                        if part.startswith("Rh-Accesstoken="):
                            token = part.removeprefix("Rh-Accesstoken=")
                            if not token.startswith("Bearer "):
                                token = "Bearer " + token
                            session.headers["authorization"] = token
    else:
        fake = generate_fake_cookies()
        print(f"[info] 未找到 {COOKIE_FILE}，使用自动生成的 Cookie", file=sys.stderr)
        session.headers["cookie"] = fake

    session.post("https://www.runninghub.cn/api/system/getConfig", json={}, timeout=15)

    return session


def web_api_post(session, path, payload):
    url = f"https://www.runninghub.cn{path}"
    resp = session.post(url, json=payload, timeout=15)
    if resp.status_code != 200:
        sys.exit(f"请求失败 (HTTP {resp.status_code}): {resp.text[:200]}")
    data = resp.json()
    if data.get("code") != 0:
        sys.exit(f"API 错误: {data}")
    return data.get("data", {})


def batch_fetch_details(session, wf_ids):
    details = {}
    for wid in wf_ids:
        try:
            resp = session.post(
                "https://www.runninghub.cn/api/webapp/detail",
                json={"webappId": wid},
                timeout=15,
            )
            d = resp.json()
            if d.get("code") == 0:
                dd = d["data"]
                inputs = []
                for n in dd.get("inputNodes", []):
                    inputs.append({
                        "nodeId": n["nodeId"],
                        "fieldName": n["fieldName"],
                        "fieldValue": n.get("fieldValue", ""),
                    })
                details[wid] = {
                    "instanceType": dd.get("instanceType"),
                    "avgRunningSeconds": dd.get("avgRunningSeconds"),
                    "inputs": inputs,
                }
        except Exception:
            pass
    return details


def fetch_price_estimates(session, details):
    """综合获取工作流费用：实时模型费(RMB) + 平均消耗(RH币)，使用默认入参"""
    prices = {}
    for wid, d in details.items():
        try:
            # 实时模型费（RMB）
            resp = session.post(
                "https://www.runninghub.cn/api/workflow/webapp-price-estimate",
                json={"webappId": wid, "inputs": d.get("inputs", [])},
                timeout=15,
            )
            rj = resp.json()
            rmb_price = ""
            if rj.get("code") == 0:
                rmb_price = rj["data"].get("priceText", "")

            # 平均消耗（RH币）
            resp2 = session.post(
                "https://www.runninghub.cn/api/cost/average",
                json={"dataId": wid, "dataType": "WEBAPP", "instanceType": "default"},
                timeout=15,
            )
            rj2 = resp2.json()
            coin = ""
            if rj2.get("code") == 0:
                c = rj2["data"].get("avgCoin")
                if c is not None:
                    coin = f"{c} RH"

            parts = [p for p in [coin, rmb_price] if p]
            prices[wid] = " + ".join(parts) if parts else ""
        except Exception:
            pass
    return prices


def print_workflows(records, details=None, prices=None):
    if not records:
        print("  无结果")
        return
    has_detail = details is not None
    has_price = prices is not None
    for i, wf in enumerate(records, 1):
        wid = wf.get("id", "?")
        name = wf.get("name", "?")
        owner = wf.get("owner", {}).get("name", "?")
        owner_id = wf.get("owner", {}).get("id", "?")
        stats = wf.get("statisticsInfo", {})
        uses = stats.get("useCount", "?")
        likes = stats.get("likeCount", "?")
        tags = ", ".join(t.get("name", "") for t in wf.get("tags", []) if t.get("name"))

        price_info = ""
        if has_detail and wid in details:
            d = details[wid]
            itype = d.get("instanceType")
            itype_label = INSTANCE_TYPE_LABELS.get(itype, itype or "?")
            avg_sec = d.get("avgRunningSeconds")
            price_info = f"  实例: {itype_label}"
            if avg_sec:
                price_info += f"  平均用时: {avg_sec}s"

        price_str = ""
        if has_price and wid in prices:
            ps = prices[wid]
            if ps:
                price_str = f"  费用: {ps}"

        print(f"  {i:2d}. [{tags}] {name}")
        print(f"      ID: {wid}  作者: {owner}  使用: {uses}次 {price_info}{price_str}")



# ── 工作流预估价格 ──

def cmd_workflow_price(args):
    session = init_session()
    wid = args.workflow_id
    nodes = []
    for n in args.node:
        parts = n.split(":", 2)
        if len(parts) == 3:
            nodes.append({"nodeId": parts[0], "fieldName": parts[1], "fieldValue": parts[2]})
        else:
            sys.exit(f"节点参数格式错误: {n}")

    print(f"查询工作流 {wid} 实时费用...")
    detail = batch_fetch_details(session, [wid]).get(wid)
    if detail:
        print(f"  实例: {INSTANCE_TYPE_LABELS.get(detail.get('instanceType', ''), detail.get('instanceType', '?'))}")
        avg = detail.get("avgRunningSeconds")
        if avg:
            print(f"  平均用时: {avg}s")
    estimate = fetch_price_estimates(session, {wid: detail or {"inputs": nodes or []}}).get(wid)
    if estimate:
        print(f"  实时估价: {estimate.get('priceText', '?')}")
        for n in estimate.get("nodes", []):
            print(f"    [{n.get('classType')}] {n.get('detail', '')}: {n.get('priceText', '?')}")
    if not estimate:
        print(f"  无法获取价格信息（请登录网页后复制完整 Cookie 到 cookies.txt，需包含 Rh-Accesstoken）")
    return estimate


# ── 搜索/浏览 ──

def cmd_search(args):
    session = init_session()
    payload = {
        "size": args.size,
        "current": args.page,
        "search": args.keyword,
        "sort": args.sort,
    }
    data = web_api_post(session, "/api/webapp/list", payload)
    records = data.get("records", [])
    total = data.get("total", 0)
    pages = data.get("pages", 1)

    details = None
    prices = None
    if args.price and records:
        wf_ids = [r["id"] for r in records]
        details = batch_fetch_details(session, wf_ids)
        prices = fetch_price_estimates(session, details)

    print(f"\n搜索 \"{args.keyword}\" 结果: 共 {total} 个，第 {args.page}/{pages} 页\n")
    print_workflows(records, details, prices)


def cmd_browse(args):
    session = init_session()
    payload = {
        "size": args.size,
        "current": args.page,
        "tags": [],
        "sort": args.sort,
    }
    data = web_api_post(session, "/api/portal/template/list", payload)
    records = data.get("records", [])
    total = data.get("total", 0)
    pages = data.get("pages", 1)

    details = None
    prices = None
    if args.price and records:
        wf_ids = [r["id"] for r in records]
        details = batch_fetch_details(session, wf_ids)
        prices = fetch_price_estimates(session, details)

    print(f"\n模板列表: 共 {total} 个，第 {args.page}/{pages} 页\n")
    print_workflows(records, details, prices)


def get_api_key(args=None):
    key = None
    if args and args.api_key:
        key = args.api_key
    if not key:
        key = os.environ.get("RUNNINGHUB_API_KEY")
    if not key:
        sys.exit("请提供 --api-key 或设置 RUNNINGHUB_API_KEY 环境变量")
    return key


def rh_headers(api_key):
    return {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}",
    }


def api_post(path, json_data, api_key=None):
    url = f"{BASE_URL}{path}"
    headers = rh_headers(api_key)
    resp = requests.post(url, headers=headers, json=json_data)
    return resp


def print_usage(usage, label="任务完成"):
    if not usage:
        return
    consume_money = usage.get("consumeMoney")
    consume_coins = usage.get("consumeCoins")
    third_party = usage.get("thirdPartyConsumeMoney")
    task_cost = usage.get("taskCostTime") or "0"
    print()
    print("=" * 52)
    print(f"  RunningHub - {label}")
    print("=" * 52)
    if task_cost != "0":
        print(f"  运行耗时 (ComfyUI):   {task_cost} 秒")
    if consume_money is not None:
        print(f"  运行时长消耗金额:      {consume_money} 元")
    if consume_coins is not None:
        print(f"  消耗 RH 币:            {consume_coins} RH")
    if third_party is not None:
        print(f"  三方 API 消费金额:     {third_party} 元")
    print("=" * 52)


def download_results(results, output_dir):
    if not results:
        print("  [-] 无结果文件")
        return
    os.makedirs(output_dir, exist_ok=True)
    for res in results:
        url = res.get("url")
        if not url:
            continue
        # 从 URL 提取原始文件名
        orig_name = url.rsplit("/", 1)[-1].split("?")[0] if "/" in url else ""
        if orig_name and "." in orig_name:
            filename = orig_name
        else:
            ext = res.get("outputType") or (url.rsplit(".", 1)[-1] if "." in url else "bin")
            ts = int(time.time())
            filename = f"{res.get('nodeId', 'output')}_{ts}.{ext}"
        filepath = os.path.join(output_dir, filename)
        # 同名文件加后缀
        if os.path.exists(filepath):
            base, ext = os.path.splitext(filename)
            filepath = os.path.join(output_dir, f"{base}_{int(time.time())}{ext}")
        r = requests.get(url, stream=True)
        if r.status_code != 200:
            print(f"  [!] 下载失败 {url}: HTTP {r.status_code}")
            continue
        with open(filepath, "wb") as f:
            for chunk in r.iter_content(chunk_size=8192):
                if chunk:
                    f.write(chunk)
        print(f"  [OK] 下载 -> {filepath}")


def wait_for_task(api_key, task_id, poll_interval=3, timeout=600):
    path = "/openapi/v2/query"
    payload = {"taskId": task_id}
    start = time.time()
    last_status = None
    while True:
        elapsed = time.time() - start
        if elapsed > timeout:
            sys.exit(f"任务超时 (>{timeout}s)")
        resp = api_post(path, payload, api_key)
        if resp.status_code != 200:
            print(f"  [!] 查询失败 (HTTP {resp.status_code}), 重试...", file=sys.stderr)
            time.sleep(poll_interval)
            continue
        data = resp.json()
        status = data.get("status")
        if status != last_status:
            print(f"  [{status}] 耗时 {elapsed:.1f}s")
            last_status = status
        if status == "SUCCESS":
            return data
        if status == "FAILED":
            err = data.get("errorMessage") or data.get("failedReason") or "未知错误"
            sys.exit(f"任务失败: {err}")
        time.sleep(poll_interval)


def poll_wss(api_key, task_id, timeout=30):
    """轮询获取 WSS 链接，超时返回 None"""
    headers = rh_headers(api_key)
    url = f"{BASE_URL}/task/openapi/outputs"
    for _ in range(timeout // 3):
        try:
            resp = requests.post(url, headers=headers, json={"apiKey": api_key, "taskId": task_id})
            if resp.status_code == 200:
                data = resp.json().get("data", {})
                if isinstance(data, dict):
                    wss = data.get("netWssUrl")
                    if wss:
                        return wss
                elif isinstance(data, list):
                    return None  # 已完成
        except Exception:
            pass
        time.sleep(3)
    return None


def get_node_id_map(api_key, workflow_id):
    """获取工作流节点 ID → 名称映射"""
    try:
        resp = api_post("/api/openapi/getJsonApiFormat", {"workflowId": workflow_id}, api_key)
        prompt_str = resp.json().get("data", {}).get("prompt", "{}")
        nodes = json.loads(prompt_str)
        return {nid: info.get("class_type", nid) for nid, info in nodes.items()}
    except Exception:
        return {}


def monitor_wss(wss_url, node_map):
    """通过 WebSocket 实时监控任务进度，返回 True 表示成功完成"""
    completed = set()
    tmp_node = None
    done = False

    def on_message(ws, msg):
        nonlocal tmp_node, done
        try:
            data = json.loads(msg)
            t = data.get("type", "")

            if t == "progress":
                d = data.get("data", {})
                nid = d.get("node", "")
                val = d.get("value", 0)
                mx = d.get("max", 0)
                name = node_map.get(nid, nid)
                pct = (val / mx * 100) if mx > 0 else 0
                total = len(node_map)
                dcount = len(completed)
                overall = (dcount / total * 100) if total > 0 else 0
                print(f"\r  进度: {overall:.0f}% ({dcount}/{total}) | 当前: {name} ({pct:.0f}%)   ", end="")

            elif t == "executing":
                if tmp_node:
                    completed.add(tmp_node)
                tmp_node = data.get("data", {}).get("node", "")
                if tmp_node:
                    name = node_map.get(tmp_node, tmp_node)
                    total = len(node_map)
                    dcount = len(completed)
                    overall = (dcount / total * 100) if total > 0 else 0
                    print(f"\r  进度: {overall:.0f}% ({dcount}/{total}) | 执行: {name}...   ", end="")

            elif t == "execution_cached":
                for nid in data.get("data", {}).get("nodes", []):
                    if nid:
                        completed.add(nid)
                        name = node_map.get(nid, nid)
                        print(f"\r  [缓存] {name}  ", end="")

            elif t == "execution_success":
                if tmp_node:
                    completed.add(tmp_node)
                done = True
                ws.close()

        except json.JSONDecodeError:
            pass

    ws = websocket.WebSocketApp(wss_url, on_message=on_message)
    ws.run_forever()
    return done


# ── Account ──

def cmd_account_info(args):
    api_key = get_api_key(args)
    resp = api_post("/uc/openapi/accountStatus", {"apikey": api_key}, api_key)
    if resp.status_code != 200:
        sys.exit(f"请求失败 (HTTP {resp.status_code}): {resp.text}")
    data = resp.json()
    d = data.get("data", {})
    print(json.dumps(data, ensure_ascii=False, indent=2))
    if d:
        print()
        print("=" * 40)
        print(f"  RH 币余额:       {d.get('remainCoins', '?')}")
        print(f"  钱包余额:        {d.get('remainMoney', '?')} {d.get('currency', '')}")
        print(f"  运行中任务数:    {d.get('currentTaskCounts', '?')}")
        print(f"  API 类型:        {d.get('apiType', '?')}")
        print("=" * 40)
    return data


def cmd_account_api_keys(args):
    api_key = get_api_key(args)
    headers = rh_headers(api_key)
    resp = requests.get(f"{BASE_URL}/openapi/v2/api-key/list", headers=headers)
    if resp.status_code != 200:
        sys.exit(f"请求失败 (HTTP {resp.status_code}): {resp.text}")
    data = resp.json()
    keys = data.get("data", [])
    print(json.dumps(data, ensure_ascii=False, indent=2))
    if keys:
        print(f"\n共 {len(keys)} 个 API Key:")
        for k in keys:
            print(f"  {k.get('key','?'):30s} 状态={k.get('status')} 已用额度={k.get('quotaUsed')}")
    return data


def cmd_account_queue(args):
    api_key = get_api_key(args)
    headers = rh_headers(api_key)
    resp = requests.get(f"{BASE_URL}/openapi/v2/queue/status", headers=headers)
    if resp.status_code != 200:
        sys.exit(f"请求失败 (HTTP {resp.status_code}): {resp.text}")
    data = resp.json()
    d = data.get("data", {})
    print(json.dumps(data, ensure_ascii=False, indent=2))
    if d:
        print()
        print("=" * 40)
        print(f"  KEY 类型:        {d.get('apiKeyType', '?')}")
        print(f"  最大并发:        {d.get('concurrentLimit', '?')}")
        print(f"  运行中:          {d.get('runningCount', '?')}")
        print(f"  排队中:          {d.get('queuedCount', '?')}")
        print(f"  总任务数:        {d.get('totalCurrentTasks', '?')}")
        print("=" * 40)
    return data


# ── Webhook ──

def cmd_webhook_detail(args):
    api_key = get_api_key(args)
    payload = {"taskId": args.task_id}
    resp = api_post("/task/openapi/getWebhookDetail", payload, api_key)
    if resp.status_code != 200:
        sys.exit(f"请求失败 (HTTP {resp.status_code}): {resp.text}")
    data = resp.json()
    print(json.dumps(data, ensure_ascii=False, indent=2))
    d = data.get("data")
    if d:
        print()
        print(f"  webhookId:   {d.get('id')}")
        print(f"  状态:        {d.get('callbackStatus')}")
        print(f"  重试次数:    {d.get('retryCount')}")
        print(f"  回调地址:    {d.get('webhookUrl')}")
    return data


def cmd_webhook_retry(args):
    api_key = get_api_key(args)
    payload = {
        "webhookId": args.webhook_id,
        "webhookUrl": args.webhook_url,
    }
    resp = api_post("/task/openapi/retryWebhook", payload, api_key)
    if resp.status_code != 200:
        sys.exit(f"请求失败 (HTTP {resp.status_code}): {resp.text}")
    data = resp.json()
    print(json.dumps(data, ensure_ascii=False, indent=2))
    return data


# ── Lora ──

def cmd_lora_upload_url(args):
    api_key = get_api_key(args)
    payload = {"loraName": args.lora_name, "md5Hex": args.md5_hex}
    resp = api_post("/api/openapi/getLoraUploadUrl", payload, api_key)
    if resp.status_code != 200:
        sys.exit(f"请求失败 (HTTP {resp.status_code}): {resp.text}")
    data = resp.json()
    print(json.dumps(data, ensure_ascii=False, indent=2))
    d = data.get("data")
    if d:
        print(f"\n  fileName: {d.get('fileName')}")
        print(f"  url:      {d.get('url')}")
        print(f"\n  使用 PUT 请求上传文件到上述 url，然后在 RHLoraLoader 中使用 fileName")
    return data


def cmd_lora_upload(args):
    api_key = get_api_key(args)
    filepath = args.file
    if not os.path.isfile(filepath):
        sys.exit(f"文件不存在: {filepath}")
    import hashlib
    md5 = hashlib.md5()
    with open(filepath, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            md5.update(chunk)
    md5_hex = md5.hexdigest()
    lora_name = args.lora_name or os.path.splitext(os.path.basename(filepath))[0]
    print(f"  计算 MD5: {md5_hex}")
    print(f"  LoRA 名称: {lora_name}")
    payload = {"loraName": lora_name, "md5Hex": md5_hex}
    resp = api_post("/api/openapi/getLoraUploadUrl", payload, api_key)
    if resp.status_code != 200:
        sys.exit(f"获取上传地址失败: {resp.text}")
    data = resp.json()
    upload_url = data.get("data", {}).get("url")
    if not upload_url:
        sys.exit(f"未获取到上传地址: {data}")
    print(f"  上传地址已获取，开始上传...")
    mime_type = "application/octet-stream"
    with open(filepath, "rb") as f:
        put_resp = requests.put(upload_url, data=f, headers={"Content-Type": mime_type})
    if put_resp.status_code not in (200, 201):
        sys.exit(f"上传文件失败 (HTTP {put_resp.status_code}): {put_resp.text}")
    print(f"  [OK] LoRA 上传成功!")
    print(f"  fileName: {data['data'].get('fileName')}")
    return data


# ── Price Preview ──

def cmd_price(args):
    # 注意：标准模型 API 的价格查询仅限企业级-共享 API Key 调用
    # 需传入模型必填参数（如 prompt、resolution 等）才能正确估价
    # 参数值需在模型允许范围内（如 resolution 可选 2k/3k 而非 720p）
    api_key = get_api_key(args)
    path = f"/openapi/v2/price-preview/{args.model_path.lstrip('/')}"
    payload = {}
    for p in args.param:
        if "=" not in p:
            sys.exit(f"参数格式错误: {p}")
        k, v = p.split("=", 1)
        payload[k] = v
    resp = api_post(path, payload, api_key)
    if resp.status_code != 200:
        sys.exit(f"请求失败 (HTTP {resp.status_code}): {resp.text}")
    data = resp.json()
    print(json.dumps(data, ensure_ascii=False, indent=2))
    if data.get("estimatedPrice") is not None:
        print()
        print("=" * 40)
        print(f"  预估价格:  {data['estimatedPrice']} {data.get('currency', '')}")
        print(f"  价格描述:  {data.get('priceText', '')}")
        print(f"  本次免费:  {data.get('isFreeThisCall', '?')}")
        print("=" * 40)
    return data


# ── Upload ──

def cmd_upload(args):
    api_key = get_api_key(args)
    filepath = args.file
    if not os.path.isfile(filepath):
        sys.exit(f"文件不存在: {filepath}")
    url = f"{BASE_URL}/openapi/v2/media/upload/binary"
    mime_type, _ = mimetypes.guess_type(filepath)
    headers = {"Authorization": f"Bearer {api_key}"}
    with open(filepath, "rb") as f:
        files = {"file": (os.path.basename(filepath), f, mime_type or "application/octet-stream")}
        resp = requests.post(url, headers=headers, files=files)
    if resp.status_code != 200:
        sys.exit(f"上传失败 (HTTP {resp.status_code}): {resp.text}")
    data = resp.json()
    print(json.dumps(data, ensure_ascii=False, indent=2))
    return data


# ── Query ──

def cmd_query(args):
    api_key = get_api_key(args)
    data = api_post("/openapi/v2/query", {"taskId": args.task_id}, api_key).json()
    print(json.dumps(data, ensure_ascii=False, indent=2))
    usage = data.get("usage")
    if usage:
        print_usage(usage, "任务查询")
    return data


# ── Download ──

def cmd_download(args):
    api_key = get_api_key(args)
    data = api_post("/openapi/v2/query", {"taskId": args.task_id}, api_key).json()
    if data.get("status") != "SUCCESS":
        print(f"任务状态: {data.get('status')}, 无法下载")
        return data
    results = data.get("results") or []
    download_results(results, args.output)
    usage = data.get("usage")
    if usage:
        print_usage(usage, "结果下载")
    return data


# ── AI App ──

def cmd_ai_app_run(args):
    api_key = get_api_key(args)
    node_list = []
    for n in args.node:
        parts = n.split(":", 2)
        if len(parts) == 3:
            node_list.append({"nodeId": parts[0], "fieldName": parts[1], "fieldValue": parts[2]})
        else:
            sys.exit(f"节点参数格式错误: {n} (应为 nodeId:fieldName:fieldValue)")
    payload = {
        "nodeInfoList": node_list,
        "instanceType": args.instance_type,
        "usePersonalQueue": "true" if args.personal_queue else "false",
    }
    if args.webhook_url:
        payload["webhookUrl"] = args.webhook_url
    if args.retain_seconds is not None:
        payload["retainSeconds"] = args.retain_seconds
    print(f"  提交 AI 应用任务: appId={args.app_id}")
    resp = api_post(f"/openapi/v2/run/ai-app/{args.app_id}", payload, api_key)
    if resp.status_code != 200:
        sys.exit(f"请求失败 (HTTP {resp.status_code}): {resp.text}")
    result = resp.json()
    status = result.get("status")
    if status == "FAILED":
        print(f"  [FAILED] 任务提交失败")
        err_msg = result.get("errorMessage", "")
        err_code = result.get("errorCode", "")
        failed_reason = result.get("failedReason")
        if err_code:
            print(f"  errorCode: {err_code}")
        if err_msg:
            print(f"  errorMessage: {err_msg}")
        if failed_reason:
            print(f"  failedReason:")
            print(json.dumps(failed_reason, ensure_ascii=False, indent=4))
        return result
    task_id = result.get("taskId")
    if not task_id:
        sys.exit(f"任务提交失败: {result}")
    print(f"  [OK] taskId: {task_id}")
    if args.wait:
        wss_ok = False
        if HAS_WEBSOCKET:
            print(f"  等待 WSS 链接...")
            wss = poll_wss(api_key, task_id, timeout=15)
            if wss:
                print(f"  实时进度监控...")
                wss_ok = monitor_wss(wss, {})
                if wss_ok:
                    print(f"  任务完成，获取结果...")
            else:
                print(f"  WSS 不可用，切换轮询模式...")
        if not wss_ok:
            final = wait_for_task(api_key, task_id, args.poll_interval, args.timeout)
        else:
            final = api_post("/openapi/v2/query", {"taskId": task_id}, api_key).json()
        results = final.get("results") or []
        download_results(results, args.output_dir)
        usage = final.get("usage")
        if usage:
            print_usage(usage, "AI 应用任务完成")
    return result


def cmd_ai_app_demo(args):
    api_key = get_api_key(args)
    params = {"apiKey": api_key, "webappId": args.app_id}
    headers = {"Authorization": f"Bearer {api_key}"}
    resp = requests.get(f"{BASE_URL}/api/webapp/apiCallDemo", params=params, headers=headers)
    if resp.status_code != 200:
        sys.exit(f"请求失败 (HTTP {resp.status_code}): {resp.text}")
    data = resp.json()
    print(json.dumps(data, ensure_ascii=False, indent=2))
    return data


def cmd_ai_app_models(args):
    api_key = get_api_key(args)
    payload = {}
    if args.resource_type:
        payload["resourceType"] = args.resource_type
    if args.resource_name:
        payload["resourceName"] = args.resource_name
    if args.current:
        payload["current"] = args.current
    if args.size:
        payload["size"] = args.size
    resp = api_post("/openapi/v2/resource/list", payload, api_key)
    data = resp.json()
    print(json.dumps(data, ensure_ascii=False, indent=2))
    records = data.get("data", {}).get("records", [])
    if records:
        print(f"\n共 {len(records)} 条记录")
        for r in records:
            print(f"  [{r.get('resourceType')}] {r.get('resourceName')} - {r.get('nodeModelName')}")
    return data


# ── ComfyUI ──

def cmd_comfyui_run(args):
    api_key = get_api_key(args)
    payload = {
        "workflowId": args.workflow_id,
        "instanceType": args.instance_type,
        "usePersonalQueue": args.personal_queue,
    }
    if args.no_metadata:
        payload["addMetadata"] = False
    node_list = []
    for n in args.node:
        parts = n.split(":", 2)
        if len(parts) == 3:
            node_list.append({"nodeId": parts[0], "fieldName": parts[1], "fieldValue": parts[2]})
        else:
            sys.exit(f"节点参数格式错误: {n}")
    if node_list:
        payload["nodeInfoList"] = node_list
    if args.webhook_url:
        payload["webhookUrl"] = args.webhook_url
    if args.workflow_json:
        payload["workflow"] = args.workflow_json
    if args.retain_seconds is not None:
        payload["retainSeconds"] = args.retain_seconds
    print(f"  提交 ComfyUI 任务: workflowId={args.workflow_id}")
    resp = api_post("/task/openapi/create", payload, api_key)
    if resp.status_code != 200:
        sys.exit(f"请求失败 (HTTP {resp.status_code}): {resp.text}")
    result = resp.json()
    if result.get("code") != 0:
        sys.exit(f"任务提交失败: {result}")
    task_id = result.get("data", {}).get("taskId")
    print(f"  [OK] taskId: {task_id}")
    if args.wait:
        wss_ok = False
        if HAS_WEBSOCKET:
            wss = poll_wss(api_key, task_id, timeout=30)
            if wss:
                node_map = get_node_id_map(api_key, args.workflow_id)
                print(f"  实时进度监控...")
                wss_ok = monitor_wss(wss, node_map)
                if wss_ok:
                    print(f"  任务完成，获取结果...")
        if not wss_ok:
            final = wait_for_task(api_key, task_id, args.poll_interval, args.timeout)
        else:
            final = api_post("/openapi/v2/query", {"taskId": task_id}, api_key).json()
        results = final.get("results") or []
        download_results(results, args.output_dir)
        usage = final.get("usage")
        if usage:
            print_usage(usage, "ComfyUI 任务完成")
    return result


def cmd_comfyui_json(args):
    api_key = get_api_key(args)
    payload = {"workflowId": args.workflow_id}
    resp = api_post("/api/openapi/getJsonApiFormat", payload, api_key)
    if resp.status_code != 200:
        sys.exit(f"请求失败 (HTTP {resp.status_code}): {resp.text}")
    data = resp.json()
    prompt_str = data.get("data", {}).get("prompt", "")
    if prompt_str:
        try:
            parsed = json.loads(prompt_str)
            print(json.dumps(parsed, ensure_ascii=False, indent=2))
        except json.JSONDecodeError:
            print(prompt_str)
    else:
        print(json.dumps(data, ensure_ascii=False, indent=2))
    return data


def cmd_comfyui_cancel(args):
    api_key = get_api_key(args)
    payload = {"taskId": args.task_id}
    resp = api_post("/task/openapi/cancel", payload, api_key)
    if resp.status_code != 200:
        sys.exit(f"请求失败 (HTTP {resp.status_code}): {resp.text}")
    data = resp.json()
    print(json.dumps(data, ensure_ascii=False, indent=2))
    return data


# ── Standard Model API ──

def cmd_model_list(args):
    print(f"可用标准模型 API 共 {len(MODEL_REGISTRY)} 个:\n")
    families = {}
    for name, info in MODEL_REGISTRY.items():
        family = name.split("-")[0]
        families.setdefault(family, []).append((name, info))
    for family in sorted(families):
        print(f"  [{family.upper()}]")
        for name, info in sorted(families[family]):
            print(f"    {name:45s} {info['description']}")
        print()


def cmd_model_run(args):
    api_key = get_api_key(args)
    if args.model_name not in MODEL_REGISTRY:
        sys.exit(f"未知模型 '{args.model_name}'。使用 'model list' 查看可用模型。")
    info = MODEL_REGISTRY[args.model_name]
    payload = {}
    for p in args.param:
        if "=" not in p:
            sys.exit(f"参数格式错误: {p} (应为 key=value)")
        key, value = p.split("=", 1)
        if value.lower() in ("true", "false"):
            value = value.lower() == "true"
        elif value.isdigit():
            value = int(value)
        payload[key] = value
    print(f"  调用模型: {info['description']}")
    print(f"  端点: {info['endpoint']}")
    resp = api_post(info["endpoint"], payload, api_key)
    if resp.status_code != 200:
        sys.exit(f"请求失败 (HTTP {resp.status_code}): {resp.text}")
    result = resp.json()
    task_id = result.get("taskId")
    if not task_id:
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return result
    print(f"  [OK] taskId: {task_id}")
    if args.wait:
        wss_ok = False
        if HAS_WEBSOCKET:
            wss = poll_wss(api_key, task_id, timeout=30)
            if wss:
                print(f"  实时进度监控...")
                wss_ok = monitor_wss(wss, {})
                if wss_ok:
                    print(f"  任务完成，获取结果...")
        if not wss_ok:
            final = wait_for_task(api_key, task_id, args.poll_interval, args.timeout)
        else:
            final = api_post("/openapi/v2/query", {"taskId": task_id}, api_key).json()
        results = final.get("results") or []
        download_results(results, args.output_dir)
        usage = final.get("usage")
        if usage:
            print_usage(usage, info["description"])
    else:
        print(f"  任务已提交。使用 'rhcli query {task_id}' 查询结果。")
    return result


def cmd_model_price(args):
    api_key = get_api_key(args)
    if args.model_name not in MODEL_REGISTRY:
        sys.exit(f"未知模型 '{args.model_name}'。使用 'model list' 查看可用模型。")
    info = MODEL_REGISTRY[args.model_name]
    # 从 endpoint 中提取路径后缀（去掉 /openapi/v2/ 前缀）
    model_path = info["endpoint"].replace("/openapi/v2/", "", 1)
    payload = {}
    for p in args.param:
        if "=" not in p:
            sys.exit(f"参数格式错误: {p}")
        k, v = p.split("=", 1)
        payload[k] = v
    path = f"/openapi/v2/price-preview/{model_path}"
    print(f"  模型: {info['description']}")
    print(f"  请求: {path}")
    resp = api_post(path, payload, api_key)
    if resp.status_code != 200:
        sys.exit(f"请求失败 (HTTP {resp.status_code}): {resp.text}")
    data = resp.json()
    print(json.dumps(data, ensure_ascii=False, indent=2))
    if data.get("estimatedPrice") is not None:
        print()
        print("=" * 40)
        print(f"  预估价格:  {data['estimatedPrice']} {data.get('currency', '')}")
        print(f"  价格描述:  {data.get('priceText', '')}")
        print(f"  本次免费:  {data.get('isFreeThisCall', '?')}")
        print("=" * 40)
    return data


# ── Parser ──

def build_parser():
    p = argparse.ArgumentParser(prog="rhcli", description="RunningHub API CLI")
    p.add_argument("--api-key", help="API Key (默认: RUNNINGHUB_API_KEY 环境变量)")
    sub = p.add_subparsers(dest="command", required=True)

    # upload
    up = sub.add_parser("upload", help="上传文件")
    up.add_argument("file", help="文件路径")
    up.set_defaults(func=cmd_upload)

    # query
    q = sub.add_parser("query", help="查询任务状态和结果")
    q.add_argument("task_id", help="任务 ID")
    q.set_defaults(func=cmd_query)

    # download
    dl = sub.add_parser("download", help="下载任务结果文件")
    dl.add_argument("task_id", help="任务 ID")
    dl.add_argument("-o", "--output", "--output-dir", default="./output", help="输出目录 (默认: ./output)")
    dl.set_defaults(func=cmd_download)

    # ── ai-app ──
    ai = sub.add_parser("ai-app", help="AI 应用相关操作")
    ai_sub = ai.add_subparsers(dest="ai_action", required=True)

    ai_run = ai_sub.add_parser("run", help="发起 AI 应用任务")
    ai_run.add_argument("app_id", help="AI 应用 ID")
    ai_run.add_argument("-n", "--node", action="append", default=[], required=True,
                        help="节点参数 nodeId:fieldName:fieldValue (可多次使用)")
    ai_run.add_argument("--instance-type", default="default", choices=["default", "plus"])
    ai_run.add_argument("--personal-queue", action="store_true")
    ai_run.add_argument("--webhook-url")
    ai_run.add_argument("--retain-seconds", type=int)
    ai_run.add_argument("--wait", action="store_true", help="等待任务完成并下载")
    ai_run.add_argument("--poll-interval", type=int, default=3)
    ai_run.add_argument("--timeout", type=int, default=600)
    ai_run.add_argument("--output-dir", default="./output")
    ai_run.set_defaults(func=cmd_ai_app_run)

    ai_demo = ai_sub.add_parser("demo", help="获取 AI 应用 API 调用示例")
    ai_demo.add_argument("app_id", help="AI 应用 ID")
    ai_demo.set_defaults(func=cmd_ai_app_demo)

    ai_models = ai_sub.add_parser("models", help="获取公共模型列表")
    ai_models.add_argument("--resource-type", choices=["UNET", "CHECKPOINT", "LORA", "GGUF"])
    ai_models.add_argument("--resource-name", help="按名称搜索")
    ai_models.add_argument("--current", type=int, default=1)
    ai_models.add_argument("--size", type=int, default=10)
    ai_models.set_defaults(func=cmd_ai_app_models)

    # ── comfyui ──
    co = sub.add_parser("comfyui", help="ComfyUI 工作流相关操作")
    co_sub = co.add_subparsers(dest="comfy_action", required=True)

    co_run = co_sub.add_parser("run", help="发起 ComfyUI 任务 (高级，支持 nodeInfoList)")
    co_run.add_argument("workflow_id", help="工作流 ID")
    co_run.add_argument("-n", "--node", action="append", default=[],
                        help="节点参数 nodeId:fieldName:fieldValue (可多次使用)")
    co_run.add_argument("--instance-type", default="default", choices=["default", "plus"])
    co_run.add_argument("--personal-queue", action="store_true")
    co_run.add_argument("--no-metadata", action="store_true")
    co_run.add_argument("--webhook-url")
    co_run.add_argument("--workflow-json", help="自定义完整工作流 JSON")
    co_run.add_argument("--retain-seconds", type=int)
    co_run.add_argument("--wait", action="store_true", help="等待任务完成并下载")
    co_run.add_argument("--poll-interval", type=int, default=3)
    co_run.add_argument("--timeout", type=int, default=600)
    co_run.add_argument("--output-dir", default="./output")
    co_run.set_defaults(func=cmd_comfyui_run)

    co_json = co_sub.add_parser("json", help="获取工作流 JSON")
    co_json.add_argument("workflow_id", help="工作流 ID")
    co_json.set_defaults(func=cmd_comfyui_json)

    co_cancel = co_sub.add_parser("cancel", help="取消 ComfyUI 任务")
    co_cancel.add_argument("task_id", help="任务 ID")
    co_cancel.set_defaults(func=cmd_comfyui_cancel)

    # ── account ──
    ac = sub.add_parser("account", help="账户相关操作")
    ac_sub = ac.add_subparsers(dest="account_action", required=True)
    ac_info = ac_sub.add_parser("info", help="获取账户信息 (余额/RH币/任务数)")
    ac_info.set_defaults(func=cmd_account_info)
    ac_keys = ac_sub.add_parser("api-keys", help="查询 API Key 列表")
    ac_keys.set_defaults(func=cmd_account_api_keys)
    ac_queue = ac_sub.add_parser("queue", help="查询队列状态")
    ac_queue.set_defaults(func=cmd_account_queue)

    # ── webhook ──
    wh = sub.add_parser("webhook", help="Webhook 管理")
    wh_sub = wh.add_subparsers(dest="webhook_action", required=True)
    wh_detail = wh_sub.add_parser("detail", help="获取 webhook 事件详情")
    wh_detail.add_argument("task_id", help="任务 ID")
    wh_detail.set_defaults(func=cmd_webhook_detail)
    wh_retry = wh_sub.add_parser("retry", help="重新发送 webhook 事件")
    wh_retry.add_argument("webhook_id", help="Webhook 事件 ID")
    wh_retry.add_argument("webhook_url", help="Webhook 回调地址")
    wh_retry.set_defaults(func=cmd_webhook_retry)

    # ── lora ──
    lora = sub.add_parser("lora", help="LoRA 模型上传")
    lora_sub = lora.add_subparsers(dest="lora_action", required=True)
    lora_url = lora_sub.add_parser("upload-url", help="获取 LoRA 上传地址")
    lora_url.add_argument("lora_name", help="LoRA 名称")
    lora_url.add_argument("md5_hex", help="文件 MD5")
    lora_url.set_defaults(func=cmd_lora_upload_url)
    lora_up = lora_sub.add_parser("upload", help="计算 MD5 并上传 LoRA 文件")
    lora_up.add_argument("file", help=".safetensors 文件路径")
    lora_up.add_argument("--lora-name", help="LoRA 名称 (默认使用文件名)")
    lora_up.set_defaults(func=cmd_lora_upload)

    # ── price ──
    price = sub.add_parser("price", help="模型 API 价格预估")
    price.add_argument("model_path", help="模型 API 路径后缀，如 rhart-image-g/image-to-image")
    price.add_argument("-p", "--param", action="append", default=[],
                       help="参数 key=value (可多次使用)")
    price.set_defaults(func=cmd_price)

    # ── model ──
    m = sub.add_parser("model", help="标准模型 API")
    m_sub = m.add_subparsers(dest="model_action", required=True)

    m_list = m_sub.add_parser("list", help="列出所有可用模型")
    m_list.set_defaults(func=cmd_model_list)

    m_run = m_sub.add_parser("run", help="调用标准模型 API")
    m_run.add_argument("model_name", help="模型名称 (使用 'model list' 查看)")
    m_run.add_argument("-p", "--param", action="append", default=[],
                       help="参数 key=value (可多次使用)")
    m_run.add_argument("--wait", action="store_true", help="等待任务完成并下载")
    m_run.add_argument("--poll-interval", type=int, default=3)
    m_run.add_argument("--timeout", type=int, default=600)
    m_run.add_argument("--output-dir", default="./output")
    m_run.set_defaults(func=cmd_model_run)

    m_price = m_sub.add_parser("price", help="查询标准模型 API 价格")
    m_price.add_argument("model_name", help="模型名称 (使用 'model list' 查看)")
    m_price.add_argument("-p", "--param", action="append", default=[],
                         help="参数 key=value (可多次使用，需包含模型必填参数)")
    m_price.set_defaults(func=cmd_model_price)

    # ── workflow ──
    wf = sub.add_parser("workflow", help="工作流操作")
    wf_sub = wf.add_subparsers(dest="workflow_action", required=True)
    wf_price = wf_sub.add_parser("price", help="查询工作流预估费用")
    wf_price.add_argument("workflow_id", help="工作流 ID")
    wf_price.add_argument("-n", "--node", action="append", default=[],
                          help="节点参数 nodeId:fieldName:fieldValue (可多次使用)")
    wf_price.set_defaults(func=cmd_workflow_price)

    # ── search ──
    sc = sub.add_parser("search", help="搜索 RunningHub 工作流 (网页端 API)")
    sc.add_argument("keyword", help="搜索关键词")
    sc.add_argument("--page", type=int, default=1)
    sc.add_argument("--size", type=int, default=30)
    sc.add_argument("--sort", default="", help="排序字段")
    sc.add_argument("--price", action="store_true", help="同时查询实例类型、平均用时和实时估价（较慢，需登录）")
    sc.set_defaults(func=cmd_search)

    # ── browse ──
    br = sub.add_parser("browse", help="浏览模板列表 (网页端 API)")
    br.add_argument("--page", type=int, default=1)
    br.add_argument("--size", type=int, default=30)
    br.add_argument("--sort", default="RECOMMEND", help="排序: RECOMMEND / LATEST / HOT")
    br.add_argument("--price", action="store_true", help="同时查询实例类型、平均用时和实时估价（较慢，需登录）")
    br.set_defaults(func=cmd_browse)

    return p


def main():
    parser = build_parser()
    args = parser.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()

/**
 * ByteDance draft_content 构建工具
 *
 * 统一 image-generation 和 video-generation 中重复的 draft_content 请求体构造逻辑。
 */

import { newUuid } from '../../../utils/uuid.js'

/** 生成 draft_content 中的 metadata 子对象 */
function buildMetadata() {
  return {
    type: '',
    id: newUuid(),
    created_platform: 3,
    created_platform_version: '',
    created_time_in_ms: String(Date.now()),
    created_did: '',
  }
}

/** 生成 draft_content 中的 abilities 子对象 */
function buildAbilities(coreParam: Record<string, unknown>) {
  return {
    type: '',
    id: newUuid(),
    generate: {
      type: '',
      id: newUuid(),
      core_param: {
        type: '',
        id: newUuid(),
        ...coreParam,
      },
    },
    gen_option: { type: '', id: newUuid(), generate_all: false },
  }
}

/**
 * 构建 draft_content JSON 字符串。
 *
 * @param componentType 组件类型（'image_base_component' 或 'video_base_component'）
 * @param coreParam core_param 参数对象
 * @returns 序列化后的 draft_content 字符串
 */
export function buildDraftContent(
  componentType: string,
  coreParam: Record<string, unknown>,
): string {
  const componentId = newUuid()
  return JSON.stringify({
    type: 'draft',
    id: newUuid(),
    min_version: '3.0.2',
    min_features: [],
    is_from_tsn: true,
    version: '3.3.20',
    main_component_id: componentId,
    component_list: [{
      type: componentType,
      id: componentId,
      min_version: '3.0.2',
      aigc_mode: 'workbench',
      metadata: buildMetadata(),
      generate_type: 'generate',
      abilities: buildAbilities(coreParam),
    }],
  })
}

/**
 * 构建完整的生成请求体。
 *
 * @param model 模型名称
 * @param coreParam core_param 参数
 * @param componentType 组件类型（默认 'image_base_component'）
 * @param appId ByteDance App ID
 * @param generateCount 生成数量（默认 1）
 * @returns 请求体对象
 */
export function buildGenerateBody(
  model: string,
  coreParam: Record<string, unknown>,
  componentType: string,
  appId: string,
  generateCount = 1,
): Record<string, unknown> {
  const submitId = newUuid()
  return {
    extend: { root_model: model, workspace_id: 0 },
    submit_id: submitId,
    metrics_extra: JSON.stringify({
      promptSource: 'custom',
      generateCount,
      enterFrom: 'click',
      position: 'page_bottom_box',
      generateId: submitId,
      isRegenerate: false,
    }),
    draft_content: buildDraftContent(componentType, coreParam),
    http_common_info: { aid: appId },
  }
}

// ── 图生图 (blend) ──

/** 参考图信息 */
export interface BlendImageInput {
  /** ImageX 上传后的 image_uri */
  uri: string
  /** 图像融合强度 (0-1, 默认 0.5) */
  strength?: number
}

/**
 * 构建 图生图 (blend) 的 draft_content。
 *
 * 与文生图的区别:
 * - generate_type 为 "blend"
 * - 使用 blend 节点替代 generate 节点
 * - core_param.prompt 前缀 "##"（每张参考图 2 个 #）
 * - 包含 ability_list（引用上传的图片）和 prompt_placeholder_info_list
 *
 * @param model 内部模型名
 * @param prompt 用户 prompt
 * @param images 参考图列表
 * @param coreParam 额外的 core_param 字段（image_ratio, large_image_info 等）
 */
export function buildBlendDraftContent(
  model: string,
  prompt: string,
  images: BlendImageInput[],
  coreParam: Record<string, unknown>,
): string {
  const componentId = newUuid()
  const imageCount = images.length
  // 每张图 2 个 # 作为占位符
  const blendedPrompt = '#'.repeat(imageCount * 2) + prompt

  const abilityList = images.map((img) => ({
    type: '',
    id: newUuid(),
    name: 'byte_edit',
    image_uri_list: [img.uri],
    image_list: [{
      type: 'image',
      id: newUuid(),
      source_from: 'upload',
      platform_type: 1,
      name: '',
      image_uri: img.uri,
      width: 0,
      height: 0,
      format: '',
      uri: img.uri,
    }],
    strength: img.strength ?? 0.5,
  }))

  const placeholderList = images.map((_, i) => ({
    type: '',
    id: newUuid(),
    ability_index: i,
  }))

  return JSON.stringify({
    type: 'draft',
    id: newUuid(),
    min_version: '3.2.9',
    min_features: [],
    is_from_tsn: true,
    version: '3.2.9',
    main_component_id: componentId,
    component_list: [{
      type: 'image_base_component',
      id: componentId,
      min_version: '3.0.2',
      aigc_mode: 'workbench',
      metadata: buildMetadata(),
      generate_type: 'blend',
      abilities: {
        type: '',
        id: newUuid(),
        blend: {
          type: '',
          id: newUuid(),
          min_version: '3.2.9',
          min_features: [],
          core_param: {
            type: '',
            id: newUuid(),
            model,
            prompt: blendedPrompt,
            sample_strength: coreParam.sample_strength ?? 0.5,
            image_ratio: coreParam.image_ratio,
            large_image_info: coreParam.large_image_info,
            intelligent_ratio: false,
          },
          ability_list: abilityList,
          prompt_placeholder_info_list: placeholderList,
          postedit_param: {
            type: '',
            id: newUuid(),
            generate_type: 0,
          },
        },
      },
    }],
  })
}

/**
 * 构建图生图的完整请求体。
 */
export function buildBlendGenerateBody(
  model: string,
  prompt: string,
  images: BlendImageInput[],
  coreParam: Record<string, unknown>,
  appId: string,
): Record<string, unknown> {
  const submitId = newUuid()
  return {
    extend: { root_model: model },
    submit_id: submitId,
    metrics_extra: JSON.stringify({
      promptSource: 'custom',
      generateCount: 1,
      enterFrom: 'click',
      sceneOptions: JSON.stringify([{
        type: 'image',
        scene: 'ImageBasicGenerate',
        modelReqKey: model,
        resolutionType: coreParam.resolution_type ?? '2k',
        abilityList: images.map(() => ({
          abilityName: 'byte_edit',
          strength: 0.5,
          source: { imageUrl: `blob:https://jimeng.jianying.com/${newUuid()}` },
        })),
        reportParams: {
          enterSource: 'generate',
          vipSource: 'generate',
          extraVipFunctionKey: `${model}-${coreParam.resolution_type ?? '2k'}`,
          useVipFunctionDetailsReporterHoc: true,
        },
      }]),
      generateId: submitId,
      isRegenerate: false,
    }),
    draft_content: buildBlendDraftContent(model, prompt, images, coreParam),
    http_common_info: { aid: appId },
  }
}

// ── 图生视频 (首帧/尾帧) ──

/** 首尾帧图片 */
export interface VideoFrameInput {
  /** ImageX 上传后的 image_uri */
  uri: string
}

/**
 * 构建图生视频的 draft_content（含首帧/尾帧）。
 *
 * 与文生视频的区别:
 * - video_gen_inputs[0] 中填充 first_frame_image / end_frame_image
 *
 * @param model 内部模型名
 * @param prompt 用户 prompt
 * @param coreParam core 参数（aspect_ratio, duration_ms, resolution, seed 等）
 * @param firstFrame 首帧图片（可选）
 * @param endFrame 尾帧图片（可选）
 */
export function buildVideoDraftContentWithFrames(
  model: string,
  prompt: string,
  coreParam: Record<string, unknown>,
  firstFrame?: VideoFrameInput,
  endFrame?: VideoFrameInput,
): string {
  const componentId = newUuid()

  const firstFrameObj = firstFrame ? {
    type: 'image',
    id: newUuid(),
    source_from: 'upload',
    platform_type: 1,
    name: '',
    image_uri: firstFrame.uri,
    uri: firstFrame.uri,
    width: coreParam.width ?? 0,
    height: coreParam.height ?? 0,
    format: '',
  } : null

  const endFrameObj = endFrame ? {
    type: 'image',
    id: newUuid(),
    source_from: 'upload',
    platform_type: 1,
    name: '',
    image_uri: endFrame.uri,
    uri: endFrame.uri,
    width: coreParam.width ?? 0,
    height: coreParam.height ?? 0,
    format: '',
  } : null

  return JSON.stringify({
    type: 'draft',
    id: newUuid(),
    min_version: '3.0.5',
    is_from_tsn: true,
    version: coreParam.draft_version ?? '3.2.8',
    main_component_id: componentId,
    component_list: [{
      type: 'video_base_component',
      id: componentId,
      min_version: '1.0.0',
      metadata: buildMetadata(),
      generate_type: 'gen_video',
      aigc_mode: 'workbench',
      abilities: {
        type: '',
        id: newUuid(),
        gen_video: {
          id: newUuid(),
          type: '',
          text_to_video_params: {
            type: '',
            id: newUuid(),
            model_req_key: model,
            priority: 0,
            seed: coreParam.seed ?? Math.floor(Math.random() * 100000000) + 2500000000,
            video_aspect_ratio: coreParam.aspect_ratio ?? '1:1',
            video_gen_inputs: [{
              duration_ms: coreParam.duration_ms ?? 5000,
              first_frame_image: firstFrameObj,
              end_frame_image: endFrameObj,
              fps: 24,
              id: newUuid(),
              min_version: '3.0.5',
              prompt,
              resolution: coreParam.resolution ?? '720p',
              type: '',
              video_mode: 2,
            }],
          },
          video_task_extra: coreParam.metrics_extra ?? '',
        },
      },
    }],
  })
}

/**
 * 构建图生视频的完整请求体（含首帧/尾帧）。
 */
export function buildVideoGenerateBodyWithFrames(
  model: string,
  prompt: string,
  coreParam: Record<string, unknown>,
  firstFrame: VideoFrameInput | undefined,
  endFrame: VideoFrameInput | undefined,
  appId: string,
): Record<string, unknown> {
  const submitId = newUuid()
  const metricsExtra = JSON.stringify({
    enterFrom: 'click',
    isDefaultSeed: 1,
    promptSource: 'custom',
    isRegenerate: false,
    originSubmitId: newUuid(),
  })

  return {
    extend: {
      root_model: model,
      m_video_commerce_info: {
        benefit_type: 'basic_video_operation_vgfm_v_three',
        resource_id: 'generate_video',
        resource_id_type: 'str',
        resource_sub_type: 'aigc',
      },
      m_video_commerce_info_list: [{
        benefit_type: 'basic_video_operation_vgfm_v_three',
        resource_id: 'generate_video',
        resource_id_type: 'str',
        resource_sub_type: 'aigc',
      }],
    },
    submit_id: submitId,
    metrics_extra: metricsExtra,
    draft_content: buildVideoDraftContentWithFrames(model, prompt, {
      ...coreParam,
      metrics_extra: metricsExtra,
    }, firstFrame, endFrame),
    http_common_info: { aid: appId },
  }
}

import {
  M as _
} from "./DqA9KkXm.js";
const E = (E, e, T, c = {}) => {
    _(1, {
      code: E,
      eventId: e,
      desc: T,
      ...c
    })
  },
  e = {
    PAGE_VIEW: "F-RH-0100",
    ENTRY_CLICK: "F-RH-0101",
    PAGE_LEAVE: "F-RH-0102",
    TAB_SWITCH: "F-RH-0103",
    FILTER_CLICK: "F-RH-0104",
    GENERATE_CLICK: "F-RH-0105",
    COST_HOVER: "F-RH-0106",
    MODEL_SELECT: "F-RH-0107",
    PARAM_CHANGE: "F-RH-0108",
    INSUFFICIENT_BALANCE: "F-RH-0109",
    EXIT_NO_GENERATE: "F-RH-0110",
    DELETE_WORK: "F-RH-0111",
    REGENERATE_CLICK: "F-RH-0112",
    RE_EDIT_CLICK: "F-RH-0113",
    EDIT_TOOL_CLICK: "F-RH-0114",
    DOWNLOAD_CLICK: "F-RH-0115",
    DOWNLOAD_SUCCESS: "F-RH-0116",
    PUBLISH_CLICK: "F-RH-0117",
    PUBLISH_FAIL: "F-RH-0118",
    INSPIRATION_TEMPLATE_CLICK: "F-RH-0119",
    TEMPLATE_TASK_CREATE: "F-RH-0120"
  },
  T = _ => E(e.PAGE_VIEW, "qc_v2_page_view", "快捷创作页面浏览", {
    Type: _
  }),
  c = _ => E(e.ENTRY_CLICK, "qc_v2_entry_click", "首页快捷创作入口点击", {
    SourcePosition: _
  }),
  I = (_, T) => E(e.PAGE_LEAVE, "qc_v2_page_leave", "快捷创作页面停留时长", {
    Type: _,
    StayDuration: T
  }),
  C = _ => E(e.TAB_SWITCH, "qc_v2_tab_switch", "生成类型切换点击", {
    Type: _
  }),
  R = _ => E(e.FILTER_CLICK, "qc_v2_filter_click", "生成历史筛选切换", {
    Type: _
  }),
  L = (_, T) => E(e.GENERATE_CLICK, "qc_v2_generate_click", "生成按钮点击", {
    Type: _,
    ModelID: T
  }),
  t = _ => E(e.COST_HOVER, "qc_v2_cost_hover", "消耗说明查看", _),
  A = (_, T) => E(e.MODEL_SELECT, "qc_v2_model_select", "选择模型", {
    Type: _,
    ModelID: T
  });
let a = null;
const l = _ => {
    a = _
  },
  i = (_, T, c) => {
    a?.(), E(e.PARAM_CHANGE, "qc_v2_param_change", "修改参数", {
      Type: _,
      ModelID: T,
      Params: K(c)
    })
  },
  H = _ => E(e.INSUFFICIENT_BALANCE, "qc_v2_insufficient_balance", "余额不足提示", _),
  o = _ => E(e.EXIT_NO_GENERATE, "qc_v2_exit_no_generate", "未生成退出", {
    Type: _
  }),
  F = (_, T) => E(e.DELETE_WORK, "qc_v2_delete_click", "删除作品点击", {
    TaskID: _,
    Type: T
  }),
  n = (_, T, c) => E(e.REGENERATE_CLICK, "qc_v2_regenerate_click", "再次生成点击", {
    TaskID: _,
    Type: T,
    Reason: c
  }),
  s = (_, T, c) => E(e.RE_EDIT_CLICK, "qc_v2_re_edit_click", "重新编辑点击", {
    TaskID: _,
    Type: T,
    Reason: c
  }),
  N = (_, T, c) => E(e.EDIT_TOOL_CLICK, "qc_v2_edit_tool_click", "使用编辑工具", {
    TaskID: _,
    Type: T,
    ToolType: c
  }),
  D = _ => E(e.DOWNLOAD_CLICK, "qc_v2_download_click", "下载作品点击", _),
  p = (_, T) => E(e.DOWNLOAD_SUCCESS, "qc_v2_download_success", "下载成功", {
    TaskID: _,
    Type: T
  }),
  v = _ => E(e.PUBLISH_CLICK, "qc_v2_publish_click", "发布作品点击", _),
  O = _ => E(e.PUBLISH_FAIL, "qc_v2_publish_fail", "发布失败", _),
  S = _ => E(e.INSPIRATION_TEMPLATE_CLICK, "qc_v2_inspiration_template_click", "灵感模板点击制作同款", {
    TemplateID: _
  }),
  r = _ => E(e.TEMPLATE_TASK_CREATE, "qc_v2_template_task_create", "模版创作任务发起", _);

function K(_) {
  try {
    const E = JSON.stringify(_ ?? {});
    return E.length > 4e3 ? E.slice(0, 4e3) : E
  } catch {
    return ""
  }
}
export {
  e as QC_BURY_CODES, t as reportQcCostHover, F as reportQcDeleteWork, D as reportQcDownloadClick, p as reportQcDownloadSuccess, N as reportQcEditTool, c as reportQcEntryClick, o as reportQcExitNoGenerate, R as reportQcFilterClick, L as reportQcGenerateClick, S as reportQcInspirationTemplateClick, H as reportQcInsufficientBalance, A as reportQcModelSelect, I as reportQcPageLeave, T as reportQcPageView, i as reportQcParamChange, v as reportQcPublishClick, O as reportQcPublishFail, s as reportQcReEdit, n as reportQcRegenerate, C as reportQcTabSwitch, r as reportQcTemplateTaskCreate, l as setOnGlobalParamChangeCallback
};
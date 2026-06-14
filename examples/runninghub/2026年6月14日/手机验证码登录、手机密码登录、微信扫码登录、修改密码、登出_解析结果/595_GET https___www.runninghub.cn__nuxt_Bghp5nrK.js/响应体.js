import {
  eb as e,
  r as t,
  s as r,
  Q as i,
  au as n,
  u as o,
  g as a
} from "./DqA9KkXm.js";
import {
  n as u
} from "./TLk6agWf.js";
import {
  e as s
} from "./2LD7fvJA.js";
import {
  i as l
} from "./CEDp2q9D.js";
import {
  c
} from "./BHR9MdH0.js";
import {
  i as m
} from "./D07qmiPM.js";
import {
  u as d
} from "./BLFelhJw.js";
const g = {
    306: "QuickCreateV2.PrepareAudit_ImageContent",
    307: "QuickCreateV2.PrepareAudit_TextContent",
    308: "QuickCreateV2.PrepareAudit_BothContent",
    4430: "QuickCreateV2.QcV2CreateErr_RateLimited",
    4431: "QuickCreateV2.QcV2CreateErr_PrepareTokenInvalid",
    4432: "QuickCreateV2.QcV2CreateErr_PrepareTokenUserMismatch",
    4433: "QuickCreateV2.QcV2CreateErr_PrepareRequestMismatch",
    4434: "QuickCreateV2.QcV2CreateErr_ModelOrBindingInvalid",
    4435: "QuickCreateV2.QcV2CreateErr_SiteUnresolved",
    4436: "QuickCreateV2.QcV2CreateErr_MissingRequiredParam",
    4437: "QuickCreateV2.QcV2CreateErr_FeeCheckFailed",
    4438: "QuickCreateV2.QcV2CreateErr_InsufficientBalance",
    4439: "QuickCreateV2.QcV2CreateErr_EnqueueFailed",
    4440: "QuickCreateV2.QcV2CreateErr_EnqueueError",
    4441: "QuickCreateV2.QcV2CreateErr_DeductFailed",
    4442: "QuickCreateV2.QcV2CreateErr_CommitPersistFailed",
    4443: "QuickCreateV2.QcV2CreateErr_InternalStateError",
    4444: "QuickCreateV2.QcV2CreateErr_UploadCountExceeded",
    4445: "QuickCreateV2.QcV2CreateErr_TtsDisabled",
    4446: "QuickCreateV2.QcV2CreateErr_TtsVoiceNotFound",
    4447: "QuickCreateV2.QcV2CreateErr_TtsSynthesisFailed"
  },
  p = {
    QC_V2_RATE_LIMITED: "QuickCreateV2.QcV2CreateErr_RateLimited",
    QC_V2_PREPARE_TOKEN_INVALID: "QuickCreateV2.QcV2CreateErr_PrepareTokenInvalid",
    QC_V2_PREPARE_TOKEN_USER_MISMATCH: "QuickCreateV2.QcV2CreateErr_PrepareTokenUserMismatch",
    QC_V2_PREPARE_REQUEST_MISMATCH: "QuickCreateV2.QcV2CreateErr_PrepareRequestMismatch",
    QC_V2_MODEL_OR_BINDING_INVALID: "QuickCreateV2.QcV2CreateErr_ModelOrBindingInvalid",
    QC_V2_SITE_UNRESOLVED: "QuickCreateV2.QcV2CreateErr_SiteUnresolved",
    QC_V2_MISSING_REQUIRED_PARAM: "QuickCreateV2.QcV2CreateErr_MissingRequiredParam",
    QC_V2_FEE_CHECK_FAILED: "QuickCreateV2.QcV2CreateErr_FeeCheckFailed",
    QC_V2_INSUFFICIENT_BALANCE: "QuickCreateV2.QcV2CreateErr_InsufficientBalance",
    QC_V2_ENQUEUE_FAILED: "QuickCreateV2.QcV2CreateErr_EnqueueFailed",
    QC_V2_ENQUEUE_ERROR: "QuickCreateV2.QcV2CreateErr_EnqueueError",
    QC_V2_DEDUCT_FAILED: "QuickCreateV2.QcV2CreateErr_DeductFailed",
    QC_V2_COMMIT_PERSIST_FAILED: "QuickCreateV2.QcV2CreateErr_CommitPersistFailed",
    QC_V2_INTERNAL_STATE_ERROR: "QuickCreateV2.QcV2CreateErr_InternalStateError",
    QC_V2_UPLOAD_COUNT_EXCEEDED: "QuickCreateV2.QcV2CreateErr_UploadCountExceeded",
    QC_V2_TTS_DISABLED: "QuickCreateV2.QcV2CreateErr_TtsDisabled",
    QC_V2_TTS_VOICE_NOT_FOUND: "QuickCreateV2.QcV2CreateErr_TtsVoiceNotFound",
    QC_V2_TTS_SYNTHESIS_FAILED: "QuickCreateV2.QcV2CreateErr_TtsSynthesisFailed"
  };

function f(e, t) {
  const r = function(e) {
    if ("number" == typeof e && Number.isFinite(e) && e > 0) return e;
    if ("string" == typeof e && /^\d+$/.test(e.trim())) {
      const t = Number(e.trim());
      return Number.isFinite(t) && t > 0 ? t : void 0
    }
  }(e);
  if (null != r && g[r]) return g[r];
  const i = String(t ?? "").trim();
  if (!i) return;
  if (p[i]) return p[i];
  const n = i.split(/[:：\s]/)[0]?.trim() ?? "";
  return n && p[n] ? p[n] : void 0
}
const y = {
  image: "IMAGE",
  video: "VIDEO",
  digitalHuman: "DIGITAL_HUMAN",
  action: "MOTION_IMITATE"
};

function S(...e) {
  for (const t of e)
    if (t && /^https?:\/\//i.test(String(t).trim())) return String(t).trim()
}
const I = (e, t) => {
    if (e && t && !c(e, t)) throw (e => {
      const t = new Error(e);
      return t.code = e, t
    })("QC_LOCAL_IMAGE_FORMAT_RESTRICTED")
  },
  b = (e, t) => "QC_LOCAL_IMAGE_FORMAT_RESTRICTED" === e ? t("QuickCreateV2.UploadImageFormatRestricted") : null;

function C(e) {
  if ("boolean" == typeof e) return e;
  if (null == e) return;
  const t = String(e).trim().toLowerCase();
  return t ? "true" === t || "1" === t || "yes" === t || "false" !== t && "0" !== t && "no" !== t && void 0 : void 0
}

function h(e) {
  if (null == e) return null;
  const t = String(e).trim();
  return t && /^\d+$/.test(t) ? t : null
}

function E(e) {
  if (null == e) return null;
  const t = String(e).trim();
  return t || null
}

function v(e, t) {
  const r = y[e.type],
    i = h(e.modelId);
  if (null == i) throw new Error("INVALID_BINDING_ID");
  (e => {
    const t = e.uploadPolicy;
    if (t) {
      for (const r of e.uploads || []) {
        const e = S(r?.url);
        e && ("image" === l(e, r?.kind) && I(e, t))
      }
      I(S(e.firstFrame?.url), t), I(S(e.lastFrame?.url), t), I(S(e.characterData?.uploadedUrl, e.characterData?.croppedDataUrl), t)
    }
  })(e);
  const n = {};
  if (null != e.prompt && "" !== String(e.prompt).trim()) {
    const t = String(e.prompt),
      r = s(t, {
        type: e.type,
        creationMode: e.creationMode,
        uploads: e.uploads,
        mentionExpandUploadsSuffix: e.mentionExpandUploadsSuffix,
        firstFrame: e.firstFrame,
        lastFrame: e.lastFrame
      });
    n.prompt = u(r)
  }
  null != e.speechContent && "" !== String(e.speechContent).trim() && (n.dialogue = u(String(e.speechContent))), null != e.actionDesc && "" !== String(e.actionDesc).trim() && (n.actionDesc = u(String(e.actionDesc)));
  if (!("image" === e.type && null != e.imageWidth && Number.isFinite(Number(e.imageWidth)) && null != e.imageHeight && Number.isFinite(Number(e.imageHeight))) && null != e.ratio && "" !== e.ratio && !m(e.ratio)) {
    const t = String(e.ratio),
      r = null != e.ratioParamKey && "" !== String(e.ratioParamKey).trim() ? String(e.ratioParamKey).trim() : "";
    r ? n[r] = t : (n.ratio = t, n.aspectRatio = t)
  }
  null != e.resolution && "" !== e.resolution && (n.resolution = String(e.resolution));
  const o = "image" === e.type && null != e.resolution && "" !== String(e.resolution).trim();
  if ("image" !== e.type && "video" !== e.type || null == e.styleParam || "" === String(e.styleParam).trim() || (n.style = String(e.styleParam).trim()), "image" === e.type) {
    if (!o && null != e.imageWidth && Number.isFinite(Number(e.imageWidth)) && (n.width = Math.max(1, Math.trunc(Number(e.imageWidth)))), !o && null != e.imageHeight && Number.isFinite(Number(e.imageHeight)) && (n.height = Math.max(1, Math.trunc(Number(e.imageHeight)))), null != e.toolsType && "" !== String(e.toolsType).trim() && (n.toolsType = String(e.toolsType).trim()), null != e.thinkingType && "" !== String(e.thinkingType).trim()) {
      const t = String(e.thinkingType).trim();
      "auto" !== t && "enabled" !== t && "disabled" !== t || (n.thinkingType = t)
    }
    null != e.quality && "" !== String(e.quality).trim() && (n.quality = String(e.quality).trim()), null != e.outputFormat && "" !== String(e.outputFormat).trim() && (n.outputFormat = String(e.outputFormat).trim()), null != e.sequentialImageGeneration && "" !== String(e.sequentialImageGeneration).trim() && (n.sequentialImageGeneration = String(e.sequentialImageGeneration).trim()), null != e.maxImages && Number.isFinite(Number(e.maxImages)) && (n.maxImages = Math.max(1, Math.trunc(Number(e.maxImages))))
  }
  const a = function(e) {
    if (null == e || "" === e) return;
    if ("number" == typeof e) {
      if (!Number.isFinite(e)) return;
      return Math.max(0, Math.trunc(e))
    }
    const t = String(e).trim();
    if (!t) return;
    const r = t.replace(/s$/i, "").trim();
    if (/^\d+(?:\.\d+)?$/.test(r)) return Math.max(0, Math.trunc(Number(r)));
    const i = t.match(/^(\d+(?:\.\d+)?)/);
    return i ? Math.max(0, Math.trunc(Number(i[1]))) : void 0
  }(e.duration);
  if (null != a && (n.duration = a), "video" === e.type && null != e.multiShot && "" !== String(e.multiShot).trim()) {
    const t = C(e.multiShot);
    null != t && (n.multiShot = t)
  }
  if ("video" === e.type && null != e.shotType && "" !== String(e.shotType).trim() && (n.shotType = String(e.shotType).trim()), "video" === e.type && null != e.sound && "" !== String(e.sound).trim()) {
    const t = C(e.sound);
    if (null != t) {
      n[null != e.soundParamKey && "" !== String(e.soundParamKey).trim() ? String(e.soundParamKey).trim() : "audio"] = t
    }
  }
  if ("video" === e.type && null != e.realPersonMode && "" !== String(e.realPersonMode).trim()) {
    const t = C(e.realPersonMode);
    null != t && (n.realPersonMode = t)
  }
  if ("video" === e.type && null != e.generateAudio && "" !== String(e.generateAudio).trim()) {
    const t = C(e.generateAudio);
    if (null != t) {
      n[null != e.generateAudioParamKey && "" !== String(e.generateAudioParamKey).trim() ? String(e.generateAudioParamKey).trim() : "generateAudio"] = t
    }
  }
  if ("video" === e.type && null != e.audioSetting && "" !== String(e.audioSetting).trim()) {
    n[null != e.audioSettingParamKey && "" !== String(e.audioSettingParamKey).trim() ? String(e.audioSettingParamKey).trim() : "audioSetting"] = String(e.audioSetting).trim()
  }
  if ("video" === e.type && null != e.videoUrl && "" !== String(e.videoUrl).trim()) {
    const t = String(e.videoUrl).trim();
    "0" !== t && "1" !== t || (n.videoUrl = t)
  }
  if ("video" === e.type && e.videoUrlUpload && String(e.videoUrlUpload).trim() && (n.videoUrl = String(e.videoUrlUpload).trim()), "video" !== e.type && "action" !== e.type || null == e.videoMode || "" === String(e.videoMode).trim() || (n.mode = String(e.videoMode).trim()), "video" === e.type && null != e.videoSize && "" !== String(e.videoSize).trim() && (n.size = String(e.videoSize).trim()), "video" === e.type && null != e.guidanceScale && Number.isFinite(Number(e.guidanceScale)) && (n.guidanceScale = Number(e.guidanceScale)), "video" === e.type && null != e.movementAmplitude && "" !== String(e.movementAmplitude).trim() && (n.movementAmplitude = String(e.movementAmplitude).trim()), "video" === e.type && null != e.promptExtend && "" !== String(e.promptExtend).trim()) {
    const t = C(e.promptExtend);
    null != t && (n.promptExtend = t)
  }
  if ("video" === e.type && null != e.promptOptimizer && "" !== String(e.promptOptimizer).trim()) {
    const t = null != e.promptOptimizerParamKey && "" !== String(e.promptOptimizerParamKey).trim() ? String(e.promptOptimizerParamKey).trim() : "promptOptimizer",
      r = C(e.promptOptimizer);
    null != r && (n[t] = r)
  }
  if ("video" === e.type && null != e.enablePromptExpansion && "" !== String(e.enablePromptExpansion).trim()) {
    const t = null != e.enablePromptExpansionParamKey && "" !== String(e.enablePromptExpansionParamKey).trim() ? String(e.enablePromptExpansionParamKey).trim() : "enablePromptExpansion",
      r = String(e.enablePromptExpansion).trim().toLowerCase();
    n[t] = "true" === r || "false" !== r && String(e.enablePromptExpansion).trim()
  }
  if ("video" === e.type && null != e.seed && "" !== String(e.seed).trim()) {
    const t = String(e.seed).trim();
    /^-?\d+$/.test(t) && (n.seed = Math.trunc(Number(t)))
  }
  if (null != e.keepOriginalSound && "" !== String(e.keepOriginalSound).trim()) {
    const t = String(e.keepOriginalSound).trim().toLowerCase();
    if ("yes" === t || "no" === t) n.keepOriginalSound = t;
    else {
      const t = C(e.keepOriginalSound);
      null != t && (n.keepOriginalSound = t)
    }
  }
  e.creationMode && (n.creationMode = e.creationMode), null != e.creationSubModeId && "" !== e.creationSubModeId && (n.creationSubModeId = e.creationSubModeId), e.creationSubModeKey && (n.creationSubModeKey = e.creationSubModeKey);
  const c = e.uploads || [],
    d = c.filter((e => e?.url && "image" === l(String(e.url), e.kind))).map((e => String(e.url).trim())).filter(Boolean),
    g = c.filter((e => e?.url && "video" === l(String(e.url), e.kind))).map((e => String(e.url).trim())).filter(Boolean),
    p = c.filter((e => e?.url && "audio" === l(String(e.url), e.kind))).map((e => String(e.url).trim())).filter(Boolean);
  if ("action" !== e.type) {
    if (d.length) {
      const t = e.imageUploadParamKey?.trim() || "imageUrls",
        r = (e.imageUploadMaxCount ?? 10) > 1;
      n[t] = r ? d : d[0]
    }
    g.length && (n.videoUrls = g), p.length && (n.audioUrls = p)
  }
  const f = S(e.firstFrame?.url),
    b = S(e.lastFrame?.url);
  if (f) {
    n[null != e.firstFrameParamKey && "" !== String(e.firstFrameParamKey).trim() ? String(e.firstFrameParamKey).trim() : "firstFrameUrl"] = f
  }
  if (b) {
    n[null != e.lastFrameParamKey && "" !== String(e.lastFrameParamKey).trim() ? String(e.lastFrameParamKey).trim() : "lastFrameUrl"] = b
  }
  if (e.style?.id && (n.styleId = String(e.style.id)), e.action?.id && (n.actionLibraryId = String(e.action.id)), e.selectedAction?.id && "action" !== e.type && (n.actionId = String(e.selectedAction.id)), e.selectedChar?.id && (n.characterLibraryId = String(e.selectedChar.id)), "action" === e.type) {
    const t = String(e.actionFieldKeys?.imageUrl ?? "imageUrl").trim() || "imageUrl",
      r = String(e.actionFieldKeys?.videoUrl ?? "videoUrl").trim() || "videoUrl",
      i = String(e.actionFieldKeys?.characterOrientation ?? "characterOrientation").trim() || "characterOrientation",
      o = S(e.characterData?.uploadedUrl, e.characterData?.croppedDataUrl, d[0]);
    o && (n[t] = o);
    const a = String(e.selectedAction?.materialUrl ?? e.selectedAction?.url ?? e.selectedAction?.value ?? "").trim();
    a && (n[r] = a), null != e.characterOrientation && "" !== String(e.characterOrientation).trim() && (n[i] = String(e.characterOrientation).trim())
  }
  e.voice?.id && (n.voiceId = String(e.voice.id));
  const v = String(e.audioUrl ?? "").trim();
  if (v) {
    n[String(e.audioUrlParamKey ?? "").trim() || "audioUrl"] = v
  }
  e.modeId && (n.modeId = String(e.modeId));
  const A = S(e.characterData?.uploadedUrl, e.characterData?.croppedDataUrl);
  A && "action" !== e.type && (n.characterUrl = A);
  const N = e.hiddenRequiredDefaults;
  if (N && "object" == typeof N)
    for (const [u, s] of Object.entries(N)) u && null != s && !(u in n) && (n[u] = s);
  const _ = e.structuredSkuStringParams;
  if (_ && "object" == typeof _)
    for (const [u, s] of Object.entries(_)) {
      const e = String(u).trim();
      if (!e || null == s) continue;
      const t = String(s).trim();
      t && "[]" !== t && (n[e] = t)
    }
  const T = E(e.skuId),
    V = {
      bindingId: i,
      categoryId: r,
      params: n
    };
  return null != T && (V.skuId = T), null != t && "" !== String(t).trim() && (V.projectId = String(t).trim()), V
}

function A(e) {
  const t = E(e.skuId);
  if (null == t) throw new Error("INVALID_SKU_ID");
  const r = e.params && "object" == typeof e.params ? {
      ...e.params
    } : {},
    i = String(e.tool || "").trim();
  if (!i) throw new Error("INVALID_TOOL");
  r.tool = i;
  const n = {
      skuId: t,
      categoryId: "EDIT_ENHANCE",
      params: r
    },
    o = String(e.bindingId ?? "").trim();
  return o && (n.bindingId = o), null != e.projectId && "" !== String(e.projectId).trim() && (n.projectId = String(e.projectId).trim()), n
}

function N(e) {
  return e?.data ?? e
}

function _(t, r) {
  const i = String(t?.msg ?? ""),
    n = f(t?.code, i);
  if (n) return r.t(n);
  const o = e(i, r.locale, r.ERROR_CODE);
  return o && o !== i ? o : i.trim() ? function(e, t, r) {
    const i = String(t || "").trim();
    if (!i) return r("QuickCreateV2.ContentBlockedTip");
    if (function(e) {
        return e.includes("TEXT_SENSITIVE") || "TEXT_SENSITIVE_TRIGGER" === e || e.includes("文本") && e.includes("敏感")
      }(i)) return r("QuickCreateV2.AuditRejectedText");
    if (function(e) {
        return e.includes("IMAGE_SENSITIVE") || "IMAGE_SENSITIVE_TRIGGER" === e || e.includes("图片") && e.includes("违规")
      }(i)) return r("QuickCreateV2.AuditRejectedImage");
    if (function(e) {
        return e.includes("VIDEO_SENSITIVE") || e.includes("MEDIA_SENSITIVE") || e.includes("AUDIO_SENSITIVE") || e.includes("视频") && (e.includes("违规") || e.includes("审核"))
      }(i)) return r("QuickCreateV2.AuditRejectedVideo");
    const n = "VIDEO" === e || "MOTION_IMITATE" === e,
      o = "IMAGE" === e;
    if (i.includes("SENSITIVE") || i.includes("审核")) {
      if (n) return r("QuickCreateV2.AuditRejectedVideoHint");
      if (o) return r("QuickCreateV2.AuditRejectedImageOrText");
      if ("DIGITAL_HUMAN" === e) return r("QuickCreateV2.AuditRejectedVideoHint")
    }
    return i
  }(r.categoryId, i, r.t) : r.t("QuickCreate.DefaultError")
}
async function T(e, t, r) {
  if (e.sensitivePromptCheckApi) {
    const r = function(e) {
      const t = e?.params;
      if (!t || "object" != typeof t) return "";
      const r = t.prompt;
      return null == r ? "" : String(r).trim()
    }(t);
    if (r) try {
      await e.sensitivePromptCheckApi({
        prompt: r
      })
    } catch (g) {
      const e = new Error(String(g?.message ?? g?.msg ?? ""));
      throw e.qcSensitiveBlocked = !0, e.code = g?.code, e
    }
  }
  const i = N(await e.quickCreationPrepareApi(t));
  if (!i || 0 !== i.code) {
    const e = _(i, r),
      t = new Error(e);
    throw t.prepareAuditKind = function(e) {
      const t = "number" == typeof e ? e : Number(e);
      if (Number.isFinite(t)) return 306 === t ? "image" : 307 === t ? "text" : 308 === t ? "both" : void 0
    }(i?.code), t
  }
  const n = i.data || {},
    o = n.feePreview;
  if (o && !1 === o.passed) {
    const e = null != o.insufficientType ? ` (${String(o.insufficientType)})` : "",
      t = new Error(r.t("QuickCreateV2.FeeCheckNotPassed") + e);
    throw t.qcFeeNotPassed = !0, t.qcFeePreview = o, t
  }
  const a = n.prepareToken;
  if (!a) throw new Error(r.t("QuickCreateV2.PrepareTokenMissing"));
  let u = t;
  if (r.resolveCommitProjectId) {
    const e = await r.resolveCommitProjectId(),
      i = null != e ? String(e).trim() : "";
    i && (u = {
      ...t,
      projectId: i
    })
  }
  const s = N(await e.quickCreationCommitApi({
    prepareToken: a,
    createRequest: u
  }));
  if (!s || 0 !== s.code) throw new Error(_(s, r));
  const l = s.data || {},
    c = l.taskId;
  if (null == c) throw new Error(r.t("QuickCreate.DefaultError"));
  const m = (l.feePreview && "object" == typeof l.feePreview ? l.feePreview : null) ?? (o && "object" == typeof o ? o : null),
    d = function(e) {
      if (!e || "object" != typeof e) return {};
      const t = {},
        r = e.feePreview,
        i = r && "object" == typeof r ? r : null;
      let n = e.freeQuotaRemaining;
      if (i && null != i.freeQuotaRemaining && "" !== String(i.freeQuotaRemaining).trim() && (n = i.freeQuotaRemaining), null != n && "" !== String(n).trim() && Number.isFinite(Number(n)) && (t.freeQuotaRemaining = Math.max(0, Math.floor(Number(n)))), i) {
        "boolean" == typeof i.free && (t.isFree = i.free);
        const r = i.freeQuotaRemaining;
        null != r && "" !== String(r).trim() && Number.isFinite(Number(r)) && Math.max(0, Math.floor(Number(r))) <= 0 && (t.isFree = !1), void 0 === t.isFree && "boolean" == typeof e.isFree && (t.isFree = e.isFree)
      } else "boolean" == typeof e.isFree && (t.isFree = e.isFree);
      return null != e.rhAmount && Number.isFinite(Number(e.rhAmount)) && (t.rhAmount = Number(e.rhAmount)), null != e.cashAmount && Number.isFinite(Number(e.cashAmount)) && (t.cashAmount = Number(e.cashAmount)), t
    }(l);
  return {
    taskId: c,
    taskStatus: l.taskStatus,
    data: l,
    feePreview: m,
    commitQuota: d
  }
}

function V(e) {
  if (null == e) return null;
  const t = null != e.data && "object" == typeof e.data ? e.data : e;
  if (!t || "object" != typeof t) return null;
  const r = t,
    i = r.createRequest,
    n = i && "object" == typeof i ? i : r,
    o = n.params;
  return null != n.bindingId && null != n.categoryId && o && "object" == typeof o ? {
    bindingId: n.bindingId,
    categoryId: String(n.categoryId),
    params: {
      ...o
    }
  } : null
}
const M = {
    IMAGE: "image",
    VIDEO: "video",
    DIGITAL_HUMAN: "digitalHuman",
    MOTION_IMITATE: "action"
  },
  Q = e => {
    if ("boolean" == typeof e) return e ? "true" : "false";
    const t = String(e ?? "").trim().toLowerCase();
    return "true" === t || "1" === t ? "true" : "false" === t || "0" === t ? "false" : ""
  };

function k(e) {
  const t = String(e.categoryId || "").toUpperCase(),
    r = M[t] || "image",
    i = e.params && "object" == typeof e.params ? e.params : {},
    n = String(e.bindingId ?? "").trim(),
    o = () => {
      const e = String(i.audioUrl ?? "").trim();
      if (e) return e;
      for (const [t, r] of Object.entries(i)) {
        const e = t.toLowerCase().replace(/[_-]/g, "");
        if ("audiourls" === e || !e.includes("audiourl")) continue;
        const i = String(r ?? "").trim();
        if (/^https?:\/\//i.test(i)) return i
      }
      return ""
    };
  if ("digitalHuman" === r) return {
    type: r,
    modelId: n,
    speechContent: String(i.dialogue ?? i.speechContent ?? i.prompt ?? "").trim(),
    modeId: String(i.modeId ?? ""),
    resolution: String(i.resolution ?? ""),
    characterData: i.characterUrl ? {
      uploadedUrl: String(i.characterUrl),
      croppedDataUrl: String(i.characterUrl)
    } : null,
    voice: i.voiceId ? {
      id: String(i.voiceId)
    } : null,
    audioUrl: o(),
    selectedChar: i.characterLibraryId ? {
      id: String(i.characterLibraryId)
    } : null,
    actionDesc: String(i.actionDesc ?? i.actionDescription ?? "")
  };
  if ("action" === r) {
    const e = String(i.imageUrl ?? "").trim(),
      t = String(i.videoUrl ?? "").trim();
    return {
      type: r,
      modelId: n,
      prompt: String(i.prompt ?? "").trim(),
      uploads: e ? [{
        url: e
      }] : [],
      characterData: e ? {
        uploadedUrl: e,
        croppedDataUrl: e
      } : null,
      selectedAction: t ? {
        materialUrl: t,
        url: t,
        value: t
      } : null,
      characterOrientation: String(i.characterOrientation ?? ""),
      modeId: String(i.modeId ?? i.generatingScheme ?? "")
    }
  }
  const a = (() => {
      const e = [],
        t = (t, r) => {
          if (null == t) return;
          if (Array.isArray(t)) {
            for (const i of t) {
              const t = String(i || "").trim();
              t && e.push({
                url: t,
                kind: r
              })
            }
            return
          }
          const i = String(t).trim();
          i && e.push({
            url: i,
            kind: r
          })
        };
      return t(i.imageUrls ?? i.imageUrl, "image"), t(i.videoUrls, "video"), t(i.audioUrls, "audio"), e
    })(),
    u = i.ratio ?? i.aspectRatio ?? "",
    s = i.duration ?? i.seconds,
    l = {
      type: r,
      modelId: n,
      prompt: String(i.prompt ?? "").trim(),
      count: Math.max(1, Number(i.generateCount ?? i.number ?? i.count ?? 1) || 1),
      ratio: null != u && "" !== String(u).trim() ? String(u).trim() : void 0,
      resolution: String(i.resolution ?? i.size ?? ""),
      duration: null != s && "" !== String(s).trim() ? String(s).replace(/s$/i, "").trim() : void 0,
      uploads: a,
      firstFrame: i.firstFrameUrl ? {
        url: String(i.firstFrameUrl)
      } : null,
      lastFrame: i.lastFrameUrl ? {
        url: String(i.lastFrameUrl)
      } : null,
      creationMode: String(i.creationMode ?? "").trim() || void 0,
      videoMode: String(i.mode ?? "").trim() || void 0,
      videoSize: String(i.size ?? "").trim() || void 0,
      style: null != i.styleId && "" !== String(i.styleId).trim() ? {
        id: String(i.styleId).trim()
      } : null,
      action: null != i.actionLibraryId && "" !== String(i.actionLibraryId).trim() ? {
        id: String(i.actionLibraryId).trim()
      } : null,
      toolsType: "web_search" === String(i.toolsType ?? "").trim() ? "web_search" : "",
      sequentialImageGeneration: "auto" === String(i.sequentialImageGeneration ?? "").trim() ? "auto" : "",
      maxImages: Number(i.maxImages) > 0 ? Math.trunc(Number(i.maxImages)) : void 0
    };
  if ("video" !== r) return l;
  const c = Q(i.generateAudio ?? i.generateAudioSwitch),
    m = Q(i.sound ?? i.audio),
    d = Q(i.realPersonMode),
    g = Q(i.promptOptimizer),
    p = Q(i.enablePromptExpansion),
    f = i.creationSubModeId,
    y = String(i.creationSubModeKey ?? "").trim();
  return {
    ...l,
    ...null != f && "" !== f ? {
      creationSubModeId: f
    } : {},
    ...y ? {
      creationSubModeKey: y
    } : {},
    ...String(i.movementAmplitude ?? "").trim() ? {
      movementAmplitude: String(i.movementAmplitude).trim()
    } : {},
    ...Number.isFinite(Number(i.guidanceScale)) ? {
      guidanceScale: Number(i.guidanceScale)
    } : {},
    ...String(i.promptExtend ?? "").trim() ? {
      promptExtend: String(i.promptExtend).trim().toLowerCase()
    } : {},
    ...g ? {
      promptOptimizer: g
    } : {},
    ...p ? {
      enablePromptExpansion: p
    } : {},
    ...String(i.style ?? i.styleParam ?? "").trim() ? {
      styleParam: String(i.style ?? i.styleParam).trim()
    } : {},
    ...String(i.multiShot ?? "").trim() ? {
      multiShot: String(i.multiShot).trim().toLowerCase()
    } : {},
    ...String(i.shotType ?? "").trim() ? {
      shotType: String(i.shotType).trim()
    } : {},
    ...String(i.seed ?? "").trim() ? {
      seed: String(i.seed).trim()
    } : {},
    ...String(i.keepOriginalSound ?? "").trim() ? {
      keepOriginalSound: String(i.keepOriginalSound).trim().toLowerCase()
    } : {},
    ...m ? {
      sound: m,
      soundParamKey: null != i.sound ? "sound" : "audio"
    } : {},
    ...d ? {
      realPersonMode: d
    } : {},
    ...c ? {
      generateAudio: c,
      generateAudioParamKey: null != i.generateAudioSwitch ? "generateAudioSwitch" : "generateAudio"
    } : {},
    ...String(i.audioSetting ?? "").trim() ? {
      audioSetting: String(i.audioSetting).trim()
    } : {}
  }
}
const U = {
    IMAGE: "image",
    VIDEO: "video",
    DIGITAL_HUMAN: "digitalHuman",
    MOTION_IMITATE: "action",
    ACTION: "action"
  },
  F = {
    image: "IMAGE",
    video: "VIDEO",
    digitalHuman: "DIGITAL_HUMAN",
    action: "MOTION_IMITATE"
  },
  O = ["IMAGE", "VIDEO", "DIGITAL_HUMAN", "MOTION_IMITATE"],
  P = 18e4;
let D, w = null,
  R = null,
  j = null,
  x = 0,
  K = null,
  L = null,
  G = 0,
  q = null;
const H = t(!1),
  z = t(!1),
  B = t(!1),
  $ = t(!1),
  W = r([]),
  X = t(0),
  Y = t(0),
  J = r(D);
async function Z(e = !1) {
  if (!e && L && Date.now() - G < P) return W.value = L, $.value = !0, void(B.value = !1);
  if (q) return void(await q);
  const {
    getQcCreationModesApi: t
  } = n(), {
    $Service: r
  } = o(), i = r;
  B.value = !0, q = (async () => {
    try {
      const e = function(e) {
        const t = e => Array.isArray(e) ? e.filter((e => e && "object" == typeof e)).map((e => ({
          id: Number(e.id),
          modeKey: String(e.modeKey ?? ""),
          name: String(e.name ?? ""),
          icon: String("string" == typeof e.iconUrl && e.iconUrl.trim() || (e.icon ?? "") || "").trim(),
          sort: Number(e.sort ?? 0),
          bindingCount: Number(e.bindingCount ?? 0),
          bindingIds: Array.isArray(e.bindingIds) ? e.bindingIds.map((e => String(e).trim())).filter(Boolean) : []
        }))).filter((e => Number.isFinite(e.id) && e.modeKey)) : [];
        if (!e) return [];
        if (Array.isArray(e)) return t(e);
        const r = e.data;
        return Array.isArray(r) ? t(r) : r && "object" == typeof r && Array.isArray(r.data) ? t(r.data) : []
      }(await t({
        categoryId: "VIDEO"
      }, i));
      L = e, G = Date.now(), W.value = e
    } catch (e) {
      console.error("[useQuickCreateTemplates] fetch video creation-modes failed:", e), L = [], G = Date.now(), W.value = []
    } finally {
      B.value = !1, $.value = !0, q = null
    }
  })(), await q
}

function ee(e, t) {
  return !!e && (String(t?.id ?? "") === e || String(t?.bindingId ?? "") === e)
}

function te(e, t) {
  if (!e || "object" != typeof e) return;
  if (void 0 !== t.freeQuotaRemaining) {
    const r = t.freeQuotaRemaining;
    e.freeRemaining = r, r <= 0 ? e.isFree = !1 : "boolean" == typeof t.isFree && (e.isFree = t.isFree)
  } else "boolean" == typeof t.isFree && (e.isFree = t.isFree)
}

function re(e, t) {
  e && "object" == typeof e && t && "object" == typeof t && (e.feePreviewCommitted = {
    ...t
  })
}

function ie(e, t, r, i) {
  if (e) {
    if ("model" === e.type && ee(t, e)) return e.pricing && "object" == typeof e.pricing || (e.pricing = {}), te(e.pricing, r), void(i && "object" == typeof i && re(e.pricing, i));
    if ("group" === e.type && Array.isArray(e.children))
      for (const n of e.children) ie(n, t, r, i)
  }
}

function ne(e, t, r) {
  const i = h(e);
  if (null == i) return;
  const n = void 0 !== t.freeQuotaRemaining || "boolean" == typeof t.isFree,
    o = r?.feePreviewSnapshot,
    a = null != o && "object" == typeof o;
  if (n || a) {
    if (Array.isArray(w))
      for (const e of w) ee(i, e) && (e.pricing && "object" == typeof e.pricing || (e.pricing = {}), n && te(e.pricing, t), a && re(e.pricing, o), e.freeLimit = Boolean(e.pricing?.isFree || Number(e.pricing?.freeRemaining || 0) > 0));
    if (R && "object" == typeof R)
      for (const e of O) {
        const r = R[e];
        if (Array.isArray(r))
          for (const e of r) ie(e, i, t, a ? o : null)
      }
    try {
      const e = d();
      if (Array.isArray(w) && w.length) {
        const t = w.map((e => ({
          code: String(e.templateCode || e.id),
          name: e.name,
          category: e.category,
          skuNameCn: e.skuNameCn,
          skuNameEn: e.skuNameEn
        })));
        e.allTemplates = t, e.creationTypesList = t
      }
    } catch {}
    X.value += 1
  }
}

function oe(e) {
  return {
    ...e,
    children: Array.isArray(e.children) ? e.children.map((e => oe(e))) : e.children,
    fields: Array.isArray(e.fields) ? e.fields.map((e => ({
      ...e
    }))) : e.fields,
    assets: e.assets && "object" == typeof e.assets ? Object.fromEntries(Object.entries(e.assets).map((([e, t]) => [e, Array.isArray(t) ? [...t] : t]))) : e.assets,
    pricing: e.pricing && "object" == typeof e.pricing ? {
      ...e.pricing
    } : e.pricing
  }
}

function ae(e, t, r) {
  const i = String(r || "").trim();
  return !(!i || !e) && ("group" === t ? "group" === e.type && String(e.groupKey || "").trim() === i : "model" === e.type && String(e.bindingId ?? "").trim() === i)
}

function ue(e, t, r, i) {
  if (!Array.isArray(e)) return null;
  let n = null;
  return e.forEach((e => {
    ae(e, t, r) && (e.favorited = i, n = n ?? oe(e)), Array.isArray(e.children) && e.children.forEach((e => {
      ae(e, t, r) && (e.favorited = i, n = n ?? oe(e))
    }))
  })), n
}

function se(e, t, r, i) {
  if (!Array.isArray(e)) return null;
  let n = null;
  return e.forEach((e => {
    ("group" === t ? "group" === e.nodeType && String(e.groupKey || "").trim() === r : "model" === e.nodeType && String(e.bindingId ?? "").trim() === r) && (e.favorited = i, n = n ?? {
      ...e
    })
  })), n
}

function le(e) {
  const t = String(e.categoryId || "").trim().toUpperCase(),
    r = String(e.entryId || "").trim();
  t && r && (ue(R?.[t], e.entryType, r, e.favorited), se(w, e.entryType, r, e.favorited), Y.value += 1)
}

function ce(e) {
  const t = String(e.categoryId || "").trim().toUpperCase(),
    r = String(e.entryId || "").trim();
  if (!t || !r) return;
  const i = ue(R?.[t], e.entryType, r, e.favorited);
  se(w, e.entryType, r, e.favorited), D = function(e, t, r, i, n, o) {
    const a = e ? {
        ...e,
        byCategory: {
          ...e.byCategory || {}
        }
      } : {
        total: 0,
        byCategory: {}
      },
      u = String(t || "").trim().toUpperCase();
    if (!u) return a;
    const s = a.byCategory?.[u],
      l = (Array.isArray(s?.items) ? s.items.filter((e => e && "object" == typeof e)).map((e => oe(e))) : []).filter((e => !ae(e, i, n))),
      c = o && r ? [...l, oe(r)] : l,
      m = Re(u, c),
      d = {
        count: m.length,
        items: m
      };
    return a.byCategory = {
      ...a.byCategory || {},
      [u]: d
    }, a.total = Object.values(a.byCategory || {}).reduce(((e, t) => e + (Number(t?.count ?? t?.items?.length ?? 0) || 0)), 0), a
  }(D, t, i, e.entryType, r, e.favorited), J.value = D, Y.value += 1
}

function me(e) {
  return "model" === e?.type && !!e.bindingId
}

function de(e) {
  return "IMAGE" === e ? "🖼" : "VIDEO" === e ? "🎬" : "DIGITAL_HUMAN" === e ? "🧑" : "MOTION_IMITATE" === e ? "🕺" : "✨"
}

function ge(e = [], t) {
  const r = e.find((e => e.fieldKey === t && Array.isArray(e.options)));
  return r?.options || []
}
const pe = e => {
    const t = e?.skuInputExtraJson;
    if (null == t) return null;
    if ("object" == typeof t && !Array.isArray(t)) return t;
    const r = String(t).trim();
    if (!r) return null;
    try {
      const e = JSON.parse(r);
      if (e && "object" == typeof e && !Array.isArray(e)) return e
    } catch {}
    return null
  },
  fe = ["maxInputNum", "maxInpuNum", "maxUploadCount", "maxCount", "maxUploadNum"],
  ye = e => {
    if ((e => {
        const t = String(e ?? "").trim().toLowerCase().replace(/-/g, "_");
        return "upload" === t || "file" === t || "image" === t || "images" === t || "video" === t || "audio" === t || "multifile" === t || "multi_file" === t || "multiimage" === t || "multi_image" === t || "attachment" === t || "media" === t
      })(e.fieldType)) return !0;
    const t = Math.floor(Number(e.maxUploadCount ?? 0));
    return !!(Number.isFinite(t) && t > 0) || (e => {
      if (!e) return !1;
      for (const t of fe) {
        const r = Math.floor(Number(e[t]));
        if (Number.isFinite(r) && r > 0) return !0
      }
      return !1
    })(pe(e))
  },
  Se = (e, t) => {
    const r = ((e, t) => e?.find((e => e.fieldKey === t && ye(e))))(e, t);
    return null != r ? (e => {
      const t = [],
        r = Math.floor(Number(e.maxUploadCount ?? 0));
      Number.isFinite(r) && r > 0 && t.push(r);
      const i = pe(e);
      if (i)
        for (const n of fe) {
          const e = Math.floor(Number(i[n]));
          Number.isFinite(e) && e > 0 && t.push(e)
        }
      if (t.length) return Math.min(...t)
    })(r) : void 0
  },
  Ie = (e = [], t) => {
    for (const r of t) {
      const t = Se(e, r);
      if (null != t) return t
    }
  },
  be = e => {
    const t = e?.find((e => "prompt" === e.fieldKey)),
      r = t ? pe(t) : null;
    let i = 20480;
    if (r) {
      const e = Number(r.maxLength ?? r.maxlength);
      Number.isFinite(e) && e > 0 && (i = Math.floor(e))
    }
    let n = 0;
    if (r) {
      const e = Number(r.minLength ?? r.minlength);
      Number.isFinite(e) && e >= 0 && (n = Math.floor(e))
    }
    return n > i && (n = i), {
      maxLength: i,
      minLength: n
    }
  };

function Ce(e = []) {
  let t = ge(e, "resolution");
  if (t.length || (t = ge(e, "size")), t.length) return t.map((e => ({
    id: String(e.value ?? ""),
    name: String(e.label ?? e.value ?? "")
  })))
}

function he(e) {
  if (null == e) return "";
  const t = String(e).trim();
  return "" === t || "null" === t.toLowerCase() ? "" : t
}

function Ee(e, t) {
  if (!e) return "";
  const r = he(e.defaultValue),
    i = he(e.defaultValueEn);
  return (t || "zh").toLowerCase().startsWith("en") ? i || r : r || i
}

function ve(e, t, r, i = !0) {
  if (!t.length) return "";
  const n = Ee(e?.find((e => "resolution" === e.fieldKey && Array.isArray(e.options) && e.options.length)) ?? e?.find((e => "size" === e.fieldKey && Array.isArray(e.options) && e.options.length)), r);
  if (n) {
    if (t.some((e => e.id === n))) return n;
    const e = t.find((e => e.id.toLowerCase() === n.toLowerCase()));
    if (e) return e.id
  }
  return i ? t[0]?.id ?? "" : ""
}

function Ae(e, t, r) {
  if (!t.length) return "";
  const i = e?.find((e => "aspectRatio" === e.fieldKey || "ratio" === e.fieldKey)) ?? null,
    n = Ee(i, r),
    o = null != i && (void 0 !== i.defaultValue || void 0 !== i.defaultValueEn);
  if ("" === n && t.some((e => "" === e)) && o) return "";
  if (n) {
    if (t.some((e => e === n))) return n;
    const e = t.find((e => e.toLowerCase() === n.toLowerCase()));
    if (e) return e
  }
  return t.find((e => !m(e))) ?? t[0] ?? ""
}

function Ne(e) {
  const t = e?.find((e => "duration" === e.fieldKey));
  if (!t) return [];
  const r = (t.options ?? []).map((e => String(e.value ?? ""))).filter(Boolean);
  if (r.length) return r;
  const i = pe(t),
    n = Math.floor(Number(i?.min)),
    o = Math.floor(Number(i?.max)),
    a = Math.floor(Number(i?.step));
  if (!Number.isFinite(n) || !Number.isFinite(o) || !Number.isFinite(a)) return [];
  if (a <= 0 || o < n) return [];
  const u = [];
  for (let s = n; s <= o && u.length < 120; s += a) u.push(String(s));
  return u
}

function _e(e, t, r) {
  if (!t.length) return "";
  const i = e?.find((e => "duration" === e.fieldKey)),
    n = Ee(i, r);
  if (n) {
    const e = String(n).trim();
    if (t.includes(e)) return e
  }
  return t[0] ?? ""
}

function Te(e, t) {
  const r = e?.find((e => e.fieldKey === t));
  if (!r) return {};
  const i = pe(r);
  if (!i) return {};
  const n = {},
    o = Number(i.min);
  Number.isFinite(o) && (n.min = o);
  const a = Number(i.max);
  Number.isFinite(a) && (n.max = a);
  const u = Number(i.step);
  Number.isFinite(u) && u > 0 && (n.step = u);
  const s = Number(i.precision);
  return Number.isFinite(s) && s >= 0 && (n.precision = Math.floor(s)), n
}

function Ve(e) {
  if (!e || "object" != typeof e) return "";
  const t = e.skuId ?? e.sku_id;
  if (null == t) return "";
  const r = String(t).trim();
  return r && "null" !== r.toLowerCase() ? r : ""
}

function Me(e) {
  if (!e) return "";
  const t = String(e.skuId ?? "").trim();
  return t || String(e.id ?? "").trim()
}
const Qe = e => {
    for (const t of [e?.iconUrl, e?.icon])
      if ("string" == typeof t && t.trim()) return t.trim()
  },
  ke = (e = []) => e.some((e => "imageUrls" === e.fieldKey || "imageUrl" === e.fieldKey)),
  Ue = (e = [], t) => {
    const r = ge(e, "ratio"),
      i = ge(e, "aspectRatio"),
      n = r.length ? r : i,
      o = n.map(((e, t) => "" === e.value ? "" : String(e.value ?? "").trim())).filter(((e, t) => "" === n[t]?.value || Boolean(e)));
    return o.length ? o : "VIDEO" === t ? ["16:9"] : ["1:1"]
  },
  Fe = (e = [], t) => {
    const r = e.find((e => "number" === e.fieldType && ("count" === e.fieldKey || "number" === e.fieldKey))),
      i = Number(r?.defaultValue ?? 0);
    return i > 0 ? i : "IMAGE" === t ? 9 : 1
  },
  Oe = (e, t) => {
    if (!e) return "VIDEO" === t ? 10 : 2;
    if ("flat" === e.pricingMode) {
      const t = Number(e?.flatPrice?.rhAmount ?? 0);
      if (t > 0) return t
    }
    if ("by_param" === e.pricingMode) {
      const t = e?.dimensionPricing?.rules?.[0],
        r = Number(t?.rhAmount ?? 0);
      if (r > 0) return r
    }
    return "VIDEO" === t ? 10 : 2
  },
  Pe = (e, t, r) => {
    const i = Array.isArray(e?.fields) ? e.fields : [],
      n = e?.pricing || null,
      o = Ve(e),
      a = ((e, t = []) => "boolean" == typeof e?.supportsT2i ? e.supportsT2i : !ke(t))(e, i),
      u = ((e, t = []) => "boolean" == typeof e?.supportsI2i ? e.supportsI2i : ke(t))(e, i),
      s = Se(i, "imageUrls") ?? Se(i, "imageUrl"),
      l = Se(i, "videoUrls"),
      c = Se(i, "audioUrls"),
      m = (s ?? 0) + (l ?? 0) + (c ?? 0),
      d = (s ?? 0) + (l ?? 0) > 0 ? (s ?? 0) + (l ?? 0) : void 0;
    return {
      id: String(e?.bindingId ?? ""),
      name: e?.name || "",
      skuNameCn: e?.skuNameCn,
      skuNameEn: e?.skuNameEn,
      icon: de(t),
      desc: e?.desc || "",
      descCn: "string" == typeof e?.descCn ? e.descCn : void 0,
      descEn: "string" == typeof e?.descEn ? e.descEn : void 0,
      tags: Array.isArray(e?.tags) ? e.tags : void 0,
      ratios: Ue(i, t),
      maxCount: Fe(i, t),
      price: Oe(n, t),
      resolutions: Ce(i),
      iconUrl: Qe(e),
      freeLimit: Boolean(n?.isFree || Number(n?.freeRemaining || 0) > 0),
      category: t,
      bindingId: e?.bindingId,
      templateCode: e?.code ? String(e.code) : void 0,
      nodeType: "model",
      fields: i,
      assets: e?.assets || {},
      pricing: n,
      favorited: !0 === e?.favorited,
      favoritable: !0 === e?.favoritable,
      supportsT2i: a,
      supportsI2i: u,
      multimodalImageMax: s ?? void 0,
      multimodalVideoMax: l ?? void 0,
      multimodalAudioMax: c ?? void 0,
      multimodalMaxUpload: m > 0 ? m : Ie(i, ["multimodalRef", "imageUrls", "imageUrl", "videoUrls"]) ?? 5,
      subjectRefMaxUpload: d ?? Ie(i, ["subjectRef", "imageUrls", "imageUrl"]) ?? 5,
      freeCreationUploadMax: Ie(i, ["freeRef", "imageUrls", "imageUrl"]) ?? 0,
      ...o ? {
        skuId: o
      } : {},
      ...r
    }
  };

function De(e, t = []) {
  const r = [];
  return t.forEach((t => {
    if (me(t)) return void r.push(Pe(t, e));
    if ("group" !== t?.type) return;
    const i = Array.isArray(t.children) ? t.children.filter(me).slice().sort(((e, t) => (Number(e.sort ?? 0) || 0) - (Number(t.sort ?? 0) || 0))) : [];
    if (!i.length) return;
    const n = i.map((r => Pe(r, e, {
        hiddenInSelect: !0,
        groupKey: t.groupKey,
        groupName: t.groupName
      }))),
      o = n[0],
      a = "boolean" == typeof t.supportsT2i ? t.supportsT2i : n.some((e => e.supportsT2i)),
      u = "boolean" == typeof t.supportsI2i ? t.supportsI2i : n.some((e => e.supportsI2i));
    r.push({
      ...o,
      id: `group:${String(t.groupKey||t.groupName||o.id)}`,
      name: t.groupName || t.name || o.name || "",
      desc: "string" == typeof t.desc ? t.desc : "",
      descCn: "string" == typeof t.descCn ? t.descCn : void 0,
      descEn: "string" == typeof t.descEn ? t.descEn : void 0,
      tags: Array.isArray(t.tags) ? t.tags : void 0,
      iconUrl: Qe(t) || o.iconUrl,
      category: e,
      nodeType: "group",
      groupKey: t.groupKey,
      groupName: t.groupName,
      favorited: !0 === t?.favorited,
      favoritable: !0 === t?.favoritable,
      supportsT2i: a,
      supportsI2i: u,
      hiddenInSelect: !1,
      children: n.map((e => ({
        id: e.id,
        name: e.name,
        skuNameCn: e.skuNameCn,
        skuNameEn: e.skuNameEn,
        supportsT2i: e.supportsT2i,
        supportsI2i: e.supportsI2i,
        ...e.skuId ? {
          skuId: e.skuId
        } : {}
      })))
    }), r.push(...n)
  })), r
}
const we = (e, t) => {
    const r = String(e?.nodeType ?? e?.type ?? "").trim().toLowerCase(),
      i = String(e?.id ?? "").trim(),
      n = String(e?.groupKey ?? "").trim(),
      o = String(e?.bindingId ?? "").trim();
    return "group" === r || n && i.startsWith("group:") ? t.find((e => "group" === e.nodeType && (n && String(e.groupKey ?? "").trim() === n || i && String(e.id ?? "").trim() === i))) ?? null : t.find((e => "group" !== e.nodeType && (o && String(e.bindingId ?? "").trim() === o || i && String(e.id ?? "").trim() === i))) ?? null
  },
  Re = (e, t) => {
    if (!t.length) return t;
    const r = R?.[e],
      i = De(e, Array.isArray(r) ? r : []),
      n = new Map;
    let o = 0;
    return i.forEach((e => {
      e.hiddenInSelect || n.set(String(e.id), o++)
    })), [...t].sort(((e, t) => {
      const r = we(e, i),
        o = we(t, i),
        a = null != r ? n.get(String(r.id)) : void 0,
        u = null != o ? n.get(String(o.id)) : void 0;
      return void 0 !== a && void 0 !== u ? a - u : void 0 !== a ? -1 : void 0 !== u ? 1 : 0
    }))
  };

function je(e, t = [], r = []) {
  const i = [];
  t.forEach((t => {
    const n = we(t, r);
    n ? i.push({
      ...n,
      favorited: !0 === t?.favorited || !0 === n.favorited,
      favoritable: "boolean" == typeof t?.favoritable ? t.favoritable : n.favoritable
    }) : i.push(...De(e, [t]))
  }));
  return ((e, t) => {
    if (!e.length || !t.length) return e;
    const r = new Map;
    let i = 0;
    return t.forEach((e => {
      e.hiddenInSelect || r.set(String(e.id), i++)
    })), [...e].sort(((e, t) => {
      const i = r.get(String(e.id)),
        n = r.get(String(t.id));
      return void 0 !== i && void 0 !== n ? i - n : void 0 !== i ? -1 : void 0 !== n ? 1 : 0
    }))
  })(i.filter((e => !0 !== e.hiddenInSelect)), r)
}

function xe() {
  const {
    t: e
  } = i(), {
    getQcModelsApi: u
  } = n(), {
    $Service: s
  } = o(), l = s, c = d(), m = t(w ?? []), g = r(R ?? {}), p = r(j ?? []), f = J, y = a((() => m.value.filter((e => "IMAGE" === e.category && !0 !== e.hiddenInSelect)))), S = a((() => m.value.filter((e => "VIDEO" === e.category && !0 !== e.hiddenInSelect)))), I = a((() => m.value.filter((e => "DIGITAL_HUMAN" === e.category && !0 !== e.hiddenInSelect)))), b = a((() => m.value.filter((e => "MOTION_IMITATE" === e.category && !0 !== e.hiddenInSelect)))), C = e => {
    const t = e.map((e => ({
      code: String(e.templateCode || e.id),
      name: e.name,
      category: e.category,
      skuNameCn: e.skuNameCn,
      skuNameEn: e.skuNameEn
    })));
    c.allTemplates = t, c.creationTypesList = t
  }, h = (e, t, r = [], i = void 0) => {
    w = e, R = t, j = r, D = i, x = Date.now(), m.value = e, g.value = t, p.value = r, f.value = i, C(e)
  }, E = () => {
    null != w && (m.value = w, g.value = R || {}, p.value = j || [], f.value = D, C(w))
  }, v = e => function(e) {
    const t = e?.favorites ?? e?.data?.favorites;
    if (void 0 === t) return;
    if (null == t || "object" != typeof t) return null;
    const r = t.byCategory && "object" == typeof t.byCategory ? t.byCategory : {},
      i = Object.fromEntries(Object.entries(r).map((([e, t]) => [String(e || "").toUpperCase(), {
        count: Number(t?.count ?? 0) || 0,
        items: Array.isArray(t?.items) ? t.items.filter((e => e && "object" == typeof e)).map((e => oe(e))) : []
      }])));
    return {
      total: Number(t.total ?? 0) || 0,
      byCategory: i
    }
  }(e), A = e => {
    const t = O.filter((t => Array.isArray(e?.[t]) && e[t].length));
    return (t.length ? t : [...O]).map(((e, t) => ({
      categoryId: e,
      sort: t + 1,
      visible: !0
    })))
  };
  return {
    loading: H,
    modelsInteractive: z,
    imageModels: y,
    videoModels: S,
    digitalHumanModels: I,
    actionModels: b,
    getModelsByType: e => {
      const t = F[e];
      return m.value.filter((e => e.category === t && !0 !== e.hiddenInSelect))
    },
    fetchTemplates: async e => {
      if (!e?.length && w && Date.now() - x < P) return m.value = w, g.value = R || {}, p.value = j || [], f.value = D, C(w), z.value = !0, void(H.value = !1);
      if (K) return await K, void E();
      const t = e?.length && e.some((e => String(e || "").trim())) ? e.map((e => String(e).trim().toUpperCase())).filter((e => O.includes(e))) : [...O];
      if (!t.length) return z.value = !0, void(H.value = !1);
      H.value = !0, z.value = !1, K = (async () => {
        try {
          const e = await Promise.allSettled(t.map((e => u({
            categoryIds: [e]
          }, l))));
          let r, i = {},
            n = [];
          e.forEach(((e, o) => {
            if ("fulfilled" === e.status) {
              const t = e.value;
              i = function(e, t) {
                const r = {
                  ...e
                };
                for (const i of O) {
                  const e = t[i];
                  Array.isArray(e) && e.length && (r[i] = e)
                }
                return r
              }(i, (e => {
                const t = e?.categories || e?.data?.categories || {};
                return t && "object" == typeof t ? t : {}
              })(t)), n = function(e, t) {
                const r = new Map;
                for (const i of [...e, ...t]) {
                  const e = String(i.categoryId || i.category || "").trim().toUpperCase();
                  if (!e) continue;
                  const t = r.get(e);
                  r.set(e, t ? {
                    ...t,
                    ...i
                  } : {
                    ...i
                  })
                }
                return [...r.entries()].sort(((e, t) => (Number(e[1].sort) || 0) - (Number(t[1].sort) || 0))).map((([, e]) => e))
              }(n, (e => {
                const t = e?.categoryMeta || e?.data?.categoryMeta || [];
                return Array.isArray(t) ? t : []
              })(t));
              const o = v(t);
              null != o && (r = function(e, t) {
                if (null == t) return e;
                const r = t.byCategory && "object" == typeof t.byCategory ? t.byCategory : {};
                if (!Object.keys(r).length) return e;
                const i = e && null !== e && "object" == typeof e ? {
                  total: e.total ?? 0,
                  byCategory: {
                    ...e.byCategory || {}
                  }
                } : {
                  total: 0,
                  byCategory: {}
                };
                for (const [n, o] of Object.entries(r)) {
                  const e = String(n || "").trim().toUpperCase();
                  if (!e || !o) continue;
                  const t = Array.isArray(o.items) ? o.items.map((e => oe(e))) : [];
                  i.byCategory[e] = {
                    count: t.length || Number(o.count ?? 0) || 0,
                    items: t
                  }
                }
                return i.total = Object.values(i.byCategory).reduce(((e, t) => e + (Array.isArray(t?.items) ? t.items.length : Number(t?.count) || 0)), 0), i
              }(r, o))
            } else console.error("[useQuickCreateTemplates] batch failed:", t[o], e.reason)
          }));
          const o = function(e) {
            if (!e) return [];
            const t = [];
            return O.forEach((r => {
              t.push(...De(r, e[r] || []))
            })), t
          }(i);
          h(o, i, n.length ? n : A(i), r)
        } catch (e) {
          console.error("[useQuickCreateTemplates] fetch failed:", e), h([], {}, A({}), D)
        } finally {
          H.value = !1, z.value = !0, K = null
        }
      })(), await K, E()
    },
    allTemplates: m,
    rawCategories: g,
    rawCategoryMeta: p,
    rawFavorites: f,
    CATEGORY_TO_TYPE: U
  }
}
export {
  Y as A, W as B, $ as C, B as D, Te as E, _e as F, Ne as a, A as b, De as c, je as d, Me as e, be as f, Se as g, h, Ee as i, Ae as j, v as k, H as l, z as m, E as n, le as o, Ve as p, X as q, ve as r, ce as s, T as t, xe as u, k as v, V as w, ne as x, b as y, Z as z
};
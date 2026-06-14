import {
  a$ as t
} from "./DqA9KkXm.js";
import {
  i as e
} from "./CeukYlQO.js";
import {
  n as r,
  e as n
} from "./C8xskAio.js";
import {
  n as i,
  f as a,
  a as o,
  p as l
} from "./TLk6agWf.js";
import {
  i as s
} from "./CEDp2q9D.js";

function u(e) {
  if (null == e || "" === e) return t(NaN);
  if ("number" == typeof e) return function(e) {
    if (!Number.isFinite(e)) return t(NaN);
    const r = Math.trunc(e);
    return String(Math.abs(r)).length <= 10 ? t.unix(r) : t(r)
  }(e);
  const r = String(e).trim();
  return r ? /^\d+$/.test(r) ? function(e) {
    const r = Number(e);
    return Number.isFinite(r) ? e.length <= 10 ? t.unix(Math.trunc(r)) : t(r) : t(NaN)
  }(r) : t(r) : t(NaN)
}

function m(t) {
  if (null == t || "object" != typeof t) return "";
  const e = u(t.createTime ?? t._raw?.createTime ?? t.gmtCreate ?? t.createdAt ?? t._raw?.gmtCreate ?? t._raw?.createdAt);
  return e.isValid() ? e.format("YYYY-MM-DD HH:mm:ss") : ""
}

function d(t) {
  if (null == t || "object" != typeof t) return "";
  const e = t.taskExpireTime;
  if (null != e && "" !== String(e).trim()) {
    const t = u(e);
    if (t.isValid()) return t.format("YYYY-MM-DD HH:mm:ss")
  }
  const r = u(t.createTime ?? t._raw?.createTime ?? t.gmtCreate ?? t.createdAt ?? t._raw?.gmtCreate ?? t._raw?.createdAt);
  if (!r.isValid()) return "";
  const n = Number(t.contentRetentionDays),
    i = Number.isFinite(n) && n > 0 ? Math.round(n) : 14;
  return r.add(i, "day").format("YYYY-MM-DD HH:mm:ss")
}
const c = {
  IMAGE: "image",
  IMAGE_GENERATE: "image",
  VIDEO: "video",
  VIDEO_GENERATE: "video",
  DIGITAL_HUMAN: "digitalHuman",
  DIGITAL_HUMAN_GENERATE: "digitalHuman",
  MOTION_IMITATE: "action",
  MOTION_IMITATE_GENERATE: "action",
  ACTION: "action",
  ACTION_MIMIC: "action"
};

function g(t) {
  const e = String(t ?? "").trim().toUpperCase();
  return e ? c[e] ?? null : null
}
const p = {
  QUEUED: "generating",
  RUNNING: "generating",
  SUCCESS: "completed",
  FAILED: "failed",
  CANCEL: "cancelled",
  CANCELLED: "cancelled",
  AUDIT_FAILED: "audit_failed",
  TEXT_AUDIT_FAILED: "audit_failed",
  IMAGE_AUDIT_FAILED: "audit_failed",
  VIDEO_AUDIT_FAILED: "audit_failed"
};

function f(t, e) {
  if (null == t || "" === t) return e;
  try {
    return JSON.parse(t)
  } catch {
    return e
  }
}

function S(t) {
  const e = t.generatingScheme ?? t.modeLabel ?? t.modeName ?? t.mode ?? t.modeId ?? t.creationSubModeKey;
  if (null != e && "" !== String(e).trim()) return String(e)
}

function y(t) {
  const r = f(t?.ext, {}),
    n = r.apiParams && "object" == typeof r.apiParams ? {
      ...r.apiParams
    } : {},
    i = t?.apiRequestParams ?? t?.requestInfo?.apiRequestParams ?? t?.requestParams,
    m = null != i && "" !== String(i).trim() ? f(String(i).trim(), {}) : {},
    d = a("object" == typeof m && m ? m : {});
  o(d);
  const y = "object" == typeof d && null != d ? {
      ...n,
      ...d
    } : n,
    N = f(t?.taskResult, []),
    I = Array.isArray(N) ? N : [],
    C = String(r.categoryId || "IMAGE").toUpperCase(),
    _ = function(t, e) {
      for (const r of [t?.bindingCategoryId, t?.binding_category_id, e?.bindingCategoryId, e?.binding_category_id]) {
        if (null == r || "" === r) continue;
        const t = String(r).trim().toUpperCase();
        if (t) return t
      }
      return ""
    }(t, r),
    b = (_ ? g(_) : null) ?? c[C] ?? "image",
    k = function(t, e) {
      for (const r of [t?.bindingId, t?.binding_id, e?.bindingId, e?.binding_id]) {
        if (null == r || "" === r) continue;
        const t = String(r).trim();
        if (t) return t
      }
    }(t, r),
    w = I.map(((t, e) => ({
      url: t?.url || "",
      id: t?.filename ?? e,
      fileUrl: t?.url,
      outputType: "video" === String(t?.type || "").toLowerCase() ? "video/mp4" : "image/png",
      _selected: !1
    }))).filter((t => t.url)),
    E = (T = t?.outputList, Array.isArray(T) && 0 !== T.length ? T.map(((t, r) => {
      const n = t?.filePreviewUrl || t?.fileUrl || "",
        i = t?.fileUrl || t?.filePreviewUrl || "",
        a = String(t?.outputType || "").trim(),
        o = a.toLowerCase(),
        l = e(o) ? "video/mp4" : "image/png";
      return {
        url: n || i,
        id: t?.id ?? t?.outputId ?? r,
        fileUrl: i || n,
        outputSize: null != t?.outputSize && "" !== String(t.outputSize).trim() ? String(t.outputSize).trim() : void 0,
        outputType: l,
        outputTypeRaw: a || void 0,
        expireTime: null != t?.expireTime && "" !== String(t.expireTime).trim() ? String(t.expireTime).trim() : void 0,
        expireDays: null != t?.expireDays && "" !== String(t.expireDays).trim() ? String(t.expireDays).trim() : void 0,
        _selected: !1
      }
    })).filter((t => t.url)) : []);
  var T;
  const U = E.length > 0 ? E : w,
    A = function(t) {
      let e, r = null,
        n = 14;
      for (const i of t) {
        const t = i?.expireTime;
        if (null != t && "" !== String(t).trim()) {
          const n = u(t);
          if (n.isValid()) {
            const i = n.valueOf();
            (null == r || i > r) && (r = i, e = String(t).trim())
          }
        }
        const a = i?.expireDays;
        if (null != a && "" !== a) {
          const t = Number(String(a).trim());
          Number.isFinite(t) && t > 0 && (n = Math.round(t))
        }
      }
      return {
        taskExpireTime: e,
        taskExpireAtMs: r ?? void 0,
        contentRetentionDays: n
      }
    }(U),
    h = l(t, y),
    D = t => Array.isArray(t) ? t.map((t => String(t ?? "").trim())).filter(Boolean) : [],
    v = t => {
      const e = String(t ?? "").trim();
      return e && (/^https?:\/\//i.test(e) || e.startsWith("blob:") || e.startsWith("data:")) ? e : ""
    },
    M = Array.from(new Set([...D(y.imageUrls), ...[v(y.imageUrl), v(y.firstFrameUrl), v(y.lastFrameUrl)].filter(Boolean)])),
    F = Array.from(new Set([...D(y.videoUrls), ...[v(y.videoUrl)].filter(Boolean)])),
    R = Array.from(new Set([...D(y.audioUrls), ...[v(y.audioUrl)].filter(Boolean)]));
  let x = [];
  if (M.length || F.length || R.length) x = [...M.map((t => ({
    url: t,
    kind: "image"
  }))), ...F.map((t => ({
    url: t,
    kind: "video"
  }))), ...R.map((t => ({
    url: t,
    kind: "audio"
  })))];
  else {
    const t = D(y.inputUrls),
      e = t.length > 0 ? t : D(y.imageUrls);
    e.length && (x = e.map((t => ({
      url: t,
      kind: s(t)
    }))))
  }
  const O = String(t?.taskStatus || "").toUpperCase(),
    P = p[O] || "completed";
  let j = 0;
  "QUEUED" === O ? j = 12 : "RUNNING" === O && (j = 55);
  const L = null != t?.createTime && "" !== String(t.createTime).trim() ? String(t.createTime).trim() : null != t?.lastUpdateTime && "" !== String(t.lastUpdateTime).trim() ? String(t.lastUpdateTime).trim() : void 0,
    G = null != y.resolution && "" !== String(y.resolution).trim() ? String(y.resolution).trim() : null != y.size && "" !== String(y.size).trim() ? String(y.size).trim() : void 0,
    V = S(y),
    q = t?.id ?? t?.taskId,
    Y = null != q && "" !== String(q).trim() ? String(q).trim() : "",
    H = (...t) => {
      for (const e of t) {
        if (null == e || "" === e) continue;
        const t = String(e).trim();
        if (t) return t
      }
    },
    z = H(t?.skuNameCn, r.skuNameCn, r.modelSkuNameCn, y.skuNameCn),
    B = H(t?.skuNameEn, r.skuNameEn, r.modelSkuNameEn, y.skuNameEn),
    Q = function(t) {
      if (null != t) {
        if ("object" == typeof t) return t;
        if ("string" == typeof t) {
          const e = t.trim();
          if (!e) return;
          try {
            const t = JSON.parse(e);
            if (t && "object" == typeof t) return t
          } catch {
            return
          }
        }
      }
    }(t?.prepayRecord ?? t?.prepay_record ?? r?.prepayRecord ?? r?.prepay_record);
  return {
    id: Y,
    taskId: Y,
    type: b,
    prompt: h,
    name: String(t?.name ?? r.name ?? r.templateName ?? t?.taskName ?? r.bindingId ?? ""),
    model: String(t?.taskName ?? r.bindingId ?? r.templateName ?? ""),
    modelSkuNameCn: z,
    modelSkuNameEn: B,
    status: P,
    results: U,
    inputs: x,
    firstFrameUrl: y.firstFrameUrl,
    lastFrameUrl: y.lastFrameUrl,
    characterUrl: y.characterUrl,
    actionUrl: y.actionUrl ?? y.actionVideoUrl,
    ratio: y.ratio ?? y.aspectRatio,
    count: y.count ?? y.number ?? y.generateCount,
    resolution: G,
    mode: V,
    duration: null != y.duration && "" !== y.duration ? String(y.duration).replace(/s$/i, "") + "s" : void 0,
    progress: j,
    error: t?.failReason ?? t?.taskResultDesc,
    failedDetail: t?.failReason ?? t?.taskResultDesc,
    cancelDetail: t?.cancelReason,
    createTime: L,
    taskCostTime: t?.taskCostTime ?? t?.task_cost_time,
    instanceType: t?.instanceType,
    realInstanceType: t?.realInstanceType,
    bindingId: k,
    bindingCategoryId: _ || C,
    requestParams: "object" == typeof d && null != d && Object.keys(d).length ? d : void 0,
    ...Q ? {
      prepayRecord: Q
    } : {},
    ...A,
    _raw: t,
    _qcV2: !0
  }
}

function N(t) {
  if (!t?._qcV2 || "completed" !== t.status) return !1;
  const e = t.taskExpireAtMs;
  return !(null == e || "number" != typeof e || !Number.isFinite(e)) && Date.now() > e
}

function I(t) {
  const e = t?._raw?.createTime ?? t?.createTime;
  if (null != e && "" !== String(e).trim()) {
    const t = function(t) {
      const e = u(t);
      return e.isValid() ? e.valueOf() : null
    }(e);
    if (null != t) return t
  }
  return Number(t?._qcOptimisticCreatedAt) || 0
}

function C(t) {
  return [...t].sort(((t, e) => I(t) - I(e)))
}

function _(t) {
  return [...t].sort(((t, e) => I(e) - I(t)))
}

function b(t) {
  return t.flatMap((t => t.tasks || []))
}

function k(t, e, n, a, o) {
  const l = String(n.categoryId || "IMAGE").toUpperCase(),
    u = c[l] || "image",
    m = n.params || {},
    d = (e.uploads || []).map((t => ({
      url: t.url,
      kind: t.kind ?? s(String(t.url || ""))
    }))).filter((t => t.url)),
    g = m.prompt ?? e.prompt ?? e.speechContent,
    p = null != g && "" !== String(g).trim() ? i(String(g)) : a("QuickCreate.TaskCreating"),
    f = Date.now(),
    y = new Date(f).toISOString().slice(0, 19).replace("T", " "),
    N = null != o?.feePreview && "object" == typeof o.feePreview ? o.feePreview : null,
    I = r(N),
    C = {
      id: t,
      taskStatus: "QUEUED",
      taskName: String(n.bindingId ?? ""),
      bindingId: n.bindingId,
      bindingCategoryId: l,
      createTime: y,
      lastUpdateTime: y,
      ext: JSON.stringify({
        categoryId: l,
        bindingId: n.bindingId,
        bindingCategoryId: l,
        apiParams: m,
        ...o?.modelName ? {
          name: o.modelName
        } : {},
        ...o?.modelSkuNameCn ? {
          skuNameCn: o.modelSkuNameCn
        } : {},
        ...o?.modelSkuNameEn ? {
          skuNameEn: o.modelSkuNameEn
        } : {}
      }),
      taskResult: "",
      taskType: "FAST_WEBAPP_V2"
    };
  N && (C.feePreview = N), null != I?.rhCoins && (C.consumeCoins = I.rhCoins), null != I?.walletCny && (C.consumeMoney = I.walletCny);
  const _ = null != m.resolution && "" !== String(m.resolution).trim() ? String(m.resolution).trim() : null != e.resolution && "" !== String(e.resolution).trim() ? String(e.resolution).trim() : void 0,
    b = S(m) ?? (null != e.modeId ? String(e.modeId) : void 0),
    k = null != n.bindingId && "" !== String(n.bindingId).trim() ? String(n.bindingId).trim() : void 0;
  return {
    id: String(t),
    taskId: String(t),
    type: u,
    bindingId: k,
    bindingCategoryId: l,
    prompt: p,
    ...o?.modelName ? {
      name: o.modelName
    } : {},
    model: C.taskName,
    status: "generating",
    progress: 0,
    results: [],
    inputs: d,
    firstFrameUrl: m.firstFrameUrl ?? e.firstFrame?.url,
    lastFrameUrl: m.lastFrameUrl ?? e.lastFrame?.url,
    characterUrl: m.characterUrl,
    ratio: m.ratio ?? m.aspectRatio ?? e.ratio,
    count: null != e.count && Number.isFinite(Number(e.count)) ? Math.max(1, Math.trunc(Number(e.count))) : 1,
    resolution: _,
    mode: b,
    duration: null != m.duration && "" !== m.duration ? String(m.duration).replace(/s$/i, "") + "s" : void 0,
    createTime: y,
    _raw: C,
    _qcV2: !0,
    _qcOptimistic: !0,
    _qcOptimisticCreatedAt: f,
    ...null != I?.rhCoins ? {
      deductionRhCoins: I.rhCoins
    } : {},
    ...null != I?.walletCny ? {
      deductionWalletCny: I.walletCny
    } : {},
    ...o?.modelSkuNameCn ? {
      modelSkuNameCn: o.modelSkuNameCn
    } : {},
    ...o?.modelSkuNameEn ? {
      modelSkuNameEn: o.modelSkuNameEn
    } : {}
  }
}
const w = 30;
async function E(t, e, r, n = 30) {
  try {
    const a = await t({
        categoryFilter: e,
        current: r,
        size: n
      }),
      o = (i = a, i?.data ?? i);
    if (!o || 0 !== o.code) return {
      ok: !1,
      records: [],
      pages: 1,
      msg: o?.msg || "list error"
    };
    const l = o.data || {},
      s = Array.isArray(l.records) ? l.records : [];
    return {
      ok: !0,
      records: s,
      pages: Math.max(1, Number(l.pages) || 1)
    }
  } catch (a) {
    return {
      ok: !1,
      records: [],
      pages: 1,
      msg: a?.message
    }
  }
  var i
}
async function T(t, e, r = 30) {
  return E(t, e, 1, r)
}

function U(t, e) {
  const r = new Map;
  for (const n of t) {
    const t = String(n?.id ?? "");
    t && r.set(t, n)
  }
  const i = C((e || []).map(y).filter((t => t.id))).map((t => function(t, e) {
    if (!e?._qcOptimistic || String(t?.id ?? "") !== String(e?.id ?? "")) return t;
    let r = t,
      i = !1;
    const a = () => {
        i || (r = {
          ...t
        }, i = !0)
      },
      o = !String(t?.modelSkuNameCn ?? "").trim(),
      l = !String(t?.modelSkuNameEn ?? "").trim();
    if (o && String(e.modelSkuNameCn ?? "").trim() && (a(), r.modelSkuNameCn = e.modelSkuNameCn), l && String(e.modelSkuNameEn ?? "").trim() && (a(), r.modelSkuNameEn = e.modelSkuNameEn), !String(r.bindingId ?? "").trim() && String(e.bindingId ?? "").trim() && (a(), r.bindingId = e.bindingId, r._raw = null != r._raw && "object" == typeof r._raw ? {
        ...r._raw
      } : {
        ...r._raw || {}
      }, null == r._raw.bindingId && (r._raw.bindingId = e.bindingId)), !String(r.bindingCategoryId ?? "").trim() && String(e.bindingCategoryId ?? "").trim() && (a(), r.bindingCategoryId = e.bindingCategoryId, r._raw = null != r._raw && "object" == typeof r._raw ? {
        ...r._raw
      } : {
        ...r._raw || {}
      }, null == r._raw.bindingCategoryId && (r._raw.bindingCategoryId = e.bindingCategoryId)), n(r)) return r;
    const s = n(e);
    return s ? (a(), r._raw = null != r._raw && "object" == typeof r._raw ? {
      ...r._raw
    } : {
      ...r._raw || {}
    }, null != e._raw?.feePreview && (r._raw.feePreview = e._raw.feePreview), null != s.rhCoins && (r.deductionRhCoins = s.rhCoins, null == r._raw.consumeCoins && (r._raw.consumeCoins = s.rhCoins)), null != s.walletCny && (r.deductionWalletCny = s.walletCny, null == r._raw.consumeMoney && (r._raw.consumeMoney = s.walletCny)), r) : r
  }(t, r.get(String(t?.id ?? "")))));
  for (const n of i) {
    const t = String(n?.id ?? "");
    t && r.set(t, n)
  }
  return _(Array.from(r.values()))
}
export {
  w as Q, d as a, k as b, b as c, T as d, E as e, m as f, C as g, N as i, U as m, u as p, g as r, _ as s, y as t
};
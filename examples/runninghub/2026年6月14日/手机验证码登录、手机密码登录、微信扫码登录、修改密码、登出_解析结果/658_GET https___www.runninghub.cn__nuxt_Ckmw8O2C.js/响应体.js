import {
  r as e,
  au as t,
  C as r,
  s as i,
  Q as a,
  l,
  g as n,
  j as o,
  bf as u,
  bg as s,
  be as c
} from "./DqA9KkXm.js";
import {
  b as m,
  n as d,
  p as f
} from "./Bghp5nrK.js";
import {
  m as p
} from "./BaGdEepZ.js";
import "./TLk6agWf.js";
import "./CEDp2q9D.js";
import "./BHR9MdH0.js";
import "./2LD7fvJA.js";
import "./D07qmiPM.js";
import "./BLFelhJw.js";
import "./D_9qqm-R.js";
import "./7bobmYlj.js";
import "./APaPEUw_.js";
import "./CqaesaGa.js";
import "./C3MP3XYv.js";
import "./CeukYlQO.js";
import "./C8xskAio.js";
const y = (() => {
    const e = {};
    return Object.entries(c).forEach((([t, r]) => {
      "string" == typeof r && (e[r] = t)
    })), Object.entries(u).forEach((([t, r]) => {
      "string" == typeof r && (e[r] = t)
    })), e
  })(),
  v = e => "string" == typeof e ? e.replace(/_/g, "-").toLowerCase() : "",
  g = e => {
    const t = {};
    return Array.isArray(e) ? (e.forEach((e => {
      e?.paramName && (t[e.paramName] = (e => {
        const t = void 0 !== e?.paramValue ? e.paramValue : void 0,
          r = e?.type;
        if (void 0 !== t) return "boolean" === r ? !0 === t || "true" === t || 1 === t : "int" === r ? Math.round(Number(t ?? 0)) : "float" === r || "slider" === r ? Number(t ?? 0) : t;
        if (!r) return "";
        if ("multipleList" === r) return [];
        if ("aspectRatio" === r || "list" === r || "listSelect" === r || "scale" === r) {
          const t = (Array.isArray(e.optionValue) ? e.optionValue : [])[0];
          return t && "object" == typeof t && !Array.isArray(t) ? t.value ?? "" : t ?? ""
        }
        return "boolean" !== r && ("int" === r || "slider" === r || "float" === r ? 0 : "")
      })(e))
    })), t) : t
  },
  N = new Map,
  C = new Map,
  A = new Map,
  k = async (e, t) => {
    const r = String(e);
    if (A.has(r)) return A.get(r) ?? [];
    try {
      const i = await t({
          skuId: e
        }),
        a = Array.isArray(i) ? i : i?.data ?? [];
      return A.set(r, a), a
    } catch {
      return []
    }
  }, w = "EDIT_ENHANCE";
let b = null,
  E = null;
const S = e => {
    const t = String(e.mappedApiParamKey || e.fieldKey || "").trim() || String(e.fieldKey || ""),
      r = String(e.fieldKey || "").toLowerCase(),
      i = t.toLowerCase();
    let a = String(e.fieldType || "text").toLowerCase();
    "prompt" === r || "prompt" === i ? a = "prompt" : "imageurl" === r || "imageurl" === i || "url" === r || "url" === i ? a = "imageUrl" : "imageurls" === r || "imageurls" === i ? a = "imageUrls" : "videourl" !== r && "videourl" !== i || (a = "videoUrl");
    const l = Array.isArray(e.options) ? e.options.map((e => ({
      value: e.value,
      label: e.label ?? e.value
    }))) : void 0;
    return {
      type: a,
      paramName: t,
      paramValue: e.defaultValue,
      optionValue: l,
      display: !1 !== e.visible,
      required: !0 === e.required,
      title: "string" == typeof e.label ? e.label : void 0
    }
  },
  T = e => {
    const t = Array.isArray(e.fields) ? e.fields : [],
      r = e,
      i = Array.isArray(r.config) ? r.config : t.map(S),
      a = e;
    return {
      skuId: d(f(e) || e.skuId || e.sku_id) ?? void 0,
      modelCode: String(e.code ?? e.bindingId ?? ""),
      modelName: e.name ?? e.skuNameCn ?? "",
      skuNameCn: a.skuNameCn,
      skuNameEn: a.skuNameEn,
      skuNameAi: a.skuNameAi,
      config: i,
      pricing: e.pricing
    }
  },
  h = async e => {
    if (b) return b;
    if (E) return E;
    const t = (async () => {
      try {
        const t = await e({
          categoryIds: [w]
        });
        return b = (e => {
          const t = e,
            r = t?.data && "object" == typeof t.data ? t.data : t,
            i = r?.categories ?? {},
            a = i[w] ?? i.edit_enhance ?? i.Edit_Enhance ?? i.edit_enhance;
          return Array.isArray(a) ? a : []
        })(t), b
      } catch {
        return []
      } finally {
        E = null
      }
    })();
    return E = t, t
  }, j = e => async t => {
    const r = String(t.types?.[0] || "").trim(),
      i = (e => {
        const t = String(e || "").trim();
        if (t) return Object.entries(y).find((([, e]) => e === t))?.[0]
      })(r);
    if (!i) return [];
    const a = (e => {
        const t = [],
          r = e => {
            for (const i of e) i && "object" == typeof i && ("model" === i.type && f(i) && t.push(i), "group" === i.type && Array.isArray(i.children) && r(i.children))
          };
        return r(e), t
      })(await h(e)),
      l = a.filter((e => ((e, t) => {
        const r = String(t || "").toLowerCase(),
          i = y[t],
          a = i ? String(i).toUpperCase() : "",
          l = e,
          n = e => null != e && String(e).trim() ? String(e).trim() : "";
        for (const s of [n(l.toolsType), n(l.tool), n(l.toolType), n(l.editToolKey)])
          if (s && v(s) === r) return !0;
        if (e.type && v(e.type) === r) return !0;
        const o = n(l.code);
        if (o && v(o) === r) return !0;
        if (a && o.toUpperCase() === a) return !0;
        const u = n(l.groupKey);
        return Boolean(u && v(u) === r)
      })(e, i)));
    return [{
      type: r,
      modelList: l.map(T)
    }]
  }, L = d => {
    const {
      tool: f,
      formData: A,
      sourceUrl: w,
      prompt: b
    } = d, E = d.enabled ?? e(!0), {
      getQcModelsApi: S,
      quickCreationFeePreviewApi: T
    } = t(), {
      skuPriceFactorDetail: h
    } = r(), L = j(S), M = h, V = i(null), Q = e([]), U = e(null), O = e({
      coin: 0,
      wallet: 0,
      currency: "CNY"
    }), I = e(!1), D = e(null), x = e(!1), R = e(null), {
      t: _
    } = a(), F = l(), P = {
      standard: "QuickCreateV2.EditToolModelNameStandard",
      lowres: "QuickCreateV2.EditToolModelNameLowRes",
      "low-res": "QuickCreateV2.EditToolModelNameLowRes",
      "low resolution": "QuickCreateV2.EditToolModelNameLowRes",
      highfidelity: "QuickCreateV2.EditToolModelNameHighFidelity",
      "high-fidelity": "QuickCreateV2.EditToolModelNameHighFidelity",
      "high fidelity": "QuickCreateV2.EditToolModelNameHighFidelity",
      digitalart: "QuickCreateV2.EditToolModelNameDigitalArt",
      "digital-art": "QuickCreateV2.EditToolModelNameDigitalArt",
      "digital art": "QuickCreateV2.EditToolModelNameDigitalArt",
      textoptimize: "QuickCreateV2.EditToolModelNameTextOptimize",
      "text-optimize": "QuickCreateV2.EditToolModelNameTextOptimize",
      "text optimization": "QuickCreateV2.EditToolModelNameTextOptimize",
      textrefine: "QuickCreateV2.EditToolModelNameTextOptimize",
      "text refine": "QuickCreateV2.EditToolModelNameTextOptimize",
      "text-refine": "QuickCreateV2.EditToolModelNameTextOptimize",
      cgi: "QuickCreateV2.EditToolModelNameDigitalArt",
      "cg render": "QuickCreateV2.EditToolModelNameDigitalArt"
    }, z = n((() => {
      const e = V.value;
      if (!e) return "";
      const t = F.value,
        r = e.name ?? e.modelName ?? "",
        i = String(r).toLowerCase().replace(/[\s_-]+/g, "");
      for (const [l, n] of Object.entries(P))
        if (l.toLowerCase().replace(/[\s_-]+/g, "") === i) return _(n);
      const a = t ? e.skuNameAi ?? e.skuNameEn ?? e.skuName ?? r : e.skuNameCn ?? e.skuName ?? r;
      return String(a || e.modelCode || "")
    })), K = n((() => V.value?.skuId ?? null)), B = n((() => {
      const e = V.value?.config;
      return Array.isArray(e) ? e : []
    })), H = n((() => g(B.value))), q = e => {
      if (!e) return "";
      const t = B.value.find((t => t?.type === e));
      return t?.paramName ? String(t.paramName) : ""
    }, G = () => {
      const e = A.value && "object" == typeof A.value ? {
          ...A.value
        } : {},
        t = String(f.value || ""),
        r = null != w ? String(w.value ?? "").trim() : "",
        i = Boolean(e.videoUrl && String(e.videoUrl).trim()) || Object.keys(e).some((t => "videourl" === t.toLowerCase() && null != e[t] && "" !== String(e[t]).trim())),
        a = Boolean(e.imageUrl && String(e.imageUrl).trim()) || Array.isArray(e.imageUrls) && e.imageUrls.length > 0 || Object.keys(e).some((t => {
          const r = t.toLowerCase();
          return !("imageurl" !== r && "imageurls" !== r || null == e[t] || "" === String(e[t]).trim() || Array.isArray(e[t]) && 0 === e[t].length)
        }));
      if (t === u.VIDEO_HD && r && !i) {
        const t = q(s.VIDEO_URL) || "videoUrl";
        null != e[t] && "" !== String(e[t]).trim() || (e[t] = r)
      } else if (r && !a && t !== u.VIDEO_HD) {
        const t = q(s.IMAGE_URL),
          i = q(s.IMAGE_URLS);
        t ? e[t] = r : i ? e[i] = [r] : e.imageUrl = r
      }
      const l = q(s.PROMPT);
      if (l) {
        const r = null != b ? String(b.value ?? "").trim() : "";
        !r || null != e[l] && "" !== e[l] ? r || t !== c.IMAGE_ERASE || null != e[l] && "" !== e[l] || (e[l] = "图中被白色蒙版标出的区域（用户用画笔或选框涂抹的部分）需要被擦除，仅根据周围背景自然补全、无缝融合。禁止生成画面中原本不存在的新物体。") : e[l] = r
      }
      return e
    }, J = n((() => {
      const e = U.value;
      return Array.isArray(e) ? e.map((e => e?.fieldKey ? String(e.fieldKey) : "")).filter((e => Boolean(e))) : []
    })), Y = n((() => {
      const e = V.value?.pricing;
      return e && "object" == typeof e ? p(e, R.value) : R.value ? p({
        pricingMode: "adapter"
      }, R.value) : null
    }));
    let W = "",
      X = null,
      Z = 0;
    const $ = async () => {
      const e = K.value,
        t = f.value;
      if (!e || !t || null == U.value) return R.value = null, O.value = {
        coin: 0,
        wallet: 0,
        currency: O.value.currency
      }, I.value = !1, void(D.value = null);
      if (!E.value) return;
      let r;
      try {
        r = m({
          tool: t,
          skuId: e,
          bindingId: V.value?.modelCode,
          params: G()
        })
      } catch {
        return R.value = null, O.value = {
          coin: 0,
          wallet: 0,
          currency: O.value.currency
        }, I.value = !1, void(D.value = null)
      }
      const i = JSON.stringify(r);
      if (i === W) return;
      W = i;
      const a = ++Z;
      x.value = !0;
      try {
        const e = await T(r);
        if (a !== Z) return;
        const t = (e => {
          const t = e?.data ?? e;
          if (!t || "object" != typeof t) return null;
          const r = t;
          return 0 === r.code && null != r.data && "object" == typeof r.data ? r.data : null
        })(e);
        if (R.value = t, !t) return O.value = {
          coin: 0,
          wallet: 0,
          currency: O.value.currency
        }, I.value = !1, void(D.value = null);
        const i = Number(t.requiredRhAmount ?? 0),
          l = Number(t.requiredCashAmount ?? 0),
          n = "USD" === String(t.cashCurrency ?? "").toUpperCase() ? "USD" : "CNY";
        O.value = {
          coin: Number.isFinite(i) ? i : 0,
          wallet: Number.isFinite(l) ? l : 0,
          currency: n
        };
        const {
          freeLimit: o,
          freeLimitCount: u
        } = (e => {
          if (!e || "object" != typeof e) return {
            freeLimit: !1,
            freeLimitCount: null
          };
          const t = e.freeLimitCount ?? e.freeRemaining ?? e.freeTimes ?? e.freeCount ?? e.freeQuotaRemaining,
            r = null != t && "" !== t && Number(t) >= 0 ? Number(t) : null;
          return {
            freeLimit: Boolean(e.freeLimit ?? e.free ?? e.isFree ?? (null != r && r > 0)),
            freeLimitCount: r
          }
        })({
          free: t.free,
          isFree: t.free,
          freeLimit: t.free,
          freeQuotaRemaining: t.freeQuotaRemaining
        });
        I.value = o, D.value = u
      } catch {
        if (a !== Z) return;
        R.value = null, O.value = {
          coin: 0,
          wallet: 0,
          currency: O.value.currency
        }, I.value = !1, D.value = null
      } finally {
        a === Z && (x.value = !1)
      }
    };
    o([f, E], (async ([e, t]) => {
      if (!t || !e) return V.value = null, Q.value = [], U.value = null, R.value = null, O.value = {
        coin: 0,
        wallet: 0,
        currency: O.value.currency
      }, I.value = !1, void(D.value = null);
      V.value = null, Q.value = [], U.value = null, R.value = null, W = "";
      const r = await (async (e, t) => {
        const r = y[e];
        if (!r) return [];
        if (N.has(e)) return N.get(e) ?? [];
        if (C.has(e)) return C.get(e);
        const i = (async () => {
          try {
            const i = await t({
                types: [r]
              }),
              a = Array.isArray(i) ? i : i?.data ?? [],
              l = a.find((t => v(t?.type) === e)) ?? a[0],
              n = (l?.modelList ?? []).map((e => ({
                ...e
              })));
            return N.set(e, n), n
          } catch (i) {
            return []
          } finally {
            C.delete(e)
          }
        })();
        return C.set(e, i), i
      })(e, L);
      if (f.value !== e) return;
      Q.value = r, V.value = r[0] ?? null;
      const i = V.value?.skuId;
      if (!i) return void(U.value = []);
      const a = await k(i, M);
      f.value === e && (U.value = a, await $())
    }), {
      immediate: !0
    }), o((() => {
      const e = J.value,
        t = G(),
        r = 0 === e.length ? "" : JSON.stringify(e.map((e => t[e]))),
        i = null != w ? String(w.value ?? "") : "",
        a = null != b ? String(b.value ?? "") : "";
      return JSON.stringify({
        keysPart: r,
        src: i,
        pr: a
      })
    }), (() => {
      E.value && K.value && null != U.value && (X && clearTimeout(X), X = setTimeout((() => {
        X = null, $()
      }), 200))
    }));
    return {
      currentModel: V,
      modelList: Q,
      modelLabel: z,
      skuId: K,
      modelConfig: B,
      initialParams: H,
      getParamsKeyByType: q,
      priceFactorDetail: U,
      priceFactorFieldKeys: J,
      cost: O,
      freeLimit: I,
      freeLimitCount: D,
      pricing: x,
      feePreviewPricing: Y,
      refreshPrice: async () => {
        X && (clearTimeout(X), X = null), W = "", await $()
      },
      selectModel: async e => {
        const t = Q.value.find((t => t.modelCode === e));
        if (!t || t === V.value) return;
        V.value = t, U.value = null, R.value = null, W = "";
        const r = t.skuId;
        if (!r) return void(U.value = []);
        const i = await k(r, M);
        U.value = i, await $()
      }
    }
  };
export {
  L as useQcEditToolPricing
};
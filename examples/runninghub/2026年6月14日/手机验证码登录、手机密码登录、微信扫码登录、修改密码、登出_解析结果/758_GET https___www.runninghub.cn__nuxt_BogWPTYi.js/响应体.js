import {
  ai as e,
  A as a
} from "./DqA9KkXm.js";
const t = "qcRegenerateTaskId",
  r = "qcPrefillOutputId",
  n = "apiRegenerateParamsKey",
  o = e => {
    const a = e?.taskId ?? e?.task_id;
    return null == a || "" === a ? "" : String(a).trim()
  },
  s = e => String(e?.taskCategoryCode || e?.taskCategory || e?.taskTypeCode || e?.sourceTypeCode || e?.taskType || "").toUpperCase(),
  i = new Set(["FAST_WEBAPP_V2"]),
  u = new Set(["FAST_CREATE", "FAST_WEBAPP_V2"]),
  p = new Set(["SKU_INNER_API", "SKU_EXTERNAL_API"]),
  l = new Set(["WEBAPP", "WEBAPP_API", "SKU_WEBAPP_API"]),
  d = new Set(["WORKFLOW", "WORKFLOW_API", "SKU_WORKFLOW_API"]),
  w = e => {
    const a = e?.skuId ?? e?.sku_id ?? e?.apiSkuId ?? e?.apiSkuID;
    return null == a || "" === a ? "" : String(a).trim()
  },
  c = "rh_api_regenerate_params_",
  f = e => !(!e || "object" != typeof e || Array.isArray(e)) && Object.keys(e).length > 0,
  S = e => {
    const a = (e => {
      const a = e?.data?.data ?? e?.data ?? e;
      if (null == a || "" === a) return null;
      if ("string" != typeof a) return a;
      try {
        return JSON.parse(a)
      } catch {
        return null
      }
    })(e);
    if ("undefined" == typeof window || !f(a)) return "";
    const t = `${Date.now()}_${Math.random().toString(36).slice(2)}`;
    return window.localStorage.setItem(`${c}${t}`, JSON.stringify({
      expiresAt: Date.now() + 6e5,
      params: a
    })), t
  },
  I = e => {
    if ("undefined" == typeof window || !e) return null;
    const a = `${c}${e}`,
      t = window.localStorage.getItem(a);
    if (window.localStorage.removeItem(a), !t) return null;
    try {
      const e = JSON.parse(t);
      return e?.expiresAt && Number(e.expiresAt) < Date.now() ? null : f(e?.params) ? e.params : null
    } catch (r) {
      return console.warn("read api sku regenerate params failed", r), null
    }
  },
  A = e => {
    switch (e) {
      case "SKU_INNER_API":
      case "SKU_EXTERNAL_API":
        return {
          apiType: a.STANDARD_SKU
        };
      case "SKU_WEBAPP_API":
        return {
          apiType: a.WEBAPP_SKU
        };
      case "SKU_WORKFLOW_API":
        return {
          apiType: a.WORKFLOW_SKU
        };
      default:
        return {}
    }
  },
  y = e => i.has((e => String(e?.taskType ?? "").trim().toUpperCase())(e)) && Boolean(o(e)),
  _ = e => u.has(s(e)) && Boolean(o(e)),
  m = a => a?.creationType === e.MODEL_ECOLOGY && Boolean(a?.fastTemplateCode),
  k = e => !m(e) && Boolean(e?.fastTemplateCode),
  T = e => Boolean(e?.webappId),
  P = e => !e?.webappId && Boolean(e?.workflowId),
  C = e => p.has(s(e)) && Boolean(w(e)),
  g = e => l.has(s(e)) && Boolean(e?.webappId) && Boolean(o(e)),
  O = e => d.has(s(e)) && Boolean(e?.workflowId) && Boolean(o(e)),
  B = e => "SUCCESS" === String(e?.taskStatus || "").toUpperCase(),
  h = e => y(e) || m(e) || k(e) || T(e) || P(e),
  E = e => _(e) || C(e) || B(e) && (g(e) || O(e)),
  K = async (e, a) => {
    const t = a ? await a(e) : (e => e?.id ?? e?.outputId ?? e?.outputList?.[0]?.id ?? "")(e),
      r = t?.data?.data ?? t?.data ?? t;
    return null == r || "" === r ? "" : r
  }, W = async (e, a, i, u = {}) => {
    const p = u.openBlankFirst && "undefined" != typeof window ? window.open("", "_blank") : null,
      l = e => ((e, a) => {
        "undefined" != typeof window && (a ? a.location.href = e : setTimeout((() => window.open(e, "_blank"))))
      })(e, p),
      d = () => p?.close(),
      c = async () => {
        await (u.onSuccess?.())
      };
    try {
      if (u.useBillAndTaskQuickCreateTypes ? _(e) : y(e)) {
        if (!0 === u.prefillQuickCreateV2) {
          const t = await K(e, u.getOutputId);
          return t ? (l(a.resolve({
            name: "quickCreate",
            query: {
              [r]: t
            }
          }).href), await c(), !0) : (d(), await (u.onNoOutput?.()), !1)
        }
        const n = o(e);
        return !!n && (l(a.resolve({
          name: "quickCreate",
          query: {
            [t]: n
          }
        }).href), await c(), !0)
      }
      if (u.supportApiSku && C(e)) {
        const t = w(e),
          r = u.getApiSkuRequestParams ? await u.getApiSkuRequestParams(e) : null,
          o = S(r);
        return l(a.resolve({
          name: "apiDetail",
          params: {
            id: t
          },
          query: {
            ...A(s(e)),
            ...o ? {
              [n]: o
            } : {}
          }
        }).href), await c(), !0
      }
      const p = await K(e, u.getOutputId);
      if (m(e)) return l(a.resolve({
        name: "modelCology",
        query: {
          outputId: p,
          fastTemplateCode: e?.fastTemplateCode,
          webappId: e?.webappId
        }
      }).href), await c(), !0;
      if (k(e)) return l(a.resolve({
        name: "quickCreate",
        query: {
          outputId: p,
          fastTemplateCode: e?.fastTemplateCode,
          webappId: e?.webappId
        }
      }).href), await c(), !0;
      const f = u.useBillAndTaskQuickCreateTypes ? g(e) : T(e),
        I = u.useBillAndTaskQuickCreateTypes ? O(e) : P(e);
      if (f) {
        if (!p) return d(), await (u.onNoOutput?.()), !1;
        return l(a.resolve({
          name: "aiDetail",
          params: {
            webappId: e?.webappId
          },
          query: {
            outputId: p
          }
        }).href), await c(), !0
      }
      if (I) {
        if (!p) return d(), await (u.onNoOutput?.()), !1;
        const {
          id: e
        } = await i({
          outputId: p
        });
        return e ? (l(`/workflow/${e}`), await c(), !0) : (d(), await (u.onFailed?.()), !1)
      }
      return d(), !1
    } catch (f) {
      throw d(), f
    }
  };
export {
  n as A, r as Q, E as a, t as b, h as c, s as g, B as i, W as o, w as p, I as r
};
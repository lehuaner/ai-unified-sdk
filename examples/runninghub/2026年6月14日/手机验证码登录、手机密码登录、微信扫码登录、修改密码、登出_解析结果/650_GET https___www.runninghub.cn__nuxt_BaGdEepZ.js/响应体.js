import "./DqA9KkXm.js";
import "./CqaesaGa.js";
import {
  p as e
} from "./C3MP3XYv.js";
const i = e => ({
  errorMessage: e.errorMessage,
  passed: e.passed,
  free: e.free,
  settlementMode: e.settlementMode,
  requiredRhAmount: e.requiredRhAmount,
  requiredCashAmount: e.requiredCashAmount,
  originalRhAmount: e.originalRhAmount,
  originalCashAmount: e.originalCashAmount,
  discountPercent: e.discountPercent,
  freeQuotaRemaining: e.freeQuotaRemaining,
  insufficientType: e.insufficientType,
  userRhBalance: e.userRhBalance,
  userCashBalance: e.userCashBalance,
  cashCurrency: e.cashCurrency
});

function r(i, r) {
  const t = e(i);
  if (!t.isValid()) return "";
  return /^zh/i.test(String(r || "")) ? t.locale("zh-cn").format("M月D日") : t.locale("en").format("MMM D")
}

function t(i) {
  const r = e(i);
  return r.isValid() ? r.format("MM.DD") : ""
}

function n(e) {
  if (null == e) return "";
  const i = String(e).trim(),
    r = i.match(/^(\d+)/);
  return r ? r[1] : i
}

function o(e, i) {
  const r = e?.rules;
  if (!Array.isArray(r) || !r.length) return null;
  const t = r.find((e => e?.params && function(e, i) {
    const r = Object.keys(e);
    return !!r.length && r.every((r => {
      const t = e[r],
        o = i[r];
      return null != o && "" !== o && (t === o || String(t) === String(o) || "" !== n(t) && n(t) === n(o))
    }))
  }(e.params, i)));
  return t ? {
    rhAmount: Number(t.rhAmount ?? 0),
    cashAmount: Number(t.cashAmount ?? 0)
  } : null
}

function l(e, i) {
  if (!e || "object" != typeof e) return e;
  const r = e.feePreviewCommitted,
    t = r ?? i;
  return "adapter" === e.pricingMode ? {
    ...e,
    feePreviewLive: t
  } : r && "object" == typeof r ? {
    ...e,
    pricingMode: "adapter",
    feePreviewLive: r
  } : i && "object" == typeof i ? {
    ...e,
    pricingMode: "adapter",
    feePreviewLive: i
  } : e
}

function a(e, n, l, u) {
  if (!e || "object" != typeof e) return null;
  if ("adapter" !== e.pricingMode && !e.feePreviewCommitted && !e.feePreviewLive && (e => !(!e || "object" != typeof e) && [e.errorMessage, e.passed, e.free, e.settlementMode, e.requiredRhAmount, e.requiredCashAmount, e.originalRhAmount, e.originalCashAmount, e.freeQuotaRemaining, e.cashCurrency].some((e => null != e && "" !== String(e).trim?.())))(e)) return a({
    ...e,
    pricingMode: "adapter",
    feePreviewLive: i(e)
  }, n, l, u);
  if ("adapter" !== e.pricingMode && e.feePreviewCommitted && "object" == typeof e.feePreviewCommitted) {
    const {
      feePreviewCommitted: i,
      ...r
    } = e;
    return a({
      ...r,
      pricingMode: "adapter",
      feePreviewLive: i
    }, n, l, u)
  }
  if ("adapter" === e.pricingMode) {
    const i = e.feePreviewCommitted ?? e.feePreviewLive;
    if (!i || "object" != typeof i) return null;
    const r = null != i.errorMessage ? String(i.errorMessage).trim() : "";
    if (!1 === i.passed) {
      if (r) return {
        pillMode: "priced",
        coin: 0,
        wallet: 0,
        showStrike: !1,
        remainingBadge: null,
        limitTimeText: "",
        feePreviewError: r
      };
      const t = Number(i.discountPercent ?? 100),
        n = String(i.settlementMode ?? e.settlementMode ?? "rh_only");
      let o = Number(i.requiredRhAmount ?? 0),
        l = Number(i.requiredCashAmount ?? 0);
      const a = Number(i.originalRhAmount ?? 0),
        u = Number(i.originalCashAmount ?? 0),
        m = t < 100 && t > 0;
      "rh_only" === n ? l = 0 : "cash_only" === n && (o = 0);
      return {
        pillMode: "priced",
        coin: o,
        wallet: l,
        coinOriginal: m && "cash_only" !== n ? a : void 0,
        walletOriginal: m && "rh_only" !== n ? u : void 0,
        showStrike: m,
        remainingBadge: null,
        limitTimeText: "",
        discountBadgePercent: m ? t : null
      }
    }
    const t = Number(i.discountPercent ?? 100),
      n = String(i.settlementMode ?? e.settlementMode ?? "rh_only"),
      o = i.freeQuotaRemaining,
      l = Number(o),
      a = null != o && "" !== String(o).trim() && Number.isFinite(l),
      u = a ? l : NaN,
      m = Number.isFinite(u) && u > 0,
      s = String(e.promoType ?? "").trim().toLowerCase() || "none";
    if (m && ("free_quota" === s || !0 === i.free || a && "none" === s && Number(i.requiredRhAmount ?? 0) <= 0 && Number(i.requiredCashAmount ?? 0) <= 0)) return {
      pillMode: "free_quota_pill",
      pillTextKey: "limit_free_generate",
      coin: 0,
      wallet: 0,
      showStrike: !1,
      remainingBadge: u,
      limitTimeText: ""
    };
    if (!0 === i.free && !(a && l <= 0)) return {
      pillMode: "free",
      pillTextKey: "free",
      coin: 0,
      wallet: 0,
      showStrike: !1,
      remainingBadge: null,
      limitTimeText: ""
    };
    let c = Number(i.requiredRhAmount ?? 0),
      d = Number(i.requiredCashAmount ?? 0);
    const f = Number(i.originalRhAmount ?? 0),
      g = Number(i.originalCashAmount ?? 0),
      h = t < 100 && t > 0;
    "rh_only" === n ? d = 0 : "cash_only" === n && (c = 0);
    return {
      pillMode: "priced",
      coin: c,
      wallet: d,
      coinOriginal: h && "cash_only" !== n ? f : void 0,
      walletOriginal: h && "rh_only" !== n ? g : void 0,
      showStrike: h,
      remainingBadge: null,
      limitTimeText: "",
      discountBadgePercent: h ? t : null
    }
  }
  "discount" !== e.promoType && (e.discountPercent = 100);
  const m = String(e.promoType ?? "").trim().toLowerCase() || "none",
    s = Number(e.discountPercent ?? 100),
    c = String(e.settlementMode ?? "rh_only");
  let d = 0,
    f = 0;
  if ("flat" === e.pricingMode && e.flatPrice) d = Number(e.flatPrice.rhAmount ?? 0), f = Number(e.flatPrice.cashAmount ?? 0);
  else {
    if ("by_param" !== e.pricingMode) return null;
    {
      const i = o(e.dimensionPricing ?? void 0, n);
      if (i) d = i.rhAmount, f = i.cashAmount;
      else {
        const i = e.dimensionPricing?.rules?.[0];
        d = Number(i?.rhAmount ?? 0), f = Number(i?.cashAmount ?? 0)
      }
    }
  }
  const g = new Set((e.dimensionPricing?.dimensions ?? []).map((e => e.fieldKey)).filter(Boolean)),
    h = g.has("count") || g.has("number"),
    p = Math.max(1, Number(l) || 1);
  let y = d,
    M = f;
  ("flat" === e.pricingMode && p > 1 || "by_param" === e.pricingMode && p > 1 && !h) && (y *= p, M *= p);
  const _ = s / 100,
    b = Math.round(y * _ * 1e6) / 1e6,
    w = Math.round(M * _ * 1e6) / 1e6,
    T = e.freeRemaining,
    A = Number(T),
    v = null != T && "" !== String(T).trim() && Number.isFinite(A),
    N = v ? A : NaN,
    P = Number.isFinite(N) && N > 0,
    S = String(e.timeFreeText ?? e.promoEndTimeText ?? "").trim(),
    C = function(e, i) {
      const t = e.free_time_start ?? e.freeTimeStart,
        n = e.free_time_end ?? e.freeTimeEnd,
        o = r(t, i),
        l = r(n, i);
      if (o && l) return `${o}${/^zh/i.test(String(i||""))?"—":" – "}${l}`;
      return o || l || ""
    }(e, String(u ?? "")),
    R = function(e) {
      if (!e || "object" != typeof e) return "";
      const i = e.free_time_start ?? e.freeTimeStart,
        r = e.free_time_end ?? e.freeTimeEnd,
        n = t(i),
        o = t(r);
      return n && o ? `${n}-${o}` : n || o || ""
    }(e);
  if (P && ("free_quota" === m || !0 === e.isFree || v && "none" === m && b <= 0 && w <= 0)) return {
    pillMode: "free_quota_pill",
    pillTextKey: "limit_free_generate",
    coin: 0,
    wallet: 0,
    showStrike: !1,
    remainingBadge: N,
    limitTimeText: ""
  };
  if (!0 === e.isTimeFree && !P && ("free_period" === m || "none" === m && !0 !== e.isFree)) return {
    pillMode: "time_free",
    pillTextKey: "time_free",
    coin: 0,
    wallet: 0,
    showStrike: !1,
    remainingBadge: null,
    limitTimeText: S,
    ...C ? {
      timeFreeDateRange: C
    } : {},
    ...R ? {
      timeFreeRangeCompact: R
    } : {}
  };
  if (!0 === e.isFree && !(v && A <= 0)) return {
    pillMode: "free",
    pillTextKey: "free",
    coin: 0,
    wallet: 0,
    showStrike: !1,
    remainingBadge: null,
    limitTimeText: ""
  };
  let x = b,
    B = w;
  "rh_only" === c ? B = 0 : "cash_only" === c && (x = 0);
  const q = s < 100 && s > 0;
  return {
    pillMode: "priced",
    coin: x,
    wallet: B,
    coinOriginal: "cash_only" === c ? void 0 : q ? y : void 0,
    walletOriginal: "rh_only" === c ? void 0 : q && "rh_only" !== c ? M : void 0,
    showStrike: q,
    remainingBadge: null,
    limitTimeText: "",
    discountBadgePercent: q ? s : null
  }
}
export {
  a as c, l as m
};
import {
  Q as e,
  a$ as t
} from "./DqA9KkXm.js";
const n = ["WEBAPP_API", "WORKFLOW_API", "SKU_INNER_API", "SKU_EXTERNAL_API", "SKU_WEBAPP_API", "SKU_WORKFLOW_API"],
  o = {
    API_WEBAPP_GROUP: ["WEBAPP_API", "SKU_WEBAPP_API"],
    API_WORKFLOW_GROUP: ["WORKFLOW_API", "SKU_WORKFLOW_API"],
    API_MODEL_GROUP: ["SKU_EXTERNAL_API", "SKU_INNER_API"]
  },
  r = ["WORKFLOW", "WEBAPP", "FAST_CREATE", "FAST_WEBAPP", "FAST_WEBAPP_V2", "MODEL_CREATE", "MODEL_TRAIN", "LORA_TRAINING", "RHTV", "RHSTORY", "API", ...n];

function i() {
  const {
    t: i
  } = e(), u = e => Number(e || 0).toFixed(3);

  function a(e) {
    return Number(e?.moneyAmount ?? e?.finalMoneyAmount ?? e?.amount ?? 0)
  }

  function s(e) {
    return Number(e?.originMoneyAmount ?? e?.originalMoneyAmount ?? e?.moneyOriginalAmount ?? e?.moneyAmount ?? 0)
  }

  function c(e) {
    const t = Number(e?.moneyDiscount ?? e?.discount ?? e?.discountRate ?? e?.discountRatio);
    if (Number.isFinite(t) && t > 0 && t < 1) return t;
    const n = s(e),
      o = a(e);
    return n > 0 && o >= 0 && o <= n ? Number((o / n).toFixed(2)) : null
  }

  function l(e) {
    return e?.userId ?? "-"
  }

  function A(e) {
    const t = e?.teamId;
    return null != t && "" !== t && "0" !== String(t)
  }

  function m(e) {
    return A(e) ? "团队" : "个人"
  }

  function T(e) {
    return e?.taskCategoryCode || e?.taskCategory || e?.sourceTypeCode || e?.taskTypeCode || e?.taskType || e?.sourceType || ""
  }

  function g(e) {
    if (!e) return "";
    const t = "CANVAS" === String(e).toUpperCase() ? "RHTV" : String(e).toUpperCase();
    if (r.includes(t)) {
      const e = `BillAndTaskPage.Detail.Source.${t}`,
        n = i(e);
      if (n !== e) return n
    }
    return ""
  }

  function d(e) {
    const t = e?.taskCategoryDisplay || e?.taskCategory || e?.sourceType || e?.taskType || "";
    console.log("000000000000000", t);
    const n = g(t);
    return n || (t || (g(T(e)) || "-"))
  }

  function f(e) {
    return e?.apiSubType || e?.apiName || ""
  }
  return {
    apiSourceValues: n,
    apiSourceGroups: o,
    formatTime: e => e ? t(e).format("YYYY-MM-DD HH:mm:ss") : "-",
    formatNumber: e => Number(e || 0).toLocaleString("zh-CN"),
    formatAmount: u,
    formatDuration: e => {
      const t = Number(e) || 0,
        n = Math.floor(t / 3600),
        o = Math.floor(t % 3600 / 60),
        r = t % 60,
        i = e => String(e).padStart(2, "0");
      return `${i(n)}:${i(o)}:${i(r)}`
    },
    formatTaskDuration: e => {
      const t = Number(e) || 0,
        n = Math.floor(t / 3600),
        o = Math.floor(t % 3600 / 60),
        r = t % 60,
        i = e => String(e).padStart(2, "0");
      return n > 0 ? `${i(n)}:${i(o)}:${i(r)}` : `${i(o)}:${i(r)}`
    },
    getBillingDuration: function(e) {
      if (!e?.lastUpdateTime || !e?.taskStartTime) return 0;
      const n = t(e.lastUpdateTime).diff(t(e.taskStartTime), "second");
      return Number.isFinite(n) && n > 0 ? n : 0
    },
    getTaskDisplayName: function(e) {
      return console.log("record", e), "FAST_CREATE" === e?.taskCategory || "FAST_WEBAPP_V2" === e?.taskTypeCode || "FAST_WEBAPP_V2" === e?.taskType ? e?.skuName ?? e?.skuNameCn ?? e?.taskName ?? "-" : e?.taskName ?? "-"
    },
    getTaskStatusText: function(e) {
      if (!e) return "-";
      const t = `BillAndTaskPage.Detail.Status.${"CANCELLED"===e?"CANCEL":e}`,
        n = i(t);
      return n === t ? e : n
    },
    statusClass: function(e) {
      const t = (e || "").toLowerCase();
      return "success" === t ? "is-success" : "running" === t || "queued" === t ? "is-running" : "cancel" === t || "cancelled" === t ? "is-cancel" : "is-failed"
    },
    getFinalCoin: function(e) {
      return Number(e?.coinAmount ?? e?.finalCoinAmount ?? 0)
    },
    getOriginCoin: function(e) {
      return Number(e?.originCoinAmount ?? e?.originalCoinAmount ?? e?.coinOriginalAmount ?? e?.coinAmount ?? 0)
    },
    getFinalAmount: a,
    getOriginAmount: s,
    shouldShowOrigin: function(e, t) {
      return Number(e) > Number(t)
    },
    getDiscountText: function(e) {
      const t = e?.moneyDiscount ?? e?.discount ?? e?.discountRate ?? e?.discountRatio;
      if (null == t || "" === t) return "";
      const n = Number(t);
      return !Number.isFinite(n) || n <= 0 || n >= 1 ? "" : "" + Math.round(10 * n) / 10
    },
    getDiscountRate: c,
    getDiscountRateText: function(e) {
      const t = c(e);
      return null === t ? "-" : t.toFixed(2)
    },
    getDiscountAmount: function(e) {
      const t = e?.moneyDiscountAmount ?? e?.discountAmount;
      if (null != t && "" !== t) {
        const e = Number(t);
        return Number.isFinite(e) && e > 0 ? e : 0
      }
      const n = s(e) - a(e);
      return n > 0 ? n : 0
    },
    getAccountName: function(e) {
      return `${l(e)} ${m(e)}`
    },
    getAccountUserId: l,
    isTeamAccount: A,
    getAccountTypeText: m,
    getSourceCode: T,
    getSourceDisplayName: d,
    getSourceSubText: f,
    getSourceText: function(e) {
      const t = d(e),
        n = f(e);
      return [t, n && n !== t ? n : ""].filter(Boolean).join(" / ") || "-"
    },
    getSourceLabelByCode: g,
    getCallMethodText: function(e) {
      return e?.callTypeDisplay || e?.apiName || "-"
    },
    getKeyTypeText: function(e) {
      const t = Number(e?.apiKeyType);
      if (!Number.isFinite(t)) return "-";
      switch (t) {
        case 1:
          return i("BillAndTaskPage.Detail.KeyType.Personal");
        case 2:
          return i("BillAndTaskPage.Detail.KeyType.Shared");
        case 3:
          return i("BillAndTaskPage.Detail.KeyType.Exclusive");
        case 4:
          return i("CallRecord.ApiKeyType4");
        default:
          return i("BillAndTaskPage.Detail.KeyType.None")
      }
    },
    getModeText: function(e) {
      const t = e?.realInstanceType;
      if (!t) return "-";
      const n = String(t).toUpperCase();
      return n.includes("LITE") ? i("BillAndTaskPage.Detail.Mode.Lite") : n.includes("PLUS") ? i("BillAndTaskPage.Detail.Mode.Plus") : n.includes("STANDARD") ? i("BillAndTaskPage.Detail.Mode.Standard") : t
    },
    getResultText: function(e) {
      const t = (e?.taskStatus || "").toString().toUpperCase();
      return "SUCCESS" === t ? i("BillAndTaskPage.Detail.Result.Success") : "FAILED" === t ? e?.errorType ? `${i("BillAndTaskPage.Detail.Result.Failed")} · ${e.errorType}` : i("BillAndTaskPage.Detail.Result.Failed") : "CANCEL" === t || "CANCELLED" === t ? i("BillAndTaskPage.Detail.Result.Cancel") : "RUNNING" === t || "QUEUED" === t || "READY" === t ? i("BillAndTaskPage.Detail.Result.Pending") : "-"
    },
    resultClass: function(e) {
      const t = (e?.taskStatus || "").toString().toUpperCase();
      return "SUCCESS" === t ? "is-success" : "FAILED" === t ? "is-failed" : "CANCEL" === t || "CANCELLED" === t ? "is-cancel" : "is-running"
    },
    getBalanceText: function(e) {
      const t = e?.balance ?? e?.remainAmount ?? e?.afterBalance;
      if (null == t || "" === t) return "-";
      const n = Number(t);
      return Number.isFinite(n) ? u(n) : "-"
    }
  }
}
export {
  i as u
};
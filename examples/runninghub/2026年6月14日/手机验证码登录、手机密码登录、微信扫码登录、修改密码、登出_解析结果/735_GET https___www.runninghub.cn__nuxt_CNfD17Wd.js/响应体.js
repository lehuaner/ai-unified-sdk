import {
  u as a,
  a6 as t,
  Q as e,
  r as l,
  g as s,
  a$ as i,
  I as n,
  e as o,
  o as r,
  K as u,
  Y as p,
  aq as d,
  $ as c,
  a0 as k,
  ap as T,
  Z as g,
  an as x,
  a1 as v,
  a2 as f,
  aE as m,
  h as D,
  R as E,
  ar as y,
  V as B,
  O as b
} from "./DqA9KkXm.js";
import {
  u as A
} from "./Bi5mVVs-.js";
import {
  S as P
} from "./D2thPz91.js";
import {
  _ as $,
  a as C
} from "./BoxCd-2L.js";

function S() {
  const {
    $Service: t
  } = a(), e = t;
  return {
    billingSummary: function(a) {
      return e.post("/api/billing/usage/summary", a)
    },
    billingDailyTrend: function(a) {
      return e.post("/api/billing/usage/dailyTrend", a)
    },
    billingTopSources: function(a) {
      return e.post("/api/billing/usage/topSources", a)
    },
    billingTopApiKeys: function(a) {
      return e.post("/api/billing/usage/topApiKeys", a)
    },
    billingTopTasks: function(a) {
      return e.post("/api/billing/usage/topTasks", a)
    },
    billingTopApis: function(a) {
      return e.post("/api/billing/usage/topApis", a)
    },
    billingUsageByUser: function(a) {
      return e.post("/api/billing/usage/byUser", a)
    },
    createBillingDetailExport: function(a) {
      return e.post("/api/billing/usage/export/create", a)
    },
    billingDetailExportTasks: function(a = {}) {
      return e.post("/api/billing/usage/export/page", a)
    },
    deleteBillingDetailExport: function(a) {
      return e.post("/api/billing/usage/export/delete", a)
    },
    getOutputIdByTaskId: function(a) {
      return e.post("/api/output/firstOutputIdByTaskId", a)
    }
  }
}
const w = {
    key: 0,
    class: "export-task-badge"
  },
  N = {
    class: "export-task-panel"
  },
  _ = {
    class: "export-task-panel-header"
  },
  h = {
    class: "export-task-panel-title"
  },
  I = {
    class: "export-task-panel-tip"
  },
  R = {
    class: "export-task-panel-actions"
  },
  U = {
    key: 0,
    class: "export-task-list"
  },
  F = ["disabled", "title", "onClick"],
  O = {
    key: 0,
    class: "export-task-delete-spinner"
  },
  K = {
    key: 1,
    class: "export-task-delete-icon",
    viewBox: "0 0 16 16",
    "aria-hidden": "true"
  },
  L = {
    class: "export-task-main"
  },
  j = {
    class: "export-task-name"
  },
  z = {
    class: "export-task-meta"
  },
  Z = {
    key: 0,
    class: "export-task-error"
  },
  G = {
    class: "export-task-action"
  },
  H = {
    key: 1,
    class: "export-task-empty"
  },
  M = {
    class: "billing-export-modal"
  },
  V = {
    class: "export-field"
  },
  X = {
    class: "export-label"
  },
  q = {
    class: "export-value"
  },
  Q = {
    class: "export-field"
  },
  W = {
    class: "export-label"
  },
  Y = {
    class: "export-filter-summary"
  },
  J = {
    class: "export-field"
  },
  aa = {
    class: "export-label"
  },
  ta = b(t({
    __name: "BillingExportPanel",
    props: {
      filters: {},
      total: {},
      summary: {},
      buildExportParams: {
        type: Function
      }
    },
    setup(a, {
      expose: t
    }) {
      const b = a;
      t({
        openExportModal: function() {
          pa.value = !0
        }
      });
      const {
        t: ta
      } = e(), {
        createBillingDetailExport: ea,
        billingDetailExportTasks: la,
        deleteBillingDetailExport: sa
      } = S(), {
        formatTime: ia,
        formatNumber: na
      } = A(), oa = l(!1), ra = l(!1), ua = l([]), pa = l(!1), da = l(!1), ca = l(null), ka = l(null);
      let Ta = null;
      const ga = new Set(["SUCCESS", "EXPIRED", "FAILED"]),
        xa = s((() => i(b.filters.endDate).diff(i(b.filters.startDate), "day") + 1)),
        va = s((() => xa.value > 0 && xa.value <= 31)),
        fa = s((() => va.value && b.total > 0)),
        ma = s((() => va.value ? ta("BillAndTaskPage.Detail.ExportTask.RangeValid") : ta("BillAndTaskPage.Detail.ExportTask.RangeInvalid"))),
        Da = s((() => {
          const a = xa.value;
          return `${b.filters.startDate} ${ta("BillAndTaskPage.Detail.ExportTask.To")} ${b.filters.endDate} (${a} ${ta("BillAndTaskPage.Detail.ExportTask.Days")})`
        })),
        Ea = s((() => ua.value.filter((a => "PENDING" === a.status || "RUNNING" === a.status)).length));
      async function ya() {
        if (fa.value) {
          da.value = !0;
          try {
            const a = await ea(b.buildExportParams());
            E.success(ta("BillAndTaskPage.Detail.ExportTask.Created", {
              total: na(a?.totalCount || 0)
            })), pa.value = !1, oa.value || (oa.value = !0, Pa()), await Ca(), Sa()
          } finally {
            da.value = !1
          }
        }
      }
      async function Ba() {
        oa.value ? ba() : (oa.value = !0, Pa(), await Ca(), Sa())
      }

      function ba() {
        oa.value = !1, $a(), wa()
      }

      function Aa(a) {
        const t = a.target;
        t && ka.value && (ka.value.contains(t) || ba())
      }

      function Pa() {
        document.addEventListener("mousedown", Aa)
      }

      function $a() {
        document.removeEventListener("mousedown", Aa)
      }
      async function Ca() {
        ra.value = !0;
        try {
          const a = await la({
            current: 1,
            size: 20
          });
          ua.value = a?.records || [], Na() || wa()
        } finally {
          ra.value = !1
        }
      }

      function Sa() {
        wa(), Na() && (Ta = setTimeout((async () => {
          await Ca(), Sa()
        }), 5e3))
      }

      function wa() {
        Ta && (clearTimeout(Ta), Ta = null)
      }

      function Na() {
        return ua.value.some((a => "PENDING" === a.status || "RUNNING" === a.status))
      }

      function _a(a) {
        return ga.has(String(a || "").toUpperCase())
      }

      function ha(a) {
        const t = a || "UNKNOWN",
          e = `BillAndTaskPage.Detail.ExportTask.Status.${t}`,
          l = ta(e);
        return l === e ? t : l
      }

      function Ia(a) {
        const t = String(a || "").toLowerCase();
        return "failed" === t || "expired" === t ? `is-${t}` : ""
      }

      function Ra(a) {
        const t = String(a || "").toUpperCase();
        return "FAILED" === t || "EXPIRED" === t
      }
      return n((() => {
        wa(), $a()
      })), (a, t) => {
        const e = T,
          l = y,
          s = P,
          i = C,
          n = $,
          b = m;
        return r(), o("div", null, [u("div", {
          ref_key: "dockRef",
          ref: ka,
          class: d(["export-task-dock", {
            "is-open": oa.value
          }])
        }, [u("button", {
          class: "export-task-toggle",
          type: "button",
          onClick: Ba
        }, [u("span", null, k(a.$t("BillAndTaskPage.Detail.ExportTask.Tasks")), 1), Ea.value ? (r(), o("span", w, k(Ea.value), 1)) : c("", !0)]), u("div", N, [u("div", _, [u("div", null, [u("div", h, k(a.$t("BillAndTaskPage.Detail.ExportTask.TaskCenterTitle")), 1), u("div", I, k(a.$t("BillAndTaskPage.Detail.ExportTask.TaskCenterTip")), 1)]), u("div", R, [p(e, {
          size: "small",
          loading: ra.value,
          onClick: Ca
        }, {
          default: g((() => [x(k(a.$t("BillAndTaskPage.Detail.ExportTask.Refresh")), 1)])),
          _: 1
        }, 8, ["loading"]), p(e, {
          size: "small",
          onClick: ba
        }, {
          default: g((() => t[1] || (t[1] = [x("×")]))),
          _: 1
        })])]), p(s, {
          spinning: ra.value
        }, {
          default: g((() => [ua.value.length ? (r(), o("div", U, [(r(!0), o(v, null, f(ua.value, (s => (r(), o("div", {
            key: String(s.id),
            class: d(["export-task-item", Ia(s.status)])
          }, [_a(s.status) ? (r(), o("button", {
            key: 0,
            class: "export-task-delete-mark",
            type: "button",
            disabled: ca.value === s.id,
            title: a.$t("BillAndTaskPage.Detail.ExportTask.Delete"),
            onClick: a => function(a) {
              a.id && _a(a.status) && m.confirm({
                title: ta("BillAndTaskPage.Detail.ExportTask.DeleteConfirmTitle"),
                content: ta("BillAndTaskPage.Detail.ExportTask.DeleteConfirmContent", {
                  fileName: a.fileName || ta("BillAndTaskPage.Detail.ExportTask.DefaultFileName")
                }),
                okText: ta("BillAndTaskPage.Detail.ExportTask.Delete"),
                cancelText: ta("BillAndTaskPage.Detail.ExportTask.Cancel"),
                async onOk() {
                  ca.value = a.id;
                  try {
                    await sa({
                      taskId: a.id
                    }), E.success(ta("BillAndTaskPage.Detail.ExportTask.DeleteSuccess")), await Ca(), Sa()
                  } catch (t) {
                    console.error("delete export task error", t), E.error(ta("BillAndTaskPage.Detail.ExportTask.DeleteFailed"))
                  } finally {
                    ca.value = null
                  }
                }
              })
            }(s)
          }, [ca.value === s.id ? (r(), o("span", O)) : (r(), o("svg", K, t[2] || (t[2] = [u("path", {
            d: "M6.2 2.6h3.6l.5 1.2h3v1.4H2.7V3.8h3l.5-1.2Z"
          }, null, -1), u("path", {
            d: "M4.2 6h7.6l-.5 7.1c0 .6-.5 1-1.1 1H5.8c-.6 0-1.1-.4-1.1-1L4.2 6Zm2.1 1.3.2 5h1.1l-.2-5H6.3Zm2.3 0-.2 5h1.1l.2-5H8.6Z"
          }, null, -1)])))], 8, F)) : c("", !0), u("div", L, [p(l, {
            title: s.fileName || a.$t("BillAndTaskPage.Detail.ExportTask.DefaultFileName")
          }, {
            default: g((() => [u("div", j, k(s.fileName || a.$t("BillAndTaskPage.Detail.ExportTask.DefaultFileName")), 1)])),
            _: 2
          }, 1032, ["title"]), u("div", z, k(D(ia)(s.createTime)) + " · " + k(a.$t("BillAndTaskPage.Detail.ExportTask.TotalRecords", {
            total: D(na)(s.totalCount)
          })), 1), Ra(s.status) && s.failReason ? (r(), o("div", Z, k(s.failReason), 1)) : c("", !0)]), u("div", G, [u("span", {
            class: d(["export-status", `is-${String(s.status||"").toLowerCase()}`])
          }, [t[3] || (t[3] = u("i", {
            class: "export-status-dot"
          }, null, -1)), x(" " + k(ha(s.status)), 1)], 2), "SUCCESS" === s.status && s.downloadUrl ? (r(), B(e, {
            key: 0,
            type: "primary",
            size: "small",
            onClick: a => function(a) {
              a.downloadUrl && window.open(a.downloadUrl, "_blank")
            }(s)
          }, {
            default: g((() => [x(k(a.$t("BillAndTaskPage.Detail.ExportTask.Download")), 1)])),
            _: 2
          }, 1032, ["onClick"])) : c("", !0)])], 2)))), 128))])) : (r(), o("div", H, k(a.$t("BillAndTaskPage.Detail.ExportTask.Empty")), 1))])),
          _: 1
        }, 8, ["spinning"])])], 2), p(b, {
          open: pa.value,
          "onUpdate:open": t[0] || (t[0] = a => pa.value = a),
          title: a.$t("BillAndTaskPage.Detail.ExportTask.CreateTitle"),
          "confirm-loading": da.value,
          "ok-text": a.$t("BillAndTaskPage.Detail.ExportTask.Create"),
          "cancel-text": a.$t("BillAndTaskPage.Detail.ExportTask.Cancel"),
          "ok-button-props": {
            disabled: !fa.value
          },
          width: 560,
          centered: "",
          "wrap-class-name": "billing-export-modal-wrap",
          onOk: ya
        }, {
          default: g((() => [u("div", M, [u("div", V, [u("div", X, k(a.$t("BillAndTaskPage.Detail.ExportTask.DateRange")), 1), u("div", q, k(Da.value), 1), u("div", {
            class: d(["export-range-tip", va.value ? "is-valid" : "is-invalid"])
          }, k(ma.value), 3)]), u("div", Q, [u("div", W, k(a.$t("BillAndTaskPage.Detail.ExportTask.Filters")), 1), u("div", Y, [u("div", null, k(a.$t("BillAndTaskPage.Detail.ExportTask.Account")) + " " + k(a.summary.account), 1), u("div", null, k(a.$t("BillAndTaskPage.Detail.ExportTask.TaskSource")) + " " + k(a.summary.source), 1), u("div", null, k(a.$t("BillAndTaskPage.Detail.ExportTask.ApiKey")) + " " + k(a.summary.apiKey), 1), u("div", null, k(a.$t("BillAndTaskPage.Detail.ExportTask.TaskStatus")) + " " + k(a.summary.status), 1), u("div", null, k(a.$t("BillAndTaskPage.Detail.ExportTask.Keyword")) + " " + k(a.summary.keyword), 1), u("div", null, k(a.$t("BillAndTaskPage.Detail.ExportTask.TotalRecords", {
            total: D(na)(a.total)
          })), 1)])]), u("div", J, [u("div", aa, k(a.$t("BillAndTaskPage.Detail.ExportTask.Format")), 1), p(n, {
            value: "csv",
            class: "export-format-group"
          }, {
            default: g((() => [p(i, {
              value: "csv"
            }, {
              default: g((() => t[4] || (t[4] = [x("CSV (.csv)")]))),
              _: 1
            })])),
            _: 1
          })])])])),
          _: 1
        }, 8, ["open", "title", "confirm-loading", "ok-text", "cancel-text", "ok-button-props"])])
      }
    }
  }), [
    ["__scopeId", "data-v-ebb79764"]
  ]),
  ea = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: ta
  }, Symbol.toStringTag, {
    value: "Module"
  }));
export {
  ta as B, ea as a, S as u
};
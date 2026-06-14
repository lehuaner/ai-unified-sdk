import {
  a6 as a,
  p as l,
  l as e,
  Q as n,
  P as s,
  r as t,
  g as o,
  j as p,
  e as m,
  o as i,
  a1 as c,
  Y as r,
  aE as u,
  h as g,
  aI as d,
  Z as v,
  K as P,
  a0 as y,
  aJ as f,
  aq as $,
  $ as b,
  D as w
} from "./DqA9KkXm.js";
import {
  _ as C
} from "./B_aS9q6k.js"; /* empty css        */
import {
  _ as h
} from "./Chd0Mz1I.js"; /* empty css        */
import {
  _ as x
} from "./DudbAUUx.js"; /* empty css        */
import {
  S as I
} from "./D2thPz91.js";
const F = {
    class: "plan-mgmt-content"
  },
  k = {
    class: "plan-mgmt-title"
  },
  S = {
    key: 0,
    class: "plan-mgmt-loading"
  },
  A = {
    class: "plan-mgmt-info"
  },
  G = {
    class: "plan-mgmt-info-row"
  },
  j = {
    class: "plan-mgmt-info-label"
  },
  B = {
    class: "plan-mgmt-info-value"
  },
  T = {
    class: "plan-mgmt-info-row"
  },
  D = {
    class: "plan-mgmt-info-label"
  },
  _ = {
    class: "plan-mgmt-info-value"
  },
  M = {
    class: "plan-mgmt-info-row"
  },
  N = {
    class: "plan-mgmt-info-label"
  },
  E = {
    class: "plan-mgmt-info-value"
  },
  L = {
    class: "plan-mgmt-cards"
  },
  U = {
    class: "plan-mgmt-card-title plan-mgmt-card-title-change"
  },
  R = {
    class: "plan-mgmt-card-desc"
  },
  W = {
    class: "plan-mgmt-card-title plan-mgmt-card-title-swap"
  },
  q = {
    class: "plan-mgmt-card-desc"
  },
  Y = {
    class: "plan-mgmt-exchange-btn-main"
  },
  H = {
    class: "plan-mgmt-exchange-btn-text"
  },
  J = {
    key: 0,
    class: "plan-mgmt-exchange-btn-desc"
  },
  K = {
    class: "plan-mgmt-footer-desc"
  },
  O = {
    key: 0
  },
  Q = {
    key: 2,
    class: "plan-mgmt-empty"
  },
  Z = {
    class: "plan-mgmt-empty-text"
  },
  z = a({
    __name: "PlanManagementModal",
    props: {
      open: {
        type: Boolean
      },
      isPc: {
        type: Boolean
      },
      isAIForGoogle: {
        type: Boolean
      }
    },
    emits: ["update:open"],
    setup(a, {
      emit: z
    }) {
      const V = a,
        X = z,
        {
          proxy: aa
        } = l(),
        la = e(),
        {
          t: ea
        } = n(),
        {
          planSwapPreview: na,
          walletExchangeInfo: sa
        } = s(),
        ta = t(!1),
        oa = t(null),
        pa = t(null),
        ma = t(!1),
        ia = t(!1),
        ca = t(!1),
        ra = o({
          get: () => V.open,
          set: a => X("update:open", a)
        }),
        ua = o((() => V.isAIForGoogle && aa.$isAI)),
        ga = o((() => ua.value ? "$" : "¥")),
        da = o((() => {
          const a = oa.value?.currentPlan;
          return a ? a.planName : ""
        }));
      o((() => oa.value?.alreadySwappedThisCycle ? 1 : 0));
      const va = o((() => !!oa.value?.eligible)),
        Pa = o((() => la.value ? "Coins" : "币")),
        ya = o((() => la.value ? "Wallet" : "钱包")),
        fa = o((() => Number(pa.value?.giftWalletBalance || 0))),
        $a = o((() => fa.value > 0));

      function ba(a) {
        if (!a) return "";
        const l = new Date(a);
        return `${l.getFullYear()}-${String(l.getMonth()+1).padStart(2,"0")}-${String(l.getDate()).padStart(2,"0")}`
      }
      async function wa() {
        ta.value = !0;
        try {
          const [a, l] = await Promise.allSettled([na(), sa()]);
          oa.value = "fulfilled" === a.status ? a.value?.data || a.value : null, pa.value = "fulfilled" === l.status ? l.value?.data || l.value : null
        } catch (a) {
          console.error("Failed to fetch plan management data:", a), oa.value = null, pa.value = null
        } finally {
          ta.value = !1
        }
      }
      p((() => V.open), (a => {
        a && wa()
      }));
      const Ca = () => {
          ra.value = !1, w((() => {
            ma.value = !0
          }))
        },
        ha = () => {
          va.value && (ra.value = !1, w((() => {
            ia.value = !0
          })))
        },
        xa = () => {
          $a.value && (ra.value = !1, w((() => {
            ca.value = !0
          })))
        },
        Ia = () => {
          w((() => {
            ra.value = !0
          }))
        };
      return (a, l) => {
        const e = I,
          n = u;
        return i(), m(c, null, [r(n, {
          open: ra.value,
          "onUpdate:open": l[0] || (l[0] = a => ra.value = a),
          footer: null,
          closable: !0,
          wrapClassName: ("isPc" in a ? a.isPc : g(d)) ? "plan-mgmt-modal-pc" : "plan-mgmt-modal-h5",
          maskClosable: !0
        }, {
          default: v((() => [P("div", F, [P("p", k, y(a.$t("Pay.PlanManagementTitle")), 1), ta.value ? (i(), m("div", S, [r(e)])) : oa.value ? (i(), m(c, {
            key: 1
          }, [P("div", A, [P("p", G, [P("span", j, y(a.$t("Pay.CurrentPlanLabel")), 1), P("span", B, y(da.value), 1)]), P("p", T, [P("span", D, y(a.$t("Pay.RemainingResourcesLabel")), 1), P("span", _, y(oa.value.currentPlan?.coins || 0) + " RH" + y(Pa.value) + " + " + y(ga.value) + y(g(f)(oa.value.currentPlan?.wallet)) + " " + y(ya.value), 1)]), P("p", M, [P("span", N, y(a.$t("Pay.ExpireTimeLabel")), 1), P("span", E, y(ba(oa.value.expireTime)), 1)])]), P("div", L, [P("div", {
            class: "plan-mgmt-card plan-mgmt-card-change",
            onClick: Ca
          }, [P("p", U, y(a.$t("Pay.PlanChangeCard")), 1), P("p", R, y(a.$t("Pay.PlanChangeCardDesc")), 1)]), P("div", {
            class: $(["plan-mgmt-card", {
              "plan-mgmt-card-disabled": !va.value,
              "plan-mgmt-card-swap": !0
            }]),
            onClick: ha
          }, [P("p", W, y(a.$t("Pay.InstantSwapCard")), 1), P("p", q, y(oa.value.alreadySwappedThisCycle ? a.$t("Pay.InstantSwapCardUsed") : a.$t("Pay.InstantSwapCardDesc")), 1)], 2)]), P("div", {
            class: $(["plan-mgmt-exchange-btn", {
              "plan-mgmt-exchange-btn-disabled": !$a.value
            }]),
            onClick: xa
          }, [P("div", Y, [P("span", H, y(a.$t("Pay.WalletToCoins")), 1)]), $a.value ? b("", !0) : (i(), m("p", J, y(a.$t("Pay.NoExchangeableBalance")), 1))], 2), P("div", K, [P("p", null, y(a.$t("Pay.PlanManagementSwapDesc")), 1), oa.value.expireTime ? (i(), m("p", O, y(a.$t("Pay.PlanManagementExpireDesc", {
            date: ba(oa.value.expireTime)
          })), 1)) : b("", !0)])], 64)) : (i(), m("div", Q, [P("p", Z, y(a.$t("Pay.LoadFailed")), 1), P("div", {
            class: "plan-mgmt-retry-btn",
            onClick: wa
          }, y(a.$t("Pay.RetryLoad")), 1)]))])])),
          _: 1
        }, 8, ["open", "wrapClassName"]), r(C, {
          open: ma.value,
          "onUpdate:open": l[1] || (l[1] = a => ma.value = a),
          isPc: "isPc" in a ? a.isPc : g(d),
          isAIForGoogle: a.isAIForGoogle,
          onBack: Ia
        }, null, 8, ["open", "isPc", "isAIForGoogle"]), r(h, {
          open: ia.value,
          "onUpdate:open": l[2] || (l[2] = a => ia.value = a),
          isPc: "isPc" in a ? a.isPc : g(d),
          isAIForGoogle: a.isAIForGoogle,
          onBack: Ia
        }, null, 8, ["open", "isPc", "isAIForGoogle"]), r(x, {
          open: ca.value,
          "onUpdate:open": l[3] || (l[3] = a => ca.value = a),
          isPc: "isPc" in a ? a.isPc : g(d),
          isAIForGoogle: a.isAIForGoogle,
          onBack: Ia
        }, null, 8, ["open", "isPc", "isAIForGoogle"])], 64)
      }
    }
  });
export {
  z as _
};
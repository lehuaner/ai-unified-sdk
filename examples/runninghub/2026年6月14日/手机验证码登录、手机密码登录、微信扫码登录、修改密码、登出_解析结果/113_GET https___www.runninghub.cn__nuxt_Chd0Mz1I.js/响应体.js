const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./DqA9KkXm.js", "./entry.BZ4wk-Vl.css"]))) => i.map(i => d[i]);
import {
  a6 as a,
  p as s,
  l,
  Q as e,
  T as p,
  P as n,
  r as i,
  g as t,
  aJ as r,
  j as u,
  V as c,
  o as w,
  aE as o,
  h as v,
  aI as d,
  Z as m,
  K as y,
  e as g,
  a0 as b,
  Y as P,
  a1 as h,
  $,
  aq as S,
  aK as k,
  aL as f
} from "./DqA9KkXm.js";
import {
  S as C
} from "./D2thPz91.js";
const R = {
    class: "plan-swap-content"
  },
  L = {
    class: "plan-swap-header"
  },
  E = {
    class: "plan-swap-title"
  },
  x = {
    key: 0,
    class: "plan-swap-loading"
  },
  A = {
    key: 1,
    class: "plan-swap-ineligible"
  },
  I = {
    class: "plan-swap-ineligible-text"
  },
  N = {
    class: "plan-swap-btns"
  },
  T = {
    class: "plan-swap-summary"
  },
  _ = {
    class: "plan-swap-summary-row"
  },
  q = {
    class: "plan-swap-summary-label"
  },
  U = {
    class: "plan-swap-summary-value"
  },
  W = {
    class: "plan-swap-summary-row"
  },
  D = {
    class: "plan-swap-summary-label"
  },
  M = {
    class: "plan-swap-summary-value"
  },
  B = {
    class: "plan-swap-summary-row"
  },
  F = {
    class: "plan-swap-summary-label"
  },
  H = {
    class: "plan-swap-summary-value"
  },
  j = {
    key: 0,
    class: "plan-swap-summary-row"
  },
  G = {
    class: "plan-swap-summary-label"
  },
  O = {
    class: "plan-swap-summary-value"
  },
  Y = {
    class: "plan-swap-preview-title"
  },
  K = {
    class: "plan-swap-ratio"
  },
  V = {
    class: "plan-swap-ratio-label"
  },
  z = {
    class: "plan-swap-ratio-value"
  },
  J = {
    class: "plan-swap-comparison"
  },
  Q = {
    class: "plan-swap-side-content"
  },
  X = {
    class: "plan-swap-side-label"
  },
  Z = {
    class: "plan-swap-resource"
  },
  aa = {
    class: "plan-swap-resource-unit"
  },
  sa = {
    class: "plan-swap-resource-unit"
  },
  la = {
    class: "plan-swap-side-content"
  },
  ea = {
    class: "plan-swap-side-label"
  },
  pa = {
    class: "plan-swap-resource"
  },
  na = {
    class: "plan-swap-resource-unit"
  },
  ia = {
    class: "plan-swap-resource-unit"
  },
  ta = {
    class: "plan-swap-summary"
  },
  ra = {
    class: "plan-swap-summary-row"
  },
  ua = {
    class: "plan-swap-summary-label"
  },
  ca = {
    class: "plan-swap-summary-value"
  },
  wa = {
    class: "plan-swap-summary-row"
  },
  oa = {
    class: "plan-swap-summary-label"
  },
  va = {
    class: "plan-swap-summary-value"
  },
  da = {
    class: "plan-swap-summary-row"
  },
  ma = {
    class: "plan-swap-summary-label"
  },
  ya = {
    class: "plan-swap-summary-value"
  },
  ga = {
    key: 0,
    class: "plan-swap-summary-row"
  },
  ba = {
    class: "plan-swap-summary-label"
  },
  Pa = {
    class: "plan-swap-summary-value"
  },
  ha = {
    class: "plan-swap-preview-block"
  },
  $a = {
    class: "plan-swap-preview-title"
  },
  Sa = {
    class: "plan-swap-preview-ratio"
  },
  ka = {
    class: "plan-swap-summary-label"
  },
  fa = {
    class: "plan-swap-summary-value"
  },
  Ca = {
    class: "plan-swap-preview-cards"
  },
  Ra = {
    class: "plan-swap-preview-card-prefix"
  },
  La = {
    class: "plan-swap-preview-card-value"
  },
  Ea = {
    class: "plan-swap-preview-card-unit"
  },
  xa = {
    class: "plan-swap-preview-card-unit"
  },
  Aa = {
    class: "plan-swap-preview-card-prefix"
  },
  Ia = {
    class: "plan-swap-preview-card-value"
  },
  Na = {
    class: "plan-swap-preview-card-unit"
  },
  Ta = {
    class: "plan-swap-preview-card-unit"
  },
  _a = {
    class: "plan-swap-hints"
  },
  qa = {
    key: 0,
    class: "plan-swap-hint plan-swap-hint-low"
  },
  Ua = {
    class: "plan-swap-hint plan-swap-hint-warn"
  },
  Wa = {
    key: 1,
    class: "plan-swap-hint plan-swap-hint-warn"
  },
  Da = {
    class: "plan-swap-hint plan-swap-hint-warn"
  },
  Ma = {
    class: "plan-swap-btns"
  },
  Ba = {
    key: 1
  },
  Fa = {
    key: 3,
    class: "plan-swap-ineligible"
  },
  Ha = {
    class: "plan-swap-ineligible-text"
  },
  ja = {
    class: "plan-swap-btns"
  },
  Ga = a({
    __name: "PlanSwapModal",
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
    emits: ["update:open", "back"],
    setup(a, {
      emit: Ga
    }) {
      const Oa = a,
        Ya = Ga,
        {
          proxy: Ka
        } = s(),
        Va = l(),
        {
          t: za
        } = e(),
        {
          dataLoginUserInfo: Ja,
          onGetUserInfo: Qa
        } = p("user"),
        {
          planSwapPreview: Xa,
          planSwapExecute: Za
        } = n(),
        as = i(!1),
        ss = i(!1),
        ls = i(null),
        es = t((() => !ss.value && (!!ls.value?.eligible && !!ls.value?.targetPlan))),
        ps = t({
          get: () => Oa.open,
          set: a => Ya("update:open", a)
        }),
        ns = t((() => Oa.isAIForGoogle && Ka.$isAI ? "$" : "¥")),
        is = t((() => ls.value?.currentPlan?.planName || "--")),
        ts = t((() => ls.value?.targetPlan?.planName || "--")),
        rs = t((() => `${(100*Number(ls.value?.remainRate||0)).toFixed(1).replace(/\.0$/,"")}%`)),
        us = t((() => {
          const a = ls.value?.currentPlan;
          if (!a) return "--";
          const s = Va.value ? "Coins" : "币",
            l = Va.value ? "Wallet" : "钱包";
          return `${a.coins||0} RH${s} + ${ns.value}${r(a.wallet)} ${l}`
        })),
        cs = t((() => {
          const a = ls.value?.targetPlan;
          if (!a) return "";
          const s = Va.value ? "Coins" : "币",
            l = Va.value ? "Wallet" : "钱包";
          return `${a.totalCoins||0} RH${s} + ${ns.value}${r(a.totalWallet)} ${l}`
        })),
        ws = t((() => {
          const a = String(Ja?.currentPackageId || "");
          return "1" === a || "3" === a ? "biduoduo" : "2" === a || "4" === a ? "qianduoduo" : ""
        })),
        os = t((() => ls.value?.targetPlan?.packageCode ? ls.value.targetPlan.packageCode : "biduoduo" === ws.value ? "qianduoduo" : "biduoduo")),
        vs = t((() => {
          const a = Number(ls.value?.remainRate || 0);
          return a > 0 && a <= .2
        })),
        ds = t((() => {
          const a = ls.value?.ineligibleReason;
          switch (a) {
            case "NOT_MEMBER":
              return za("Pay.SwapNotMember");
            case "ALREADY_SWAPPED":
              return za("Pay.SwapUsedThisCycle");
            case "RESOURCE_EXHAUSTED":
            default:
              return za("Pay.SwapResourceExhausted");
            case "SAME_PLAN":
              return za("Pay.SwapSamePlan")
          }
        }));

      function ms(a) {
        if (!a) return "";
        const s = new Date(a);
        return `${s.getFullYear()}/${String(s.getMonth()+1).padStart(2,"0")}/${String(s.getDate()).padStart(2,"0")}`
      }
      u((() => Oa.open), (a => {
        a ? async function() {
          as.value = !0;
          try {
            const a = await Xa();
            ls.value = a?.data || a
          } catch (a) {
            console.error("Failed to fetch plan swap preview:", a), ls.value = null
          } finally {
            as.value = !1
          }
        }(): ls.value = null
      }));
      const ys = () => {
          Ya("update:open", !1), Ya("back")
        },
        gs = () => {
          Ya("update:open", !1), Ya("back")
        },
        bs = async () => {
          if (es.value) {
            ss.value = !0;
            try {
              if (await Za(), k.success(za("Pay.SwapSuccess")), Ja?.userId) {
                const {
                  currentLogggedUserId: a
                } = await f((async () => {
                  const {
                    currentLogggedUserId: a
                  } = await import("./DqA9KkXm.js").then((a => a.kt));
                  return {
                    currentLogggedUserId: a
                  }
                }), __vite__mapDeps([0, 1]), import.meta.url);
                Qa(a())
              }
              Ya("update:open", !1)
            } catch (a) {
              const s = a?.msg || a?.message || za("Pay.SwapResourceExhausted");
              k.error(s)
            } finally {
              ss.value = !1
            }
          }
        };
      return (a, s) => {
        const l = C,
          e = o;
        return w(), c(e, {
          open: ps.value,
          "onUpdate:open": s[0] || (s[0] = a => ps.value = a),
          footer: null,
          closable: !1,
          wrapClassName: ("isPc" in a ? a.isPc : v(d)) ? "plan-swap-modal-pc" : "plan-swap-modal-h5",
          maskClosable: !1
        }, {
          default: m((() => [y("div", R, [y("div", L, [y("div", {
            class: "plan-swap-back-btn",
            onClick: ys
          }, s[1] || (s[1] = [y("svg", {
            width: "20",
            height: "20",
            viewBox: "0 0 20 20",
            fill: "none"
          }, [y("path", {
            d: "M12.5 15L7.5 10L12.5 5",
            stroke: "#9DA2A8",
            "stroke-width": "1.5",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          })], -1)])), y("p", E, b(a.$t("Pay.InstantSwapTitle")), 1)]), as.value ? (w(), g("div", x, [P(l)])) : ls.value && !ls.value.eligible ? (w(), g("div", A, [y("p", I, b(ds.value), 1), y("div", N, [y("div", {
            class: "plan-swap-btn-cancel",
            onClick: gs
          }, b(a.$t("Cancel")), 1)])])) : ls.value ? (w(), g(h, {
            key: 2
          }, [("isPc" in a ? a.isPc : v(d)) ? (w(), g(h, {
            key: 0
          }, [y("div", T, [y("p", _, [y("span", q, b(a.$t("Pay.CurrentPlanLabel")), 1), y("span", U, b(is.value), 1)]), y("p", W, [y("span", D, b(a.$t("Pay.RemainingResourcesLabel")), 1), y("span", M, b(us.value), 1)]), y("p", B, [y("span", F, b(a.$t("Pay.SwapTargetLabel")), 1), y("span", H, b(ts.value), 1)]), cs.value ? (w(), g("p", j, [y("span", G, b(a.$t("Pay.SwapTargetFullLabel")), 1), y("span", O, b(cs.value), 1)])) : $("", !0)]), y("div", Y, b(a.$t("Pay.SwapPreview")), 1), y("div", K, [y("span", V, b(a.$t("Pay.RemainingRatio")) + "：", 1), y("span", z, b(rs.value), 1)]), y("div", J, [y("div", {
            class: S(["plan-swap-side", {
              "plan-swap-side-coins": "biduoduo" === ws.value,
              "plan-swap-side-wallet": "qianduoduo" === ws.value
            }])
          }, [y("div", Q, [y("p", X, b(a.$t("Pay.BeforeSwap")), 1), y("div", Z, [y("span", {
            class: S(["plan-swap-resource-coins", {
              "plan-swap-highlight-coins": "biduoduo" === ws.value
            }])
          }, b(ls.value.currentPlan?.coins || 0) + " ", 3), y("span", aa, "RH" + b(v(Va) ? "Coins" : "币"), 1), y("span", {
            class: S(["plan-swap-resource-wallet", {
              "plan-swap-highlight-wallet": "qianduoduo" === ws.value
            }])
          }, b(ns.value) + b(v(r)(ls.value.currentPlan?.wallet)) + " ", 3), y("span", sa, b(v(Va) ? "Wallet" : "钱包"), 1)])])], 2), y("div", {
            class: S(["plan-swap-side", "plan-swap-side-after", {
              "plan-swap-side-coins": "biduoduo" === os.value,
              "plan-swap-side-wallet": "qianduoduo" === os.value
            }])
          }, [y("div", la, [y("p", ea, b(a.$t("Pay.AfterSwap")), 1), y("div", pa, [y("span", {
            class: S(["plan-swap-resource-coins", {
              "plan-swap-highlight-coins": "biduoduo" === os.value
            }])
          }, b(ls.value.estimatedNewCoins || 0) + " ", 3), y("span", na, "RH" + b(v(Va) ? "Coins" : "币"), 1), y("span", {
            class: S(["plan-swap-resource-wallet", {
              "plan-swap-highlight-wallet": "qianduoduo" === os.value
            }])
          }, b(ns.value) + b(v(r)(ls.value.estimatedNewWallet)) + " ", 3), y("span", ia, b(v(Va) ? "Wallet" : "钱包"), 1)])])], 2)])], 64)) : (w(), g(h, {
            key: 1
          }, [y("div", ta, [y("p", ra, [y("span", ua, b(a.$t("Pay.CurrentPlanLabel")), 1), y("span", ca, b(is.value), 1)]), y("p", wa, [y("span", oa, b(a.$t("Pay.RemainingResourcesLabel")), 1), y("span", va, b(us.value), 1)]), y("p", da, [y("span", ma, b(a.$t("Pay.SwapTargetLabel")), 1), y("span", ya, b(ts.value), 1)]), cs.value ? (w(), g("p", ga, [y("span", ba, b(ts.value) + " " + b(a.$t("Pay.SwapTargetFullLabel")), 1), y("span", Pa, b(cs.value), 1)])) : $("", !0)]), y("div", ha, [y("div", $a, b(a.$t("Pay.SwapPreview")), 1), y("div", Sa, [y("span", ka, b(a.$t("Pay.RemainingRatio")) + "：", 1), y("span", fa, b(rs.value), 1)])]), y("div", Ca, [y("div", {
            class: S(["plan-swap-preview-card", "plan-swap-preview-card-before", {
              "plan-swap-preview-card-coins": "biduoduo" === ws.value,
              "plan-swap-preview-card-wallet": "qianduoduo" === ws.value
            }])
          }, [y("span", Ra, b(a.$t("Pay.BeforeSwap")) + "：", 1), y("span", La, [y("span", {
            class: S({
              "plan-swap-highlight-coins": "biduoduo" === ws.value
            })
          }, b(ls.value.currentPlan?.coins || 0) + " ", 3), y("span", Ea, "RH" + b(v(Va) ? "Coins" : "币"), 1), s[2] || (s[2] = y("span", {
            class: "plan-swap-preview-card-plus"
          }, "+", -1)), y("span", {
            class: S({
              "plan-swap-highlight-wallet": "qianduoduo" === ws.value
            })
          }, b(ns.value) + b(v(r)(ls.value.currentPlan?.wallet)), 3), y("span", xa, b(v(Va) ? "Wallet" : "钱包"), 1)])], 2), y("div", {
            class: S(["plan-swap-preview-card", "plan-swap-preview-card-after", {
              "plan-swap-preview-card-coins": "biduoduo" === os.value,
              "plan-swap-preview-card-wallet": "qianduoduo" === os.value
            }])
          }, [y("span", Aa, b(a.$t("Pay.AfterSwap")) + "：", 1), y("span", Ia, [y("span", {
            class: S({
              "plan-swap-highlight-coins": "biduoduo" === os.value
            })
          }, b(ls.value.estimatedNewCoins || 0) + " ", 3), y("span", Na, "RH" + b(v(Va) ? "Coins" : "币"), 1), s[3] || (s[3] = y("span", {
            class: "plan-swap-preview-card-plus"
          }, "+", -1)), y("span", {
            class: S({
              "plan-swap-highlight-wallet": "qianduoduo" === os.value
            })
          }, b(ns.value) + b(v(r)(ls.value.estimatedNewWallet)) + " ", 3), y("span", Ta, b(v(Va) ? "Wallet" : "钱包"), 1)])], 2)])], 64)), y("div", _a, [vs.value ? (w(), g("p", qa, b(a.$t("Pay.SwapResourceLow")), 1)) : $("", !0), y("p", Ua, b(a.$t("Pay.PlanManagementExpireDescTips")), 1), ls.value.expireTime ? (w(), g("p", Wa, b(a.$t("Pay.SwapExpireUnchanged", {
            date: ms(ls.value.expireTime)
          })), 1)) : $("", !0), y("p", Da, b(a.$t("Pay.SwapIrrevocable")), 1)]), y("div", Ma, [y("div", {
            class: "plan-swap-btn-cancel",
            onClick: gs
          }, b(a.$t("Cancel")), 1), y("div", {
            class: S(["plan-swap-btn-confirm", {
              "plan-swap-btn-loading": ss.value,
              "plan-swap-btn-disabled": !es.value
            }]),
            onClick: bs
          }, [ss.value ? (w(), c(l, {
            key: 0,
            size: "small"
          })) : (w(), g("span", Ba, b(a.$t("Pay.ConfirmSwap")), 1))], 2)])], 64)) : (w(), g("div", Fa, [y("p", Ha, b(a.$t("Pay.SwapResourceExhausted")), 1), y("div", ja, [y("div", {
            class: "plan-swap-btn-cancel",
            onClick: gs
          }, b(a.$t("Cancel")), 1)])]))])])),
          _: 1
        }, 8, ["open", "wrapClassName"])
      }
    }
  });
export {
  Ga as _
};
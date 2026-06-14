const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./DqA9KkXm.js", "./entry.BZ4wk-Vl.css"]))) => i.map(i => d[i]);
import {
  a6 as a,
  p as e,
  l as c,
  Q as n,
  T as s,
  P as o,
  r as t,
  g,
  j as p,
  V as l,
  o as i,
  aE as d,
  h as r,
  aI as k,
  Z as u,
  K as h,
  a0 as C,
  aq as P,
  e as v,
  a1 as y,
  a2 as m,
  aK as f,
  aL as b,
  $ as w,
  an as I
} from "./DqA9KkXm.js";
const $ = {
    class: "package-change-content"
  },
  D = {
    class: "package-change-header"
  },
  _ = {
    class: "package-change-title"
  },
  L = ["onClick"],
  U = {
    key: 0,
    class: "package-change-option-inner"
  },
  A = {
    class: "package-change-option-name"
  },
  V = {
    class: "package-change-option-detail"
  },
  q = {
    key: 0
  },
  N = {
    class: "package-change-option-unit"
  },
  S = {
    key: 1
  },
  j = {
    class: "package-change-option-unit"
  },
  x = {
    key: 1,
    class: "package-change-option-text"
  },
  B = {
    key: 2,
    class: "package-change-check-icon"
  },
  E = {
    class: "package-change-desc"
  },
  F = {
    class: "package-change-btns"
  },
  G = a({
    __name: "PackageChangeModal",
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
      emit: G
    }) {
      const M = a,
        R = G,
        {
          proxy: T
        } = e(),
        W = c(),
        {
          t: H
        } = n(),
        {
          dataLoginUserInfo: K,
          onGetUserInfo: O
        } = s("user"),
        {
          updateUserPreferencePackage: Q
        } = o(),
        Y = t(null);

      function Z(a) {
        const e = new Date(a);
        return `${e.getFullYear()}/${String(e.getMonth()+1).padStart(2,"0")}/${String(e.getDate()).padStart(2,"0")}`
      }
      const z = g((() => {
          const a = K?.packageEffectiveDate;
          return a ? T.$t("Pay.PackageChangeDescWithDate", {
            date: Z(a)
          }) : T.$t("Pay.PackageChangeDescNoDate")
        })),
        J = g((() => K?.productPackages || [])),
        X = g((() => K?.userPreferencePackageId ?? null)),
        aa = g({
          get: () => M.open,
          set: a => {
            R("update:open", a)
          }
        });
      p((() => M.open), (a => {
        a && (Y.value = X.value)
      }));
      const ea = a => "USD" === a || M.isAIForGoogle && T.$isAI ? "$" : "¥",
        ca = () => {
          R("update:open", !1), R("back")
        },
        na = () => {
          R("update:open", !1), R("back")
        },
        sa = async () => {
          if (X.value !== Y.value) {
            try {
              if (await Q({
                  userPreferencePackageId: Y.value
                }) && f.success(H("Pay.PackageChanged")), K?.userId) {
                const {
                  currentLogggedUserId: a
                } = await b((async () => {
                  const {
                    currentLogggedUserId: a
                  } = await import("./DqA9KkXm.js").then((a => a.kt));
                  return {
                    currentLogggedUserId: a
                  }
                }), __vite__mapDeps([0, 1]), import.meta.url);
                O(a())
              }
            } catch (a) {
              console.error("Failed to update preference package:", a)
            }
            R("update:open", !1)
          }
        };
      return (a, e) => {
        const c = d;
        return i(), l(c, {
          open: aa.value,
          "onUpdate:open": e[0] || (e[0] = a => aa.value = a),
          footer: null,
          closable: !1,
          wrapClassName: ("isPc" in a ? a.isPc : r(k)) ? "package-change-modal-pc" : "package-change-modal-h5",
          maskClosable: !1
        }, {
          default: u((() => [h("div", $, [h("div", D, [h("div", {
            class: "package-change-back-btn",
            onClick: ca
          }, e[1] || (e[1] = [h("svg", {
            width: "20",
            height: "20",
            viewBox: "0 0 20 20",
            fill: "none"
          }, [h("path", {
            d: "M12.5 15L7.5 10L12.5 5",
            stroke: "#9DA2A8",
            "stroke-width": "1.5",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          })], -1)])), h("p", _, C(a.$t("Pay.PackageChangeTitle")), 1)]), h("div", {
            class: P(["package-change-list", {
              "package-change-list-pc": "isPc" in a ? a.isPc : r(k)
            }])
          }, [(i(!0), v(y, null, m(J.value, (e => (i(), v("div", {
            key: e.id,
            class: P(["package-change-option", {
              "package-change-option-selected": Y.value === e.id,
              "package-change-option-coins": "biduoduo" === e.packageCode,
              "package-change-option-wallet": "qianduoduo" === e.packageCode
            }]),
            onClick: a => Y.value = e.id
          }, [("isPc" in a ? a.isPc : r(k)) ? (i(), v("div", U, [h("span", A, C(e.packageName), 1), h("span", V, [h("span", {
            class: P("biduoduo" === e.packageCode ? "package-change-highlight-coins" : "")
          }, C(e.coinValue), 3), "biduoduo" === e.packageCode ? (i(), v("span", q, " ")) : w("", !0), h("span", N, "RH" + C(r(W) ? "Coins" : "币") + "+", 1), h("span", {
            class: P("qianduoduo" === e.packageCode ? "package-change-highlight-wallet" : "")
          }, C(ea(e.currency)) + C(e.walletValue), 3), "qianduoduo" === e.packageCode ? (i(), v("span", S, " ")) : w("", !0), h("span", j, C(r(W) ? "Wallet" : "钱包"), 1)])])) : (i(), v("span", x, [I(C(e.packageName) + "： ", 1), h("span", {
            class: P("biduoduo" === e.packageCode ? "package-change-highlight-coins" : "")
          }, C(e.coinValue), 3), I("RH" + C(r(W) ? "Coins" : "币") + "+ ", 1), h("span", {
            class: P("qianduoduo" === e.packageCode ? "package-change-highlight-wallet" : "")
          }, C(ea(e.currency)) + C(e.walletValue), 3), I(" " + C(r(W) ? "Wallet" : "钱包"), 1)])), Y.value === e.id ? (i(), v("span", B)) : w("", !0)], 10, L)))), 128))], 2), h("p", E, C(z.value), 1), h("div", F, [h("div", {
            class: "package-change-btn-cancel",
            onClick: na
          }, C(a.$t("Cancel")), 1), h("div", {
            class: "package-change-btn-confirm",
            onClick: sa
          }, C(a.$t("Pay.ConfirmChange")), 1)])])])),
          _: 1
        }, 8, ["open", "wrapClassName"])
      }
    }
  });
export {
  G as _
};
import {
  a6 as e,
  aY as s,
  g as a,
  V as r,
  o,
  aE as t,
  aq as l,
  Z as c,
  K as n,
  a0 as d,
  h as p
} from "./DqA9KkXm.js";
const i = "" + new URL("pay-result-logo.CuF-VK1k.png", import.meta.url).href,
  u = {
    class: "res-content"
  },
  m = {
    class: "title"
  },
  _ = ["src"],
  g = e({
    __name: "PayResult",
    props: {
      open: Boolean,
      paySucMessage: String,
      isPc: Boolean,
      redemptionCardOrder: Boolean,
      redirectTo: String
    },
    emits: ["closeModel"],
    setup(e, {
      emit: g
    }) {
      const y = s(),
        C = e,
        P = g,
        B = a({
          get: () => C.open,
          set: e => {
            e || P("closeModel")
          }
        }),
        M = e => {
          P("closeModel"), C.redirectTo && y.push(C.redirectTo)
        };
      return (s, a) => {
        const g = t;
        return o(), r(g, {
          open: B.value,
          "onUpdate:open": a[0] || (a[0] = e => B.value = e),
          closable: !1,
          footer: null,
          zIndex: 2100,
          wrapClassName: e.isPc ? "custom__pay_result" : "custom__pay_result_m",
          class: l({
            "redemption-card-order-ant-modal": e.redemptionCardOrder
          })
        }, {
          default: c((() => [n("div", u, [n("p", m, d(s.$t("Pay.successTip") + "!"), 1), n("p", {
            class: l(["sub-title", {
              "redemption-card-order-sub-title": e.redemptionCardOrder
            }])
          }, d(e.paySucMessage), 3), n("div", {
            class: "btn",
            onClick: M
          }, d(e.redirectTo ? s.$t("Pay.successBtnGoView") : s.$t("Pay.successBtn")), 1), n("img", {
            src: p(i),
            class: l(["logo", {
              "redemption-card-order": e.redemptionCardOrder
            }])
          }, null, 10, _)])])),
          _: 1
        }, 8, ["open", "wrapClassName", "class"])
      }
    }
  });
export {
  g as _
};
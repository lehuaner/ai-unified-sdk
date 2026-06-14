import {
  a6 as a,
  Q as e,
  l as n,
  cA as l,
  g as o,
  r as t,
  j as s,
  V as u,
  o as c,
  aE as r,
  Z as m,
  Y as i,
  K as d,
  a0 as p,
  h as v,
  aq as f,
  O as b
} from "./DqA9KkXm.js";
import {
  u as y
} from "./CYjjx83D.js";
import {
  S as C
} from "./D2thPz91.js";
import {
  _ as P
} from "./Bc7TV4R0.js"; /* empty css        */
import "./DujhOqnv.js";
import "./VPrdNIIw.js";
const T = {
    class: "confirm-content"
  },
  w = {
    class: "confirm-title"
  },
  h = {
    class: "confirm-desc"
  },
  x = {
    class: "confirm-form"
  },
  g = {
    class: "form-card form-card-info"
  },
  M = {
    class: "info-row"
  },
  N = {
    class: "form-label"
  },
  I = {
    class: "form-value product-name"
  },
  j = {
    class: "info-row"
  },
  k = {
    class: "form-label"
  },
  $ = {
    class: "form-value"
  },
  _ = {
    class: "form-card"
  },
  R = {
    class: "form-label"
  },
  U = {
    class: "num-input-wrap"
  },
  D = ["disabled"],
  E = ["disabled"],
  S = {
    class: "input-unit"
  },
  A = {
    class: "order-amount-card"
  },
  F = {
    class: "amount-label"
  },
  O = {
    class: "amount-value"
  },
  W = {
    class: "price-breakdown"
  },
  q = {
    class: "confirm-btns"
  },
  B = b(a({
    __name: "TeamRenewConfirmModal",
    props: {
      open: {
        type: Boolean
      },
      product: {},
      productId: {},
      planCode: {},
      actionType: {},
      seatCount: {},
      teamId: {}
    },
    emits: ["update:open", "confirm"],
    setup(a, {
      emit: b
    }) {
      const B = a,
        G = b,
        {
          t: K
        } = e(),
        L = n(),
        {
          calculatePrice: Q
        } = l(),
        {
          getCurrencySymbol: V
        } = y(),
        X = o((() => V())),
        Y = t(1),
        Z = t(!1),
        z = t(null),
        H = o((() => Math.max(1, Number(B.seatCount || 1)))),
        J = o((() => "upgrade" === B.actionType ? K("Pay.TeamConfirmUpgradeTitle", {
          name: ea.value
        }) : K("Pay.TeamConfirmRenewTitle", {
          name: ea.value
        }))),
        aa = o((() => "upgrade" === B.actionType ? K("Pay.TeamConfirmUpgradeDesc") : K("Pay.TeamConfirmRenewDesc"))),
        ea = o((() => B.product?.productName || "")),
        na = o((() => Number(B.product?.price) || 0)),
        la = o((() => null != z.value ? (z.value / 100).toFixed(2) : "--")),
        oa = o((() => L.value ? `${X.value}${na.value}/mo x ${Y.value}mo x ${H.value} seats` : `${X.value}${na.value}/月 x ${Y.value}个月 x ${H.value}席位`)),
        ta = o({
          get: () => B.open,
          set: a => {
            G("update:open", a)
          }
        });

      function sa(a) {
        Y.value = Math.min(36, Math.max(1, Math.round(Number(a) || 1)))
      }

      function ua() {
        return Math.round(100 * na.value * H.value * Y.value)
      }
      async function ca() {
        const a = B.productId || B.product?.teamProductId,
          e = B.planCode || B.product?.productCode;
        if (a || e) {
          Z.value = !0;
          try {
            const n = await Q({
                ...a ? {
                  productId: a
                } : {},
                planCode: e,
                seatCount: H.value,
                months: Y.value,
                calcType: "renew" === B.actionType ? "RENEW" : "UPGRADE",
                ...B.teamId ? {
                  teamId: B.teamId
                } : {}
              }),
              l = Number(n?.totalPrice ?? n?.total_price ?? 0);
            z.value = l > 0 ? l : ua()
          } catch (n) {
            console.warn("[TeamRenewConfirmModal] calculate-price failed, using fallback:", n), z.value = ua()
          } finally {
            Z.value = !1
          }
        } else z.value = ua()
      }

      function ra() {
        G("update:open", !1)
      }

      function ma() {
        if (Z.value) return;
        const a = z.value ?? ua();
        G("confirm", {
          months: Y.value,
          seatCount: H.value,
          totalPrice: Number((a / 100).toFixed(2)),
          totalPriceCents: a
        })
      }
      return s((() => B.open), (async a => {
        a && (Y.value = 1, await ca())
      })), s(Y, (async () => {
        B.open && (Y.value = Math.min(36, Math.max(1, Math.round(Number(Y.value) || 1))), await ca())
      })), (a, e) => {
        const n = P,
          l = C,
          o = r;
        return c(), u(o, {
          open: ta.value,
          "onUpdate:open": e[3] || (e[3] = a => ta.value = a),
          footer: null,
          closable: !0,
          centered: !0,
          width: 480,
          wrapClassName: "team-renew-confirm-modal",
          maskClosable: !0
        }, {
          default: m((() => [i(l, {
            spinning: Z.value
          }, {
            default: m((() => [d("div", T, [d("p", w, p(J.value), 1), d("p", h, p(aa.value), 1), d("div", x, [d("div", g, [d("div", M, [d("span", N, p(v(K)("Pay.TeamPackageName")) + "：", 1), d("span", I, p(v(K)("Pay.TeamMembership")) + p(ea.value), 1)]), d("div", j, [d("span", k, p(v(K)("Pay.TeamSeatCountLabel")) + "：", 1), d("span", $, p(v(K)("Pay.TeamSeatCountUnit", {
              count: H.value
            })), 1)])]), d("div", _, [d("span", R, p(v(K)("Pay.TeamPurchaseDuration")), 1), d("div", U, [d("button", {
              class: "num-btn num-btn-minus",
              disabled: Y.value <= 1,
              onClick: e[0] || (e[0] = a => sa(Y.value - 1))
            }, "−", 8, D), i(n, {
              value: Y.value,
              "onUpdate:value": e[1] || (e[1] = a => Y.value = a),
              min: 1,
              max: 36,
              controls: !1,
              class: "num-input"
            }, null, 8, ["value"]), d("button", {
              class: "num-btn num-btn-plus",
              disabled: Y.value >= 36,
              onClick: e[2] || (e[2] = a => sa(Y.value + 1))
            }, "+", 8, E)]), d("span", S, p(v(L) ? "mo" : "月"), 1)])]), d("div", A, [d("span", F, p(v(K)("Pay.TeamOrderAmount")) + "：", 1), d("span", O, p(X.value) + p(la.value), 1), d("span", W, p(oa.value), 1)]), d("div", q, [d("div", {
              class: "btn-cancel",
              onClick: ra
            }, p(v(K)("Cancel")), 1), d("div", {
              class: f(["btn-pay", {
                "btn-pay-disabled": Z.value || null === z.value
              }]),
              onClick: ma
            }, p(v(K)("Pay.TeamPayNow")), 3)])])])),
            _: 1
          }, 8, ["spinning"])])),
          _: 1
        }, 8, ["open"])
      }
    }
  }), [
    ["__scopeId", "data-v-a292f51d"]
  ]);
export {
  B as
  default
};
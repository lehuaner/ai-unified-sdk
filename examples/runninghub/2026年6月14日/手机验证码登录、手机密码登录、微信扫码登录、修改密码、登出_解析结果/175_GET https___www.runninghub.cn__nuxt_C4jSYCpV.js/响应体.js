import {
  a6 as a,
  Q as e,
  l,
  cA as u,
  g as n,
  r as s,
  j as t,
  V as o,
  o as c,
  aE as m,
  Z as r,
  Y as i,
  K as d,
  a0 as v,
  h as p,
  aq as b,
  O as f
} from "./DqA9KkXm.js";
import {
  u as h
} from "./CYjjx83D.js";
import {
  S as y
} from "./D2thPz91.js";
import {
  _ as C
} from "./Bc7TV4R0.js"; /* empty css        */
import "./DujhOqnv.js";
import "./VPrdNIIw.js";
const P = {
    class: "confirm-content"
  },
  x = {
    class: "confirm-title"
  },
  T = {
    class: "confirm-desc"
  },
  M = {
    class: "confirm-form"
  },
  N = {
    class: "form-card form-card-info"
  },
  w = {
    class: "form-label"
  },
  k = {
    class: "form-value product-name"
  },
  I = {
    class: "form-card"
  },
  g = {
    class: "form-label"
  },
  j = {
    class: "num-input-wrap"
  },
  S = ["disabled"],
  $ = ["disabled"],
  _ = {
    class: "input-unit"
  },
  E = {
    class: "form-card"
  },
  U = {
    class: "form-label"
  },
  A = {
    class: "num-input-wrap"
  },
  D = ["disabled"],
  R = ["disabled"],
  F = {
    class: "input-unit"
  },
  O = {
    class: "order-amount-card"
  },
  W = {
    class: "amount-label"
  },
  q = {
    class: "amount-value"
  },
  B = {
    class: "price-breakdown"
  },
  G = {
    class: "confirm-btns"
  },
  H = f(a({
    __name: "TeamPurchaseConfirmModal",
    props: {
      open: {
        type: Boolean
      },
      product: {},
      productId: {},
      planCode: {},
      actionType: {},
      minSeats: {},
      maxSeats: {},
      teamId: {}
    },
    emits: ["update:open", "confirm"],
    setup(a, {
      emit: f
    }) {
      const H = a,
        K = f,
        {
          t: Q
        } = e(),
        V = l(),
        {
          calculatePrice: X
        } = u(),
        {
          getCurrencySymbol: Y
        } = h(),
        Z = n((() => Y())),
        z = s(1),
        J = s(1),
        L = s(!1),
        aa = s(null),
        ea = n((() => Math.max(1, Number(H.minSeats || 2)))),
        la = n((() => Math.max(ea.value, Number(H.maxSeats || 9999)))),
        ua = n((() => H.product?.productName || "")),
        na = n((() => Number(H.product?.price) || 0)),
        sa = n((() => null != aa.value ? (aa.value / 100).toFixed(2) : "--")),
        ta = n((() => V.value ? `${Z.value}${na.value}/mo x ${z.value}mo x ${J.value} seats` : `${Z.value}${na.value}/月 x ${z.value}个月 x ${J.value}席位`)),
        oa = n({
          get: () => H.open,
          set: a => {
            K("update:open", a)
          }
        });

      function ca(a) {
        const e = Number(a || ea.value);
        return Math.min(la.value, Math.max(ea.value, e))
      }

      function ma(a) {
        J.value = ca(a)
      }

      function ra(a) {
        z.value = Math.min(36, Math.max(1, Math.round(Number(a) || 1)))
      }

      function ia() {
        return Math.round(100 * na.value * J.value * z.value)
      }
      async function da() {
        const a = H.productId || H.product?.teamProductId,
          e = H.planCode || H.product?.productCode;
        if (a || e) {
          L.value = !0;
          try {
            const l = await X({
                ...a ? {
                  productId: a
                } : {},
                planCode: e,
                seatCount: J.value,
                months: z.value,
                calcType: "renew" === H.actionType ? "RENEW" : "upgrade" === H.actionType ? "UPGRADE" : "PURCHASE",
                ...H.teamId ? {
                  teamId: H.teamId
                } : {}
              }),
              u = Number(l?.totalPrice ?? l?.total_price ?? 0);
            aa.value = u > 0 ? u : ia()
          } catch (l) {
            console.warn("[TeamPurchaseConfirmModal] calculate-price failed, using fallback:", l), aa.value = ia()
          } finally {
            L.value = !1
          }
        } else aa.value = ia()
      }

      function va() {
        K("update:open", !1)
      }

      function pa() {
        if (L.value) return;
        const a = aa.value ?? ia();
        K("confirm", {
          months: z.value,
          seatCount: J.value,
          totalPrice: Number((a / 100).toFixed(2)),
          totalPriceCents: a
        })
      }
      return t((() => H.open), (async a => {
        a && (z.value = 1, J.value = ea.value, await da())
      })), t([z, J], (async () => {
        H.open && (z.value = Math.min(36, Math.max(1, Math.round(Number(z.value) || 1))), J.value = ca(J.value), await da())
      })), (a, e) => {
        const l = C,
          u = y,
          n = m;
        return c(), o(n, {
          open: oa.value,
          "onUpdate:open": e[6] || (e[6] = a => oa.value = a),
          footer: null,
          closable: !0,
          centered: !0,
          width: 480,
          wrapClassName: "team-purchase-confirm-modal",
          maskClosable: !0
        }, {
          default: r((() => [i(u, {
            spinning: L.value
          }, {
            default: r((() => [d("div", P, [d("p", x, v(p(Q)("Pay.TeamConfirmPurchaseTitle")), 1), d("p", T, v(p(Q)("Pay.TeamConfirmPurchaseDesc")), 1), d("div", M, [d("div", N, [d("span", w, v(p(Q)("Pay.TeamPackageName")) + "：", 1), d("span", k, v(p(Q)("Pay.TeamMembership")) + v(ua.value), 1)]), d("div", I, [d("span", g, v(p(Q)("Pay.TeamPurchaseDuration")), 1), d("div", j, [d("button", {
              class: "num-btn num-btn-minus",
              disabled: z.value <= 1,
              onClick: e[0] || (e[0] = a => ra(z.value - 1))
            }, "−", 8, S), i(l, {
              value: z.value,
              "onUpdate:value": e[1] || (e[1] = a => z.value = a),
              min: 1,
              max: 36,
              controls: !1,
              class: "num-input"
            }, null, 8, ["value"]), d("button", {
              class: "num-btn num-btn-plus",
              disabled: z.value >= 36,
              onClick: e[2] || (e[2] = a => ra(z.value + 1))
            }, "+", 8, $)]), d("span", _, v(p(V) ? "mo" : "月"), 1)]), d("div", E, [d("span", U, v(p(Q)("Pay.TeamSeatCount")), 1), d("div", A, [d("button", {
              class: "num-btn num-btn-minus",
              disabled: J.value <= ea.value,
              onClick: e[3] || (e[3] = a => ma(J.value - 1))
            }, "−", 8, D), i(l, {
              value: J.value,
              "onUpdate:value": e[4] || (e[4] = a => J.value = a),
              min: ea.value,
              max: la.value,
              controls: !1,
              class: "num-input"
            }, null, 8, ["value", "min", "max"]), d("button", {
              class: "num-btn num-btn-plus",
              disabled: J.value >= la.value,
              onClick: e[5] || (e[5] = a => ma(J.value + 1))
            }, "+", 8, R)]), d("span", F, v(p(V) ? "seats" : "位"), 1)])]), d("div", O, [d("span", W, v(p(Q)("Pay.TeamOrderAmount")) + "：", 1), d("span", q, v(Z.value) + v(sa.value), 1), d("span", B, v(ta.value), 1)]), d("div", G, [d("div", {
              class: "btn-cancel",
              onClick: va
            }, v(p(Q)("Cancel")), 1), d("div", {
              class: b(["btn-pay", {
                "btn-pay-disabled": L.value || null === aa.value
              }]),
              onClick: pa
            }, v(p(Q)("Pay.TeamPayNow")), 3)])])])),
            _: 1
          }, 8, ["spinning"])])),
          _: 1
        }, 8, ["open"])
      }
    }
  }), [
    ["__scopeId", "data-v-9a1ae54f"]
  ]);
export {
  H as
  default
};
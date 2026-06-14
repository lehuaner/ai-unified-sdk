import {
  u as e,
  a6 as a,
  Q as n,
  p as l,
  r as c,
  g as t,
  c7 as o,
  j as r,
  bi as s,
  R as u,
  V as i,
  o as m,
  Z as d,
  e as p,
  $ as g,
  K as v,
  a0 as h,
  a1 as y,
  a2 as E,
  h as A,
  aq as b,
  aE as C,
  O as f
} from "./DqA9KkXm.js"; /* empty css        */
function R() {
  const {
    $Service: a
  } = e(), n = a;
  return {
    checkRedeemCode: function(e) {
      return n.post("/uc/redeem/check", e, {
        directReturn: !0
      }).then((e => e?.data ?? e))
    },
    redeemRebate: function(e) {
      return n.post("/uc/redeem/redeem", e, {
        directReturn: !0
      }).then((e => e?.data ?? e))
    }
  }
}
const _ = {
    key: 0,
    class: "exchange-card-meal-modal-body"
  },
  T = {
    class: "meal-tip-desc"
  },
  M = {
    class: "meal-cards"
  },
  x = ["onClick", "onMouseenter"],
  P = {
    class: "meal-card__content"
  },
  D = {
    class: "meal-card__title"
  },
  I = {
    class: "meal-card__desc"
  },
  U = {
    class: "meal-card__text"
  },
  k = {
    class: "meal-card__text"
  },
  N = {
    key: 0,
    class: "meal-card__check"
  },
  O = {
    class: "meal-note"
  },
  W = {
    class: "meal-footer"
  },
  S = {
    key: 1,
    class: "exchange-tip-body exchange-tip-body--confirm"
  },
  j = {
    class: "exchange-tip-text"
  },
  w = {
    class: "exchange-tip-footer exchange-tip-footer--two"
  },
  Z = {
    key: 2,
    class: "exchange-tip-body exchange-tip-body--success"
  },
  B = {
    class: "exchange-tip-text"
  },
  J = {
    class: "exchange-tip-footer exchange-tip-footer--one"
  },
  K = f(a({
    __name: "ExchangeCardMealModal",
    props: {
      open: {
        type: Boolean
      },
      meals: {
        default: () => [{
          mealId: "coin",
          mealName: "Pay.MealMoneyDuo",
          mealRhCoin: "36000",
          mealWalletAmount: "7",
          mealIconType: "lightning",
          mealHighlightType: "cyan",
          mealCurrency: "CNY"
        }, {
          mealId: "money",
          mealName: "Pay.MealCoinDuo",
          mealRhCoin: "4000",
          mealWalletAmount: "69",
          mealIconType: "coin",
          mealHighlightType: "orange",
          mealCurrency: "CNY"
        }]
      },
      code: {},
      productType: {},
      serviceValue: {},
      productName: {},
      redeemMemberProductName: {},
      redeemMemberProductNameEn: {},
      hasMember: {
        type: Boolean,
        default: !1
      },
      redeemActionType: {
        default: ""
      }
    },
    emits: ["update:open", "confirm"],
    setup(e, {
      emit: a
    }) {
      const {
        t: f,
        locale: K
      } = n(), {
        proxy: G
      } = l(), {
        redeemRebate: L
      } = R();

      function V(e) {
        return {
          id: e.mealId,
          rhCoin: e.mealRhCoin,
          walletAmount: e.mealWalletAmount,
          iconType: e.mealIconType ?? "lightning",
          highlightType: e.mealHighlightType ?? "cyan",
          currency: e.mealCurrency,
          name: "lightning" === e.mealIconType ? f("Pay.MealMoneyDuo") : f("Pay.MealCoinDuo")
        }
      }
      const Y = e,
        F = a,
        Q = c(!1),
        H = c("meal"),
        q = c(null),
        $ = c(null),
        z = c(""),
        X = c(null),
        ee = t((() => {
          const e = "en" === K.value || String(K.value).startsWith("en");
          return e && Y.redeemMemberProductNameEn ? Y.redeemMemberProductNameEn : !e && Y.redeemMemberProductName ? Y.redeemMemberProductName : Y.productName
        })),
        ae = t((() => "meal" === H.value ? f("Pay.SelectMemberPackageToExchange", {
          name: ee.value
        }) : void 0)),
        ne = t((() => {
          if (2 === Y.productType && Y.hasMember) {
            if ("renew" === Y.redeemActionType) return f("Pay.MemberPackageToRenewal");
            if ("update" === Y.redeemActionType) return f("Pay.MemberPackageToUpdate")
          }
          return ""
        })),
        le = t((() => "meal" === H.value ? o() ? 330 : 550 : o() ? 330 : 480)),
        ce = e => "USD" === e || G.$isAIForGoogle && G.$isAI ? "$" : "¥",
        te = t((() => Y.meals.map(V)));

      function oe() {
        if ("meal" !== H.value) return;
        const e = te.value;
        1 === e.length && (q.value = e[0].id)
      }

      function re() {
        H.value = "meal", q.value = null, $.value = null, z.value = "", X.value = null
      }
      r((() => Y.open), (e => {
        Q.value = e, e && (re(), 1 === Y.productType || 3 === Y.productType ? (H.value = "confirm", z.value = Y.serviceValue) : 2 === Y.productType && (H.value = "meal"), oe())
      })), r(Q, (e => {
        F("update:open", e)
      })), r((() => Y.productType), (e => {
        1 === e || 3 === e ? (H.value = "confirm", z.value = Y.serviceValue) : 2 === e && (H.value = "meal", oe())
      }), {
        immediate: !0
      }), r((() => te.value), (() => {
        Q.value && "meal" === H.value && oe()
      }), {
        deep: !0
      });
      const se = t((() => 1 === Y.productType ? f("Pay.ConfirmExchangeContentRH", {
          amount: z.value
        }) : f("Pay.ConfirmExchangeContentWallet", {
          coin: ce(),
          amount: z.value
        }))),
        ue = t((() => {
          if (1 === Y.productType) return f("Pay.ExchangeSuccessMessageRH", {
            amount: z.value
          });
          if (3 === Y.productType) return ce() + f("Pay.ExchangeSuccessMessageWallet", {
            amount: z.value
          });
          if (2 === Y.productType) {
            const e = te.value.find((e => e.id === q.value));
            return ee.value + "-" + e?.name + f("Pay.ExchangeSuccessMessageMember")
          }
          return ""
        })),
        ie = () => {
          Q.value = !1
        },
        me = {
          1901: "User.REDEEM_CODE_INVALID",
          1902: "User.REDEEM_ERROR_TOO_MANY_TRY_LATER",
          1903: "User.REDEEM_CODE_ALREADY_USED",
          1904: "User.REDEEM_CODE_EXPIRED",
          1905: "User.REDEEM_IN_PROGRESS",
          1906: "User.REDEEM_PACKAGE_REQUIRED",
          1907: "User.REDEEM_PACKAGE_INVALID",
          1908: "User.REDEEM_CODE_UNAVAILABLE",
          1909: "User.REDEEM_CANNOT_DOWNGRADE"
        };

      function de(e) {
        var a, n;
        u.error((a = e?.code, n = e?.msg, null != a && me[a] ? f(me[a]) : n ?? f("canvas.uploadFailed")))
      }
      const pe = s((async function() {
        if (null == q.value) return u.error(f("User.REDEEM_PACKAGE_REQUIRED"));
        const e = await L({
          code: Y.code,
          packageRightsId: Number(q.value)
        });
        0 === e?.code ? H.value = "success" : de(e)
      }), 500);
      const ge = s((async function() {
        const e = await L({
          code: Y.code
        });
        0 === e?.code ? H.value = "success" : de(e)
      }), 500);
      const ve = () => {
        Q.value = !1
      };
      return (e, a) => {
        const n = C;
        return m(), i(n, {
          open: Q.value,
          "onUpdate:open": a[3] || (a[3] = e => Q.value = e),
          title: ae.value,
          width: le.value,
          footer: null,
          maskClosable: !1,
          closable: "meal" === H.value,
          class: b(["exchange-card-meal-modal", {
            "exchange-card-meal-modal--confirm": "confirm" === H.value,
            "exchange-card-meal-modal--success": "success" === H.value
          }]),
          onCancel: ie,
          onAfterClose: re,
          centered: ""
        }, {
          default: d((() => ["meal" === H.value ? (m(), p("div", _, [v("div", T, h(ne.value), 1), v("div", M, [(m(!0), p(y, null, E(te.value, (n => (m(), p("div", {
            key: n.id,
            class: b(["meal-card", {
              "meal-card--selected": q.value === n.id,
              "meal-card--hover": $.value === n.id,
              "meal-card__bg-single--lightning": 1 === te.value.length && "lightning" === n.iconType,
              "meal-card__bg-single--coin": 1 === te.value.length && "coin" === n.iconType,
              "meal-card__bg-icon--lightning": te.value.length > 1 && "lightning" === n.iconType,
              "meal-card__bg-icon--coin": te.value.length > 1 && "coin" === n.iconType
            }]),
            onClick: e => q.value = n.id,
            onMouseenter: e => $.value = n.id,
            onMouseleave: a[0] || (a[0] = e => $.value = null)
          }, [v("div", P, [v("p", D, h(n.name), 1), v("p", I, [v("span", {
            class: b(["meal-card__num", "cyan" === n.highlightType ? "meal-card__num--cyan" : ""])
          }, h(n.rhCoin), 3), v("span", U, h(" " + e.$t("User.RHCoins")) + "+", 1), v("span", {
            class: b(["meal-card__num", "orange" === n.highlightType ? "meal-card__num--orange" : ""])
          }, h(ce(n.currency)) + h(n.walletAmount), 3), v("span", k, h(" " + e.$t("Pay.Wallet")), 1)]), q.value === n.id ? (m(), p("div", N, a[4] || (a[4] = [v("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAiCAYAAAAtZZsLAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKuSURBVFiFzZc/TBpRGMB/7x2Yq2IgLmyGWh217e7QDk4Otg5NWjXRvanGpVOrjZOLnTvZCpatQxMn08SBxNXWTWIg3ZiKiRgCx70OiHLc8ecOPPlN3Mf78+P7Hh8PgVcyyZhWLj9DijmUiChUBIgBEc9rOiDcSkmjsgrqGfCklyLN6EwwsxuRRmANWO11htrRVlA721tWUm6gVMwfJSstBWU6vgls+Kdjx1kwsxuRRnAD1JrvRg0EnIJaJfhZoZb917EjbYF0fFOp/pCjscTa2d6yEmL3/nTs3ApWW0nG7zbSjpsSX/c53+S081xn46CaPWHKJKDfsRcAeiLF0PZPAIyp0ZZjJT5nT0+k0PdT1df7KfREqr0gMOeDGw++/LqRq6Hvp1qWO6BnkrGSYdz5D//gzgEDh6eWmArpFD7MU3kUbS5YMsov3F5qamjnuZaLA4jLIkNbPwj8+WuJm9EwhY/zVMZaz5dCyMde5PREiuG3u7asWBbPXRB6n3SUu9x+01YOIIDC9S2l/qAP7hwAUJqZdJD7jsxdOMqZ0XBHe0mlTFeC2nnOdtAbz1czucpY1JUcgCbezW+66X9qJIQZDRM8TlviweN0dWMBw+tx5L+C5X1japTC1ivUSKhjOQAh03HlasY1A4enN+W1fICQjrgsWmKlmUmu1me9bJN3vG51Qu3MNUo2yhUXpikuTnvbRKm87brlhnaZ6UoOEFKcdCVIC8lu5QCU4rfnEtfTWO6r9Vlb2/GChKOeCFInaUbDbW8oHSFE1hhf7J0gDs26G6RSK6bTf5J+QMCRMbF0RJ8K5iuBwErtoe8EJbzk4ets3XOfIERWU/JprbQ1evol8YwQWVPTnpvjt5mrcb+CQmSFaX6qTCx9bTbET8E8kBWIvIITTYlv5YmFk3aT/gMZDPasudhZsAAAAABJRU5ErkJggg==",
            alt: "check",
            class: "meal-card__check-icon"
          }, null, -1)]))) : g("", !0)])], 42, x)))), 128))]), v("p", O, h(e.$t("Pay.MemberPackageMealNote")), 1), v("div", W, [v("button", {
            type: "button",
            class: "meal-btn meal-btn--cancel",
            onClick: ie
          }, h(e.$t("Cancel")), 1), v("button", {
            type: "button",
            class: "meal-btn meal-btn--confirm",
            onClick: a[1] || (a[1] = (...e) => A(pe) && A(pe)(...e))
          }, h(e.$t("Verify")), 1)])])) : "confirm" === H.value ? (m(), p("div", S, [v("p", j, h(se.value), 1), v("div", w, [v("button", {
            type: "button",
            class: "exchange-tip-btn exchange-tip-btn--cancel",
            onClick: ie
          }, h(e.$t("Pay.CancelExchange")), 1), v("button", {
            type: "button",
            class: "exchange-tip-btn exchange-tip-btn--confirm",
            onClick: a[2] || (a[2] = (...e) => A(ge) && A(ge)(...e))
          }, h(e.$t("Pay.ConfirmExchange")), 1)])])) : "success" === H.value ? (m(), p("div", Z, [v("p", B, h(ue.value), 1), v("div", J, [v("button", {
            type: "button",
            class: "exchange-tip-btn exchange-tip-btn--confirm",
            onClick: ve
          }, h(e.$t("Confirm")), 1)])])) : g("", !0)])),
          _: 1
        }, 8, ["open", "title", "width", "closable", "class"])
      }
    }
  }), [
    ["__scopeId", "data-v-ed2d5c1f"]
  ]),
  G = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: K
  }, Symbol.toStringTag, {
    value: "Module"
  }));
export {
  K as E, G as a, R as u
};
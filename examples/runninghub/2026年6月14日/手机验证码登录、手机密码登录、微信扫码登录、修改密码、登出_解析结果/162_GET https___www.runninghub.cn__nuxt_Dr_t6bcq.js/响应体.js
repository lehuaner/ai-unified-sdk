import {
  a6 as e,
  aO as a,
  L as t,
  aN as s,
  r as i,
  T as l,
  p as n,
  Q as r,
  l as o,
  g as c,
  bp as u,
  E as d,
  aC as m,
  e as p,
  o as v,
  K as y,
  a1 as A,
  a2 as P,
  $ as g,
  h as $,
  a0 as I,
  an as f,
  aq as b,
  Y as h,
  cD as k,
  Z as C,
  X as w,
  a3 as T,
  aE as x,
  aK as N,
  V as U,
  O as _
} from "./DqA9KkXm.js";
import {
  r as S
} from "./CuTTmdq_.js";
import {
  d as R
} from "./Ck-r6MN1.js";
import {
  u as F
} from "./CosKXAkU.js"; /* empty css        */
import j from "./T_sQfUXT.js";
import {
  u as B
} from "./APaPEUw_.js";
import {
  _ as K
} from "./Bc7TV4R0.js"; /* empty css        */ /* empty css        */
import "./DujhOqnv.js";
import "./VPrdNIIw.js";
const E = {
    key: 0,
    class: "recharge-wrap",
    id: "recharge-wrap"
  },
  M = {
    class: "card-wrap-wallet"
  },
  D = {
    class: "card-wrap"
  },
  W = {
    class: "pay-wrap"
  },
  Y = {
    class: "pay-l"
  },
  G = {
    class: "pay-r"
  },
  L = {
    key: 0,
    class: "buy-btn btn-disable team-user-btn-disable"
  },
  V = {
    class: "text"
  },
  H = {
    class: "settlement-amount"
  },
  O = {
    class: "unit"
  },
  Q = {
    class: "product-description"
  },
  X = {
    class: "description-intro"
  },
  q = {
    class: "description-content"
  },
  Z = {
    class: "description-item"
  },
  z = {
    class: "item-title"
  },
  J = {
    class: "item-content"
  },
  ee = {
    class: "api-intro"
  },
  ae = {
    class: "api-method"
  },
  te = {
    class: "api-billing"
  },
  se = {
    class: "description-item"
  },
  ie = {
    class: "item-title"
  },
  le = {
    class: "item-content"
  },
  ne = {
    class: "api-intro"
  },
  re = {
    class: "api-billing-title"
  },
  oe = {
    class: "api-billing-list"
  },
  ce = {
    class: "api-usage-title"
  },
  ue = {
    class: "api-usage-list"
  },
  de = {
    class: "usage-sub-item"
  },
  me = {
    class: "usage-sub-item"
  },
  pe = {
    class: "product-description"
  },
  ve = {
    class: "grid-wrap"
  },
  ye = {
    class: "api-info-table"
  },
  Ae = {
    class: "table-inner"
  },
  Pe = {
    class: "table-cell index-cell"
  },
  ge = {
    class: "table-cell"
  },
  $e = {
    class: "table-cell"
  },
  Ie = {
    class: "table-cell"
  },
  fe = {
    key: 0,
    class: "table-cell"
  },
  be = {
    class: "table-cell index-cell"
  },
  he = {
    class: "table-cell api-type"
  },
  ke = {
    class: "table-cell"
  },
  Ce = {
    class: "table-cell"
  },
  we = {
    key: 0,
    class: "table-cell"
  },
  Te = {
    key: 1,
    class: "m-recharge-wrap"
  },
  xe = {
    class: "card-wrap"
  },
  Ne = ["onClick"],
  Ue = {
    key: 0,
    class: "price"
  },
  _e = ["src"],
  Se = {
    key: 1,
    class: "custom-card-label"
  },
  Re = ["src"],
  Fe = {
    class: "custom-card-amount"
  },
  je = {
    key: 1,
    class: "custom-card-text"
  },
  Be = {
    class: "footer"
  },
  Ke = {
    class: "m-btn-box"
  },
  Ee = {
    class: "f-l"
  },
  Me = {
    style: {
      display: "block"
    }
  },
  De = ["src"],
  We = {
    class: "price-box"
  },
  Ye = {
    key: 0,
    class: "f-r"
  },
  Ge = {
    class: "protocol"
  },
  Le = {
    class: "agreement"
  },
  Ve = {
    class: "m-custom-modal-body"
  },
  He = {
    class: "m-custom-modal-tip"
  },
  Oe = {
    class: "m-custom-modal-input-wrap"
  },
  Qe = {
    class: "m-custom-modal-prefix"
  },
  Xe = {
    class: "m-custom-modal-actions"
  },
  qe = 5e7,
  Ze = _(e({
    __name: "ApiRecharge",
    props: {
      isAIForGoogle: Boolean,
      isPc: Boolean
    },
    emits: ["buyAmount"],
    setup(e, {
      expose: _,
      emit: Ze
    }) {
      const {
        productListResV2: ze
      } = a();
      t();
      const Je = s(),
        {
          thirdPartyConfigRes: ea
        } = B(),
        aa = i([]),
        {
          dataLoginUserInfo: ta
        } = l("user"),
        sa = e,
        ia = Ze,
        {
          proxy: la
        } = n(),
        {
          t: na
        } = r(),
        ra = o(),
        oa = c((() => ("en_US" === ta.userFlag || !ta.userFlag) && la.$isAI)),
        {
          formatCost: ca
        } = F(oa, ra),
        ua = i(!1);
      i(null), i(0);
      const da = u({
          list: [],
          currentItem: null,
          select: void 0,
          customAmount: void 0
        }),
        ma = c((() => [...da.list.filter((e => 218 !== e?.id && 219 !== e?.id)), {
          id: la.$isAI && oa.value ? 219 : 218,
          productName: "",
          price: 0,
          isHaveData: !1
        }])),
        pa = c((() => {
          const e = da.customAmount,
            a = null != e ? Number(e) : NaN;
          return !Number.isNaN(a) && a >= 10 && a <= qe ? a : da.currentItem?.price ?? 0
        })),
        va = i(!1),
        ya = i(null),
        Aa = e => {
          if (da.currentItem = e, da.customAmount = void 0, 218 === e.id || 219 === e.id) {
            if (!sa.isPc) return ya.value = e.price > 0 ? e.price : null, void(va.value = !0);
            da.customAmount = e.price > 0 ? e.price : void 0
          } else da.customAmount = void 0
        },
        Pa = () => {
          const e = ya.value;
          null != e && e >= 10 && e <= qe ? ($a(e), va.value = !1) : N.warning(na("Pay.PleaseEnterRechargeAmount"))
        },
        ga = () => {
          va.value = !1, ya.value = null, Ia()
        },
        $a = e => {
          da.customAmount = e, da.currentItem.isHaveData = !0, da.currentItem.productName = e.toString(), da.currentItem.price = e
        },
        Ia = () => {
          da.currentItem = null, da.customAmount = void 0
        },
        fa = c((() => aa.value?.filter((e => e.apiType && "" !== e.apiType.trim())))),
        ba = c((() => la?.$isAI)),
        ha = c((() => ba.value ? "80px 350px 200px 300px 1fr" : "80px 350px 250px 1fr"));
      d((() => {}));
      (async () => {
        const e = await ea({});
        e && Array.isArray(e) && (aa.value = e)
      })();
      const ka = () => {
          window.open("/third-party-fees", "_blank")
        },
        Ca = () => {
          window.open("/enterprise-api/sharedApi", "_blank")
        },
        wa = c((() => la.$isAI && sa.isAIForGoogle ? "$" : "¥")),
        Ta = async () => {
          da.list = [], da.currentItem = {};
          const e = await ze({
            productType: 3
          });
          da.list = e, e?.length && (da.currentItem = e[0])
        };
      Ta();
      const xa = c((() => la.$isAI && oa.value ? "USD" : "CNY")),
        Na = function(e, a) {
          let t;
          return function(...s) {
            const i = this;
            clearTimeout(t), t = setTimeout((() => {
              e.apply(i, s)
            }), a)
          }
        }((() => {
          if (!ua.value) return N.warning(na("ApiKey.sureAgreement"));
          if (!(null != da.currentItem && da.currentItem.price > 0)) return null == da.currentItem ? void N.warning({
            content: la.$t("Pay.PleaseSelectRechargeAmount"),
            duration: 3
          }) : void N.warning({
            content: la.$t("Pay.PleaseEnterRechargeAmount"),
            duration: 3
          });
          if (null != da.customAmount && da.customAmount > 0) {
            const e = Math.round(100 * da.customAmount);
            if (e < 1e3 || e > 5e9) return;
            ia("buyAmount", {
              isCustomAmount: !0,
              id: 218,
              price: da.customAmount,
              moneyInCents: e,
              currency: xa.value
            })
          } else da.currentItem && da.currentItem?.id && ia("buyAmount", da.currentItem)
        }), 300),
        Ua = () => {
          window.open("/rh-pro-api-agreement", "_blank")
        };
      return _({
        getProductList: Ta
      }), (a, t) => {
        const s = k,
          i = m("router-link"),
          l = K,
          n = x;
        return e.isPc ? (v(), p("div", E, [y("div", M, [y("div", D, [(v(!0), p(A, null, P(ma.value, (e => (v(), U(j, {
          key: e.id,
          item: e,
          "is-en": $(ra),
          "is-selected": da.currentItem?.id === e.id,
          "initial-custom-amount": da.currentItem?.id === e.id ? da.customAmount : void 0,
          isAIForGoogle: oa.value,
          onSelect: Aa,
          onConfirm: $a,
          onCancel: Ia
        }, null, 8, ["item", "is-en", "is-selected", "initial-custom-amount", "isAIForGoogle"])))), 128))])]), y("div", W, [y("div", Y, [g("", !0)]), y("div", G, [$(Je).isInTeamSpace && !$(Je).isAdmin ? (v(), p("div", L, I(a.$t("Pay.YouAreTeamUser")), 1)) : (v(), p(A, {
          key: 1
        }, [y("span", V, I(a.$t("Pay.payments")), 1), y("span", H, [y("span", O, I(wa.value), 1), f(I(pa.value.toFixed(2)), 1)]), y("div", {
          class: "buy-btn",
          onClick: t[1] || (t[1] = (...e) => $(Na) && $(Na)(...e))
        }, I(a.$t("Pay.Refill")), 1)], 64))]), y("div", {
          class: b(["agreement", {
            "team-user-agreement": $(Je).isInTeamSpace && !$(Je).isAdmin
          }])
        }, [h(s, {
          checked: ua.value,
          "onUpdate:checked": t[2] || (t[2] = e => ua.value = e)
        }, {
          default: C((() => [f(I(a.$t("Earnings.ReadAndAgree")) + " ", 1), y("span", {
            style: {
              color: "#02dba3"
            },
            onClick: w(Ua, ["prevent", "stop"])
          }, I(a.$t("ApiKey.ProductServiceAgreement")), 1)])),
          _: 1
        }, 8, ["checked"])], 2)]), y("div", Q, [y("h2", null, I(a.$t("Pay.WalletUsageDescription")), 1), y("div", X, I(a.$t("Pay.WalletMainUsage")), 1), y("div", q, [y("div", Z, [y("div", z, [f(I(a.$t("Pay.SharedAPIConsumption")) + " ", 1), y("div", {
          class: "view-more",
          onClick: Ca
        }, I(a.$t("Pay.ViewMore")), 1)]), y("div", J, [y("div", ee, I(a.$t("Pay.SharedAPIIntro")), 1), y("div", ae, I(a.$t("Pay.SharedAPICallMethod")), 1), y("div", te, I(a.$t("Pay.SharedAPIBilling")), 1)])]), y("div", se, [y("div", ie, [f(I(a.$t("Pay.ThirdPartyAPIConsumption")) + " ", 1), y("div", {
          class: "view-more",
          onClick: ka
        }, I(a.$t("Pay.ViewMore")), 1)]), y("div", le, [y("div", ne, I(a.$t("Pay.ThirdPartyAPIIntro")), 1), y("div", re, I(a.$t("Pay.ThirdPartyAPIBillingMethod")), 1), y("ul", oe, [y("li", null, I(a.$t("Pay.ThirdPartyAPIBillingByCall")), 1), y("li", null, I(a.$t("Pay.ThirdPartyAPIFreeQuota")), 1)]), y("div", ce, I(a.$t("Pay.ThirdPartyAPIUsageInstructions")), 1), y("ul", ue, [y("li", null, [f(I(a.$t("Pay.ThirdPartyAPIUsageNote1")) + " ", 1), y("div", de, "① " + I(a.$t("Pay.ThirdPartyAPIUsageNote1Runtime")), 1), y("div", me, "② " + I(a.$t("Pay.ThirdPartyAPIUsageNote1Call")), 1)]), y("li", null, I(a.$t("Pay.ThirdPartyAPIUsageNote2")), 1)])])])])]), y("div", pe, [y("h2", null, I(a.$t("ApiKey.ThirdPartyCallFeeTitle")), 1), y("div", ve, [y("div", ye, [y("div", Ae, [y("div", {
          class: "table-row header",
          style: T({
            gridTemplateColumns: ha.value
          })
        }, [y("div", Pe, I(a.$t("Common.Index")), 1), y("div", ge, I(a.$t("Workflow.TaskConsumptionNoticeApiType")), 1), y("div", $e, I(a.$t("Workflow.TaskConsumptionNoticeFreeCallTimes")), 1), y("div", Ie, I(a.$t("Pay.ApiKeyCallFee")), 1), a.$isAI ? (v(), p("div", fe, "ComfyUI Node")) : g("", !0)], 4), (v(!0), p(A, null, P(fa.value, ((e, t) => (v(), p("div", {
          class: "table-row",
          style: T({
            gridTemplateColumns: ha.value
          }),
          key: e.id || t
        }, [y("div", be, I(t + 1), 1), y("div", he, I(e.apiType), 1), y("div", ke, I(e.freeUsageCount > 0 ? a.$t("Workflow.FreeCallTimes", {
          freeTimes: e.freeUsageCount
        }) : e.freeUsageCount < 0 ? a.$t("ApiKey.unrestricted") : "0"), 1), y("div", Ce, I($(ca)(e)), 1), a.$isAI ? (v(), p("div", we, I(e.description || "-"), 1)) : g("", !0)], 4)))), 128))])])])])])) : (v(), p("div", Te, [y("div", xe, [(v(!0), p(A, null, P(ma.value, ((e, t) => (v(), p("div", {
          key: e.id,
          class: b(["card-item", {
            "active-card": da.currentItem?.id === e.id
          }]),
          onClick: a => Aa(e)
        }, [218 !== e.id && 219 !== e.id ? (v(), p("div", Ue, [y("img", {
          class: b(a.$isAI && oa.value ? "en-unit-item" : "cn-unit-item"),
          src: a.$isAI && oa.value ? $(R) : $(S)
        }, null, 10, _e), y("span", null, I(e?.productName), 1)])) : (v(), p("div", Se, [e?.isHaveData ? (v(), p(A, {
          key: 0
        }, [y("img", {
          class: b(a.$isAI && oa.value ? "en-unit-item" : "cn-unit-item"),
          src: a.$isAI && oa.value ? $(R) : $(S)
        }, null, 10, Re), y("span", Fe, I(e?.productName), 1)], 64)) : (v(), p("span", je, I(a.$t("Pay.CustomRechargeAmount")), 1))]))], 10, Ne)))), 128))]), y("footer", Be, [y("div", Ke, [y("div", Ee, [y("span", Me, [y("img", {
          class: b(a.$isAI && oa.value ? "en-unit" : "cn-unit"),
          src: a.$isAI && oa.value ? $(R) : $(S)
        }, null, 10, De), y("span", We, I(pa.value.toFixed(2)), 1)])]), !$(Je).isInTeamSpace || $(Je).isAdmin ? (v(), p("div", Ye, [y("div", {
          class: "btn",
          onClick: t[3] || (t[3] = e => $(Na)())
        }, I(a.$t("Pay.buy-m")), 1)])) : g("", !0)]), y("div", Ge, [f(I(a.$t("Pay.BeforePayAgreement").split("#")[0]) + " ", 1), h(i, {
          class: "a-link",
          target: "_blank",
          to: "/protocol"
        }, {
          default: C((() => [f(I(a.$t("Pay.TermsOfUse")), 1)])),
          _: 1
        }), f(" " + I(a.$t("Pay.BeforePayAgreement").split("#")[1]) + " ", 1), h(i, {
          class: "a-link",
          target: "_blank",
          to: "/policy"
        }, {
          default: C((() => [f(I(a.$t("Pay.PrivacyPolicy")), 1)])),
          _: 1
        }), f(" " + I(a.$t("Pay.BeforePayAgreement").split("#")[2]), 1)]), y("div", Le, [h(s, {
          checked: ua.value,
          "onUpdate:checked": t[4] || (t[4] = e => ua.value = e)
        }, {
          default: C((() => [f(I(a.$t("Earnings.ReadAndAgree")) + " ", 1), h(i, {
            style: {
              color: "#02dba3"
            },
            target: "_blank",
            to: "/rh-pro-api-agreement"
          }, {
            default: C((() => [f(I(a.$t("ApiKey.ProductServiceAgreement")), 1)])),
            _: 1
          })])),
          _: 1
        }, 8, ["checked"])])]), h(n, {
          open: va.value,
          "onUpdate:open": t[6] || (t[6] = e => va.value = e),
          title: a.$t("Pay.CustomRechargeAmount"),
          footer: null,
          centered: "",
          wrapClassName: "m-custom-amount-modal",
          width: 300
        }, {
          default: C((() => [y("div", Ve, [y("p", He, I(a.$t("Pay.RefillAmount")) + ": 10 - " + I(a.$t("Pay.50MillionYuan")), 1), y("div", Oe, [y("span", Qe, I(a.$isAI && oa.value ? "$" : "¥"), 1), h(l, {
            value: ya.value,
            "onUpdate:value": t[5] || (t[5] = e => ya.value = e),
            min: 10,
            max: 5e7,
            precision: 0,
            controls: !1,
            placeholder: a.$t("Pay.EnterRechargeAmount"),
            class: "m-custom-modal-input"
          }, null, 8, ["value", "placeholder"])]), y("div", Xe, [y("button", {
            type: "button",
            class: "m-custom-modal-cancel",
            onClick: ga
          }, I(a.$t("Pay.Cancel")), 1), y("button", {
            type: "button",
            class: "m-custom-modal-confirm",
            onClick: Pa
          }, I(a.$t("Pay.Confirm")), 1)])])])),
          _: 1
        }, 8, ["open", "title"])]))
      }
    }
  }), [
    ["__scopeId", "data-v-1c7fabf5"]
  ]);
export {
  Ze as
  default
};
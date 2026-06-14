import {
  a6 as e,
  n as a,
  p as t,
  g as i,
  r as l,
  j as s,
  e as n,
  o as u,
  K as o,
  $ as c,
  a0 as m,
  X as v,
  Y as r,
  h as d,
  aq as p,
  aK as y,
  O as f
} from "./DqA9KkXm.js";
import {
  _ as A
} from "./Bc7TV4R0.js"; /* empty css        */
import "./DujhOqnv.js";
import "./VPrdNIIw.js";
const C = {
    class: "wallet-card-item-wrapper"
  },
  $ = {
    key: 0,
    class: "price-value"
  },
  k = {
    key: 0,
    class: "price-value-title"
  },
  b = {
    key: 1,
    class: "price-value-sub"
  },
  P = {
    key: 2,
    class: "price-value-title-edit"
  },
  w = {
    class: "price"
  },
  g = {
    key: 3,
    class: "custom-amount-tip"
  },
  D = {
    key: 1,
    class: "price"
  },
  H = {
    key: 2,
    class: "wallet-inline-view"
  },
  h = {
    class: "inline-input-wrap"
  },
  j = {
    class: "input-prefix"
  },
  S = {
    class: "inline-actions"
  },
  I = f(e({
    __name: "WalletCardItem",
    props: {
      item: {},
      isEn: {
        type: Boolean,
        default: !1
      },
      isSelected: {
        type: Boolean,
        default: !1
      },
      isAIForGoogle: {
        type: Boolean,
        default: !1
      },
      initialCustomAmount: {
        default: void 0
      }
    },
    emits: ["select", "confirm", "cancel", "inlineViewVisible"],
    setup(e, {
      emit: f
    }) {
      const I = e,
        _ = f,
        x = a(I, "isAIForGoogle"),
        {
          proxy: R
        } = t(),
        V = i((() => 218 === I.item?.id || 219 === I.item?.id)),
        B = l(null),
        E = l(!0),
        F = l(!1);
      s((() => I.isSelected), (e => {
        e ? (B.value = I.initialCustomAmount ?? null, E.value = !I.item?.isHaveData, F.value = !1) : (B.value = null, E.value = !0, F.value = !1)
      }), {
        immediate: !0
      }), s((() => I.initialCustomAmount), (e => {
        I.isSelected && (B.value = e ?? null)
      }));
      const G = i((() => V.value && I.isSelected && E.value));

      function K() {
        _("select", I.item)
      }

      function N(e) {
        B.value = e
      }

      function W() {
        F.value ? (E.value = !1, F.value = !1) : _("cancel")
      }

      function X() {
        F.value = !0, E.value = !0, B.value = I.item?.price ?? I.initialCustomAmount ?? null
      }

      function Y() {
        const e = B.value;
        null != e && e >= 1 ? (_("confirm", e), E.value = !1, F.value = !1) : y.warning({
          content: R.$t("Pay.PleaseEnterRechargeAmount"),
          duration: 3
        })
      }
      return s(G, (e => {
        _("inlineViewVisible", e)
      }), {
        immediate: !0
      }), (e, a) => {
        const t = A;
        return u(), n("div", C, [o("div", {
          class: p(["wallet-card-item card-item", [V.value && !e.item?.isHaveData ? "card-item-custom-amount" : "", V.value && e.item?.isHaveData ? "card-item-custom-amount-edit" : "", x.value ? "card-item-en" : "card-item-cn", e.isSelected ? "active-card" : ""]]),
          onClick: K
        }, [V.value ? (u(), n("div", $, [e.item?.isHaveData ? c("", !0) : (u(), n("div", k, m(e.$t("Pay.CustomRechargeAmount")), 1)), e.item?.isHaveData ? c("", !0) : (u(), n("div", b, m(e.$t("Pay.RefillAmount")) + " : 10 - " + m(e.$t("Pay.50MillionYuan")), 1)), e.item?.isHaveData ? (u(), n("div", P, [o("div", w, m(e.item?.productName), 1), o("div", {
          class: "btn-inline-edit",
          onClick: v(X, ["stop"])
        }, m(e.$t("Pay.Amend")), 1)])) : c("", !0), e.item?.isHaveData ? (u(), n("div", g, m(e.$t("Pay.CustomAmountTip")), 1)) : c("", !0)])) : (u(), n("div", D, m(e.item?.productName), 1)), V.value && e.isSelected && E.value ? (u(), n("div", H, [o("div", h, [o("span", j, m(d(R).$isAI && x.value ? "$" : "¥"), 1), r(t, {
          value: B.value,
          min: 10,
          max: 5e7,
          precision: 0,
          controls: !1,
          placeholder: e.$t("Pay.EnterRechargeAmount"),
          class: "inline-amount-input",
          "onUpdate:value": N,
          size: "small"
        }, null, 8, ["value", "placeholder"])]), o("div", S, [o("button", {
          type: "button",
          class: "btn-inline-cancel",
          onClick: v(W, ["stop"])
        }, m(e.$t("Pay.Cancel")), 1), o("button", {
          type: "button",
          class: "btn-inline-confirm",
          onClick: v(Y, ["stop"])
        }, m(e.$t("Pay.Confirm")), 1)])])) : c("", !0)], 2)])
      }
    }
  }), [
    ["__scopeId", "data-v-49ec9674"]
  ]);
export {
  I as
  default
};
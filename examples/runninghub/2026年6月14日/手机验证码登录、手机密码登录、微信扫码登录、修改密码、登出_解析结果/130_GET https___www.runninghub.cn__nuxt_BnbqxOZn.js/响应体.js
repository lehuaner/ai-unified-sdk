import {
  _ as e,
  p as r
} from "./DuwObkRW.js";
import {
  p as o,
  R as t
} from "./VMH815w8.js";
import {
  r as a
} from "./CuTTmdq_.js";
import {
  D as n,
  Y as l
} from "./C1262OH_.js";
import {
  a6 as u,
  T as s,
  p as c,
  l as d,
  g as i,
  Q as p,
  r as m,
  j as I,
  e as y,
  o as v,
  aq as f,
  K as g,
  a0 as N,
  Y as P,
  O as A,
  L as S,
  aN as h,
  aO as C,
  bp as b,
  eH as R,
  M,
  ak as U,
  aH as _,
  aK as k,
  eI as w,
  cC as T,
  aC as $,
  V as D,
  aE as F,
  Z as L,
  a1 as E,
  a2 as x,
  h as V,
  ap as W,
  an as G,
  $ as O
} from "./DqA9KkXm.js";
import {
  _ as Y
} from "./2HXpwKUB.js"; /* empty css        */
import {
  _ as B
} from "./Bc7TV4R0.js"; /* empty css        */ /* empty css        */
const j = {
    class: "custom-amount-label"
  },
  X = {
    class: "custom-amount-input-wrap"
  },
  H = A(u({
    __name: "RHCustomAmount",
    props: {
      modelValue: {}
    },
    emits: ["update:modelValue", "blur"],
    setup(e, {
      emit: r
    }) {
      const {
        dataLoginUserInfo: o
      } = s("user"), {
        proxy: t
      } = c();
      d();
      const a = i((() => ("en_US" === o.userFlag || !o.userFlag) && t.$isAI)),
        n = e,
        l = r,
        {
          t: u,
          locale: A
        } = p(),
        S = i((() => {
          const e = "zh" === A.value || String(A.value).startsWith("zh");
          return t.$isAI && a.value ? e ? "美元" : "dollars" : e ? "元" : "yuan"
        })),
        h = m(n.modelValue ?? null),
        C = m(null),
        b = i((() => {
          const e = n.modelValue;
          return null != e ? Number(e) : void 0
        })),
        R = e => {
          if (null == e) return null;
          const r = Number(e);
          return Number.isNaN(r) || r < 0 || !Number.isInteger(r) ? u("Pay.CustomAmountInvalidError") : r < 10 ? u("Pay.CustomAmountMinError", {
            unit: S.value
          }) : r > 5e7 ? u("Pay.CustomAmountMaxError", {
            unit: S.value
          }) : null
        };

      function M(e) {
        if (null == e || "" === e) return h.value = null, C.value = null, void l("update:modelValue", null);
        const r = "number" == typeof e ? e : Number(e),
          o = Number.isNaN(r) ? null : r;
        h.value = o, C.value = R(o), l("update:modelValue", o)
      }

      function U() {
        const e = h.value,
          r = null == e || "number" != typeof e || Number.isNaN(e) ? null : e;
        l("blur", r)
      }

      function _(e) {
        const r = e.key,
          o = e.ctrlKey || e.metaKey;
        ["Backspace", "Delete", "Tab", "Enter", "Escape"].includes(r) || r.startsWith("Arrow") || o && ["a", "c", "v", "x", "A", "C", "V", "X"].includes(r) || /^[0-9]$/.test(r) || e.preventDefault()
      }

      function k(e) {
        e.preventDefault();
        const r = (e.clipboardData?.getData("text") || "").replace(/\D/g, "");
        if (r) {
          const e = parseInt(r, 10);
          Number.isNaN(e) || M(e)
        }
      }
      return I((() => n.modelValue), (e => {
        h.value = null != e ? Number(e) : null, C.value = R(e ?? null)
      }), {
        immediate: !0
      }), (e, r) => {
        const o = B;
        return v(), y("div", {
          class: f(["custom-amount-wrap", {
            "custom-amount-wrap--error": !!C.value
          }])
        }, [g("span", j, N(e.$t("Pay.CustomAmountLabel")), 1), g("div", X, [P(o, {
          class: f(["custom-amount-input", {
            "custom-amount-input--error": !!C.value
          }]),
          value: b.value,
          "onUpdate:value": M,
          onBlur: U,
          onKeydown: _,
          onPaste: k,
          placeholder: e.$t("Pay.CustomAmountPlaceholder"),
          controls: !1,
          step: 1,
          precision: 0
        }, null, 8, ["class", "value", "placeholder"])]), g("span", {
          class: f(["custom-amount-hint", {
            "custom-amount-hint--error": !!C.value
          }])
        }, N(C.value), 3)], 2)
      }
    }
  }), [
    ["__scopeId", "data-v-6144a141"]
  ]),
  q = {
    class: "content"
  },
  Q = {
    class: "packages"
  },
  K = ["onClick"],
  z = {
    class: "pkg-top"
  },
  Z = ["src"],
  J = {
    class: "coins"
  },
  ee = {
    key: 0,
    class: "stripe-pay-box"
  },
  re = {
    class: "stripe-pay-price"
  },
  oe = {
    class: "price-unit"
  },
  te = {
    class: "stripe-pay-btn"
  },
  ae = {
    key: 0,
    class: "pay-channel-box"
  },
  ne = {
    key: 0,
    class: "pay-channel-items"
  },
  le = ["onClick"],
  ue = ["src"],
  se = {
    class: "pay-content"
  },
  ce = {
    class: "qr-box"
  },
  de = {
    class: "pay-right"
  },
  ie = {
    class: "price-line"
  },
  pe = ["src"],
  me = {
    class: "price"
  },
  Ie = {
    class: "wechat-tip"
  },
  ye = {
    key: 0,
    class: "text"
  },
  ve = ["src"],
  fe = {
    class: "text"
  },
  ge = ["src"],
  Ne = {
    class: "text"
  },
  Pe = {
    class: "agreements"
  },
  Ae = {
    class: "rh-cor-trf-btn-wrap"
  },
  Se = A(u({
    __name: "WalletRechargeModal",
    props: {
      open: {
        type: Boolean
      }
    },
    emits: ["close", "recharge"],
    setup(u, {
      emit: A
    }) {
      const B = S(),
        j = h(),
        {
          productListResV2: X,
          orderCreateRes: Se,
          orderPayRes: he,
          orderQueryRes: Ce,
          reportEvent: be
        } = C(),
        Re = u,
        Me = A,
        {
          t: Ue
        } = p(),
        _e = d(),
        {
          proxy: ke
        } = c(),
        {
          dataLoginUserInfo: we,
          onGetUserInfo: Te,
          onShowLoginRegisterModal: $e
        } = s("user"),
        De = i((() => "en_US" === we.userFlag || !we.userFlag)),
        Fe = i((() => Re.open)),
        Le = i((() => {
          const e = Be.currentItem,
            r = Be.orderInfo;
          return e?.id ? {
            orderId: r?.orderNo ?? "",
            orderService: e?.productName ?? e?.serviceValue ?? "",
            activatedAccount: "",
            paymentAmount: String(r?.orderMoney ?? e?.price ?? 0)
          } : null
        })),
        Ee = m(["ALIPAY", ke.$isAI ? "WXGLOBAL" : "WX"]),
        xe = m("ALIPAY"),
        Ve = () => {
          const e = Be.currentItem;
          return e?.currency ? "USD" === e.currency ? "STRIPE" : xe.value : ke.$isAI && De.value ? "STRIPE" : xe.value
        },
        We = () => {
          Re.open && Be.currentItem?.id && (Ge && (clearInterval(Ge), Ge = null), Oe && (clearInterval(Oe), Oe = null), qe())
        };
      I((() => Re.open), (e => {
        e && Be.currentItem && Be.currentItem?.id && qe()
      }));
      let Ge = null,
        Oe = null;
      const Ye = e => {
          e || (Ge && clearInterval(Ge), Oe && clearInterval(Oe), Me("close"))
        },
        Be = b({
          list: [],
          currentItem: {},
          customAmount: void 0,
          payResultFlag: !1,
          orderInfo: {
            prepay_id: "",
            openid: "",
            orderNo: "",
            prePayId: "",
            qrCodeUrl: "",
            QRcodeStatus: "loading",
            countDownNum: 0,
            orderMoney: 0,
            offsetMoney: 0,
            producePrice: 0,
            paySucMessage: "",
            orderPayObj: null,
            displayCancelSub: !1,
            modalSubLoading: !1,
            loadingPayment: !1,
            h5PayUrl: ""
          }
        }),
        je = i((() => {
          const e = Number(Be.orderInfo.orderMoney);
          if (e > 0) return e;
          const r = Be.customAmount;
          return null != r && r > 0 && Number.isFinite(Number(r)) ? Number(r) : Number(Be.currentItem?.price) || 0
        })),
        Xe = i((() => {
          const e = Number(Be.orderInfo.orderMoney);
          if (e > 0) return e;
          const r = Be.customAmount;
          return null != r && r > 0 && Number.isFinite(Number(r)) ? Number(r) : Number(Be.currentItem?.price) || 0
        })),
        He = i((() => {
          const e = Ee.value;
          if (je.value <= 5e4) return e;
          const r = e.filter((e => !String(e).includes("WX")));
          return r.length ? r : e
        })),
        qe = async (e = !1) => {
          try {
            const r = He.value;
            r.length && !r.includes(xe.value) && (xe.value = r[0]);
            let o = Ve(),
              t = Be.currentItem?.exclusiveParams ?? {};
            const a = (() => {
                const e = Be.customAmount;
                if (null == e || e <= 0 || !Number.isFinite(Number(e))) return null;
                const r = Math.round(100 * Number(e));
                return r < 1e3 || r > 5e9 ? null : r
              })(),
              n = null != a,
              l = ke.$isAI && De.value ? "USD" : "CNY",
              u = n ? {
                productId: "STRIPE" === o ? R.CUSTOM_AMOUNT_STRIPE : R.CUSTOM_AMOUNT_CN,
                money: String(a),
                currency: l,
                payChannel: o,
                ...t
              } : {
                productId: Be.currentItem?.id,
                payChannel: o,
                ...t
              },
              s = await Se(u).catch((e => {}));
            Be.orderInfo.orderNo = s.orderNo, Be.orderInfo.prePayId = s.prePayId, await Ke(e)
          } catch (r) {
            console.warn(r)
          }
        };
      I(He, (e => {
        e.length && (e.includes(xe.value) || (Ge && (clearInterval(Ge), Ge = null), Oe && (clearInterval(Oe), Oe = null), xe.value = e[0], Re.open && Be.currentItem?.id && qe()))
      }));
      const Qe = () => {
          qe(!0)
        },
        Ke = async (e = !1) => {
          try {
            const r = Ve();
            let o = Be.currentItem?.exclusiveParams ?? {},
              t = {
                orderNo: Be.orderInfo.orderNo,
                prePayId: Be.orderInfo.prePayId,
                payChannel: r,
                clientType: 0,
                openid: Be.orderInfo.openid || null,
                thirdProductId: Be.currentItem?.thirdProductId,
                ...o
              };
            ke.$isAI && "WXGLOBAL" === r && delete t.prePayId, _e.value ? M(2, {
              code: "P-EN-1006",
              orderId: Be.orderInfo.orderNo,
              productId: Be.currentItem?.id
            }) : M(3, {
              code: "P-RH-1005",
              orderId: Be.orderInfo.orderNo,
              productId: Be.currentItem?.id
            }), M(4, {
              code: "P-RH-1007",
              orderId: Be.orderInfo.orderNo,
              productId: Be.currentItem?.id
            });
            const a = await he(t).catch((e => {
              M(1, {
                code: "P-RH-1008",
                orderId: Be.orderInfo.orderNo,
                productId: Be.currentItem?.id,
                err: e
              })
            }));
            if (M(1, {
                code: "pay-order-pay",
                ...a
              }), Be.orderInfo.openid && localStorage.setItem("RH—WX-USED-CODE", Be.orderInfo.openid), Be.orderInfo.h5PayUrl = a.payUrl, Be.orderInfo.qrCodeUrl = a.payUrl || a, Be.orderInfo.QRcodeStatus = "active", Be.orderInfo.countDownNum = a.expireSeconds || 180, Be.orderInfo.orderMoney = a.orderMoney || 0, Be.orderInfo.offsetMoney = a.offsetMoney || 0, Be.orderInfo.producePrice = a.producePrice || 0, Be.orderInfo.prepay_id = a.prepay_id || "", be({
                eventName: "CLICK_PAY_PRODUCT",
                eventBody: {
                  userId: we.userId,
                  orderNo: Be.orderInfo.orderNo,
                  productCode: Be.currentItem?.productCode,
                  price: Be.currentItem?.price,
                  productId: Be.currentItem?.id,
                  genResult: a?.payUrl ? 0 : 1
                }
              }).catch((e => console.error(e))), Ge && clearInterval(Ge), Ge = U((() => {
                0 === Be.orderInfo.countDownNum ? (Ge && clearInterval(Ge), Oe && clearInterval(Oe), Be.orderInfo.QRcodeStatus = "expired", Be.payResultFlag || w((e => e.trackIAP({
                  orderId: Be.orderInfo.orderNo,
                  payAmount: Be.orderInfo.orderMoney ?? Be.currentItem?.price ?? 0,
                  currencyType: B.isAIForGoogle ? "USD" : "CNY",
                  payType: xe.value || "",
                  productID: String(Be.currentItem?.id ?? ""),
                  productName: Be.currentItem?.productName ?? "",
                  productCount: 1,
                  payStatus: 2,
                  failReason: "qrcode_timeout",
                  customProperties: {
                    userId: String(_() || "")
                  }
                })))) : (Be.orderInfo.QRcodeStatus = "active", Be.orderInfo.countDownNum -= 1)
              }), 1e3), ke.$isAI && B.isAIForGoogle && e) {
              const e = new URL(Be.orderInfo.qrCodeUrl);
              setTimeout((() => window.open(e, "_blank")))
            }
            await ze()
          } catch (r) {
            console.warn(r)
          }
        }, ze = async () => {
          try {
            Oe && clearInterval(Oe), Oe = U((async () => {
              const {
                orderStatus: e,
                productType: r,
                productName: o,
                orderType: t,
                productServiceValue: a
              } = await Ce({
                orderNo: Be.orderInfo.orderNo
              }).catch((e => {
                M(1, {
                  code: "P-RH-1010",
                  orderId: Be.orderInfo.orderNo,
                  productId: Be.currentItem?.id,
                  err: e
                })
              }));
              "SUCCESS" === e || "SUBSCRIBED" === e ? (window._agl && window._agl.push(["track", ["success", {
                t: 3
              }]]), console.log("百度转化追踪"), Te(_()), 3 === r && (Be.orderInfo.paySucMessage = `${Ue("Pay.APIPaySuccess")}`), Be.orderInfo.paySucMessage && (k.success(Be.orderInfo.paySucMessage), Be.payResultFlag = !0, w((e => e.trackOrder({
                orderId: Be.orderInfo.orderNo,
                payAmount: Be.orderInfo.orderMoney ?? Be.currentItem?.price ?? 0,
                currencyType: B.isAIForGoogle ? "USD" : "CNY",
                payType: xe.value || "",
                status: "success",
                customProperties: {
                  userId: String(_() || "")
                }
              }))), w((e => e.trackIAP({
                orderId: Be.orderInfo.orderNo,
                payAmount: Be.orderInfo.orderMoney ?? Be.currentItem?.price ?? 0,
                currencyType: B.isAIForGoogle ? "USD" : "CNY",
                payType: xe.value || "",
                productID: String(Be.currentItem?.id ?? ""),
                productName: Be.currentItem?.productName ?? "",
                productCount: 1,
                payStatus: 1,
                failReason: "",
                customProperties: {
                  userId: String(_() || "")
                }
              }))), Me("recharge"), M(1, {
                code: "P-RH-1011",
                orderId: Be.orderInfo.orderNo,
                productId: Be.currentItem?.id
              }), 3 === r && Oe && clearInterval(Oe)), Oe && clearInterval(Oe), M(4, {
                code: "P-RH-1009",
                orderId: Be.orderInfo.orderNo,
                productId: Be.currentItem?.id,
                orderAmount: Be.orderInfo.orderMoney ?? Be.currentItem?.price ?? 0
              }), T({
                transaction_id: Be.orderInfo.orderNo,
                value: Be.orderInfo.orderMoney ?? Be.currentItem?.price ?? 0,
                currency: B.isAIForGoogle ? "USD" : "CNY",
                items: [{
                  item_id: String(Be.currentItem?.id ?? ""),
                  item_name: Be.currentItem?.productName ?? "",
                  price: Be.currentItem?.price ?? Be.orderInfo.orderMoney ?? 0,
                  quantity: 1
                }],
                isGoogleUser: B.isAIForGoogle
              })) : "FAILED" !== e && "CANCEL" !== e || (Oe && clearInterval(Oe), Ge && clearInterval(Ge), w((r => r.trackIAP({
                orderId: Be.orderInfo.orderNo,
                payAmount: Be.orderInfo.orderMoney ?? Be.currentItem?.price ?? 0,
                currencyType: B.isAIForGoogle ? "USD" : "CNY",
                payType: xe.value || "",
                productID: String(Be.currentItem?.id ?? ""),
                productName: Be.currentItem?.productName ?? "",
                productCount: 1,
                payStatus: 2,
                failReason: e,
                customProperties: {
                  userId: String(_() || "")
                }
              }))))
            }), 1e3)
          } catch (e) {
            console.warn(e)
          }
        }, Ze = () => {
          Te(_()), Be.payResultFlag = !1, Ye(!1)
        };
      return (async () => {
        Be.list = [], Be.currentItem = {};
        const e = await X({
          productType: 3
        });
        Be.list = e, e?.length && (Be.currentItem = e[0], Be.currentItem?.thirdProduct ? Ee.value = [Be.currentItem?.thirdProduct] : Ee.value = ["ALIPAY", ke.$isAI ? "WXGLOBAL" : "WX"], xe.value = Ee.value[0], Re.open && Be.currentItem?.id && qe())
      })(), (u, s) => {
        const c = W,
          d = e,
          i = $("router-link"),
          p = F;
        return v(), D(p, {
          class: "rh-modal wallet-recharge-modal-v2",
          open: Fe.value,
          "onUpdate:open": Ye,
          footer: null,
          centered: !0,
          width: "960px"
        }, {
          default: L((() => [g("div", q, [g("div", Q, [(v(!0), y(E, null, x(Be.list, ((e, r) => (v(), y("div", {
            key: e.id,
            class: f(["pkg", {
              active: Be.currentItem?.id === e.id
            }]),
            onClick: r => (e => {
              Ge && clearInterval(Ge), Oe && clearInterval(Oe);
              const r = Be.currentItem?.id;
              null != r && null != e?.id && r !== e.id && (Be.customAmount = void 0), Be.currentItem = e, qe()
            })(e)
          }, [g("div", z, [g("img", {
            class: "r-icon",
            src: u.$isAI && De.value ? V(n) : V(l)
          }, null, 8, Z), g("span", J, N(e.serviceValue), 1)])], 10, K)))), 128))]), g("div", {
            class: f(V(B).isAIForGoogle && u.$isAI ? "stripe pay-section" : "pay-section")
          }, [V(B).isAIForGoogle && u.$isAI ? (v(), y("div", ee, [g("div", re, [g("span", null, N(u.$t("Pay.payments")), 1), g("span", oe, "$" + N(Be.orderInfo?.orderMoney || 0), 1)]), g("div", te, [P(c, {
            type: "primary",
            shape: "round",
            class: "rh-button h-44",
            onClick: Qe
          }, {
            default: L((() => [G(N(u.$t("Pay.buy")), 1)])),
            _: 1
          })])])) : (v(), y(E, {
            key: 1
          }, [Ee.value.length > 1 ? (v(), y("div", ae, [He.value.length > 1 ? (v(), y("div", ne, [(v(!0), y(E, null, x(He.value, (e => (v(), y("div", {
            class: f(["pay-channel-item", {
              "active-pay": e === xe.value
            }]),
            key: e,
            onClick: r => {
              return o = e, Ge && (clearInterval(Ge), Ge = null), Oe && (clearInterval(Oe), Oe = null), xe.value = o, void qe();
              var o
            }
          }, [g("img", {
            src: e.includes("WX") ? V(r) : V(o),
            class: "pay-channel-logo"
          }, null, 8, ue), g("span", null, N(e.includes("WX") ? u.$t("Pay.WechatPay") : u.$t("Pay.Alipay")), 1)], 10, le)))), 128))])) : O("", !0), P(H, {
            modelValue: Be.customAmount,
            "onUpdate:modelValue": s[0] || (s[0] = e => Be.customAmount = e),
            onBlur: We
          }, null, 8, ["modelValue"])])) : O("", !0), g("div", se, [g("div", ce, [Be.orderInfo?.qrCodeUrl ? (v(), D(d, {
            key: 0,
            value: Be.orderInfo?.qrCodeUrl,
            size: 160,
            status: Be.orderInfo.QRcodeStatus,
            onRefresh: qe,
            color: "#000",
            "bg-color": "#fff"
          }, null, 8, ["value", "status"])) : O("", !0)]), g("div", de, [g("div", ie, [g("img", {
            class: "unit",
            src: V(a)
          }, null, 8, pe), g("span", me, N(Xe.value), 1)]), g("div", Ie, [He.value.length > 1 ? (v(), y("span", ye, N(u.$t("Pay.pay-channel-tip")), 1)) : (v(), y(E, {
            key: 1
          }, [He.value.some((e => String(e).includes("WX"))) ? (v(), y(E, {
            key: 0
          }, [g("img", {
            src: V(r),
            class: "wechat-logo"
          }, null, 8, ve), g("span", fe, N(u.$t("Pay.wechat-tip")), 1)], 64)) : O("", !0), He.value.includes("ALIPAY") ? (v(), y(E, {
            key: 1
          }, [g("img", {
            src: V(o),
            class: "wechat-logo"
          }, null, 8, ge), g("span", Ne, N(u.$t("Pay.alipay-tip")), 1)], 64)) : O("", !0)], 64))]), g("p", Pe, [G(N(u.$t("Pay.BeforePayAgreement").split("#")[0]) + " ", 1), P(i, {
            class: "a-link",
            target: "_blank",
            to: "/protocol"
          }, {
            default: L((() => [G(N(u.$t("Pay.TermsOfUse")), 1)])),
            _: 1
          }), G(" " + N(u.$t("Pay.BeforePayAgreement").split("#")[1]) + " ", 1), P(i, {
            class: "a-link",
            target: "_blank",
            to: "/policy"
          }, {
            default: L((() => [G(N(u.$t("Pay.PrivacyPolicy")), 1)])),
            _: 1
          }), G(" " + N(u.$t("Pay.BeforePayAgreement").split("#")[2]), 1)])]), g("div", Ae, [De.value ? O("", !0) : (v(), D(t, {
            key: 0,
            "order-data": Le.value,
            onClosePayModal: Ye
          }, null, 8, ["order-data"]))])])], 64))], 2)]), P(Y, {
            open: Be.payResultFlag,
            isPc: !0,
            onCloseModel: Ze,
            paySucMessage: Be.orderInfo?.paySucMessage,
            redirectTo: V(j).isInTeamSpace && V(j).currentTeamId ? `/team-center/${V(j).currentTeamId}` : void 0
          }, null, 8, ["open", "paySucMessage", "redirectTo"])])),
          _: 1
        }, 8, ["open"])
      }
    }
  }), [
    ["__scopeId", "data-v-74494f7e"]
  ]);
export {
  Se as W
};
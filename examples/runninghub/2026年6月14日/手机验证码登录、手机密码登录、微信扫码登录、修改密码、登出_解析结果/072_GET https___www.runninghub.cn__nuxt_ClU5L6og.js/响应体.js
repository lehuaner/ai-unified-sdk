import {
  a6 as e,
  L as r,
  aO as o,
  Q as a,
  l as t,
  p as s,
  T as n,
  g as c,
  j as d,
  bp as l,
  M as i,
  ak as u,
  aH as p,
  aK as I,
  cC as y,
  aC as m,
  V as f,
  o as g,
  aE as P,
  Z as v,
  K as S,
  Y as h,
  e as R,
  a1 as C,
  a2 as w,
  aq as A,
  h as N,
  a0 as U,
  ap as M,
  an as $,
  $ as _
} from "./DqA9KkXm.js";
import {
  _ as k,
  p as L
} from "./DuwObkRW.js";
import {
  r as b
} from "./CuTTmdq_.js";
import {
  _ as B
} from "./2HXpwKUB.js"; /* empty css        */
const T = "" + new URL("coin-item.Cy7jLBUC.png", import.meta.url).href,
  G = {
    class: "content"
  },
  D = {
    class: "packages"
  },
  E = ["onClick"],
  F = {
    class: "pkg-top"
  },
  x = {
    class: "coins"
  },
  O = {
    class: "pkg-bottom"
  },
  W = {
    class: "item-unit"
  },
  X = {
    class: "item-amount"
  },
  j = {
    key: 0,
    class: "stripe-pay-box"
  },
  q = {
    class: "stripe-pay-price"
  },
  H = {
    class: "price-unit"
  },
  Q = {
    class: "stripe-pay-btn"
  },
  V = {
    class: "qr-box"
  },
  K = {
    class: "pay-right"
  },
  Y = {
    class: "price-line"
  },
  z = ["src"],
  Z = {
    class: "price"
  },
  J = {
    class: "wechat-tip"
  },
  ee = ["src"],
  re = {
    class: "txt"
  },
  oe = {
    class: "agreements"
  },
  ae = e({
    __name: "RhCoinRechargeModal",
    props: {
      open: {
        type: Boolean
      }
    },
    emits: ["close", "recharge"],
    setup(e, {
      emit: ae
    }) {
      const te = r(),
        {
          productListRes: se,
          orderCreateRes: ne,
          orderPayRes: ce,
          orderQueryRes: de,
          reportEvent: le
        } = o(),
        ie = e,
        ue = ae,
        {
          t: pe
        } = a(),
        Ie = t(),
        {
          proxy: ye
        } = s(),
        {
          dataLoginUserInfo: me,
          onGetUserInfo: fe,
          onShowLoginRegisterModal: ge
        } = n("user"),
        Pe = c((() => "en_US" === me.userFlag || !me.userFlag)),
        ve = c((() => ie.open));
      d((() => ie.open), (e => {
        e && Ce.currentItem && Ce.currentItem?.id && we()
      }));
      let Se = null,
        he = null;
      const Re = e => {
          e || (Se && clearInterval(Se), he && clearInterval(he), ue("close"))
        },
        Ce = l({
          list: [],
          currentItem: {},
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
        we = async (e = !1) => {
          try {
            let r;
            r = Ce.currentItem?.currency ? "USD" === Ce.currentItem?.currency ? "STRIPE" : ye.$isAI ? "WXGLOBAL" : "WX" : ye.$isAI && Pe.value ? "STRIPE" : ye.$isAI ? "WXGLOBAL" : "WX";
            let o = Ce.currentItem?.exclusiveParams ?? {};
            const a = await ne({
              productId: Ce.currentItem?.id,
              payChannel: r,
              ...o
            }).catch((e => {}));
            Ce.orderInfo.orderNo = a.orderNo, Ce.orderInfo.prePayId = a.prePayId, await Ne(e)
          } catch (r) {
            console.warn(r)
          }
        }, Ae = () => {
          we(!0)
        }, Ne = async (e = !1) => {
          try {
            let r;
            r = Ce.currentItem?.currency ? "USD" === Ce.currentItem?.currency ? "STRIPE" : ye.$isAI ? "WXGLOBAL" : "WX" : ye.$isAI && Pe.value ? "STRIPE" : ye.$isAI ? "WXGLOBAL" : "WX";
            let o = Ce.currentItem?.exclusiveParams ?? {},
              a = {
                orderNo: Ce.orderInfo.orderNo,
                prePayId: Ce.orderInfo.prePayId,
                payChannel: r,
                clientType: 0,
                openid: Ce.orderInfo.openid || null,
                thirdProductId: Ce.currentItem?.thirdProductId,
                ...o
              };
            ye.$isAI && "WXGLOBAL" === r && delete a.prePayId, Ie.value ? i(2, {
              code: "P-EN-1006",
              orderId: Ce.orderInfo.orderNo,
              productId: Ce.currentItem?.id
            }) : i(3, {
              code: "P-RH-1005",
              orderId: Ce.orderInfo.orderNo,
              productId: Ce.currentItem?.id
            }), i(4, {
              code: "P-RH-1007",
              orderId: Ce.orderInfo.orderNo,
              productId: Ce.currentItem?.id
            });
            const t = await ce(a).catch((e => {
              i(1, {
                code: "P-RH-1008",
                orderId: Ce.orderInfo.orderNo,
                productId: Ce.currentItem?.id,
                err: e
              })
            }));
            if (Ce.orderInfo.openid && localStorage.setItem("RH—WX-USED-CODE", Ce.orderInfo.openid), Ce.orderInfo.h5PayUrl = t.payUrl, Ce.orderInfo.qrCodeUrl = t.payUrl || t, Ce.orderInfo.QRcodeStatus = "active", Ce.orderInfo.countDownNum = t.expireSeconds || 180, Ce.orderInfo.orderMoney = t.orderMoney || 0, Ce.orderInfo.offsetMoney = t.offsetMoney || 0, Ce.orderInfo.producePrice = t.producePrice || 0, Ce.orderInfo.prepay_id = t.prepay_id || "", le({
                eventName: "CLICK_PAY_PRODUCT",
                eventBody: {
                  userId: me.userId,
                  orderNo: Ce.orderInfo.orderNo,
                  productCode: Ce.currentItem?.productCode,
                  price: Ce.currentItem?.price,
                  productId: Ce.currentItem?.id,
                  genResult: t?.payUrl ? 0 : 1
                }
              }).catch((e => console.error(e))), Se && clearInterval(Se), Se = u((() => {
                0 === Ce.orderInfo.countDownNum ? (Se && clearInterval(Se), he && clearInterval(he), Ce.orderInfo.QRcodeStatus = "expired") : (Ce.orderInfo.QRcodeStatus = "active", Ce.orderInfo.countDownNum -= 1)
              }), 1e3), ye.$isAI && te.isAIForGoogle && e) {
              const e = new URL(Ce.orderInfo.qrCodeUrl);
              setTimeout((() => window.open(e, "_blank")))
            }
            await Ue()
          } catch (r) {
            console.warn(r)
          }
        }, Ue = async () => {
          try {
            he && clearInterval(he), he = u((async () => {
              const {
                orderStatus: e,
                productType: r,
                productName: o,
                orderType: a,
                productServiceValue: t
              } = await de({
                orderNo: Ce.orderInfo.orderNo
              }).catch((e => {
                i(1, {
                  code: "P-RH-1010",
                  orderId: orderNo.value,
                  productId: Ce.currentItem?.id,
                  err: e
                })
              }));
              "SUCCESS" !== e && "SUBSCRIBED" !== e || (window._agl && window._agl.push(["track", ["success", {
                t: 3
              }]]), console.log("百度转化追踪"), fe(p()), 1 === r ? Ce.orderInfo.paySucMessage = `${pe("Pay.coinMsgTemp").replace("#1",t)}` : 3 === r && (Ce.orderInfo.paySucMessage = `${pe("Pay.APIPaySuccess")}`), Ce.orderInfo.paySucMessage && (I.success(Ce.orderInfo.paySucMessage), Ce.payResultFlag = !0, i(1, {
                code: "P-RH-1011",
                orderId: Ce.orderInfo.orderNo,
                productId: Ce.currentItem?.id
              }), 3 === r && he && clearInterval(he)), he && clearInterval(he), i(4, {
                code: "P-RH-1009",
                orderId: Ce.orderInfo.orderNo,
                productId: Ce.currentItem?.id,
                orderAmount: Ce.orderInfo.orderMoney ?? Ce.currentItem?.price ?? 0
              }), y({
                transaction_id: Ce.orderInfo.orderNo,
                value: Ce.orderInfo.orderMoney ?? Ce.currentItem?.price ?? 0,
                currency: te.isAIForGoogle ? "USD" : "CNY",
                items: [{
                  item_id: String(Ce.currentItem?.id ?? ""),
                  item_name: Ce.currentItem?.productName ?? Ce.currentItem?.serviceValue ?? "",
                  price: Ce.currentItem?.price ?? Ce.orderInfo.orderMoney ?? 0,
                  quantity: 1
                }],
                isGoogleUser: te.isAIForGoogle
              }))
            }), 1e3)
          } catch (e) {
            console.warn(e)
          }
        }, Me = () => {
          fe(p()), Ce.payResultFlag = !1, Re(!1)
        };
      return (async () => {
        Ce.list = [], Ce.currentItem = {};
        const e = await se({
          productType: 1
        });
        Ce.list = e, e?.length && (Ce.currentItem = e[0], ie.open && Ce.currentItem?.id && we())
      })(), (e, r) => {
        const o = M,
          a = k,
          t = m("router-link"),
          s = P;
        return g(), f(s, {
          class: "rh-modal rh-coin-recharge-modal",
          open: ve.value,
          "onUpdate:open": Re,
          footer: null,
          centered: !0,
          width: "960px"
        }, {
          default: v((() => [S("div", G, [S("div", D, [(g(!0), R(C, null, w(Ce.list, ((o, a) => (g(), R("div", {
            key: o.id,
            class: A(["pkg", {
              active: Ce.currentItem?.id === o.id
            }]),
            onClick: e => (e => {
              Se && clearInterval(Se), he && clearInterval(he), Ce.currentItem = e, we()
            })(o)
          }, [S("div", F, [r[0] || (r[0] = S("img", {
            class: "r-icon",
            src: T
          }, null, -1)), S("span", x, U(o.serviceValue), 1)]), S("div", O, [S("span", W, U(e.$isAI && Pe.value ? "$" : "¥"), 1), S("span", X, U(o?.price), 1)])], 10, E)))), 128))]), S("div", {
            class: A(N(te).isAIForGoogle && e.$isAI ? "stripe pay-section" : "pay-section")
          }, [N(te).isAIForGoogle && e.$isAI ? (g(), R("div", j, [S("div", q, [S("span", null, U(e.$t("Pay.payments")), 1), S("span", H, "$" + U(Ce.orderInfo?.orderMoney || 0), 1)]), S("div", Q, [h(o, {
            type: "primary",
            shape: "round",
            class: "rh-button h-44",
            onClick: Ae
          }, {
            default: v((() => [$(U(e.$t("Pay.buy")), 1)])),
            _: 1
          })])])) : (g(), R(C, {
            key: 1
          }, [S("div", V, [Ce.orderInfo?.qrCodeUrl ? (g(), f(a, {
            key: 0,
            value: Ce.orderInfo?.qrCodeUrl,
            size: 160,
            status: Ce.orderInfo.QRcodeStatus,
            onRefresh: we,
            color: "#000",
            "bg-color": "#fff"
          }, null, 8, ["value", "status"])) : _("", !0)]), S("div", K, [S("div", Y, [S("img", {
            class: "unit",
            src: N(b)
          }, null, 8, z), S("span", Z, U(Ce.orderInfo?.orderMoney || 0), 1)]), S("div", J, [S("img", {
            class: "wechat-logo",
            src: N(L)
          }, null, 8, ee), S("span", re, U(e.$t("Pay.wechat-tip")), 1)]), S("p", oe, [$(U(e.$t("Pay.BeforePayAgreement").split("#")[0]) + " ", 1), h(t, {
            class: "a-link",
            target: "_blank",
            to: "/protocol"
          }, {
            default: v((() => [$(U(e.$t("Pay.TermsOfUse")), 1)])),
            _: 1
          }), $(" " + U(e.$t("Pay.BeforePayAgreement").split("#")[1]) + " ", 1), h(t, {
            class: "a-link",
            target: "_blank",
            to: "/policy"
          }, {
            default: v((() => [$(U(e.$t("Pay.PrivacyPolicy")), 1)])),
            _: 1
          }), $(" " + U(e.$t("Pay.BeforePayAgreement").split("#")[2]), 1)])])], 64))], 2)]), h(B, {
            open: Ce.payResultFlag,
            isPc: !0,
            onCloseModel: Me,
            paySucMessage: Ce.orderInfo?.paySucMessage
          }, null, 8, ["open", "paySucMessage"])])),
          _: 1
        }, 8, ["open"])
      }
    }
  });
export {
  ae as _, T as a
};
import {
  a6 as e,
  aN as a,
  aO as r,
  p as t,
  T as n,
  Q as s,
  l,
  g as o,
  r as i,
  aH as u,
  E as p,
  v as c,
  aP as y,
  w as d,
  j as m,
  az as v,
  aC as P,
  V as g,
  o as f,
  aE as C,
  h as $,
  aI as b,
  Z as T,
  e as A,
  $ as h,
  aq as I,
  a0 as w,
  an as x,
  a3 as k,
  K as M,
  Y as R,
  a1 as E,
  a2 as F,
  aQ as N
} from "./DqA9KkXm.js"; /* empty css        */
import {
  c as U
} from "./DxLN0Tho.js";
import {
  _,
  p as G
} from "./DuwObkRW.js";
import {
  R as O,
  p as S
} from "./VMH815w8.js";
import {
  r as D
} from "./CuTTmdq_.js";
import {
  d as L
} from "./Ck-r6MN1.js";
const W = {
    key: 0,
    class: "title"
  },
  H = {
    key: 0
  },
  Y = ["innerHTML"],
  j = ["innerHTML"],
  B = ["innerHTML"],
  V = ["innerHTML"],
  X = ["innerHTML"],
  q = {
    key: 7,
    class: "inner-tips"
  },
  Q = {
    class: "price-num"
  },
  z = {
    class: "price-num"
  },
  K = {
    class: "price-num"
  },
  Z = {
    key: 0
  },
  J = {
    key: 8,
    class: "inner-content-en"
  },
  ee = {
    class: "price-wrap"
  },
  ae = ["src"],
  re = {
    class: "selling-price"
  },
  te = {
    class: "user-agreement"
  },
  ne = {
    key: 9
  },
  se = {
    key: 0,
    class: "team-order-header"
  },
  le = {
    class: "team-order-title"
  },
  oe = {
    class: "team-order-desc"
  },
  ie = {
    class: "team-order-info-card"
  },
  ue = {
    class: "team-order-info-line"
  },
  pe = {
    class: "team-order-info-line"
  },
  ce = {
    class: "team-order-info-line"
  },
  ye = {
    class: "d-flex justify-content-between"
  },
  de = {
    key: 0,
    class: "pay-channel-box"
  },
  me = ["onClick"],
  ve = ["src"],
  Pe = {
    class: "qr-code-box"
  },
  ge = {
    key: 0,
    class: "team-order-price-section"
  },
  fe = {
    class: "team-price-box"
  },
  Ce = {
    class: "team-price-symbol"
  },
  $e = {
    class: "team-price-amount"
  },
  be = {
    class: "team-scan-tip"
  },
  Te = {
    class: "user-agreement team-user-agreement"
  },
  Ae = {
    class: "price-box"
  },
  he = ["src"],
  Ie = {
    class: "selling-price"
  },
  we = {
    key: 0,
    class: "old-price"
  },
  xe = {
    class: "wechat-tip-box"
  },
  ke = {
    key: 0,
    class: "wechat-tip-text"
  },
  Me = ["src"],
  Re = {
    class: "wechat-tip-text"
  },
  Ee = ["src"],
  Fe = {
    class: "wechat-tip-text"
  },
  Ne = {
    class: "user-agreement"
  },
  Ue = {
    class: "price-box-m"
  },
  _e = ["src"],
  Ge = {
    class: "selling-price"
  },
  Oe = {
    key: 0
  },
  Se = {
    class: "title"
  },
  De = {
    class: "sub-title"
  },
  Le = {
    key: 0
  },
  We = {
    class: "wechat-tip-box"
  },
  He = ["src"],
  Ye = {
    class: "wechat-tip-text"
  },
  je = {
    class: "qr-code-box"
  },
  Be = ["src"],
  Ve = e({
    __name: "PayModal",
    props: {
      open: {},
      payType: {},
      payCurrent: {},
      isAIForGoogle: {},
      orderInfo: {},
      isPc: {},
      isExclusiveRenewal: {},
      currentTab: {},
      payChannel: {
        default: () => ["WX"]
      },
      bigQrCode: {
        default: !1
      },
      rewardsCardCount: {},
      memberMonths: {}
    },
    emits: ["closeModel", "refreshProductList", "stripePayClick", "createOrderHandle"],
    setup(e, {
      emit: Ve
    }) {
      const Xe = a(),
        qe = e,
        Qe = Ve,
        {
          cancelLockedOrderApi: ze
        } = r(),
        {
          proxy: Ke
        } = t(),
        {
          dataLoginUserInfo: Ze
        } = n("user"),
        {
          t: Je
        } = s(),
        ea = l(),
        aa = o((() => {
          const e = qe.payCurrent?.packageList;
          if (!e || !e.length) return null;
          const a = Ze?.userPreferencePackageId;
          if (a) {
            const r = e.find((e => e.id === a));
            if (r) return r
          }
          return e.find((e => e.isDefault)) || e[0]
        })),
        ra = o((() => {
          return {
            coinValue: aa.value?.coinValue ?? "",
            walletValue: aa.value?.walletValue ?? "",
            walletCurrencySymbol: (e = aa.value?.currency, "USD" === e || qe.isAIForGoogle && Ke.$isAI ? "$" : "¥")
          };
          var e
        })),
        ta = i("WX"),
        na = o((() => {
          const e = qe.orderInfo,
            a = qe.payCurrent;
          return e || a ? {
            orderId: e?.orderNo ?? "",
            orderService: ga.value ?? "",
            activatedAccount: u() || "",
            paymentAmount: String(e?.orderMoney ?? a?.price ?? 0)
          } : null
        }));
      o((() => "2" === qe.payCurrent?.type ? "基础版会员" : "3" === qe.payCurrent?.type ? "专业版会员" : "4" === qe.payCurrent?.type ? "轻享版会员" : void 0));
      const sa = o((() => qe.isAIForGoogle ? "$" : "¥")),
        la = o((() => !(!qe.isPc || !qe.payCurrent?.isTeamMembership || ea.value && qe.isAIForGoogle))),
        oa = o((() => qe.payCurrent?.teamMembershipOrderInfo || {})),
        ia = o((() => qe.payCurrent?.teamPriceSummary || {})),
        ua = o((() => Number(Pa.value || 0).toFixed(2))),
        pa = o((() => qe.payCurrent?.productName || Je("Pay.TeamMembership"))),
        ca = o((() => {
          const e = Number(oa.value?.months || ia.value?.months || 0);
          if (!e) return "-";
          if (e % 12 == 0) {
            const a = e / 12;
            return Je("Pay.TeamDurationOptionYear", {
              count: a
            })
          }
          return Je("Pay.TeamDurationOption", {
            count: e
          })
        })),
        ya = o((() => {
          const e = Number(oa.value?.seatCount || ia.value?.seatCount || 0);
          return e ? ea.value ? `${e} ${Je("Pay.TeamSeatUnit")}${e>1?"s":""}` : `${e}${Je("Pay.TeamSeatUnit")}` : "-"
        })),
        da = o((() => {
          const e = ma.value.length > 1 ? ea.value ? "Alipay / WeChat" : "支付宝/微信" : ma.value.includes("ALIPAY") ? ea.value ? "Alipay" : "支付宝" : ea.value ? "WeChat" : "微信";
          return Je("Pay.TeamPayScanTip", {
            channelText: e
          })
        })),
        ma = o((() => {
          const e = qe.payChannel || [];
          return (Number(qe.orderInfo?.orderMoney) || 0) > 5e4 ? e.filter((e => "WX" !== e)) : e
        })),
        va = o((() => {
          if ("amount" === qe.payType) {
            const e = qe.orderInfo;
            if (qe.payCurrent?.isCustomAmount) {
              const a = e?.orderMoney;
              return null != a && a > 0 ? a : qe.payCurrent?.price
            }
            return qe.payCurrent?.serviceValue
          }
          if ("coin" === qe.payType) return qe.payCurrent?.serviceValue
        })),
        Pa = o((() => {
          const e = qe.orderInfo,
            a = e?.orderMoney;
          return null != a && a > 0 ? a : qe.payCurrent?.isTeamMembership || qe.payCurrent?.isCustomAmount && "amount" === qe.payType ? qe.payCurrent?.price ?? 0 : qe.payCurrent?.price ?? a ?? 0
        })),
        ga = o((() => {
          if (qe.payCurrent?.isTeamMembership) {
            return `${qe.payCurrent?.teamActionText||Je("Pay.TeamActionOpen")} ${qe.payCurrent?.productName||Je("Pay.TeamMembership")}`
          }
          if ("amount" === qe.payType) {
            return `${Xe.isInTeamSpace?Je("Pay.TeamPrefix")+" ":""}${Je("Pay.RefillAmount")} ${va.value??0} ${Ke.$isAI&&qe.isAIForGoogle?Je("Pay.Dollar"):Je("Pay.Yuan")}`
          }
          if ("rewards-card" === qe.payType) return `${Je("Pay.RedeemCard")} ${qe.payCurrent?.price??0}${Ke.$isAI&&qe.isAIForGoogle?Je("Pay.Dollar"):Je("Pay.Yuan")}${qe.memberMonths>0?`*${qe.memberMonths}${Je("Month")}`:""}*${qe.rewardsCardCount??0} ${Je("Pay.UnitPiece")}`;
          if ("coin" === qe.payType) {
            return `${Xe.isInTeamSpace?Je("Pay.TeamPrefix")+" ":""}${Je("Pay.Refill")} ${qe.payCurrent?.serviceValue} ${Je("Pay.RhAmount")}`
          }
          if ("vip-sub" === qe.payType) {
            if (qe.payCurrent?.isExclusive) return qe.isExclusiveRenewal ? `${Je("Pay.subscribe")} ${qe.payCurrent?.productName}` : `${Je("Pay.vipMsgActivated")} ${qe.payCurrent?.productName}`;
            return ` ${"month"===qe.currentTab||"year"===qe.currentTab?Je("Pay.vipMsgActivated"):Je("Pay.subscribe")} ${qe.payCurrent?.productName}/${3===qe.payCurrent?.serviceUnit?Je("Pay.sub-month"):Je("Pay.sub-year")}`
          }
          return "vip-renewal" === qe.payType ? qe.payCurrent?.isExclusive ? qe.isExclusiveRenewal ? `${Je("Pay.Renewal-cn")} ${qe.payCurrent?.productName}` : `${Je("Pay.vipMsgActivated")} ${qe.payCurrent?.productName}` : `${Je("Pay.Renewal-cn")} ${qe.payCurrent?.productName}/${3===qe.payCurrent?.serviceUnit?Je("Pay.sub-month"):Je("Pay.sub-year")}` : "vip-upgrade" === qe.payType ? qe.payCurrent?.isExclusive ? `${Je("Pay.up-to")} ${qe.payCurrent?.productName}` : `${Je("Pay.up-to")} ${qe.payCurrent?.productName}/${3===qe.payCurrent?.serviceUnit?Je("Pay.sub-month"):Je("Pay.sub-year")}` : ""
        }));
      p((() => {})), c((() => {
        ba.value = !1, console.log("changeFlag", ba.value)
      }));
      const fa = o((() => "coin" === qe.payType || "amount" === qe.payType ? Je("Pay.EffectiveImmediately") : "rewards-card" === qe.payType ? Je("Pay.ExchangeCardValidityPeriod") : qe.payCurrent?.isTeamMembership ? qe.payCurrent?.teamDurationText || Je("Pay.EffectiveImmediately") : ` ${qe.orderInfo?.orderPayObj?.newMemberEndTime?y(qe.orderInfo?.orderPayObj?.newMemberEndTime):"-"}`)),
        Ca = o((() => {
          const e = qe.payCurrent?.teamActionText || Je("Pay.TeamActionOpen"),
            a = qe.payCurrent?.teamDurationText || "";
          return a ? Je("Pay.TeamConfirmActionWithConfig", {
            actionText: e,
            durationText: a
          }) : Je("Pay.TeamConfirmAction", {
            actionText: e
          })
        })),
        $a = o({
          get: () => qe.open,
          set: e => {
            e || (qe.payCurrent.isExclusive && qe.orderInfo.orderNo && ze({
              orderNo: qe.orderInfo.orderNo,
              productId: qe.payCurrent.id
            }).then((e => {
              console.log(e)
            })).catch((e => {
              console.log(e)
            })), Qe("closeModel"))
          }
        }),
        ba = i(!1),
        Ta = async () => {
          qe.payCurrent?.isExclusive && (ba.value = !0), Qe("createOrderHandle", ta.value)
        };
      const Aa = function(e, a) {
          let r;
          return function(...t) {
            const n = this;
            clearTimeout(r), r = setTimeout((() => {
              e.apply(n, t)
            }), a)
          }
        }((() => {
          Ke.$isAI && qe.isAIForGoogle && Qe("stripePayClick")
        }), 300),
        ha = i("");
      d((() => {
        if (!(!!qe.payCurrent && qe.payCurrent.thirdProductId)) {
          let e = 1;
          const a = Je("vip-renewal" === qe.payType ? "Pay.AutoRenewal-Rights-Renewal" : "Pay.AutoRenewal-Rights-New", ra.value);
          return void(ha.value = a.replace(/<p>/g, (() => `<p>${e++}. `)))
        }
        const e = Ke?.$isAI && qe.isAIForGoogle;
        let a = e ? "Stripe" : ea.value ? "WeChat" : "微信",
          r = 2;
        "WX" === ta.value ? (a = ea.value ? "WeChat" : "微信", r = 2) : "ALIPAY" === ta.value && (a = ea.value ? "Alipay" : "支付宝", r = 1);
        const t = 3 !== qe.payCurrent?.serviceUnit,
          n = "vip-sub" === qe.payType,
          s = {
            price: (e ? "$" : "￥") + (qe.payCurrent?.price || 0)
          },
          l = {
            beforeDays: r,
            payChannel: a
          };
        let o = Je("Pay.AutoRenewal-Title"),
          i = 1;
        if (e) {
          o += Je(t ? "Pay.AutoRenewal-Price-Year" : "Pay.AutoRenewal-Price-Month", s).replace("<p>", `<p>${i}. `), i++
        }
        o += Je(n ? "Pay.AutoRenewal-Rights-New" : "Pay.AutoRenewal-Rights-Renewal", ra.value).replace(/<p>/g, (() => `<p>${i++}. `));
        o += Je(e ? "Pay.AutoRenewal-Cancel-Foreign" : "", l).replace("<p>", `<p>${i}. `), ha.value = o
      }));
      const Ia = i("");
      d((() => {
        const e = !!qe.payCurrent && qe.payCurrent.thirdProductId,
          a = Ke?.$isAI && qe.isAIForGoogle;
        let r = a ? "Stripe" : ea.value ? "WeChat" : "微信",
          t = 2;
        "WX" === ta.value ? (r = ea.value ? "WeChat" : "微信", t = 2) : "ALIPAY" === ta.value && (r = ea.value ? "Alipay" : "支付宝", t = 1);
        const n = 3 !== qe.payCurrent?.serviceUnit;
        if (!e) return void(Ia.value = Je("Pay.up-subTitle", ra.value));
        const s = {
            price: (a ? "$" : "￥") + (qe.payCurrent?.price || 0)
          },
          l = {
            beforeDays: t,
            payChannel: r
          };
        let o = Je("Pay.AutoRenewal-Title"),
          i = 1;
        if (a) {
          o += Je(n ? "Pay.AutoRenewal-Price-Year" : "Pay.AutoRenewal-Price-Month", s).replace("<p>", `<p>${i}. `), i++
        }
        o += Je("Pay.Upgrade-DeductionRules").replace("<p>", `<p>${i}. `), i++;
        o += Je("Pay.Upgrade-RightsChange", ra.value).replace("<p>", `<p>${i}. `), i++;
        o += Je(a ? "Pay.AutoRenewal-Cancel-Foreign" : "", l).replace("<p>", `<p>${i}. `), Ia.value = o
      }));
      let wa = null;
      const xa = e => {
        if ("RhExclOrderExpired" === e.subEvent) N.info({
          icon: null,
          centered: !0,
          content: Je("Pay.PayTimeout"),
          zIndex: 9999,
          cancelButtonProps: {
            style: {
              display: "none"
            }
          },
          onOk() {
            Qe("closeModel")
          }
        });
        else if ("RhExclOrderRenew" === e.subEvent) {
          let a = e.data.orderNo,
            r = qe.orderInfo?.orderNo;
          a === r && qe.payCurrent?.isExclusive && (ba.value ? ba.value = !1 : Qe("closeModel"))
        } else if ("RhExclOrderUserCancel" === e.subEvent) {
          let a = e.data.orderNo,
            r = qe.orderInfo?.orderNo;
          a === r && qe.payCurrent?.isExclusive && Qe("closeModel")
        }
      };
      return m((() => Ze.userId), (async e => {
        e && (wa = v(), wa.on("RhExclOrderExpired", xa))
      }), {
        deep: !0
      }), m((() => qe.payChannel), (() => {
        const e = ma.value;
        ta.value = e.length ? e[0] : qe.payChannel[0]
      })), m(ma, (e => {
        e.length && !e.includes(ta.value) && (ta.value = e[0])
      }), {
        immediate: !0
      }), p((async () => {
        u() && (wa = v(), wa.on("RhExclOrderUnlock", xa));
        const e = ma.value;
        ta.value = e.length ? e[0] : qe.payChannel[0]
      })), c((() => {
        wa && wa.off("RhExclOrderUnlock", xa)
      })), (e, a) => {
        const r = P("router-link"),
          t = _,
          n = C;
        return f(), g(n, {
          open: $a.value,
          "onUpdate:open": a[4] || (a[4] = e => $a.value = e),
          footer: null,
          zIndex: 1900,
          closable: "isPc" in e ? e.isPc : $(b),
          centered: !0,
          width: qe.bigQrCode ? 666 : 600,
          wrapClassName: ("isPc" in e ? e.isPc : $(b)) ? "custom__pay_modal" : "custom__pay_modal_m"
        }, {
          default: T((() => [("isPc" in e ? e.isPc : $(b)) ? (f(), A("div", {
            key: 0,
            class: I(["res-content", {
              "en-wrap": e.$isAI && e.isAIForGoogle
            }])
          }, [la.value ? h("", !0) : (f(), A("p", W, w(ga.value), 1)), la.value || qe.isExclusiveRenewal ? h("", !0) : (f(), A("p", {
            key: 1,
            class: I(["sub-title", {
              "mb-22": "vip-upgrade" !== e.payType
            }])
          }, ["coin" !== qe.payType && "amount" !== qe.payType && "rewards-card" !== qe.payType ? (f(), A("span", H, w($(Je)("Pay.ExpirationDate")) + "  ", 1)) : h("", !0), x(" " + w(fa.value), 1)], 2)), "vip-upgrade" !== e.payType || qe.payCurrent?.isExclusive || qe.payCurrent?.isTeamMembership ? h("", !0) : (f(), A("p", {
            key: 2,
            class: I(["sub-title up-wrap", {
              "no-tip-wrap": !e.orderInfo.offsetMoney,
              "bg-none p-0": e.$isAI && e.isAIForGoogle
            }]),
            style: {
              "margin-bottom": "22px"
            },
            innerHTML: Ia.value
          }, null, 10, Y)), "vip-upgrade" === e.payType && qe.payCurrent?.isExclusive && !qe.payCurrent?.isTeamMembership ? (f(), A("p", {
            key: 3,
            class: I(["sub-title up-wrap", {
              "no-tip-wrap": !e.orderInfo.offsetMoney,
              "bg-none p-0": e.$isAI && e.isAIForGoogle
            }]),
            style: k([{
              "margin-bottom": "22px"
            }, e.$isAI && e.isAIForGoogle ? {
              fontWeight: "bold"
            } : {}]),
            innerHTML: e.$t("Pay.up-subTitle-exclusive")
          }, null, 14, j)) : h("", !0), "vip-sub" !== e.payType && "vip-renewal" !== e.payType || qe.payCurrent?.isExclusive || qe.payCurrent?.isTeamMembership ? h("", !0) : (f(), A("p", {
            key: 4,
            class: "sub-title up-wrap",
            style: {
              "margin-bottom": "22px"
            },
            innerHTML: ha.value
          }, null, 8, B)), "vip-sub" !== e.payType && "vip-renewal" !== e.payType || !qe.payCurrent?.isExclusive || qe.payCurrent?.isTeamMembership ? h("", !0) : (f(), A("p", {
            key: 5,
            class: "sub-title up-wrap",
            style: {
              "margin-bottom": "22px"
            },
            innerHTML: "vip-sub" !== e.payType && qe.isExclusiveRenewal ? e.$t("Pay.Renewal-subTitle") : e.$t("Pay.member-up-tip4")
          }, null, 8, V)), !la.value && qe.payCurrent?.isTeamMembership && "coin" !== e.payType && "amount" !== e.payType ? (f(), A("p", {
            key: 6,
            class: "sub-title up-wrap",
            style: {
              "margin-bottom": "22px"
            },
            innerHTML: Ca.value
          }, null, 8, X)) : h("", !0), e.orderInfo?.offsetMoney && !e.isAIForGoogle ? (f(), A("div", q, [M("p", null, [x(" 1." + w(e.$t("Pay.member-up-tip1")) + " ", 1), M("span", Q, w(e.orderInfo?.offsetMoney), 1), x(" " + w(e.$t("Pay.cn-unit", {
            unit: e.$isAI && e.isAIForGoogle ? "USD" : "CNY"
          })), 1)]), M("p", null, [x(" 2." + w(e.$t("Pay.member-up-tip2")) + " ", 1), M("span", z, w(e.orderInfo?.producePrice), 1), x(" " + w(e.$t("Pay.cn-unit", {
            unit: e.$isAI && e.isAIForGoogle ? "USD" : "CNY"
          })), 1)]), M("p", null, [x(" 3." + w(e.$t("Pay.member-up-tip3")) + " ", 1), M("span", K, w(e.orderInfo?.orderMoney), 1), x(" " + w(e.$t("Pay.cn-unit", {
            unit: e.$isAI && e.isAIForGoogle ? "USD" : "CNY"
          })), 1)]), qe.payCurrent?.isExclusive ? (f(), A("p", Z, "4." + w(e.$t("Pay.member-up-tip4")), 1)) : h("", !0)])) : h("", !0), e.$isAI && e.isAIForGoogle ? (f(), A("div", J, [M("div", ee, [M("img", {
            class: "unit-en",
            src: $(L)
          }, null, 8, ae), M("span", re, w(Pa.value), 1)]), M("p", te, [x(w(e.$t("Pay.BeforePayAgreement").split("#")[0]) + " ", 1), R(r, {
            class: "a-link",
            target: "_blank",
            to: "/protocol"
          }, {
            default: T((() => [x(w(e.$t("Pay.TermsOfUse")), 1)])),
            _: 1
          }), x(" " + w(e.$t("Pay.BeforePayAgreement").split("#")[1]) + " ", 1), R(r, {
            class: "a-link",
            target: "_blank",
            to: "/policy"
          }, {
            default: T((() => [x(w(e.$t("Pay.PrivacyPolicy")), 1)])),
            _: 1
          }), x(" " + w(e.$t("Pay.BeforePayAgreement").split("#")[2]), 1)]), M("div", {
            class: "pay-btn",
            onClick: a[0] || (a[0] = (...e) => $(Aa) && $(Aa)(...e))
          }, w(e.$t("Pay.Payment")), 1)])) : (f(), A("div", ne, [la.value ? (f(), A("div", se, [M("p", le, w($(Je)("Pay.TeamOrderPayTitle")), 1), M("p", oe, w($(Je)("Pay.TeamOrderPayDesc")), 1), M("div", ie, [M("p", ue, w($(Je)("Pay.TeamPackageName")) + "：" + w(pa.value), 1), M("p", pe, w($(Je)("Pay.TeamPurchaseDuration")) + "：" + w(ca.value), 1), M("p", ce, w($(Je)("Pay.TeamSeatCount")) + "：" + w(ya.value), 1)])])) : h("", !0), M("div", ye, [ma.value.length > 1 ? (f(), A("div", de, [(f(!0), A(E, null, F(ma.value, (a => (f(), A("div", {
            class: I(["pay-channel-item", {
              "active-pay": a === ta.value
            }]),
            key: a,
            onClick: e => (e => {
              ta.value = e, qe.payCurrent?.isExclusive && (ba.value = !0), console.log("changeFlag", ba.value), Qe("createOrderHandle", e)
            })(a)
          }, [M("img", {
            src: $("WX" === a ? G : S),
            class: "pay-channel-logo"
          }, null, 8, ve), M("span", null, w("WX" === a ? e.$t("Pay.WechatPay") : e.$t("Pay.Alipay")), 1)], 10, me)))), 128))])) : h("", !0), e.isAIForGoogle || qe.payCurrent?.thirdProductId ? h("", !0) : (f(), g(O, {
            key: 1,
            style: {
              "margin-bottom": "14px"
            },
            "order-data": na.value,
            onClosePayModal: a[1] || (a[1] = e => Qe("closeModel"))
          }, null, 8, ["order-data"]))]), M("div", {
            class: I(["inner-content", {
              "inner-content-team": la.value
            }])
          }, [M("div", Pe, [e.orderInfo?.qrCodeUrl ? (f(), g(t, {
            key: 0,
            value: e.orderInfo?.qrCodeUrl,
            size: qe.bigQrCode ? 260 : 180,
            status: e.orderInfo.QRcodeStatus,
            onRefresh: Ta,
            color: "#000",
            "bg-color": "#fff"
          }, null, 8, ["value", "size", "status"])) : h("", !0)]), M("div", {
            class: I(["content-r", {
              "not-sub-wrap": "coin" === e.payType,
              "content-r-team": la.value
            }])
          }, [la.value ? (f(), A("div", ge, [M("div", fe, [M("span", Ce, w(sa.value), 1), M("span", $e, w(ua.value), 1)]), M("p", be, w(da.value), 1), M("p", Te, [x(w($(Je)("Pay.TeamPayAgreementPrefix")) + " ", 1), R(r, {
            class: "a-link",
            target: "_blank",
            to: "/protocol"
          }, {
            default: T((() => [x(w($(Je)("Pay.TeamServiceAgreement")), 1)])),
            _: 1
          })])])) : (f(), A(E, {
            key: 1
          }, [M("div", Ae, [M("img", {
            class: "unit",
            src: $(D)
          }, null, 8, he), M("span", Ie, w(Pa.value), 1), e.payCurrent?.originalPrice && !qe.payCurrent?.isExclusive ? (f(), A("span", we, w(sa.value) + w(e.payCurrent?.originalPrice), 1)) : h("", !0)]), M("div", xe, [ma.value.length > 1 ? (f(), A("span", ke, w(e.$t("Pay.pay-channel-tip")), 1)) : (f(), A(E, {
            key: 1
          }, [ma.value.includes("WX") ? (f(), A(E, {
            key: 0
          }, [M("img", {
            src: $(G),
            class: "wechat-logo"
          }, null, 8, Me), M("span", Re, w(e.$t("Pay.wechat-tip")), 1)], 64)) : h("", !0), ma.value.includes("ALIPAY") ? (f(), A(E, {
            key: 1
          }, [M("img", {
            src: $(S),
            class: "wechat-logo"
          }, null, 8, Ee), M("span", Fe, w(e.$t("Pay.alipay-tip")), 1)], 64)) : h("", !0)], 64))]), M("p", Ne, [x(w(e.$t("Pay.BeforePayAgreement").split("#")[0]) + " ", 1), R(r, {
            class: "a-link",
            target: "_blank",
            to: "/protocol"
          }, {
            default: T((() => [x(w(e.$t("Pay.TermsOfUse")), 1)])),
            _: 1
          }), x(" " + w(e.$t("Pay.BeforePayAgreement").split("#")[1]) + " ", 1), R(r, {
            class: "a-link",
            target: "_blank",
            to: "/policy"
          }, {
            default: T((() => [x(w(e.$t("Pay.PrivacyPolicy")), 1)])),
            _: 1
          }), x(" " + w(e.$t("Pay.BeforePayAgreement").split("#")[2]), 1)])], 64))], 2)], 2)]))], 2)) : (f(), A("div", {
            key: 1,
            class: I(["res-content", {
              "en-wrap": e.$isAI && e.isAIForGoogle
            }])
          }, [M("div", Ue, [M("img", {
            class: I(e.$isAI && e.isAIForGoogle ? "unit-en" : "unit-cn"),
            src: e.$isAI && e.isAIForGoogle ? $(L) : $(D)
          }, null, 10, _e), M("span", Ge, w(Pa.value.toFixed(2)), 1)]), e.$isAI && e.isAIForGoogle ? (f(), A("div", Oe, [M("p", Se, w(ga.value), 1), M("p", De, ["coin" !== qe.payType && "amount" !== qe.payType ? (f(), A("span", Le, w($(Je)("Pay.ExpirationDate")) + "  ", 1)) : h("", !0), x(" " + w(fa.value), 1)])])) : (f(), A(E, {
            key: 1
          }, [M("div", We, [M("img", {
            src: $(G),
            class: "wechat-logo"
          }, null, 8, He), M("span", Ye, w(e.$t("Pay.wechat-tip")), 1)]), M("div", je, [e.orderInfo?.qrCodeUrl ? (f(), g(t, {
            key: 0,
            value: e.orderInfo?.qrCodeUrl,
            size: 180,
            status: e.orderInfo.QRcodeStatus,
            onRefresh: Ta,
            color: "#000",
            "bg-color": "#fff"
          }, null, 8, ["value", "status"])) : h("", !0)])], 64)), M("p", {
            class: I(["user-agreement", e.$isAI && e.isAIForGoogle ? "mb-22" : ""])
          }, [x(w(e.$t("Pay.BeforePayAgreement").split("#")[0]) + " ", 1), R(r, {
            class: "a-link",
            target: "_blank",
            to: "/protocol"
          }, {
            default: T((() => [x(w(e.$t("Pay.TermsOfUse")), 1)])),
            _: 1
          }), x(" " + w(e.$t("Pay.BeforePayAgreement").split("#")[1]) + " ", 1), R(r, {
            class: "a-link",
            target: "_blank",
            to: "/policy"
          }, {
            default: T((() => [x(w(e.$t("Pay.PrivacyPolicy")), 1)])),
            _: 1
          }), x(" " + w(e.$t("Pay.BeforePayAgreement").split("#")[2]), 1)], 2), e.$isAI && e.isAIForGoogle ? (f(), A("div", {
            key: 2,
            class: "pay-btn",
            onClick: a[2] || (a[2] = (...e) => $(Aa) && $(Aa)(...e))
          }, w(e.$t("Pay.Payment")), 1)) : h("", !0)], 2)), ("isPc" in e ? e.isPc : $(b)) ? h("", !0) : (f(), A("img", {
            key: 2,
            src: $(U),
            class: "close-log",
            onClick: a[3] || (a[3] = e => Qe("closeModel"))
          }, null, 8, Be))])),
          _: 1
        }, 8, ["open", "closable", "width", "wrapClassName"])
      }
    }
  });
export {
  Ve as _
};
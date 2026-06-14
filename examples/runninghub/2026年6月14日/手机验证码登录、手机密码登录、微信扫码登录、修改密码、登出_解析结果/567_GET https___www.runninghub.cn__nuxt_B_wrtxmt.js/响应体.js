import {
  Q as e,
  a6 as a,
  p as l,
  l as s,
  aO as n,
  cA as i,
  aN as u,
  g as t,
  r as o,
  a$ as r,
  T as c,
  E as v,
  j as d,
  D as m,
  I as y,
  e as T,
  o as p,
  Y as f,
  $ as C,
  eh as P,
  K as E,
  a0 as g,
  h as S,
  a1 as A,
  a2 as L,
  aE as k,
  Z as D,
  ej as R,
  eL as h,
  O as N
} from "./DqA9KkXm.js";
import {
  r as U
} from "./BqBhs11_.js";

function I() {
  const {
    t: a
  } = e();
  return {
    getRhAmountDisplay: e => {
      if (!e) return "-";
      const l = e.amount ?? e.generations,
        s = e.walletAmount,
        n = "USD" === e.currency ? "$" : "¥";
      const i = null != l && "" !== String(l) && 0 !== Number(l),
        u = null != s && "" !== String(s) && 0 !== Number(s);
      return i && u ? `${a("Pay.RhAmountDisplayCoins",{amount:l})}${a("Pay.RhAmountDisplayAnd")}${a("Pay.RhAmountDisplayWallet",{symbol:n,amount:s})}` : i ? a("Pay.RhAmountDisplayCoins", {
        amount: l
      }) : u ? a("Pay.RhAmountDisplayWallet", {
        symbol: n,
        amount: s
      }) : "-"
    }
  }
}
const O = {
    class: "h5-history"
  },
  b = {
    style: {
      color: "#676B70",
      "margin-bottom": "8px"
    }
  },
  _ = {
    class: "list-item-name"
  },
  w = {
    class: "list-item-value"
  },
  F = {
    key: 0
  },
  z = {
    key: 1
  },
  $ = {
    key: 2,
    class: "reject-reason-action"
  },
  G = ["onClick"],
  B = {
    class: "list-item-name"
  },
  M = {
    class: "list-item-value"
  },
  j = {
    class: "list-item-name"
  },
  H = {
    class: "list-item-value"
  },
  W = {
    class: "consume-field"
  },
  x = {
    class: "consume-field-label"
  },
  Y = {
    class: "consume-field-value"
  },
  K = {
    class: "consume-field"
  },
  Q = {
    class: "consume-field-label"
  },
  Z = {
    class: "consume-field-value"
  },
  q = {
    class: "consume-field"
  },
  J = {
    class: "consume-field-label"
  },
  V = {
    class: "consume-field-value"
  },
  X = {
    class: "consume-field"
  },
  ee = {
    class: "consume-field-label"
  },
  ae = {
    class: "consume-field-value"
  },
  le = {
    class: "consume-field"
  },
  se = {
    class: "consume-field-label"
  },
  ne = {
    class: "consume-field-value"
  },
  ie = {
    class: "consume-field"
  },
  ue = {
    class: "consume-field-label"
  },
  te = {
    class: "consume-field-value"
  },
  oe = {
    class: "consume-field"
  },
  re = {
    class: "consume-field-label"
  },
  ce = {
    class: "consume-field-value"
  },
  ve = {
    class: "consume-field"
  },
  de = {
    class: "consume-field-label"
  },
  me = {
    class: "consume-field-value"
  },
  ye = {
    class: "consume-field"
  },
  Te = {
    class: "consume-field-label"
  },
  pe = {
    class: "consume-field-value"
  },
  fe = {
    class: "consume-field"
  },
  Ce = {
    class: "consume-field-label"
  },
  Pe = {
    class: "consume-field-value"
  },
  Ee = {
    class: "consume-field"
  },
  ge = {
    class: "consume-field-label"
  },
  Se = {
    class: "consume-field-value"
  },
  Ae = {
    class: "consume-field"
  },
  Le = {
    class: "consume-field-label"
  },
  ke = {
    class: "consume-field-value"
  },
  De = {
    class: "consume-field"
  },
  Re = {
    class: "consume-field-label"
  },
  he = {
    class: "consume-field-value"
  },
  Ne = {
    class: "reject-reason-content"
  },
  Ue = N(a({
    __name: "h5-history",
    setup(a) {
      const {
        proxy: N
      } = l(), {
        t: Ue
      } = e(), Ie = s(), {
        orderListApi: Oe,
        coinGainListApi: be,
        consumeDetailListApi: _e
      } = n(), {
        getTeamOrders: we,
        getGainRecords: Fe,
        getConsumeRecords: ze
      } = i(), {
        getRhAmountDisplay: $e
      } = I(), Ge = u(), Be = t((() => Ge.isInTeamSpace)), Me = t((() => Ge.isAdmin)), je = t((() => Ge.currentTeamId)), He = [{
        id: "1",
        name: Ue("Pay.ExpenseCalendar"),
        val: Ue("Pay.ExpenseCalendar")
      }, {
        id: "2",
        name: Ue("Pay.PurchaseHistory"),
        val: Ue("Pay.PurchaseHistory")
      }, {
        id: "3",
        name: Ue("Pay.ConsumptionHistory"),
        val: Ue("Pay.ConsumptionHistory")
      }], We = t((() => Be.value && !Me.value ? He.filter((e => "1" !== e.id)) : He)), xe = o(Be.value && !Me.value ? "2" : "1"), Ye = e => ({
        SEAT_INIT: Ue("Pay.TeamGainBizSeatInit"),
        MONTHLY_GRANT: Ue("Pay.TeamGainBizMonthlyGrant"),
        ALLOCATE: Ue("Pay.TeamGainBizAllocate"),
        ASSIGN: Ue("Pay.TeamGainBizAssign"),
        CONSUME: Ue("Pay.TeamConsumeBizConsume"),
        FREEZE: Ue("Pay.TeamConsumeBizFreeze"),
        UNFREEZE: Ue("Pay.TeamConsumeBizUnfreeze")
      } [e] || e || "-"), Ke = (e, a = !1) => {
        if (null == e || 0 === e) return "-";
        if (a) {
          const a = Math.abs(e);
          return `${e>0?"+":"-"}${ma.value?"$":"¥"}${a.toFixed(2)}`
        }
        return e > 0 ? `+${e}` : `${e}`
      }, Qe = e => e?.remark || "-", Ze = e => "1" === e && Be.value && !Me.value ? "2" : e, qe = o([]), Je = o(null), Ve = o(1), Xe = o(0), ea = o(1), aa = o(0), la = o(1), sa = o(0), na = o(void 0), ia = o(!0), ua = o(!1), ta = o(r().subtract(29, "day").startOf("day").format("YYYY-MM-DD HH:mm:ss")), oa = o(r().endOf("day").format("YYYY-MM-DD HH:mm:ss")), ra = ["WORKFLOW", "WEBAPP", "FAST_CREATE", "MODEL_CREATE", "MODEL_TRAIN", "WEBAPP_API", "WORKFLOW_API"], {
        dataLoginUserInfo: ca
      } = c("user"), va = o(!1), da = o(""), ma = t((() => "en_US" === ca.userFlag || !ca.userFlag)), ya = e => {
        const a = Number(e?.coinUsedDuration || 0) + Number(e?.moneyDuration || 0);
        return a ? h(a) : "00:00"
      }, Ta = e => {
        const a = e?.taskStatus;
        return a ? Ue("SUCCESS" === a ? "Success" : "CANCEL" === a ? "Cancel" : "QUEUED" === a ? "QueuedRaw" : "RUNNING" === a ? "Running" : "FAILED") : "-"
      }, pa = e => {
        if ("FAST_WEBAPP_V2" === e?.taskType) {
          return e?.skuName ?? e?.skuNameCn ?? e?.taskName ?? "-"
        }
        return e?.taskName ?? "-"
      }, fa = e => {
        xe.value = e, Ca(), Pa()
      }, Ca = () => {
        Ve.value = 1, ea.value = 1, la.value = 1, sa.value = 0, na.value = void 0, ia.value = !0, qe.value = []
      }, Pa = async () => {
        if (!ua.value) {
          ua.value = !0;
          try {
            "1" === xe.value ? await Ea() : "2" === xe.value ? await La() : "3" === xe.value && await ka()
          } catch (e) {
            console.error(e)
          } finally {
            ua.value = !1
          }
        }
      }, Ea = async () => {
        if (!(Ve.value > 1 && Ve.value > Math.ceil(Xe.value / 10))) {
          if (Be.value && Me.value) {
            const e = await we({
              teamId: je.value,
              page: Ve.value,
              pageSize: 10
            });
            qe.value.push(...e.records), Xe.value = e.total
          } else if (Be.value) qe.value = [], Xe.value = 0;
          else {
            const e = await Oe({
              current: Ve.value,
              size: 10
            });
            qe.value.push(...e.records), Xe.value = e.total
          }
          Ve.value += 1
        }
      }, ga = e => Ue("OFFLINE" === e?.payChannel && "PENDING" === e?.reviewStatus ? "OrderCorporateTransferPending" : "OFFLINE" === e?.payChannel && "REJECTED" === e?.reviewStatus ? "OrderRejected" : "SUB_RENEW" === e?.orderStatus || "SUCCESS" === e?.orderStatus || "SUBSCRIBED" === e?.orderStatus || "SUB_CANCELLED" === e?.orderStatus ? "OrderSuccess" : "FAILED" === e?.orderStatus ? "OrderFailed" : "READY" === e?.orderStatus ? "OrderReady" : "CANCEL" === e?.orderStatus ? "OrderCancel" : "Cancel"), Sa = e => "OFFLINE" === e?.payChannel && "REJECTED" === e?.reviewStatus && !!e?.rejectReason, Aa = () => {
        va.value = !1, da.value = ""
      }, La = async () => {
        if (!(ea.value > 1 && 10 * ea.value >= aa.value)) {
          if (Be.value) {
            const e = await Fe({
              teamId: je.value,
              page: ea.value,
              pageSize: 10
            });
            qe.value.push(...e.records), aa.value = e.total
          } else {
            const e = await be({
              current: ea.value,
              size: 10
            });
            qe.value.push(...e.records), aa.value = e.total
          }
          ea.value += 1
        }
      }, ka = async () => {
        if (Be.value) {
          if (sa.value > 0 && la.value > Math.ceil(sa.value / 10)) return;
          const e = await ze({
            teamId: je.value,
            page: la.value,
            pageSize: 10
          });
          return qe.value.push(...e?.records ?? []), sa.value = e?.total ?? 0, void(la.value += 1)
        }
        if (!ia.value && qe.value.length > 0) return;
        const e = {
          size: 10,
          taskCategories: ra
        };
        na.value && (e.cursor = na.value), ta.value && (e.startDateTime = ta.value), oa.value && (e.endDateTime = oa.value);
        const a = await _e(e),
          l = a?.records ?? [];
        qe.value.push(...l), ia.value = Boolean(a?.hasNext), na.value = a?.nextCursor ?? void 0
      }, Da = () => {
        if (!Je.value) return;
        const {
          scrollTop: e,
          scrollHeight: a,
          clientHeight: l
        } = Je.value;
        e + l >= a && Pa()
      };
      return v((() => {
        Je.value = document.querySelector(".list.order"), Je.value?.addEventListener("scroll", Da), Pa()
      })), v((() => {
        d((() => xe.value), (() => {
          const e = Ze(xe.value);
          e === xe.value ? (Ca(), Pa(), m((() => {
            Je.value?.removeEventListener("scroll", Da), Je.value = document.querySelector(".list." + ("1" === xe.value ? "order" : "2" === xe.value ? "power-gain" : "power-consume")), Je.value?.addEventListener("scroll", Da)
          }))) : xe.value = e
        }), {
          immediate: !0
        })
      })), d([() => Be.value, () => Me.value, () => je.value], (() => {
        const e = Ze(xe.value);
        e === xe.value ? (Ca(), Pa()) : xe.value = e
      }), {
        immediate: !0
      }), y((() => {
        Je.value?.removeEventListener("scroll", Da)
      })), (e, a) => {
        const l = k;
        return p(), T("div", O, [f(U, {
          title: e.$t("User.ConsumptionRecord")
        }, null, 8, ["title"]), f(P, {
          list: We.value,
          type: "primary",
          size: "small",
          spreadLayout: !0,
          activeKey: xe.value,
          onOnchange: fa
        }, null, 8, ["list", "activeKey"]), "1" === xe.value ? (p(), T("div", {
          key: 0,
          class: "list order",
          ref_key: "scrollContainer",
          ref: Je
        }, [E("p", b, g(S(Ue)("Pay.IfNeedInvoice")), 1), (p(!0), T(A, null, L(qe.value, ((a, l) => (p(), T("div", {
          class: "list-item",
          key: l
        }, [E("div", _, [E("div", null, g(S(Ue)("Pay.CreateTime")) + "：", 1), E("div", null, g(S(Ue)("Pay.ProductName")) + "：", 1), E("div", null, g(S(Ue)("Pay.OrderNo")) + "：", 1), E("div", null, g(S(Ue)("Pay.OrderMoney")) + "：", 1), E("div", null, g(S(Ue)("Pay.OrderStatus")) + "：", 1)]), E("div", w, [E("div", null, g(a.createTime ? ("getUTCToLocal" in e ? e.getUTCToLocal : S(R))(a.createTime) : "-"), 1), E("div", null, g(a?.productName ?? "-"), 1), E("div", null, g(a?.orderNo ?? "-"), 1), e.$isAI ? (p(), T("div", F, g(ma.value ? "$" : "¥") + g(a?.orderMoney ?? "-"), 1)) : (p(), T("div", z, g(S(Ie) ? "$" : "¥") + g(a?.orderMoney ?? "-"), 1)), E("div", null, g(ga(a)), 1), Sa(a) ? (p(), T("div", $, [E("span", {
          onClick: e => (e => {
            da.value = e?.rejectReason ?? "", va.value = !0
          })(a)
        }, g(S(Ue)("Pay.ViewRejectReason")), 9, G)])) : C("", !0)])])))), 128))], 512)) : C("", !0), "2" === xe.value ? (p(), T("div", {
          key: 1,
          class: "list power-gain",
          ref_key: "scrollContainer",
          ref: Je
        }, [(p(!0), T(A, null, L(qe.value, ((a, l) => (p(), T("div", {
          class: "list-item",
          key: l
        }, [Be.value ? (p(), T(A, {
          key: 1
        }, [E("div", j, [E("div", null, g(S(Ue)("Pay.GainTime")) + "：", 1), E("div", null, g(S(Ue)("Pay.GainSource")) + "：", 1), E("div", null, g(S(Ue)("Pay.TeamGainCoinDelta")) + "：", 1), E("div", null, g(S(Ue)("Pay.TeamGainWalletDelta")) + "：", 1)]), E("div", H, [E("div", null, g(a.createTime ? ("getUTCToLocal" in e ? e.getUTCToLocal : S(R))(a.createTime) : "-"), 1), E("div", null, g(Ye(a.bizType)), 1), E("div", null, g(Ke(a.coinDelta)), 1), E("div", null, g(Ke(a.walletDelta, !0)), 1)])], 64)) : (p(), T(A, {
          key: 0
        }, [E("div", B, [E("div", null, g(S(Ue)("Pay.GainTime")) + "：", 1), E("div", null, g(S(Ue)("Pay.GainSource")) + "：", 1), E("div", null, g(S(Ue)("Pay.TakeEffectTime")) + "：", 1), E("div", null, g(S(Ue)("Pay.ExpiredTime")) + "：", 1), E("div", null, g(S(Ue)("Pay.RhAmount")) + "：", 1)]), E("div", M, [E("div", null, g(a.gainTime ? ("getUTCToLocal" in e ? e.getUTCToLocal : S(R))(a.gainTime) : "-"), 1), E("div", null, g(a.source ?? "-"), 1), E("div", null, g(a.takeEffectTime ? ("getUTCToLocal" in e ? e.getUTCToLocal : S(R))(a.takeEffectTime) : "-"), 1), E("div", null, g(a.expiredTime ? ("getUTCToLocal" in e ? e.getUTCToLocal : S(R))(a.expiredTime) : "-"), 1), E("div", null, g(S($e)(a)), 1)])], 64))])))), 128))], 512)) : C("", !0), "3" === xe.value ? (p(), T("div", {
          key: 2,
          class: "list power-consume",
          ref_key: "scrollContainer",
          ref: Je
        }, [(p(!0), T(A, null, L(qe.value, (a => (p(), T("div", {
          class: "list-item",
          key: a.pk || a.taskId || a.id
        }, [Be.value ? (p(), T(A, {
          key: 1
        }, [E("div", ye, [E("span", Te, g(S(Ue)("Pay.ConsumeTime")) + "：", 1), E("span", pe, g(a.createTime ? ("getUTCToLocal" in e ? e.getUTCToLocal : S(R))(a.createTime) : "-"), 1)]), E("div", fe, [E("span", Ce, g(S(Ue)("Pay.ConsumeType")) + "：", 1), E("span", Pe, g(Ye(a.bizType)), 1)]), E("div", Ee, [E("span", ge, g(S(Ue)("Pay.TeamConsumeCoinDelta")) + "：", 1), E("span", Se, g(Ke(a.coinDelta)), 1)]), E("div", Ae, [E("span", Le, g(S(Ue)("Pay.TeamConsumeWalletDelta")) + "：", 1), E("span", ke, g(Ke(a.walletDelta, !0)), 1)]), E("div", De, [E("span", Re, g(S(Ue)("Pay.TeamRecordRemark")) + "：", 1), E("span", he, g(Qe(a)), 1)])], 64)) : (p(), T(A, {
          key: 0
        }, [E("div", W, [E("span", x, g(S(Ue)("Pay.TaskStartTime")) + "：", 1), E("span", Y, g(a.createTime ? ("getUTCToLocal" in e ? e.getUTCToLocal : S(R))(a.createTime) : "-"), 1)]), E("div", K, [E("span", Q, g(S(Ue)("Pay.TaskID")) + "：", 1), E("span", Z, g(a?.taskId ?? "-"), 1)]), E("div", q, [E("span", J, g(S(Ue)("Pay.TaskType")) + "：", 1), E("span", V, g(a?.taskCategoryDisplay || "-"), 1)]), E("div", X, [E("span", ee, g(S(Ue)("Pay.TaskStatus")) + "：", 1), E("span", ae, g(Ta(a)), 1)]), E("div", le, [E("span", se, g(S(Ue)("Pay.TaskName")) + "：", 1), E("span", ne, g(pa(a)), 1)]), E("div", ie, [E("span", ue, g(S(Ue)("Pay.UsedTime")) + "：", 1), E("span", te, g(ya(a)), 1)]), E("div", oe, [E("span", re, g(S(Ue)("Common.RHcoin")) + "：", 1), E("span", ce, g(a?.coinAmount ?? "-"), 1)]), E("div", ve, [E("span", de, g(ma.value ? "($)" : "(¥)") + " " + g(S(Ue)("Pay.Cost")) + "：", 1), E("span", me, g(a?.moneyAmount ?? "-"), 1)])], 64))])))), 128))], 512)) : C("", !0), f(l, {
          open: va.value,
          "onUpdate:open": a[0] || (a[0] = e => va.value = e),
          title: e.$t("Pay.RejectReasonTitle"),
          footer: null,
          centered: "",
          onCancel: Aa
        }, {
          default: D((() => [E("div", Ne, g(da.value || "-"), 1)])),
          _: 1
        }, 8, ["open", "title"])])
      }
    }
  }), [
    ["__scopeId", "data-v-b360d455"]
  ]),
  Ie = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Ue
  }, Symbol.toStringTag, {
    value: "Module"
  }));
export {
  Ue as H, Ie as h, I as u
};
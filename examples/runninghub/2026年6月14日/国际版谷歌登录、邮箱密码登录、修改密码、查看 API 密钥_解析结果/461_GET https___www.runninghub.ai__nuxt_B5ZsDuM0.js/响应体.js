import {
  a6 as e,
  er as a,
  g as t,
  c6 as i,
  r as n,
  bp as l,
  E as r,
  D as u,
  j as s,
  e as v,
  o as c,
  K as p,
  Y as o,
  h as b,
  c7 as d,
  Z as R,
  V as y,
  $ as g,
  dc as h,
  dR as m,
  a3 as I,
  a1 as x,
  a2 as f,
  a0 as k,
  a$ as $,
  an as D,
  ew as C
} from "./DqA9KkXm.js";
import {
  T as H,
  _ as S
} from "./SM2Ihw-t.js";
import {
  _ as w
} from "./UBo3FUxI.js";
const M = "" + new URL("invite-m-his-bg.BIr0Pazq.png", import.meta.url).href,
  T = "" + new URL("rh-invite-empty.Z27qOpwY.png", import.meta.url).href,
  E = {
    class: "record-history"
  },
  _ = {
    class: "record-history-list m-block"
  },
  P = ["src"],
  K = {
    class: "text-secondary",
    style: {
      flex: "1"
    }
  },
  N = {
    class: "text-secondary"
  },
  O = {
    class: "text-secondary",
    style: {
      flex: "1"
    }
  },
  U = {
    class: "text-secondary"
  },
  Y = {
    class: "record-history-info m-block"
  },
  j = ["src"],
  z = {
    class: "info-title"
  },
  L = {
    key: 0
  },
  q = {
    key: 0,
    class: "rebate-table-wrapper"
  },
  A = {
    class: "rebate-table"
  },
  F = {
    key: 0
  },
  J = {
    key: 1
  },
  Z = {
    key: 0
  },
  B = {
    key: 0
  },
  V = {
    key: 1
  },
  G = {
    key: 1
  },
  Q = {
    key: 0
  },
  W = {
    key: 1
  },
  X = {
    key: 2
  },
  ee = {
    key: 0
  },
  ae = {
    key: 1
  },
  te = {
    key: 3
  },
  ie = {
    key: 0
  },
  ne = {
    key: 1
  },
  le = {
    key: 4
  },
  re = {
    key: 0
  },
  ue = {
    key: 1
  },
  se = {
    key: 0
  },
  ve = {
    key: 1
  },
  ce = {
    key: 0
  },
  pe = {
    key: 1
  },
  oe = {
    key: 0
  },
  be = {
    key: 1
  },
  de = {
    key: 0
  },
  Re = {
    key: 1
  },
  ye = e({
    __name: "InviteRecord",
    props: {
      inviteInfo: Object
    },
    setup(e) {
      const {
        getRegisterList: ye,
        getInviteConsumeDetail: ge
      } = a(), he = e => (Math.round(1e4 * e) / 100).toString(), me = e, Ie = t((() => {
        try {
          const e = me.inviteInfo?.inviteConfig && JSON.parse(me.inviteInfo?.inviteConfig);
          return e?.gainRebate?.enable
        } catch (e) {
          return !1
        }
      })), xe = t((() => {
        try {
          return JSON.parse(me.inviteInfo?.inviteConfig || "{}")
        } catch (e) {
          return {}
        }
      })), fe = t((() => {
        const e = xe.value?.gainRebate;
        return !!e?.purchaseMembership && !(e.purchaseMembership?.enable || e.purchaseRHCoin?.enable || e.walletRecharge?.enable || e.purchaseDedicated?.enable || e.apiRebate?.enable)
      })), ke = t((() => {
        const e = xe.value?.gainRebate;
        if (!e) return [];
        return [{
          key: "purchaseMembership",
          i18nKey: "Invite.RebateScenario1"
        }, {
          key: "purchaseRHCoin",
          i18nKey: "Invite.RebateScenario3"
        }, {
          key: "walletRecharge",
          i18nKey: "Invite.RebateScenario2"
        }, {
          key: "purchaseDedicated",
          i18nKey: "Invite.RebateScenario4"
        }, {
          key: "apiRebate",
          i18nKey: "Invite.RebateScenario5"
        }].filter((a => e[a.key]?.enable)).map((e => e.i18nKey))
      })), $e = t((() => {
        const e = xe.value?.gainRebate;
        if (!e) return !0;
        return !["purchaseMembership", "purchaseRHCoin", "walletRecharge", "purchaseDedicated", "apiRebate"].some((a => e[a]?.enable && Number(e[a]?.laterRate || 0) > 0))
      })), De = i(), Ce = n("1"), He = l({
        current: 1,
        size: 20
      }), Se = n(0), we = n([]), Me = n(null), Te = n(436), Ee = l({
        current: 1,
        size: 10
      }), _e = n(0), Pe = n([]), Ke = async () => {
        let e = await ye(He);
        we.value = we.value.concat(e.records), Se.value = e.total
      }, Ne = e => {
        "1" === e ? (we.value = [], He.current = 1, Ke()) : (Pe.value = [], Ee.current = 1, (async () => {
          let e = await ge(Ee);
          Array.isArray(e) && (Pe.value = Pe.value.concat(e), e.length < Ee.size ? _e.value = Pe.value.length : _e.value = Pe.value.length + 1)
        })())
      }, Oe = e => {
        const a = e.target;
        a.scrollTop + a.clientHeight >= a.scrollHeight && we.value.length < Se.value && (He.current++, Ke())
      }, Ue = () => {
        u((() => {
          if (Me.value) {
            console.log("recordHistoryInfoRef.value.clientHeight", Me.value.clientHeight);
            const e = Me.value.clientHeight;
            e > 0 && (Te.value = e)
          }
        }))
      };
      return r((() => {
        u((() => {
          Ue()
        }))
      })), s([xe, fe, $e], (() => {
        u((() => {
          Ue()
        }))
      }), {
        deep: !0
      }), Ke(), (e, a) => {
        const t = h,
          i = m,
          n = S,
          l = H,
          r = w;
        return c(), v("div", E, [p("div", _, [p("img", {
          class: "m-block-bg",
          src: b(M),
          alt: ""
        }, null, 8, P), o(l, {
          class: "rh-tabs",
          centered: b(d)(b(De)),
          activeKey: Ce.value,
          "onUpdate:activeKey": a[0] || (a[0] = e => Ce.value = e),
          onChange: Ne
        }, {
          default: R((() => [o(n, {
            key: "1",
            tab: e.$t("Invite.newUsers")
          }, {
            default: R((() => [o(t, {
              class: "record-divier m-0"
            }), we.value.length ? (c(), v("div", {
              key: 1,
              class: "invite-list",
              style: I({
                height: (b(d)(b(De)) ? 326 : Te.value) + "px",
                minHeight: "326px"
              }),
              onScroll: Oe
            }, [(c(!0), v(x, null, f(we.value, ((a, t) => (c(), v("div", {
              key: t,
              class: "invite-item d-flex py-2"
            }, [p("div", K, k(e.$t("Invite.newUserTip", {
              user: a?.phone || a?.email,
              amount: 500
            })), 1), p("div", N, k(b($)(Number(a.rebateTime)).format("YYYY-MM-DD HH:mm:ss")), 1)])))), 128))], 36)) : (c(), y(i, {
              key: 0,
              image: b(T),
              class: "text-secondary invite-empty",
              description: e.$t("Invite.NoData"),
              style: I({
                height: (b(d)(b(De)) ? 326 : Te.value) + "px",
                minHeight: "326px"
              })
            }, null, 8, ["image", "description", "style"]))])),
            _: 1
          }, 8, ["tab"]), Ie.value && !fe.value ? (c(), y(n, {
            key: "2",
            tab: e.$t("Invite.vpiUsers")
          }, {
            default: R((() => [o(t, {
              class: "record-divier m-0"
            }), Pe.value.length ? (c(), v("div", {
              key: 1,
              class: "vip-list",
              style: I({
                height: (b(d)(b(De)) ? 326 : Te.value) + "px",
                minHeight: "326px"
              })
            }, [(c(!0), v(x, null, f(Pe.value, ((e, a) => (c(), v("div", {
              key: a,
              class: "invite-item d-flex py-2"
            }, [p("div", O, k(e.content), 1), p("div", U, k(e.createTime), 1)])))), 128))], 4)) : (c(), y(i, {
              key: 0,
              image: b(T),
              class: "text-secondary invite-empty",
              description: e.$t("Invite.NoData"),
              style: I({
                height: (b(d)(b(De)) ? 326 : Te.value) + "px",
                minHeight: "326px"
              })
            }, null, 8, ["image", "description", "style"]))])),
            _: 1
          }, 8, ["tab"])) : g("", !0)])),
          _: 1
        }, 8, ["centered", "activeKey"])]), p("div", Y, [p("img", {
          class: "m-block-bg",
          src: b(M),
          alt: ""
        }, null, 8, j), p("div", z, k(e.$t("Invite.InviteExplain")), 1), p("ol", {
          class: "info-list text-secondary small",
          ref_key: "recordHistoryInfoRef",
          ref: Me
        }, [p("li", null, k(e.$t("Invite.InviteExplain1", {
          inviterCoin: xe.value?.gainCoin?.inviterCoin || 0,
          inviteeCoin: xe.value?.gainCoin?.inviteeCoin || 0,
          expiredDay: xe.value?.gainCoin?.expiredDay || 0
        })), 1), p("li", null, k(e.$t("Invite.InviteExplain2")), 1), xe.value?.gainRebate?.enable && !fe.value ? (c(), v(x, {
          key: 0
        }, [p("li", null, [p("span", null, k(e.$t("Invite.InviteExplain3Prefix")), 1), (c(!0), v(x, null, f(ke.value, ((a, t) => (c(), v(x, {
          key: a
        }, [p("span", null, k(e.$t(a)), 1), t < ke.value.length - 1 ? (c(), v("span", L, k(e.$t("Invite.Comma")), 1)) : g("", !0)], 64)))), 128)), p("span", null, k(e.$t("Invite.InviteExplain3Suffix")), 1)]), xe.value?.gainRebate?.purchaseMembership ? (c(), v("div", q, [p("table", A, [p("thead", null, [p("tr", null, [p("th", null, k(e.$t("Invite.RebateTableScenario")), 1), p("th", null, [D(k(e.$t("Invite.RebateTableFirstRate")) + " ", 1), o(r, {
          trigger: "hover"
        }, {
          content: R((() => [p("p", null, k(e.$t("Invite.FirstRateTip")), 1)])),
          default: R((() => [o(b(C), {
            style: {
              cursor: "pointer",
              "margin-left": "5px"
            }
          })])),
          _: 1
        })]), $e.value ? g("", !0) : (c(), v("th", F, k(e.$t("Invite.RebateTableLaterRate")), 1)), $e.value ? g("", !0) : (c(), v("th", J, [D(k(e.$t("Invite.RebateTableExpiredDay")) + " ", 1), o(r, {
          trigger: "hover"
        }, {
          content: R((() => [p("p", null, k(e.$t("Invite.RebateTableExpiredDayTip")), 1)])),
          default: R((() => [o(b(C), {
            style: {
              cursor: "pointer",
              "margin-left": "5px"
            }
          })])),
          _: 1
        })]))])]), p("tbody", null, [xe.value?.gainRebate?.purchaseMembership ? (c(), v(x, {
          key: 0
        }, [xe.value?.gainRebate?.purchaseMembership?.enable ? (c(), v("tr", Z, [p("td", null, k(e.$t("Invite.RebateScenario1")), 1), p("td", null, k(he(xe.value?.gainRebate?.purchaseMembership?.firstRate || 0)) + "% ", 1), $e.value ? g("", !0) : (c(), v("td", B, k(he(xe.value?.gainRebate?.purchaseMembership?.laterRate || 0)) + "% ", 1)), $e.value ? g("", !0) : (c(), v("td", V, k(9999 === (xe.value?.gainRebate?.purchaseMembership?.expiredDay || 0) ? e.$t("Invite.Permanent") : xe.value?.gainRebate?.purchaseMembership?.expiredDay || 0), 1))])) : g("", !0), xe.value?.gainRebate?.walletRecharge?.enable ? (c(), v("tr", G, [p("td", null, k(e.$t("Invite.RebateScenario2")), 1), p("td", null, k(he(xe.value?.gainRebate?.walletRecharge?.firstRate || 0)) + "% ", 1), $e.value ? g("", !0) : (c(), v("td", Q, k(he(xe.value?.gainRebate?.walletRecharge?.laterRate || 0)) + "% ", 1)), $e.value ? g("", !0) : (c(), v("td", W, k(9999 === (xe.value?.gainRebate?.walletRecharge?.expiredDay || 0) ? e.$t("Invite.Permanent") : xe.value?.gainRebate?.walletRecharge?.expiredDay || 0), 1))])) : g("", !0), xe.value?.gainRebate?.purchaseRHCoin?.enable ? (c(), v("tr", X, [p("td", null, k(e.$t("Invite.RebateScenario3")), 1), p("td", null, k(he(xe.value?.gainRebate?.purchaseRHCoin?.firstRate || 0)) + "% ", 1), $e.value ? g("", !0) : (c(), v("td", ee, k(he(xe.value?.gainRebate?.purchaseRHCoin?.laterRate || 0)) + "% ", 1)), $e.value ? g("", !0) : (c(), v("td", ae, k(9999 === (xe.value?.gainRebate?.purchaseRHCoin?.expiredDay || 0) ? e.$t("Invite.Permanent") : xe.value?.gainRebate?.purchaseRHCoin?.expiredDay || 0), 1))])) : g("", !0), xe.value?.gainRebate?.purchaseDedicated?.enable ? (c(), v("tr", te, [p("td", null, k(e.$t("Invite.RebateScenario4")), 1), p("td", null, k(he(xe.value?.gainRebate?.purchaseDedicated?.firstRate || 0)) + "% ", 1), $e.value ? g("", !0) : (c(), v("td", ie, k(he(xe.value?.gainRebate?.purchaseDedicated?.laterRate || 0)) + "% ", 1)), $e.value ? g("", !0) : (c(), v("td", ne, k(9999 === (xe.value?.gainRebate?.purchaseDedicated?.expiredDay || 0) ? e.$t("Invite.Permanent") : xe.value?.gainRebate?.purchaseDedicated?.expiredDay || 0), 1))])) : g("", !0), xe.value?.gainRebate?.apiRebate?.enable ? (c(), v("tr", le, [p("td", null, [D(k(e.$t("Invite.RebateScenario5")) + " ", 1), o(r, {
          trigger: "hover"
        }, {
          content: R((() => [p("p", null, k(e.$t("Invite.RebateScenario5Tip")), 1)])),
          default: R((() => [o(b(C), {
            style: {
              cursor: "pointer",
              "margin-left": "5px"
            }
          })])),
          _: 1
        })]), a[1] || (a[1] = p("td", null, " - ", -1)), $e.value ? g("", !0) : (c(), v("td", re, k(he(xe.value?.gainRebate?.apiRebate?.laterRate || 0)) + "% ", 1)), $e.value ? g("", !0) : (c(), v("td", ue, k(9999 === (xe.value?.gainRebate?.apiRebate?.expiredDay || 0) ? e.$t("Invite.Permanent") : xe.value?.gainRebate?.apiRebate?.expiredDay || 0), 1))])) : g("", !0)], 64)) : (c(), v(x, {
          key: 1
        }, [p("tr", null, [p("td", null, k(e.$t("Invite.RebateScenario1")), 1), p("td", null, k(he(xe.value?.gainRebate?.firstRate || 0)) + "%", 1), $e.value ? g("", !0) : (c(), v("td", se, k(he(xe.value?.gainRebate?.laterRate || 0)) + "% ", 1)), $e.value ? g("", !0) : (c(), v("td", ve, k(9999 === (xe.value?.gainRebate?.expiredDay || 372) ? e.$t("Invite.Permanent") : xe.value?.gainRebate?.expiredDay || 372), 1))]), p("tr", null, [p("td", null, k(e.$t("Invite.RebateScenario2")), 1), p("td", null, k(he(xe.value?.gainRebate?.firstRate || 0)) + "%", 1), $e.value ? g("", !0) : (c(), v("td", ce, k(he(xe.value?.gainRebate?.laterRate || 0)) + "% ", 1)), $e.value ? g("", !0) : (c(), v("td", pe, k(9999 === (xe.value?.gainRebate?.expiredDay || 372) ? e.$t("Invite.Permanent") : xe.value?.gainRebate?.expiredDay || 372), 1))]), p("tr", null, [p("td", null, k(e.$t("Invite.RebateScenario3")), 1), p("td", null, k(he(xe.value?.gainRebate?.firstRate || 0)) + "%", 1), $e.value ? g("", !0) : (c(), v("td", oe, k(he(xe.value?.gainRebate?.laterRate || 0)) + "% ", 1)), $e.value ? g("", !0) : (c(), v("td", be, k(9999 === (xe.value?.gainRebate?.expiredDay || 372) ? e.$t("Invite.Permanent") : xe.value?.gainRebate?.expiredDay || 372), 1))]), p("tr", null, [p("td", null, k(e.$t("Invite.RebateScenario4")), 1), p("td", null, k(he(xe.value?.gainRebate?.firstRate || 0)) + "%", 1), $e.value ? g("", !0) : (c(), v("td", de, k(he(xe.value?.gainRebate?.laterRate || 0)) + "% ", 1)), $e.value ? g("", !0) : (c(), v("td", Re, k(9999 === (xe.value?.gainRebate?.expiredDay || 372) ? e.$t("Invite.Permanent") : xe.value?.gainRebate?.expiredDay || 372), 1))])], 64))])])])) : g("", !0), p("li", null, k(e.$t("Invite.InviteExplain4NewInsert")), 1), p("li", null, k(e.$t("Invite.InviteExplain4New")), 1)], 64)) : g("", !0), p("li", null, k(e.$t("Invite.InviteExplain6Old")), 1), p("li", null, k(e.$t("Invite.InviteExplain7Old")), 1)], 512)])])
      }
    }
  });
export {
  ye as _
};
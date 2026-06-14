import {
  a6 as e,
  aN as a,
  cA as l,
  Q as t,
  l as n,
  g as o,
  r as s,
  E as r,
  D as i,
  j as c,
  I as u,
  e as p,
  o as d,
  a1 as m,
  Y as v,
  h as g,
  aI as b,
  K as y,
  aF as h,
  c3 as C,
  aq as P,
  a2 as f,
  $ as k,
  a0 as w,
  R as x,
  an as N,
  O as _
} from "./DqA9KkXm.js";
import {
  u as T
} from "./CYjjx83D.js";
import S from "./C4jSYCpV.js";
import I from "./C59beoZ1.js";
import U from "./GZZrYIM0.js";
import {
  l as j,
  v as O,
  a as A,
  b as F,
  c as L
} from "./Eoywe-Nc.js";
import {
  l as $
} from "./BpAUtNU6.js"; /* empty css        */
import "./D2thPz91.js";
import "./Bc7TV4R0.js";
import "./DujhOqnv.js";
import "./VPrdNIIw.js"; /* empty css        */ /* empty css        */ /* empty css        */
const V = {
    key: 0,
    class: "team-membership-plan"
  },
  M = {
    class: "team-scroll-buttons"
  },
  W = {
    class: "title"
  },
  E = ["src"],
  B = {
    class: "tag-text"
  },
  q = {
    class: "tag-date"
  },
  R = {
    class: "price-box"
  },
  H = {
    class: "price"
  },
  Y = {
    class: "original-price"
  },
  D = ["src"],
  K = {
    key: 0,
    class: "package-selection-pc"
  },
  Q = {
    class: "package-title"
  },
  X = {
    class: "package-option-text"
  },
  z = {
    key: 0,
    class: "or-divider"
  },
  G = {
    class: "or-circle"
  },
  J = {
    class: "team-benefit-note"
  },
  Z = ["onClick"],
  ee = ["textContent"],
  ae = {
    key: 1,
    class: "team-membership-plan-h5"
  },
  le = {
    class: "card-wrap"
  },
  te = {
    class: "card-inner-wrap"
  },
  ne = ["onClick"],
  oe = {
    class: "title"
  },
  se = ["src"],
  re = {
    class: "price"
  },
  ie = {
    class: "original-price"
  },
  ce = {
    key: 0,
    class: "package-selection-h5"
  },
  ue = {
    class: "package-title-h5"
  },
  pe = {
    class: "package-option-h5-text"
  },
  de = {
    class: "team-benefit-note-h5"
  },
  me = {
    class: "footer"
  },
  ve = {
    class: "m-btn-box"
  },
  ge = {
    class: "f-l"
  },
  be = {
    style: {
      display: "block"
    }
  },
  ye = {
    class: "price-box price-unit"
  },
  he = {
    class: "price-box"
  },
  Ce = {
    class: "f-r"
  },
  Pe = ["textContent"],
  fe = _(e({
    __name: "TeamMembershipPlan",
    props: {
      isPc: {
        type: Boolean
      },
      moneyList: {}
    },
    emits: ["buyHandle"],
    setup(e, {
      expose: _,
      emit: fe
    }) {
      const ke = e,
        we = fe,
        xe = a(),
        {
          getProducts: Ne,
          getActivePlan: _e
        } = l(),
        {
          getCurrencySymbol: Te
        } = T(),
        {
          t: Se
        } = t(),
        Ie = n(),
        Ue = o((() => Te())),
        je = s(null),
        Oe = s(!1),
        Ae = s(!1),
        Fe = s(!1),
        Le = s("purchase"),
        $e = s(null),
        Ve = s(null),
        Me = s([]),
        We = o((() => {
          const e = xe.currentTeamId;
          return e && "0" !== e ? e : null
        })),
        Ee = s(null),
        Be = s(!1),
        qe = s(!1),
        Re = s(!0),
        He = s(!1),
        Ye = () => {
          if (!Ee.value) return;
          const {
            scrollLeft: e,
            scrollWidth: a,
            clientWidth: l
          } = Ee.value, t = Math.ceil(e), n = a - l;
          Be.value = t > 0, qe.value = t < n - 1, Re.value = t <= 1, He.value = t >= n - 1
        },
        De = () => {
          Ee.value && (Ee.value.scrollBy({
            left: -340,
            behavior: "smooth"
          }), Ee.value.addEventListener("scrollend", (() => Ye()), {
            once: !0
          }))
        },
        Ke = () => {
          Ee.value && (Ee.value.scrollBy({
            left: 340,
            behavior: "smooth"
          }), Ee.value.addEventListener("scrollend", (() => Ye()), {
            once: !0
          }))
        },
        Qe = () => {
          Ee.value && Ye()
        };

      function Xe(e) {
        const a = String(e || "").trim().toLowerCase().replace(/\s+/g, "");
        return {
          lite: "lite",
          "0009": "lite",
          "0010": "lite",
          3001: "lite",
          "轻享版": "lite",
          liteplus: "lite_plus",
          1009: "lite_plus",
          1010: "lite_plus",
          3002: "lite_plus",
          "轻享版plus": "lite_plus",
          basic: "basic",
          hobbyist: "basic",
          personal: "basic",
          "0005": "basic",
          "0006": "basic",
          3003: "basic",
          "基础版": "basic",
          basicplus: "basic_plus",
          hobbyistplus: "basic_plus",
          personalplus: "basic_plus",
          1005: "basic_plus",
          1006: "basic_plus",
          3004: "basic_plus",
          "基础版plus": "basic_plus",
          pro: "pro",
          3005: "pro",
          "专业版": "pro",
          proplus: "pro_plus",
          3006: "pro_plus",
          "专业版plus": "pro_plus"
        } [a] || a
      }

      function ze(e) {
        return Number((Number(e || 0) / 100).toFixed(2))
      }
      r((async () => {
        i((() => Qe())), setTimeout(Qe, 200), await na()
      })), c((() => xe.currentTeamId), (async () => {
        await na()
      })), u((() => {
        Ee.value && Ee.value.removeEventListener("scroll", Ye)
      }));
      const Ge = o((() => {
          const e = ke.moneyList || [],
            a = a => e.filter((e => 3 === e.serviceUnit && e.buyType === a && "0011" !== e.productCode && "1011" !== e.productCode)),
            l = a(0);
          return l.length > 0 ? l : a(1)
        })),
        Je = o((() => {
          const e = new Map;
          return Ge.value.forEach((a => {
            [a?.productName, a?.productNameEn, a?.productCode].map((e => Xe(e))).filter(Boolean).forEach((l => {
              e.has(l) || e.set(l, a)
            }))
          })), (Me.value || []).slice().sort(((e, a) => Number(e?.sort || 0) - Number(a?.sort || 0))).map((a => {
            const l = Xe(a?.planName || a?.planNameEn || a?.planCode),
              t = e.get(l);
            return {
              ...t || {},
              id: a?.productId || a?.id,
              teamProductId: a?.productId,
              teamPlanCode: a?.planCode,
              teamPlanName: a?.planName,
              productName: a?.planName || t?.productName || "",
              productCode: a?.planCode || t?.productCode,
              price: ze(a?.monthlyPrice),
              originalPrice: t?.originalPrice ?? ze(a?.yearlyPrice),
              currency: a?.currency,
              currencySymbol: "USD" === a?.currency || "CNY" === a?.currency ? Te(a.currency) : Te(),
              packageList: a?.packageList || t?.packageList || [],
              rightConfigList: t?.rightConfigList || [],
              walletVersionCoin: a?.walletVersionCoin,
              walletVersionWallet: a?.walletVersionWallet,
              coinVersionCoin: a?.coinVersionCoin,
              coinVersionWallet: a?.coinVersionWallet,
              renewOrUpgradeFlag: a?.renewOrUpgradeFlag
            }
          })).filter((e => e.teamProductId))
        })),
        Ze = o((() => xe.isInTeamSpace && !xe.isAdmin));

      function ea(e) {
        const a = Xe(e);
        return "lite" === a || "lite_plus" === a ? "enjoy-lightly-box" : "basic" === a || "basic_plus" === a ? "play-freely-box" : "0012" === e ? "max-box" : "noble-box"
      }

      function aa(e) {
        const a = Xe(e);
        return "lite" === a || "lite_plus" === a ? O : "basic" === a || "basic_plus" === a ? A : "0012" === e ? F : L
      }

      function la(e) {
        return e?.packageList || []
      }

      function ta(e) {
        const a = Number(e?.maxSeats ?? e?.maxSeatCount ?? e?.max_seats ?? 9999);
        return a > 0 ? a : 9999
      }
      async function na() {
        try {
          const [e, a] = await Promise.all([Ne(We.value), We.value ? _e(We.value).catch((() => null)) : Promise.resolve(null)]);
          Me.value = Array.isArray(e) ? e : [], Ve.value = a?.plan || null
        } catch (e) {
          console.error("[TeamMembershipPlan] Failed to load team membership products:", e), Ve.value = null
        }
      }

      function oa() {
        return Math.max(1, Number(Ve.value?.totalSeats || 1))
      }

      function sa(e) {
        return !(!Ve.value?.planCode || !e?.teamPlanCode) && Ve.value.planCode === e.teamPlanCode
      }

      function ra() {
        const e = Ve.value?.endTime;
        return e ? String(e).substring(0, 10) : ""
      }

      function ia(e) {
        return e ? Ze.value ? Se("Pay.YouAreTeamMember") : "1" === e?.renewOrUpgradeFlag ? Se("Pay.TeamActionRenew") : "2" === e?.renewOrUpgradeFlag ? Se("Pay.Upgrade") : "0" === e?.renewOrUpgradeFlag ? function() {
          const e = Ve.value?.planName || "";
          return Se("Pay.opened") + e + Se("Pay.memberName")
        }() : Se("Pay.TeamActionOpen") : Se("Pay.TeamActionOpen")
      }

      function ca(e) {
        return Ze.value || "0" === e?.renewOrUpgradeFlag
      }

      function ua(e) {
        return ca(e) ? "btn-team-disabled" : ""
      }

      function pa(e) {
        if (!e || ca(e)) return;
        const a = e?.renewOrUpgradeFlag,
          l = "1" === a,
          t = "2" === a;
        !l && !t || We.value && Ve.value?.planCode ? (Le.value = l ? "renew" : t ? "upgrade" : "purchase", $e.value = e, t ? Fe.value = !0 : l ? Ae.value = !0 : Oe.value = !0) : x.warning(Se("Pay.TeamPlanIncomplete"))
      }

      function da(e) {
        const a = $e.value;
        if (!a) return;
        Oe.value = !1, Ae.value = !1, Fe.value = !1;
        const l = e.months >= 12 ? `${e.months/12}${Se("Pay.TeamPeriodYear")}` : `${e.months}${Se("Pay.TeamPeriodMonth")}`,
          t = Le.value,
          n = "renew" === t,
          o = "upgrade" === t,
          s = n ? oa() : e.seatCount,
          r = {
            renew: Se("Pay.TeamActionRenew"),
            upgrade: Se("Pay.Upgrade"),
            purchase: Se("Pay.TeamActionOpen")
          };
        we("buyHandle", {
          productId: a.teamProductId,
          productName: a.productName,
          productCode: a.teamPlanCode,
          price: e.totalPrice,
          isTeamMembership: !0,
          teamAction: t,
          teamActionText: r[t] || Se("Pay.TeamActionOpen"),
          teamDurationText: `${l} / ${s}${Se("Pay.TeamSeatUnit")}`,
          teamPriceSummary: {
            totalPrice: e.totalPrice,
            totalPriceCents: e.totalPriceCents,
            seatCount: s,
            months: e.months,
            unitPrice: Number(a.price) || 0
          },
          teamMembershipOrderInfo: {
            teamId: We.value,
            teamPlanCode: a.teamPlanCode,
            seatCount: s,
            months: e.months,
            renew: n,
            upgrade: o,
            seatAdd: !1
          }
        }, (e => {}))
      }
      return c(Je, (e => {
        !(e.length > 0) || je.value && e.some((e => e.id === je.value?.id)) || (je.value = e.find((e => "0" !== e?.renewOrUpgradeFlag)) || e[0]), i((() => {
          setTimeout(Qe, 200)
        }))
      }), {
        immediate: !0
      }), _({
        loadTeamMembershipProducts: na
      }), (e, a) => {
        return d(), p(m, null, [("isPc" in e ? e.isPc : g(b)) ? (d(), p("div", V, [y("div", M, [h(y("div", {
          class: "team-scroll-btn left",
          onClick: De
        }, null, 512), [
          [C, Be.value]
        ]), h(y("div", {
          class: "team-scroll-btn right",
          onClick: Ke
        }, null, 512), [
          [C, qe.value]
        ])]), y("div", {
          class: P(["team-content-container", {
            "hide-left-gradient": Re.value,
            "hide-right-gradient": He.value
          }])
        }, [y("div", {
          class: "__wrap",
          ref_key: "teamContentWrapper",
          ref: Ee,
          onScroll: Ye
        }, [(d(!0), p(m, null, f(Je.value, (a => (d(), p("div", {
          class: P(["option-box", [ea(a.productCode)]]),
          key: a.id
        }, [y("p", W, [y("img", {
          src: aa(a.productCode),
          class: "title-icon"
        }, null, 8, E), y("span", null, w(a.productName), 1)]), y("span", {
          class: P(["tab-box", {
            hide: !sa(a)
          }])
        }, [y("span", B, w(e.$t("Pay.opened")), 1), y("span", q, w(ra()) + w(e.$t("Pay.Expires")), 1)], 2), y("div", R, [y("p", H, [y("span", null, w(a.currencySymbol || Ue.value), 1), y("span", null, w(a.price), 1)]), y("span", Y, w(g(Ie) ? a.currencySymbol || Ue.value : "原价") + w(a.originalPrice), 1)]), y("img", {
          src: "0012" === a.productCode ? g(j) : g($),
          class: "line"
        }, null, 8, D), la(a).length > 0 ? (d(), p("div", K, [y("p", Q, w(e.$t("Pay.CardPackageSelection")), 1), (d(!0), p(m, null, f(la(a), ((e, l) => (d(), p(m, {
          key: e.id
        }, [y("div", {
          class: P(["package-option", {
            "package-option-coins": "biduoduo" === e.packageCode,
            "package-option-wallet": "qianduoduo" === e.packageCode
          }])
        }, [y("span", X, [N(w(e.packageName) + "： ", 1), y("span", {
          class: P("biduoduo" === e.packageCode ? "package-highlight-coins" : "")
        }, w(e.coinValue), 3), N("RH" + w(g(Ie) ? "Coins" : "币") + "+ ", 1), y("span", {
          class: P("qianduoduo" === e.packageCode ? "package-highlight-wallet" : "")
        }, w(Ue.value) + w(e.walletValue), 3), N(" " + w(g(Ie) ? "Wallet" : "钱包"), 1)])], 2), 0 === l && la(a).length > 1 ? (d(), p("div", z, [y("span", G, w(g(Ie) ? "or" : "或"), 1)])) : k("", !0)], 64)))), 128))])) : k("", !0), y("p", J, w(g(Se)("Pay.TeamBenefitNote")), 1), y("div", {
          class: P(["wait-btn btn", ua(a)]),
          onClick: e => ca(a) ? null : pa(a)
        }, [y("span", {
          class: "btn-text",
          textContent: w(ia(a))
        }, null, 8, ee)], 10, Z)], 2)))), 128))], 544)], 2)])) : (d(), p("div", ae, [y("div", le, [y("div", te, [(d(!0), p(m, null, f(Je.value, (e => (d(), p("div", {
          class: P(["card-item", [ea(e.productCode), {
            "active-item": je.value?.id === e.id
          }, {
            "card-item-disabled": "0" === e.renewOrUpgradeFlag
          }]]),
          key: e.id,
          onClick: a => Ze.value || "0" === e.renewOrUpgradeFlag ? null : je.value = e
        }, [y("p", oe, [y("img", {
          src: aa(e.productCode),
          class: "title-icon"
        }, null, 8, se), N(" " + w(e.productName), 1)]), y("p", re, [y("span", null, w(e.currencySymbol || Ue.value), 1), y("span", null, w(e.price), 1)]), y("p", ie, w(g(Ie) ? e.currencySymbol || Ue.value : "原价") + w(e.originalPrice), 1)], 10, ne)))), 128))])]), je.value && la(je.value).length > 0 ? (d(), p("div", ce, [y("p", ue, w(e.$t("Pay.CardPackageSelection")), 1), (d(!0), p(m, null, f(la(je.value), (e => (d(), p("div", {
          key: e.id,
          class: P(["package-option-h5", {
            "package-option-h5-coins": "biduoduo" === e.packageCode,
            "package-option-h5-wallet": "qianduoduo" === e.packageCode
          }])
        }, [y("span", pe, [N(w(e.packageName) + "： ", 1), y("span", {
          class: P("biduoduo" === e.packageCode ? "package-highlight-h5-coins" : "")
        }, w(e.coinValue), 3), N("RH" + w(g(Ie) ? "Coins" : "币") + "+ ", 1), y("span", {
          class: P("qianduoduo" === e.packageCode ? "package-highlight-h5-wallet" : "")
        }, w(Ue.value) + w(e.walletValue), 3), N(" " + w(g(Ie) ? "Wallet" : "钱包"), 1)])], 2)))), 128))])) : k("", !0), y("p", de, w(g(Se)("Pay.TeamBenefitNote")), 1), y("footer", me, [y("div", ve, [y("div", ge, [y("span", be, [y("span", ye, w(je.value?.currencySymbol || Ue.value), 1), y("span", he, w((je.value?.price || 0).toFixed(2)), 1)])]), y("div", Ce, [y("div", {
          class: P(["btn", ua(je.value)]),
          onClick: a[0] || (a[0] = e => ca(je.value) ? null : pa(je.value))
        }, [y("span", {
          textContent: w(ia(je.value))
        }, null, 8, Pe)], 2)])])])])), v(S, {
          open: Oe.value,
          "onUpdate:open": a[1] || (a[1] = e => Oe.value = e),
          product: $e.value,
          "product-id": $e.value?.teamProductId,
          "plan-code": $e.value?.teamPlanCode,
          "action-type": "purchase",
          "min-seats": (l = $e.value, Number(l?.minSeats ?? l?.minSeatCount ?? l?.min_seats ?? 2)),
          "max-seats": ta($e.value),
          onConfirm: da
        }, null, 8, ["open", "product", "product-id", "plan-code", "min-seats", "max-seats"]), v(I, {
          open: Ae.value,
          "onUpdate:open": a[2] || (a[2] = e => Ae.value = e),
          product: $e.value,
          "product-id": $e.value?.teamProductId,
          "plan-code": $e.value?.teamPlanCode,
          "action-type": "renew",
          "seat-count": oa(),
          "team-id": We.value,
          onConfirm: da
        }, null, 8, ["open", "product", "product-id", "plan-code", "seat-count", "team-id"]), v(U, {
          open: Fe.value,
          "onUpdate:open": a[3] || (a[3] = e => Fe.value = e),
          product: $e.value,
          "product-id": $e.value?.teamProductId,
          "plan-code": $e.value?.teamPlanCode,
          "current-plan": Ve.value,
          "seat-count": oa(),
          "team-id": We.value,
          onConfirm: da
        }, null, 8, ["open", "product", "product-id", "plan-code", "current-plan", "seat-count", "team-id"])], 64);
        var l
      }
    }
  }), [
    ["__scopeId", "data-v-83baa344"]
  ]);
export {
  fe as
  default
};
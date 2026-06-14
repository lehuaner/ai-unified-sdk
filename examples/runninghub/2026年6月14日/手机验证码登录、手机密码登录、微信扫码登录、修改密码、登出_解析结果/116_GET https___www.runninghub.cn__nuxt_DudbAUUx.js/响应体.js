const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./DqA9KkXm.js", "./entry.BZ4wk-Vl.css"]))) => i.map(i => d[i]);
import {
  a6 as e,
  p as a,
  l,
  Q as n,
  T as t,
  P as u,
  r as c,
  g as s,
  aJ as v,
  j as i,
  V as o,
  o as r,
  aE as g,
  h,
  aI as d,
  Z as x,
  K as p,
  e as w,
  a0 as m,
  Y as y,
  a1 as f,
  $ as b,
  aq as E,
  aF as $,
  aG as P,
  aM as k,
  D as C,
  aK as B,
  aL as I
} from "./DqA9KkXm.js";
import {
  S as N
} from "./D2thPz91.js";
const A = {
    class: "wallet-exchange-content"
  },
  R = {
    class: "wallet-exchange-header"
  },
  D = {
    class: "wallet-exchange-title"
  },
  U = {
    key: 0,
    class: "wallet-exchange-loading"
  },
  W = {
    class: "wallet-exchange-info"
  },
  S = {
    class: "wallet-exchange-info-row"
  },
  _ = {
    class: "wallet-exchange-info-label"
  },
  L = {
    class: "wallet-exchange-info-row"
  },
  M = {
    class: "wallet-exchange-info-label"
  },
  T = {
    class: "wallet-exchange-mode-list"
  },
  F = {
    class: "wallet-exchange-mode-title"
  },
  j = {
    class: "wallet-exchange-mode-desc"
  },
  G = {
    class: "wallet-exchange-mode-title"
  },
  K = {
    class: "wallet-exchange-mode-desc"
  },
  V = {
    key: 0,
    class: "wallet-exchange-input-wrap"
  },
  H = {
    class: "wallet-exchange-input-row"
  },
  O = {
    class: "wallet-exchange-input-prefix"
  },
  Y = ["placeholder"],
  q = {
    class: "wallet-exchange-input-actions"
  },
  z = {
    class: "wallet-exchange-preview-main"
  },
  J = {
    class: "wallet-exchange-preview-amount"
  },
  Q = {
    class: "wallet-exchange-preview-mid"
  },
  Z = {
    class: "wallet-exchange-preview-coins"
  },
  X = {
    class: "wallet-exchange-preview-unit"
  },
  ee = {
    class: "wallet-exchange-preview-row"
  },
  ae = {
    class: "wallet-exchange-preview-remaining"
  },
  le = {
    key: 1,
    class: "wallet-exchange-preview-empty-state"
  },
  ne = {
    class: "wallet-exchange-preview-empty-title"
  },
  te = {
    class: "wallet-exchange-preview-row"
  },
  ue = {
    class: "wallet-exchange-preview-remaining"
  },
  ce = {
    class: "wallet-exchange-hints"
  },
  se = {
    key: 0,
    class: "wallet-exchange-hint"
  },
  ve = {
    class: "wallet-exchange-hint"
  },
  ie = {
    class: "wallet-exchange-btns"
  },
  oe = {
    key: 1
  },
  re = {
    key: 2,
    class: "wallet-exchange-empty"
  },
  ge = {
    class: "wallet-exchange-empty-text"
  },
  he = {
    class: "wallet-exchange-btns"
  },
  de = e({
    __name: "WalletExchangeModal",
    props: {
      open: {
        type: Boolean
      },
      isPc: {
        type: Boolean
      },
      isAIForGoogle: {
        type: Boolean
      }
    },
    emits: ["update:open", "back"],
    setup(e, {
      emit: de
    }) {
      const xe = e,
        pe = de,
        {
          proxy: we
        } = a(),
        me = l(),
        {
          t: ye
        } = n(),
        {
          dataLoginUserInfo: fe,
          onGetUserInfo: be
        } = t("user"),
        {
          walletExchangeInfo: Ee,
          walletExchangePreview: $e,
          walletExchangeExecute: Pe
        } = u(),
        ke = c(!1),
        Ce = c(!1),
        Be = c(!1),
        Ie = c(null),
        Ne = c(null),
        Ae = c(""),
        Re = c(""),
        De = c(""),
        Ue = c(!1),
        We = c(null);
      let Se = null,
        _e = 0;
      const Le = s({
          get: () => xe.open,
          set: e => pe("update:open", e)
        }),
        Me = s((() => xe.isAIForGoogle && we.$isAI)),
        Te = s((() => Me.value ? "$" : "¥")),
        Fe = s((() => {
          const e = Number(Ie.value?.minExchangeAmount);
          return Number.isFinite(e) && e > 0 ? e : Me.value ? .1 : 1
        })),
        je = s((() => Number(Ie.value?.giftWalletBalance || 0))),
        Ge = s((() => v(Ie.value?.giftWalletBalance))),
        Ke = s((() => je.value > 0)),
        Ve = s((() => Me.value ? ye("Pay.MinExchangeAmountUSD") : ye("Pay.MinExchangeAmount"))),
        He = s((() => {
          const e = `${Te.value}${v(Fe.value)}`,
            a = `${Te.value}${v(je.value)}`,
            l = `${Te.value}${Ge.value}`;
          return Ke.value ? ye("Pay.ExchangeCustomRange", {
            min: e,
            max: a
          }) : ye("Pay.ExchangeCustomAvailable", {
            amount: l
          })
        })),
        Oe = s((() => "custom" === De.value && Re.value ? `${Te.value} ${v(Re.value)}` : ye("Pay.ExchangeCustomMode"))),
        Ye = s((() => "custom" === De.value && Re.value && !Ue.value ? ye("Pay.ExchangeCustomModeModify") : He.value)),
        qe = s((() => {
          const e = Ie.value?.rateDesc?.trim();
          return e && /[:=]/.test(e) ? ye("Pay.ExchangeRateDesc", {
            desc: e
          }) : Me.value ? ye("Pay.ExchangeRateUSD", {
            rate: Ie.value?.exchangeRate || 0,
            tier: e || ""
          }) : ye("Pay.ExchangeRate", {
            rate: Ie.value?.exchangeRate || 0,
            tier: e || ""
          })
        })),
        ze = s((() => {
          const e = "all" === De.value ? Ie.value?.giftWalletBalance : Re.value,
            a = Number(e);
          return Number.isFinite(a) ? a : 0
        })),
        Je = s((() => v(Ne.value?.exchangeAmount ?? ze.value))),
        Qe = s((() => !!Ke.value && (!Ce.value && !Be.value && (!Ue.value && (!(ze.value < Fe.value) && (!(ze.value > je.value) && !!Ne.value))))));

      function Ze(e) {
        if (!e) return "";
        const a = new Date(e);
        return `${a.getFullYear()}/${String(a.getMonth()+1).padStart(2,"0")}/${String(a.getDate()).padStart(2,"0")}`
      }

      function Xe(e) {
        const a = e.replace(/[^\d.]/g, "").replace(/^\./, "").replace(/(\..*)\./g, "$1").replace(/^(\d+)(\.\d{0,2}).*$/, "$1$2");
        if (!a || !Ke.value) return "";
        const l = Number(a);
        return Number.isFinite(l) ? l > je.value ? v(je.value) : a : ""
      }

      function ea() {
        Ae.value = Xe(Ae.value)
      }

      function aa() {
        Ke.value && (De.value = "all", Ue.value = !1)
      }

      function la() {
        Ke.value && (Ue.value || (De.value = "custom", Ae.value = Re.value, Ue.value = !0, Ne.value = null, C((() => We.value?.focus()))))
      }

      function na() {
        Ae.value = Re.value, Ue.value = !1, Re.value || (De.value = "")
      }

      function ta() {
        if (!Ke.value) return Ue.value = !1, De.value = "", Re.value = "", Ae.value = "", void(Ne.value = null);
        Ae.value = Xe(Ae.value);
        if (!Number(Ae.value)) return Re.value = "", Ae.value = "", De.value = "", Ue.value = !1, void(Ne.value = null);
        Re.value = Ae.value, De.value = "custom", Ue.value = !1
      }
      i((() => xe.open), (e => {
        e ? (De.value = "", Ue.value = !1, Re.value = "", Ae.value = "", Ne.value = null, async function() {
          ke.value = !0;
          try {
            const e = await Ee();
            Ie.value = e?.data || e, Number(Ie.value?.giftWalletBalance || 0) ? (De.value = "all", Ue.value = !1, Re.value = "", Ae.value = "") : (De.value = "", Ue.value = !1, Re.value = "", Ae.value = "", Ne.value = null)
          } catch (e) {
            console.error("Failed to fetch wallet exchange info:", e), Ie.value = null
          } finally {
            ke.value = !1
          }
        }()) : (Ie.value = null, Ne.value = null, _e += 1, Ce.value = !1, Se && (clearTimeout(Se), Se = null))
      })), i((() => [De.value, Re.value, Ie.value?.giftWalletBalance, Ue.value]), (() => {
        if (xe.open && Ie.value) {
          if (Ue.value || !De.value) return Ne.value = null, _e += 1, Ce.value = !1, void(Se && (clearTimeout(Se), Se = null));
          Ne.value = null, Se && clearTimeout(Se), Se = setTimeout((() => {
            !async function() {
              if (!Ie.value) return void(Ne.value = null);
              const e = ze.value;
              if (!e || e < Fe.value || e > je.value) return void(Ne.value = null);
              const a = ++_e;
              Ce.value = !0;
              try {
                const l = await $e({
                  amount: e
                });
                if (a !== _e) return;
                Ne.value = l?.data || l
              } catch (l) {
                if (a !== _e) return;
                Ne.value = null
              } finally {
                a === _e && (Ce.value = !1)
              }
            }()
          }), 250)
        }
      }));
      const ua = () => {
          pe("update:open", !1), pe("back")
        },
        ca = () => {
          pe("update:open", !1), pe("back")
        },
        sa = async () => {
          if (Ke.value) {
            if (ze.value < Fe.value) B.warning(Ve.value);
            else if (Qe.value && !Be.value) {
              Be.value = !0;
              try {
                const e = await Pe({
                    amount: ze.value
                  }),
                  a = e?.data || e,
                  l = a?.exchangedCoins ?? Ne.value?.estimatedCoins ?? 0;
                if (B.success(ye("Pay.ExchangeSuccess", {
                    coins: l
                  })), fe?.userId) {
                  const {
                    currentLogggedUserId: e
                  } = await I((async () => {
                    const {
                      currentLogggedUserId: e
                    } = await import("./DqA9KkXm.js").then((e => e.kt));
                    return {
                      currentLogggedUserId: e
                    }
                  }), __vite__mapDeps([0, 1]), import.meta.url);
                  be(e())
                }
                pe("update:open", !1)
              } catch (e) {
                const a = e?.msg || e?.message || ye("Pay.NoExchangeableBalance");
                B.error(a)
              } finally {
                Be.value = !1
              }
            }
          } else B.warning(ye("Pay.NoExchangeableBalance"))
        };
      return (e, a) => {
        const l = N,
          n = g;
        return r(), o(n, {
          open: Le.value,
          "onUpdate:open": a[1] || (a[1] = e => Le.value = e),
          footer: null,
          closable: !1,
          wrapClassName: ("isPc" in e ? e.isPc : h(d)) ? "wallet-exchange-modal-pc" : "wallet-exchange-modal-h5",
          maskClosable: !1
        }, {
          default: x((() => [p("div", A, [p("div", R, [p("div", {
            class: "wallet-exchange-back-btn",
            onClick: ua
          }, a[2] || (a[2] = [p("svg", {
            width: "20",
            height: "20",
            viewBox: "0 0 20 20",
            fill: "none"
          }, [p("path", {
            d: "M12.5 15L7.5 10L12.5 5",
            stroke: "#9DA2A8",
            "stroke-width": "1.5",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          })], -1)])), p("p", D, m(e.$t("Pay.WalletExchangeTitle")), 1)]), ke.value ? (r(), w("div", U, [y(l)])) : Ie.value ? (r(), w(f, {
            key: 1
          }, [p("div", W, [p("div", S, [p("span", _, m(Me.value ? e.$t("Pay.ExchangeableBalanceUSD", {
            amount: h(v)(Ie.value.giftWalletBalance)
          }) : e.$t("Pay.ExchangeableBalance", {
            amount: Te.value + h(v)(Ie.value.giftWalletBalance)
          })), 1)]), p("div", L, [p("span", M, m(qe.value), 1)])]), p("div", T, [p("div", {
            class: E(["wallet-exchange-mode-card", {
              "wallet-exchange-mode-card-active": "custom" === De.value,
              "wallet-exchange-mode-card-disabled": !Ke.value
            }]),
            onClick: la
          }, [p("p", F, m(Oe.value), 1), p("p", j, m(Ye.value), 1)], 2), p("div", {
            class: E(["wallet-exchange-mode-card", {
              "wallet-exchange-mode-card-active": "all" === De.value,
              "wallet-exchange-mode-card-disabled": !Ke.value
            }]),
            onClick: aa
          }, [p("p", G, m(e.$t("Pay.ExchangeAll")), 1), p("p", K, m(Te.value) + m(Ge.value), 1)], 2)]), Ue.value ? (r(), w("div", V, [p("div", H, [p("span", O, m(Te.value), 1), $(p("input", {
            ref_key: "customInputRef",
            ref: We,
            "onUpdate:modelValue": a[0] || (a[0] = e => Ae.value = e),
            type: "text",
            inputmode: "decimal",
            placeholder: e.$t("Pay.ExchangeInputPlaceholder"),
            class: "wallet-exchange-input",
            onInput: ea,
            onKeyup: k(ta, ["enter"])
          }, null, 40, Y), [
            [P, Ae.value]
          ])]), p("div", q, [p("div", {
            class: "wallet-exchange-input-btn wallet-exchange-input-btn-cancel",
            onClick: na
          }, m(e.$t("Cancel")), 1), p("div", {
            class: "wallet-exchange-input-btn wallet-exchange-input-btn-confirm",
            onClick: ta
          }, m(e.$t("Confirm")), 1)])])) : b("", !0), p("div", {
            class: E(["wallet-exchange-preview", {
              "wallet-exchange-preview-empty": !Ne.value
            }])
          }, [Ne.value ? (r(), w(f, {
            key: 0
          }, [p("div", z, [p("span", J, m(Te.value) + m(Je.value), 1), p("span", Q, m(e.$t("Pay.ExchangeAvailableLabel")), 1), p("span", Z, m(Ne.value.estimatedCoins || 0), 1), p("span", X, "RH" + m(h(me) ? "Coins" : "币"), 1)]), p("div", ee, [p("span", ae, m(Me.value ? e.$t("Pay.ExchangeRemainingBalanceUSD", {
            amount: h(v)(Ne.value.remainWallet)
          }) : e.$t("Pay.ExchangeRemainingBalance", {
            amount: Te.value + h(v)(Ne.value.remainWallet)
          })), 1)])], 64)) : (r(), w("div", le, [p("div", ne, m(e.$t("Pay.ExchangePreviewPlaceholder")), 1), p("div", te, [p("span", ue, m(e.$t("Pay.ExchangeRemainingBalanceEmpty")), 1)])]))], 2), p("div", ce, [Ie.value.expireTime ? (r(), w("p", se, m(e.$t("Pay.ExchangeExpireHint", {
            date: Ze(Ie.value.expireTime)
          })), 1)) : b("", !0), p("p", ve, m(e.$t("Pay.ExchangeOnlyGift")), 1)]), p("div", ie, [p("div", {
            class: "wallet-exchange-btn-cancel",
            onClick: ca
          }, m(e.$t("Cancel")), 1), p("div", {
            class: E(["wallet-exchange-btn-confirm", {
              "wallet-exchange-btn-disabled": !Qe.value,
              "wallet-exchange-btn-loading": Ce.value || Be.value
            }]),
            onClick: sa
          }, [Ce.value || Be.value ? (r(), o(l, {
            key: 0,
            size: "small"
          })) : (r(), w("span", oe, m(e.$t("Pay.ConfirmExchange")), 1))], 2)])], 64)) : (r(), w("div", re, [p("p", ge, m(e.$t("Pay.NoExchangeableBalance")), 1), p("div", he, [p("div", {
            class: "wallet-exchange-btn-cancel",
            onClick: ca
          }, m(e.$t("Cancel")), 1)])]))])])),
          _: 1
        }, 8, ["open", "wrapClassName"])
      }
    }
  });
export {
  de as _
};
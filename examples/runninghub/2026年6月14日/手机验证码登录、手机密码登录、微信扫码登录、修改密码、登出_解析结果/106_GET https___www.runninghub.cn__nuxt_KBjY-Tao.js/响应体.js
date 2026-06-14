import {
  a6 as e,
  Q as a,
  r as l,
  g as r,
  c7 as o,
  j as u,
  bi as n,
  R as t,
  e as s,
  o as A,
  a1 as c,
  Y as d,
  aE as m,
  h as E,
  Z as i,
  K as v,
  $ as p,
  aF as C,
  aG as g,
  aM as R,
  a0 as U,
  O as N
} from "./DqA9KkXm.js";
import {
  u as b,
  E as D
} from "./DaauUQWt.js"; /* empty css        */ /* empty css        */
const V = {
    class: "exchange-card-modal-body"
  },
  I = {
    class: "input-row"
  },
  M = ["disabled"],
  h = {
    key: 0,
    class: "exchange-card-modal-footer"
  },
  f = ["src"],
  y = N(e({
    __name: "ExchangeCardModal",
    props: {
      open: {
        type: Boolean
      }
    },
    emits: ["update:open", "redeem"],
    setup(e, {
      emit: N
    }) {
      const {
        t: y
      } = a(), {
        checkRedeemCode: B
      } = b(), O = e, w = N, T = l(!1), L = l(""), k = l(!0), G = l(!1), P = l([]), K = l(""), W = l(0), _ = l(0), H = r((() => o() ? 282 : 580)), S = l(""), J = l(""), X = l(""), Y = l(!1), x = l("");
      u((() => O.open), (e => {
        T.value = e
      })), u(T, (e => {
        w("update:open", e), e || (L.value = "")
      }));
      const z = () => {
          T.value = !1
        },
        F = () => {
          let e = L.value.replace(/[^a-zA-Z0-9]/g, "").slice(0, 16);
          e !== L.value && (L.value = e), k.value = !(L.value.length > 0)
        },
        Q = n((async () => {
          Z()
        }), 500),
        Z = async () => {
          const e = L.value ? L.value.trim() : "";
          if (!e || !/^[a-zA-Z0-9]{16}$/.test(e)) return t.warning(y("Pay.EnterRedeemCodeRuleTip"));
          k.value = !0;
          const a = {
            1901: y("User.REDEEM_CODE_INVALID"),
            1902: y("User.REDEEM_ERROR_TOO_MANY_TRY_LATER"),
            1903: y("User.REDEEM_CODE_ALREADY_USED"),
            1904: y("User.REDEEM_CODE_EXPIRED"),
            1905: y("User.REDEEM_IN_PROGRESS"),
            1906: y("User.REDEEM_PACKAGE_REQUIRED"),
            1907: y("User.REDEEM_PACKAGE_INVALID"),
            1908: y("User.REDEEM_CODE_UNAVAILABLE"),
            1909: y("User.REDEEM_CANNOT_DOWNGRADE")
          };
          try {
            const l = await B({
              code: e
            });
            if (!l || 0 !== l.code) {
              const e = a[l?.code] || l?.msg || y("canvas.uploadFailed");
              return void(1902 === l?.code || 1905 === l?.code ? t.info(e) : t.error(e))
            }
            const r = l.data;
            if (!r?.canRedeem) return k.value = !1, void t.error(y("User.REDEEM_CODE_UNAVAILABLE"));
            const o = r.productType;
            if (1 !== o && 3 !== o && 2 !== o) return k.value = !1, void t.error(y("User.REDEEM_CODE_UNAVAILABLE"));
            if (K.value = e, W.value = o, _.value = r.serviceValue, S.value = r.productName, J.value = r.redeemMemberProductName ?? "", X.value = r.redeemMemberProductNameEn ?? "", Y.value = Boolean(r.currentMemberInfo?.hasMember ?? !1), x.value = r.currentMemberInfo?.redeemActionType ?? "", 2 === o) {
              const a = r.packageOptions;
              return Array.isArray(a) && 0 != a.length ? (P.value = a.map((e => ({
                mealId: String(e.packageRightsId),
                mealName: e.packageName,
                mealRhCoin: e.coinValue,
                mealWalletAmount: e.walletValue / 100,
                mealIconType: "2" === e.packageId ? "lightning" : "coin",
                mealHighlightType: "2" === e.packageId ? "cyan" : "orange",
                mealCurrency: e.currency ?? "CNY"
              }))), z(), k.value = !1, G.value = !0, void w("redeem", e)) : (k.value = !1, void t.error(y("User.REDEEM_CODE_UNAVAILABLE")))
            }
            z(), k.value = !1, G.value = !0
          } catch (l) {
            return k.value = !1, void t.error(y("canvas.uploadFailed"))
          } finally {
            k.value = !1
          }
        };
      return (e, a) => {
        const l = m;
        return A(), s(c, null, [d(l, {
          open: T.value,
          "onUpdate:open": a[2] || (a[2] = e => T.value = e),
          title: e.$t("Pay.EnterRedeemCode"),
          width: H.value,
          footer: null,
          maskClosable: !1,
          class: "exchange-card-modal",
          onCancel: z,
          closable: !E(o)(),
          centered: ""
        }, {
          default: i((() => [v("div", V, [v("div", I, [C(v("input", {
            "onUpdate:modelValue": a[0] || (a[0] = e => L.value = e),
            type: "text",
            class: "redeem-input",
            onInput: F,
            onKeyup: R(Z, ["enter"])
          }, null, 544), [
            [g, L.value]
          ]), v("button", {
            type: "button",
            class: "redeem-btn",
            disabled: k.value || 0 === L.value.trim().length,
            onClick: a[1] || (a[1] = (...e) => E(Q) && E(Q)(...e))
          }, U(e.$t("Pay.Redeem")), 9, M)])]), E(o)() ? (A(), s("div", h, [v("img", {
            src: E("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADgAAAA4CAYAAACohjseAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAUhSURBVGiB5ZvNa1VHGMZ/7zGGxrYJxEYkahECVkWkEMGirlwUCS6FLLSV1m0txv4D/QdqROymVIoSFwHXQVy4UmhAFw3WWkEoNRGJNdS0NcWqbxc+k07OvTf3no8k19tnc3PmzMx5HubMeef9iFEy3H0VsAHYCKwHuoFOoANoU7fnwBwwC8wAD4FJYMrMXpTJx8qYxN1XA1uAHUAf0J5zqmfAPeAWcNfM/inKrZBAd38L2A30A2uiW9PAr8AD4DHwBHgKBMKr1b8LWAv0Au8C66I5ngI3gXEz+zMvx1wC3f0NYK/EhdV6AEwAt81sNue8ncB2YKdEo1UdB66b2d9Z58ws0N23AQPA22q6A1wzs8msc9V5zkZgH7BVTX8AY2b2U5Z5Ghbo7u3Ah8AuNd0HLpvZVCbmGeHuG4ADwCY13QCumNmzRsY3JNDdu4AjQI9ematm9n0h5hnh7h8A+7UlHgEjZvak3ri6At39HeBjfepngItm9rg05hng7muBwzI9s8AFM/ttsTGLCpS4T4A3gV+AUTObK515Brh7BzAIbAb+Ar5bTGRNgXotj2nlfgYulWGXyoDs7iHgPa3kuVqva1JjgnbtuU6tXNOIAxCXS+LWCRwR5wpUFaivZY/23GgziQsQp1Fx7BHnClQIlJ3bpa/lxZXec4tB3C6K6y5xX4AFAnVCGdDl1ZX6WmaBOF7V5YA0zCO9gnt1Qrm/3HauCMT1vrjvje/NC4wOzgCXl51lcQTOu6UFUisYDs53lvr4tRQQ5zvSEBbqlUDZlX61XVsxlsURuPdL0/wKbpF/9iCvV+Du7e5+zN0/rWWTlnI8r1ZxUm7bGmmaDyHs0O9EnomFo8A3+vt94PNGB7q7AV8BnwWuwLmcPCbkS+4AfkwUQ+nTzds5J03juLufytD/VCSOgpGGoKHP3VclChC1A9N5PXHhPPB1dD1UT6S7m/qciJrPAhfykpCGaWnagLvvcfcv3f1g3klThId9IaqKzNI3B4+D0rQnUWgPbc5CMDMHTgKno+aKldSeS6/csJmdLMpBCFrWJ3IeUfSrMOqJXAZxRFq62+RuoNBeKTAzd/dAOAgZkjiWWByRls42RZxRHLI01BB5ItVtKcQRaelIIltYus9X43UNWCpxRFraajm8LYNEiRAUTi8VNT4oAXXtZAEELc8TZXlI5RYKo4a40/VMSEkIWubaFJXqVCLk9zJmX8wUVPmSDrk7Je/HLv3OJgraoCxPYdSzc40eBgoiaJlJlHwkyubkRqNGfBlEBi0PE2VWUX4uN+TDnWnUiEcih6PmIXc/k9cfjBC0TCbAlMJu65Sfy4ujKZenrp0zM1efeCWPAx/lJSEN66RpKlFO/J7ub887cQpnM340TspNCijiDwYN98zsRTjF3AK2KbOaN1x4HnDgJTCSZaCOdV8AP+QZn8JO/d4iOqbd1fmt19035onLKCH5bV5WRcfzX1a4V1ruEoJOivPfVL99RR6ywgjcb4Z8SnwWHdfG3Kq08WsFcd4aFS1ALFClGuHGgRVhWQyB84Kyk7Q3cV3VDJuUE38tIK6bxP16fG+BQNWhjOlyv3LiTQ1x3K/LsXQtTYU/qDqUGwq7HVZOvCkhbofF9Ua1GppaDu8VlWp0A4Mhzt9MEKdBcXwkzhWoKlA2aUSu1GbgUDOJjIoQNovjSK3CoP9vGUk0YesWAkUTt24pV/SA1i3GSz2wNcspUw9v3YLYFKHWLGlOo2WL0quh2f6t4F/DoJ7/UuVYoAAAAABJRU5ErkJggg=="),
            alt: "close",
            class: "exchange-code-close-icon",
            onClick: z
          }, null, 8, f)])) : p("", !0)])),
          _: 1
        }, 8, ["open", "title", "width", "closable"]), d(D, {
          open: G.value,
          "onUpdate:open": a[3] || (a[3] = e => G.value = e),
          meals: P.value,
          code: K.value,
          productType: W.value,
          serviceValue: _.value,
          productName: S.value,
          redeemMemberProductName: J.value,
          redeemMemberProductNameEn: X.value,
          hasMember: Y.value,
          redeemActionType: x.value
        }, null, 8, ["open", "meals", "code", "productType", "serviceValue", "productName", "redeemMemberProductName", "redeemMemberProductNameEn", "hasMember", "redeemActionType"])], 64)
      }
    }
  }), [
    ["__scopeId", "data-v-b5a3fb1c"]
  ]);
export {
  y as
  default
};
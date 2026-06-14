import {
  a6 as e,
  P as a,
  cc as s,
  p as l,
  Q as t,
  L as n,
  l as r,
  c6 as i,
  aY as c,
  r as d,
  T as o,
  aH as u,
  bp as p,
  g as m,
  E as v,
  V as g,
  e as f,
  h as w,
  c7 as k,
  o as b,
  $ as h,
  K as U,
  Y as A,
  a0 as N,
  Z as S,
  ce as C,
  ao as F,
  cG as I,
  ap as x,
  an as y,
  fq as P,
  cd as B,
  aF as G,
  aG as L,
  aq as V,
  aE as W,
  R as X,
  aQ as j,
  O as D
} from "./DqA9KkXm.js";
import {
  M as J,
  _ as Q,
  R as T
} from "./BlmjweCD.js";
import {
  _ as $
} from "./C0XGwKJA.js";
import "./BqBhs11_.js"; /* empty css        */
const Y = {
    key: 1,
    class: "account-settings-container"
  },
  _ = {
    class: "settings-card"
  },
  q = {
    class: "mb-4"
  },
  H = {
    class: "avatar-section text-center mb-4"
  },
  O = ["src"],
  K = {
    class: "password-bind-row d-flex"
  },
  Z = {
    key: 0,
    class: "bind-wechat-btn-wrap d-flex align-items-center"
  },
  z = ["src"],
  M = ["src"],
  E = {
    class: "wx-nickname"
  },
  R = {
    key: 1,
    class: "bind-wechat-btn-wrap d-flex align-items-center"
  },
  ee = ["src"],
  ae = {
    class: "watermark-modal-content"
  },
  se = {
    class: "watermark-preview-section mb-4"
  },
  le = {
    class: "watermark-label"
  },
  te = {
    class: "watermark-text"
  },
  ne = {
    class: "watermark-input-section mb-4"
  },
  re = {
    class: "input-row d-flex align-items-center gap-20"
  },
  ie = ["placeholder"],
  ce = ["placeholder"],
  de = {
    class: "fixed-text"
  },
  oe = {
    class: "watermark-actions"
  },
  ue = D(e({
    __name: "Setting",
    setup(e) {
      const {
        editUser: D,
        editWatermark: ue
      } = a(), {
        unbindWxLogin: pe
      } = s(), {
        proxy: me
      } = l(), {
        t: ve
      } = t(), ge = n();
      r();
      const fe = i(),
        we = c(),
        ke = d(!1),
        be = d({
          nickName: "",
          id: "",
          headIcon: "",
          desc: ""
        }),
        {
          onShowLoginRegisterModal: he,
          onGetUserInfo: Ue,
          dataLoginUserInfo: Ae
        } = o("user"),
        Ne = u(),
        Se = d(null),
        Ce = d(!1),
        Fe = d(!1),
        Ie = p({
          nickName: [{
            required: !0,
            message: ve("User.NicknameEmpty"),
            trigger: "blur"
          }],
          introduce: [{
            required: !1,
            maxLength: 40,
            message: ve("User.UpTo") + 40 + ve("User.Characters"),
            trigger: "blur"
          }]
        }),
        xe = d({
          fieldFirst: "",
          fieldLast: ""
        }),
        ye = (e, a) => {
          const s = e.target.value;
          xe.value[a] = s
        },
        Pe = (e, a) => {
          const s = xe.value[a];
          s.length > 4 && (X.error(ve("User.MaxFourCharacters")), xe.value[a] = s.substring(0, 4))
        },
        Be = m((() => be.value.wxUnionId)),
        Ge = m((() => "en_US" === Ae.userFlag || !Ae.userFlag)),
        Le = async () => {
          try {
            const e = localStorage.getItem("userInfo"),
              a = u();
            e && e.id ? be.value = JSON.parse(e) : a && (await Ue(a), be.value = JSON.parse(localStorage.getItem("userInfo"))), console.log("formState.value", be.value)
          } catch (e) {
            console.log("获取个人信息失败", e)
          }
        }, Ve = () => {
          navigator.clipboard.writeText(be.value.id).then((() => {
            X.success(ve("User.CopySuccess"))
          })).catch((() => {
            X.error(ve("User.CopyFailed"))
          }))
        }, We = () => {
          Ce.value = !1, Le()
        }, Xe = () => {
          he("resetPwd")
        }, je = async e => {
          switch (e) {
            case "bind":
              Ce.value = !0;
              break;
            case "unBind":
              await j.warning({
                title: ve("Earnings.Unbind"),
                content: ve("LoginV2.Unbind")
              }), pe({
                userId: be.value.id
              }).then((async e => {
                X.success(ve("LoginV2.UnbindSuccess")), await Ue(Ne), Le()
              }))
          }
        }, De = e => new Promise(((a, s) => {
          if (!e) return a("");
          if (e.match(/[^\u4e00-\u9fa5a-zA-Z0-9]/g)) return X.warning(ve("User.SpecialCharacters")), void s();
          const l = ve("User.Generate");
          if (/ai/i.test(e) || e.includes(l)) return X.warning(ve("User.SpecialCharacters2")), void s();
          a(e)
        })), Je = async () => {
          "1" !== Ae.type ? (xe.value.fieldFirst = await De(xe.value.fieldFirst), xe.value.fieldLast = await De(xe.value.fieldLast), await ue({
            watermarkText: xe.value.fieldFirst + " AI " + xe.value.fieldLast + ve("User.Generate")
          }), X.success(ve("Success")), await Ue(Ne), Le(), Fe.value = !1) : we.push("/vip-rights/2")
        }, Qe = async () => {
          await Se.value.validate();
          const e = new FormData;
          e.append("introduce", be.value.introduce), e.append("headIcon", be.value.headIcon), e.append("nickName", be.value.nickName), D(e).then((async e => {
            X.success(ve("Success")), Ne && await Ue(Ne), Le()
          }))
        };
      return v((() => {
        Le()
      })), (e, a) => {
        const s = F,
          l = C,
          t = I,
          n = x,
          r = B,
          i = W;
        return w(k)(w(fe)) ? (b(), g(J, {
          key: 0
        })) : (b(), f("div", Y, [Ce.value ? (b(), g($, {
          key: 0,
          visible: Ce.value,
          onClose: We
        }, null, 8, ["visible"])) : h("", !0), U("div", _, [U("h2", q, N(e.$t("User.AccountSetting")), 1), U("div", H, [A(Q, {
          "model-value": be.value.headIcon,
          "onUpdate:modelValue": a[0] || (a[0] = e => be.value.headIcon = e)
        }, null, 8, ["model-value"])]), A(r, {
          layout: "vertical",
          rules: Ie,
          model: be.value,
          ref_key: "formRef",
          ref: Se,
          class: "settings-form"
        }, {
          default: S((() => [A(l, {
            class: "settings-form-item d-inline-block",
            label: e.$t("User.Nickname"),
            name: "nickName"
          }, {
            default: S((() => [A(s, {
              class: "rh-input",
              value: be.value.nickName,
              "onUpdate:value": a[1] || (a[1] = e => be.value.nickName = e),
              placeholder: e.$t("User.NicknamePlaceholder")
            }, null, 8, ["value", "placeholder"])])),
            _: 1
          }, 8, ["label"]), A(l, {
            class: "settings-form-item d-inline-block",
            label: e.$t("User.UserId"),
            name: "userId"
          }, {
            default: S((() => [A(s, {
              class: "rh-input",
              value: be.value.id,
              disabled: ""
            }, {
              suffix: S((() => [U("img", {
                src: w(T),
                width: "16",
                height: "16",
                onClick: Ve
              }, null, 8, O)])),
              _: 1
            }, 8, ["value"])])),
            _: 1
          }, 8, ["label"]), A(l, {
            label: e.$t("User.PersonalSignature"),
            name: "introduce"
          }, {
            default: S((() => [A(t, {
              class: "rh-textarea border-0",
              value: be.value.introduce,
              "onUpdate:value": a[2] || (a[2] = e => be.value.introduce = e),
              rows: 4,
              maxlength: 100,
              placeholder: e.$t("User.PersonalSignaturePlaceholder")
            }, null, 8, ["value", "placeholder"])])),
            _: 1
          }, 8, ["label"]), U("div", K, [null !== w(Ae).pwdFlag && void 0 !== w(Ae).pwdFlag ? (b(), g(l, {
            key: 0,
            class: "password-section",
            label: e.$t("Password"),
            name: "password"
          }, {
            default: S((() => [A(n, {
              class: "bind-wechat-btn border-0",
              onClick: Xe
            }, {
              default: S((() => [y(N(w(Ae).pwdFlag ? e.$t("LoginV2.ChangePassword") : e.$t("LoginV2.SetPassword")), 1)])),
              _: 1
            })])),
            _: 1
          }, 8, ["label"])) : h("", !0), w(Ge) ? h("", !0) : (b(), g(l, {
            key: 1,
            class: "bind-section",
            label: e.$t("User.BindThirdParty"),
            name: "password"
          }, {
            default: S((() => [w(Be) ? (b(), f("div", Z, [U("img", {
              src: w("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVFiF7ZhfaFN3FMc/v3vTJt7UtDGmadeQsI5WjCgDK3R1rJaCtGN7cU9zf1QUFB0qikif3FDo3keh20TL/nR0b2UWuknZOnAibioEZA00WjCx9da62Jiaxpu7h5SrXdbca92aPvT7dO8553fuh/M7997DTwDU/rZ7IzqdoDeDKGNJpSdBDCPoiDb1hMUczBDgXVqQPKkIWqVcZYoOA+BFp1PKbdNykd4sLX3PFJIok4qN8E+tAJlp2QHZFrNIke24bbl3YfrJDA+1VHGA2jwNfFDVSoOrDpuQDXs4eYt+9TK9E7+QzmZeCEjUXtqtmwUpsp3udYfZWhEqGDf2eIIDf35GJBVbNJBpD8lC4vz64waMmknkVUHNJND0LEGHj94NJwk6Kv8/oPd8LTS46gCIpGI0Xj3Kp2N9hv/G9CiNV4/SOWdzl6zmdO2uRQOZ9tCOyteN6xq7h0P+t3mjYqNhq1Nq2F/zJu2eLQCMPb6HTUgosp2Uln5uINMeutn4BXappGASTc/yZXyQdHaWkDNA7apqNF1jdGaci1PXuDB5BU3PWgIyrdBDLYVXKl/Qn9LSdN35gXertuG3r53nq1f8tHsa2PdSG0ci3URn7poCmfbQjenRgv6z8UEO+t/Kg3lWIWeA3g0njW/XCwGdjQ8uWO5YepKgoxKn7ACg83Yf74TPGP4jkW4+GukCwFtazrHADlMg2b331Y8LBcTTU/z15BHb3JvyfBenrrHds5lSKbfzAYeXLa51VNvXABB0VPJa+Xo8Ja45qArOxX8sCGTpS/31+BBCwKmX359nH599YFQnB+Aj6PAZ9yFnYF68S1ZMn2X517FaVkhnM/Srl3GXlFFVugaXTSGSilGv1FjKcT1ZuB+fC0jNJGj+4wRqJjHPvtPXwulXPrSU4/M7A6YxlseP7yd+zYMB6Ls3zOD9303Xn7n1HZcSN/87oIWk6VkOjXTxSfQb1Nl8YIALk1c4f/cnS/kWNQ/9m74aH+LbiZ8JOQPUK340XWMkFcNlU9hTvd1yHkvjx1Jq2Y2wK0BmWgEyk5Q7n1ku0pMSiOFiYzyVGJYQdABqsVHIHVh1SNGmnjCCVmCgONunJ4EBBK3Rpp7w3/HUBVWsgFsZAAAAAElFTkSuQmCC"),
              alt: "微信",
              class: "me-2"
            }, null, 8, z), A(n, {
              class: "bind-wechat-btn border-0",
              onClick: a[3] || (a[3] = e => je("unBind"))
            }, {
              default: S((() => [y(N(e.$t("Earnings.Unbind")), 1)])),
              _: 1
            }), U("img", {
              class: "wx-avatar me-2",
              src: be.value.wxHeadImgUrl,
              alt: ""
            }, null, 8, M), U("p", E, N(be.value.wxNickName), 1)])) : (b(), f("div", R, [U("img", {
              src: w(P),
              alt: "微信",
              class: "wx-icon me-2"
            }, null, 8, ee), A(n, {
              class: "bind-wechat-btn border-0",
              onClick: a[4] || (a[4] = e => je("bind"))
            }, {
              default: S((() => [y(N(e.$t("LoginV2.BindWechat")), 1)])),
              _: 1
            })]))])),
            _: 1
          }, 8, ["label"]))]), U("div", null, [A(n, {
            type: "primary",
            shape: "round",
            class: "save-btn",
            loading: ke.value,
            onClick: Qe
          }, {
            default: S((() => [y(N(e.$t("Save")), 1)])),
            _: 1
          }, 8, ["loading"])])])),
          _: 1
        }, 8, ["rules", "model"])]), A(i, {
          open: Fe.value,
          "onUpdate:open": a[12] || (a[12] = e => Fe.value = e),
          title: e.$t("User.WatermarkModalTitle") + (w(ge).isVip ? "" : " " + e.$t("User.WatermarkUse")),
          footer: null,
          width: "480px",
          class: "watermark-modal",
          closable: !0
        }, {
          default: S((() => [U("div", ae, [U("div", se, [U("div", null, [U("span", le, N(e.$t("User.WatermarkContentPreview")) + ": ", 1), U("span", te, N(xe.value.fieldFirst + " AI " + xe.value.fieldLast + " " + e.$t("User.Generate")), 1)])]), U("div", ne, [U("div", re, [G(U("input", {
            "onUpdate:modelValue": a[5] || (a[5] = e => xe.value.fieldFirst = e),
            maxlength: 4,
            onInput: a[6] || (a[6] = e => ye(e, "fieldFirst")),
            onBlur: a[7] || (a[7] = e => Pe(0, "fieldFirst")),
            class: "watermark-input rh-input-custom",
            placeholder: e.$t("User.WatermarkInputPlaceholder")
          }, null, 40, ie), [
            [L, xe.value.fieldFirst]
          ]), a[13] || (a[13] = U("span", {
            class: "fixed-text"
          }, "AI", -1)), G(U("input", {
            "onUpdate:modelValue": a[8] || (a[8] = e => xe.value.fieldLast = e),
            maxlength: 4,
            onInput: a[9] || (a[9] = e => ye(e, "fieldLast")),
            onBlur: a[10] || (a[10] = e => Pe(0, "fieldLast")),
            class: "watermark-input rh-input-custom",
            placeholder: e.$t("User.WatermarkInputPlaceholder")
          }, null, 40, ce), [
            [L, xe.value.fieldLast]
          ]), U("span", de, N(e.$t("User.Generate")), 1)])]), U("div", oe, [A(n, {
            onClick: a[11] || (a[11] = e => Fe.value = !1),
            class: "cancel-btn"
          }, {
            default: S((() => [y(N(e.$t("User.Cancel")), 1)])),
            _: 1
          }), A(n, {
            type: "primary",
            class: V(["save-btn", w(ge).isVip && "normal-btn"]),
            onClick: Je
          }, {
            default: S((() => [y(N(e.$t("User.Save")), 1)])),
            _: 1
          }, 8, ["class"])])])])),
          _: 1
        }, 8, ["open", "title"])]))
      }
    }
  }), [
    ["__scopeId", "data-v-38f56d60"]
  ]);
export {
  ue as
  default
};
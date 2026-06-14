import {
  a6 as a,
  Q as e,
  P as t,
  T as l,
  r as s,
  j as r,
  aC as i,
  V as n,
  o,
  aE as u,
  Z as d,
  K as p,
  a0 as c,
  h as v,
  aF as m,
  aG as f,
  e as k,
  $ as w,
  Y as g,
  an as h,
  ap as U,
  R as x,
  aH as y
} from "./DqA9KkXm.js";
import "./B1uFfZ3O.js";
import {
  _ as T,
  R as _
} from "./BoxCd-2L.js";
const F = {
    class: "default-watermark"
  },
  I = {
    class: "custom-watermark"
  },
  L = {
    class: "input-row"
  },
  R = {
    class: "watermark-input-section"
  },
  b = {
    class: "input-row d-flex align-items-center gap-20"
  },
  A = ["placeholder"],
  C = ["placeholder"],
  G = {
    class: "fixed-text"
  },
  W = {
    class: "watermark-settings"
  },
  $ = {
    class: "radio-group"
  },
  j = {
    key: 0,
    class: "agreement-tip"
  },
  P = {
    class: "agreement-tip-text"
  },
  V = {
    class: "modal-footer"
  },
  B = {
    class: "button-wrapper"
  },
  S = a({
    __name: "WatermarkModal",
    props: {
      open: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["update:open", "save"],
    setup(a, {
      emit: S
    }) {
      const M = a,
        {
          t: O
        } = e(),
        {
          editWatermark: Z
        } = t(),
        {
          dataLoginUserInfo: z,
          onGetUserInfo: E
        } = l("user"),
        H = S,
        K = s(!1),
        Q = s(!1),
        Y = s({
          watermarkRemovalType: 1,
          fieldFirst: "",
          fieldLast: ""
        });
      r((() => M.open), (a => {
        K.value = a, a && (console.log("val", a, z), q())
      })), r((() => K.value), (a => {
        H("update:open", a)
      }));
      const q = () => {
          Y.value.watermarkRemovalType = z.watermarkRemovalType || 1;
          let a = z.watermarkText || "";
          a = a.replaceAll(" ", ""), Y.value.fieldFirst = a.split("AI")[0] || "";
          const e = O("User.Generate"),
            t = a,
            l = t.indexOf("AI"),
            s = t.indexOf(e);
          Y.value.fieldLast = -1 !== l && -1 !== s && l < s ? t.substring(l + 2, s) : ""
        },
        D = () => {
          K.value = !1
        },
        J = (a, e) => {
          const t = a.target.value;
          Y.value[e] = t
        },
        N = (a, e) => {
          const t = Y.value[e];
          t.length > 4 && (x.error(O("User.MaxFourCharacters")), Y.value[e] = t.substring(0, 4))
        },
        X = a => new Promise(((e, t) => {
          if (!a) return e("");
          if (a.match(/[^\u4e00-\u9fa5a-zA-Z0-9]/g)) return x.warning(O("User.SpecialCharacters")), void t();
          const l = O("User.Generate");
          if (/ai/i.test(a) || a.includes(l)) return x.warning(O("User.SpecialCharacters2")), void t();
          e(a)
        })),
        aa = async () => {
          Q.value = !0;
          try {
            Y.value.fieldFirst = await X(Y.value.fieldFirst), Y.value.fieldLast = await X(Y.value.fieldLast), await Z({
              watermarkText: Y.value.fieldFirst + " AI " + Y.value.fieldLast + O("User.Generate"),
              watermarkRemovalType: Y.value.watermarkRemovalType
            }), x.success(O("Success")), await E(y())
          } catch (a) {} finally {
            Q.value = !1, K.value = !1
          }
        };
      return (a, e) => {
        const t = _,
          l = T,
          s = i("router-link"),
          r = U,
          x = u;
        return o(), n(x, {
          open: K.value,
          "onUpdate:open": e[7] || (e[7] = a => K.value = a),
          title: "水印管理",
          width: 550,
          footer: null,
          maskClosable: !1,
          class: "watermark-modal",
          onCancel: D
        }, {
          default: d((() => [p("div", F, "默认水印: " + c(v(z).defaultWatermarkText), 1), p("div", I, [e[9] || (e[9] = p("div", {
            class: "section-title"
          }, "自定义水印", -1)), p("div", L, [p("div", R, [p("div", b, [m(p("input", {
            "onUpdate:modelValue": e[0] || (e[0] = a => Y.value.fieldFirst = a),
            maxlength: 4,
            onInput: e[1] || (e[1] = a => J(a, "fieldFirst")),
            onBlur: e[2] || (e[2] = a => N(0, "fieldFirst")),
            class: "watermark-input rh-input-custom",
            placeholder: a.$t("User.WatermarkInputPlaceholder")
          }, null, 40, A), [
            [f, Y.value.fieldFirst]
          ]), e[8] || (e[8] = p("span", {
            class: "fixed-text"
          }, "AI", -1)), m(p("input", {
            "onUpdate:modelValue": e[3] || (e[3] = a => Y.value.fieldLast = a),
            maxlength: 4,
            onInput: e[4] || (e[4] = a => J(a, "fieldLast")),
            onBlur: e[5] || (e[5] = a => N(0, "fieldLast")),
            class: "watermark-input rh-input-custom",
            placeholder: a.$t("User.WatermarkInputPlaceholder")
          }, null, 40, C), [
            [f, Y.value.fieldLast]
          ]), p("span", G, c(a.$t("User.Generate")), 1)])])])]), p("div", W, [e[14] || (e[14] = p("div", {
            class: "section-title"
          }, "去水印设置", -1)), p("div", $, [g(l, {
            value: Y.value.watermarkRemovalType,
            "onUpdate:value": e[6] || (e[6] = a => Y.value.watermarkRemovalType = a),
            class: "rh-radio-group"
          }, {
            default: d((() => [g(t, {
              value: 1
            }, {
              default: d((() => e[10] || (e[10] = [h("添加AI标识")]))),
              _: 1
            }), g(t, {
              value: 2
            }, {
              default: d((() => e[11] || (e[11] = [h("无水印")]))),
              _: 1
            })])),
            _: 1
          }, 8, ["value"])]), 1 !== Y.value.watermarkRemovalType ? (o(), k("div", j, [p("span", P, [e[12] || (e[12] = h(" 选择无水印即代表确认 ")), g(s, {
            target: "_blank",
            to: "/protocol",
            class: "agreement-tip-link"
          }, {
            default: d((() => [h("《" + c(a.$t("LoginV2.UserAgreement")) + "》", 1)])),
            _: 1
          }), e[13] || (e[13] = h(" 中「生成合成内容标识」部分 "))])])) : w("", !0)]), p("div", V, [p("div", B, [g(r, {
            class: "modal-btn cancel-btn",
            shape: "round",
            onClick: D
          }, {
            default: d((() => e[15] || (e[15] = [h("取消")]))),
            _: 1
          }), g(r, {
            class: "modal-btn",
            type: "primary",
            shape: "round",
            loading: Q.value,
            onClick: aa
          }, {
            default: d((() => e[16] || (e[16] = [h("保存")]))),
            _: 1
          }, 8, ["loading"])])])])),
          _: 1
        }, 8, ["open"])
      }
    }
  });
export {
  S as _
};
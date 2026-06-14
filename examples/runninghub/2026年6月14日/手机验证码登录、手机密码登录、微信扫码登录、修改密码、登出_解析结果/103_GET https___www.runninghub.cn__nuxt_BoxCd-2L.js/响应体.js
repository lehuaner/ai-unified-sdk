import {
  T as o,
  cZ as e,
  bQ as r,
  bR as t,
  ad as a,
  bU as i,
  ey as n,
  ff as l,
  a6 as d,
  fg as s,
  a7 as c,
  a8 as u,
  cl as b,
  fh as p,
  cm as h,
  g,
  a9 as v,
  r as f,
  b_ as C,
  ac as S,
  Y as k,
  af as $,
  fi as m,
  cy as y,
  fj as B,
  j as x,
  D as w
} from "./DqA9KkXm.js";
const I = Symbol("radioGroupContextKey"),
  D = Symbol("radioOptionTypeContextKey"),
  R = new n("antRadioEffect", {
    "0%": {
      transform: "scale(1)",
      opacity: .5
    },
    "100%": {
      transform: "scale(1.6)",
      opacity: 0
    }
  }),
  E = o => {
    const {
      componentCls: e,
      antCls: r
    } = o, t = `${e}-group`;
    return {
      [t]: a(a({}, i(o)), {
        display: "inline-block",
        fontSize: 0,
        [`&${t}-rtl`]: {
          direction: "rtl"
        },
        [`${r}-badge ${r}-badge-count`]: {
          zIndex: 1
        },
        [`> ${r}-badge:not(:first-child) > ${r}-button-wrapper`]: {
          borderInlineStart: "none"
        }
      })
    }
  },
  z = o => {
    const {
      componentCls: e,
      radioWrapperMarginRight: r,
      radioCheckedColor: t,
      radioSize: n,
      motionDurationSlow: d,
      motionDurationMid: s,
      motionEaseInOut: c,
      motionEaseInOutCirc: u,
      radioButtonBg: b,
      colorBorder: p,
      lineWidth: h,
      radioDotSize: g,
      colorBgContainerDisabled: v,
      colorTextDisabled: f,
      paddingXS: C,
      radioDotDisabledColor: S,
      lineType: k,
      radioDotDisabledSize: $,
      wireframe: m,
      colorWhite: y
    } = o, B = `${e}-inner`;
    return {
      [`${e}-wrapper`]: a(a({}, i(o)), {
        position: "relative",
        display: "inline-flex",
        alignItems: "baseline",
        marginInlineStart: 0,
        marginInlineEnd: r,
        cursor: "pointer",
        [`&${e}-wrapper-rtl`]: {
          direction: "rtl"
        },
        "&-disabled": {
          cursor: "not-allowed",
          color: o.colorTextDisabled
        },
        "&::after": {
          display: "inline-block",
          width: 0,
          overflow: "hidden",
          content: '"\\a0"'
        },
        [`${e}-checked::after`]: {
          position: "absolute",
          insetBlockStart: 0,
          insetInlineStart: 0,
          width: "100%",
          height: "100%",
          border: `${h}px ${k} ${t}`,
          borderRadius: "50%",
          visibility: "hidden",
          animationName: R,
          animationDuration: d,
          animationTimingFunction: c,
          animationFillMode: "both",
          content: '""'
        },
        [e]: a(a({}, i(o)), {
          position: "relative",
          display: "inline-block",
          outline: "none",
          cursor: "pointer",
          alignSelf: "center"
        }),
        [`${e}-wrapper:hover &,\n        &:hover ${B}`]: {
          borderColor: t
        },
        [`${e}-input:focus-visible + ${B}`]: a({}, l(o)),
        [`${e}:hover::after, ${e}-wrapper:hover &::after`]: {
          visibility: "visible"
        },
        [`${e}-inner`]: {
          "&::after": {
            boxSizing: "border-box",
            position: "absolute",
            insetBlockStart: "50%",
            insetInlineStart: "50%",
            display: "block",
            width: n,
            height: n,
            marginBlockStart: n / -2,
            marginInlineStart: n / -2,
            backgroundColor: m ? t : y,
            borderBlockStart: 0,
            borderInlineStart: 0,
            borderRadius: n,
            transform: "scale(0)",
            opacity: 0,
            transition: `all ${d} ${u}`,
            content: '""'
          },
          boxSizing: "border-box",
          position: "relative",
          insetBlockStart: 0,
          insetInlineStart: 0,
          display: "block",
          width: n,
          height: n,
          backgroundColor: b,
          borderColor: p,
          borderStyle: "solid",
          borderWidth: h,
          borderRadius: "50%",
          transition: `all ${s}`
        },
        [`${e}-input`]: {
          position: "absolute",
          insetBlockStart: 0,
          insetInlineEnd: 0,
          insetBlockEnd: 0,
          insetInlineStart: 0,
          zIndex: 1,
          cursor: "pointer",
          opacity: 0
        },
        [`${e}-checked`]: {
          [B]: {
            borderColor: t,
            backgroundColor: m ? b : t,
            "&::after": {
              transform: `scale(${g/n})`,
              opacity: 1,
              transition: `all ${d} ${u}`
            }
          }
        },
        [`${e}-disabled`]: {
          cursor: "not-allowed",
          [B]: {
            backgroundColor: v,
            borderColor: p,
            cursor: "not-allowed",
            "&::after": {
              backgroundColor: S
            }
          },
          [`${e}-input`]: {
            cursor: "not-allowed"
          },
          [`${e}-disabled + span`]: {
            color: f,
            cursor: "not-allowed"
          },
          [`&${e}-checked`]: {
            [B]: {
              "&::after": {
                transform: `scale(${$/n})`
              }
            }
          }
        },
        [`span${e} + *`]: {
          paddingInlineStart: C,
          paddingInlineEnd: C
        }
      })
    }
  },
  O = o => {
    const {
      radioButtonColor: e,
      controlHeight: r,
      componentCls: t,
      lineWidth: i,
      lineType: n,
      colorBorder: d,
      motionDurationSlow: s,
      motionDurationMid: c,
      radioButtonPaddingHorizontal: u,
      fontSize: b,
      radioButtonBg: p,
      fontSizeLG: h,
      controlHeightLG: g,
      controlHeightSM: v,
      paddingXS: f,
      borderRadius: C,
      borderRadiusSM: S,
      borderRadiusLG: k,
      radioCheckedColor: $,
      radioButtonCheckedBg: m,
      radioButtonHoverColor: y,
      radioButtonActiveColor: B,
      radioSolidCheckedColor: x,
      colorTextDisabled: w,
      colorBgContainerDisabled: I,
      radioDisabledButtonCheckedColor: D,
      radioDisabledButtonCheckedBg: R
    } = o;
    return {
      [`${t}-button-wrapper`]: {
        position: "relative",
        display: "inline-block",
        height: r,
        margin: 0,
        paddingInline: u,
        paddingBlock: 0,
        color: e,
        fontSize: b,
        lineHeight: r - 2 * i + "px",
        background: p,
        border: `${i}px ${n} ${d}`,
        borderBlockStartWidth: i + .02,
        borderInlineStartWidth: 0,
        borderInlineEndWidth: i,
        cursor: "pointer",
        transition: [`color ${c}`, `background ${c}`, `border-color ${c}`, `box-shadow ${c}`].join(","),
        a: {
          color: e
        },
        [`> ${t}-button`]: {
          position: "absolute",
          insetBlockStart: 0,
          insetInlineStart: 0,
          zIndex: -1,
          width: "100%",
          height: "100%"
        },
        "&:not(:first-child)": {
          "&::before": {
            position: "absolute",
            insetBlockStart: -i,
            insetInlineStart: -i,
            display: "block",
            boxSizing: "content-box",
            width: 1,
            height: "100%",
            paddingBlock: i,
            paddingInline: 0,
            backgroundColor: d,
            transition: `background-color ${s}`,
            content: '""'
          }
        },
        "&:first-child": {
          borderInlineStart: `${i}px ${n} ${d}`,
          borderStartStartRadius: C,
          borderEndStartRadius: C
        },
        "&:last-child": {
          borderStartEndRadius: C,
          borderEndEndRadius: C
        },
        "&:first-child:last-child": {
          borderRadius: C
        },
        [`${t}-group-large &`]: {
          height: g,
          fontSize: h,
          lineHeight: g - 2 * i + "px",
          "&:first-child": {
            borderStartStartRadius: k,
            borderEndStartRadius: k
          },
          "&:last-child": {
            borderStartEndRadius: k,
            borderEndEndRadius: k
          }
        },
        [`${t}-group-small &`]: {
          height: v,
          paddingInline: f - i,
          paddingBlock: 0,
          lineHeight: v - 2 * i + "px",
          "&:first-child": {
            borderStartStartRadius: S,
            borderEndStartRadius: S
          },
          "&:last-child": {
            borderStartEndRadius: S,
            borderEndEndRadius: S
          }
        },
        "&:hover": {
          position: "relative",
          color: $
        },
        "&:has(:focus-visible)": a({}, l(o)),
        [`${t}-inner, input[type='checkbox'], input[type='radio']`]: {
          width: 0,
          height: 0,
          opacity: 0,
          pointerEvents: "none"
        },
        [`&-checked:not(${t}-button-wrapper-disabled)`]: {
          zIndex: 1,
          color: $,
          background: m,
          borderColor: $,
          "&::before": {
            backgroundColor: $
          },
          "&:first-child": {
            borderColor: $
          },
          "&:hover": {
            color: y,
            borderColor: y,
            "&::before": {
              backgroundColor: y
            }
          },
          "&:active": {
            color: B,
            borderColor: B,
            "&::before": {
              backgroundColor: B
            }
          }
        },
        [`${t}-group-solid &-checked:not(${t}-button-wrapper-disabled)`]: {
          color: x,
          background: $,
          borderColor: $,
          "&:hover": {
            color: x,
            background: y,
            borderColor: y
          },
          "&:active": {
            color: x,
            background: B,
            borderColor: B
          }
        },
        "&-disabled": {
          color: w,
          backgroundColor: I,
          borderColor: d,
          cursor: "not-allowed",
          "&:first-child, &:hover": {
            color: w,
            backgroundColor: I,
            borderColor: d
          }
        },
        [`&-disabled${t}-button-wrapper-checked`]: {
          color: D,
          backgroundColor: R,
          borderColor: d,
          boxShadow: "none"
        }
      }
    }
  },
  T = r("Radio", (o => {
    const {
      padding: e,
      lineWidth: r,
      controlItemBgActiveDisabled: a,
      colorTextDisabled: i,
      colorBgContainer: n,
      fontSizeLG: l,
      controlOutline: d,
      colorPrimaryHover: s,
      colorPrimaryActive: c,
      colorText: u,
      colorPrimary: b,
      marginXS: p,
      controlOutlineWidth: h,
      colorTextLightSolid: g,
      wireframe: v
    } = o, f = `0 0 0 ${h}px ${d}`, C = l - 8, S = t(o, {
      radioFocusShadow: f,
      radioButtonFocusShadow: f,
      radioSize: l,
      radioDotSize: v ? C : l - 2 * (4 + r),
      radioDotDisabledSize: C,
      radioCheckedColor: b,
      radioDotDisabledColor: i,
      radioSolidCheckedColor: g,
      radioButtonBg: n,
      radioButtonCheckedBg: n,
      radioButtonColor: u,
      radioButtonHoverColor: s,
      radioButtonActiveColor: c,
      radioButtonPaddingHorizontal: e - r,
      radioDisabledButtonCheckedBg: a,
      radioDisabledButtonCheckedColor: i,
      radioWrapperMarginRight: p
    });
    return [E(S), z(S), O(S)]
  }));
var H = function(o, e) {
  var r = {};
  for (var t in o) Object.prototype.hasOwnProperty.call(o, t) && e.indexOf(t) < 0 && (r[t] = o[t]);
  if (null != o && "function" == typeof Object.getOwnPropertySymbols) {
    var a = 0;
    for (t = Object.getOwnPropertySymbols(o); a < t.length; a++) e.indexOf(t[a]) < 0 && Object.prototype.propertyIsEnumerable.call(o, t[a]) && (r[t[a]] = o[t[a]])
  }
  return r
};
const W = () => ({
    prefixCls: String,
    checked: c(),
    disabled: c(),
    isGroup: c(),
    value: u.any,
    name: String,
    id: String,
    autofocus: c(),
    onChange: s(),
    onFocus: s(),
    onBlur: s(),
    onClick: s(),
    "onUpdate:checked": s(),
    "onUpdate:value": s()
  }),
  A = d({
    compatConfig: {
      MODE: 3
    },
    name: "ARadio",
    inheritAttrs: !1,
    props: W(),
    setup(e, r) {
      let {
        emit: t,
        expose: i,
        slots: n,
        attrs: l
      } = r;
      const d = b(),
        s = p.useInject(),
        c = o(D, void 0),
        u = o(I, void 0),
        y = h(),
        B = g((() => {
          var o;
          return null !== (o = E.value) && void 0 !== o ? o : y.value
        })),
        x = f(),
        {
          prefixCls: w,
          direction: R,
          disabled: E
        } = v("radio", e),
        z = g((() => "button" === (null == u ? void 0 : u.optionType.value) || "button" === c ? `${w.value}-button` : w.value)),
        O = h(),
        [W, A] = T(w);
      i({
        focus: () => {
          x.value.focus()
        },
        blur: () => {
          x.value.blur()
        }
      });
      const M = o => {
          const e = o.target.checked;
          t("update:checked", e), t("update:value", e), t("change", o), d.onFieldChange()
        },
        j = o => {
          t("change", o), u && u.onChange && u.onChange(o)
        };
      return () => {
        var o;
        const r = u,
          {
            prefixCls: t,
            id: i = d.id.value
          } = e,
          c = H(e, ["prefixCls", "id"]),
          b = a(a({
            prefixCls: z.value,
            id: i
          }, C(c, ["onUpdate:checked", "onUpdate:value"])), {
            disabled: null !== (o = E.value) && void 0 !== o ? o : O.value
          });
        r ? (b.name = r.name.value, b.onChange = j, b.checked = e.value === r.value.value, b.disabled = B.value || r.disabled.value) : b.onChange = M;
        const p = S({
          [`${z.value}-wrapper`]: !0,
          [`${z.value}-wrapper-checked`]: b.checked,
          [`${z.value}-wrapper-disabled`]: b.disabled,
          [`${z.value}-wrapper-rtl`]: "rtl" === R.value,
          [`${z.value}-wrapper-in-form-item`]: s.isFormItemInput
        }, l.class, A.value);
        return W(k("label", $($({}, l), {}, {
          class: p
        }), [k(m, $($({}, b), {}, {
          type: "radio",
          ref: x
        }), null), n.default && k("span", null, [n.default()])]))
      }
    }
  }),
  M = d({
    compatConfig: {
      MODE: 3
    },
    name: "ARadioGroup",
    inheritAttrs: !1,
    props: {
      prefixCls: String,
      value: u.any,
      size: y(),
      options: B(),
      disabled: c(),
      name: String,
      buttonStyle: y("outline"),
      id: String,
      optionType: y("default"),
      onChange: s(),
      "onUpdate:value": s()
    },
    setup(o, r) {
      let {
        slots: t,
        emit: a,
        attrs: i
      } = r;
      const n = b(),
        {
          prefixCls: l,
          direction: d,
          size: s
        } = v("radio", o),
        [c, u] = T(l),
        p = f(o.value),
        h = f(!1);
      x((() => o.value), (o => {
        p.value = o, h.value = !1
      }));
      return (o => {
        e(I, o)
      })({
        onChange: e => {
          const r = p.value,
            {
              value: t
            } = e.target;
          "value" in o || (p.value = t), h.value || t === r || (h.value = !0, a("update:value", t), a("change", e), n.onFieldChange()), w((() => {
            h.value = !1
          }))
        },
        value: p,
        disabled: g((() => o.disabled)),
        name: g((() => o.name)),
        optionType: g((() => o.optionType))
      }), () => {
        var e;
        const {
          options: r,
          buttonStyle: a,
          id: b = n.id.value
        } = o, h = `${l.value}-group`, g = S(h, `${h}-${a}`, {
          [`${h}-${s.value}`]: s.value,
          [`${h}-rtl`]: "rtl" === d.value
        }, i.class, u.value);
        let v = null;
        return v = r && r.length > 0 ? r.map((e => {
          if ("string" == typeof e || "number" == typeof e) return k(A, {
            key: e,
            prefixCls: l.value,
            disabled: o.disabled,
            value: e,
            checked: p.value === e
          }, {
            default: () => [e]
          });
          const {
            value: r,
            disabled: t,
            label: a
          } = e;
          return k(A, {
            key: `radio-group-value-options-${r}`,
            prefixCls: l.value,
            disabled: t || o.disabled,
            value: r,
            checked: p.value === r
          }, {
            default: () => [a]
          })
        })) : null === (e = t.default) || void 0 === e ? void 0 : e.call(t), c(k("div", $($({}, i), {}, {
          class: g,
          id: b
        }), [v]))
      }
    }
  }),
  j = d({
    compatConfig: {
      MODE: 3
    },
    name: "ARadioButton",
    inheritAttrs: !1,
    props: W(),
    setup(o, r) {
      let {
        slots: t,
        attrs: a
      } = r;
      const {
        prefixCls: i
      } = v("radio", o);
      return (o => {
        e(D, o)
      })("button"), () => {
        var e;
        return k(A, $($($({}, a), o), {}, {
          prefixCls: i.value
        }), {
          default: () => [null === (e = t.default) || void 0 === e ? void 0 : e.call(t)]
        })
      }
    }
  });
export {
  A as R, M as _, j as a
};
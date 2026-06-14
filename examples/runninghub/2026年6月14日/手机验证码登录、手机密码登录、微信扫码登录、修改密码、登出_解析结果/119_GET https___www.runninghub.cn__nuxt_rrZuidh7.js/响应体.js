import {
  bQ as n,
  bR as i,
  cj as e,
  ad as t,
  bU as a,
  ck as c,
  bW as o,
  a6 as d,
  a8 as l,
  cl as s,
  cm as r,
  g as h,
  q as u,
  r as g,
  j as w,
  a9 as S,
  E as p,
  D as $,
  Y as M,
  af as I,
  b_ as k,
  cn as m,
  co as v,
  cp as b,
  cq as x,
  ag as C
} from "./DqA9KkXm.js";
const P = n => {
    const {
      componentCls: i
    } = n, e = `${i}-inner`;
    return {
      [i]: {
        [`&${i}-small`]: {
          minWidth: n.switchMinWidthSM,
          height: n.switchHeightSM,
          lineHeight: `${n.switchHeightSM}px`,
          [`${i}-inner`]: {
            paddingInlineStart: n.switchInnerMarginMaxSM,
            paddingInlineEnd: n.switchInnerMarginMinSM,
            [`${e}-checked`]: {
              marginInlineStart: `calc(-100% + ${n.switchPinSizeSM+2*n.switchPadding}px - ${2*n.switchInnerMarginMaxSM}px)`,
              marginInlineEnd: `calc(100% - ${n.switchPinSizeSM+2*n.switchPadding}px + ${2*n.switchInnerMarginMaxSM}px)`
            },
            [`${e}-unchecked`]: {
              marginTop: -n.switchHeightSM,
              marginInlineStart: 0,
              marginInlineEnd: 0
            }
          },
          [`${i}-handle`]: {
            width: n.switchPinSizeSM,
            height: n.switchPinSizeSM
          },
          [`${i}-loading-icon`]: {
            top: (n.switchPinSizeSM - n.switchLoadingIconSize) / 2,
            fontSize: n.switchLoadingIconSize
          },
          [`&${i}-checked`]: {
            [`${i}-inner`]: {
              paddingInlineStart: n.switchInnerMarginMinSM,
              paddingInlineEnd: n.switchInnerMarginMaxSM,
              [`${e}-checked`]: {
                marginInlineStart: 0,
                marginInlineEnd: 0
              },
              [`${e}-unchecked`]: {
                marginInlineStart: `calc(100% - ${n.switchPinSizeSM+2*n.switchPadding}px + ${2*n.switchInnerMarginMaxSM}px)`,
                marginInlineEnd: `calc(-100% + ${n.switchPinSizeSM+2*n.switchPadding}px - ${2*n.switchInnerMarginMaxSM}px)`
              }
            },
            [`${i}-handle`]: {
              insetInlineStart: `calc(100% - ${n.switchPinSizeSM+n.switchPadding}px)`
            }
          },
          [`&:not(${i}-disabled):active`]: {
            [`&:not(${i}-checked) ${e}`]: {
              [`${e}-unchecked`]: {
                marginInlineStart: n.marginXXS / 2,
                marginInlineEnd: -n.marginXXS / 2
              }
            },
            [`&${i}-checked ${e}`]: {
              [`${e}-checked`]: {
                marginInlineStart: -n.marginXXS / 2,
                marginInlineEnd: n.marginXXS / 2
              }
            }
          }
        }
      }
    }
  },
  f = n => {
    const {
      componentCls: i
    } = n;
    return {
      [i]: {
        [`${i}-loading-icon${n.iconCls}`]: {
          position: "relative",
          top: (n.switchPinSize - n.fontSize) / 2,
          color: n.switchLoadingIconColor,
          verticalAlign: "top"
        },
        [`&${i}-checked ${i}-loading-icon`]: {
          color: n.switchColor
        }
      }
    }
  },
  y = n => {
    const {
      componentCls: i
    } = n, e = `${i}-handle`;
    return {
      [i]: {
        [e]: {
          position: "absolute",
          top: n.switchPadding,
          insetInlineStart: n.switchPadding,
          width: n.switchPinSize,
          height: n.switchPinSize,
          transition: `all ${n.switchDuration} ease-in-out`,
          "&::before": {
            position: "absolute",
            top: 0,
            insetInlineEnd: 0,
            bottom: 0,
            insetInlineStart: 0,
            backgroundColor: n.colorWhite,
            borderRadius: n.switchPinSize / 2,
            boxShadow: n.switchHandleShadow,
            transition: `all ${n.switchDuration} ease-in-out`,
            content: '""'
          }
        },
        [`&${i}-checked ${e}`]: {
          insetInlineStart: `calc(100% - ${n.switchPinSize+n.switchPadding}px)`
        },
        [`&:not(${i}-disabled):active`]: {
          [`${e}::before`]: {
            insetInlineEnd: n.switchHandleActiveInset,
            insetInlineStart: 0
          },
          [`&${i}-checked ${e}::before`]: {
            insetInlineEnd: 0,
            insetInlineStart: n.switchHandleActiveInset
          }
        }
      }
    }
  },
  z = n => {
    const {
      componentCls: i
    } = n, e = `${i}-inner`;
    return {
      [i]: {
        [e]: {
          display: "block",
          overflow: "hidden",
          borderRadius: 100,
          height: "100%",
          paddingInlineStart: n.switchInnerMarginMax,
          paddingInlineEnd: n.switchInnerMarginMin,
          transition: `padding-inline-start ${n.switchDuration} ease-in-out, padding-inline-end ${n.switchDuration} ease-in-out`,
          [`${e}-checked, ${e}-unchecked`]: {
            display: "block",
            color: n.colorTextLightSolid,
            fontSize: n.fontSizeSM,
            transition: `margin-inline-start ${n.switchDuration} ease-in-out, margin-inline-end ${n.switchDuration} ease-in-out`,
            pointerEvents: "none"
          },
          [`${e}-checked`]: {
            marginInlineStart: `calc(-100% + ${n.switchPinSize+2*n.switchPadding}px - ${2*n.switchInnerMarginMax}px)`,
            marginInlineEnd: `calc(100% - ${n.switchPinSize+2*n.switchPadding}px + ${2*n.switchInnerMarginMax}px)`
          },
          [`${e}-unchecked`]: {
            marginTop: -n.switchHeight,
            marginInlineStart: 0,
            marginInlineEnd: 0
          }
        },
        [`&${i}-checked ${e}`]: {
          paddingInlineStart: n.switchInnerMarginMin,
          paddingInlineEnd: n.switchInnerMarginMax,
          [`${e}-checked`]: {
            marginInlineStart: 0,
            marginInlineEnd: 0
          },
          [`${e}-unchecked`]: {
            marginInlineStart: `calc(100% - ${n.switchPinSize+2*n.switchPadding}px + ${2*n.switchInnerMarginMax}px)`,
            marginInlineEnd: `calc(-100% + ${n.switchPinSize+2*n.switchPadding}px - ${2*n.switchInnerMarginMax}px)`
          }
        },
        [`&:not(${i}-disabled):active`]: {
          [`&:not(${i}-checked) ${e}`]: {
            [`${e}-unchecked`]: {
              marginInlineStart: 2 * n.switchPadding,
              marginInlineEnd: 2 * -n.switchPadding
            }
          },
          [`&${i}-checked ${e}`]: {
            [`${e}-checked`]: {
              marginInlineStart: 2 * -n.switchPadding,
              marginInlineEnd: 2 * n.switchPadding
            }
          }
        }
      }
    }
  },
  E = n => {
    const {
      componentCls: i
    } = n;
    return {
      [i]: t(t(t(t({}, a(n)), {
        position: "relative",
        display: "inline-block",
        boxSizing: "border-box",
        minWidth: n.switchMinWidth,
        height: n.switchHeight,
        lineHeight: `${n.switchHeight}px`,
        verticalAlign: "middle",
        background: n.colorTextQuaternary,
        border: "0",
        borderRadius: 100,
        cursor: "pointer",
        transition: `all ${n.motionDurationMid}`,
        userSelect: "none",
        [`&:hover:not(${i}-disabled)`]: {
          background: n.colorTextTertiary
        }
      }), c(n)), {
        [`&${i}-checked`]: {
          background: n.switchColor,
          [`&:hover:not(${i}-disabled)`]: {
            background: n.colorPrimaryHover
          }
        },
        [`&${i}-loading, &${i}-disabled`]: {
          cursor: "not-allowed",
          opacity: n.switchDisabledOpacity,
          "*": {
            boxShadow: "none",
            cursor: "not-allowed"
          }
        },
        [`&${i}-rtl`]: {
          direction: "rtl"
        }
      })
    }
  },
  H = n("Switch", (n => {
    const t = n.fontSize * n.lineHeight,
      a = n.controlHeight / 2,
      c = t - 4,
      o = a - 4,
      d = i(n, {
        switchMinWidth: 2 * c + 8,
        switchHeight: t,
        switchDuration: n.motionDurationMid,
        switchColor: n.colorPrimary,
        switchDisabledOpacity: n.opacityLoading,
        switchInnerMarginMin: c / 2,
        switchInnerMarginMax: c + 2 + 4,
        switchPadding: 2,
        switchPinSize: c,
        switchBg: n.colorBgContainer,
        switchMinWidthSM: 2 * o + 4,
        switchHeightSM: a,
        switchInnerMarginMinSM: o / 2,
        switchInnerMarginMaxSM: o + 2 + 4,
        switchPinSizeSM: o,
        switchHandleShadow: `0 2px 4px 0 ${new e("#00230b").setAlpha(.2).toRgbString()}`,
        switchLoadingIconSize: .75 * n.fontSizeIcon,
        switchLoadingIconColor: `rgba(0, 0, 0, ${n.opacityLoading})`,
        switchHandleActiveInset: "-30%"
      });
    return [E(d), z(d), y(d), f(d), P(d)]
  })),
  T = C("small", "default"),
  D = o(d({
    compatConfig: {
      MODE: 3
    },
    name: "ASwitch",
    __ANT_SWITCH: !0,
    inheritAttrs: !1,
    props: {
      id: String,
      prefixCls: String,
      size: l.oneOf(T),
      disabled: {
        type: Boolean,
        default: void 0
      },
      checkedChildren: l.any,
      unCheckedChildren: l.any,
      tabindex: l.oneOfType([l.string, l.number]),
      autofocus: {
        type: Boolean,
        default: void 0
      },
      loading: {
        type: Boolean,
        default: void 0
      },
      checked: l.oneOfType([l.string, l.number, l.looseBool]),
      checkedValue: l.oneOfType([l.string, l.number, l.looseBool]).def(!0),
      unCheckedValue: l.oneOfType([l.string, l.number, l.looseBool]).def(!1),
      onChange: {
        type: Function
      },
      onClick: {
        type: Function
      },
      onKeydown: {
        type: Function
      },
      onMouseup: {
        type: Function
      },
      "onUpdate:checked": {
        type: Function
      },
      onBlur: Function,
      onFocus: Function
    },
    slots: Object,
    setup(n, i) {
      let {
        attrs: e,
        slots: t,
        expose: a,
        emit: c
      } = i;
      const o = s(),
        d = r(),
        l = h((() => {
          var i;
          return null !== (i = n.disabled) && void 0 !== i ? i : d.value
        }));
      u((() => {}));
      const C = g(void 0 !== n.checked ? n.checked : e.defaultChecked),
        P = h((() => C.value === n.checkedValue));
      w((() => n.checked), (() => {
        C.value = n.checked
      }));
      const {
        prefixCls: f,
        direction: y,
        size: z
      } = S("switch", n), [E, T] = H(f), D = g(), B = () => {
        var n;
        null === (n = D.value) || void 0 === n || n.focus()
      };
      a({
        focus: B,
        blur: () => {
          var n;
          null === (n = D.value) || void 0 === n || n.blur()
        }
      }), p((() => {
        $((() => {
          n.autofocus && !l.value && D.value.focus()
        }))
      }));
      const F = (n, i) => {
          l.value || (c("update:checked", n), c("change", n, i), o.onFieldChange())
        },
        A = n => {
          c("blur", n)
        },
        L = i => {
          B();
          const e = P.value ? n.unCheckedValue : n.checkedValue;
          F(e, i), c("click", e, i)
        },
        O = i => {
          i.keyCode === x.LEFT ? F(n.unCheckedValue, i) : i.keyCode === x.RIGHT && F(n.checkedValue, i), c("keydown", i)
        },
        V = n => {
          var i;
          null === (i = D.value) || void 0 === i || i.blur(), c("mouseup", n)
        },
        W = h((() => ({
          [`${f.value}-small`]: "small" === z.value,
          [`${f.value}-loading`]: n.loading,
          [`${f.value}-checked`]: P.value,
          [`${f.value}-disabled`]: l.value,
          [f.value]: !0,
          [`${f.value}-rtl`]: "rtl" === y.value,
          [T.value]: !0
        })));
      return () => {
        var i;
        return E(M(b, null, {
          default: () => [M("button", I(I(I({}, k(n, ["prefixCls", "checkedChildren", "unCheckedChildren", "checked", "autofocus", "checkedValue", "unCheckedValue", "id", "onChange", "onUpdate:checked"])), e), {}, {
            id: null !== (i = n.id) && void 0 !== i ? i : o.id.value,
            onKeydown: O,
            onClick: L,
            onBlur: A,
            onMouseup: V,
            type: "button",
            role: "switch",
            "aria-checked": C.value,
            disabled: l.value || n.loading,
            class: [e.class, W.value],
            ref: D
          }), [M("div", {
            class: `${f.value}-handle`
          }, [n.loading ? M(m, {
            class: `${f.value}-loading-icon`
          }, null) : null]), M("span", {
            class: `${f.value}-inner`
          }, [M("span", {
            class: `${f.value}-inner-checked`
          }, [v(t, n, "checkedChildren")]), M("span", {
            class: `${f.value}-inner-unchecked`
          }, [v(t, n, "unCheckedChildren")])])])]
        }))
      }
    }
  }));
export {
  D as _
};
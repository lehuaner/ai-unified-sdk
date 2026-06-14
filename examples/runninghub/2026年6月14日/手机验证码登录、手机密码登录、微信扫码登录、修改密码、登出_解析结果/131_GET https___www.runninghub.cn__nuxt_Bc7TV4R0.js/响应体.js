import {
  a6 as e,
  fg as t,
  r as n,
  I as r,
  ac as a,
  Y as l,
  af as i,
  g8 as o,
  s,
  dG as u,
  ad as d,
  g as p,
  j as c,
  a7 as v,
  g9 as g,
  cy as f,
  cq as h,
  bQ as b,
  ga as m,
  gb as $,
  bU as S,
  gc as N,
  gd as y,
  ge as w,
  gf as x,
  gg as I,
  gh as E,
  gi as M,
  gj as C,
  cl as O,
  fh as R,
  gk as A,
  a9 as D,
  gl as k,
  cm as z,
  gm as B,
  dW as T,
  b_ as F,
  fD as j,
  gn as P,
  fa as _,
  a8 as W
} from "./DqA9KkXm.js";
import {
  U as G
} from "./DujhOqnv.js";
import {
  i as H
} from "./VPrdNIIw.js";

function q() {
  return "function" == typeof BigInt
}

function V(e) {
  let t = e.trim(),
    n = t.startsWith("-");
  n && (t = t.slice(1)), t = t.replace(/(\.\d*[^0])0*$/, "$1").replace(/\.0*$/, "").replace(/^0+/, ""), t.startsWith(".") && (t = `0${t}`);
  const r = t || "0",
    a = r.split("."),
    l = a[0] || "0",
    i = a[1] || "0";
  "0" === l && "0" === i && (n = !1);
  const o = n ? "-" : "";
  return {
    negative: n,
    negativeStr: o,
    trimStr: r,
    integerStr: l,
    decimalStr: i,
    fullStr: `${o}${r}`
  }
}

function L(e) {
  const t = String(e);
  return !Number.isNaN(Number(t)) && t.includes("e")
}

function U(e) {
  const t = String(e);
  if (L(e)) {
    let e = Number(t.slice(t.indexOf("e-") + 2));
    const n = t.match(/\.(\d+)/);
    return (null == n ? void 0 : n[1]) && (e += n[1].length), e
  }
  return t.includes(".") && K(t) ? t.length - t.indexOf(".") - 1 : 0
}

function X(e) {
  let t = String(e);
  if (L(e)) {
    if (e > Number.MAX_SAFE_INTEGER) return String(q() ? BigInt(e).toString() : Number.MAX_SAFE_INTEGER);
    if (e < Number.MIN_SAFE_INTEGER) return String(q() ? BigInt(e).toString() : Number.MIN_SAFE_INTEGER);
    t = e.toFixed(U(t))
  }
  return V(t).fullStr
}

function K(e) {
  return "number" == typeof e ? !Number.isNaN(e) : !!e && (/^\s*-?\d+(\.\d+)?\s*$/.test(e) || /^\s*-?\d+\.\s*$/.test(e) || /^\s*-?\.\d+\s*$/.test(e))
}

function Q(e) {
  return !e && 0 !== e && !Number.isNaN(e) || !String(e).trim()
}
class Y {
  constructor(e) {
    this.origin = "", Q(e) ? this.empty = !0 : (this.origin = String(e), this.number = Number(e))
  }
  negate() {
    return new Y(-this.toNumber())
  }
  add(e) {
    if (this.isInvalidate()) return new Y(e);
    const t = Number(e);
    if (Number.isNaN(t)) return this;
    const n = this.number + t;
    if (n > Number.MAX_SAFE_INTEGER) return new Y(Number.MAX_SAFE_INTEGER);
    if (n < Number.MIN_SAFE_INTEGER) return new Y(Number.MIN_SAFE_INTEGER);
    const r = Math.max(U(this.number), U(t));
    return new Y(n.toFixed(r))
  }
  isEmpty() {
    return this.empty
  }
  isNaN() {
    return Number.isNaN(this.number)
  }
  isInvalidate() {
    return this.isEmpty() || this.isNaN()
  }
  equals(e) {
    return this.toNumber() === (null == e ? void 0 : e.toNumber())
  }
  lessEquals(e) {
    return this.add(e.negate().toString()).toNumber() <= 0
  }
  toNumber() {
    return this.number
  }
  toString() {
    return !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? this.isInvalidate() ? "" : X(this.number) : this.origin
  }
}
class J {
  constructor(e) {
    if (this.origin = "", Q(e)) return void(this.empty = !0);
    if (this.origin = String(e), "-" === e || Number.isNaN(e)) return void(this.nan = !0);
    let t = e;
    if (L(t) && (t = Number(t)), t = "string" == typeof t ? t : X(t), K(t)) {
      const e = V(t);
      this.negative = e.negative;
      const n = e.trimStr.split(".");
      this.integer = BigInt(n[0]);
      const r = n[1] || "0";
      this.decimal = BigInt(r), this.decimalLen = r.length
    } else this.nan = !0
  }
  getMark() {
    return this.negative ? "-" : ""
  }
  getIntegerStr() {
    return this.integer.toString()
  }
  getDecimalStr() {
    return this.decimal.toString().padStart(this.decimalLen, "0")
  }
  alignDecimal(e) {
    const t = `${this.getMark()}${this.getIntegerStr()}${this.getDecimalStr().padEnd(e,"0")}`;
    return BigInt(t)
  }
  negate() {
    const e = new J(this.toString());
    return e.negative = !e.negative, e
  }
  add(e) {
    if (this.isInvalidate()) return new J(e);
    const t = new J(e);
    if (t.isInvalidate()) return this;
    const n = Math.max(this.getDecimalStr().length, t.getDecimalStr().length),
      r = (this.alignDecimal(n) + t.alignDecimal(n)).toString(),
      {
        negativeStr: a,
        trimStr: l
      } = V(r),
      i = `${a}${l.padStart(n+1,"0")}`;
    return new J(`${i.slice(0,-n)}.${i.slice(-n)}`)
  }
  isEmpty() {
    return this.empty
  }
  isNaN() {
    return this.nan
  }
  isInvalidate() {
    return this.isEmpty() || this.isNaN()
  }
  equals(e) {
    return this.toString() === (null == e ? void 0 : e.toString())
  }
  lessEquals(e) {
    return this.add(e.negate().toString()).toNumber() <= 0
  }
  toNumber() {
    return this.isNaN() ? NaN : Number(this.toString())
  }
  toString() {
    return !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? this.isInvalidate() ? "" : V(`${this.getMark()}${this.getIntegerStr()}.${this.getDecimalStr()}`).fullStr : this.origin
  }
}

function Z(e) {
  return q() ? new J(e) : new Y(e)
}

function ee(e, t, n) {
  let r = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  if ("" === e) return "";
  const {
    negativeStr: a,
    integerStr: l,
    decimalStr: i
  } = V(e), o = `${t}${i}`, s = `${a}${l}`;
  if (n >= 0) {
    const l = Number(i[n]);
    if (l >= 5 && !r) {
      return ee(Z(e).add(`${a}0.${"0".repeat(n)}${10-l}`).toString(), t, n, r)
    }
    return 0 === n ? s : `${s}${t}${i.padEnd(n,"0").slice(0,n)}`
  }
  return ".0" === o ? s : `${s}${o}`
}
const te = e({
  compatConfig: {
    MODE: 3
  },
  name: "StepHandler",
  inheritAttrs: !1,
  props: {
    prefixCls: String,
    upDisabled: Boolean,
    downDisabled: Boolean,
    onStep: t()
  },
  slots: Object,
  setup(e, t) {
    let {
      slots: o,
      emit: s
    } = t;
    const u = n(),
      d = (e, t) => {
        e.preventDefault(), s("step", t), u.value = setTimeout((function e() {
          s("step", t), u.value = setTimeout(e, 200)
        }), 600)
      },
      p = () => {
        clearTimeout(u.value)
      };
    return r((() => {
      p()
    })), () => {
      if (H()) return null;
      const {
        prefixCls: t,
        upDisabled: n,
        downDisabled: r
      } = e, s = `${t}-handler`, u = a(s, `${s}-up`, {
        [`${s}-up-disabled`]: n
      }), c = a(s, `${s}-down`, {
        [`${s}-down-disabled`]: r
      }), v = {
        unselectable: "on",
        role: "button",
        onMouseup: p,
        onMouseleave: p
      }, {
        upNode: g,
        downNode: f
      } = o;
      return l("div", {
        class: `${s}-wrap`
      }, [l("span", i(i({}, v), {}, {
        onMousedown: e => {
          d(e, !0)
        },
        "aria-label": "Increase Value",
        "aria-disabled": n,
        class: u
      }), [(null == g ? void 0 : g()) || l("span", {
        unselectable: "on",
        class: `${t}-handler-up-inner`
      }, null)]), l("span", i(i({}, v), {}, {
        onMousedown: e => {
          d(e, !1)
        },
        "aria-label": "Decrease Value",
        "aria-disabled": r,
        class: c
      }), [(null == f ? void 0 : f()) || l("span", {
        unselectable: "on",
        class: `${t}-handler-down-inner`
      }, null)])])
    }
  }
});
var ne = function(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
  }
  return n
};
const re = (e, t) => e || t.isEmpty() ? t.toString() : t.toNumber(),
  ae = e => {
    const t = Z(e);
    return t.isInvalidate() ? null : t
  },
  le = () => ({
    stringMode: v(),
    defaultValue: g([String, Number]),
    value: g([String, Number]),
    prefixCls: f(),
    min: g([String, Number]),
    max: g([String, Number]),
    step: g([String, Number], 1),
    tabindex: Number,
    controls: v(!0),
    readonly: v(),
    disabled: v(),
    autofocus: v(),
    keyboard: v(!0),
    parser: t(),
    formatter: t(),
    precision: Number,
    decimalSeparator: String,
    onInput: t(),
    onChange: t(),
    onPressEnter: t(),
    onStep: t(),
    onBlur: t(),
    onFocus: t()
  }),
  ie = e({
    compatConfig: {
      MODE: 3
    },
    name: "InnerInputNumber",
    inheritAttrs: !1,
    props: d(d({}, le()), {
      lazy: Boolean
    }),
    slots: Object,
    setup(e, t) {
      let {
        attrs: v,
        slots: g,
        emit: f,
        expose: b
      } = t;
      const m = s(),
        $ = s(!1),
        S = s(!1),
        N = s(!1),
        y = s(Z(e.value));
      const w = (t, n) => {
          if (!n) return e.precision >= 0 ? e.precision : Math.max(U(t), U(e.step))
        },
        x = t => {
          const n = String(t);
          if (e.parser) return e.parser(n);
          let r = n;
          return e.decimalSeparator && (r = r.replace(e.decimalSeparator, ".")), r.replace(/[^\w.-]+/g, "")
        },
        I = s(""),
        E = (t, n) => {
          if (e.formatter) return e.formatter(t, {
            userTyping: n,
            input: String(I.value)
          });
          let r = "number" == typeof t ? X(t) : t;
          if (!n) {
            const t = w(r, n);
            if (K(r) && (e.decimalSeparator || t >= 0)) {
              r = ee(r, e.decimalSeparator || ".", t)
            }
          }
          return r
        },
        M = (() => {
          const t = e.value;
          return y.value.isInvalidate() && ["string", "number"].includes(typeof t) ? Number.isNaN(t) ? "" : t : E(y.value.toString(), !1)
        })();

      function C(e, t) {
        I.value = E(e.isInvalidate() ? e.toString(!1) : e.toString(!t), t)
      }
      I.value = M;
      const O = p((() => ae(e.max))),
        R = p((() => ae(e.min))),
        A = p((() => !(!O.value || !y.value || y.value.isInvalidate()) && O.value.lessEquals(y.value))),
        D = p((() => !(!R.value || !y.value || y.value.isInvalidate()) && y.value.lessEquals(R.value))),
        [k, z] = function(e, t) {
          const r = n(null);
          return [function() {
            try {
              const {
                selectionStart: t,
                selectionEnd: n,
                value: a
              } = e.value, l = a.substring(0, t), i = a.substring(n);
              r.value = {
                start: t,
                end: n,
                value: a,
                beforeTxt: l,
                afterTxt: i
              }
            } catch (t) {}
          }, function() {
            if (e.value && r.value && t.value) try {
              const {
                value: t
              } = e.value, {
                beforeTxt: n,
                afterTxt: a,
                start: l
              } = r.value;
              let i = t.length;
              if (t.endsWith(a)) i = t.length - r.value.afterTxt.length;
              else if (t.startsWith(n)) i = n.length;
              else {
                const e = n[l - 1],
                  r = t.indexOf(e, l - 1); - 1 !== r && (i = r + 1)
              }
              e.value.setSelectionRange(i, i)
            } catch (n) {
              o(!1, `Something warning of cursor restore. Please fire issue about this: ${n.message}`)
            }
          }]
        }(m, $),
        B = e => O.value && !e.lessEquals(O.value) ? O.value : R.value && !R.value.lessEquals(e) ? R.value : null,
        T = e => !B(e),
        F = (t, n) => {
          var r;
          let a = t,
            l = T(a) || a.isEmpty();
          if (a.isEmpty() || n || (a = B(a) || a, l = !0), !e.readonly && !e.disabled && l) {
            const t = a.toString(),
              l = w(t, n);
            return l >= 0 && (a = Z(ee(t, ".", l))), a.equals(y.value) || (i = a, void 0 === e.value && (y.value = i), null === (r = e.onChange) || void 0 === r || r.call(e, a.isEmpty() ? null : re(e.stringMode, a)), void 0 === e.value && C(a, n)), a
          }
          var i;
          return y.value
        },
        j = (() => {
          const e = s(0),
            t = () => {
              u.cancel(e.value)
            };
          return r((() => {
            t()
          })), n => {
            t(), e.value = u((() => {
              n()
            }))
          }
        })(),
        P = t => {
          var n;
          if (k(), I.value = t, !N.value) {
            const e = Z(x(t));
            e.isNaN() || F(e, !0)
          }
          null === (n = e.onInput) || void 0 === n || n.call(e, t), j((() => {
            let n = t;
            e.parser || (n = t.replace(/。/g, ".")), n !== t && P(n)
          }))
        },
        _ = () => {
          N.value = !0
        },
        W = () => {
          N.value = !1, P(m.value.value)
        },
        G = e => {
          P(e.target.value)
        },
        H = t => {
          var n, r;
          if (t && A.value || !t && D.value) return;
          S.value = !1;
          let a = Z(e.step);
          t || (a = a.negate());
          const l = (y.value || Z(0)).add(a.toString()),
            i = F(l, !1);
          null === (n = e.onStep) || void 0 === n || n.call(e, re(e.stringMode, i), {
            offset: e.step,
            type: t ? "up" : "down"
          }), null === (r = m.value) || void 0 === r || r.focus()
        },
        q = t => {
          const n = Z(x(I.value));
          let r = n;
          r = n.isNaN() ? y.value : F(n, t), void 0 !== e.value ? C(y.value, !1) : r.isNaN() || C(r, !1)
        },
        V = t => {
          var n;
          const {
            which: r
          } = t;
          S.value = !0, r === h.ENTER && (N.value || (S.value = !1), q(!1), null === (n = e.onPressEnter) || void 0 === n || n.call(e, t)), !1 !== e.keyboard && !N.value && [h.UP, h.DOWN].includes(r) && (H(h.UP === r), t.preventDefault())
        },
        L = () => {
          S.value = !1
        },
        Q = e => {
          q(!1), $.value = !1, S.value = !1, f("blur", e)
        };
      return c((() => e.precision), (() => {
        y.value.isInvalidate() || C(y.value, !1)
      }), {
        flush: "post"
      }), c((() => e.value), (() => {
        const t = Z(e.value);
        y.value = t;
        const n = Z(x(I.value));
        t.equals(n) && S.value && !e.formatter || C(t, S.value)
      }), {
        flush: "post"
      }), c(I, (() => {
        e.formatter && z()
      }), {
        flush: "post"
      }), c((() => e.disabled), (e => {
        e && ($.value = !1)
      })), b({
        focus: () => {
          var e;
          null === (e = m.value) || void 0 === e || e.focus()
        },
        blur: () => {
          var e;
          null === (e = m.value) || void 0 === e || e.blur()
        }
      }), () => {
        const t = d(d({}, v), e),
          {
            prefixCls: n = "rc-input-number",
            min: r,
            max: o,
            step: s = 1,
            defaultValue: u,
            value: p,
            disabled: c,
            readonly: h,
            keyboard: b,
            controls: S = !0,
            autofocus: N,
            stringMode: w,
            parser: x,
            formatter: E,
            precision: M,
            decimalSeparator: C,
            onChange: O,
            onInput: R,
            onPressEnter: k,
            onStep: z,
            lazy: B,
            class: F,
            style: j
          } = t,
          P = ne(t, ["prefixCls", "min", "max", "step", "defaultValue", "value", "disabled", "readonly", "keyboard", "controls", "autofocus", "stringMode", "parser", "formatter", "precision", "decimalSeparator", "onChange", "onInput", "onPressEnter", "onStep", "lazy", "class", "style"]),
          {
            upHandler: q,
            downHandler: U
          } = g,
          X = `${n}-input`,
          K = {};
        return B ? K.onChange = G : K.onInput = G, l("div", {
          class: a(n, F, {
            [`${n}-focused`]: $.value,
            [`${n}-disabled`]: c,
            [`${n}-readonly`]: h,
            [`${n}-not-a-number`]: y.value.isNaN(),
            [`${n}-out-of-range`]: !y.value.isInvalidate() && !T(y.value)
          }),
          style: j,
          onKeydown: V,
          onKeyup: L
        }, [S && l(te, {
          prefixCls: n,
          upDisabled: A.value,
          downDisabled: D.value,
          onStep: H
        }, {
          upNode: q,
          downNode: U
        }), l("div", {
          class: `${X}-wrap`
        }, [l("input", i(i(i({
          autofocus: N,
          autocomplete: "off",
          role: "spinbutton",
          "aria-valuemin": r,
          "aria-valuemax": o,
          "aria-valuenow": y.value.isInvalidate() ? null : y.value.toString(),
          step: s
        }, P), {}, {
          ref: m,
          class: X,
          value: I.value,
          disabled: c,
          readonly: h,
          onFocus: e => {
            $.value = !0, f("focus", e)
          }
        }, K), {}, {
          onBlur: Q,
          onCompositionstart: _,
          onCompositionend: W
        }), null)])])
      }
    }
  });

function oe(e) {
  return null != e
}
const se = e => {
    const {
      componentCls: t,
      lineWidth: n,
      lineType: r,
      colorBorder: a,
      borderRadius: l,
      fontSizeLG: i,
      controlHeightLG: o,
      controlHeightSM: s,
      colorError: u,
      inputPaddingHorizontalSM: p,
      colorTextDescription: c,
      motionDurationMid: v,
      colorPrimary: g,
      controlHeight: f,
      inputPaddingHorizontal: h,
      colorBgContainer: b,
      colorTextDisabled: m,
      borderRadiusSM: $,
      borderRadiusLG: O,
      controlWidth: R,
      handleVisible: A
    } = e;
    return [{
      [t]: d(d(d(d({}, S(e)), N(e)), y(e, t)), {
        display: "inline-block",
        width: R,
        margin: 0,
        padding: 0,
        border: `${n}px ${r} ${a}`,
        borderRadius: l,
        "&-rtl": {
          direction: "rtl",
          [`${t}-input`]: {
            direction: "rtl"
          }
        },
        "&-lg": {
          padding: 0,
          fontSize: i,
          borderRadius: O,
          [`input${t}-input`]: {
            height: o - 2 * n
          }
        },
        "&-sm": {
          padding: 0,
          borderRadius: $,
          [`input${t}-input`]: {
            height: s - 2 * n,
            padding: `0 ${p}px`
          }
        },
        "&:hover": d({}, M(e)),
        "&-focused": d({}, E(e)),
        "&-disabled": d(d({}, I(e)), {
          [`${t}-input`]: {
            cursor: "not-allowed"
          }
        }),
        "&-out-of-range": {
          input: {
            color: u
          }
        },
        "&-group": d(d(d({}, S(e)), x(e)), {
          "&-wrapper": {
            display: "inline-block",
            textAlign: "start",
            verticalAlign: "top",
            [`${t}-affix-wrapper`]: {
              width: "100%"
            },
            "&-lg": {
              [`${t}-group-addon`]: {
                borderRadius: O
              }
            },
            "&-sm": {
              [`${t}-group-addon`]: {
                borderRadius: $
              }
            }
          }
        }),
        [t]: {
          "&-input": d(d({
            width: "100%",
            height: f - 2 * n,
            padding: `0 ${h}px`,
            textAlign: "start",
            backgroundColor: "transparent",
            border: 0,
            borderRadius: l,
            outline: 0,
            transition: `all ${v} linear`,
            appearance: "textfield",
            color: e.colorText,
            fontSize: "inherit",
            verticalAlign: "top"
          }, w(e.colorTextPlaceholder)), {
            '&[type="number"]::-webkit-inner-spin-button, &[type="number"]::-webkit-outer-spin-button': {
              margin: 0,
              webkitAppearance: "none",
              appearance: "none"
            }
          })
        }
      })
    }, {
      [t]: {
        [`&:hover ${t}-handler-wrap, &-focused ${t}-handler-wrap`]: {
          opacity: 1
        },
        [`${t}-handler-wrap`]: {
          position: "absolute",
          insetBlockStart: 0,
          insetInlineEnd: 0,
          width: e.handleWidth,
          height: "100%",
          background: b,
          borderStartStartRadius: 0,
          borderStartEndRadius: l,
          borderEndEndRadius: l,
          borderEndStartRadius: 0,
          opacity: !0 === A ? 1 : 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          transition: `opacity ${v} linear ${v}`,
          [`${t}-handler`]: {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flex: "auto",
            height: "40%",
            [`\n              ${t}-handler-up-inner,\n              ${t}-handler-down-inner\n            `]: {
              marginInlineEnd: 0,
              fontSize: e.handleFontSize
            }
          }
        },
        [`${t}-handler`]: {
          height: "50%",
          overflow: "hidden",
          color: c,
          fontWeight: "bold",
          lineHeight: 0,
          textAlign: "center",
          cursor: "pointer",
          borderInlineStart: `${n}px ${r} ${a}`,
          transition: `all ${v} linear`,
          "&:active": {
            background: e.colorFillAlter
          },
          "&:hover": {
            height: "60%",
            [`\n              ${t}-handler-up-inner,\n              ${t}-handler-down-inner\n            `]: {
              color: g
            }
          },
          "&-up-inner, &-down-inner": d(d({}, C()), {
            color: c,
            transition: `all ${v} linear`,
            userSelect: "none"
          })
        },
        [`${t}-handler-up`]: {
          borderStartEndRadius: l
        },
        [`${t}-handler-down`]: {
          borderBlockStart: `${n}px ${r} ${a}`,
          borderEndEndRadius: l
        },
        "&-disabled, &-readonly": {
          [`${t}-handler-wrap`]: {
            display: "none"
          }
        },
        [`\n          ${t}-handler-up-disabled,\n          ${t}-handler-down-disabled\n        `]: {
          cursor: "not-allowed"
        },
        [`\n          ${t}-handler-up-disabled:hover &-handler-up-inner,\n          ${t}-handler-down-disabled:hover &-handler-down-inner\n        `]: {
          color: m
        }
      }
    }, {
      [`${t}-borderless`]: {
        borderColor: "transparent",
        boxShadow: "none",
        [`${t}-handler-down`]: {
          borderBlockStartWidth: 0
        }
      }
    }]
  },
  ue = e => {
    const {
      componentCls: t,
      inputPaddingHorizontal: n,
      inputAffixPadding: r,
      controlWidth: a,
      borderRadiusLG: l,
      borderRadiusSM: i
    } = e;
    return {
      [`${t}-affix-wrapper`]: d(d(d({}, N(e)), y(e, `${t}-affix-wrapper`)), {
        position: "relative",
        display: "inline-flex",
        width: a,
        padding: 0,
        paddingInlineStart: n,
        "&-lg": {
          borderRadius: l
        },
        "&-sm": {
          borderRadius: i
        },
        [`&:not(${t}-affix-wrapper-disabled):hover`]: d(d({}, M(e)), {
          zIndex: 1
        }),
        "&-focused, &:focus": {
          zIndex: 1
        },
        "&-disabled": {
          [`${t}[disabled]`]: {
            background: "transparent"
          }
        },
        [`> div${t}`]: {
          width: "100%",
          border: "none",
          outline: "none",
          [`&${t}-focused`]: {
            boxShadow: "none !important"
          }
        },
        [`input${t}-input`]: {
          padding: 0
        },
        "&::before": {
          width: 0,
          visibility: "hidden",
          content: '"\\a0"'
        },
        [`${t}-handler-wrap`]: {
          zIndex: 2
        },
        [t]: {
          "&-prefix, &-suffix": {
            display: "flex",
            flex: "none",
            alignItems: "center",
            pointerEvents: "none"
          },
          "&-prefix": {
            marginInlineEnd: r
          },
          "&-suffix": {
            position: "absolute",
            insetBlockStart: 0,
            insetInlineEnd: 0,
            zIndex: 1,
            height: "100%",
            marginInlineEnd: n,
            marginInlineStart: r
          }
        }
      })
    }
  },
  de = b("InputNumber", (e => {
    const t = m(e);
    return [se(t), ue(t), $(t)]
  }), (e => ({
    controlWidth: 90,
    handleWidth: e.controlHeightSM - 2 * e.lineWidth,
    handleFontSize: e.fontSize / 2,
    handleVisible: "auto"
  })));
var pe = function(e, t) {
  var n = {};
  for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
  }
  return n
};
const ce = le(),
  ve = e({
    compatConfig: {
      MODE: 3
    },
    name: "AInputNumber",
    inheritAttrs: !1,
    props: d(d({}, ce), {
      size: f(),
      bordered: v(!0),
      placeholder: String,
      name: String,
      id: String,
      type: String,
      addonBefore: W.any,
      addonAfter: W.any,
      prefix: W.any,
      "onUpdate:value": ce.onChange,
      valueModifiers: Object,
      status: f()
    }),
    slots: Object,
    setup(e, t) {
      let {
        emit: n,
        expose: r,
        attrs: o,
        slots: u
      } = t;
      var v;
      const g = O(),
        f = R.useInject(),
        h = p((() => A(f.status, e.status))),
        {
          prefixCls: b,
          size: m,
          direction: $,
          disabled: S
        } = D("input-number", e),
        {
          compactSize: N,
          compactItemClassnames: y
        } = k(b, $),
        w = z(),
        x = p((() => {
          var e;
          return null !== (e = S.value) && void 0 !== e ? e : w.value
        })),
        [I, E] = de(b),
        M = p((() => N.value || m.value)),
        C = s(null !== (v = e.value) && void 0 !== v ? v : e.defaultValue),
        W = s(!1);
      c((() => e.value), (() => {
        C.value = e.value
      }));
      const H = s(null),
        q = () => {
          var e;
          null === (e = H.value) || void 0 === e || e.focus()
        };
      r({
        focus: q,
        blur: () => {
          var e;
          null === (e = H.value) || void 0 === e || e.blur()
        }
      });
      const V = t => {
          void 0 === e.value && (C.value = t), n("update:value", t), n("change", t), g.onFieldChange()
        },
        L = e => {
          W.value = !1, n("blur", e), g.onFieldBlur()
        },
        U = e => {
          W.value = !0, n("focus", e)
        };
      return () => {
        var t, n, r, s;
        const {
          hasFeedback: p,
          isFormItemInput: c,
          feedbackIcon: v
        } = f, m = null !== (t = e.id) && void 0 !== t ? t : g.id.value, S = d(d(d({}, o), e), {
          id: m,
          disabled: x.value
        }), {
          class: N,
          bordered: w,
          readonly: O,
          style: R,
          addonBefore: A = (null === (n = u.addonBefore) || void 0 === n ? void 0 : n.call(u)),
          addonAfter: D = (null === (r = u.addonAfter) || void 0 === r ? void 0 : r.call(u)),
          prefix: k = (null === (s = u.prefix) || void 0 === s ? void 0 : s.call(u)),
          valueModifiers: z = {}
        } = S, X = pe(S, ["class", "bordered", "readonly", "style", "addonBefore", "addonAfter", "prefix", "valueModifiers"]), K = b.value, Q = a({
          [`${K}-lg`]: "large" === M.value,
          [`${K}-sm`]: "small" === M.value,
          [`${K}-rtl`]: "rtl" === $.value,
          [`${K}-readonly`]: O,
          [`${K}-borderless`]: !w,
          [`${K}-in-form-item`]: c
        }, B(K, h.value), N, y.value, E.value);
        let Y = l(ie, i(i({}, F(X, ["size", "defaultValue"])), {}, {
          ref: H,
          lazy: !!z.lazy,
          value: C.value,
          class: Q,
          prefixCls: K,
          readonly: O,
          onChange: V,
          onBlur: L,
          onFocus: U
        }), {
          upHandler: u.upIcon ? () => l("span", {
            class: `${K}-handler-up-inner`
          }, [u.upIcon()]) : () => l(G, {
            class: `${K}-handler-up-inner`
          }, null),
          downHandler: u.downIcon ? () => l("span", {
            class: `${K}-handler-down-inner`
          }, [u.downIcon()]) : () => l(T, {
            class: `${K}-handler-down-inner`
          }, null)
        });
        const J = oe(A) || oe(D),
          Z = oe(k);
        if (Z || p) {
          const e = a(`${K}-affix-wrapper`, B(`${K}-affix-wrapper`, h.value, p), {
            [`${K}-affix-wrapper-focused`]: W.value,
            [`${K}-affix-wrapper-disabled`]: x.value,
            [`${K}-affix-wrapper-sm`]: "small" === M.value,
            [`${K}-affix-wrapper-lg`]: "large" === M.value,
            [`${K}-affix-wrapper-rtl`]: "rtl" === $.value,
            [`${K}-affix-wrapper-readonly`]: O,
            [`${K}-affix-wrapper-borderless`]: !w,
            [`${N}`]: !J && N
          }, E.value);
          Y = l("div", {
            class: e,
            style: R,
            onClick: q
          }, [Z && l("span", {
            class: `${K}-prefix`
          }, [k]), Y, p && l("span", {
            class: `${K}-suffix`
          }, [v])])
        }
        if (J) {
          const e = `${K}-group`,
            t = `${e}-addon`,
            n = A ? l("div", {
              class: t
            }, [A]) : null,
            r = D ? l("div", {
              class: t
            }, [D]) : null,
            i = a(`${K}-wrapper`, e, {
              [`${e}-rtl`]: "rtl" === $.value
            }, E.value),
            o = a(`${K}-group-wrapper`, {
              [`${K}-group-wrapper-sm`]: "small" === M.value,
              [`${K}-group-wrapper-lg`]: "large" === M.value,
              [`${K}-group-wrapper-rtl`]: "rtl" === $.value
            }, B(`${b}-group-wrapper`, h.value, p), N, E.value);
          Y = l("div", {
            class: o,
            style: R
          }, [l("div", {
            class: i
          }, [n && l(j, null, {
            default: () => [l(P, null, {
              default: () => [n]
            })]
          }), Y, r && l(j, null, {
            default: () => [l(P, null, {
              default: () => [r]
            })]
          })])])
        }
        return I(_(Y, {
          style: R
        }))
      }
    }
  }),
  ge = d(ve, {
    install: e => (e.component(ve.name, ve), e)
  });
export {
  ge as _
};
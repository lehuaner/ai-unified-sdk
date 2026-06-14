import {
  ad as e,
  a6 as o,
  a8 as n,
  g as t,
  r as i,
  Y as l,
  af as a,
  ac as r,
  hO as s,
  eA as u,
  ez as c,
  T as d,
  go as p,
  fa as m,
  s as g,
  w as v,
  E as f,
  j as h,
  hM as b,
  an as y,
  hP as S,
  a1 as w,
  cq as $,
  I as x,
  cZ as C,
  bn as I,
  bp as F,
  bX as T,
  h0 as E,
  f9 as P,
  hQ as R,
  f7 as D,
  cn as O,
  e0 as B,
  d8 as z,
  dW as M,
  he as k,
  hR as A,
  bU as H,
  hS as N,
  hT as V,
  hU as W,
  hV as L,
  gA as K,
  bR as j,
  gj as X,
  bQ as _,
  gb as G
} from "./DqA9KkXm.js";
import {
  i as Y
} from "./VPrdNIIw.js";
import {
  C as U
} from "./WjHo6wh-.js";

function Q(e, o) {
  const {
    key: n
  } = e;
  let t;
  return "value" in e && ({
    value: t
  } = e), null != n ? n : void 0 !== t ? t : `rc-index-key-${o}`
}

function q(e, o) {
  const {
    label: n,
    value: t,
    options: i
  } = e || {};
  return {
    label: n || (o ? "children" : "label"),
    value: t || "value",
    options: i || "options"
  }
}

function Z(e) {
  let {
    fieldNames: o,
    childrenAsData: n
  } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  const t = [],
    {
      label: i,
      value: l,
      options: a
    } = q(o, !1);
  return function e(o, r) {
    o.forEach((o => {
      const s = o[i];
      if (r || !(a in o)) {
        const e = o[l];
        t.push({
          key: Q(o, t.length),
          groupOption: r,
          data: o,
          label: s,
          value: e
        })
      } else {
        let i = s;
        void 0 === i && n && (i = o.label), t.push({
          key: Q(o, t.length),
          group: !0,
          data: o,
          label: i
        }), e(o[a], !0)
      }
    }))
  }(e, !1), t
}

function J(o) {
  const n = e({}, o);
  return "props" in n || Object.defineProperty(n, "props", {
    get: () => n
  }), n
}
var ee = function(e, o) {
  var n = {};
  for (var t in e) Object.prototype.hasOwnProperty.call(e, t) && o.indexOf(t) < 0 && (n[t] = e[t]);
  if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
    var i = 0;
    for (t = Object.getOwnPropertySymbols(e); i < t.length; i++) o.indexOf(t[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, t[i]) && (n[t[i]] = e[t[i]])
  }
  return n
};
const oe = o({
    name: "SelectTrigger",
    inheritAttrs: !1,
    props: {
      dropdownAlign: Object,
      visible: {
        type: Boolean,
        default: void 0
      },
      disabled: {
        type: Boolean,
        default: void 0
      },
      dropdownClassName: String,
      dropdownStyle: n.object,
      placement: String,
      empty: {
        type: Boolean,
        default: void 0
      },
      prefixCls: String,
      popupClassName: String,
      animation: String,
      transitionName: String,
      getPopupContainer: Function,
      dropdownRender: Function,
      containerWidth: Number,
      dropdownMatchSelectWidth: n.oneOfType([Number, Boolean]).def(!0),
      popupElement: n.any,
      direction: String,
      getTriggerDOMNode: Function,
      onPopupVisibleChange: Function,
      onPopupMouseEnter: Function,
      onPopupFocusin: Function,
      onPopupFocusout: Function
    },
    setup(o, n) {
      let {
        slots: u,
        attrs: c,
        expose: d
      } = n;
      const p = t((() => {
          const {
            dropdownMatchSelectWidth: e
          } = o;
          return (e => {
            const o = !0 === e ? 0 : 1;
            return {
              bottomLeft: {
                points: ["tl", "bl"],
                offset: [0, 4],
                overflow: {
                  adjustX: o,
                  adjustY: 1
                }
              },
              bottomRight: {
                points: ["tr", "br"],
                offset: [0, 4],
                overflow: {
                  adjustX: o,
                  adjustY: 1
                }
              },
              topLeft: {
                points: ["bl", "tl"],
                offset: [0, -4],
                overflow: {
                  adjustX: o,
                  adjustY: 1
                }
              },
              topRight: {
                points: ["br", "tr"],
                offset: [0, -4],
                overflow: {
                  adjustX: o,
                  adjustY: 1
                }
              }
            }
          })(e)
        })),
        m = i();
      return d({
        getPopupElement: () => m.value
      }), () => {
        const n = e(e({}, o), c),
          {
            empty: t = !1
          } = n,
          i = ee(n, ["empty"]),
          {
            visible: d,
            dropdownAlign: g,
            prefixCls: v,
            popupElement: f,
            dropdownClassName: h,
            dropdownStyle: b,
            direction: y = "ltr",
            placement: S,
            dropdownMatchSelectWidth: w,
            containerWidth: $,
            dropdownRender: x,
            animation: C,
            transitionName: I,
            getPopupContainer: F,
            getTriggerDOMNode: T,
            onPopupVisibleChange: E,
            onPopupMouseEnter: P,
            onPopupFocusin: R,
            onPopupFocusout: D
          } = i,
          O = `${v}-dropdown`;
        let B = f;
        x && (B = x({
          menuNode: f,
          props: o
        }));
        const z = C ? `${O}-${C}` : I,
          M = e({
            minWidth: `${$}px`
          }, b);
        return "number" == typeof w ? M.width = `${w}px` : w && (M.width = `${$}px`), l(s, a(a({}, o), {}, {
          showAction: E ? ["click"] : [],
          hideAction: E ? ["click"] : [],
          popupPlacement: S || ("rtl" === y ? "bottomRight" : "bottomLeft"),
          builtinPlacements: p.value,
          prefixCls: O,
          popupTransitionName: z,
          popupAlign: g,
          popupVisible: d,
          getPopupContainer: F,
          popupClassName: r(h, {
            [`${O}-empty`]: t
          }),
          popupStyle: M,
          getTriggerDOMNode: T,
          onPopupVisibleChange: E
        }), {
          default: u.default,
          popup: () => l("div", {
            ref: m,
            onMouseenter: P,
            onFocusin: R,
            onFocusout: D
          }, [B])
        })
      }
    }
  }),
  ne = (e, o) => {
    let {
      slots: n
    } = o;
    var t;
    const {
      class: i,
      customizeIcon: a,
      customizeIconProps: r,
      onMousedown: s,
      onClick: d
    } = e;
    let p;
    return p = "function" == typeof a ? a(r) : c(a) ? u(a) : a, l("span", {
      class: i,
      onMousedown: e => {
        e.preventDefault(), s && s(e)
      },
      style: {
        userSelect: "none",
        WebkitUserSelect: "none"
      },
      unselectable: "on",
      onClick: d,
      "aria-hidden": !0
    }, [void 0 !== p ? p : l("span", {
      class: i.split(/\s+/).map((e => `${e}-icon`))
    }, [null === (t = n.default) || void 0 === t ? void 0 : t.call(n)])])
  };
ne.inheritAttrs = !1, ne.displayName = "TransBtn", ne.props = {
  class: String,
  customizeIcon: n.any,
  customizeIconProps: n.any,
  onMousedown: Function,
  onClick: Function
};
const te = o({
    compatConfig: {
      MODE: 3
    },
    name: "SelectInput",
    inheritAttrs: !1,
    props: {
      inputRef: n.any,
      prefixCls: String,
      id: String,
      inputElement: n.VueNode,
      disabled: {
        type: Boolean,
        default: void 0
      },
      autofocus: {
        type: Boolean,
        default: void 0
      },
      autocomplete: String,
      editable: {
        type: Boolean,
        default: void 0
      },
      activeDescendantId: String,
      value: String,
      open: {
        type: Boolean,
        default: void 0
      },
      tabindex: n.oneOfType([n.number, n.string]),
      attrs: n.object,
      onKeydown: {
        type: Function
      },
      onMousedown: {
        type: Function
      },
      onChange: {
        type: Function
      },
      onPaste: {
        type: Function
      },
      onCompositionstart: {
        type: Function
      },
      onCompositionend: {
        type: Function
      },
      onFocus: {
        type: Function
      },
      onBlur: {
        type: Function
      }
    },
    setup(o) {
      let n = null;
      const t = d("VCSelectContainerEvent");
      return () => {
        var i;
        const {
          prefixCls: a,
          id: s,
          inputElement: u,
          disabled: c,
          tabindex: d,
          autofocus: g,
          autocomplete: v,
          editable: f,
          activeDescendantId: h,
          value: b,
          onKeydown: y,
          onMousedown: S,
          onChange: w,
          onPaste: $,
          onCompositionstart: x,
          onCompositionend: C,
          onFocus: I,
          onBlur: F,
          open: T,
          inputRef: E,
          attrs: P
        } = o;
        let R = u || l(p, null, null);
        const D = R.props || {},
          {
            onKeydown: O,
            onInput: B,
            onFocus: z,
            onBlur: M,
            onMousedown: k,
            onCompositionstart: A,
            onCompositionend: H,
            style: N
          } = D;
        return R = m(R, e(e(e(e(e({
          type: "search"
        }, D), {
          id: s,
          ref: E,
          disabled: c,
          tabindex: d,
          lazy: !1,
          autocomplete: v || "off",
          autofocus: g,
          class: r(`${a}-selection-search-input`, null === (i = null == R ? void 0 : R.props) || void 0 === i ? void 0 : i.class),
          role: "combobox",
          "aria-expanded": T,
          "aria-haspopup": "listbox",
          "aria-owns": `${s}_list`,
          "aria-autocomplete": "list",
          "aria-controls": `${s}_list`,
          "aria-activedescendant": h
        }), P), {
          value: f ? b : "",
          readonly: !f,
          unselectable: f ? null : "on",
          style: e(e({}, N), {
            opacity: f ? null : 0
          }),
          onKeydown: e => {
            y(e), O && O(e)
          },
          onMousedown: e => {
            S(e), k && k(e)
          },
          onInput: e => {
            w(e), B && B(e)
          },
          onCompositionstart(e) {
            x(e), A && A(e)
          },
          onCompositionend(e) {
            C(e), H && H(e)
          },
          onPaste: $,
          onFocus: function() {
            clearTimeout(n), z && z(arguments.length <= 0 ? void 0 : arguments[0]), I && I(arguments.length <= 0 ? void 0 : arguments[0]), null == t || t.focus(arguments.length <= 0 ? void 0 : arguments[0])
          },
          onBlur: function() {
            for (var e = arguments.length, o = new Array(e), i = 0; i < e; i++) o[i] = arguments[i];
            n = setTimeout((() => {
              M && M(o[0]), F && F(o[0]), null == t || t.blur(o[0])
            }), 100)
          }
        }), "textarea" === R.type ? {} : {
          type: "search"
        }), !0, !0), R
      }
    }
  }),
  ie = Symbol("TreeSelectLegacyContextPropsKey");

function le() {
  return d(ie, {})
}
const ae = {
    id: String,
    prefixCls: String,
    values: n.array,
    open: {
      type: Boolean,
      default: void 0
    },
    searchValue: String,
    inputRef: n.any,
    placeholder: n.any,
    disabled: {
      type: Boolean,
      default: void 0
    },
    mode: String,
    showSearch: {
      type: Boolean,
      default: void 0
    },
    autofocus: {
      type: Boolean,
      default: void 0
    },
    autocomplete: String,
    activeDescendantId: String,
    tabindex: n.oneOfType([n.number, n.string]),
    compositionStatus: Boolean,
    removeIcon: n.any,
    choiceTransitionName: String,
    maxTagCount: n.oneOfType([n.number, n.string]),
    maxTagTextLength: Number,
    maxTagPlaceholder: n.any.def((() => e => `+ ${e.length} ...`)),
    tagRender: Function,
    onToggleOpen: {
      type: Function
    },
    onRemove: Function,
    onInputChange: Function,
    onInputPaste: Function,
    onInputKeyDown: Function,
    onInputMouseDown: Function,
    onInputCompositionStart: Function,
    onInputCompositionEnd: Function
  },
  re = e => {
    e.preventDefault(), e.stopPropagation()
  },
  se = o({
    name: "MultipleSelectSelector",
    inheritAttrs: !1,
    props: ae,
    setup(e) {
      const o = g(),
        n = g(0),
        a = g(!1),
        s = le(),
        u = t((() => `${e.prefixCls}-selection`)),
        c = t((() => e.open || "tags" === e.mode ? e.searchValue : "")),
        d = t((() => "tags" === e.mode || e.showSearch && (e.open || a.value))),
        p = i("");

      function m(o, n, t, i, a) {
        return l("span", {
          class: r(`${u.value}-item`, {
            [`${u.value}-item-disabled`]: t
          }),
          title: "string" == typeof o || "number" == typeof o ? o.toString() : void 0
        }, [l("span", {
          class: `${u.value}-item-content`
        }, [n]), i && l(ne, {
          class: `${u.value}-item-remove`,
          onMousedown: re,
          onClick: a,
          customizeIcon: e.removeIcon
        }, {
          default: () => [y("×")]
        })])
      }

      function $(o) {
        const {
          disabled: n,
          label: t,
          value: i,
          option: a
        } = o, r = !e.disabled && !n;
        let u = t;
        if ("number" == typeof e.maxTagTextLength && ("string" == typeof t || "number" == typeof t)) {
          const o = String(u);
          o.length > e.maxTagTextLength && (u = `${o.slice(0,e.maxTagTextLength)}...`)
        }
        const c = n => {
          var t;
          n && n.stopPropagation(), null === (t = e.onRemove) || void 0 === t || t.call(e, o)
        };
        return "function" == typeof e.tagRender ? function(o, n, t, i, a, r) {
          var u;
          let c = r;
          return s.keyEntities && (c = (null === (u = s.keyEntities[o]) || void 0 === u ? void 0 : u.node) || {}), l("span", {
            key: o,
            onMousedown: o => {
              re(o), e.onToggleOpen(!open)
            }
          }, [e.tagRender({
            label: n,
            value: o,
            disabled: t,
            closable: i,
            onClose: a,
            option: c
          })])
        }(i, u, n, r, c, a) : m(t, u, n, r, c)
      }

      function x(o) {
        const {
          maxTagPlaceholder: n = e => `+ ${e.length} ...`
        } = e, t = "function" == typeof n ? n(o) : n;
        return m(t, t, !1)
      }
      v((() => {
        p.value = c.value
      })), f((() => {
        h(p, (() => {
          n.value = o.value.scrollWidth
        }), {
          flush: "post",
          immediate: !0
        })
      }));
      const C = o => {
        const n = o.target.composing;
        p.value = o.target.value, n || e.onInputChange(o)
      };
      return () => {
        const {
          id: t,
          prefixCls: i,
          values: r,
          open: s,
          inputRef: m,
          placeholder: g,
          disabled: v,
          autofocus: f,
          autocomplete: h,
          activeDescendantId: I,
          tabindex: F,
          compositionStatus: T,
          onInputPaste: E,
          onInputKeyDown: P,
          onInputMouseDown: R,
          onInputCompositionStart: D,
          onInputCompositionEnd: O
        } = e, B = l("div", {
          class: `${u.value}-search`,
          style: {
            width: n.value + "px"
          },
          key: "input"
        }, [l(te, {
          inputRef: m,
          open: s,
          prefixCls: i,
          id: t,
          inputElement: null,
          disabled: v,
          autofocus: f,
          autocomplete: h,
          editable: d.value,
          activeDescendantId: I,
          value: p.value,
          onKeydown: P,
          onMousedown: R,
          onChange: C,
          onPaste: E,
          onCompositionstart: D,
          onCompositionend: O,
          tabindex: F,
          attrs: b(e, !0),
          onFocus: () => a.value = !0,
          onBlur: () => a.value = !1
        }, null), l("span", {
          ref: o,
          class: `${u.value}-search-mirror`,
          "aria-hidden": !0
        }, [p.value, y(" ")])]), z = l(S, {
          prefixCls: `${u.value}-overflow`,
          data: r,
          renderItem: $,
          renderRest: x,
          suffix: B,
          itemKey: "key",
          maxCount: e.maxTagCount,
          key: "overflow"
        }, null);
        return l(w, null, [z, !r.length && !c.value && !T && l("span", {
          class: `${u.value}-placeholder`
        }, [g])])
      }
    }
  }),
  ue = {
    inputElement: n.any,
    id: String,
    prefixCls: String,
    values: n.array,
    open: {
      type: Boolean,
      default: void 0
    },
    searchValue: String,
    inputRef: n.any,
    placeholder: n.any,
    compositionStatus: {
      type: Boolean,
      default: void 0
    },
    disabled: {
      type: Boolean,
      default: void 0
    },
    mode: String,
    showSearch: {
      type: Boolean,
      default: void 0
    },
    autofocus: {
      type: Boolean,
      default: void 0
    },
    autocomplete: String,
    activeDescendantId: String,
    tabindex: n.oneOfType([n.number, n.string]),
    activeValue: String,
    backfill: {
      type: Boolean,
      default: void 0
    },
    optionLabelRender: Function,
    onInputChange: Function,
    onInputPaste: Function,
    onInputKeyDown: Function,
    onInputMouseDown: Function,
    onInputCompositionStart: Function,
    onInputCompositionEnd: Function
  },
  ce = o({
    name: "SingleSelector",
    setup(e) {
      const o = g(!1),
        n = t((() => "combobox" === e.mode)),
        i = t((() => n.value || e.showSearch)),
        a = t((() => {
          let t = e.searchValue || "";
          return n.value && e.activeValue && !o.value && (t = e.activeValue), t
        })),
        r = le();
      h([n, () => e.activeValue], (() => {
        n.value && (o.value = !1)
      }), {
        immediate: !0
      });
      const s = t((() => !("combobox" !== e.mode && !e.open && !e.showSearch) && (!!a.value || e.compositionStatus))),
        u = t((() => {
          const o = e.values[0];
          return !o || "string" != typeof o.label && "number" != typeof o.label ? void 0 : o.label.toString()
        })),
        c = () => {
          if (e.values[0]) return null;
          const o = s.value ? {
            visibility: "hidden"
          } : void 0;
          return l("span", {
            class: `${e.prefixCls}-selection-placeholder`,
            style: o
          }, [e.placeholder])
        },
        d = n => {
          n.target.composing || (o.value = !0, e.onInputChange(n))
        };
      return () => {
        var o, t, p, m;
        const {
          inputElement: g,
          prefixCls: v,
          id: f,
          values: h,
          inputRef: y,
          disabled: S,
          autofocus: $,
          autocomplete: x,
          activeDescendantId: C,
          open: I,
          tabindex: F,
          optionLabelRender: T,
          onInputKeyDown: E,
          onInputMouseDown: P,
          onInputPaste: R,
          onInputCompositionStart: D,
          onInputCompositionEnd: O
        } = e, B = h[0];
        let z = null;
        if (B && r.customSlots) {
          const e = null !== (o = B.key) && void 0 !== o ? o : B.value,
            n = (null === (t = r.keyEntities[e]) || void 0 === t ? void 0 : t.node) || {};
          z = r.customSlots[null === (p = n.slots) || void 0 === p ? void 0 : p.title] || r.customSlots.title || B.label, "function" == typeof z && (z = z(n))
        } else z = T && B ? T(B.option) : null == B ? void 0 : B.label;
        return l(w, null, [l("span", {
          class: `${v}-selection-search`
        }, [l(te, {
          inputRef: y,
          prefixCls: v,
          id: f,
          open: I,
          inputElement: g,
          disabled: S,
          autofocus: $,
          autocomplete: x,
          editable: i.value,
          activeDescendantId: C,
          value: a.value,
          onKeydown: E,
          onMousedown: P,
          onChange: d,
          onPaste: R,
          onCompositionstart: D,
          onCompositionend: O,
          tabindex: F,
          attrs: b(e, !0)
        }, null)]), !n.value && B && !s.value && l("span", {
          class: `${v}-selection-item`,
          title: u.value
        }, [l(w, {
          key: null !== (m = B.key) && void 0 !== m ? m : B.value
        }, [z])]), c()])
      }
    }
  });

function de() {
  let e, o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 250,
    n = null;
  return x((() => {
    clearTimeout(e)
  })), [() => n, function(t) {
    (t || null === n) && (n = t), clearTimeout(e), e = setTimeout((() => {
      n = null
    }), o)
  }]
}

function pe() {
  const e = o => {
    e.current = o
  };
  return e
}
ce.props = ue, ce.inheritAttrs = !1;
const me = o({
  name: "Selector",
  inheritAttrs: !1,
  props: {
    id: String,
    prefixCls: String,
    showSearch: {
      type: Boolean,
      default: void 0
    },
    open: {
      type: Boolean,
      default: void 0
    },
    values: n.array,
    multiple: {
      type: Boolean,
      default: void 0
    },
    mode: String,
    searchValue: String,
    activeValue: String,
    inputElement: n.any,
    autofocus: {
      type: Boolean,
      default: void 0
    },
    activeDescendantId: String,
    tabindex: n.oneOfType([n.number, n.string]),
    disabled: {
      type: Boolean,
      default: void 0
    },
    placeholder: n.any,
    removeIcon: n.any,
    maxTagCount: n.oneOfType([n.number, n.string]),
    maxTagTextLength: Number,
    maxTagPlaceholder: n.any,
    tagRender: Function,
    optionLabelRender: Function,
    tokenWithEnter: {
      type: Boolean,
      default: void 0
    },
    choiceTransitionName: String,
    onToggleOpen: {
      type: Function
    },
    onSearch: Function,
    onSearchSubmit: Function,
    onRemove: Function,
    onInputKeyDown: {
      type: Function
    },
    domRef: Function
  },
  setup(e, o) {
    let {
      expose: n
    } = o;
    const t = pe(),
      r = i(!1),
      [s, u] = de(0),
      c = o => {
        const {
          which: n
        } = o;
        var t;
        n !== $.UP && n !== $.DOWN || o.preventDefault(), e.onInputKeyDown && e.onInputKeyDown(o), n !== $.ENTER || "tags" !== e.mode || r.value || e.open || e.onSearchSubmit(o.target.value), t = n, [$.ESC, $.SHIFT, $.BACKSPACE, $.TAB, $.WIN_KEY, $.ALT, $.META, $.WIN_KEY_RIGHT, $.CTRL, $.SEMICOLON, $.EQUALS, $.CAPS_LOCK, $.CONTEXT_MENU, $.F1, $.F2, $.F3, $.F4, $.F5, $.F6, $.F7, $.F8, $.F9, $.F10, $.F11, $.F12].includes(t) || e.onToggleOpen(!0)
      },
      d = () => {
        u(!0)
      };
    let p = null;
    const m = o => {
        !1 !== e.onSearch(o, !0, r.value) && e.onToggleOpen(!0)
      },
      g = () => {
        r.value = !0
      },
      v = o => {
        r.value = !1, "combobox" !== e.mode && m(o.target.value)
      },
      f = o => {
        let {
          target: {
            value: n
          }
        } = o;
        if (e.tokenWithEnter && p && /[\r\n]/.test(p)) {
          const e = p.replace(/[\r\n]+$/, "").replace(/\r\n/g, " ").replace(/[\r\n]/g, " ");
          n = n.replace(e, p)
        }
        p = null, m(n)
      },
      h = e => {
        const {
          clipboardData: o
        } = e, n = o.getData("text");
        p = n
      },
      b = e => {
        let {
          target: o
        } = e;
        if (o !== t.current) {
          void 0 !== document.body.style.msTouchAction ? setTimeout((() => {
            t.current.focus()
          })) : t.current.focus()
        }
      },
      y = o => {
        const n = s();
        o.target === t.current || n || o.preventDefault(), ("combobox" === e.mode || e.showSearch && n) && e.open || (e.open && e.onSearch("", !0, !1), e.onToggleOpen())
      };
    return n({
      focus: () => {
        t.current.focus()
      },
      blur: () => {
        t.current.blur()
      }
    }), () => {
      const {
        prefixCls: o,
        domRef: n,
        mode: i
      } = e, s = {
        inputRef: t,
        onInputKeyDown: c,
        onInputMouseDown: d,
        onInputChange: f,
        onInputPaste: h,
        compositionStatus: r.value,
        onInputCompositionStart: g,
        onInputCompositionEnd: v
      }, u = l("multiple" === i || "tags" === i ? se : ce, a(a({}, e), s), null);
      return l("div", {
        ref: n,
        class: `${o}-selector`,
        onClick: b,
        onMousedown: y
      }, [u])
    }
  }
});
const ge = Symbol("BaseSelectContextKey");

function ve() {
  return d(ge, {})
}

function fe(e) {
  if (!I(e)) return F(e);
  const o = new Proxy({}, {
    get: (o, n, t) => Reflect.get(e.value, n, t),
    set: (o, n, t) => (e.value[n] = t, !0),
    deleteProperty: (o, n) => Reflect.deleteProperty(e.value, n),
    has: (o, n) => Reflect.has(e.value, n),
    ownKeys: () => Object.keys(e.value),
    getOwnPropertyDescriptor: () => ({
      enumerable: !0,
      configurable: !0
    })
  });
  return F(o)
}
var he = function(e, o) {
  var n = {};
  for (var t in e) Object.prototype.hasOwnProperty.call(e, t) && o.indexOf(t) < 0 && (n[t] = e[t]);
  if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
    var i = 0;
    for (t = Object.getOwnPropertySymbols(e); i < t.length; i++) o.indexOf(t[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, t[i]) && (n[t[i]] = e[t[i]])
  }
  return n
};
const be = ["value", "onChange", "removeIcon", "placeholder", "autofocus", "maxTagCount", "maxTagTextLength", "maxTagPlaceholder", "choiceTransitionName", "onInputKeyDown", "onPopupScroll", "tabindex", "OptionList", "notFoundContent"],
  ye = () => ({
    showSearch: {
      type: Boolean,
      default: void 0
    },
    tagRender: {
      type: Function
    },
    optionLabelRender: {
      type: Function
    },
    direction: {
      type: String
    },
    tabindex: Number,
    autofocus: Boolean,
    notFoundContent: n.any,
    placeholder: n.any,
    onClear: Function,
    choiceTransitionName: String,
    mode: String,
    disabled: {
      type: Boolean,
      default: void 0
    },
    loading: {
      type: Boolean,
      default: void 0
    },
    open: {
      type: Boolean,
      default: void 0
    },
    defaultOpen: {
      type: Boolean,
      default: void 0
    },
    onDropdownVisibleChange: {
      type: Function
    },
    getInputElement: {
      type: Function
    },
    getRawInputElement: {
      type: Function
    },
    maxTagTextLength: Number,
    maxTagCount: {
      type: [String, Number]
    },
    maxTagPlaceholder: n.any,
    tokenSeparators: {
      type: Array
    },
    allowClear: {
      type: Boolean,
      default: void 0
    },
    showArrow: {
      type: Boolean,
      default: void 0
    },
    inputIcon: n.any,
    clearIcon: n.any,
    removeIcon: n.any,
    animation: String,
    transitionName: String,
    dropdownStyle: {
      type: Object
    },
    dropdownClassName: String,
    dropdownMatchSelectWidth: {
      type: [Boolean, Number],
      default: void 0
    },
    dropdownRender: {
      type: Function
    },
    dropdownAlign: Object,
    placement: {
      type: String
    },
    getPopupContainer: {
      type: Function
    },
    showAction: {
      type: Array
    },
    onBlur: {
      type: Function
    },
    onFocus: {
      type: Function
    },
    onKeyup: Function,
    onKeydown: Function,
    onMousedown: Function,
    onPopupScroll: Function,
    onInputKeyDown: Function,
    onMouseenter: Function,
    onMouseleave: Function,
    onClick: Function
  });

function Se(e) {
  return "tags" === e || "multiple" === e
}
const we = o({
  compatConfig: {
    MODE: 3
  },
  name: "BaseSelect",
  inheritAttrs: !1,
  props: T(e(e({}, {
    prefixCls: String,
    id: String,
    omitDomProps: Array,
    displayValues: Array,
    onDisplayValuesChange: Function,
    activeValue: String,
    activeDescendantId: String,
    onActiveValueChange: Function,
    searchValue: String,
    onSearch: Function,
    onSearchSplit: Function,
    maxLength: Number,
    OptionList: n.any,
    emptyOptions: Boolean
  }), ye()), {
    showAction: [],
    notFoundContent: "Not Found"
  }),
  setup(o, n) {
    let {
      attrs: s,
      expose: u,
      slots: c
    } = n;
    const d = t((() => Se(o.mode))),
      p = t((() => void 0 !== o.showSearch ? o.showSearch : d.value || "combobox" === o.mode)),
      b = g(!1);
    f((() => {
      b.value = Y()
    }));
    const S = le(),
      w = g(null),
      I = pe(),
      F = g(null),
      T = g(null),
      R = g(null),
      D = i(!1),
      [O, B, z] = function() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
        const o = g(!1);
        let n;
        const t = () => {
          clearTimeout(n)
        };
        return f((() => {
          t()
        })), [o, (i, l) => {
          t(), n = setTimeout((() => {
            o.value = i, l && l()
          }), e)
        }, t]
      }();
    u({
      focus: () => {
        var e;
        null === (e = T.value) || void 0 === e || e.focus()
      },
      blur: () => {
        var e;
        null === (e = T.value) || void 0 === e || e.blur()
      },
      scrollTo: e => {
        var o;
        return null === (o = R.value) || void 0 === o ? void 0 : o.scrollTo(e)
      }
    });
    const M = t((() => {
        var e;
        if ("combobox" !== o.mode) return o.searchValue;
        const n = null === (e = o.displayValues[0]) || void 0 === e ? void 0 : e.value;
        return "string" == typeof n || "number" == typeof n ? String(n) : ""
      })),
      k = void 0 !== o.open ? o.open : o.defaultOpen,
      A = g(k),
      H = g(k),
      N = e => {
        A.value = void 0 !== o.open ? o.open : e, H.value = A.value
      };
    h((() => o.open), (() => {
      N(o.open)
    }));
    const V = t((() => !o.notFoundContent && o.emptyOptions));
    v((() => {
      H.value = A.value, (o.disabled || V.value && H.value && "combobox" === o.mode) && (H.value = !1)
    }));
    const W = t((() => !V.value && H.value)),
      L = e => {
        const n = void 0 !== e ? e : !H.value;
        H.value === n || o.disabled || (N(n), o.onDropdownVisibleChange && o.onDropdownVisibleChange(n))
      },
      K = t((() => (o.tokenSeparators || []).some((e => ["\n", "\r\n"].includes(e))))),
      j = (e, n, t) => {
        var i, l;
        let a = !0,
          r = e;
        null === (i = o.onActiveValueChange) || void 0 === i || i.call(o, null);
        const s = t ? null : function(e, o) {
          if (!o || !o.length) return null;
          let n = !1;
          const t = function e(o, t) {
            let [i, ...l] = t;
            if (!i) return [o];
            const a = o.split(i);
            return n = n || a.length > 1, a.reduce(((o, n) => [...o, ...e(n, l)]), []).filter((e => e))
          }(e, o);
          return n ? t : null
        }(e, o.tokenSeparators);
        return "combobox" !== o.mode && s && (r = "", null === (l = o.onSearchSplit) || void 0 === l || l.call(o, s), L(!1), a = !1), o.onSearch && M.value !== r && o.onSearch(r, {
          source: n ? "typing" : "effect"
        }), a
      },
      X = e => {
        var n;
        e && e.trim() && (null === (n = o.onSearch) || void 0 === n || n.call(o, e, {
          source: "submit"
        }))
      };
    h(H, (() => {
      H.value || d.value || "combobox" === o.mode || j("", !1, !1)
    }), {
      immediate: !0,
      flush: "post"
    }), h((() => o.disabled), (() => {
      A.value && o.disabled && N(!1), o.disabled && !D.value && B(!1)
    }), {
      immediate: !0
    });
    const [_, G] = de(), U = function(e) {
      var n;
      const t = _(),
        {
          which: i
        } = e;
      if (i === $.ENTER && ("combobox" !== o.mode && e.preventDefault(), H.value || L(!0)), G(!!M.value), i === $.BACKSPACE && !t && d.value && !M.value && o.displayValues.length) {
        const e = [...o.displayValues];
        let n = null;
        for (let o = e.length - 1; o >= 0; o -= 1) {
          const t = e[o];
          if (!t.disabled) {
            e.splice(o, 1), n = t;
            break
          }
        }
        n && o.onDisplayValuesChange(e, {
          type: "remove",
          values: [n]
        })
      }
      for (var l = arguments.length, a = new Array(l > 1 ? l - 1 : 0), r = 1; r < l; r++) a[r - 1] = arguments[r];
      H.value && R.value && R.value.onKeydown(e, ...a), null === (n = o.onKeydown) || void 0 === n || n.call(o, e, ...a)
    }, Q = function(e) {
      for (var n = arguments.length, t = new Array(n > 1 ? n - 1 : 0), i = 1; i < n; i++) t[i - 1] = arguments[i];
      H.value && R.value && R.value.onKeyup(e, ...t), o.onKeyup && o.onKeyup(e, ...t)
    }, q = e => {
      const n = o.displayValues.filter((o => o !== e));
      o.onDisplayValuesChange(n, {
        type: "remove",
        values: [e]
      })
    }, Z = g(!1), J = i(!1), ee = () => {
      J.value = !0
    }, te = () => {
      J.value = !1
    };
    C("VCSelectContainerEvent", {
      focus: function() {
        B(!0), o.disabled || (o.onFocus && !Z.value && o.onFocus(...arguments), o.showAction && o.showAction.includes("focus") && L(!0)), Z.value = !0
      },
      blur: function() {
        if (J.value) return;
        if (D.value = !0, B(!1, (() => {
            Z.value = !1, D.value = !1, L(!1)
          })), o.disabled) return;
        const e = M.value;
        e && ("tags" === o.mode ? o.onSearch(e, {
          source: "submit"
        }) : "multiple" === o.mode && o.onSearch("", {
          source: "blur"
        })), o.onBlur && o.onBlur(...arguments)
      }
    });
    const ie = [];
    f((() => {
      ie.forEach((e => clearTimeout(e))), ie.splice(0, ie.length)
    })), x((() => {
      ie.forEach((e => clearTimeout(e))), ie.splice(0, ie.length)
    }));
    const ae = function(e) {
        var n, t;
        const {
          target: i
        } = e, l = null === (n = F.value) || void 0 === n ? void 0 : n.getPopupElement();
        if (l && l.contains(i)) {
          const e = setTimeout((() => {
            var o;
            const n = ie.indexOf(e); - 1 !== n && ie.splice(n, 1), z(), b.value || l.contains(document.activeElement) || null === (o = T.value) || void 0 === o || o.focus()
          }));
          ie.push(e)
        }
        for (var a = arguments.length, r = new Array(a > 1 ? a - 1 : 0), s = 1; s < a; s++) r[s - 1] = arguments[s];
        null === (t = o.onMousedown) || void 0 === t || t.call(o, e, ...r)
      },
      re = g(null),
      se = () => {};
    return f((() => {
        h(W, (() => {
          var e;
          if (W.value) {
            const o = Math.ceil(null === (e = w.value) || void 0 === e ? void 0 : e.offsetWidth);
            re.value === o || Number.isNaN(o) || (re.value = o)
          }
        }), {
          immediate: !0,
          flush: "post"
        })
      })),
      function(e, o, n) {
        function t(t) {
          var i, l, a;
          let r = t.target;
          r.shadowRoot && t.composed && (r = t.composedPath()[0] || r);
          const s = [null === (i = e[0]) || void 0 === i ? void 0 : i.value, null === (a = null === (l = e[1]) || void 0 === l ? void 0 : l.value) || void 0 === a ? void 0 : a.getPopupElement()];
          o.value && s.every((e => e && !e.contains(r) && e !== r)) && n(!1)
        }
        f((() => {
          window.addEventListener("mousedown", t)
        })), x((() => {
          window.removeEventListener("mousedown", t)
        }))
      }([w, F], W, L),
      function(e) {
        C(ge, e)
      }(fe(e(e({}, E(o)), {
        open: H,
        triggerOpen: W,
        showSearch: p,
        multiple: d,
        toggleOpen: L
      }))), () => {
        const n = e(e({}, o), s),
          {
            prefixCls: t,
            id: i,
            open: u,
            defaultOpen: g,
            mode: v,
            showSearch: f,
            searchValue: h,
            onSearch: b,
            allowClear: $,
            clearIcon: x,
            showArrow: C,
            inputIcon: E,
            disabled: D,
            loading: B,
            getInputElement: z,
            getPopupContainer: k,
            placement: A,
            animation: N,
            transitionName: V,
            dropdownStyle: _,
            dropdownClassName: G,
            dropdownMatchSelectWidth: Y,
            dropdownRender: Z,
            dropdownAlign: J,
            showAction: ie,
            direction: le,
            tokenSeparators: ue,
            tagRender: ce,
            optionLabelRender: de,
            onPopupScroll: pe,
            onDropdownVisibleChange: ge,
            onFocus: ve,
            onBlur: fe,
            onKeyup: ye,
            onKeydown: Se,
            onMousedown: we,
            onClear: $e,
            omitDomProps: xe,
            getRawInputElement: Ce,
            displayValues: Ie,
            onDisplayValuesChange: Fe,
            emptyOptions: Te,
            activeDescendantId: Ee,
            activeValue: Pe,
            OptionList: Re
          } = n,
          De = he(n, ["prefixCls", "id", "open", "defaultOpen", "mode", "showSearch", "searchValue", "onSearch", "allowClear", "clearIcon", "showArrow", "inputIcon", "disabled", "loading", "getInputElement", "getPopupContainer", "placement", "animation", "transitionName", "dropdownStyle", "dropdownClassName", "dropdownMatchSelectWidth", "dropdownRender", "dropdownAlign", "showAction", "direction", "tokenSeparators", "tagRender", "optionLabelRender", "onPopupScroll", "onDropdownVisibleChange", "onFocus", "onBlur", "onKeyup", "onKeydown", "onMousedown", "onClear", "omitDomProps", "getRawInputElement", "displayValues", "onDisplayValuesChange", "emptyOptions", "activeDescendantId", "activeValue", "OptionList"]),
          Oe = "combobox" === v && z && z() || null,
          Be = "function" == typeof Ce && Ce(),
          ze = e({}, De);
        let Me;
        Be && (Me = e => {
          L(e)
        }), be.forEach((e => {
          delete ze[e]
        })), null == xe || xe.forEach((e => {
          delete ze[e]
        }));
        const ke = void 0 !== C ? C : B || !d.value && "combobox" !== v;
        let Ae, He;
        ke && (Ae = l(ne, {
          class: r(`${t}-arrow`, {
            [`${t}-arrow-loading`]: B
          }),
          customizeIcon: E,
          customizeIconProps: {
            loading: B,
            searchValue: M.value,
            open: H.value,
            focused: O.value,
            showSearch: p.value
          }
        }, null));
        const Ne = () => {
          null == $e || $e(), Fe([], {
            type: "clear",
            values: Ie
          }), j("", !1, !1)
        };
        !D && $ && (Ie.length || M.value) && (He = l(ne, {
          class: `${t}-clear`,
          onMousedown: Ne,
          customizeIcon: x
        }, {
          default: () => [y("×")]
        }));
        const Ve = l(Re, {
            ref: R
          }, e(e({}, S.customSlots), {
            option: c.option
          })),
          We = r(t, s.class, {
            [`${t}-focused`]: O.value,
            [`${t}-multiple`]: d.value,
            [`${t}-single`]: !d.value,
            [`${t}-allow-clear`]: $,
            [`${t}-show-arrow`]: ke,
            [`${t}-disabled`]: D,
            [`${t}-loading`]: B,
            [`${t}-open`]: H.value,
            [`${t}-customize-input`]: Oe,
            [`${t}-show-search`]: p.value
          }),
          Le = l(oe, {
            ref: F,
            disabled: D,
            prefixCls: t,
            visible: W.value,
            popupElement: Ve,
            containerWidth: re.value,
            animation: N,
            transitionName: V,
            dropdownStyle: _,
            dropdownClassName: G,
            direction: le,
            dropdownMatchSelectWidth: Y,
            dropdownRender: Z,
            dropdownAlign: J,
            placement: A,
            getPopupContainer: k,
            empty: Te,
            getTriggerDOMNode: () => I.current,
            onPopupVisibleChange: Me,
            onPopupMouseEnter: se,
            onPopupFocusin: ee,
            onPopupFocusout: te
          }, {
            default: () => Be ? P(Be) && m(Be, {
              ref: I
            }, !1, !0) : l(me, a(a({}, o), {}, {
              domRef: I,
              prefixCls: t,
              inputElement: Oe,
              ref: T,
              id: i,
              showSearch: p.value,
              mode: v,
              activeDescendantId: Ee,
              tagRender: ce,
              optionLabelRender: de,
              values: Ie,
              open: H.value,
              onToggleOpen: L,
              activeValue: Pe,
              searchValue: M.value,
              onSearch: j,
              onSearchSubmit: X,
              onRemove: q,
              tokenWithEnter: K.value
            }), null)
          });
        let Ke;
        return Ke = Be ? Le : l("div", a(a({}, ze), {}, {
          class: We,
          ref: w,
          onMousedown: ae,
          onKeydown: U,
          onKeyup: Q
        }), [O.value && !H.value && l("span", {
          style: {
            width: 0,
            height: 0,
            position: "absolute",
            overflow: "hidden",
            opacity: 0
          },
          "aria-live": "polite"
        }, [`${Ie.map((e=>{let{label:o,value:n}=e;return["number","string"].includes(typeof o)?o:n})).join(", ")}`]), Le, Ae, He]), Ke
      }
  }
});
let $e = 0;
const xe = R();

function Ce() {
  let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : i("");
  const o = `rc_select_${function(){let e;return xe?(e=$e,$e+=1):e="TEST_OR_SSR",e}()}`;
  return e.value || o
}

function Ie(e) {
  let o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  const {
    loading: n,
    multiple: t,
    prefixCls: i,
    hasFeedback: a,
    feedbackIcon: r,
    showArrow: s
  } = e, u = e.suffixIcon || o.suffixIcon && o.suffixIcon(), c = e.clearIcon || o.clearIcon && o.clearIcon(), d = e.menuItemSelectedIcon || o.menuItemSelectedIcon && o.menuItemSelectedIcon(), p = e.removeIcon || o.removeIcon && o.removeIcon(), m = null != c ? c : l(D, null, null), g = e => l(w, null, [!1 !== s && e, a && r]);
  let v = null;
  if (void 0 !== u) v = g(u);
  else if (n) v = g(l(O, {
    spin: !0
  }, null));
  else {
    const e = `${i}-suffix`;
    v = o => {
      let {
        open: n,
        showSearch: t
      } = o;
      return g(l(n && t ? z : M, {
        class: e
      }, null))
    }
  }
  let f = null;
  f = void 0 !== d ? d : t ? l(U, null, null) : null;
  let h = null;
  return h = void 0 !== p ? p : l(B, null, null), {
    clearIcon: m,
    suffixIcon: v,
    itemIcon: f,
    removeIcon: h
  }
}
const Fe = e => {
    const {
      controlPaddingHorizontal: o
    } = e;
    return {
      position: "relative",
      display: "block",
      minHeight: e.controlHeight,
      padding: `${(e.controlHeight-e.fontSize*e.lineHeight)/2}px ${o}px`,
      color: e.colorText,
      fontWeight: "normal",
      fontSize: e.fontSize,
      lineHeight: e.lineHeight,
      boxSizing: "border-box"
    }
  },
  Te = o => {
    const {
      antCls: n,
      componentCls: t
    } = o, i = `${t}-item`;
    return [{
      [`${t}-dropdown`]: e(e({}, H(o)), {
        position: "absolute",
        top: -9999,
        zIndex: o.zIndexPopup,
        boxSizing: "border-box",
        padding: o.paddingXXS,
        overflow: "hidden",
        fontSize: o.fontSize,
        fontVariant: "initial",
        backgroundColor: o.colorBgElevated,
        borderRadius: o.borderRadiusLG,
        outline: "none",
        boxShadow: o.boxShadowSecondary,
        [`\n            &${n}-slide-up-enter${n}-slide-up-enter-active${t}-dropdown-placement-bottomLeft,\n            &${n}-slide-up-appear${n}-slide-up-appear-active${t}-dropdown-placement-bottomLeft\n          `]: {
          animationName: L
        },
        [`\n            &${n}-slide-up-enter${n}-slide-up-enter-active${t}-dropdown-placement-topLeft,\n            &${n}-slide-up-appear${n}-slide-up-appear-active${t}-dropdown-placement-topLeft\n          `]: {
          animationName: W
        },
        [`&${n}-slide-up-leave${n}-slide-up-leave-active${t}-dropdown-placement-bottomLeft`]: {
          animationName: V
        },
        [`&${n}-slide-up-leave${n}-slide-up-leave-active${t}-dropdown-placement-topLeft`]: {
          animationName: N
        },
        "&-hidden": {
          display: "none"
        },
        "&-empty": {
          color: o.colorTextDisabled
        },
        [`${i}-empty`]: e(e({}, Fe(o)), {
          color: o.colorTextDisabled
        }),
        [`${i}`]: e(e({}, Fe(o)), {
          cursor: "pointer",
          transition: `background ${o.motionDurationSlow} ease`,
          borderRadius: o.borderRadiusSM,
          "&-group": {
            color: o.colorTextDescription,
            fontSize: o.fontSizeSM,
            cursor: "default"
          },
          "&-option": {
            display: "flex",
            "&-content": e({
              flex: "auto"
            }, K),
            "&-state": {
              flex: "none"
            },
            [`&-active:not(${i}-option-disabled)`]: {
              backgroundColor: o.controlItemBgHover
            },
            [`&-selected:not(${i}-option-disabled)`]: {
              color: o.colorText,
              fontWeight: o.fontWeightStrong,
              backgroundColor: o.controlItemBgActive,
              [`${i}-option-state`]: {
                color: o.colorPrimary
              }
            },
            "&-disabled": {
              [`&${i}-option-selected`]: {
                backgroundColor: o.colorBgContainerDisabled
              },
              color: o.colorTextDisabled,
              cursor: "not-allowed"
            },
            "&-grouped": {
              paddingInlineStart: 2 * o.controlPaddingHorizontal
            }
          }
        }),
        "&-rtl": {
          direction: "rtl"
        }
      })
    }, k(o, "slide-up"), k(o, "slide-down"), A(o, "move-up"), A(o, "move-down")]
  };

function Ee(e) {
  let {
    controlHeightSM: o,
    controlHeight: n,
    lineWidth: t
  } = e;
  const i = (n - o) / 2 - t;
  return [i, Math.ceil(i / 2)]
}

function Pe(o, n) {
  const {
    componentCls: t,
    iconCls: i
  } = o, l = `${t}-selection-overflow`, a = o.controlHeightSM, [r] = Ee(o), s = n ? `${t}-${n}` : "";
  return {
    [`${t}-multiple${s}`]: {
      fontSize: o.fontSize,
      [l]: {
        position: "relative",
        display: "flex",
        flex: "auto",
        flexWrap: "wrap",
        maxWidth: "100%",
        "&-item": {
          flex: "none",
          alignSelf: "center",
          maxWidth: "100%",
          display: "inline-flex"
        }
      },
      [`${t}-selector`]: {
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        padding: r - 2 + "px 4px",
        borderRadius: o.borderRadius,
        [`${t}-show-search&`]: {
          cursor: "text"
        },
        [`${t}-disabled&`]: {
          background: o.colorBgContainerDisabled,
          cursor: "not-allowed"
        },
        "&:after": {
          display: "inline-block",
          width: 0,
          margin: "2px 0",
          lineHeight: `${a}px`,
          content: '"\\a0"'
        }
      },
      [`\n        &${t}-show-arrow ${t}-selector,\n        &${t}-allow-clear ${t}-selector\n      `]: {
        paddingInlineEnd: o.fontSizeIcon + o.controlPaddingHorizontal
      },
      [`${t}-selection-item`]: {
        position: "relative",
        display: "flex",
        flex: "none",
        boxSizing: "border-box",
        maxWidth: "100%",
        height: a,
        marginTop: 2,
        marginBottom: 2,
        lineHeight: a - 2 * o.lineWidth + "px",
        background: o.colorFillSecondary,
        border: `${o.lineWidth}px solid ${o.colorSplit}`,
        borderRadius: o.borderRadiusSM,
        cursor: "default",
        transition: `font-size ${o.motionDurationSlow}, line-height ${o.motionDurationSlow}, height ${o.motionDurationSlow}`,
        userSelect: "none",
        marginInlineEnd: 4,
        paddingInlineStart: o.paddingXS,
        paddingInlineEnd: o.paddingXS / 2,
        [`${t}-disabled&`]: {
          color: o.colorTextDisabled,
          borderColor: o.colorBorder,
          cursor: "not-allowed"
        },
        "&-content": {
          display: "inline-block",
          marginInlineEnd: o.paddingXS / 2,
          overflow: "hidden",
          whiteSpace: "pre",
          textOverflow: "ellipsis"
        },
        "&-remove": e(e({}, X()), {
          display: "inline-block",
          color: o.colorIcon,
          fontWeight: "bold",
          fontSize: 10,
          lineHeight: "inherit",
          cursor: "pointer",
          [`> ${i}`]: {
            verticalAlign: "-0.2em"
          },
          "&:hover": {
            color: o.colorIconHover
          }
        })
      },
      [`${l}-item + ${l}-item`]: {
        [`${t}-selection-search`]: {
          marginInlineStart: 0
        }
      },
      [`${t}-selection-search`]: {
        display: "inline-flex",
        position: "relative",
        maxWidth: "100%",
        marginInlineStart: o.inputPaddingHorizontalBase - r,
        "\n          &-input,\n          &-mirror\n        ": {
          height: a,
          fontFamily: o.fontFamily,
          lineHeight: `${a}px`,
          transition: `all ${o.motionDurationSlow}`
        },
        "&-input": {
          width: "100%",
          minWidth: 4.1
        },
        "&-mirror": {
          position: "absolute",
          top: 0,
          insetInlineStart: 0,
          insetInlineEnd: "auto",
          zIndex: 999,
          whiteSpace: "pre",
          visibility: "hidden"
        }
      },
      [`${t}-selection-placeholder `]: {
        position: "absolute",
        top: "50%",
        insetInlineStart: o.inputPaddingHorizontalBase,
        insetInlineEnd: o.inputPaddingHorizontalBase,
        transform: "translateY(-50%)",
        transition: `all ${o.motionDurationSlow}`
      }
    }
  }
}

function Re(e) {
  const {
    componentCls: o
  } = e, n = j(e, {
    controlHeight: e.controlHeightSM,
    controlHeightSM: e.controlHeightXS,
    borderRadius: e.borderRadiusSM,
    borderRadiusSM: e.borderRadiusXS
  }), [, t] = Ee(e);
  return [Pe(e), Pe(n, "sm"), {
    [`${o}-multiple${o}-sm`]: {
      [`${o}-selection-placeholder`]: {
        insetInlineStart: e.controlPaddingHorizontalSM - e.lineWidth,
        insetInlineEnd: "auto"
      },
      [`${o}-selection-search`]: {
        marginInlineStart: t
      }
    }
  }, Pe(j(e, {
    fontSize: e.fontSizeLG,
    controlHeight: e.controlHeightLG,
    controlHeightSM: e.controlHeight,
    borderRadius: e.borderRadiusLG,
    borderRadiusSM: e.borderRadius
  }), "lg")]
}

function De(o, n) {
  const {
    componentCls: t,
    inputPaddingHorizontalBase: i,
    borderRadius: l
  } = o, a = o.controlHeight - 2 * o.lineWidth, r = Math.ceil(1.25 * o.fontSize), s = n ? `${t}-${n}` : "";
  return {
    [`${t}-single${s}`]: {
      fontSize: o.fontSize,
      [`${t}-selector`]: e(e({}, H(o)), {
        display: "flex",
        borderRadius: l,
        [`${t}-selection-search`]: {
          position: "absolute",
          top: 0,
          insetInlineStart: i,
          insetInlineEnd: i,
          bottom: 0,
          "&-input": {
            width: "100%"
          }
        },
        [`\n          ${t}-selection-item,\n          ${t}-selection-placeholder\n        `]: {
          padding: 0,
          lineHeight: `${a}px`,
          transition: `all ${o.motionDurationSlow}`,
          "@supports (-moz-appearance: meterbar)": {
            lineHeight: `${a}px`
          }
        },
        [`${t}-selection-item`]: {
          position: "relative",
          userSelect: "none"
        },
        [`${t}-selection-placeholder`]: {
          transition: "none",
          pointerEvents: "none"
        },
        [
          ["&:after", `${t}-selection-item:after`, `${t}-selection-placeholder:after`].join(",")
        ]: {
          display: "inline-block",
          width: 0,
          visibility: "hidden",
          content: '"\\a0"'
        }
      }),
      [`\n        &${t}-show-arrow ${t}-selection-item,\n        &${t}-show-arrow ${t}-selection-placeholder\n      `]: {
        paddingInlineEnd: r
      },
      [`&${t}-open ${t}-selection-item`]: {
        color: o.colorTextPlaceholder
      },
      [`&:not(${t}-customize-input)`]: {
        [`${t}-selector`]: {
          width: "100%",
          height: o.controlHeight,
          padding: `0 ${i}px`,
          [`${t}-selection-search-input`]: {
            height: a
          },
          "&:after": {
            lineHeight: `${a}px`
          }
        }
      },
      [`&${t}-customize-input`]: {
        [`${t}-selector`]: {
          "&:after": {
            display: "none"
          },
          [`${t}-selection-search`]: {
            position: "static",
            width: "100%"
          },
          [`${t}-selection-placeholder`]: {
            position: "absolute",
            insetInlineStart: 0,
            insetInlineEnd: 0,
            padding: `0 ${i}px`,
            "&:after": {
              display: "none"
            }
          }
        }
      }
    }
  }
}

function Oe(e) {
  const {
    componentCls: o
  } = e, n = e.controlPaddingHorizontalSM - e.lineWidth;
  return [De(e), De(j(e, {
    controlHeight: e.controlHeightSM,
    borderRadius: e.borderRadiusSM
  }), "sm"), {
    [`${o}-single${o}-sm`]: {
      [`&:not(${o}-customize-input)`]: {
        [`${o}-selection-search`]: {
          insetInlineStart: n,
          insetInlineEnd: n
        },
        [`${o}-selector`]: {
          padding: `0 ${n}px`
        },
        [`&${o}-show-arrow ${o}-selection-search`]: {
          insetInlineEnd: n + 1.5 * e.fontSize
        },
        [`\n            &${o}-show-arrow ${o}-selection-item,\n            &${o}-show-arrow ${o}-selection-placeholder\n          `]: {
          paddingInlineEnd: 1.5 * e.fontSize
        }
      }
    }
  }, De(j(e, {
    controlHeight: e.controlHeightLG,
    fontSize: e.fontSizeLG,
    borderRadius: e.borderRadiusLG
  }), "lg")]
}
const Be = e => {
    const {
      componentCls: o
    } = e;
    return {
      position: "relative",
      backgroundColor: e.colorBgContainer,
      border: `${e.lineWidth}px ${e.lineType} ${e.colorBorder}`,
      transition: `all ${e.motionDurationMid} ${e.motionEaseInOut}`,
      input: {
        cursor: "pointer"
      },
      [`${o}-show-search&`]: {
        cursor: "text",
        input: {
          cursor: "auto",
          color: "inherit"
        }
      },
      [`${o}-disabled&`]: {
        color: e.colorTextDisabled,
        background: e.colorBgContainerDisabled,
        cursor: "not-allowed",
        [`${o}-multiple&`]: {
          background: e.colorBgContainerDisabled
        },
        input: {
          cursor: "not-allowed"
        }
      }
    }
  },
  ze = function(o, n) {
    let t = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
    const {
      componentCls: i,
      borderHoverColor: l,
      outlineColor: a,
      antCls: r
    } = n, s = t ? {
      [`${i}-selector`]: {
        borderColor: l
      }
    } : {};
    return {
      [o]: {
        [`&:not(${i}-disabled):not(${i}-customize-input):not(${r}-pagination-size-changer)`]: e(e({}, s), {
          [`${i}-focused& ${i}-selector`]: {
            borderColor: l,
            boxShadow: `0 0 0 ${n.controlOutlineWidth}px ${a}`,
            borderInlineEndWidth: `${n.controlLineWidth}px !important`,
            outline: 0
          },
          [`&:hover ${i}-selector`]: {
            borderColor: l,
            borderInlineEndWidth: `${n.controlLineWidth}px !important`
          }
        })
      }
    }
  },
  Me = e => {
    const {
      componentCls: o
    } = e;
    return {
      [`${o}-selection-search-input`]: {
        margin: 0,
        padding: 0,
        background: "transparent",
        border: "none",
        outline: "none",
        appearance: "none",
        "&::-webkit-search-cancel-button": {
          display: "none",
          "-webkit-appearance": "none"
        }
      }
    }
  },
  ke = o => {
    const {
      componentCls: n,
      inputPaddingHorizontalBase: t,
      iconCls: i
    } = o;
    return {
      [n]: e(e({}, H(o)), {
        position: "relative",
        display: "inline-block",
        cursor: "pointer",
        [`&:not(${n}-customize-input) ${n}-selector`]: e(e({}, Be(o)), Me(o)),
        [`${n}-selection-item`]: e({
          flex: 1,
          fontWeight: "normal"
        }, K),
        [`${n}-selection-placeholder`]: e(e({}, K), {
          flex: 1,
          color: o.colorTextPlaceholder,
          pointerEvents: "none"
        }),
        [`${n}-arrow`]: e(e({}, X()), {
          position: "absolute",
          top: "50%",
          insetInlineStart: "auto",
          insetInlineEnd: t,
          height: o.fontSizeIcon,
          marginTop: -o.fontSizeIcon / 2,
          color: o.colorTextQuaternary,
          fontSize: o.fontSizeIcon,
          lineHeight: 1,
          textAlign: "center",
          pointerEvents: "none",
          display: "flex",
          alignItems: "center",
          [i]: {
            verticalAlign: "top",
            transition: `transform ${o.motionDurationSlow}`,
            "> svg": {
              verticalAlign: "top"
            },
            [`&:not(${n}-suffix)`]: {
              pointerEvents: "auto"
            }
          },
          [`${n}-disabled &`]: {
            cursor: "not-allowed"
          },
          "> *:not(:last-child)": {
            marginInlineEnd: 8
          }
        }),
        [`${n}-clear`]: {
          position: "absolute",
          top: "50%",
          insetInlineStart: "auto",
          insetInlineEnd: t,
          zIndex: 1,
          display: "inline-block",
          width: o.fontSizeIcon,
          height: o.fontSizeIcon,
          marginTop: -o.fontSizeIcon / 2,
          color: o.colorTextQuaternary,
          fontSize: o.fontSizeIcon,
          fontStyle: "normal",
          lineHeight: 1,
          textAlign: "center",
          textTransform: "none",
          background: o.colorBgContainer,
          cursor: "pointer",
          opacity: 0,
          transition: `color ${o.motionDurationMid} ease, opacity ${o.motionDurationSlow} ease`,
          textRendering: "auto",
          "&:before": {
            display: "block"
          },
          "&:hover": {
            color: o.colorTextTertiary
          }
        },
        "&:hover": {
          [`${n}-clear`]: {
            opacity: 1
          }
        }
      }),
      [`${n}-has-feedback`]: {
        [`${n}-clear`]: {
          insetInlineEnd: t + o.fontSize + o.paddingXXS
        }
      }
    }
  },
  Ae = e => {
    const {
      componentCls: o
    } = e;
    return [{
      [o]: {
        [`&-borderless ${o}-selector`]: {
          backgroundColor: "transparent !important",
          borderColor: "transparent !important",
          boxShadow: "none !important"
        },
        [`&${o}-in-form-item`]: {
          width: "100%"
        }
      }
    }, ke(e), Oe(e), Re(e), Te(e), {
      [`${o}-rtl`]: {
        direction: "rtl"
      }
    }, ze(o, j(e, {
      borderHoverColor: e.colorPrimaryHover,
      outlineColor: e.controlOutline
    })), ze(`${o}-status-error`, j(e, {
      borderHoverColor: e.colorErrorHover,
      outlineColor: e.colorErrorOutline
    }), !0), ze(`${o}-status-warning`, j(e, {
      borderHoverColor: e.colorWarningHover,
      outlineColor: e.colorWarningOutline
    }), !0), G(e, {
      borderElCls: `${o}-selector`,
      focusElCls: `${o}-focused`
    })]
  },
  He = _("Select", ((e, o) => {
    let {
      rootPrefixCls: n
    } = o;
    const t = j(e, {
      rootPrefixCls: n,
      inputPaddingHorizontalBase: e.paddingSM - 1
    });
    return [Ae(t)]
  }), (e => ({
    zIndexPopup: e.zIndexPopupBase + 50
  })));
export {
  we as B, ne as T, Ce as a, ye as b, He as c, pe as d, Se as e, q as f, Ie as g, Z as h, J as i, fe as t, ve as u
};
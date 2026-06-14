import {
  a6 as e,
  cZ as t,
  g as l,
  T as n,
  s as o,
  Y as a,
  a8 as r,
  g8 as i,
  ad as d,
  bp as s,
  p as c,
  E as u,
  dB as p,
  hM as v,
  af as f,
  ac as y,
  iE as h,
  j as m,
  h_ as g,
  iF as b,
  iG as x,
  iH as w,
  fp as C,
  ez as S,
  ae as $,
  iI as k,
  f9 as K,
  v as E,
  w as O,
  fC as N,
  gP as P,
  dG as R,
  gM as T,
  r as I,
  fo as D,
  an as B,
  a1 as A,
  n as H,
  I as j,
  F,
  iJ as z,
  iK as L,
  D as M,
  hQ as W,
  h0 as _,
  g$ as V,
  hd as X,
  iL as U,
  iz as G,
  de as Y,
  dg as q,
  dW as Q,
  cD as J,
  eG as Z,
  cq as ee,
  ar as te,
  bP as le,
  cx as ne,
  cy as oe,
  g9 as ae,
  fg as re,
  ao as ie,
  d8 as de,
  i9 as se,
  a4 as ce,
  aF as ue,
  c3 as pe,
  b_ as ve,
  bX as fe,
  t as ye,
  cn as he,
  eA as me,
  bQ as ge,
  h1 as be,
  ic as xe,
  bR as we,
  bU as Ce,
  ey as Se,
  ff as $e,
  a9 as ke,
  a7 as Ke,
  fj as Ee,
  bi as Oe,
  iB as Ne,
  ap as Pe,
  dR as Re,
  gA as Te,
  cj as Ie,
  ib as De,
  cr as Be,
  cs as Ae
} from "./DqA9KkXm.js";
import {
  e as He
} from "./Ctv0KRy6.js";
import {
  S as je
} from "./D2thPz91.js";
import {
  _ as Fe
} from "./4kbCkRTR.js";
import {
  g as ze,
  b as Le,
  c as Me,
  u as We,
  a as _e,
  d as Ve,
  e as Xe,
  f as Ue,
  h as Ge,
  i as Ye,
  j as qe,
  k as Qe,
  l as Je,
  p as Ze,
  m as et,
  n as tt,
  o as lt
} from "./B9f6Y0Hf.js";
import {
  u as nt
} from "./BNM_APa3.js";
import "./B1uFfZ3O.js";
import {
  R as ot
} from "./BoxCd-2L.js";
import {
  C as at,
  a as rt
} from "./Beg4gpT3.js";
import {
  L as it
} from "./DFXaFtBm.js";
import {
  b as dt,
  F as st,
  a as ct
} from "./WQb-5faM.js";
import {
  s as ut
} from "./Dbar1Xwe.js";
import {
  u as pt
} from "./CnmN6th0.js";
import {
  o as vt
} from "./MUxBaQJQ.js";
const ft = Symbol("TreeContextKey"),
  yt = e({
    compatConfig: {
      MODE: 3
    },
    name: "TreeContext",
    props: {
      value: {
        type: Object
      }
    },
    setup(e, n) {
      let {
        slots: o
      } = n;
      return t(ft, l((() => e.value))), () => {
        var e;
        return null === (e = o.default) || void 0 === e ? void 0 : e.call(o)
      }
    }
  }),
  ht = () => n(ft, l((() => ({})))),
  mt = Symbol("KeysStateKey"),
  gt = () => n(mt, {
    expandedKeys: o([]),
    selectedKeys: o([]),
    loadedKeys: o([]),
    loadingKeys: o([]),
    checkedKeys: o([]),
    halfCheckedKeys: o([]),
    expandedKeysSet: l((() => new Set)),
    selectedKeysSet: l((() => new Set)),
    loadedKeysSet: l((() => new Set)),
    loadingKeysSet: l((() => new Set)),
    checkedKeysSet: l((() => new Set)),
    halfCheckedKeysSet: l((() => new Set)),
    flattenNodes: o([])
  }),
  bt = e => {
    let {
      prefixCls: t,
      level: l,
      isStart: n,
      isEnd: o
    } = e;
    const r = `${t}-indent-unit`,
      i = [];
    for (let d = 0; d < l; d += 1) i.push(a("span", {
      key: d,
      class: {
        [r]: !0,
        [`${r}-start`]: n[d],
        [`${r}-end`]: o[d]
      }
    }, null));
    return a("span", {
      "aria-hidden": "true",
      class: `${t}-indent`
    }, [i])
  },
  xt = {
    eventKey: [String, Number],
    prefixCls: String,
    title: r.any,
    data: {
      type: Object,
      default: void 0
    },
    parent: {
      type: Object,
      default: void 0
    },
    isStart: {
      type: Array
    },
    isEnd: {
      type: Array
    },
    active: {
      type: Boolean,
      default: void 0
    },
    onMousemove: {
      type: Function
    },
    isLeaf: {
      type: Boolean,
      default: void 0
    },
    checkable: {
      type: Boolean,
      default: void 0
    },
    selectable: {
      type: Boolean,
      default: void 0
    },
    disabled: {
      type: Boolean,
      default: void 0
    },
    disableCheckbox: {
      type: Boolean,
      default: void 0
    },
    icon: r.any,
    switcherIcon: r.any,
    domRef: {
      type: Function
    }
  },
  wt = {
    prefixCls: {
      type: String
    },
    motion: {
      type: Object
    },
    focusable: {
      type: Boolean
    },
    activeItem: {
      type: Object
    },
    focused: {
      type: Boolean
    },
    tabindex: {
      type: Number
    },
    checkable: {
      type: Boolean
    },
    selectable: {
      type: Boolean
    },
    disabled: {
      type: Boolean
    },
    height: {
      type: Number
    },
    itemHeight: {
      type: Number
    },
    virtual: {
      type: Boolean
    },
    onScroll: {
      type: Function
    },
    onKeydown: {
      type: Function
    },
    onFocus: {
      type: Function
    },
    onBlur: {
      type: Function
    },
    onActiveChange: {
      type: Function
    },
    onContextmenu: {
      type: Function
    },
    onListChangeStart: {
      type: Function
    },
    onListChangeEnd: {
      type: Function
    }
  },
  Ct = () => ({
    prefixCls: String,
    focusable: {
      type: Boolean,
      default: void 0
    },
    activeKey: [Number, String],
    tabindex: Number,
    children: r.any,
    treeData: {
      type: Array
    },
    fieldNames: {
      type: Object
    },
    showLine: {
      type: [Boolean, Object],
      default: void 0
    },
    showIcon: {
      type: Boolean,
      default: void 0
    },
    icon: r.any,
    selectable: {
      type: Boolean,
      default: void 0
    },
    expandAction: [String, Boolean],
    disabled: {
      type: Boolean,
      default: void 0
    },
    multiple: {
      type: Boolean,
      default: void 0
    },
    checkable: {
      type: Boolean,
      default: void 0
    },
    checkStrictly: {
      type: Boolean,
      default: void 0
    },
    draggable: {
      type: [Function, Boolean]
    },
    defaultExpandParent: {
      type: Boolean,
      default: void 0
    },
    autoExpandParent: {
      type: Boolean,
      default: void 0
    },
    defaultExpandAll: {
      type: Boolean,
      default: void 0
    },
    defaultExpandedKeys: {
      type: Array
    },
    expandedKeys: {
      type: Array
    },
    defaultCheckedKeys: {
      type: Array
    },
    checkedKeys: {
      type: [Object, Array]
    },
    defaultSelectedKeys: {
      type: Array
    },
    selectedKeys: {
      type: Array
    },
    allowDrop: {
      type: Function
    },
    dropIndicatorRender: {
      type: Function
    },
    onFocus: {
      type: Function
    },
    onBlur: {
      type: Function
    },
    onKeydown: {
      type: Function
    },
    onContextmenu: {
      type: Function
    },
    onClick: {
      type: Function
    },
    onDblclick: {
      type: Function
    },
    onScroll: {
      type: Function
    },
    onExpand: {
      type: Function
    },
    onCheck: {
      type: Function
    },
    onSelect: {
      type: Function
    },
    onLoad: {
      type: Function
    },
    loadData: {
      type: Function
    },
    loadedKeys: {
      type: Array
    },
    onMouseenter: {
      type: Function
    },
    onMouseleave: {
      type: Function
    },
    onRightClick: {
      type: Function
    },
    onDragstart: {
      type: Function
    },
    onDragenter: {
      type: Function
    },
    onDragover: {
      type: Function
    },
    onDragleave: {
      type: Function
    },
    onDragend: {
      type: Function
    },
    onDrop: {
      type: Function
    },
    onActiveChange: {
      type: Function
    },
    filterTreeNode: {
      type: Function
    },
    motion: r.any,
    switcherIcon: r.any,
    height: Number,
    itemHeight: Number,
    virtual: {
      type: Boolean,
      default: void 0
    },
    direction: {
      type: String
    },
    rootClassName: String,
    rootStyle: Object
  });
var St = function(e, t) {
  var l = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (l[n] = e[n]);
  if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
    var o = 0;
    for (n = Object.getOwnPropertySymbols(e); o < n.length; o++) t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (l[n[o]] = e[n[o]])
  }
  return l
};
const $t = "open",
  kt = "close",
  Kt = e({
    compatConfig: {
      MODE: 3
    },
    name: "ATreeNode",
    inheritAttrs: !1,
    props: xt,
    isTreeNode: 1,
    setup(e, t) {
      let {
        attrs: n,
        slots: r,
        expose: h
      } = t;
      i(!("slots" in e.data), `treeData slots is deprecated, please use ${Object.keys(e.data.slots||{}).map((e=>"`
        v - slot: "+e+"
        ` "))}instead`);
      const m = o(!1),
        g = ht(),
        {
          expandedKeysSet: b,
          selectedKeysSet: x,
          loadedKeysSet: w,
          loadingKeysSet: C,
          checkedKeysSet: S,
          halfCheckedKeysSet: $
        } = gt(),
        {
          dragOverNodeKey: k,
          dropPosition: K,
          keyEntities: E
        } = g.value,
        O = l((() => ze(e.eventKey, {
          expandedKeysSet: b.value,
          selectedKeysSet: x.value,
          loadedKeysSet: w.value,
          loadingKeysSet: C.value,
          checkedKeysSet: S.value,
          halfCheckedKeysSet: $.value,
          dragOverNodeKey: k,
          dropPosition: K,
          keyEntities: E
        }))),
        N = He((() => O.value.expanded)),
        P = He((() => O.value.selected)),
        R = He((() => O.value.checked)),
        T = He((() => O.value.loaded)),
        I = He((() => O.value.loading)),
        D = He((() => O.value.halfChecked)),
        B = He((() => O.value.dragOver)),
        A = He((() => O.value.dragOverGapTop)),
        H = He((() => O.value.dragOverGapBottom)),
        j = He((() => O.value.pos)),
        F = o(),
        z = l((() => {
          const {
            eventKey: t
          } = e, {
            keyEntities: l
          } = g.value, {
            children: n
          } = l[t] || {};
          return !!(n || []).length
        })),
        L = l((() => {
          const {
            isLeaf: t
          } = e, {
            loadData: l
          } = g.value, n = z.value;
          return !1 !== t && (t || !l && !n || l && T.value && !n)
        })),
        M = l((() => L.value ? null : N.value ? $t : kt)),
        W = l((() => {
          const {
            disabled: t
          } = e, {
            disabled: l
          } = g.value;
          return !(!l && !t)
        })),
        _ = l((() => {
          const {
            checkable: t
          } = e, {
            checkable: l
          } = g.value;
          return !(!l || !1 === t) && l
        })),
        V = l((() => {
          const {
            selectable: t
          } = e, {
            selectable: l
          } = g.value;
          return "boolean" == typeof t ? t : l
        })),
        X = l((() => {
          const {
            data: t,
            active: l,
            checkable: n,
            disableCheckbox: o,
            disabled: a,
            selectable: r
          } = e;
          return d(d({
            active: l,
            checkable: n,
            disableCheckbox: o,
            disabled: a,
            selectable: r
          }, t), {
            dataRef: t,
            data: t,
            isLeaf: L.value,
            checked: R.value,
            expanded: N.value,
            loading: I.value,
            selected: P.value,
            halfChecked: D.value
          })
        })),
        U = c(),
        G = l((() => {
          const {
            eventKey: t
          } = e, {
            keyEntities: l
          } = g.value, {
            parent: n
          } = l[t] || {};
          return d(d({}, Le(d({}, e, O.value))), {
            parent: n
          })
        })),
        Y = s({
          eventData: G,
          eventKey: l((() => e.eventKey)),
          selectHandle: F,
          pos: j,
          key: U.vnode.key
        });
      h(Y);
      const q = e => {
          const {
            onNodeDoubleClick: t
          } = g.value;
          t(e, G.value)
        },
        Q = t => {
          if (W.value) return;
          const {
            disableCheckbox: l
          } = e, {
            onNodeCheck: n
          } = g.value;
          if (!_.value || l) return;
          t.preventDefault();
          const o = !R.value;
          n(t, G.value, o)
        },
        J = e => {
          const {
            onNodeClick: t
          } = g.value;
          t(e, G.value), V.value ? (e => {
            if (W.value) return;
            const {
              onNodeSelect: t
            } = g.value;
            e.preventDefault(), t(e, G.value)
          })(e) : Q(e)
        },
        Z = e => {
          const {
            onNodeMouseEnter: t
          } = g.value;
          t(e, G.value)
        },
        ee = e => {
          const {
            onNodeMouseLeave: t
          } = g.value;
          t(e, G.value)
        },
        te = e => {
          const {
            onNodeContextMenu: t
          } = g.value;
          t(e, G.value)
        },
        le = e => {
          const {
            onNodeDragStart: t
          } = g.value;
          e.stopPropagation(), m.value = !0, t(e, Y);
          try {
            e.dataTransfer.setData("text/plain", "")
          } catch (l) {}
        },
        ne = e => {
          const {
            onNodeDragEnter: t
          } = g.value;
          e.preventDefault(), e.stopPropagation(), t(e, Y)
        },
        oe = e => {
          const {
            onNodeDragOver: t
          } = g.value;
          e.preventDefault(), e.stopPropagation(), t(e, Y)
        },
        ae = e => {
          const {
            onNodeDragLeave: t
          } = g.value;
          e.stopPropagation(), t(e, Y)
        },
        re = e => {
          const {
            onNodeDragEnd: t
          } = g.value;
          e.stopPropagation(), m.value = !1, t(e, Y)
        },
        ie = e => {
          const {
            onNodeDrop: t
          } = g.value;
          e.preventDefault(), e.stopPropagation(), m.value = !1, t(e, Y)
        },
        de = e => {
          const {
            onNodeExpand: t
          } = g.value;
          I.value || t(e, G.value)
        },
        se = () => {
          const {
            draggable: e,
            prefixCls: t
          } = g.value;
          return e && (null == e ? void 0 : e.icon) ? a("span", {
            class: `${t}-draggable-icon`
          }, [e.icon]) : null
        },
        ce = () => {
          const {
            loadData: e,
            onNodeLoad: t
          } = g.value;
          I.value || e && N.value && !L.value && (z.value || T.value || t(G.value))
        };
      u((() => {
        ce()
      })), p((() => {
        ce()
      }));
      const ue = () => {
          const {
            prefixCls: t
          } = g.value, l = (() => {
            var t, l, n;
            const {
              switcherIcon: o = r.switcherIcon || (null === (t = g.value.slots) || void 0 === t ? void 0 : t[null === (n = null === (l = e.data) || void 0 === l ? void 0 : l.slots) || void 0 === n ? void 0 : n.switcherIcon])
            } = e, {
              switcherIcon: a
            } = g.value, i = o || a;
            return "function" == typeof i ? i(X.value) : i
          })();
          if (L.value) return !1 !== l ? a("span", {
            class: y(`${t}-switcher`, `${t}-switcher-noop`)
          }, [l]) : null;
          const n = y(`${t}-switcher`, `${t}-switcher_${N.value?$t:kt}`);
          return !1 !== l ? a("span", {
            onClick: de,
            class: n
          }, [l]) : null
        },
        pe = () => {
          var t, l;
          const {
            disableCheckbox: n
          } = e, {
            prefixCls: o
          } = g.value, r = W.value;
          return _.value ? a("span", {
            class: y(`${o}-checkbox`, R.value && `${o}-checkbox-checked`, !R.value && D.value && `${o}-checkbox-indeterminate`, (r || n) && `${o}-checkbox-disabled`),
            onClick: Q
          }, [null === (l = (t = g.value).customCheckable) || void 0 === l ? void 0 : l.call(t)]) : null
        },
        ve = () => {
          const {
            prefixCls: e
          } = g.value;
          return a("span", {
            class: y(`${e}-iconEle`, `${e}-icon__${M.value||"docu"}`, I.value && `${e}-icon_loading`)
          }, null)
        },
        fe = () => {
          const {
            disabled: t,
            eventKey: l
          } = e, {
            draggable: n,
            dropLevelOffset: o,
            dropPosition: a,
            prefixCls: r,
            indent: i,
            dropIndicatorRender: d,
            dragOverNodeKey: s,
            direction: c
          } = g.value;
          return !t && !1 !== n && s === l ? d({
            dropPosition: a,
            dropLevelOffset: o,
            indent: i,
            prefixCls: r,
            direction: c
          }) : null
        },
        ye = () => {
          var t, l, n, o, i, d;
          const {
            icon: s = r.icon,
            data: c
          } = e, u = r.title || (null === (t = g.value.slots) || void 0 === t ? void 0 : t[null === (n = null === (l = e.data) || void 0 === l ? void 0 : l.slots) || void 0 === n ? void 0 : n.title]) || (null === (o = g.value.slots) || void 0 === o ? void 0 : o.title) || e.title, {
            prefixCls: p,
            showIcon: v,
            icon: f,
            loadData: h
          } = g.value, b = W.value, x = `${p}-node-content-wrapper`;
          let w, C;
          if (v) {
            const e = s || (null === (i = g.value.slots) || void 0 === i ? void 0 : i[null === (d = null == c ? void 0 : c.slots) || void 0 === d ? void 0 : d.icon]) || f;
            w = e ? a("span", {
              class: y(`${p}-iconEle`, `${p}-icon__customize`)
            }, ["function" == typeof e ? e(X.value) : e]) : ve()
          } else h && I.value && (w = ve());
          C = "function" == typeof u ? u(X.value) : u, C = void 0 === C ? "---" : C;
          const S = a("span", {
            class: `${p}-title`
          }, [C]);
          return a("span", {
            ref: F,
            title: "string" == typeof u ? u : "",
            class: y(`${x}`, `${x}-${M.value||"normal"}`, !b && (P.value || m.value) && `${p}-node-selected`),
            onMouseenter: Z,
            onMouseleave: ee,
            onContextmenu: te,
            onClick: J,
            onDblclick: q
          }, [w, S, fe()])
        };
      return () => {
        const t = d(d({}, e), n),
          {
            eventKey: l,
            isLeaf: o,
            isStart: r,
            isEnd: i,
            domRef: s,
            active: c,
            data: u,
            onMousemove: p,
            selectable: h
          } = t,
          m = St(t, ["eventKey", "isLeaf", "isStart", "isEnd", "domRef", "active", "data", "onMousemove", "selectable"]),
          {
            prefixCls: b,
            filterTreeNode: x,
            keyEntities: w,
            dropContainerKey: C,
            dropTargetKey: S,
            draggingNodeKey: $
          } = g.value,
          k = W.value,
          K = v(m, {
            aria: !0,
            data: !0
          }),
          {
            level: E
          } = w[l] || {},
          O = i[i.length - 1],
          T = (() => {
            const {
              data: t
            } = e, {
              draggable: l
            } = g.value;
            return !(!l || l.nodeDraggable && !l.nodeDraggable(t))
          })(),
          j = !k && T,
          F = $ === l,
          z = void 0 !== h ? {
            "aria-selected": !!h
          } : void 0;
        return a("div", f(f({
          ref: s,
          class: y(n.class, `${b}-treenode`, {
            [`${b}-treenode-disabled`]: k,
            [`${b}-treenode-switcher-${N.value?"open":"close"}`]: !o,
            [`${b}-treenode-checkbox-checked`]: R.value,
            [`${b}-treenode-checkbox-indeterminate`]: D.value,
            [`${b}-treenode-selected`]: P.value,
            [`${b}-treenode-loading`]: I.value,
            [`${b}-treenode-active`]: c,
            [`${b}-treenode-leaf-last`]: O,
            [`${b}-treenode-draggable`]: j,
            dragging: F,
            "drop-target": S === l,
            "drop-container": C === l,
            "drag-over": !k && B.value,
            "drag-over-gap-top": !k && A.value,
            "drag-over-gap-bottom": !k && H.value,
            "filter-node": x && x(G.value)
          }),
          style: n.style,
          draggable: j,
          "aria-grabbed": F,
          onDragstart: j ? le : void 0,
          onDragenter: T ? ne : void 0,
          onDragover: T ? oe : void 0,
          onDragleave: T ? ae : void 0,
          onDrop: T ? ie : void 0,
          onDragend: T ? re : void 0,
          onMousemove: p
        }, z), K), [a(bt, {
          prefixCls: b,
          level: E,
          isStart: r,
          isEnd: i
        }, null), se(), ue(), pe(), ye()])
      }
    }
  }),
  Et = Symbol("TableContextProps"),
  Ot = () => n(Et, {});

function Nt(e) {
  return null == e ? [] : Array.isArray(e) ? e : [e]
}

function Pt(e, t) {
  if (!t && "number" != typeof t) return e;
  const l = Nt(t);
  let n = e;
  for (let o = 0; o < l.length; o += 1) {
    if (!n) return null;
    n = n[l[o]]
  }
  return n
}

function Rt(e) {
  const t = [],
    l = {};
  return e.forEach((e => {
    const {
      key: n,
      dataIndex: o
    } = e || {};
    let a = n || Nt(o).join("-") || "RC_TABLE_KEY";
    for (; l[a];) a = `${a}_next`;
    l[a] = !0, t.push(a)
  })), t
}

function Tt() {
  const e = {};

  function t(e, l) {
    l && Object.keys(l).forEach((n => {
      const o = l[n];
      o && "object" == typeof o ? (e[n] = e[n] || {}, t(e[n], o)) : e[n] = o
    }))
  }
  for (var l = arguments.length, n = new Array(l), o = 0; o < l; o++) n[o] = arguments[o];
  return n.forEach((l => {
    t(e, l)
  })), e
}

function It(e) {
  return null != e
}
const Dt = Symbol("SlotsContextProps"),
  Bt = () => n(Dt, l((() => ({})))),
  At = Symbol("ContextProps"),
  Ht = "RC_TABLE_INTERNAL_COL_DEFINE",
  jt = Symbol("HoverContextProps"),
  Ft = o(!1),
  zt = () => Ft;
const Lt = e({
  name: "Cell",
  props: ["prefixCls", "record", "index", "renderIndex", "dataIndex", "customRender", "component", "colSpan", "rowSpan", "fixLeft", "fixRight", "firstFixLeft", "lastFixLeft", "firstFixRight", "lastFixRight", "appendNode", "additionalProps", "ellipsis", "align", "rowType", "isSticky", "column", "cellType", "transformCellText"],
  setup(e, t) {
    let {
      slots: r
    } = t;
    const i = Bt(),
      {
        onHover: s,
        startRow: c,
        endRow: u
      } = n(jt, {
        startRow: o(-1),
        endRow: o(-1),
        onHover() {}
      }),
      p = l((() => {
        var t, l, n, o;
        return null !== (n = null !== (t = e.colSpan) && void 0 !== t ? t : null === (l = e.additionalProps) || void 0 === l ? void 0 : l.colSpan) && void 0 !== n ? n : null === (o = e.additionalProps) || void 0 === o ? void 0 : o.colspan
      })),
      v = l((() => {
        var t, l, n, o;
        return null !== (n = null !== (t = e.rowSpan) && void 0 !== t ? t : null === (l = e.additionalProps) || void 0 === l ? void 0 : l.rowSpan) && void 0 !== n ? n : null === (o = e.additionalProps) || void 0 === o ? void 0 : o.rowspan
      })),
      h = He((() => {
        const {
          index: t
        } = e;
        return function(e, t, l, n) {
          return e <= n && e + t - 1 >= l
        }(t, v.value || 1, c.value, u.value)
      })),
      E = zt(),
      O = t => {
        var l;
        const {
          record: n,
          additionalProps: o
        } = e;
        n && s(-1, -1), null === (l = null == o ? void 0 : o.onMouseleave) || void 0 === l || l.call(o, t)
      },
      N = e => {
        const t = $(e)[0];
        return S(t) ? t.type === k ? t.children : Array.isArray(t.children) ? N(t.children) : void 0 : t
      },
      P = o(null);
    return m([h, () => e.prefixCls, P], (() => {
      const t = g(P.value);
      t && (h.value ? b(t, `${e.prefixCls}-cell-row-hover`) : x(t, `${e.prefixCls}-cell-row-hover`))
    })), () => {
      var t, l, n, o, c, u;
      const {
        prefixCls: h,
        record: m,
        index: g,
        renderIndex: b,
        dataIndex: x,
        customRender: $,
        component: k = "td",
        fixLeft: R,
        fixRight: T,
        firstFixLeft: I,
        lastFixLeft: D,
        firstFixRight: B,
        lastFixRight: A,
        appendNode: H = (null === (t = r.appendNode) || void 0 === t ? void 0 : t.call(r)),
        additionalProps: j = {},
        ellipsis: F,
        align: z,
        rowType: L,
        isSticky: M,
        column: W = {},
        cellType: _
      } = e, V = `${h}-cell`;
      let X, U;
      const G = null === (l = r.default) || void 0 === l ? void 0 : l.call(r);
      if (It(G) || "header" === _) U = G;
      else {
        const t = Pt(m, x);
        if (U = t, $) {
          const e = $({
            text: t,
            value: t,
            record: m,
            index: g,
            renderIndex: b,
            column: W.__originColumn__
          });
          !(Y = e) || "object" != typeof Y || Array.isArray(Y) || S(Y) ? U = e : (U = e.children, X = e.props)
        }
        if (!(Ht in W) && "body" === _ && i.value.bodyCell && !(null === (n = W.slots) || void 0 === n ? void 0 : n.customRender)) {
          const e = w(i.value, "bodyCell", {
            text: t,
            value: t,
            record: m,
            index: g,
            column: W.__originColumn__
          }, (() => {
            const e = void 0 === U ? t : U;
            return ["object" == typeof e && K(e) || "object" != typeof e ? e : null]
          }));
          U = C(e)
        }
        e.transformCellText && (U = e.transformCellText({
          text: U,
          record: m,
          index: g,
          column: W.__originColumn__
        }))
      }
      var Y;
      "object" != typeof U || Array.isArray(U) || S(U) || (U = null), F && (D || B) && (U = a("span", {
        class: `${V}-content`
      }, [U])), Array.isArray(U) && 1 === U.length && (U = U[0]);
      const q = X || {},
        {
          colSpan: Q,
          rowSpan: J,
          style: Z,
          class: ee
        } = q,
        te = function(e, t) {
          var l = {};
          for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (l[n] = e[n]);
          if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
            var o = 0;
            for (n = Object.getOwnPropertySymbols(e); o < n.length; o++) t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (l[n[o]] = e[n[o]])
          }
          return l
        }(q, ["colSpan", "rowSpan", "style", "class"]),
        le = null !== (o = void 0 !== Q ? Q : p.value) && void 0 !== o ? o : 1,
        ne = null !== (c = void 0 !== J ? J : v.value) && void 0 !== c ? c : 1;
      if (0 === le || 0 === ne) return null;
      const oe = {},
        ae = "number" == typeof R && E.value,
        re = "number" == typeof T && E.value;
      ae && (oe.position = "sticky", oe.left = `${R}px`), re && (oe.position = "sticky", oe.right = `${T}px`);
      const ie = {};
      let de;
      z && (ie.textAlign = z);
      const se = !0 === F ? {
        showTitle: !0
      } : F;
      se && (se.showTitle || "header" === L) && ("string" == typeof U || "number" == typeof U ? de = U.toString() : S(U) && (de = N([U])));
      const ce = d(d(d({
        title: de
      }, te), j), {
        colSpan: 1 !== le ? le : null,
        rowSpan: 1 !== ne ? ne : null,
        class: y(V, {
          [`${V}-fix-left`]: ae && E.value,
          [`${V}-fix-left-first`]: I && E.value,
          [`${V}-fix-left-last`]: D && E.value,
          [`${V}-fix-right`]: re && E.value,
          [`${V}-fix-right-first`]: B && E.value,
          [`${V}-fix-right-last`]: A && E.value,
          [`${V}-ellipsis`]: F,
          [`${V}-with-append`]: H,
          [`${V}-fix-sticky`]: (ae || re) && M && E.value
        }, j.class, ee),
        onMouseenter: t => {
          ((t, l) => {
            var n;
            const {
              record: o,
              index: a,
              additionalProps: r
            } = e;
            o && s(a, a + l - 1), null === (n = null == r ? void 0 : r.onMouseenter) || void 0 === n || n.call(r, t)
          })(t, ne)
        },
        onMouseleave: O,
        style: [j.style, ie, oe, Z]
      });
      return a(k, f(f({}, ce), {}, {
        ref: P
      }), {
        default: () => [H, U, null === (u = r.dragHandle) || void 0 === u ? void 0 : u.call(r)]
      })
    }
  }
});

function Mt(e, t, l, n, o) {
  const a = l[e] || {},
    r = l[t] || {};
  let i, d;
  "left" === a.fixed ? i = n.left[e] : "right" === r.fixed && (d = n.right[t]);
  let s = !1,
    c = !1,
    u = !1,
    p = !1;
  const v = l[t + 1],
    f = l[e - 1];
  if ("rtl" === o) {
    if (void 0 !== i) {
      p = !(f && "left" === f.fixed)
    } else if (void 0 !== d) {
      u = !(v && "right" === v.fixed)
    }
  } else if (void 0 !== i) {
    s = !(v && "left" === v.fixed)
  } else if (void 0 !== d) {
    c = !(f && "right" === f.fixed)
  }
  return {
    fixLeft: i,
    fixRight: d,
    lastFixLeft: s,
    firstFixRight: c,
    lastFixRight: u,
    firstFixLeft: p,
    isSticky: n.isSticky
  }
}
const Wt = {
    move: "mousemove",
    stop: "mouseup"
  },
  _t = {
    move: "touchmove",
    stop: "touchend"
  },
  Vt = e({
    compatConfig: {
      MODE: 3
    },
    name: "DragHandle",
    props: {
      prefixCls: String,
      width: {
        type: Number,
        required: !0
      },
      minWidth: {
        type: Number,
        default: 50
      },
      maxWidth: {
        type: Number,
        default: 1 / 0
      },
      column: {
        type: Object,
        default: void 0
      }
    },
    setup(e) {
      let t = 0,
        r = {
          remove: () => {}
        },
        i = {
          remove: () => {}
        };
      const d = () => {
        r.remove(), i.remove()
      };
      E((() => {
        d()
      })), O((() => {
        N(!isNaN(e.width), "Table", "width must be a number when use resizable")
      }));
      const {
        onResizeColumn: s
      } = n(At, {
        onResizeColumn: () => {}
      }), u = l((() => "number" != typeof e.minWidth || isNaN(e.minWidth) ? 50 : e.minWidth)), p = l((() => "number" != typeof e.maxWidth || isNaN(e.maxWidth) ? 1 / 0 : e.maxWidth)), v = c();
      let y = 0;
      const h = o(!1);
      let m;
      const g = l => {
          let n = 0;
          n = l.touches ? l.touches.length ? l.touches[0].pageX : l.changedTouches[0].pageX : l.pageX;
          const o = t - n;
          let a = Math.max(y - o, u.value);
          a = Math.min(a, p.value), R.cancel(m), m = R((() => {
            s(a, e.column.__originColumn__)
          }))
        },
        b = e => {
          g(e)
        },
        x = e => {
          h.value = !1, g(e), d()
        },
        w = (e, l) => {
          h.value = !0, d(), y = v.vnode.el.parentNode.getBoundingClientRect().width, e instanceof MouseEvent && 1 !== e.which || (e.stopPropagation && e.stopPropagation(), t = e.touches ? e.touches[0].pageX : e.pageX, r = P(document.documentElement, l.move, b), i = P(document.documentElement, l.stop, x))
        },
        C = e => {
          e.stopPropagation(), e.preventDefault(), w(e, Wt)
        },
        S = e => {
          e.stopPropagation(), e.preventDefault()
        };
      return () => {
        const {
          prefixCls: t
        } = e, l = {
          [T ? "onTouchstartPassive" : "onTouchstart"]: e => (e => {
            e.stopPropagation(), e.preventDefault(), w(e, _t)
          })(e)
        };
        return a("div", f(f({
          class: `${t}-resize-handle ${h.value?"dragging":""}`,
          onMousedown: C
        }, l), {}, {
          onClick: S
        }), [a("div", {
          class: `${t}-resize-handle-line`
        }, null)])
      }
    }
  }),
  Xt = e({
    name: "HeaderRow",
    props: ["cells", "stickyOffsets", "flattenColumns", "rowComponent", "cellComponent", "index", "customHeaderRow"],
    setup(e) {
      const t = Ot();
      return () => {
        const {
          prefixCls: l,
          direction: n
        } = t, {
          cells: o,
          stickyOffsets: r,
          flattenColumns: i,
          rowComponent: d,
          cellComponent: s,
          customHeaderRow: c,
          index: u
        } = e;
        let p;
        c && (p = c(o.map((e => e.column)), u));
        const v = Rt(o.map((e => e.column)));
        return a(d, p, {
          default: () => [o.map(((e, t) => {
            const {
              column: o
            } = e, d = Mt(e.colStart, e.colEnd, i, r, n);
            let c;
            o && o.customHeaderCell && (c = e.column.customHeaderCell(o));
            const u = o;
            return a(Lt, f(f(f({}, e), {}, {
              cellType: "header",
              ellipsis: o.ellipsis,
              align: o.align,
              component: s,
              prefixCls: l,
              key: v[t]
            }, d), {}, {
              additionalProps: c,
              rowType: "header",
              column: o
            }), {
              default: () => o.title,
              dragHandle: () => u.resizable ? a(Vt, {
                prefixCls: l,
                width: u.width,
                minWidth: u.minWidth,
                maxWidth: u.maxWidth,
                column: u
              }, null) : null
            })
          }))]
        })
      }
    }
  });
const Ut = e({
    name: "TableHeader",
    inheritAttrs: !1,
    props: ["columns", "flattenColumns", "stickyOffsets", "customHeaderRow"],
    setup(e) {
      const t = Ot(),
        n = l((() => function(e) {
          const t = [];
          ! function e(l, n) {
            let o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            t[o] = t[o] || [];
            let a = n;
            return l.filter(Boolean).map((l => {
              const n = {
                key: l.key,
                class: y(l.className, l.class),
                column: l,
                colStart: a
              };
              let r = 1;
              const i = l.children;
              return i && i.length > 0 && (r = e(i, a, o + 1).reduce(((e, t) => e + t), 0), n.hasSubColumns = !0), "colSpan" in l && ({
                colSpan: r
              } = l), "rowSpan" in l && (n.rowSpan = l.rowSpan), n.colSpan = r, n.colEnd = n.colStart + r - 1, t[o].push(n), a += r, r
            }))
          }(e, 0);
          const l = t.length;
          for (let n = 0; n < l; n += 1) t[n].forEach((e => {
            "rowSpan" in e || e.hasSubColumns || (e.rowSpan = l - n)
          }));
          return t
        }(e.columns)));
      return () => {
        const {
          prefixCls: l,
          getComponent: o
        } = t, {
          stickyOffsets: r,
          flattenColumns: i,
          customHeaderRow: d
        } = e, s = o(["header", "wrapper"], "thead"), c = o(["header", "row"], "tr"), u = o(["header", "cell"], "th");
        return a(s, {
          class: `${l}-thead`
        }, {
          default: () => [n.value.map(((e, t) => a(Xt, {
            key: t,
            flattenColumns: i,
            cells: e,
            stickyOffsets: r,
            rowComponent: c,
            cellComponent: u,
            customHeaderRow: d,
            index: t
          }, null)))]
        })
      }
    }
  }),
  Gt = Symbol("ExpandedRowProps"),
  Yt = e({
    name: "ExpandedRow",
    inheritAttrs: !1,
    props: ["prefixCls", "component", "cellComponent", "expanded", "colSpan", "isEmpty"],
    setup(e, t) {
      let {
        slots: l,
        attrs: o
      } = t;
      const r = Ot(),
        i = n(Gt, {}),
        {
          fixHeader: d,
          fixColumn: s,
          componentWidth: c,
          horizonScroll: u
        } = i;
      return () => {
        const {
          prefixCls: t,
          component: n,
          cellComponent: i,
          expanded: p,
          colSpan: v,
          isEmpty: f
        } = e;
        return a(n, {
          class: o.class,
          style: {
            display: p ? null : "none"
          }
        }, {
          default: () => [a(Lt, {
            component: i,
            prefixCls: t,
            colSpan: v
          }, {
            default: () => {
              var e;
              let n = null === (e = l.default) || void 0 === e ? void 0 : e.call(l);
              return (f ? u.value : s.value) && (n = a("div", {
                style: {
                  width: c.value - (d.value ? r.scrollbarSize : 0) + "px",
                  position: "sticky",
                  left: 0,
                  overflow: "hidden"
                },
                class: `${t}-expanded-row-fixed`
              }, [n])), n
            }
          })]
        })
      }
    }
  }),
  qt = e({
    name: "MeasureCell",
    props: ["columnKey"],
    setup(e, t) {
      let {
        emit: l
      } = t;
      const n = I();
      return u((() => {
        n.value && l("columnResize", e.columnKey, n.value.offsetWidth)
      })), () => a(D, {
        onResize: t => {
          let {
            offsetWidth: n
          } = t;
          l("columnResize", e.columnKey, n)
        }
      }, {
        default: () => [a("td", {
          ref: n,
          style: {
            padding: 0,
            border: 0,
            height: 0
          }
        }, [a("div", {
          style: {
            height: 0,
            overflow: "hidden"
          }
        }, [B(" ")])])]
      })
    }
  }),
  Qt = Symbol("BodyContextProps"),
  Jt = () => n(Qt, {}),
  Zt = e({
    name: "BodyRow",
    inheritAttrs: !1,
    props: ["record", "index", "renderIndex", "recordKey", "expandedKeys", "rowComponent", "cellComponent", "customRow", "rowExpandable", "indent", "rowKey", "getRowKey", "childrenColumnName"],
    setup(e, t) {
      let {
        attrs: n
      } = t;
      const r = Ot(),
        i = Jt(),
        d = o(!1),
        s = l((() => e.expandedKeys && e.expandedKeys.has(e.recordKey)));
      O((() => {
        s.value && (d.value = !0)
      }));
      const c = l((() => "row" === i.expandableType && (!e.rowExpandable || e.rowExpandable(e.record)))),
        u = l((() => "nest" === i.expandableType)),
        p = l((() => e.childrenColumnName && e.record && e.record[e.childrenColumnName])),
        v = l((() => c.value || u.value)),
        h = (e, t) => {
          i.onTriggerExpand(e, t)
        },
        m = l((() => {
          var t;
          return (null === (t = e.customRow) || void 0 === t ? void 0 : t.call(e, e.record, e.index)) || {}
        })),
        g = function(t) {
          var l, n;
          i.expandRowByClick && v.value && h(e.record, t);
          for (var o = arguments.length, a = new Array(o > 1 ? o - 1 : 0), r = 1; r < o; r++) a[r - 1] = arguments[r];
          null === (n = null === (l = m.value) || void 0 === l ? void 0 : l.onClick) || void 0 === n || n.call(l, t, ...a)
        },
        b = l((() => {
          const {
            record: t,
            index: l,
            indent: n
          } = e, {
            rowClassName: o
          } = i;
          return "string" == typeof o ? o : "function" == typeof o ? o(t, l, n) : ""
        })),
        x = l((() => Rt(i.flattenColumns)));
      return () => {
        const {
          class: t,
          style: l
        } = n, {
          record: o,
          index: v,
          rowKey: w,
          indent: C = 0,
          rowComponent: S,
          cellComponent: $
        } = e, {
          prefixCls: k,
          fixedInfoList: K,
          transformCellText: E
        } = r, {
          flattenColumns: O,
          expandedRowClassName: N,
          indentSize: P,
          expandIcon: R,
          expandedRowRender: T,
          expandIconColumnIndex: I
        } = i, D = a(S, f(f({}, m.value), {}, {
          "data-row-key": w,
          class: y(t, `${k}-row`, `${k}-row-level-${C}`, b.value, m.value.class),
          style: [l, m.value.style],
          onClick: g
        }), {
          default: () => [O.map(((t, l) => {
            const {
              customRender: n,
              dataIndex: r,
              className: i
            } = t, d = x[l], c = K[l];
            let y;
            t.customCell && (y = t.customCell(o, v, t));
            const m = l === (I || 0) && u.value ? a(A, null, [a("span", {
              style: {
                paddingLeft: P * C + "px"
              },
              class: `${k}-row-indent indent-level-${C}`
            }, null), R({
              prefixCls: k,
              expanded: s.value,
              expandable: p.value,
              record: o,
              onExpand: h
            })]) : null;
            return a(Lt, f(f({
              cellType: "body",
              class: i,
              ellipsis: t.ellipsis,
              align: t.align,
              component: $,
              prefixCls: k,
              key: d,
              record: o,
              index: v,
              renderIndex: e.renderIndex,
              dataIndex: r,
              customRender: n
            }, c), {}, {
              additionalProps: y,
              column: t,
              transformCellText: E,
              appendNode: m
            }), null)
          }))]
        });
        let B;
        if (c.value && (d.value || s.value)) {
          const e = T({
              record: o,
              index: v,
              indent: C + 1,
              expanded: s.value
            }),
            t = N && N(o, v, C);
          B = a(Yt, {
            expanded: s.value,
            class: y(`${k}-expanded-row`, `${k}-expanded-row-level-${C+1}`, t),
            prefixCls: k,
            component: S,
            cellComponent: $,
            colSpan: O.length,
            isEmpty: !1
          }, {
            default: () => [e]
          })
        }
        return a(A, null, [D, B])
      }
    }
  });

function el(e, t, l, n, o, a) {
  const r = [];
  r.push({
    record: e,
    indent: t,
    index: a
  });
  const i = o(e),
    d = null == n ? void 0 : n.has(i);
  if (e && Array.isArray(e[l]) && d)
    for (let s = 0; s < e[l].length; s += 1) {
      const a = el(e[l][s], t + 1, l, n, o, s);
      r.push(...a)
    }
  return r
}
const tl = Symbol("ResizeContextProps"),
  ll = e({
    name: "TableBody",
    props: ["data", "getRowKey", "measureColumnWidth", "expandedKeys", "customRow", "rowExpandable", "childrenColumnName"],
    setup(e, r) {
      let {
        slots: i
      } = r;
      const d = n(tl, {
          onColumnResize: () => {}
        }),
        s = Ot(),
        c = Jt(),
        u = (p = H(e, "data"), v = H(e, "childrenColumnName"), f = H(e, "expandedKeys"), y = H(e, "getRowKey"), l((() => {
          const e = v.value,
            t = f.value,
            l = p.value;
          if (null == t ? void 0 : t.size) {
            const n = [];
            for (let o = 0; o < (null == l ? void 0 : l.length); o += 1) {
              const a = l[o];
              n.push(...el(a, 0, e, t, y.value, o))
            }
            return n
          }
          return null == l ? void 0 : l.map(((e, t) => ({
            record: e,
            indent: 0,
            index: t
          })))
        })));
      var p, v, f, y;
      const h = o(-1),
        m = o(-1);
      let g;
      return (e => {
        t(jt, e)
      })({
        startRow: h,
        endRow: m,
        onHover: (e, t) => {
          clearTimeout(g), g = setTimeout((() => {
            h.value = e, m.value = t
          }), 100)
        }
      }), () => {
        var t;
        const {
          data: l,
          getRowKey: n,
          measureColumnWidth: o,
          expandedKeys: r,
          customRow: p,
          rowExpandable: v,
          childrenColumnName: f
        } = e, {
          onColumnResize: y
        } = d, {
          prefixCls: h,
          getComponent: m
        } = s, {
          flattenColumns: g
        } = c, b = m(["body", "wrapper"], "tbody"), x = m(["body", "row"], "tr"), w = m(["body", "cell"], "td");
        let C;
        C = l.length ? u.value.map(((e, t) => {
          const {
            record: l,
            indent: o,
            index: i
          } = e, d = n(l, t);
          return a(Zt, {
            key: d,
            rowKey: d,
            record: l,
            recordKey: d,
            index: t,
            renderIndex: i,
            rowComponent: x,
            cellComponent: w,
            expandedKeys: r,
            customRow: p,
            getRowKey: n,
            rowExpandable: v,
            childrenColumnName: f,
            indent: o
          }, null)
        })) : a(Yt, {
          expanded: !0,
          class: `${h}-placeholder`,
          prefixCls: h,
          component: x,
          cellComponent: w,
          colSpan: g.length,
          isEmpty: !0
        }, {
          default: () => [null === (t = i.emptyNode) || void 0 === t ? void 0 : t.call(i)]
        });
        const S = Rt(g);
        return a(b, {
          class: `${h}-tbody`
        }, {
          default: () => [o && a("tr", {
            "aria-hidden": "true",
            class: `${h}-measure-row`,
            style: {
              height: 0,
              fontSize: 0
            }
          }, [S.map((e => a(qt, {
            key: e,
            columnKey: e,
            onColumnResize: y
          }, null)))]), C]
        })
      }
    }
  }),
  nl = {};

function ol(e) {
  return e.reduce(((e, t) => {
    const {
      fixed: l
    } = t, n = !0 === l ? "left" : l, o = t.children;
    return o && o.length > 0 ? [...e, ...ol(o).map((e => d({
      fixed: n
    }, e)))] : [...e, d(d({}, t), {
      fixed: n
    })]
  }), [])
}

function al(e) {
  return e.map((e => {
    const {
      fixed: t
    } = e, l = function(e, t) {
      var l = {};
      for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (l[n] = e[n]);
      if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
        var o = 0;
        for (n = Object.getOwnPropertySymbols(e); o < n.length; o++) t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (l[n[o]] = e[n[o]])
      }
      return l
    }(e, ["fixed"]);
    let n = t;
    return "left" === t ? n = "right" : "right" === t && (n = "left"), d({
      fixed: n
    }, l)
  }))
}

function rl(e) {
  const t = o(e);
  let l;
  const n = o([]);
  return j((() => {
    R.cancel(l)
  })), [t, function(e) {
    n.value.push(e), R.cancel(l), l = R((() => {
      const e = n.value;
      n.value = [], e.forEach((e => {
        t.value = e(t.value)
      }))
    }))
  }]
}
var il = function(e, t) {
  var l = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (l[n] = e[n]);
  if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
    var o = 0;
    for (n = Object.getOwnPropertySymbols(e); o < n.length; o++) t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (l[n[o]] = e[n[o]])
  }
  return l
};

function dl(e) {
  let {
    colWidths: t,
    columns: l,
    columCount: n
  } = e;
  const o = [];
  let r = !1;
  for (let i = (n || l.length) - 1; i >= 0; i -= 1) {
    const e = t[i],
      n = l && l[i],
      d = n && n[Ht];
    if (e || d || r) {
      const t = d || {},
        {
          columnType: l
        } = t,
        n = il(t, ["columnType"]);
      o.unshift(a("col", f({
        key: i,
        style: {
          width: "number" == typeof e ? `${e}px` : e
        }
      }, n), null)), r = !0
    }
  }
  return a("colgroup", null, [o])
}

function sl(e, t) {
  let {
    slots: l
  } = t;
  var n;
  return a("div", null, [null === (n = l.default) || void 0 === n ? void 0 : n.call(l)])
}
sl.displayName = "Panel";
let cl = 0;
const ul = e({
    name: "TableSummary",
    props: ["fixed"],
    setup(e, t) {
      let {
        slots: n
      } = t;
      const o = Ot(),
        a = "table-summary-uni-key-" + ++cl,
        r = l((() => "" === e.fixed || e.fixed));
      return O((() => {
        o.summaryCollect(a, r.value)
      })), j((() => {
        o.summaryCollect(a, !1)
      })), () => {
        var e;
        return null === (e = n.default) || void 0 === e ? void 0 : e.call(n)
      }
    }
  }),
  pl = e({
    compatConfig: {
      MODE: 3
    },
    name: "ATableSummaryRow",
    setup(e, t) {
      let {
        slots: l
      } = t;
      return () => {
        var e;
        return a("tr", null, [null === (e = l.default) || void 0 === e ? void 0 : e.call(l)])
      }
    }
  }),
  vl = Symbol("SummaryContextProps"),
  fl = e({
    name: "ATableSummaryCell",
    props: ["index", "colSpan", "rowSpan", "align"],
    setup(e, t) {
      let {
        attrs: l,
        slots: o
      } = t;
      const r = Ot(),
        i = n(vl, {});
      return () => {
        const {
          index: t,
          colSpan: n = 1,
          rowSpan: d,
          align: s
        } = e, {
          prefixCls: c,
          direction: u
        } = r, {
          scrollColumnIndex: p,
          stickyOffsets: v,
          flattenColumns: y
        } = i, h = t + n - 1 + 1 === p ? n + 1 : n, m = Mt(t, t + h - 1, y, v, u);
        return a(Lt, f({
          class: l.class,
          index: t,
          component: "td",
          prefixCls: c,
          record: null,
          dataIndex: null,
          align: s,
          colSpan: h,
          rowSpan: d,
          customRender: () => {
            var e;
            return null === (e = o.default) || void 0 === e ? void 0 : e.call(o)
          }
        }, m), null)
      }
    }
  }),
  yl = e({
    name: "TableFooter",
    inheritAttrs: !1,
    props: ["stickyOffsets", "flattenColumns"],
    setup(e, n) {
      let {
        slots: o
      } = n;
      const r = Ot();
      return (e => {
        t(vl, e)
      })(s({
        stickyOffsets: H(e, "stickyOffsets"),
        flattenColumns: H(e, "flattenColumns"),
        scrollColumnIndex: l((() => {
          const t = e.flattenColumns.length - 1,
            l = e.flattenColumns[t];
          return (null == l ? void 0 : l.scrollbar) ? t : null
        }))
      })), () => {
        var e;
        const {
          prefixCls: t
        } = r;
        return a("tfoot", {
          class: `${t}-summary`
        }, [null === (e = o.default) || void 0 === e ? void 0 : e.call(o)])
      }
    }
  }),
  hl = ul;

function ml(e) {
  let {
    prefixCls: t,
    record: l,
    onExpand: n,
    expanded: o,
    expandable: r
  } = e;
  const i = `${t}-row-expand-icon`;
  if (!r) return a("span", {
    class: [i, `${t}-row-spaced`]
  }, null);
  return a("span", {
    class: {
      [i]: !0,
      [`${t}-row-expanded`]: o,
      [`${t}-row-collapsed`]: !o
    },
    onClick: e => {
      n(l, e), e.stopPropagation()
    }
  }, null)
}
const gl = e({
    name: "StickyScrollBar",
    inheritAttrs: !1,
    props: ["offsetScroll", "container", "scrollBodyRef", "scrollBodySizeInfo"],
    emits: ["scroll"],
    setup(e, t) {
      let {
        emit: l,
        expose: n
      } = t;
      const r = Ot(),
        i = o(0),
        s = o(0),
        c = o(0);
      O((() => {
        i.value = e.scrollBodySizeInfo.scrollWidth || 0, s.value = e.scrollBodySizeInfo.clientWidth || 0, c.value = i.value && s.value * (s.value / i.value)
      }), {
        flush: "post"
      });
      const p = o(),
        [v, f] = rl({
          scrollLeft: 0,
          isHiddenScrollBar: !0
        }),
        h = I({
          delta: 0,
          x: 0
        }),
        g = o(!1),
        b = () => {
          g.value = !1
        },
        x = e => {
          h.value = {
            delta: e.pageX - v.value.scrollLeft,
            x: 0
          }, g.value = !0, e.preventDefault()
        },
        w = e => {
          const {
            buttons: t
          } = e || (null === window || void 0 === window ? void 0 : window.event);
          if (!g.value || 0 === t) return void(g.value && (g.value = !1));
          let n = h.value.x + e.pageX - h.value.x - h.value.delta;
          n <= 0 && (n = 0), n + c.value >= s.value && (n = s.value - c.value), l("scroll", {
            scrollLeft: n / s.value * (i.value + 2)
          }), h.value.x = e.pageX
        },
        C = () => {
          if (!e.scrollBodyRef.value) return;
          const t = L(e.scrollBodyRef.value).top,
            l = t + e.scrollBodyRef.value.offsetHeight,
            n = e.container === window ? document.documentElement.scrollTop + window.innerHeight : L(e.container).top + e.container.clientHeight;
          l - z() <= n || t >= n - e.offsetScroll ? f((e => d(d({}, e), {
            isHiddenScrollBar: !0
          }))) : f((e => d(d({}, e), {
            isHiddenScrollBar: !1
          })))
        };
      n({
        setScrollLeft: e => {
          f((t => d(d({}, t), {
            scrollLeft: e / i.value * s.value || 0
          })))
        }
      });
      let S = null,
        $ = null,
        k = null,
        K = null;
      u((() => {
        S = P(document.body, "mouseup", b, !1), $ = P(document.body, "mousemove", w, !1), k = P(window, "resize", C, !1)
      })), F((() => {
        M((() => {
          C()
        }))
      })), u((() => {
        setTimeout((() => {
          m([c, g], (() => {
            C()
          }), {
            immediate: !0,
            flush: "post"
          })
        }))
      })), m((() => e.container), (() => {
        null == K || K.remove(), K = P(e.container, "scroll", C, !1)
      }), {
        immediate: !0,
        flush: "post"
      }), j((() => {
        null == S || S.remove(), null == $ || $.remove(), null == K || K.remove(), null == k || k.remove()
      })), m((() => d({}, v.value)), ((t, l) => {
        t.isHiddenScrollBar === (null == l ? void 0 : l.isHiddenScrollBar) || t.isHiddenScrollBar || f((t => {
          const l = e.scrollBodyRef.value;
          return l ? d(d({}, t), {
            scrollLeft: l.scrollLeft / l.scrollWidth * l.clientWidth
          }) : t
        }))
      }), {
        immediate: !0
      });
      const E = z();
      return () => {
        if (i.value <= s.value || !c.value || v.value.isHiddenScrollBar) return null;
        const {
          prefixCls: t
        } = r;
        return a("div", {
          style: {
            height: `${E}px`,
            width: `${s.value}px`,
            bottom: `${e.offsetScroll}px`
          },
          class: `${t}-sticky-scroll`
        }, [a("div", {
          onMousedown: x,
          ref: p,
          class: y(`${t}-sticky-scroll-bar`, {
            [`${t}-sticky-scroll-bar-active`]: g.value
          }),
          style: {
            width: `${c.value}px`,
            transform: `translate3d(${v.value.scrollLeft}px, 0, 0)`
          }
        }, null)])
      }
    }
  }),
  bl = W() ? window : null;
const xl = e({
  name: "FixedHolder",
  inheritAttrs: !1,
  props: ["columns", "flattenColumns", "stickyOffsets", "customHeaderRow", "noData", "maxContentScroll", "colWidths", "columCount", "direction", "fixHeader", "stickyTopOffset", "stickyBottomOffset", "stickyClassName"],
  emits: ["scroll"],
  setup(e, t) {
    let {
      attrs: n,
      slots: o,
      emit: r
    } = t;
    const i = Ot(),
      s = l((() => i.isSticky && !e.fixHeader ? 0 : i.scrollbarSize)),
      c = I(),
      p = e => {
        const {
          currentTarget: t,
          deltaX: l
        } = e;
        l && (r("scroll", {
          currentTarget: t,
          scrollLeft: t.scrollLeft + l
        }), e.preventDefault())
      },
      v = I();
    u((() => {
      M((() => {
        v.value = P(c.value, "wheel", p)
      }))
    })), j((() => {
      var e;
      null === (e = v.value) || void 0 === e || e.remove()
    }));
    const f = l((() => e.flattenColumns.every((e => e.width && 0 !== e.width && "0px" !== e.width)))),
      h = I([]),
      m = I([]);
    O((() => {
      const t = e.flattenColumns[e.flattenColumns.length - 1],
        l = {
          fixed: t ? t.fixed : null,
          scrollbar: !0,
          customHeaderCell: () => ({
            class: `${i.prefixCls}-cell-scrollbar`
          })
        };
      h.value = s.value ? [...e.columns, l] : e.columns, m.value = s.value ? [...e.flattenColumns, l] : e.flattenColumns
    }));
    const g = l((() => {
        const {
          stickyOffsets: t,
          direction: l
        } = e, {
          right: n,
          left: o
        } = t;
        return d(d({}, t), {
          left: "rtl" === l ? [...o.map((e => e + s.value)), 0] : o,
          right: "rtl" === l ? n : [...n.map((e => e + s.value)), 0],
          isSticky: i.isSticky
        })
      })),
      b = (x = H(e, "colWidths"), w = H(e, "columCount"), l((() => {
        const e = [],
          t = x.value,
          l = w.value;
        for (let n = 0; n < l; n += 1) {
          const l = t[n];
          if (void 0 === l) return null;
          e[n] = l
        }
        return e
      })));
    var x, w;
    return () => {
      var t;
      const {
        noData: l,
        columCount: r,
        stickyTopOffset: u,
        stickyBottomOffset: p,
        stickyClassName: v,
        maxContentScroll: x
      } = e, {
        isSticky: w
      } = i;
      return a("div", {
        style: d({
          overflow: "hidden"
        }, w ? {
          top: `${u}px`,
          bottom: `${p}px`
        } : {}),
        ref: c,
        class: y(n.class, {
          [v]: !!v
        })
      }, [a("table", {
        style: {
          tableLayout: "fixed",
          visibility: l || b.value ? null : "hidden"
        }
      }, [(!l || !x || f.value) && a(dl, {
        colWidths: b.value ? [...b.value, s.value] : [],
        columCount: r + 1,
        columns: m.value
      }, null), null === (t = o.default) || void 0 === t ? void 0 : t.call(o, d(d({}, e), {
        stickyOffsets: g.value,
        columns: h.value,
        flattenColumns: m.value
      }))])])
    }
  }
});

function wl(e) {
  for (var t = arguments.length, l = new Array(t > 1 ? t - 1 : 0), n = 1; n < t; n++) l[n - 1] = arguments[n];
  return s(function(e) {
    for (var t = -1, l = null == e ? 0 : e.length, n = {}; ++t < l;) {
      var o = e[t];
      n[o[0]] = o[1]
    }
    return n
  }(l.map((t => [t, H(e, t)]))))
}
const Cl = [],
  Sl = {},
  $l = "rc-table-internal-hook",
  kl = e({
    name: "VcTable",
    inheritAttrs: !1,
    props: ["prefixCls", "data", "columns", "rowKey", "tableLayout", "scroll", "rowClassName", "title", "footer", "id", "showHeader", "components", "customRow", "customHeaderRow", "direction", "expandFixed", "expandColumnWidth", "expandedRowKeys", "defaultExpandedRowKeys", "expandedRowRender", "expandRowByClick", "expandIcon", "onExpand", "onExpandedRowsChange", "onUpdate:expandedRowKeys", "defaultExpandAllRows", "indentSize", "expandIconColumnIndex", "expandedRowClassName", "childrenColumnName", "rowExpandable", "sticky", "transformColumns", "internalHooks", "internalRefs", "canExpandable", "onUpdateInternalRefs", "transformCellText"],
    emits: ["expand", "expandedRowsChange", "updateInternalRefs", "update:expandedRowKeys"],
    setup(e, n) {
      let {
        attrs: r,
        slots: i,
        emit: c
      } = n;
      const g = l((() => e.data || Cl)),
        b = l((() => !!g.value.length)),
        x = l((() => Tt(e.components, {}))),
        C = (e, t) => Pt(x.value, e) || t,
        S = l((() => {
          const t = e.rowKey;
          return "function" == typeof t ? t : e => e && e[t]
        })),
        $ = l((() => e.expandIcon || ml)),
        k = l((() => e.childrenColumnName || "children")),
        K = l((() => e.expandedRowRender ? "row" : !(!e.canExpandable && !g.value.some((e => e && "object" == typeof e && e[k.value]))) && "nest")),
        E = o([]),
        N = O((() => {
          e.defaultExpandedRowKeys && (E.value = e.defaultExpandedRowKeys), e.defaultExpandAllRows && (E.value = function(e, t, l) {
            const n = [];
            return function e(o) {
              (o || []).forEach(((o, a) => {
                n.push(t(o, a)), e(o[l])
              }))
            }(e), n
          }(g.value, S.value, k.value))
        }));
      N();
      const P = l((() => new Set(e.expandedRowKeys || E.value || []))),
        R = e => {
          const t = S.value(e, g.value.indexOf(e));
          let l;
          const n = P.value.has(t);
          n ? (P.value.delete(t), l = [...P.value]) : l = [...P.value, t], E.value = l, c("expand", !n, e), c("update:expandedRowKeys", l), c("expandedRowsChange", l)
        },
        T = I(0),
        [B, F] = function(e, t) {
          let {
            prefixCls: n,
            columns: o,
            expandable: r,
            expandedKeys: i,
            getRowKey: d,
            onTriggerExpand: s,
            expandIcon: c,
            rowExpandable: u,
            expandIconColumnIndex: p,
            direction: v,
            expandRowByClick: f,
            expandColumnWidth: y,
            expandFixed: h
          } = e;
          const m = Bt(),
            g = l((() => {
              if (r.value) {
                let e = o.value.slice();
                if (!e.includes(nl)) {
                  const t = p.value || 0;
                  t >= 0 && e.splice(t, 0, nl)
                }
                const t = e.indexOf(nl);
                e = e.filter(((e, l) => e !== nl || l === t));
                const l = o.value[t];
                let r;
                r = "left" !== h.value && !h.value || p.value ? "right" !== h.value && !h.value || p.value !== o.value.length ? l ? l.fixed : null : "right" : "left";
                const v = i.value,
                  g = u.value,
                  b = c.value,
                  x = n.value,
                  C = f.value,
                  S = {
                    [Ht]: {
                      class: `${n.value}-expand-icon-col`,
                      columnType: "EXPAND_COLUMN"
                    },
                    title: w(m.value, "expandColumnTitle", {}, (() => [""])),
                    fixed: r,
                    class: `${n.value}-row-expand-icon-cell`,
                    width: y.value,
                    customRender: e => {
                      let {
                        record: t,
                        index: l
                      } = e;
                      const n = d.value(t, l),
                        o = v.has(n),
                        r = !g || g(t),
                        i = b({
                          prefixCls: x,
                          expanded: o,
                          expandable: r,
                          record: t,
                          onExpand: s
                        });
                      return C ? a("span", {
                        onClick: e => e.stopPropagation()
                      }, [i]) : i
                    }
                  };
                return e.map((e => e === nl ? S : e))
              }
              return o.value.filter((e => e !== nl))
            })),
            b = l((() => {
              let e = g.value;
              return t.value && (e = t.value(e)), e.length || (e = [{
                customRender: () => null
              }]), e
            })),
            x = l((() => "rtl" === v.value ? al(ol(b.value)) : ol(b.value)));
          return [b, x]
        }(d(d({}, _(e)), {
          expandable: l((() => !!e.expandedRowRender)),
          expandedKeys: P,
          getRowKey: S,
          onTriggerExpand: R,
          expandIcon: $
        }), l((() => e.internalHooks === $l ? e.transformColumns : null))),
        z = l((() => ({
          columns: B.value,
          flattenColumns: F.value
        }))),
        L = I(),
        W = I(),
        Y = I(),
        q = I({
          scrollWidth: 0,
          clientWidth: 0
        }),
        Q = I(),
        [J, Z] = V(!1),
        [ee, te] = V(!1),
        [le, ne] = rl(new Map),
        oe = l((() => Rt(F.value))),
        ae = l((() => oe.value.map((e => le.value.get(e))))),
        re = l((() => F.value.length)),
        ie = (de = ae, se = re, ce = H(e, "direction"), l((() => {
          const e = [],
            t = [];
          let l = 0,
            n = 0;
          const o = de.value,
            a = se.value,
            r = ce.value;
          for (let i = 0; i < a; i += 1)
            if ("rtl" === r) {
              t[i] = n, n += o[i] || 0;
              const r = a - i - 1;
              e[r] = l, l += o[r] || 0
            } else {
              e[i] = l, l += o[i] || 0;
              const r = a - i - 1;
              t[r] = n, n += o[r] || 0
            } return {
            left: e,
            right: t
          }
        })));
      var de, se, ce;
      const ue = l((() => e.scroll && It(e.scroll.y))),
        pe = l((() => e.scroll && It(e.scroll.x) || Boolean(e.expandFixed))),
        ve = l((() => pe.value && F.value.some((e => {
          let {
            fixed: t
          } = e;
          return t
        })))),
        fe = I(),
        ye = function(e, t) {
          return l((() => {
            const {
              offsetHeader: l = 0,
              offsetSummary: n = 0,
              offsetScroll: o = 0,
              getContainer: a = () => bl
            } = "object" == typeof e.value ? e.value : {}, r = a() || bl, i = !!e.value;
            return {
              isSticky: i,
              stickyClassName: i ? `${t.value}-sticky-holder` : "",
              offsetHeader: l,
              offsetSummary: n,
              offsetScroll: o,
              container: r
            }
          }))
        }(H(e, "sticky"), H(e, "prefixCls")),
        he = s({}),
        me = l((() => {
          const e = Object.values(he)[0];
          return (ue.value || ye.value.isSticky) && e
        })),
        ge = I({}),
        be = I({}),
        xe = I({});
      O((() => {
        ue.value && (be.value = {
          overflowY: "scroll",
          maxHeight: X(e.scroll.y)
        }), pe.value && (ge.value = {
          overflowX: "auto"
        }, ue.value || (be.value = {
          overflowY: "hidden"
        }), xe.value = {
          width: !0 === e.scroll.x ? "auto" : X(e.scroll.x),
          minWidth: "100%"
        })
      }));
      const [we, Ce] = function() {
        const e = I(null),
          t = I();

        function l() {
          clearTimeout(t.value)
        }
        return j((() => {
          l()
        })), [function(n) {
          e.value = n, l(), t.value = setTimeout((() => {
            e.value = null, t.value = void 0
          }), 100)
        }, function() {
          return e.value
        }]
      }();

      function Se(e, t) {
        if (!t) return;
        if ("function" == typeof t) return void t(e);
        const l = t.$el || t;
        l.scrollLeft !== e && (l.scrollLeft = e)
      }
      const $e = t => {
          let {
            currentTarget: l,
            scrollLeft: n
          } = t;
          var o;
          const a = "rtl" === e.direction,
            r = "number" == typeof n ? n : l.scrollLeft,
            i = l || Sl;
          if (Ce() && Ce() !== i || (we(i), Se(r, W.value), Se(r, Y.value), Se(r, Q.value), Se(r, null === (o = fe.value) || void 0 === o ? void 0 : o.setScrollLeft)), l) {
            const {
              scrollWidth: e,
              clientWidth: t
            } = l;
            a ? (Z(-r < e - t), te(-r > 0)) : (Z(r > 0), te(r < e - t))
          }
        },
        ke = () => {
          pe.value && Y.value ? $e({
            currentTarget: Y.value
          }) : (Z(!1), te(!1))
        };
      let Ke;
      const Ee = e => {
          e !== T.value && (ke(), T.value = L.value ? L.value.offsetWidth : e)
        },
        Oe = e => {
          let {
            width: t
          } = e;
          clearTimeout(Ke), 0 !== T.value ? Ke = setTimeout((() => {
            Ee(t)
          }), 100) : Ee(t)
        };
      m([pe, () => e.data, () => e.columns], (() => {
        pe.value && ke()
      }), {
        flush: "post"
      });
      const [Ne, Pe] = V(0);
      u((() => {
        Ft.value = Ft.value || h("position", "sticky")
      })), u((() => {
        M((() => {
          var e, t;
          ke(), Pe(U(Y.value).width), q.value = {
            scrollWidth: (null === (e = Y.value) || void 0 === e ? void 0 : e.scrollWidth) || 0,
            clientWidth: (null === (t = Y.value) || void 0 === t ? void 0 : t.clientWidth) || 0
          }
        }))
      })), p((() => {
        M((() => {
          var e, t;
          const l = (null === (e = Y.value) || void 0 === e ? void 0 : e.scrollWidth) || 0,
            n = (null === (t = Y.value) || void 0 === t ? void 0 : t.clientWidth) || 0;
          q.value.scrollWidth === l && q.value.clientWidth === n || (q.value = {
            scrollWidth: l,
            clientWidth: n
          })
        }))
      })), O((() => {
        e.internalHooks === $l && e.internalRefs && e.onUpdateInternalRefs({
          body: Y.value ? Y.value.$el || Y.value : null
        })
      }), {
        flush: "post"
      });
      const Re = l((() => e.tableLayout ? e.tableLayout : ve.value ? "max-content" === e.scroll.x ? "auto" : "fixed" : ue.value || ye.value.isSticky || F.value.some((e => {
          let {
            ellipsis: t
          } = e;
          return t
        })) ? "fixed" : "auto")),
        Te = () => {
          var e;
          return b.value ? null : (null === (e = i.emptyText) || void 0 === e ? void 0 : e.call(i)) || "No Data"
        };
      (e => {
        t(Et, e)
      })(s(d(d({}, _(wl(e, "prefixCls", "direction", "transformCellText"))), {
        getComponent: C,
        scrollbarSize: Ne,
        fixedInfoList: l((() => F.value.map(((t, l) => Mt(l, l, F.value, ie.value, e.direction))))),
        isSticky: l((() => ye.value.isSticky)),
        summaryCollect: (e, t) => {
          t ? he[e] = t : delete he[e]
        }
      }))), (e => {
        t(Qt, e)
      })(s(d(d({}, _(wl(e, "rowClassName", "expandedRowClassName", "expandRowByClick", "expandedRowRender", "expandIconColumnIndex", "indentSize"))), {
        columns: B,
        flattenColumns: F,
        tableLayout: Re,
        expandIcon: $,
        expandableType: K,
        onTriggerExpand: R
      }))), (e => {
        t(tl, e)
      })({
        onColumnResize: (e, t) => {
          G(L.value) && ne((l => {
            if (l.get(e) !== t) {
              const n = new Map(l);
              return n.set(e, t), n
            }
            return l
          }))
        }
      }), (e => {
        t(Gt, e)
      })({
        componentWidth: T,
        fixHeader: ue,
        fixColumn: ve,
        horizonScroll: pe
      });
      const Ie = () => a(ll, {
          data: g.value,
          measureColumnWidth: ue.value || pe.value || ye.value.isSticky,
          expandedKeys: P.value,
          rowExpandable: e.rowExpandable,
          getRowKey: S.value,
          customRow: e.customRow,
          childrenColumnName: k.value
        }, {
          emptyNode: Te
        }),
        De = () => a(dl, {
          colWidths: F.value.map((e => {
            let {
              width: t
            } = e;
            return t
          })),
          columns: F.value
        }, null);
      return () => {
        var t;
        const {
          prefixCls: l,
          scroll: n,
          tableLayout: o,
          direction: s,
          title: c = i.title,
          footer: u = i.footer,
          id: p,
          showHeader: h,
          customHeaderRow: m
        } = e, {
          isSticky: b,
          offsetHeader: x,
          offsetSummary: w,
          offsetScroll: S,
          stickyClassName: $,
          container: k
        } = ye.value, K = C(["table"], "table"), E = C(["body"]), O = null === (t = i.summary) || void 0 === t ? void 0 : t.call(i, {
          pageData: g.value
        });
        let N = () => null;
        const P = {
          colWidths: ae.value,
          columCount: F.value.length,
          stickyOffsets: ie.value,
          customHeaderRow: m,
          fixHeader: ue.value,
          scroll: n
        };
        if (ue.value || b) {
          let e = () => null;
          "function" == typeof E ? (e = () => E(g.value, {
            scrollbarSize: Ne.value,
            ref: Y,
            onScroll: $e
          }), P.colWidths = F.value.map(((e, t) => {
            let {
              width: l
            } = e;
            const n = t === B.value.length - 1 ? l - Ne.value : l;
            return "number" != typeof n || Number.isNaN(n) ? 0 : n
          }))) : e = () => a("div", {
            style: d(d({}, ge.value), be.value),
            onScroll: $e,
            ref: Y,
            class: y(`${l}-body`)
          }, [a(K, {
            style: d(d({}, xe.value), {
              tableLayout: Re.value
            })
          }, {
            default: () => [De(), Ie(), !me.value && O && a(yl, {
              stickyOffsets: ie.value,
              flattenColumns: F.value
            }, {
              default: () => [O]
            })]
          })]);
          const t = d(d(d({
            noData: !g.value.length,
            maxContentScroll: pe.value && "max-content" === n.x
          }, P), z.value), {
            direction: s,
            stickyClassName: $,
            onScroll: $e
          });
          N = () => a(A, null, [!1 !== h && a(xl, f(f({}, t), {}, {
            stickyTopOffset: x,
            class: `${l}-header`,
            ref: W
          }), {
            default: e => a(A, null, [a(Ut, e, null), "top" === me.value && a(yl, e, {
              default: () => [O]
            })])
          }), e(), me.value && "top" !== me.value && a(xl, f(f({}, t), {}, {
            stickyBottomOffset: w,
            class: `${l}-summary`,
            ref: Q
          }), {
            default: e => a(yl, e, {
              default: () => [O]
            })
          }), b && Y.value && a(gl, {
            ref: fe,
            offsetScroll: S,
            scrollBodyRef: Y,
            onScroll: $e,
            container: k,
            scrollBodySizeInfo: q.value
          }, null)])
        } else N = () => a("div", {
          style: d(d({}, ge.value), be.value),
          class: y(`${l}-content`),
          onScroll: $e,
          ref: Y
        }, [a(K, {
          style: d(d({}, xe.value), {
            tableLayout: Re.value
          })
        }, {
          default: () => [De(), !1 !== h && a(Ut, f(f({}, P), z.value), null), Ie(), O && a(yl, {
            stickyOffsets: ie.value,
            flattenColumns: F.value
          }, {
            default: () => [O]
          })]
        })]);
        const R = v(r, {
            aria: !0,
            data: !0
          }),
          T = () => a("div", f(f({}, R), {}, {
            class: y(l, {
              [`${l}-rtl`]: "rtl" === s,
              [`${l}-ping-left`]: J.value,
              [`${l}-ping-right`]: ee.value,
              [`${l}-layout-fixed`]: "fixed" === o,
              [`${l}-fixed-header`]: ue.value,
              [`${l}-fixed-column`]: ve.value,
              [`${l}-scroll-horizontal`]: pe.value,
              [`${l}-has-fix-left`]: F.value[0] && F.value[0].fixed,
              [`${l}-has-fix-right`]: F.value[re.value - 1] && "right" === F.value[re.value - 1].fixed,
              [r.class]: r.class
            }),
            style: r.style,
            id: p,
            ref: L
          }), [c && a(sl, {
            class: `${l}-title`
          }, {
            default: () => [c(g.value)]
          }), a("div", {
            class: `${l}-container`
          }, [N()]), u && a(sl, {
            class: `${l}-footer`
          }, {
            default: () => [u(g.value)]
          })]);
        return pe.value ? a(D, {
          onResize: Oe
        }, {
          default: T
        }) : T()
      }
    }
  });
const Kl = 10;

function El(e, t, n) {
  const o = l((() => t.value && "object" == typeof t.value ? t.value : {})),
    a = l((() => o.value.total || 0)),
    [r, i] = V((() => ({
      current: "defaultCurrent" in o.value ? o.value.defaultCurrent : 1,
      pageSize: "defaultPageSize" in o.value ? o.value.defaultPageSize : Kl
    }))),
    s = l((() => {
      const t = function() {
          const e = d({}, arguments.length <= 0 ? void 0 : arguments[0]);
          for (let t = 1; t < arguments.length; t++) {
            const l = t < 0 || arguments.length <= t ? void 0 : arguments[t];
            l && Object.keys(l).forEach((t => {
              const n = l[t];
              void 0 !== n && (e[t] = n)
            }))
          }
          return e
        }(r.value, o.value, {
          total: a.value > 0 ? a.value : e.value
        }),
        l = Math.ceil((a.value || e.value) / t.pageSize);
      return t.current > l && (t.current = l || 1), t
    })),
    c = (e, l) => {
      !1 !== t.value && i({
        current: null != e ? e : 1,
        pageSize: l || s.value.pageSize
      })
    },
    u = (e, l) => {
      var a, r;
      t.value && (null === (r = (a = o.value).onChange) || void 0 === r || r.call(a, e, l)), c(e, l), n(e, l || s.value.pageSize)
    };
  return [l((() => !1 === t.value ? {} : d(d({}, s.value), {
    onChange: u
  }))), c]
}
const Ol = {},
  Nl = "SELECT_ALL",
  Pl = "SELECT_INVERT",
  Rl = "SELECT_NONE",
  Tl = [];

function Il(e, t) {
  let l = [];
  return (t || []).forEach((t => {
    l.push(t), t && "object" == typeof t && e in t && (l = [...l, ...Il(e, t[e])])
  })), l
}

function Dl(e, t) {
  const n = l((() => {
      const t = e.value || {},
        {
          checkStrictly: l = !0
        } = t;
      return d(d({}, t), {
        checkStrictly: l
      })
    })),
    [r, i] = nt(n.value.selectedRowKeys || n.value.defaultSelectedRowKeys || Tl, {
      value: l((() => n.value.selectedRowKeys))
    }),
    s = o(new Map),
    c = e => {
      if (n.value.preserveSelectedRowKeys) {
        const l = new Map;
        e.forEach((e => {
          let n = t.getRecordByKey(e);
          !n && s.value.has(e) && (n = s.value.get(e)), l.set(e, n)
        })), s.value = l
      }
    };
  O((() => {
    c(r.value)
  }));
  const u = l((() => n.value.checkStrictly ? null : Me(t.data.value, {
      externalGetKey: t.getRowKey.value,
      childrenPropName: t.childrenColumnName.value
    }).keyEntities)),
    p = l((() => Il(t.childrenColumnName.value, t.pageData.value))),
    v = l((() => {
      const e = new Map,
        l = t.getRowKey.value,
        o = n.value.getCheckboxProps;
      return p.value.forEach(((t, n) => {
        const a = l(t, n),
          r = (o ? o(t) : null) || {};
        e.set(a, r)
      })), e
    })),
    {
      maxLevel: y,
      levelEntities: h
    } = We(u),
    m = e => {
      var l;
      return !!(null === (l = v.value.get(t.getRowKey.value(e))) || void 0 === l ? void 0 : l.disabled)
    },
    g = l((() => {
      if (n.value.checkStrictly) return [r.value || [],
        []
      ];
      const {
        checkedKeys: e,
        halfCheckedKeys: t
      } = _e(r.value, !0, u.value, y.value, h.value, m);
      return [e || [], t]
    })),
    b = l((() => g.value[0])),
    x = l((() => g.value[1])),
    w = l((() => {
      const e = "radio" === n.value.type ? b.value.slice(0, 1) : b.value;
      return new Set(e)
    })),
    C = l((() => "radio" === n.value.type ? new Set : new Set(x.value))),
    [S, $] = V(null),
    k = e => {
      let l, o;
      c(e);
      const {
        preserveSelectedRowKeys: a,
        onChange: r
      } = n.value, {
        getRecordByKey: d
      } = t;
      a ? (l = e, o = e.map((e => s.value.get(e)))) : (l = [], o = [], e.forEach((e => {
        const t = d(e);
        void 0 !== t && (l.push(e), o.push(t))
      }))), i(l), null == r || r(l, o)
    },
    K = (e, l, o, a) => {
      const {
        onSelect: r
      } = n.value, {
        getRecordByKey: i
      } = t || {};
      if (r) {
        const t = o.map((e => i(e)));
        r(i(e), l, t, a)
      }
      k(o)
    },
    E = l((() => {
      const {
        onSelectInvert: e,
        onSelectNone: l,
        selections: o,
        hideSelectAll: a
      } = n.value, {
        data: r,
        pageData: i,
        getRowKey: d,
        locale: s
      } = t;
      if (!o || a) return null;
      return (!0 === o ? [Nl, Pl, Rl] : o).map((t => t === Nl ? {
        key: "all",
        text: s.value.selectionAll,
        onSelect() {
          k(r.value.map(((e, t) => d.value(e, t))).filter((e => {
            const t = v.value.get(e);
            return !(null == t ? void 0 : t.disabled) || w.value.has(e)
          })))
        }
      } : t === Pl ? {
        key: "invert",
        text: s.value.selectInvert,
        onSelect() {
          const t = new Set(w.value);
          i.value.forEach(((e, l) => {
            const n = d.value(e, l),
              o = v.value.get(n);
            (null == o ? void 0 : o.disabled) || (t.has(n) ? t.delete(n) : t.add(n))
          }));
          const l = Array.from(t);
          e && (N(!1, "Table", "`onSelectInvert` will be removed in future. Please use `onChange` instead."), e(l)), k(l)
        }
      } : t === Rl ? {
        key: "none",
        text: s.value.selectNone,
        onSelect() {
          null == l || l(), k(Array.from(w.value).filter((e => {
            const t = v.value.get(e);
            return null == t ? void 0 : t.disabled
          })))
        }
      } : t))
    })),
    P = l((() => p.value.length));
  return [l => {
    var o;
    const {
      onSelectAll: r,
      onSelectMultiple: i,
      columnWidth: s,
      type: c,
      fixed: g,
      renderCell: x,
      hideSelectAll: O,
      checkStrictly: R
    } = n.value, {
      prefixCls: T,
      getRecordByKey: I,
      getRowKey: D,
      expandType: B,
      getPopupContainer: A
    } = t;
    if (!e.value) return l.filter((e => e !== Ol));
    let H = l.slice();
    const j = new Set(w.value),
      F = p.value.map(D.value).filter((e => !v.value.get(e).disabled)),
      z = F.every((e => j.has(e))),
      L = F.some((e => j.has(e))),
      M = () => {
        const e = [];
        z ? F.forEach((t => {
          j.delete(t), e.push(t)
        })) : F.forEach((t => {
          j.has(t) || (j.add(t), e.push(t))
        }));
        const t = Array.from(j);
        null == r || r(!z, t.map((e => I(e))), e.map((e => I(e)))), k(t)
      };
    let W, _;
    if ("radio" !== c) {
      let e;
      if (E.value) {
        const t = a(Y, {
          getPopupContainer: A.value
        }, {
          default: () => [E.value.map(((e, t) => {
            const {
              key: l,
              text: n,
              onSelect: o
            } = e;
            return a(Y.Item, {
              key: l || t,
              onClick: () => {
                null == o || o(F)
              }
            }, {
              default: () => [n]
            })
          }))]
        });
        e = a("div", {
          class: `${T.value}-selection-extra`
        }, [a(q, {
          overlay: t,
          getPopupContainer: A.value
        }, {
          default: () => [a("span", null, [a(Q, null, null)])]
        })])
      }
      const t = p.value.map(((e, t) => {
          const l = D.value(e, t),
            n = v.value.get(l) || {};
          return d({
            checked: j.has(l)
          }, n)
        })).filter((e => {
          let {
            disabled: t
          } = e;
          return t
        })),
        l = !!t.length && t.length === P.value,
        n = l && t.every((e => {
          let {
            checked: t
          } = e;
          return t
        })),
        o = l && t.some((e => {
          let {
            checked: t
          } = e;
          return t
        }));
      W = !O && a("div", {
        class: `${T.value}-selection`
      }, [a(J, {
        checked: l ? n : !!P.value && z,
        indeterminate: l ? !n && o : !z && L,
        onChange: M,
        disabled: 0 === P.value || l,
        "aria-label": e ? "Custom selection" : "Select all",
        skipGroup: !0
      }, null), e])
    }
    _ = "radio" === c ? e => {
      let {
        record: t,
        index: l
      } = e;
      const n = D.value(t, l),
        o = j.has(n);
      return {
        node: a(ot, f(f({}, v.value.get(n)), {}, {
          checked: o,
          onClick: e => e.stopPropagation(),
          onChange: e => {
            j.has(n) || K(n, !0, [n], e.nativeEvent)
          }
        }), null),
        checked: o
      }
    } : e => {
      let {
        record: t,
        index: l
      } = e;
      var n;
      const o = D.value(t, l),
        r = j.has(o),
        d = C.value.has(o),
        s = v.value.get(o);
      let c;
      return "nest" === B.value ? (c = d, N("boolean" != typeof(null == s ? void 0 : s.indeterminate), "Table", "set `indeterminate` using `rowSelection.getCheckboxProps` is not allowed with tree structured dataSource.")) : c = null !== (n = null == s ? void 0 : s.indeterminate) && void 0 !== n ? n : d, {
        node: a(J, f(f({}, s), {}, {
          indeterminate: c,
          checked: r,
          skipGroup: !0,
          onClick: e => e.stopPropagation(),
          onChange: e => {
            let {
              nativeEvent: t
            } = e;
            const {
              shiftKey: l
            } = t;
            let n = -1,
              a = -1;
            if (l && R) {
              const e = new Set([S.value, o]);
              F.some(((t, l) => {
                if (e.has(t)) {
                  if (-1 !== n) return a = l, !0;
                  n = l
                }
                return !1
              }))
            }
            if (-1 !== a && n !== a && R) {
              const e = F.slice(n, a + 1),
                t = [];
              r ? e.forEach((e => {
                j.has(e) && (t.push(e), j.delete(e))
              })) : e.forEach((e => {
                j.has(e) || (t.push(e), j.add(e))
              }));
              const l = Array.from(j);
              null == i || i(!r, l.map((e => I(e))), t.map((e => I(e)))), k(l)
            } else {
              const e = b.value;
              if (R) {
                const l = r ? Ve(e, o) : Xe(e, o);
                K(o, !r, l, t)
              } else {
                const l = _e([...e, o], !0, u.value, y.value, h.value, m),
                  {
                    checkedKeys: n,
                    halfCheckedKeys: a
                  } = l;
                let i = n;
                if (r) {
                  const e = new Set(n);
                  e.delete(o), i = _e(Array.from(e), {
                    halfCheckedKeys: a
                  }, u.value, y.value, h.value, m).checkedKeys
                }
                K(o, !r, i, t)
              }
            }
            $(o)
          }
        }), null),
        checked: r
      }
    };
    if (!H.includes(Ol))
      if (0 === H.findIndex((e => {
          var t;
          return "EXPAND_COLUMN" === (null === (t = e[Ht]) || void 0 === t ? void 0 : t.columnType)
        }))) {
        const [e, ...t] = H;
        H = [e, Ol, ...t]
      } else H = [Ol, ...H];
    const V = H.indexOf(Ol);
    H = H.filter(((e, t) => e !== Ol || t === V));
    const X = H[V - 1],
      U = H[V + 1];
    let G = g;
    void 0 === G && (void 0 !== (null == U ? void 0 : U.fixed) ? G = U.fixed : void 0 !== (null == X ? void 0 : X.fixed) && (G = X.fixed)), G && X && "EXPAND_COLUMN" === (null === (o = X[Ht]) || void 0 === o ? void 0 : o.columnType) && void 0 === X.fixed && (X.fixed = G);
    const Z = {
      fixed: G,
      width: s,
      className: `${T.value}-selection-column`,
      title: n.value.columnTitle || W,
      customRender: e => {
        let {
          record: t,
          index: l
        } = e;
        const {
          node: n,
          checked: o
        } = _({
          record: t,
          index: l
        });
        return x ? x(o, t, l, n) : n
      },
      [Ht]: {
        class: `${T.value}-selection-col`
      }
    };
    return H.map((e => e === Ol ? Z : e))
  }, w]
}
var Bl = function(e, t) {
  var l = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (l[n] = e[n]);
  if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
    var o = 0;
    for (n = Object.getOwnPropertySymbols(e); o < n.length; o++) t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (l[n[o]] = e[n[o]])
  }
  return l
};

function Al(e, t) {
  return "key" in e && void 0 !== e.key && null !== e.key ? e.key : e.dataIndex ? Array.isArray(e.dataIndex) ? e.dataIndex.join(".") : e.dataIndex : t
}

function Hl(e, t) {
  return t ? `${t}-${e}` : `${e}`
}

function jl(e, t) {
  return "function" == typeof e ? e(t) : e
}

function Fl() {
  const e = C(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []),
    t = [];
  return e.forEach((e => {
    var l, n, o, a;
    if (!e) return;
    const r = e.key,
      i = (null === (l = e.props) || void 0 === l ? void 0 : l.style) || {},
      s = (null === (n = e.props) || void 0 === n ? void 0 : n.class) || "",
      c = e.props || {};
    for (const [t, d] of Object.entries(c)) c[Z(t)] = d;
    const u = e.children || {},
      {
        default: p
      } = u,
      v = Bl(u, ["default"]),
      f = d(d(d({}, v), c), {
        style: i,
        class: s
      });
    if (r && (f.key = r), null === (o = e.type) || void 0 === o ? void 0 : o.__ANT_TABLE_COLUMN_GROUP) f.children = Fl("function" == typeof p ? p() : p);
    else {
      const t = null === (a = e.children) || void 0 === a ? void 0 : a.default;
      f.customRender = f.customRender || t
    }
    t.push(f)
  })), t
}
const zl = "ascend",
  Ll = "descend";

function Ml(e) {
  return "object" == typeof e.sorter && "number" == typeof e.sorter.multiple && e.sorter.multiple
}

function Wl(e) {
  return "function" == typeof e ? e : !(!e || "object" != typeof e || !e.compare) && e.compare
}

function _l(e, t, l) {
  let n = [];

  function o(e, t) {
    n.push({
      column: e,
      key: Al(e, t),
      multiplePriority: Ml(e),
      sortOrder: e.sortOrder
    })
  }
  return (e || []).forEach(((e, a) => {
    const r = Hl(a, l);
    e.children ? ("sortOrder" in e && o(e, r), n = [...n, ..._l(e.children, t, r)]) : e.sorter && ("sortOrder" in e ? o(e, r) : t && e.defaultSortOrder && n.push({
      column: e,
      key: Al(e, r),
      multiplePriority: Ml(e),
      sortOrder: e.defaultSortOrder
    }))
  })), n
}

function Vl(e, t, l, n, o, r, i, s) {
  return (t || []).map(((t, c) => {
    const u = Hl(c, s);
    let p = t;
    if (p.sorter) {
      const s = p.sortDirections || o,
        c = void 0 === p.showSorterTooltip ? i : p.showSorterTooltip,
        v = Al(p, u),
        f = l.find((e => {
          let {
            key: t
          } = e;
          return t === v
        })),
        h = f ? f.sortOrder : null,
        m = function(e, t) {
          return t ? e[e.indexOf(t) + 1] : e[0]
        }(s, h),
        g = s.includes(zl) && a(at, {
          class: y(`${e}-column-sorter-up`, {
            active: h === zl
          }),
          role: "presentation"
        }, null),
        b = s.includes(Ll) && a(rt, {
          role: "presentation",
          class: y(`${e}-column-sorter-down`, {
            active: h === Ll
          })
        }, null),
        {
          cancelSort: x,
          triggerAsc: w,
          triggerDesc: C
        } = r || {};
      let S = x;
      m === Ll ? S = C : m === zl && (S = w);
      const $ = "object" == typeof c ? c : {
        title: S
      };
      p = d(d({}, p), {
        className: y(p.className, {
          [`${e}-column-sort`]: h
        }),
        title: l => {
          const n = a("div", {
            class: `${e}-column-sorters`
          }, [a("span", {
            class: `${e}-column-title`
          }, [jl(t.title, l)]), a("span", {
            class: y(`${e}-column-sorter`, {
              [`${e}-column-sorter-full`]: !(!g || !b)
            })
          }, [a("span", {
            class: `${e}-column-sorter-inner`
          }, [g, b])])]);
          return c ? a(te, $, {
            default: () => [n]
          }) : n
        },
        customHeaderCell: l => {
          const o = t.customHeaderCell && t.customHeaderCell(l) || {},
            a = o.onClick,
            r = o.onKeydown;
          return o.onClick = e => {
            n({
              column: t,
              key: v,
              sortOrder: m,
              multiplePriority: Ml(t)
            }), a && a(e)
          }, o.onKeydown = e => {
            e.keyCode === ee.ENTER && (n({
              column: t,
              key: v,
              sortOrder: m,
              multiplePriority: Ml(t)
            }), null == r || r(e))
          }, h && (o["aria-sort"] = "ascend" === h ? "ascending" : "descending"), o.class = y(o.class, `${e}-column-has-sorters`), o.tabindex = 0, o
        }
      })
    }
    return "children" in p && (p = d(d({}, p), {
      children: Vl(e, p.children, l, n, o, r, i, u)
    })), p
  }))
}

function Xl(e) {
  const {
    column: t,
    sortOrder: l
  } = e;
  return {
    column: t,
    order: l,
    field: t.dataIndex,
    columnKey: t.key
  }
}

function Ul(e) {
  const t = e.filter((e => {
    let {
      sortOrder: t
    } = e;
    return t
  })).map(Xl);
  return 0 === t.length && e.length ? d(d({}, Xl(e[e.length - 1])), {
    column: void 0
  }) : t.length <= 1 ? t[0] || {} : t
}

function Gl(e, t, l) {
  const n = t.slice().sort(((e, t) => t.multiplePriority - e.multiplePriority)),
    o = e.slice(),
    a = n.filter((e => {
      let {
        column: {
          sorter: t
        },
        sortOrder: l
      } = e;
      return Wl(t) && l
    }));
  return a.length ? o.sort(((e, t) => {
    for (let l = 0; l < a.length; l += 1) {
      const n = a[l],
        {
          column: {
            sorter: o
          },
          sortOrder: r
        } = n,
        i = Wl(o);
      if (i && r) {
        const l = i(e, t, r);
        if (0 !== l) return r === zl ? l : -l
      }
    }
    return 0
  })).map((e => {
    const n = e[l];
    return n ? d(d({}, e), {
      [l]: Gl(n, t, l)
    }) : e
  })) : o
}

function Yl(e) {
  let {
    prefixCls: t,
    mergedColumns: n,
    onSorterChange: o,
    sortDirections: a,
    tableLocale: r,
    showSorterTooltip: i
  } = e;
  const [s, c] = V(_l(n.value, !0)), u = l((() => {
    let e = !0;
    const t = _l(n.value, !1);
    if (!t.length) return s.value;
    const l = [];

    function o(t) {
      e ? l.push(t) : l.push(d(d({}, t), {
        sortOrder: null
      }))
    }
    let a = null;
    return t.forEach((t => {
      null === a ? (o(t), t.sortOrder && (!1 === t.multiplePriority ? e = !1 : a = !0)) : (a && !1 !== t.multiplePriority || (e = !1), o(t))
    })), l
  })), p = l((() => {
    const e = u.value.map((e => {
      let {
        column: t,
        sortOrder: l
      } = e;
      return {
        column: t,
        order: l
      }
    }));
    return {
      sortColumns: e,
      sortColumn: e[0] && e[0].column,
      sortOrder: e[0] && e[0].order
    }
  }));

  function v(e) {
    let t;
    t = !1 !== e.multiplePriority && u.value.length && !1 !== u.value[0].multiplePriority ? [...u.value.filter((t => {
      let {
        key: l
      } = t;
      return l !== e.key
    })), e] : [e], c(t), o(Ul(t), t)
  }
  const f = l((() => Ul(u.value)));
  return [e => Vl(t.value, e, u.value, v, a.value, r.value, i.value), u, p, f]
}
var ql = {
  icon: {
    tag: "svg",
    attrs: {
      viewBox: "64 64 896 896",
      focusable: "false"
    },
    children: [{
      tag: "path",
      attrs: {
        d: "M349 838c0 17.7 14.2 32 31.8 32h262.4c17.6 0 31.8-14.3 31.8-32V642H349v196zm531.1-684H143.9c-24.5 0-39.8 26.7-27.5 48l221.3 376h348.8l221.3-376c12.1-21.3-3.2-48-27.7-48z"
      }
    }]
  },
  name: "filter",
  theme: "filled"
};

function Ql(e) {
  for (var t = 1; t < arguments.length; t++) {
    var l = null != arguments[t] ? Object(arguments[t]) : {},
      n = Object.keys(l);
    "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(l).filter((function(e) {
      return Object.getOwnPropertyDescriptor(l, e).enumerable
    })))), n.forEach((function(t) {
      Jl(e, t, l[t])
    }))
  }
  return e
}

function Jl(e, t, l) {
  return t in e ? Object.defineProperty(e, t, {
    value: l,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = l, e
}
var Zl = function(e, t) {
  var l = Ql({}, e, t.attrs);
  return a(le, Ql({}, l, {
    icon: ql
  }), null)
};
Zl.displayName = "FilterFilled", Zl.inheritAttrs = !1;
const en = e => {
    const {
      keyCode: t
    } = e;
    t === ee.ENTER && e.stopPropagation()
  },
  tn = (e, t) => {
    let {
      slots: l
    } = t;
    var n;
    return a("div", {
      onClick: e => e.stopPropagation(),
      onKeydown: en
    }, [null === (n = l.default) || void 0 === n ? void 0 : n.call(l)])
  },
  ln = e({
    compatConfig: {
      MODE: 3
    },
    name: "FilterSearch",
    inheritAttrs: !1,
    props: {
      value: oe(),
      onChange: re(),
      filterSearch: ae([Boolean, Function]),
      tablePrefixCls: oe(),
      locale: ne()
    },
    setup: e => () => {
      const {
        value: t,
        onChange: l,
        filterSearch: n,
        tablePrefixCls: o,
        locale: r
      } = e;
      return n ? a("div", {
        class: `${o}-filter-dropdown-search`
      }, [a(ie, {
        placeholder: r.filterSearchPlaceholder,
        onChange: l,
        value: t,
        htmlSize: 1,
        class: `${o}-filter-dropdown-search-input`
      }, {
        prefix: () => a(de, null, null)
      })]) : null
    }
  });
var nn = function(e, t) {
  var l = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (l[n] = e[n]);
  if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
    var o = 0;
    for (n = Object.getOwnPropertySymbols(e); o < n.length; o++) t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (l[n[o]] = e[n[o]])
  }
  return l
};
const on = e({
  compatConfig: {
    MODE: 3
  },
  name: "MotionTreeNode",
  inheritAttrs: !1,
  props: d(d({}, xt), {
    active: Boolean,
    motion: Object,
    motionNodes: {
      type: Array
    },
    onMotionStart: Function,
    onMotionEnd: Function,
    motionType: String
  }),
  setup(e, t) {
    let {
      attrs: n,
      slots: r
    } = t;
    const i = o(!0),
      d = ht(),
      s = o(!1),
      c = l((() => e.motion ? e.motion : se())),
      p = (t, l) => {
        var n, o, a, r;
        "appear" === l ? null === (o = null === (n = c.value) || void 0 === n ? void 0 : n.onAfterEnter) || void 0 === o || o.call(n, t) : "leave" === l && (null === (r = null === (a = c.value) || void 0 === a ? void 0 : a.onAfterLeave) || void 0 === r || r.call(a, t)), s.value || e.onMotionEnd(), s.value = !0
      };
    return m((() => e.motionNodes), (() => {
      e.motionNodes && "hide" === e.motionType && i.value && M((() => {
        i.value = !1
      }))
    }), {
      immediate: !0,
      flush: "post"
    }), u((() => {
      e.motionNodes && e.onMotionStart()
    })), j((() => {
      e.motionNodes && p()
    })), () => {
      const {
        motion: t,
        motionNodes: l,
        motionType: o,
        active: s,
        eventKey: u
      } = e, v = nn(e, ["motion", "motionNodes", "motionType", "active", "eventKey"]);
      return l ? a(ce, f(f({}, c.value), {}, {
        appear: "show" === o,
        onAfterAppear: e => p(e, "appear"),
        onAfterLeave: e => p(e, "leave")
      }), {
        default: () => [ue(a("div", {
          class: `${d.value.prefixCls}-treenode-motion`
        }, [l.map((e => {
          const t = nn(e.data, []),
            {
              title: l,
              key: n,
              isStart: o,
              isEnd: i
            } = e;
          return delete t.children, a(Kt, f(f({}, t), {}, {
            title: l,
            active: s,
            data: e.data,
            key: n,
            eventKey: n,
            isStart: o,
            isEnd: i
          }), r)
        }))]), [
          [pe, i.value]
        ])]
      }) : a(Kt, f(f({
        class: n.class,
        style: n.style
      }, v), {}, {
        active: s,
        eventKey: u
      }), r)
    }
  }
});

function an(e, t, l) {
  const n = e.findIndex((e => e.key === l)),
    o = e[n + 1],
    a = t.findIndex((e => e.key === l));
  if (o) {
    const e = t.findIndex((e => e.key === o.key));
    return t.slice(a + 1, e)
  }
  return t.slice(a + 1)
}
var rn = function(e, t) {
  var l = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (l[n] = e[n]);
  if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
    var o = 0;
    for (n = Object.getOwnPropertySymbols(e); o < n.length; o++) t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (l[n[o]] = e[n[o]])
  }
  return l
};
const dn = {
    width: 0,
    height: 0,
    display: "flex",
    overflow: "hidden",
    opacity: 0,
    border: 0,
    padding: 0,
    margin: 0
  },
  sn = () => {},
  cn = `RC_TREE_MOTION_${Math.random()}`,
  un = {
    key: cn
  },
  pn = {
    key: cn,
    level: 0,
    index: 0,
    pos: "0",
    node: un,
    nodes: [un]
  },
  vn = {
    parent: null,
    children: [],
    pos: pn.pos,
    data: un,
    title: null,
    key: cn,
    isStart: [],
    isEnd: []
  };

function fn(e, t, l, n) {
  return !1 !== t && l ? e.slice(0, Math.ceil(l / n) + 1) : e
}

function yn(e) {
  const {
    key: t,
    pos: l
  } = e;
  return Ue(t, l)
}

function hn(e) {
  let t = String(e.key),
    l = e;
  for (; l.parent;) l = l.parent, t = `${l.key} > ${t}`;
  return t
}
const mn = e({
  compatConfig: {
    MODE: 3
  },
  name: "NodeList",
  inheritAttrs: !1,
  props: wt,
  setup(e, t) {
    let {
      expose: n,
      attrs: r
    } = t;
    const i = I(),
      s = I(),
      {
        expandedKeys: c,
        flattenNodes: u
      } = gt();
    n({
      scrollTo: e => {
        i.value.scrollTo(e)
      },
      getIndentWidth: () => s.value.offsetWidth
    });
    const p = o(u.value),
      v = o([]),
      y = I(null);

    function h() {
      p.value = u.value, v.value = [], y.value = null, e.onListChangeEnd()
    }
    const g = ht();
    m([() => c.value.slice(), u], ((t, l) => {
      let [n, o] = t, [a, r] = l;
      const i = function() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const l = e.length,
          n = t.length;
        if (1 !== Math.abs(l - n)) return {
          add: !1,
          key: null
        };

        function o(e, t) {
          const l = new Map;
          e.forEach((e => {
            l.set(e, !0)
          }));
          const n = t.filter((e => !l.has(e)));
          return 1 === n.length ? n[0] : null
        }
        return l < n ? {
          add: !0,
          key: o(e, t)
        } : {
          add: !1,
          key: o(t, e)
        }
      }(a, n);
      if (null !== i.key) {
        const {
          virtual: t,
          height: l,
          itemHeight: n
        } = e;
        if (i.add) {
          const e = r.findIndex((e => {
              let {
                key: t
              } = e;
              return t === i.key
            })),
            a = fn(an(r, o, i.key), t, l, n),
            d = r.slice();
          d.splice(e + 1, 0, vn), p.value = d, v.value = a, y.value = "show"
        } else {
          const e = o.findIndex((e => {
              let {
                key: t
              } = e;
              return t === i.key
            })),
            a = fn(an(o, r, i.key), t, l, n),
            d = o.slice();
          d.splice(e + 1, 0, vn), p.value = d, v.value = a, y.value = "hide"
        }
      } else r !== o && (p.value = o)
    })), m((() => g.value.dragging), (e => {
      e || h()
    }));
    const b = l((() => void 0 === e.motion ? p.value : u.value)),
      x = () => {
        e.onActiveChange(null)
      };
    return () => {
      const t = d(d({}, e), r),
        {
          prefixCls: l,
          selectable: n,
          checkable: o,
          disabled: c,
          motion: u,
          height: p,
          itemHeight: m,
          virtual: g,
          focusable: w,
          activeItem: C,
          focused: S,
          tabindex: $,
          onKeydown: k,
          onFocus: K,
          onBlur: E,
          onListChangeStart: O,
          onListChangeEnd: N
        } = t,
        P = rn(t, ["prefixCls", "selectable", "checkable", "disabled", "motion", "height", "itemHeight", "virtual", "focusable", "activeItem", "focused", "tabindex", "onKeydown", "onFocus", "onBlur", "onListChangeStart", "onListChangeEnd"]);
      return a(A, null, [S && C && a("span", {
        style: dn,
        "aria-live": "assertive"
      }, [hn(C)]), a("div", null, [a("input", {
        style: dn,
        disabled: !1 === w || c,
        tabindex: !1 !== w ? $ : null,
        onKeydown: k,
        onFocus: K,
        onBlur: E,
        value: "",
        onChange: sn,
        "aria-label": "for screen reader"
      }, null)]), a("div", {
        class: `${l}-treenode`,
        "aria-hidden": !0,
        style: {
          position: "absolute",
          pointerEvents: "none",
          visibility: "hidden",
          height: 0,
          overflow: "hidden"
        }
      }, [a("div", {
        class: `${l}-indent`
      }, [a("div", {
        ref: s,
        class: `${l}-indent-unit`
      }, null)])]), a(it, f(f({}, ve(P, ["onActiveChange"])), {}, {
        data: b.value,
        itemKey: yn,
        height: p,
        fullHeight: !1,
        virtual: g,
        itemHeight: m,
        prefixCls: `${l}-list`,
        ref: i,
        onVisibleChange: (e, t) => {
          const l = new Set(e);
          t.filter((e => !l.has(e))).some((e => yn(e) === cn)) && h()
        }
      }), {
        default: e => {
          const {
            pos: t
          } = e, l = rn(e.data, []), {
            title: n,
            key: o,
            isStart: r,
            isEnd: i
          } = e, d = Ue(o, t);
          return delete l.key, delete l.children, a(on, f(f({}, l), {}, {
            eventKey: d,
            title: n,
            active: !!C && o === C.key,
            data: e.data,
            isStart: r,
            isEnd: i,
            motion: u,
            motionNodes: o === cn ? v.value : null,
            motionType: y.value,
            onMotionStart: O,
            onMotionEnd: h,
            onMousemove: x
          }), null)
        }
      })])
    }
  }
});
const gn = e({
  compatConfig: {
    MODE: 3
  },
  name: "Tree",
  inheritAttrs: !1,
  props: fe(Ct(), {
    prefixCls: "vc-tree",
    showLine: !1,
    showIcon: !0,
    selectable: !0,
    multiple: !1,
    checkable: !1,
    disabled: !1,
    checkStrictly: !1,
    draggable: !1,
    expandAction: !1,
    defaultExpandParent: !0,
    autoExpandParent: !1,
    defaultExpandAll: !1,
    defaultExpandedKeys: [],
    defaultCheckedKeys: [],
    defaultSelectedKeys: [],
    dropIndicatorRender: function(e) {
      let {
        dropPosition: t,
        dropLevelOffset: l,
        indent: n
      } = e;
      const o = {
        pointerEvents: "none",
        position: "absolute",
        right: 0,
        backgroundColor: "red",
        height: "2px"
      };
      switch (t) {
        case -1:
          o.top = 0, o.left = -l * n + "px";
          break;
        case 1:
          o.bottom = 0, o.left = -l * n + "px";
          break;
        case 0:
          o.bottom = 0, o.left = `${n}`
      }
      return a("div", {
        style: o
      }, null)
    },
    allowDrop: () => !0
  }),
  setup(e, n) {
    let {
      attrs: r,
      slots: i,
      expose: c
    } = n;
    const u = o(!1);
    let p = {};
    const h = o(),
      g = o([]),
      b = o([]),
      x = o([]),
      w = o([]),
      C = o([]),
      S = o([]),
      $ = {},
      k = s({
        draggingNodeKey: null,
        dragChildrenKeys: [],
        dropTargetKey: null,
        dropPosition: null,
        dropContainerKey: null,
        dropLevelOffset: null,
        dropTargetPos: null,
        dropAllowed: !0,
        dragOverNodeKey: null
      }),
      K = o([]);
    m([() => e.treeData, () => e.children], (() => {
      K.value = void 0 !== e.treeData ? e.treeData.slice() : Ge(ye(e.children))
    }), {
      immediate: !0,
      deep: !0
    });
    const N = o({}),
      P = o(!1),
      R = o(null),
      T = o(!1),
      I = l((() => Ye(e.fieldNames))),
      D = o();
    let B = null,
      A = null,
      H = null;
    const j = l((() => ({
        expandedKeysSet: F.value,
        selectedKeysSet: z.value,
        loadedKeysSet: L.value,
        loadingKeysSet: W.value,
        checkedKeysSet: _.value,
        halfCheckedKeysSet: V.value,
        dragOverNodeKey: k.dragOverNodeKey,
        dropPosition: k.dropPosition,
        keyEntities: N.value
      }))),
      F = l((() => new Set(S.value))),
      z = l((() => new Set(g.value))),
      L = l((() => new Set(w.value))),
      W = l((() => new Set(C.value))),
      _ = l((() => new Set(b.value))),
      V = l((() => new Set(x.value)));
    O((() => {
      if (K.value) {
        const e = Me(K.value, {
          fieldNames: I.value
        });
        N.value = d({
          [cn]: pn
        }, e.keyEntities)
      }
    }));
    let X = !1;
    m([() => e.expandedKeys, () => e.autoExpandParent, N], ((t, l) => {
      let [n, o] = t, [a, r] = l, i = S.value;
      if (void 0 !== e.expandedKeys || X && o !== r) i = e.autoExpandParent || !X && e.defaultExpandParent ? qe(e.expandedKeys, N.value) : e.expandedKeys;
      else if (!X && e.defaultExpandAll) {
        const e = d({}, N.value);
        delete e[cn], i = Object.keys(e).map((t => e[t].key))
      } else !X && e.defaultExpandedKeys && (i = e.autoExpandParent || e.defaultExpandParent ? qe(e.defaultExpandedKeys, N.value) : e.defaultExpandedKeys);
      i && (S.value = i), X = !0
    }), {
      immediate: !0
    });
    const U = o([]);
    O((() => {
      U.value = Qe(K.value, S.value, I.value)
    })), O((() => {
      e.selectable && (void 0 !== e.selectedKeys ? g.value = Je(e.selectedKeys, e) : !X && e.defaultSelectedKeys && (g.value = Je(e.defaultSelectedKeys, e)))
    }));
    const {
      maxLevel: G,
      levelEntities: Y
    } = We(N);
    O((() => {
      if (e.checkable) {
        let t;
        if (void 0 !== e.checkedKeys ? t = Ze(e.checkedKeys) || {} : !X && e.defaultCheckedKeys ? t = Ze(e.defaultCheckedKeys) || {} : K.value && (t = Ze(e.checkedKeys) || {
            checkedKeys: b.value,
            halfCheckedKeys: x.value
          }), t) {
          let {
            checkedKeys: l = [],
            halfCheckedKeys: n = []
          } = t;
          if (!e.checkStrictly) {
            const e = _e(l, !0, N.value, G.value, Y.value);
            ({
              checkedKeys: l,
              halfCheckedKeys: n
            } = e)
          }
          b.value = l, x.value = n
        }
      }
    })), O((() => {
      e.loadedKeys && (w.value = e.loadedKeys)
    }));
    const q = () => {
        d(k, {
          dragOverNodeKey: null,
          dropPosition: null,
          dropLevelOffset: null,
          dropTargetKey: null,
          dropContainerKey: null,
          dropTargetPos: null,
          dropAllowed: !1
        })
      },
      Q = e => {
        D.value.scrollTo(e)
      };
    m((() => e.activeKey), (() => {
      void 0 !== e.activeKey && (R.value = e.activeKey)
    }), {
      immediate: !0
    }), m(R, (e => {
      M((() => {
        null !== e && Q({
          key: e
        })
      }))
    }), {
      immediate: !0,
      flush: "post"
    });
    const J = t => {
        void 0 === e.expandedKeys && (S.value = t)
      },
      Z = () => {
        null !== k.draggingNodeKey && d(k, {
          draggingNodeKey: null,
          dropPosition: null,
          dropContainerKey: null,
          dropTargetKey: null,
          dropLevelOffset: null,
          dropAllowed: !0,
          dragOverNodeKey: null
        }), B = null, H = null
      },
      te = (t, l) => {
        const {
          onDragend: n
        } = e;
        k.dragOverNodeKey = null, Z(), null == n || n({
          event: t,
          node: l.eventData
        }), A = null
      },
      le = e => {
        te(e, null), window.removeEventListener("dragend", le)
      },
      ne = (t, l) => {
        const {
          onDragstart: n
        } = e, {
          eventKey: o,
          eventData: a
        } = l;
        A = l, B = {
          x: t.clientX,
          y: t.clientY
        };
        const r = Ve(S.value, o);
        k.draggingNodeKey = o, k.dragChildrenKeys = et(o, N.value), h.value = D.value.getIndentWidth(), J(r), window.addEventListener("dragend", le), n && n({
          event: t,
          node: a
        })
      },
      oe = (t, l) => {
        const {
          onDragenter: n,
          onExpand: o,
          allowDrop: a,
          direction: r
        } = e, {
          pos: i,
          eventKey: s
        } = l;
        if (H !== s && (H = s), !A) return void q();
        const {
          dropPosition: c,
          dropLevelOffset: u,
          dropTargetKey: v,
          dropContainerKey: f,
          dropTargetPos: y,
          dropAllowed: m,
          dragOverNodeKey: g
        } = tt(t, A, l, h.value, B, a, U.value, N.value, F.value, r); - 1 === k.dragChildrenKeys.indexOf(v) && m ? (p || (p = {}), Object.keys(p).forEach((e => {
          clearTimeout(p[e])
        })), A.eventKey !== l.eventKey && (p[i] = window.setTimeout((() => {
          if (null === k.draggingNodeKey) return;
          let e = S.value.slice();
          const n = N.value[l.eventKey];
          n && (n.children || []).length && (e = Xe(S.value, l.eventKey)), J(e), o && o(e, {
            node: l.eventData,
            expanded: !0,
            nativeEvent: t
          })
        }), 800)), A.eventKey !== v || 0 !== u ? (d(k, {
          dragOverNodeKey: g,
          dropPosition: c,
          dropLevelOffset: u,
          dropTargetKey: v,
          dropContainerKey: f,
          dropTargetPos: y,
          dropAllowed: m
        }), n && n({
          event: t,
          node: l.eventData,
          expandedKeys: S.value
        })) : q()) : q()
      },
      ae = (t, l) => {
        const {
          onDragover: n,
          allowDrop: o,
          direction: a
        } = e;
        if (!A) return;
        const {
          dropPosition: r,
          dropLevelOffset: i,
          dropTargetKey: s,
          dropContainerKey: c,
          dropAllowed: u,
          dropTargetPos: p,
          dragOverNodeKey: v
        } = tt(t, A, l, h.value, B, o, U.value, N.value, F.value, a); - 1 === k.dragChildrenKeys.indexOf(s) && u && (A.eventKey === s && 0 === i ? null === k.dropPosition && null === k.dropLevelOffset && null === k.dropTargetKey && null === k.dropContainerKey && null === k.dropTargetPos && !1 === k.dropAllowed && null === k.dragOverNodeKey || q() : r === k.dropPosition && i === k.dropLevelOffset && s === k.dropTargetKey && c === k.dropContainerKey && p === k.dropTargetPos && u === k.dropAllowed && v === k.dragOverNodeKey || d(k, {
          dropPosition: r,
          dropLevelOffset: i,
          dropTargetKey: s,
          dropContainerKey: c,
          dropTargetPos: p,
          dropAllowed: u,
          dragOverNodeKey: v
        }), n && n({
          event: t,
          node: l.eventData
        }))
      },
      re = (t, l) => {
        H !== l.eventKey || t.currentTarget.contains(t.relatedTarget) || (q(), H = null);
        const {
          onDragleave: n
        } = e;
        n && n({
          event: t,
          node: l.eventData
        })
      },
      ie = function(t, l) {
        let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        var o;
        const {
          dragChildrenKeys: a,
          dropPosition: r,
          dropTargetKey: i,
          dropTargetPos: s,
          dropAllowed: c
        } = k;
        if (!c) return;
        const {
          onDrop: u
        } = e;
        if (k.dragOverNodeKey = null, Z(), null === i) return;
        const p = d(d({}, ze(i, ye(j.value))), {
          active: (null === (o = $e.value) || void 0 === o ? void 0 : o.key) === i,
          data: N.value[i].node
        });
        a.indexOf(i);
        const v = lt(s),
          f = {
            event: t,
            node: Le(p),
            dragNode: A ? A.eventData : null,
            dragNodesKeys: [A.eventKey].concat(a),
            dropToGap: 0 !== r,
            dropPosition: r + Number(v[v.length - 1])
          };
        n || null == u || u(f), A = null
      },
      de = (e, t) => {
        const {
          expanded: l,
          key: n
        } = t, o = U.value.filter((e => e.key === n))[0], a = Le(d(d({}, ze(n, j.value)), {
          data: o.data
        }));
        J(l ? Ve(S.value, n) : Xe(S.value, n)), xe(e, a)
      },
      se = (t, l) => {
        const {
          onClick: n,
          expandAction: o
        } = e;
        "click" === o && de(t, l), n && n(t, l)
      },
      ce = (t, l) => {
        const {
          onDblclick: n,
          expandAction: o
        } = e;
        "doubleclick" !== o && "dblclick" !== o || de(t, l), n && n(t, l)
      },
      ue = (t, l) => {
        let n = g.value;
        const {
          onSelect: o,
          multiple: a
        } = e, {
          selected: r
        } = l, i = l[I.value.key], d = !r;
        n = d ? a ? Xe(n, i) : [i] : Ve(n, i);
        const s = N.value,
          c = n.map((e => {
            const t = s[e];
            return t ? t.node : null
          })).filter((e => e));
        void 0 === e.selectedKeys && (g.value = n), o && o(n, {
          event: "select",
          selected: d,
          node: l,
          selectedNodes: c,
          nativeEvent: t
        })
      },
      pe = (t, l, n) => {
        const {
          checkStrictly: o,
          onCheck: a
        } = e, r = l[I.value.key];
        let i;
        const d = {
            event: "check",
            node: l,
            checked: n,
            nativeEvent: t
          },
          s = N.value;
        if (o) {
          const t = n ? Xe(b.value, r) : Ve(b.value, r);
          i = {
            checked: t,
            halfChecked: Ve(x.value, r)
          }, d.checkedNodes = t.map((e => s[e])).filter((e => e)).map((e => e.node)), void 0 === e.checkedKeys && (b.value = t)
        } else {
          let {
            checkedKeys: t,
            halfCheckedKeys: l
          } = _e([...b.value, r], !0, s, G.value, Y.value);
          if (!n) {
            const e = new Set(t);
            e.delete(r), ({
              checkedKeys: t,
              halfCheckedKeys: l
            } = _e(Array.from(e), {
              halfCheckedKeys: l
            }, s, G.value, Y.value))
          }
          i = t, d.checkedNodes = [], d.checkedNodesPositions = [], d.halfCheckedKeys = l, t.forEach((e => {
            const t = s[e];
            if (!t) return;
            const {
              node: l,
              pos: n
            } = t;
            d.checkedNodes.push(l), d.checkedNodesPositions.push({
              node: l,
              pos: n
            })
          })), void 0 === e.checkedKeys && (b.value = t, x.value = l)
        }
        a && a(i, d)
      },
      ve = t => {
        const l = t[I.value.key],
          n = new Promise(((n, o) => {
            const {
              loadData: a,
              onLoad: r
            } = e;
            if (!a || L.value.has(l) || W.value.has(l)) return null;
            a(t).then((() => {
              const o = Xe(w.value, l),
                a = Ve(C.value, l);
              r && r(o, {
                event: "load",
                node: t
              }), void 0 === e.loadedKeys && (w.value = o), C.value = a, n()
            })).catch((t => {
              const a = Ve(C.value, l);
              if (C.value = a, $[l] = ($[l] || 0) + 1, $[l] >= 10) {
                const t = Xe(w.value, l);
                void 0 === e.loadedKeys && (w.value = t), n()
              }
              o(t)
            })), C.value = Xe(C.value, l)
          }));
        return n.catch((() => {})), n
      },
      fe = (t, l) => {
        const {
          onMouseenter: n
        } = e;
        n && n({
          event: t,
          node: l
        })
      },
      he = (t, l) => {
        const {
          onMouseleave: n
        } = e;
        n && n({
          event: t,
          node: l
        })
      },
      me = (t, l) => {
        const {
          onRightClick: n
        } = e;
        n && (t.preventDefault(), n({
          event: t,
          node: l
        }))
      },
      ge = t => {
        const {
          onFocus: l
        } = e;
        P.value = !0, l && l(t)
      },
      be = t => {
        const {
          onBlur: l
        } = e;
        P.value = !1, Se(null), l && l(t)
      },
      xe = (t, l) => {
        let n = S.value;
        const {
          onExpand: o,
          loadData: a
        } = e, {
          expanded: r
        } = l, i = l[I.value.key];
        if (T.value) return;
        n.indexOf(i);
        const d = !r;
        if (n = d ? Xe(n, i) : Ve(n, i), J(n), o && o(n, {
            node: l,
            expanded: d,
            nativeEvent: t
          }), d && a) {
          const e = ve(l);
          e && e.then((() => {})).catch((e => {
            const t = Ve(S.value, i);
            J(t), Promise.reject(e)
          }))
        }
      },
      we = () => {
        T.value = !0
      },
      Ce = () => {
        setTimeout((() => {
          T.value = !1
        }))
      },
      Se = t => {
        const {
          onActiveChange: l
        } = e;
        R.value !== t && (void 0 !== e.activeKey && (R.value = t), null !== t && Q({
          key: t
        }), l && l(t))
      },
      $e = l((() => null === R.value ? null : U.value.find((e => {
        let {
          key: t
        } = e;
        return t === R.value
      })) || null)),
      ke = e => {
        let t = U.value.findIndex((e => {
          let {
            key: t
          } = e;
          return t === R.value
        })); - 1 === t && e < 0 && (t = U.value.length), t = (t + e + U.value.length) % U.value.length;
        const l = U.value[t];
        if (l) {
          const {
            key: e
          } = l;
          Se(e)
        } else Se(null)
      },
      Ke = l((() => Le(d(d({}, ze(R.value, j.value)), {
        data: $e.value.data,
        active: !0
      })))),
      Ee = t => {
        const {
          onKeydown: l,
          checkable: n,
          selectable: o
        } = e;
        switch (t.which) {
          case ee.UP:
            ke(-1), t.preventDefault();
            break;
          case ee.DOWN:
            ke(1), t.preventDefault()
        }
        const a = $e.value;
        if (a && a.data) {
          const e = !1 === a.data.isLeaf || !!(a.data.children || []).length,
            l = Ke.value;
          switch (t.which) {
            case ee.LEFT:
              e && F.value.has(R.value) ? xe({}, l) : a.parent && Se(a.parent.key), t.preventDefault();
              break;
            case ee.RIGHT:
              e && !F.value.has(R.value) ? xe({}, l) : a.children && a.children.length && Se(a.children[0].key), t.preventDefault();
              break;
            case ee.ENTER:
            case ee.SPACE:
              !n || l.disabled || !1 === l.checkable || l.disableCheckbox ? n || !o || l.disabled || !1 === l.selectable || ue({}, l) : pe({}, l, !_.value.has(R.value))
          }
        }
        l && l(t)
      };
    return c({
      onNodeExpand: xe,
      scrollTo: Q,
      onKeydown: Ee,
      selectedKeys: l((() => g.value)),
      checkedKeys: l((() => b.value)),
      halfCheckedKeys: l((() => x.value)),
      loadedKeys: l((() => w.value)),
      loadingKeys: l((() => C.value)),
      expandedKeys: l((() => S.value))
    }), E((() => {
      window.removeEventListener("dragend", le), u.value = !0
    })), t(mt, {
      expandedKeys: S,
      selectedKeys: g,
      loadedKeys: w,
      loadingKeys: C,
      checkedKeys: b,
      halfCheckedKeys: x,
      expandedKeysSet: F,
      selectedKeysSet: z,
      loadedKeysSet: L,
      loadingKeysSet: W,
      checkedKeysSet: _,
      halfCheckedKeysSet: V,
      flattenNodes: U
    }), () => {
      const {
        draggingNodeKey: t,
        dropLevelOffset: l,
        dropContainerKey: n,
        dropTargetKey: o,
        dropPosition: s,
        dragOverNodeKey: c
      } = k, {
        prefixCls: u,
        showLine: p,
        focusable: m,
        tabindex: g = 0,
        selectable: b,
        showIcon: x,
        icon: w = i.icon,
        switcherIcon: C,
        draggable: S,
        checkable: $,
        checkStrictly: K,
        disabled: E,
        motion: O,
        loadData: T,
        filterTreeNode: I,
        height: B,
        itemHeight: A,
        virtual: H,
        dropIndicatorRender: j,
        onContextmenu: F,
        onScroll: z,
        direction: L,
        rootClassName: M,
        rootStyle: W
      } = e, {
        class: _,
        style: V
      } = r, X = v(d(d({}, e), r), {
        aria: !0,
        data: !0
      });
      let U;
      return U = !!S && ("object" == typeof S ? S : "function" == typeof S ? {
        nodeDraggable: S
      } : {}), a(yt, {
        value: {
          prefixCls: u,
          selectable: b,
          showIcon: x,
          icon: w,
          switcherIcon: C,
          draggable: U,
          draggingNodeKey: t,
          checkable: $,
          customCheckable: i.checkable,
          checkStrictly: K,
          disabled: E,
          keyEntities: N.value,
          dropLevelOffset: l,
          dropContainerKey: n,
          dropTargetKey: o,
          dropPosition: s,
          dragOverNodeKey: c,
          dragging: null !== t,
          indent: h.value,
          direction: L,
          dropIndicatorRender: j,
          loadData: T,
          filterTreeNode: I,
          onNodeClick: se,
          onNodeDoubleClick: ce,
          onNodeExpand: xe,
          onNodeSelect: ue,
          onNodeCheck: pe,
          onNodeLoad: ve,
          onNodeMouseEnter: fe,
          onNodeMouseLeave: he,
          onNodeContextMenu: me,
          onNodeDragStart: ne,
          onNodeDragEnter: oe,
          onNodeDragOver: ae,
          onNodeDragLeave: re,
          onNodeDragEnd: te,
          onNodeDrop: ie,
          slots: i
        }
      }, {
        default: () => [a("div", {
          role: "tree",
          class: y(u, _, M, {
            [`${u}-show-line`]: p,
            [`${u}-focused`]: P.value,
            [`${u}-active-focused`]: null !== R.value
          }),
          style: W
        }, [a(mn, f({
          ref: D,
          prefixCls: u,
          style: V,
          disabled: E,
          selectable: b,
          checkable: !!$,
          motion: O,
          height: B,
          itemHeight: A,
          virtual: H,
          focusable: m,
          focused: P.value,
          tabindex: g,
          activeItem: $e.value,
          onFocus: ge,
          onBlur: be,
          onKeydown: Ee,
          onActiveChange: Se,
          onListChangeStart: we,
          onListChangeEnd: Ce,
          onContextmenu: F,
          onScroll: z
        }, X), null)])]
      })
    }
  }
});
var bn = {
  icon: {
    tag: "svg",
    attrs: {
      viewBox: "64 64 896 896",
      focusable: "false"
    },
    children: [{
      tag: "path",
      attrs: {
        d: "M328 544h368c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8H328c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8z"
      }
    }, {
      tag: "path",
      attrs: {
        d: "M880 112H144c-17.7 0-32 14.3-32 32v736c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V144c0-17.7-14.3-32-32-32zm-40 728H184V184h656v656z"
      }
    }]
  },
  name: "minus-square",
  theme: "outlined"
};

function xn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var l = null != arguments[t] ? Object(arguments[t]) : {},
      n = Object.keys(l);
    "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(l).filter((function(e) {
      return Object.getOwnPropertyDescriptor(l, e).enumerable
    })))), n.forEach((function(t) {
      wn(e, t, l[t])
    }))
  }
  return e
}

function wn(e, t, l) {
  return t in e ? Object.defineProperty(e, t, {
    value: l,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = l, e
}
var Cn = function(e, t) {
  var l = xn({}, e, t.attrs);
  return a(le, xn({}, l, {
    icon: bn
  }), null)
};
Cn.displayName = "MinusSquareOutlined", Cn.inheritAttrs = !1;
var Sn = {
  icon: {
    tag: "svg",
    attrs: {
      viewBox: "64 64 896 896",
      focusable: "false"
    },
    children: [{
      tag: "path",
      attrs: {
        d: "M328 544h152v152c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V544h152c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8H544V328c0-4.4-3.6-8-8-8h-48c-4.4 0-8 3.6-8 8v152H328c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8z"
      }
    }, {
      tag: "path",
      attrs: {
        d: "M880 112H144c-17.7 0-32 14.3-32 32v736c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V144c0-17.7-14.3-32-32-32zm-40 728H184V184h656v656z"
      }
    }]
  },
  name: "plus-square",
  theme: "outlined"
};

function $n(e) {
  for (var t = 1; t < arguments.length; t++) {
    var l = null != arguments[t] ? Object(arguments[t]) : {},
      n = Object.keys(l);
    "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(l).filter((function(e) {
      return Object.getOwnPropertyDescriptor(l, e).enumerable
    })))), n.forEach((function(t) {
      kn(e, t, l[t])
    }))
  }
  return e
}

function kn(e, t, l) {
  return t in e ? Object.defineProperty(e, t, {
    value: l,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = l, e
}
var Kn = function(e, t) {
  var l = $n({}, e, t.attrs);
  return a(le, $n({}, l, {
    icon: Sn
  }), null)
};
Kn.displayName = "PlusSquareOutlined", Kn.inheritAttrs = !1;
var En = {
  icon: {
    tag: "svg",
    attrs: {
      viewBox: "0 0 1024 1024",
      focusable: "false"
    },
    children: [{
      tag: "path",
      attrs: {
        d: "M840.4 300H183.6c-19.7 0-30.7 20.8-18.5 35l328.4 380.8c9.4 10.9 27.5 10.9 37 0L858.9 335c12.2-14.2 1.2-35-18.5-35z"
      }
    }]
  },
  name: "caret-down",
  theme: "filled"
};

function On(e) {
  for (var t = 1; t < arguments.length; t++) {
    var l = null != arguments[t] ? Object(arguments[t]) : {},
      n = Object.keys(l);
    "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(l).filter((function(e) {
      return Object.getOwnPropertyDescriptor(l, e).enumerable
    })))), n.forEach((function(t) {
      Nn(e, t, l[t])
    }))
  }
  return e
}

function Nn(e, t, l) {
  return t in e ? Object.defineProperty(e, t, {
    value: l,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = l, e
}
var Pn = function(e, t) {
  var l = On({}, e, t.attrs);
  return a(le, On({}, l, {
    icon: En
  }), null)
};
Pn.displayName = "CaretDownFilled", Pn.inheritAttrs = !1;

function Rn(e) {
  const {
    dropPosition: t,
    dropLevelOffset: l,
    prefixCls: n,
    indent: o,
    direction: r = "ltr"
  } = e, i = "ltr" === r ? "left" : "right", d = "ltr" === r ? "right" : "left", s = {
    [i]: -l * o + 4 + "px",
    [d]: 0
  };
  switch (t) {
    case -1:
      s.top = "-3px";
      break;
    case 1:
      s.bottom = "-3px";
      break;
    default:
      s.bottom = "-3px", s[i] = `${o+4}px`
  }
  return a("div", {
    style: s,
    class: `${n}-drop-indicator`
  }, null)
}
const Tn = new Se("ant-tree-node-fx-do-not-use", {
    "0%": {
      opacity: 0
    },
    "100%": {
      opacity: 1
    }
  }),
  In = (e, t) => ({
    [`.${e}-switcher-icon`]: {
      display: "inline-block",
      fontSize: 10,
      verticalAlign: "baseline",
      svg: {
        transition: `transform ${t.motionDurationSlow}`
      }
    }
  }),
  Dn = (e, t) => ({
    [`.${e}-drop-indicator`]: {
      position: "absolute",
      zIndex: 1,
      height: 2,
      backgroundColor: t.colorPrimary,
      borderRadius: 1,
      pointerEvents: "none",
      "&:after": {
        position: "absolute",
        top: -3,
        insetInlineStart: -6,
        width: 8,
        height: 8,
        backgroundColor: "transparent",
        border: `${t.lineWidthBold}px solid ${t.colorPrimary}`,
        borderRadius: "50%",
        content: '""'
      }
    }
  }),
  Bn = (e, t) => {
    const {
      treeCls: l,
      treeNodeCls: n,
      treeNodePadding: o,
      treeTitleHeight: a
    } = t, r = (a - t.fontSizeLG) / 2, i = t.paddingXS;
    return {
      [l]: d(d({}, Ce(t)), {
        background: t.colorBgContainer,
        borderRadius: t.borderRadius,
        transition: `background-color ${t.motionDurationSlow}`,
        [`&${l}-rtl`]: {
          [`${l}-switcher`]: {
            "&_close": {
              [`${l}-switcher-icon`]: {
                svg: {
                  transform: "rotate(90deg)"
                }
              }
            }
          }
        },
        [`&-focused:not(:hover):not(${l}-active-focused)`]: d({}, $e(t)),
        [`${l}-list-holder-inner`]: {
          alignItems: "flex-start"
        },
        [`&${l}-block-node`]: {
          [`${l}-list-holder-inner`]: {
            alignItems: "stretch",
            [`${l}-node-content-wrapper`]: {
              flex: "auto"
            },
            [`${n}.dragging`]: {
              position: "relative",
              "&:after": {
                position: "absolute",
                top: 0,
                insetInlineEnd: 0,
                bottom: o,
                insetInlineStart: 0,
                border: `1px solid ${t.colorPrimary}`,
                opacity: 0,
                animationName: Tn,
                animationDuration: t.motionDurationSlow,
                animationPlayState: "running",
                animationFillMode: "forwards",
                content: '""',
                pointerEvents: "none"
              }
            }
          }
        },
        [`${n}`]: {
          display: "flex",
          alignItems: "flex-start",
          padding: `0 0 ${o}px 0`,
          outline: "none",
          "&-rtl": {
            direction: "rtl"
          },
          "&-disabled": {
            [`${l}-node-content-wrapper`]: {
              color: t.colorTextDisabled,
              cursor: "not-allowed",
              "&:hover": {
                background: "transparent"
              }
            }
          },
          [`&-active ${l}-node-content-wrapper`]: d({}, $e(t)),
          [`&:not(${n}-disabled).filter-node ${l}-title`]: {
            color: "inherit",
            fontWeight: 500
          },
          "&-draggable": {
            [`${l}-draggable-icon`]: {
              width: a,
              lineHeight: `${a}px`,
              textAlign: "center",
              visibility: "visible",
              opacity: .2,
              transition: `opacity ${t.motionDurationSlow}`,
              [`${n}:hover &`]: {
                opacity: .45
              }
            },
            [`&${n}-disabled`]: {
              [`${l}-draggable-icon`]: {
                visibility: "hidden"
              }
            }
          }
        },
        [`${l}-indent`]: {
          alignSelf: "stretch",
          whiteSpace: "nowrap",
          userSelect: "none",
          "&-unit": {
            display: "inline-block",
            width: a
          }
        },
        [`${l}-draggable-icon`]: {
          visibility: "hidden"
        },
        [`${l}-switcher`]: d(d({}, In(e, t)), {
          position: "relative",
          flex: "none",
          alignSelf: "stretch",
          width: a,
          margin: 0,
          lineHeight: `${a}px`,
          textAlign: "center",
          cursor: "pointer",
          userSelect: "none",
          "&-noop": {
            cursor: "default"
          },
          "&_close": {
            [`${l}-switcher-icon`]: {
              svg: {
                transform: "rotate(-90deg)"
              }
            }
          },
          "&-loading-icon": {
            color: t.colorPrimary
          },
          "&-leaf-line": {
            position: "relative",
            zIndex: 1,
            display: "inline-block",
            width: "100%",
            height: "100%",
            "&:before": {
              position: "absolute",
              top: 0,
              insetInlineEnd: a / 2,
              bottom: -o,
              marginInlineStart: -1,
              borderInlineEnd: `1px solid ${t.colorBorder}`,
              content: '""'
            },
            "&:after": {
              position: "absolute",
              width: a / 2 * .8,
              height: a / 2,
              borderBottom: `1px solid ${t.colorBorder}`,
              content: '""'
            }
          }
        }),
        [`${l}-checkbox`]: {
          top: "initial",
          marginInlineEnd: i,
          marginBlockStart: r
        },
        [`${l}-node-content-wrapper, ${l}-checkbox + span`]: {
          position: "relative",
          zIndex: "auto",
          minHeight: a,
          margin: 0,
          padding: `0 ${t.paddingXS/2}px`,
          color: "inherit",
          lineHeight: `${a}px`,
          background: "transparent",
          borderRadius: t.borderRadius,
          cursor: "pointer",
          transition: `all ${t.motionDurationMid}, border 0s, line-height 0s, box-shadow 0s`,
          "&:hover": {
            backgroundColor: t.controlItemBgHover
          },
          [`&${l}-node-selected`]: {
            backgroundColor: t.controlItemBgActive
          },
          [`${l}-iconEle`]: {
            display: "inline-block",
            width: a,
            height: a,
            lineHeight: `${a}px`,
            textAlign: "center",
            verticalAlign: "top",
            "&:empty": {
              display: "none"
            }
          }
        },
        [`${l}-unselectable ${l}-node-content-wrapper:hover`]: {
          backgroundColor: "transparent"
        },
        [`${l}-node-content-wrapper`]: d({
          lineHeight: `${a}px`,
          userSelect: "none"
        }, Dn(e, t)),
        [`${n}.drop-container`]: {
          "> [draggable]": {
            boxShadow: `0 0 0 2px ${t.colorPrimary}`
          }
        },
        "&-show-line": {
          [`${l}-indent`]: {
            "&-unit": {
              position: "relative",
              height: "100%",
              "&:before": {
                position: "absolute",
                top: 0,
                insetInlineEnd: a / 2,
                bottom: -o,
                borderInlineEnd: `1px solid ${t.colorBorder}`,
                content: '""'
              },
              "&-end": {
                "&:before": {
                  display: "none"
                }
              }
            }
          },
          [`${l}-switcher`]: {
            background: "transparent",
            "&-line-icon": {
              verticalAlign: "-0.15em"
            }
          }
        },
        [`${n}-leaf-last`]: {
          [`${l}-switcher`]: {
            "&-leaf-line": {
              "&:before": {
                top: "auto !important",
                bottom: "auto !important",
                height: a / 2 + "px !important"
              }
            }
          }
        }
      })
    }
  },
  An = e => {
    const {
      treeCls: t,
      treeNodeCls: l,
      treeNodePadding: n
    } = e;
    return {
      [`${t}${t}-directory`]: {
        [l]: {
          position: "relative",
          "&:before": {
            position: "absolute",
            top: 0,
            insetInlineEnd: 0,
            bottom: n,
            insetInlineStart: 0,
            transition: `background-color ${e.motionDurationMid}`,
            content: '""',
            pointerEvents: "none"
          },
          "&:hover": {
            "&:before": {
              background: e.controlItemBgHover
            }
          },
          "> *": {
            zIndex: 1
          },
          [`${t}-switcher`]: {
            transition: `color ${e.motionDurationMid}`
          },
          [`${t}-node-content-wrapper`]: {
            borderRadius: 0,
            userSelect: "none",
            "&:hover": {
              background: "transparent"
            },
            [`&${t}-node-selected`]: {
              color: e.colorTextLightSolid,
              background: "transparent"
            }
          },
          "&-selected": {
            "\n            &:hover::before,\n            &::before\n          ": {
              background: e.colorPrimary
            },
            [`${t}-switcher`]: {
              color: e.colorTextLightSolid
            },
            [`${t}-node-content-wrapper`]: {
              color: e.colorTextLightSolid,
              background: "transparent"
            }
          }
        }
      }
    }
  },
  Hn = (e, t) => {
    const l = `.${e}`,
      n = `${l}-treenode`,
      o = t.paddingXS / 2,
      a = t.controlHeightSM,
      r = we(t, {
        treeCls: l,
        treeNodeCls: n,
        treeNodePadding: o,
        treeTitleHeight: a
      });
    return [Bn(e, r), An(r)]
  },
  jn = ge("Tree", ((e, t) => {
    let {
      prefixCls: l
    } = t;
    return [{
      [e.componentCls]: be(`${l}-checkbox`, e)
    }, Hn(l, e), xe(e)]
  })),
  Fn = () => {
    const e = Ct();
    return d(d({}, e), {
      showLine: ae([Boolean, Object]),
      multiple: Ke(),
      autoExpandParent: Ke(),
      checkStrictly: Ke(),
      checkable: Ke(),
      disabled: Ke(),
      defaultExpandAll: Ke(),
      defaultExpandParent: Ke(),
      defaultExpandedKeys: Ee(),
      expandedKeys: Ee(),
      checkedKeys: ae([Array, Object]),
      defaultCheckedKeys: Ee(),
      selectedKeys: Ee(),
      defaultSelectedKeys: Ee(),
      selectable: Ke(),
      loadedKeys: Ee(),
      draggable: Ke(),
      showIcon: Ke(),
      icon: re(),
      switcherIcon: r.any,
      prefixCls: String,
      replaceFields: ne(),
      blockNode: Ke(),
      openAnimation: r.any,
      onDoubleclick: e.onDblclick,
      "onUpdate:selectedKeys": re(),
      "onUpdate:checkedKeys": re(),
      "onUpdate:expandedKeys": re()
    })
  },
  zn = e({
    compatConfig: {
      MODE: 3
    },
    name: "ATree",
    inheritAttrs: !1,
    props: fe(Fn(), {
      checkable: !1,
      selectable: !0,
      showIcon: !1,
      blockNode: !1
    }),
    slots: Object,
    setup(e, t) {
      let {
        attrs: n,
        expose: o,
        emit: r,
        slots: s
      } = t;
      i(!(void 0 === e.treeData && s.default));
      const {
        prefixCls: c,
        direction: u,
        virtual: p
      } = ke("tree", e), [v, h] = jn(c), m = I();
      o({
        treeRef: m,
        onNodeExpand: function() {
          var e;
          null === (e = m.value) || void 0 === e || e.onNodeExpand(...arguments)
        },
        scrollTo: e => {
          var t;
          null === (t = m.value) || void 0 === t || t.scrollTo(e)
        },
        selectedKeys: l((() => {
          var e;
          return null === (e = m.value) || void 0 === e ? void 0 : e.selectedKeys
        })),
        checkedKeys: l((() => {
          var e;
          return null === (e = m.value) || void 0 === e ? void 0 : e.checkedKeys
        })),
        halfCheckedKeys: l((() => {
          var e;
          return null === (e = m.value) || void 0 === e ? void 0 : e.halfCheckedKeys
        })),
        loadedKeys: l((() => {
          var e;
          return null === (e = m.value) || void 0 === e ? void 0 : e.loadedKeys
        })),
        loadingKeys: l((() => {
          var e;
          return null === (e = m.value) || void 0 === e ? void 0 : e.loadingKeys
        })),
        expandedKeys: l((() => {
          var e;
          return null === (e = m.value) || void 0 === e ? void 0 : e.expandedKeys
        }))
      }), O((() => {
        N(void 0 === e.replaceFields, "Tree", "`replaceFields` is deprecated, please use fieldNames instead")
      }));
      const g = (e, t) => {
          r("update:checkedKeys", e), r("check", e, t)
        },
        b = (e, t) => {
          r("update:expandedKeys", e), r("expand", e, t)
        },
        x = (e, t) => {
          r("update:selectedKeys", e), r("select", e, t)
        };
      return () => {
        const {
          showIcon: t,
          showLine: l,
          switcherIcon: o = s.switcherIcon,
          icon: r = s.icon,
          blockNode: i,
          checkable: w,
          selectable: C,
          fieldNames: S = e.replaceFields,
          motion: k = e.openAnimation,
          itemHeight: E = 28,
          onDoubleclick: O,
          onDblclick: N
        } = e, P = d(d(d({}, n), ve(e, ["onUpdate:checkedKeys", "onUpdate:expandedKeys", "onUpdate:selectedKeys", "onDoubleclick"])), {
          showLine: Boolean(l),
          dropIndicatorRender: Rn,
          fieldNames: S,
          icon: r,
          itemHeight: E
        }), R = s.default ? $(s.default()) : void 0;
        return v(a(gn, f(f({}, P), {}, {
          virtual: p.value,
          motion: k,
          ref: m,
          prefixCls: c.value,
          class: y({
            [`${c.value}-icon-hide`]: !t,
            [`${c.value}-block-node`]: i,
            [`${c.value}-unselectable`]: !C,
            [`${c.value}-rtl`]: "rtl" === u.value
          }, n.class, h.value),
          direction: u.value,
          checkable: w,
          selectable: C,
          switcherIcon: e => function(e, t, l, n, o) {
            const {
              isLeaf: r,
              expanded: i,
              loading: s
            } = l;
            let c, u = t;
            if (s) return a(he, {
              class: `${e}-switcher-loading-icon`
            }, null);
            o && "object" == typeof o && (c = o.showLeafIcon);
            let p = null;
            const v = `${e}-switcher-icon`;
            return r ? o ? c && n ? n(l) : (p = "object" != typeof o || c ? a(dt, {
              class: `${e}-switcher-line-icon`
            }, null) : a("span", {
              class: `${e}-switcher-leaf-line`
            }, null), p) : null : (p = a(Pn, {
              class: v
            }, null), o && (p = a(i ? Cn : Kn, {
              class: `${e}-switcher-line-icon`
            }, null)), "function" == typeof t ? u = t(d(d({}, l), {
              defaultIcon: p,
              switcherCls: v
            })) : K(u) && (u = me(u, {
              class: v
            })), u || p)
          }(c.value, o, e, s.leafIcon, l),
          onCheck: g,
          onExpand: b,
          onSelect: x,
          onDblclick: N || O,
          children: R
        }), d(d({}, s), {
          checkable: () => a("span", {
            class: `${c.value}-checkbox-inner`
          }, null)
        })))
      }
    }
  });
var Ln;

function Mn(e, t, l) {
  e.forEach((function(e) {
    const n = e[t.key],
      o = e[t.children];
    !1 !== l(n, e) && Mn(o || [], t, l)
  }))
}

function Wn(e) {
  let {
    treeData: t,
    expandedKeys: l,
    startKey: n,
    endKey: o,
    fieldNames: a = {
      title: "title",
      key: "key",
      children: "children"
    }
  } = e;
  const r = [];
  let i = Ln.None;
  if (n && n === o) return [n];
  if (!n || !o) return [];
  return Mn(t, a, (e => {
    if (i === Ln.End) return !1;
    if (function(e) {
        return e === n || e === o
      }(e)) {
      if (r.push(e), i === Ln.None) i = Ln.Start;
      else if (i === Ln.Start) return i = Ln.End, !1
    } else i === Ln.Start && r.push(e);
    return l.includes(e)
  })), r
}

function _n(e, t, l) {
  const n = [...t],
    o = [];
  return Mn(e, l, ((e, t) => {
    const l = n.indexOf(e);
    return -1 !== l && (o.push(t), n.splice(l, 1)), !!n.length
  })), o
}! function(e) {
  e[e.None = 0] = "None", e[e.Start = 1] = "Start", e[e.End = 2] = "End"
}(Ln || (Ln = {}));
var Vn = function(e, t) {
  var l = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (l[n] = e[n]);
  if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
    var o = 0;
    for (n = Object.getOwnPropertySymbols(e); o < n.length; o++) t.indexOf(n[o]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[o]) && (l[n[o]] = e[n[o]])
  }
  return l
};

function Xn(e) {
  const {
    isLeaf: t,
    expanded: l
  } = e;
  return a(t ? dt : l ? st : ct, null, null)
}
const Un = e({
    compatConfig: {
      MODE: 3
    },
    name: "ADirectoryTree",
    inheritAttrs: !1,
    props: fe(d(d({}, Fn()), {
      expandAction: ae([Boolean, String])
    }), {
      showIcon: !0,
      expandAction: "click"
    }),
    slots: Object,
    setup(e, t) {
      let {
        attrs: n,
        slots: o,
        emit: r,
        expose: i
      } = t;
      var s;
      const c = I(e.treeData || Ge($(null === (s = o.default) || void 0 === s ? void 0 : s.call(o))));
      m((() => e.treeData), (() => {
        c.value = e.treeData
      })), p((() => {
        M((() => {
          var t;
          void 0 === e.treeData && o.default && (c.value = Ge($(null === (t = o.default) || void 0 === t ? void 0 : t.call(o))))
        }))
      }));
      const u = I(),
        v = I(),
        h = l((() => Ye(e.fieldNames))),
        g = I();
      i({
        scrollTo: e => {
          var t;
          null === (t = g.value) || void 0 === t || t.scrollTo(e)
        },
        selectedKeys: l((() => {
          var e;
          return null === (e = g.value) || void 0 === e ? void 0 : e.selectedKeys
        })),
        checkedKeys: l((() => {
          var e;
          return null === (e = g.value) || void 0 === e ? void 0 : e.checkedKeys
        })),
        halfCheckedKeys: l((() => {
          var e;
          return null === (e = g.value) || void 0 === e ? void 0 : e.halfCheckedKeys
        })),
        loadedKeys: l((() => {
          var e;
          return null === (e = g.value) || void 0 === e ? void 0 : e.loadedKeys
        })),
        loadingKeys: l((() => {
          var e;
          return null === (e = g.value) || void 0 === e ? void 0 : e.loadingKeys
        })),
        expandedKeys: l((() => {
          var e;
          return null === (e = g.value) || void 0 === e ? void 0 : e.expandedKeys
        }))
      });
      const b = I(e.selectedKeys || e.defaultSelectedKeys || []),
        x = I((() => {
          const {
            keyEntities: t
          } = Me(c.value, {
            fieldNames: h.value
          });
          let l;
          return l = e.defaultExpandAll ? Object.keys(t) : e.defaultExpandParent ? qe(e.expandedKeys || e.defaultExpandedKeys || [], t) : e.expandedKeys || e.defaultExpandedKeys, l
        })());
      m((() => e.selectedKeys), (() => {
        void 0 !== e.selectedKeys && (b.value = e.selectedKeys)
      }), {
        immediate: !0
      }), m((() => e.expandedKeys), (() => {
        void 0 !== e.expandedKeys && (x.value = e.expandedKeys)
      }), {
        immediate: !0
      });
      const w = Oe(((e, t) => {
          const {
            isLeaf: l
          } = t;
          l || e.shiftKey || e.metaKey || e.ctrlKey || g.value.onNodeExpand(e, t)
        }), 200, {
          leading: !0
        }),
        C = (t, l) => {
          void 0 === e.expandedKeys && (x.value = t), r("update:expandedKeys", t), r("expand", t, l)
        },
        S = (t, l) => {
          const {
            expandAction: n
          } = e;
          "click" === n && w(t, l), r("click", t, l)
        },
        k = (t, l) => {
          const {
            expandAction: n
          } = e;
          "dblclick" !== n && "doubleclick" !== n || w(t, l), r("doubleclick", t, l), r("dblclick", t, l)
        },
        K = (t, l) => {
          const {
            multiple: n
          } = e, {
            node: o,
            nativeEvent: a
          } = l, i = o[h.value.key], s = d(d({}, l), {
            selected: !0
          }), p = (null == a ? void 0 : a.ctrlKey) || (null == a ? void 0 : a.metaKey), f = null == a ? void 0 : a.shiftKey;
          let y;
          n && p ? (y = t, u.value = i, v.value = y, s.selectedNodes = _n(c.value, y, h.value)) : n && f ? (y = Array.from(new Set([...v.value || [], ...Wn({
            treeData: c.value,
            expandedKeys: x.value,
            startKey: i,
            endKey: u.value,
            fieldNames: h.value
          })])), s.selectedNodes = _n(c.value, y, h.value)) : (y = [i], u.value = i, v.value = y, s.selectedNodes = _n(c.value, y, h.value)), r("update:selectedKeys", y), r("select", y, s), void 0 === e.selectedKeys && (b.value = y)
        },
        E = (e, t) => {
          r("update:checkedKeys", e), r("check", e, t)
        },
        {
          prefixCls: O,
          direction: N
        } = ke("tree", e);
      return () => {
        const t = y(`${O.value}-directory`, {
            [`${O.value}-directory-rtl`]: "rtl" === N.value
          }, n.class),
          {
            icon: l = o.icon,
            blockNode: r = !0
          } = e,
          i = Vn(e, ["icon", "blockNode"]);
        return a(zn, f(f(f({}, n), {}, {
          icon: l || Xn,
          ref: g,
          blockNode: r
        }, i), {}, {
          prefixCls: O.value,
          class: t,
          expandedKeys: x.value,
          selectedKeys: b.value,
          onSelect: K,
          onClick: S,
          onDblclick: k,
          onExpand: C,
          onCheck: E
        }), o)
      }
    }
  }),
  Gn = Kt,
  Yn = d(zn, {
    DirectoryTree: Un,
    TreeNode: Gn,
    install: e => (e.component(zn.name, zn), e.component(Gn.name, Gn), e.component(Un.name, Un), e)
  });

function qn(e, t) {
  let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
  const n = new Set;
  return function e(t, o) {
    let a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
    const r = n.has(t);
    if (Ne(!r, "Warning: There may be circular references"), r) return !1;
    if (t === o) return !0;
    if (l && a > 1) return !1;
    n.add(t);
    const i = a + 1;
    if (Array.isArray(t)) {
      if (!Array.isArray(o) || t.length !== o.length) return !1;
      for (let l = 0; l < t.length; l++)
        if (!e(t[l], o[l], i)) return !1;
      return !0
    }
    if (t && o && "object" == typeof t && "object" == typeof o) {
      const l = Object.keys(t);
      return l.length === Object.keys(o).length && l.every((l => e(t[l], o[l], i)))
    }
    return !1
  }(e, t)
}
const {
  SubMenu: Qn,
  Item: Jn
} = Y;

function Zn(e, t) {
  return ("string" == typeof t || "number" == typeof t) && (null == t ? void 0 : t.toString().toLowerCase().includes(e.trim().toLowerCase()))
}

function eo(e) {
  let {
    filters: t,
    prefixCls: l,
    filteredKeys: n,
    filterMultiple: o,
    searchValue: r,
    filterSearch: i
  } = e;
  return t.map(((e, t) => {
    const d = String(e.value);
    if (e.children) return a(Qn, {
      key: d || t,
      title: e.text,
      popupClassName: `${l}-dropdown-submenu`
    }, {
      default: () => [eo({
        filters: e.children,
        prefixCls: l,
        filteredKeys: n,
        filterMultiple: o,
        searchValue: r,
        filterSearch: i
      })]
    });
    const s = o ? J : ot,
      c = a(Jn, {
        key: void 0 !== e.value ? d : t
      }, {
        default: () => [a(s, {
          checked: n.includes(d)
        }, null), a("span", null, [e.text])]
      });
    return r.trim() ? "function" == typeof i ? i(r, e) ? c : void 0 : Zn(r, e.text) ? c : void 0 : c
  }))
}
const to = e({
  name: "FilterDropdown",
  props: ["tablePrefixCls", "prefixCls", "dropdownPrefixCls", "column", "filterState", "filterMultiple", "filterMode", "filterSearch", "columnKey", "triggerFilter", "locale", "getPopupContainer"],
  setup(e, t) {
    let {
      slots: n
    } = t;
    const r = Bt(),
      i = l((() => {
        var t;
        return null !== (t = e.filterMode) && void 0 !== t ? t : "menu"
      })),
      s = l((() => {
        var t;
        return null !== (t = e.filterSearch) && void 0 !== t && t
      })),
      c = l((() => e.column.filterDropdownOpen || e.column.filterDropdownVisible)),
      u = l((() => e.column.onFilterDropdownOpenChange || e.column.onFilterDropdownVisibleChange)),
      p = o(!1),
      v = l((() => {
        var t;
        return !(!e.filterState || !(null === (t = e.filterState.filteredKeys) || void 0 === t ? void 0 : t.length) && !e.filterState.forceFiltered)
      })),
      f = l((() => {
        var t;
        return oo(null === (t = e.column) || void 0 === t ? void 0 : t.filters)
      })),
      h = l((() => {
        const {
          filterDropdown: t,
          slots: l = {},
          customFilterDropdown: n
        } = e.column;
        return t || l.filterDropdown && r.value[l.filterDropdown] || n && r.value.customFilterDropdown
      })),
      g = l((() => {
        const {
          filterIcon: t,
          slots: l = {}
        } = e.column;
        return t || l.filterIcon && r.value[l.filterIcon] || r.value.customFilterIcon
      })),
      b = e => {
        var t;
        p.value = e, null === (t = u.value) || void 0 === t || t.call(u, e)
      },
      x = l((() => "boolean" == typeof c.value ? c.value : p.value)),
      w = l((() => {
        var t;
        return null === (t = e.filterState) || void 0 === t ? void 0 : t.filteredKeys
      })),
      C = o([]),
      S = e => {
        let {
          selectedKeys: t
        } = e;
        C.value = t
      },
      $ = (t, l) => {
        let {
          node: n,
          checked: o
        } = l;
        e.filterMultiple ? S({
          selectedKeys: t
        }) : S({
          selectedKeys: o && n.key ? [n.key] : []
        })
      };
    m(w, (() => {
      p.value && S({
        selectedKeys: w.value || []
      })
    }), {
      immediate: !0
    });
    const k = o([]),
      K = o(),
      E = e => {
        K.value = setTimeout((() => {
          k.value = e
        }))
      },
      O = () => {
        clearTimeout(K.value)
      };
    j((() => {
      clearTimeout(K.value)
    }));
    const N = o(""),
      P = e => {
        const {
          value: t
        } = e.target;
        N.value = t
      };
    m(p, (() => {
      p.value || (N.value = "")
    }));
    const R = t => {
        const {
          column: l,
          columnKey: n,
          filterState: o
        } = e, a = t && t.length ? t : null;
        return null !== a || o && o.filteredKeys ? qn(a, null == o ? void 0 : o.filteredKeys, !0) ? null : void e.triggerFilter({
          column: l,
          key: n,
          filteredKeys: a
        }) : null
      },
      T = () => {
        b(!1), R(C.value)
      },
      I = function() {
        let {
          confirm: t,
          closeDropdown: l
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          confirm: !1,
          closeDropdown: !1
        };
        t && R([]), l && b(!1), N.value = "", e.column.filterResetToDefaultFilteredValue ? C.value = (e.column.defaultFilteredValue || []).map((e => String(e))) : C.value = []
      },
      D = function() {
        let {
          closeDropdown: e
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          closeDropdown: !0
        };
        e && b(!1), R(C.value)
      },
      B = e => {
        e && void 0 !== w.value && (C.value = w.value || []), b(e), e || h.value || T()
      },
      {
        direction: H
      } = ke("", e),
      F = e => {
        if (e.target.checked) {
          const e = f.value;
          C.value = e
        } else C.value = []
      },
      z = e => {
        let {
          filters: t
        } = e;
        return (t || []).map(((e, t) => {
          const l = String(e.value),
            n = {
              title: e.text,
              key: void 0 !== e.value ? l : t
            };
          return e.children && (n.children = z({
            filters: e.children
          })), n
        }))
      },
      L = e => {
        var t;
        return d(d({}, e), {
          text: e.title,
          value: e.key,
          children: (null === (t = e.children) || void 0 === t ? void 0 : t.map((e => L(e)))) || []
        })
      },
      M = l((() => z({
        filters: e.column.filters
      }))),
      W = l((() => {
        return y({
          [`${e.dropdownPrefixCls}-menu-without-submenu`]: (t = e.column.filters || [], !t.some((e => {
            let {
              children: t
            } = e;
            return t && t.length > 0
          })))
        });
        var t
      })),
      _ = () => {
        const t = C.value,
          {
            column: l,
            locale: n,
            tablePrefixCls: o,
            filterMultiple: r,
            dropdownPrefixCls: d,
            getPopupContainer: c,
            prefixCls: u
          } = e;
        return 0 === (l.filters || []).length ? a(Re, {
          image: Re.PRESENTED_IMAGE_SIMPLE,
          description: n.filterEmptyText,
          imageStyle: {
            height: 24
          },
          style: {
            margin: 0,
            padding: "16px 0"
          }
        }, null) : "tree" === i.value ? a(A, null, [a(ln, {
          filterSearch: s.value,
          value: N.value,
          onChange: P,
          tablePrefixCls: o,
          locale: n
        }, null), a("div", {
          class: `${o}-filter-dropdown-tree`
        }, [r ? a(J, {
          class: `${o}-filter-dropdown-checkall`,
          onChange: F,
          checked: t.length === f.value.length,
          indeterminate: t.length > 0 && t.length < f.value.length
        }, {
          default: () => [n.filterCheckall]
        }) : null, a(Yn, {
          checkable: !0,
          selectable: !1,
          blockNode: !0,
          multiple: r,
          checkStrictly: !r,
          class: `${d}-menu`,
          onCheck: $,
          checkedKeys: t,
          selectedKeys: t,
          showIcon: !1,
          treeData: M.value,
          autoExpandParent: !0,
          defaultExpandAll: !0,
          filterTreeNode: N.value.trim() ? e => "function" == typeof s.value ? s.value(N.value, L(e)) : Zn(N.value, e.title) : void 0
        }, null)])]) : a(A, null, [a(ln, {
          filterSearch: s.value,
          value: N.value,
          onChange: P,
          tablePrefixCls: o,
          locale: n
        }, null), a(Y, {
          multiple: r,
          prefixCls: `${d}-menu`,
          class: W.value,
          onClick: O,
          onSelect: S,
          onDeselect: S,
          selectedKeys: t,
          getPopupContainer: c,
          openKeys: k.value,
          onOpenChange: E
        }, {
          default: () => eo({
            filters: l.filters || [],
            filterSearch: s.value,
            prefixCls: u,
            filteredKeys: C.value,
            filterMultiple: r,
            searchValue: N.value
          })
        })])
      },
      V = l((() => {
        const t = C.value;
        return e.column.filterResetToDefaultFilteredValue ? qn((e.column.defaultFilteredValue || []).map((e => String(e))), t, !0) : 0 === t.length
      }));
    return () => {
      var t;
      const {
        tablePrefixCls: l,
        prefixCls: o,
        column: r,
        dropdownPrefixCls: i,
        locale: d,
        getPopupContainer: s
      } = e;
      let c;
      c = "function" == typeof h.value ? h.value({
        prefixCls: `${i}-custom`,
        setSelectedKeys: e => S({
          selectedKeys: e
        }),
        selectedKeys: C.value,
        confirm: D,
        clearFilters: I,
        filters: r.filters,
        visible: x.value,
        column: r.__originColumn__,
        close: () => {
          b(!1)
        }
      }) : h.value ? h.value : a(A, null, [_(), a("div", {
        class: `${o}-dropdown-btns`
      }, [a(Pe, {
        type: "link",
        size: "small",
        disabled: V.value,
        onClick: () => I()
      }, {
        default: () => [d.filterReset]
      }), a(Pe, {
        type: "primary",
        size: "small",
        onClick: T
      }, {
        default: () => [d.filterConfirm]
      })])]);
      const u = a(tn, {
        class: `${o}-dropdown`
      }, {
        default: () => [c]
      });
      let p;
      return p = "function" == typeof g.value ? g.value({
        filtered: v.value,
        column: r.__originColumn__
      }) : g.value ? g.value : a(Zl, null, null), a("div", {
        class: `${o}-column`
      }, [a("span", {
        class: `${l}-column-title`
      }, [null === (t = n.default) || void 0 === t ? void 0 : t.call(n)]), a(q, {
        overlay: u,
        trigger: ["click"],
        open: x.value,
        onOpenChange: B,
        getPopupContainer: s,
        placement: "rtl" === H.value ? "bottomLeft" : "bottomRight"
      }, {
        default: () => [a("span", {
          role: "button",
          tabindex: -1,
          class: y(`${o}-trigger`, {
            active: v.value
          }),
          onClick: e => {
            e.stopPropagation()
          }
        }, [p])]
      })])
    }
  }
});

function lo(e, t, l) {
  let n = [];
  return (e || []).forEach(((e, o) => {
    var a, r;
    const i = Hl(o, l),
      d = e.filterDropdown || (null === (a = null == e ? void 0 : e.slots) || void 0 === a ? void 0 : a.filterDropdown) || e.customFilterDropdown;
    if (e.filters || d || "onFilter" in e)
      if ("filteredValue" in e) {
        let t = e.filteredValue;
        d || (t = null !== (r = null == t ? void 0 : t.map(String)) && void 0 !== r ? r : t), n.push({
          column: e,
          key: Al(e, i),
          filteredKeys: t,
          forceFiltered: e.filtered
        })
      } else n.push({
        column: e,
        key: Al(e, i),
        filteredKeys: t && e.defaultFilteredValue ? e.defaultFilteredValue : void 0,
        forceFiltered: e.filtered
      });
    "children" in e && (n = [...n, ...lo(e.children, t, i)])
  })), n
}

function no(e, t, l, n, o, r, i, s) {
  return l.map(((l, c) => {
    var u;
    const p = Hl(c, s),
      {
        filterMultiple: v = !0,
        filterMode: f,
        filterSearch: y
      } = l;
    let h = l;
    const m = l.filterDropdown || (null === (u = null == l ? void 0 : l.slots) || void 0 === u ? void 0 : u.filterDropdown) || l.customFilterDropdown;
    if (h.filters || m) {
      const s = Al(h, p),
        c = n.find((e => {
          let {
            key: t
          } = e;
          return s === t
        }));
      h = d(d({}, h), {
        title: n => a(to, {
          tablePrefixCls: e,
          prefixCls: `${e}-filter`,
          dropdownPrefixCls: t,
          column: h,
          columnKey: s,
          filterState: c,
          filterMultiple: v,
          filterMode: f,
          filterSearch: y,
          triggerFilter: r,
          locale: o,
          getPopupContainer: i
        }, {
          default: () => [jl(l.title, n)]
        })
      })
    }
    return "children" in h && (h = d(d({}, h), {
      children: no(e, t, h.children, n, o, r, i, p)
    })), h
  }))
}

function oo(e) {
  let t = [];
  return (e || []).forEach((e => {
    let {
      value: l,
      children: n
    } = e;
    t.push(l), n && (t = [...t, ...oo(n)])
  })), t
}

function ao(e) {
  const t = {};
  return e.forEach((e => {
    let {
      key: l,
      filteredKeys: n,
      column: o
    } = e;
    var a;
    const r = o.filterDropdown || (null === (a = null == o ? void 0 : o.slots) || void 0 === a ? void 0 : a.filterDropdown) || o.customFilterDropdown,
      {
        filters: i
      } = o;
    if (r) t[l] = n || null;
    else if (Array.isArray(n)) {
      const e = oo(i);
      t[l] = e.filter((e => n.includes(String(e))))
    } else t[l] = null
  })), t
}

function ro(e, t) {
  return t.reduce(((e, t) => {
    const {
      column: {
        onFilter: l,
        filters: n
      },
      filteredKeys: o
    } = t;
    return l && o && o.length ? e.filter((e => o.some((t => {
      const o = oo(n),
        a = o.findIndex((e => String(e) === String(t))),
        r = -1 !== a ? o[a] : t;
      return l(r, e)
    })))) : e
  }), e)
}

function io(e) {
  return e.flatMap((e => "children" in e ? [e, ...io(e.children || [])] : [e]))
}

function so(e) {
  let {
    prefixCls: t,
    dropdownPrefixCls: n,
    mergedColumns: o,
    locale: a,
    onFilterChange: r,
    getPopupContainer: i
  } = e;
  const s = l((() => io(o.value))),
    [c, u] = V(lo(s.value, !0)),
    p = l((() => {
      const e = lo(s.value, !1);
      if (0 === e.length) return e;
      let t = !0,
        l = !0;
      if (e.forEach((e => {
          let {
            filteredKeys: n
          } = e;
          void 0 !== n ? t = !1 : l = !1
        })), t) {
        const e = (s.value || []).map(((e, t) => Al(e, Hl(t))));
        return c.value.filter((t => {
          let {
            key: l
          } = t;
          return e.includes(l)
        })).map((t => {
          const l = s.value[e.findIndex((e => e === t.key))];
          return d(d({}, t), {
            column: d(d({}, t.column), l),
            forceFiltered: l.filtered
          })
        }))
      }
      return N(l, "Table", "Columns should all contain `filteredValue` or not contain `filteredValue`."), e
    })),
    v = l((() => ao(p.value))),
    f = e => {
      const t = p.value.filter((t => {
        let {
          key: l
        } = t;
        return l !== e.key
      }));
      t.push(e), u(t), r(ao(t), t)
    };
  return [e => no(t.value, n.value, e, p.value, a.value, f, i.value), p, v]
}

function co(e, t) {
  return e.map((e => {
    const l = d({}, e);
    return l.title = jl(l.title, t), "children" in l && (l.children = co(l.children, t)), l
  }))
}

function uo(e) {
  return [t => co(t, e.value)]
}

function po(e) {
  return function(t) {
    let {
      prefixCls: l,
      onExpand: n,
      record: o,
      expanded: r,
      expandable: i
    } = t;
    const d = `${l}-row-expand-icon`;
    return a("button", {
      type: "button",
      onClick: e => {
        n(o, e), e.stopPropagation()
      },
      class: y(d, {
        [`${d}-spaced`]: !i,
        [`${d}-expanded`]: i && r,
        [`${d}-collapsed`]: i && !r
      }),
      "aria-label": r ? e.collapse : e.expand,
      "aria-expanded": r
    }, null)
  }
}

function vo(e, t) {
  const l = t.value;
  return e.map((e => {
    var n;
    if (e === Ol || e === nl) return e;
    const o = d({}, e),
      {
        slots: a = {}
      } = o;
    return o.__originColumn__ = e, N(!("slots" in o), "Table", "`column.slots` is deprecated. Please use `v-slot:headerCell` `v-slot:bodyCell` instead."), Object.keys(a).forEach((e => {
      const t = a[e];
      void 0 === o[e] && l[t] && (o[e] = l[t])
    })), t.value.headerCell && !(null === (n = e.slots) || void 0 === n ? void 0 : n.title) && (o.title = w(t.value, "headerCell", {
      title: e.title,
      column: e
    }, (() => [e.title]))), "children" in o && Array.isArray(o.children) && (o.children = vo(o.children, t)), o
  }))
}

function fo(e) {
  return [t => vo(t, e)]
}
const yo = e => {
    const {
      componentCls: t
    } = e, l = `${e.lineWidth}px ${e.lineType} ${e.tableBorderColor}`, n = (l, n, o) => ({
      [`&${t}-${l}`]: {
        [`> ${t}-container`]: {
          [`> ${t}-content, > ${t}-body`]: {
            "> table > tbody > tr > td": {
              [`> ${t}-expanded-row-fixed`]: {
                margin: `-${n}px -${o+e.lineWidth}px`
              }
            }
          }
        }
      }
    });
    return {
      [`${t}-wrapper`]: {
        [`${t}${t}-bordered`]: d(d(d({
          [`> ${t}-title`]: {
            border: l,
            borderBottom: 0
          },
          [`> ${t}-container`]: {
            borderInlineStart: l,
            [`\n            > ${t}-content,\n            > ${t}-header,\n            > ${t}-body,\n            > ${t}-summary\n          `]: {
              "> table": {
                "\n                > thead > tr > th,\n                > tbody > tr > td,\n                > tfoot > tr > th,\n                > tfoot > tr > td\n              ": {
                  borderInlineEnd: l
                },
                "> thead": {
                  "> tr:not(:last-child) > th": {
                    borderBottom: l
                  },
                  "> tr > th::before": {
                    backgroundColor: "transparent !important"
                  }
                },
                "\n                > thead > tr,\n                > tbody > tr,\n                > tfoot > tr\n              ": {
                  [`> ${t}-cell-fix-right-first::after`]: {
                    borderInlineEnd: l
                  }
                },
                "> tbody > tr > td": {
                  [`> ${t}-expanded-row-fixed`]: {
                    margin: `-${e.tablePaddingVertical}px -${e.tablePaddingHorizontal+e.lineWidth}px`,
                    "&::after": {
                      position: "absolute",
                      top: 0,
                      insetInlineEnd: e.lineWidth,
                      bottom: 0,
                      borderInlineEnd: l,
                      content: '""'
                    }
                  }
                }
              }
            },
            [`\n            > ${t}-content,\n            > ${t}-header\n          `]: {
              "> table": {
                borderTop: l
              }
            }
          },
          [`&${t}-scroll-horizontal`]: {
            [`> ${t}-container > ${t}-body`]: {
              "> table > tbody": {
                [`\n                > tr${t}-expanded-row,\n                > tr${t}-placeholder\n              `]: {
                  "> td": {
                    borderInlineEnd: 0
                  }
                }
              }
            }
          }
        }, n("middle", e.tablePaddingVerticalMiddle, e.tablePaddingHorizontalMiddle)), n("small", e.tablePaddingVerticalSmall, e.tablePaddingHorizontalSmall)), {
          [`> ${t}-footer`]: {
            border: l,
            borderTop: 0
          }
        }),
        [`${t}-cell`]: {
          [`${t}-container:first-child`]: {
            borderTop: 0
          },
          "&-scrollbar:not([rowspan])": {
            boxShadow: `0 ${e.lineWidth}px 0 ${e.lineWidth}px ${e.tableHeaderBg}`
          }
        }
      }
    }
  },
  ho = e => {
    const {
      componentCls: t
    } = e;
    return {
      [`${t}-wrapper`]: {
        [`${t}-cell-ellipsis`]: d(d({}, Te), {
          wordBreak: "keep-all",
          [`\n          &${t}-cell-fix-left-last,\n          &${t}-cell-fix-right-first\n        `]: {
            overflow: "visible",
            [`${t}-cell-content`]: {
              display: "block",
              overflow: "hidden",
              textOverflow: "ellipsis"
            }
          },
          [`${t}-column-title`]: {
            overflow: "hidden",
            textOverflow: "ellipsis",
            wordBreak: "keep-all"
          }
        })
      }
    }
  },
  mo = e => {
    const {
      componentCls: t
    } = e;
    return {
      [`${t}-wrapper`]: {
        [`${t}-tbody > tr${t}-placeholder`]: {
          textAlign: "center",
          color: e.colorTextDisabled,
          "&:hover > td": {
            background: e.colorBgContainer
          }
        }
      }
    }
  },
  go = e => {
    const {
      componentCls: t,
      antCls: l,
      controlInteractiveSize: n,
      motionDurationSlow: o,
      lineWidth: a,
      paddingXS: r,
      lineType: i,
      tableBorderColor: s,
      tableExpandIconBg: c,
      tableExpandColumnWidth: u,
      borderRadius: p,
      fontSize: v,
      fontSizeSM: f,
      lineHeight: y,
      tablePaddingVertical: h,
      tablePaddingHorizontal: m,
      tableExpandedRowBg: g,
      paddingXXS: b
    } = e, x = n / 2 - a, w = 2 * x + 3 * a, C = `${a}px ${i} ${s}`, S = b - a;
    return {
      [`${t}-wrapper`]: {
        [`${t}-expand-icon-col`]: {
          width: u
        },
        [`${t}-row-expand-icon-cell`]: {
          textAlign: "center",
          [`${t}-row-expand-icon`]: {
            display: "inline-flex",
            float: "none",
            verticalAlign: "sub"
          }
        },
        [`${t}-row-indent`]: {
          height: 1,
          float: "left"
        },
        [`${t}-row-expand-icon`]: d(d({}, vt(e)), {
          position: "relative",
          float: "left",
          boxSizing: "border-box",
          width: w,
          height: w,
          padding: 0,
          color: "inherit",
          lineHeight: `${w}px`,
          background: c,
          border: C,
          borderRadius: p,
          transform: `scale(${n/w})`,
          transition: `all ${o}`,
          userSelect: "none",
          "&:focus, &:hover, &:active": {
            borderColor: "currentcolor"
          },
          "&::before, &::after": {
            position: "absolute",
            background: "currentcolor",
            transition: `transform ${o} ease-out`,
            content: '""'
          },
          "&::before": {
            top: x,
            insetInlineEnd: S,
            insetInlineStart: S,
            height: a
          },
          "&::after": {
            top: S,
            bottom: S,
            insetInlineStart: x,
            width: a,
            transform: "rotate(90deg)"
          },
          "&-collapsed::before": {
            transform: "rotate(-180deg)"
          },
          "&-collapsed::after": {
            transform: "rotate(0deg)"
          },
          "&-spaced": {
            "&::before, &::after": {
              display: "none",
              content: "none"
            },
            background: "transparent",
            border: 0,
            visibility: "hidden"
          }
        }),
        [`${t}-row-indent + ${t}-row-expand-icon`]: {
          marginTop: (v * y - 3 * a) / 2 - Math.ceil((1.4 * f - 3 * a) / 2),
          marginInlineEnd: r
        },
        [`tr${t}-expanded-row`]: {
          "&, &:hover": {
            "> td": {
              background: g
            }
          },
          [`${l}-descriptions-view`]: {
            display: "flex",
            table: {
              flex: "auto",
              width: "auto"
            }
          }
        },
        [`${t}-expanded-row-fixed`]: {
          position: "relative",
          margin: `-${h}px -${m}px`,
          padding: `${h}px ${m}px`
        }
      }
    }
  },
  bo = e => {
    const {
      componentCls: t,
      antCls: l,
      iconCls: n,
      tableFilterDropdownWidth: o,
      tableFilterDropdownSearchWidth: a,
      paddingXXS: r,
      paddingXS: i,
      colorText: s,
      lineWidth: c,
      lineType: u,
      tableBorderColor: p,
      tableHeaderIconColor: v,
      fontSizeSM: f,
      tablePaddingHorizontal: y,
      borderRadius: h,
      motionDurationSlow: m,
      colorTextDescription: g,
      colorPrimary: b,
      tableHeaderFilterActiveBg: x,
      colorTextDisabled: w,
      tableFilterDropdownBg: C,
      tableFilterDropdownHeight: S,
      controlItemBgHover: $,
      controlItemBgActive: k,
      boxShadowSecondary: K
    } = e, E = `${l}-dropdown`, O = `${t}-filter-dropdown`, N = `${l}-tree`, P = `${c}px ${u} ${p}`;
    return [{
      [`${t}-wrapper`]: {
        [`${t}-filter-column`]: {
          display: "flex",
          justifyContent: "space-between"
        },
        [`${t}-filter-trigger`]: {
          position: "relative",
          display: "flex",
          alignItems: "center",
          marginBlock: -r,
          marginInline: `${r}px ${-y/2}px`,
          padding: `0 ${r}px`,
          color: v,
          fontSize: f,
          borderRadius: h,
          cursor: "pointer",
          transition: `all ${m}`,
          "&:hover": {
            color: g,
            background: x
          },
          "&.active": {
            color: b
          }
        }
      }
    }, {
      [`${l}-dropdown`]: {
        [O]: d(d({}, Ce(e)), {
          minWidth: o,
          backgroundColor: C,
          borderRadius: h,
          boxShadow: K,
          [`${E}-menu`]: {
            maxHeight: S,
            overflowX: "hidden",
            border: 0,
            boxShadow: "none",
            "&:empty::after": {
              display: "block",
              padding: `${i}px 0`,
              color: w,
              fontSize: f,
              textAlign: "center",
              content: '"Not Found"'
            }
          },
          [`${O}-tree`]: {
            paddingBlock: `${i}px 0`,
            paddingInline: i,
            [N]: {
              padding: 0
            },
            [`${N}-treenode ${N}-node-content-wrapper:hover`]: {
              backgroundColor: $
            },
            [`${N}-treenode-checkbox-checked ${N}-node-content-wrapper`]: {
              "&, &:hover": {
                backgroundColor: k
              }
            }
          },
          [`${O}-search`]: {
            padding: i,
            borderBottom: P,
            "&-input": {
              input: {
                minWidth: a
              },
              [n]: {
                color: w
              }
            }
          },
          [`${O}-checkall`]: {
            width: "100%",
            marginBottom: r,
            marginInlineStart: r
          },
          [`${O}-btns`]: {
            display: "flex",
            justifyContent: "space-between",
            padding: `${i-c}px ${i}px`,
            overflow: "hidden",
            backgroundColor: "inherit",
            borderTop: P
          }
        })
      }
    }, {
      [`${l}-dropdown ${O}, ${O}-submenu`]: {
        [`${l}-checkbox-wrapper + span`]: {
          paddingInlineStart: i,
          color: s
        },
        "> ul": {
          maxHeight: "calc(100vh - 130px)",
          overflowX: "hidden",
          overflowY: "auto"
        }
      }
    }]
  },
  xo = e => {
    const {
      componentCls: t,
      lineWidth: l,
      colorSplit: n,
      motionDurationSlow: o,
      zIndexTableFixed: a,
      tableBg: r,
      zIndexTableSticky: i
    } = e, d = n;
    return {
      [`${t}-wrapper`]: {
        [`\n        ${t}-cell-fix-left,\n        ${t}-cell-fix-right\n      `]: {
          position: "sticky !important",
          zIndex: a,
          background: r
        },
        [`\n        ${t}-cell-fix-left-first::after,\n        ${t}-cell-fix-left-last::after\n      `]: {
          position: "absolute",
          top: 0,
          right: {
            _skip_check_: !0,
            value: 0
          },
          bottom: -l,
          width: 30,
          transform: "translateX(100%)",
          transition: `box-shadow ${o}`,
          content: '""',
          pointerEvents: "none"
        },
        [`${t}-cell-fix-left-all::after`]: {
          display: "none"
        },
        [`\n        ${t}-cell-fix-right-first::after,\n        ${t}-cell-fix-right-last::after\n      `]: {
          position: "absolute",
          top: 0,
          bottom: -l,
          left: {
            _skip_check_: !0,
            value: 0
          },
          width: 30,
          transform: "translateX(-100%)",
          transition: `box-shadow ${o}`,
          content: '""',
          pointerEvents: "none"
        },
        [`${t}-container`]: {
          "&::before, &::after": {
            position: "absolute",
            top: 0,
            bottom: 0,
            zIndex: i + 1,
            width: 30,
            transition: `box-shadow ${o}`,
            content: '""',
            pointerEvents: "none"
          },
          "&::before": {
            insetInlineStart: 0
          },
          "&::after": {
            insetInlineEnd: 0
          }
        },
        [`${t}-ping-left`]: {
          [`&:not(${t}-has-fix-left) ${t}-container`]: {
            position: "relative",
            "&::before": {
              boxShadow: `inset 10px 0 8px -8px ${d}`
            }
          },
          [`\n          ${t}-cell-fix-left-first::after,\n          ${t}-cell-fix-left-last::after\n        `]: {
            boxShadow: `inset 10px 0 8px -8px ${d}`
          },
          [`${t}-cell-fix-left-last::before`]: {
            backgroundColor: "transparent !important"
          }
        },
        [`${t}-ping-right`]: {
          [`&:not(${t}-has-fix-right) ${t}-container`]: {
            position: "relative",
            "&::after": {
              boxShadow: `inset -10px 0 8px -8px ${d}`
            }
          },
          [`\n          ${t}-cell-fix-right-first::after,\n          ${t}-cell-fix-right-last::after\n        `]: {
            boxShadow: `inset -10px 0 8px -8px ${d}`
          }
        }
      }
    }
  },
  wo = e => {
    const {
      componentCls: t,
      antCls: l
    } = e;
    return {
      [`${t}-wrapper`]: {
        [`${t}-pagination${l}-pagination`]: {
          margin: `${e.margin}px 0`
        },
        [`${t}-pagination`]: {
          display: "flex",
          flexWrap: "wrap",
          rowGap: e.paddingXS,
          "> *": {
            flex: "none"
          },
          "&-left": {
            justifyContent: "flex-start"
          },
          "&-center": {
            justifyContent: "center"
          },
          "&-right": {
            justifyContent: "flex-end"
          }
        }
      }
    }
  },
  Co = e => {
    const {
      componentCls: t,
      tableRadius: l
    } = e;
    return {
      [`${t}-wrapper`]: {
        [t]: {
          [`${t}-title, ${t}-header`]: {
            borderRadius: `${l}px ${l}px 0 0`
          },
          [`${t}-title + ${t}-container`]: {
            borderStartStartRadius: 0,
            borderStartEndRadius: 0,
            table: {
              borderRadius: 0,
              "> thead > tr:first-child": {
                "th:first-child": {
                  borderRadius: 0
                },
                "th:last-child": {
                  borderRadius: 0
                }
              }
            }
          },
          "&-container": {
            borderStartStartRadius: l,
            borderStartEndRadius: l,
            "table > thead > tr:first-child": {
              "> *:first-child": {
                borderStartStartRadius: l
              },
              "> *:last-child": {
                borderStartEndRadius: l
              }
            }
          },
          "&-footer": {
            borderRadius: `0 0 ${l}px ${l}px`
          }
        }
      }
    }
  },
  So = e => {
    const {
      componentCls: t
    } = e;
    return {
      [`${t}-wrapper-rtl`]: {
        direction: "rtl",
        table: {
          direction: "rtl"
        },
        [`${t}-pagination-left`]: {
          justifyContent: "flex-end"
        },
        [`${t}-pagination-right`]: {
          justifyContent: "flex-start"
        },
        [`${t}-row-expand-icon`]: {
          "&::after": {
            transform: "rotate(-90deg)"
          },
          "&-collapsed::before": {
            transform: "rotate(180deg)"
          },
          "&-collapsed::after": {
            transform: "rotate(0deg)"
          }
        }
      }
    }
  },
  $o = e => {
    const {
      componentCls: t,
      antCls: l,
      iconCls: n,
      fontSizeIcon: o,
      paddingXS: a,
      tableHeaderIconColor: r,
      tableHeaderIconColorHover: i
    } = e;
    return {
      [`${t}-wrapper`]: {
        [`${t}-selection-col`]: {
          width: e.tableSelectionColumnWidth
        },
        [`${t}-bordered ${t}-selection-col`]: {
          width: e.tableSelectionColumnWidth + 2 * a
        },
        [`\n        table tr th${t}-selection-column,\n        table tr td${t}-selection-column\n      `]: {
          paddingInlineEnd: e.paddingXS,
          paddingInlineStart: e.paddingXS,
          textAlign: "center",
          [`${l}-radio-wrapper`]: {
            marginInlineEnd: 0
          }
        },
        [`table tr th${t}-selection-column${t}-cell-fix-left`]: {
          zIndex: e.zIndexTableFixed + 1
        },
        [`table tr th${t}-selection-column::after`]: {
          backgroundColor: "transparent !important"
        },
        [`${t}-selection`]: {
          position: "relative",
          display: "inline-flex",
          flexDirection: "column"
        },
        [`${t}-selection-extra`]: {
          position: "absolute",
          top: 0,
          zIndex: 1,
          cursor: "pointer",
          transition: `all ${e.motionDurationSlow}`,
          marginInlineStart: "100%",
          paddingInlineStart: e.tablePaddingHorizontal / 4 + "px",
          [n]: {
            color: r,
            fontSize: o,
            verticalAlign: "baseline",
            "&:hover": {
              color: i
            }
          }
        }
      }
    }
  },
  ko = e => {
    const {
      componentCls: t
    } = e, l = (l, n, o, a) => ({
      [`${t}${t}-${l}`]: {
        fontSize: a,
        [`\n        ${t}-title,\n        ${t}-footer,\n        ${t}-thead > tr > th,\n        ${t}-tbody > tr > td,\n        tfoot > tr > th,\n        tfoot > tr > td\n      `]: {
          padding: `${n}px ${o}px`
        },
        [`${t}-filter-trigger`]: {
          marginInlineEnd: `-${o/2}px`
        },
        [`${t}-expanded-row-fixed`]: {
          margin: `-${n}px -${o}px`
        },
        [`${t}-tbody`]: {
          [`${t}-wrapper:only-child ${t}`]: {
            marginBlock: `-${n}px`,
            marginInline: `${e.tableExpandColumnWidth-o}px -${o}px`
          }
        },
        [`${t}-selection-column`]: {
          paddingInlineStart: o / 4 + "px"
        }
      }
    });
    return {
      [`${t}-wrapper`]: d(d({}, l("middle", e.tablePaddingVerticalMiddle, e.tablePaddingHorizontalMiddle, e.tableFontSizeMiddle)), l("small", e.tablePaddingVerticalSmall, e.tablePaddingHorizontalSmall, e.tableFontSizeSmall))
    }
  },
  Ko = e => {
    const {
      componentCls: t
    } = e;
    return {
      [`${t}-wrapper ${t}-resize-handle`]: {
        position: "absolute",
        top: 0,
        height: "100% !important",
        bottom: 0,
        left: " auto !important",
        right: " -8px",
        cursor: "col-resize",
        touchAction: "none",
        userSelect: "auto",
        width: "16px",
        zIndex: 1,
        "&-line": {
          display: "block",
          width: "1px",
          marginLeft: "7px",
          height: "100% !important",
          backgroundColor: e.colorPrimary,
          opacity: 0
        },
        "&:hover &-line": {
          opacity: 1
        }
      },
      [`${t}-wrapper  ${t}-resize-handle.dragging`]: {
        overflow: "hidden",
        [`${t}-resize-handle-line`]: {
          opacity: 1
        },
        "&:before": {
          position: "absolute",
          top: 0,
          bottom: 0,
          content: '" "',
          width: "200vw",
          transform: "translateX(-50%)",
          opacity: 0
        }
      }
    }
  },
  Eo = e => {
    const {
      componentCls: t,
      marginXXS: l,
      fontSizeIcon: n,
      tableHeaderIconColor: o,
      tableHeaderIconColorHover: a
    } = e;
    return {
      [`${t}-wrapper`]: {
        [`${t}-thead th${t}-column-has-sorters`]: {
          outline: "none",
          cursor: "pointer",
          transition: `all ${e.motionDurationSlow}`,
          "&:hover": {
            background: e.tableHeaderSortHoverBg,
            "&::before": {
              backgroundColor: "transparent !important"
            }
          },
          "&:focus-visible": {
            color: e.colorPrimary
          },
          [`\n          &${t}-cell-fix-left:hover,\n          &${t}-cell-fix-right:hover\n        `]: {
            background: e.tableFixedHeaderSortActiveBg
          }
        },
        [`${t}-thead th${t}-column-sort`]: {
          background: e.tableHeaderSortBg,
          "&::before": {
            backgroundColor: "transparent !important"
          }
        },
        [`td${t}-column-sort`]: {
          background: e.tableBodySortBg
        },
        [`${t}-column-title`]: {
          position: "relative",
          zIndex: 1,
          flex: 1
        },
        [`${t}-column-sorters`]: {
          display: "flex",
          flex: "auto",
          alignItems: "center",
          justifyContent: "space-between",
          "&::after": {
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            content: '""'
          }
        },
        [`${t}-column-sorter`]: {
          marginInlineStart: l,
          color: o,
          fontSize: 0,
          transition: `color ${e.motionDurationSlow}`,
          "&-inner": {
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center"
          },
          "&-up, &-down": {
            fontSize: n,
            "&.active": {
              color: e.colorPrimary
            }
          },
          [`${t}-column-sorter-up + ${t}-column-sorter-down`]: {
            marginTop: "-0.3em"
          }
        },
        [`${t}-column-sorters:hover ${t}-column-sorter`]: {
          color: a
        }
      }
    }
  },
  Oo = e => {
    const {
      componentCls: t,
      opacityLoading: l,
      tableScrollThumbBg: n,
      tableScrollThumbBgHover: o,
      tableScrollThumbSize: a,
      tableScrollBg: r,
      zIndexTableSticky: i
    } = e, d = `${e.lineWidth}px ${e.lineType} ${e.tableBorderColor}`;
    return {
      [`${t}-wrapper`]: {
        [`${t}-sticky`]: {
          "&-holder": {
            position: "sticky",
            zIndex: i,
            background: e.colorBgContainer
          },
          "&-scroll": {
            position: "sticky",
            bottom: 0,
            height: `${a}px !important`,
            zIndex: i,
            display: "flex",
            alignItems: "center",
            background: r,
            borderTop: d,
            opacity: l,
            "&:hover": {
              transformOrigin: "center bottom"
            },
            "&-bar": {
              height: a,
              backgroundColor: n,
              borderRadius: 100,
              transition: `all ${e.motionDurationSlow}, transform none`,
              position: "absolute",
              bottom: 0,
              "&:hover, &-active": {
                backgroundColor: o
              }
            }
          }
        }
      }
    }
  },
  No = e => {
    const {
      componentCls: t,
      lineWidth: l,
      tableBorderColor: n
    } = e, o = `${l}px ${e.lineType} ${n}`;
    return {
      [`${t}-wrapper`]: {
        [`${t}-summary`]: {
          position: "relative",
          zIndex: e.zIndexTableFixed,
          background: e.tableBg,
          "> tr": {
            "> th, > td": {
              borderBottom: o
            }
          }
        },
        [`div${t}-summary`]: {
          boxShadow: `0 -${l}px 0 ${n}`
        }
      }
    }
  },
  Po = e => {
    const {
      componentCls: t,
      fontWeightStrong: l,
      tablePaddingVertical: n,
      tablePaddingHorizontal: o,
      lineWidth: a,
      lineType: r,
      tableBorderColor: i,
      tableFontSize: s,
      tableBg: c,
      tableRadius: u,
      tableHeaderTextColor: p,
      motionDurationMid: v,
      tableHeaderBg: f,
      tableHeaderCellSplitColor: y,
      tableRowHoverBg: h,
      tableSelectedRowBg: m,
      tableSelectedRowHoverBg: g,
      tableFooterTextColor: b,
      tableFooterBg: x,
      paddingContentVerticalLG: w
    } = e, C = `${a}px ${r} ${i}`;
    return {
      [`${t}-wrapper`]: d(d({
        clear: "both",
        maxWidth: "100%"
      }, De()), {
        [t]: d(d({}, Ce(e)), {
          fontSize: s,
          background: c,
          borderRadius: `${u}px ${u}px 0 0`
        }),
        table: {
          width: "100%",
          textAlign: "start",
          borderRadius: `${u}px ${u}px 0 0`,
          borderCollapse: "separate",
          borderSpacing: 0
        },
        [`\n          ${t}-thead > tr > th,\n          ${t}-tbody > tr > td,\n          tfoot > tr > th,\n          tfoot > tr > td\n        `]: {
          position: "relative",
          padding: `${w}px ${o}px`,
          overflowWrap: "break-word"
        },
        [`${t}-title`]: {
          padding: `${n}px ${o}px`
        },
        [`${t}-thead`]: {
          "\n          > tr > th,\n          > tr > td\n        ": {
            position: "relative",
            color: p,
            fontWeight: l,
            textAlign: "start",
            background: f,
            borderBottom: C,
            transition: `background ${v} ease`,
            "&[colspan]:not([colspan='1'])": {
              textAlign: "center"
            },
            [`&:not(:last-child):not(${t}-selection-column):not(${t}-row-expand-icon-cell):not([colspan])::before`]: {
              position: "absolute",
              top: "50%",
              insetInlineEnd: 0,
              width: 1,
              height: "1.6em",
              backgroundColor: y,
              transform: "translateY(-50%)",
              transition: `background-color ${v}`,
              content: '""'
            }
          },
          "> tr:not(:last-child) > th[colspan]": {
            borderBottom: 0
          }
        },
        [`${t}:not(${t}-bordered)`]: {
          [`${t}-tbody`]: {
            "> tr": {
              "> td": {
                borderTop: C,
                borderBottom: "transparent"
              },
              "&:last-child > td": {
                borderBottom: C
              },
              [`&:first-child > td,\n              &${t}-measure-row + tr > td`]: {
                borderTop: "none",
                borderTopColor: "transparent"
              }
            }
          }
        },
        [`${t}${t}-bordered`]: {
          [`${t}-tbody`]: {
            "> tr": {
              "> td": {
                borderBottom: C
              }
            }
          }
        },
        [`${t}-tbody`]: {
          "> tr": {
            "> td": {
              transition: `background ${v}, border-color ${v}`,
              [`\n              > ${t}-wrapper:only-child,\n              > ${t}-expanded-row-fixed > ${t}-wrapper:only-child\n            `]: {
                [t]: {
                  marginBlock: `-${n}px`,
                  marginInline: `${e.tableExpandColumnWidth-o}px -${o}px`,
                  [`${t}-tbody > tr:last-child > td`]: {
                    borderBottom: 0,
                    "&:first-child, &:last-child": {
                      borderRadius: 0
                    }
                  }
                }
              }
            },
            [`\n            &${t}-row:hover > td,\n            > td${t}-cell-row-hover\n          `]: {
              background: h
            },
            [`&${t}-row-selected`]: {
              "> td": {
                background: m
              },
              "&:hover > td": {
                background: g
              }
            }
          }
        },
        [`${t}-footer`]: {
          padding: `${n}px ${o}px`,
          color: b,
          background: x
        }
      })
    }
  },
  Ro = ge("Table", (e => {
    const {
      controlItemBgActive: t,
      controlItemBgActiveHover: l,
      colorTextPlaceholder: n,
      colorTextHeading: o,
      colorSplit: a,
      colorBorderSecondary: r,
      fontSize: i,
      padding: d,
      paddingXS: s,
      paddingSM: c,
      controlHeight: u,
      colorFillAlter: p,
      colorIcon: v,
      colorIconHover: f,
      opacityLoading: y,
      colorBgContainer: h,
      borderRadiusLG: m,
      colorFillContent: g,
      colorFillSecondary: b,
      controlInteractiveSize: x
    } = e, w = new Ie(v), C = new Ie(f), S = t, $ = new Ie(b).onBackground(h).toHexString(), k = new Ie(g).onBackground(h).toHexString(), K = new Ie(p).onBackground(h).toHexString(), E = we(e, {
      tableFontSize: i,
      tableBg: h,
      tableRadius: m,
      tablePaddingVertical: d,
      tablePaddingHorizontal: d,
      tablePaddingVerticalMiddle: c,
      tablePaddingHorizontalMiddle: s,
      tablePaddingVerticalSmall: s,
      tablePaddingHorizontalSmall: s,
      tableBorderColor: r,
      tableHeaderTextColor: o,
      tableHeaderBg: K,
      tableFooterTextColor: o,
      tableFooterBg: K,
      tableHeaderCellSplitColor: r,
      tableHeaderSortBg: $,
      tableHeaderSortHoverBg: k,
      tableHeaderIconColor: w.clone().setAlpha(w.getAlpha() * y).toRgbString(),
      tableHeaderIconColorHover: C.clone().setAlpha(C.getAlpha() * y).toRgbString(),
      tableBodySortBg: K,
      tableFixedHeaderSortActiveBg: $,
      tableHeaderFilterActiveBg: g,
      tableFilterDropdownBg: h,
      tableRowHoverBg: K,
      tableSelectedRowBg: S,
      tableSelectedRowHoverBg: l,
      zIndexTableFixed: 2,
      zIndexTableSticky: 3,
      tableFontSizeMiddle: i,
      tableFontSizeSmall: i,
      tableSelectionColumnWidth: u,
      tableExpandIconBg: h,
      tableExpandColumnWidth: x + 2 * e.padding,
      tableExpandedRowBg: p,
      tableFilterDropdownWidth: 120,
      tableFilterDropdownHeight: 264,
      tableFilterDropdownSearchWidth: 140,
      tableScrollThumbSize: 8,
      tableScrollThumbBg: n,
      tableScrollThumbBgHover: o,
      tableScrollBg: a
    });
    return [Po(E), wo(E), No(E), Eo(E), bo(E), yo(E), Co(E), go(E), No(E), mo(E), $o(E), xo(E), Oo(E), ho(E), ko(E), Ko(E), So(E)]
  })),
  To = [],
  Io = () => ({
    prefixCls: oe(),
    columns: Ee(),
    rowKey: ae([String, Function]),
    tableLayout: oe(),
    rowClassName: ae([String, Function]),
    title: re(),
    footer: re(),
    id: oe(),
    showHeader: Ke(),
    components: ne(),
    customRow: re(),
    customHeaderRow: re(),
    direction: oe(),
    expandFixed: ae([Boolean, String]),
    expandColumnWidth: Number,
    expandedRowKeys: Ee(),
    defaultExpandedRowKeys: Ee(),
    expandedRowRender: re(),
    expandRowByClick: Ke(),
    expandIcon: re(),
    onExpand: re(),
    onExpandedRowsChange: re(),
    "onUpdate:expandedRowKeys": re(),
    defaultExpandAllRows: Ke(),
    indentSize: Number,
    expandIconColumnIndex: Number,
    showExpandColumn: Ke(),
    expandedRowClassName: re(),
    childrenColumnName: oe(),
    rowExpandable: re(),
    sticky: ae([Boolean, Object]),
    dropdownPrefixCls: String,
    dataSource: Ee(),
    pagination: ae([Boolean, Object]),
    loading: ae([Boolean, Object]),
    size: oe(),
    bordered: Ke(),
    locale: ne(),
    onChange: re(),
    onResizeColumn: re(),
    rowSelection: ne(),
    getPopupContainer: re(),
    scroll: ne(),
    sortDirections: Ee(),
    showSorterTooltip: ae([Boolean, Object], !0),
    transformCellText: re()
  }),
  Do = e({
    name: "InternalTable",
    inheritAttrs: !1,
    props: fe(d(d({}, Io()), {
      contextSlots: ne()
    }), {
      rowKey: "key"
    }),
    setup(e, n) {
      let {
        attrs: r,
        slots: i,
        expose: c,
        emit: u
      } = n;
      N(!("function" == typeof e.rowKey && e.rowKey.length > 1), "Table", "`index` parameter of `rowKey` function is deprecated. There is no guarantee that it will work as expected."), (e => {
        t(Dt, e)
      })(l((() => e.contextSlots))), (e => {
        t(At, e)
      })({
        onResizeColumn: (e, t) => {
          u("resizeColumn", e, t)
        }
      });
      const p = pt(),
        v = l((() => {
          const t = new Set(Object.keys(p.value).filter((e => p.value[e])));
          return e.columns.filter((e => !e.responsive || e.responsive.some((e => t.has(e)))))
        })),
        {
          size: h,
          renderEmpty: g,
          direction: b,
          prefixCls: x,
          configProvider: w
        } = ke("table", e),
        [C, S] = Ro(x),
        $ = l((() => {
          var t;
          return e.transformCellText || (null === (t = w.transformCellText) || void 0 === t ? void 0 : t.value)
        })),
        [k] = Be("Table", Ae.Table, H(e, "locale")),
        K = l((() => e.dataSource || To)),
        E = l((() => w.getPrefixCls("dropdown", e.dropdownPrefixCls))),
        P = l((() => e.childrenColumnName || "children")),
        R = l((() => K.value.some((e => null == e ? void 0 : e[P.value])) ? "nest" : e.expandedRowRender ? "row" : null)),
        T = s({
          body: null
        }),
        D = e => {
          d(T, e)
        },
        B = l((() => "function" == typeof e.rowKey ? e.rowKey : t => null == t ? void 0 : t[e.rowKey])),
        [A] = function(e, t, l) {
          const n = o({});
          return m([e, t, l], (() => {
            const o = new Map,
              a = l.value,
              r = t.value;
            ! function e(t) {
              t.forEach(((t, l) => {
                const n = a(t, l);
                o.set(n, t), t && "object" == typeof t && r in t && e(t[r] || [])
              }))
            }(e.value), n.value = {
              kvMap: o
            }
          }), {
            deep: !0,
            immediate: !0
          }), [function(e) {
            return n.value.kvMap.get(e)
          }]
        }(K, P, B),
        j = {},
        F = function(t, l) {
          let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            pagination: o,
            scroll: a,
            onChange: r
          } = e, i = d(d({}, j), t);
          n && (j.resetPagination(), i.pagination.current && (i.pagination.current = 1), o && o.onChange && o.onChange(1, i.pagination.pageSize)), a && !1 !== a.scrollToFirstRowOnChange && T.body && ut(0, {
            getContainer: () => T.body
          }), null == r || r(i.pagination, i.filters, i.sorter, {
            currentDataSource: ro(Gl(K.value, i.sorterStates, P.value), i.filterStates),
            action: l
          })
        },
        [z, L, W, _] = Yl({
          prefixCls: x,
          mergedColumns: v,
          onSorterChange: (e, t) => {
            F({
              sorter: e,
              sorterStates: t
            }, "sort", !1)
          },
          sortDirections: l((() => e.sortDirections || ["ascend", "descend"])),
          tableLocale: k,
          showSorterTooltip: H(e, "showSorterTooltip")
        }),
        V = l((() => Gl(K.value, L.value, P.value))),
        [X, U, G] = so({
          prefixCls: x,
          locale: k,
          dropdownPrefixCls: E,
          mergedColumns: v,
          onFilterChange: (e, t) => {
            F({
              filters: e,
              filterStates: t
            }, "filter", !0)
          },
          getPopupContainer: H(e, "getPopupContainer")
        }),
        Y = l((() => ro(V.value, U.value))),
        [q] = fo(H(e, "contextSlots")),
        Q = l((() => {
          const e = {},
            t = G.value;
          return Object.keys(t).forEach((l => {
            null !== t[l] && (e[l] = t[l])
          })), d(d({}, W.value), {
            filters: e
          })
        })),
        [J] = uo(Q),
        [Z, ee] = El(l((() => Y.value.length)), H(e, "pagination"), ((e, t) => {
          F({
            pagination: d(d({}, j.pagination), {
              current: e,
              pageSize: t
            })
          }, "paginate")
        }));
      O((() => {
        j.sorter = _.value, j.sorterStates = L.value, j.filters = G.value, j.filterStates = U.value, j.pagination = !1 === e.pagination ? {} : function(e, t) {
          const l = {
              current: e.current,
              pageSize: e.pageSize
            },
            n = t && "object" == typeof t ? t : {};
          return Object.keys(n).forEach((t => {
            const n = e[t];
            "function" != typeof n && (l[t] = n)
          })), l
        }(Z.value, e.pagination), j.resetPagination = ee
      }));
      const te = l((() => {
        if (!1 === e.pagination || !Z.value.pageSize) return Y.value;
        const {
          current: t = 1,
          total: l,
          pageSize: n = Kl
        } = Z.value;
        return N(t > 0, "Table", "`current` should be positive number."), Y.value.length < l ? Y.value.length > n ? Y.value.slice((t - 1) * n, t * n) : Y.value : Y.value.slice((t - 1) * n, t * n)
      }));
      O((() => {
        M((() => {
          const {
            total: e,
            pageSize: t = Kl
          } = Z.value;
          Y.value.length < e && Y.value.length > t && N(!1, "Table", "`dataSource` length is less than `pagination.total` but large than `pagination.pageSize`. Please make sure your config correct data with async mode.")
        }))
      }), {
        flush: "post"
      });
      const le = l((() => !1 === e.showExpandColumn ? -1 : "nest" === R.value && void 0 === e.expandIconColumnIndex ? e.rowSelection ? 1 : 0 : e.expandIconColumnIndex > 0 && e.rowSelection ? e.expandIconColumnIndex - 1 : e.expandIconColumnIndex)),
        ne = I();
      m((() => e.rowSelection), (() => {
        ne.value = e.rowSelection ? d({}, e.rowSelection) : e.rowSelection
      }), {
        deep: !0,
        immediate: !0
      });
      const [oe, ae] = Dl(ne, {
        prefixCls: x,
        data: Y,
        pageData: te,
        getRowKey: B,
        getRecordByKey: A,
        expandType: R,
        childrenColumnName: P,
        locale: k,
        getPopupContainer: l((() => e.getPopupContainer))
      }), re = (t, l, n) => {
        let o;
        const {
          rowClassName: a
        } = e;
        return o = y("function" == typeof a ? a(t, l, n) : a), y({
          [`${x.value}-row-selected`]: ae.value.has(B.value(t, l))
        }, o)
      };
      c({
        selectedKeySet: ae
      });
      const ie = l((() => "number" == typeof e.indentSize ? e.indentSize : 15)),
        de = e => J(oe(X(z(q(e)))));
      return () => {
        var t;
        const {
          expandIcon: l = i.expandIcon || po(k.value),
          pagination: n,
          loading: o,
          bordered: s
        } = e;
        let c, u, p;
        if (!1 !== n && (null === (t = Z.value) || void 0 === t ? void 0 : t.total)) {
          let e;
          e = Z.value.size ? Z.value.size : "small" === h.value || "middle" === h.value ? "small" : void 0;
          const t = t => a(Fe, f(f({}, Z.value), {}, {
              class: [`${x.value}-pagination ${x.value}-pagination-${t}`, Z.value.class],
              size: e
            }), null),
            l = "rtl" === b.value ? "left" : "right",
            {
              position: n
            } = Z.value;
          if (null !== n && Array.isArray(n)) {
            const e = n.find((e => e.includes("top"))),
              o = n.find((e => e.includes("bottom"))),
              a = n.every((e => "none" == `${e}`));
            e || o || a || (u = t(l)), e && (c = t(e.toLowerCase().replace("top", ""))), o && (u = t(o.toLowerCase().replace("bottom", "")))
          } else u = t(l)
        }
        "boolean" == typeof o ? p = {
          spinning: o
        } : "object" == typeof o && (p = d({
          spinning: !0
        }, o));
        const m = y(`${x.value}-wrapper`, {
            [`${x.value}-wrapper-rtl`]: "rtl" === b.value
          }, r.class, S.value),
          w = ve(e, ["columns"]);
        return C(a("div", {
          class: m,
          style: r.style
        }, [a(je, f({
          spinning: !1
        }, p), {
          default: () => [c, a(kl, f(f(f({}, r), w), {}, {
            expandedRowKeys: e.expandedRowKeys,
            defaultExpandedRowKeys: e.defaultExpandedRowKeys,
            expandIconColumnIndex: le.value,
            indentSize: ie.value,
            expandIcon: l,
            columns: v.value,
            direction: b.value,
            prefixCls: x.value,
            class: y({
              [`${x.value}-middle`]: "middle" === h.value,
              [`${x.value}-small`]: "small" === h.value,
              [`${x.value}-bordered`]: s,
              [`${x.value}-empty`]: 0 === K.value.length
            }),
            data: te.value,
            rowKey: B.value,
            rowClassName: re,
            internalHooks: $l,
            internalRefs: T,
            onUpdateInternalRefs: D,
            transformColumns: de,
            transformCellText: $.value
          }), d(d({}, i), {
            emptyText: () => {
              var t, l;
              return (null === (t = i.emptyText) || void 0 === t ? void 0 : t.call(i)) || (null === (l = e.locale) || void 0 === l ? void 0 : l.emptyText) || g("Table")
            }
          })), u]
        })]))
      }
    }
  }),
  Bo = e({
    name: "ATable",
    inheritAttrs: !1,
    props: fe(Io(), {
      rowKey: "key"
    }),
    slots: Object,
    setup(e, t) {
      let {
        attrs: l,
        slots: n,
        expose: o
      } = t;
      const r = I();
      return o({
        table: r
      }), () => {
        var t;
        const o = e.columns || Fl(null === (t = n.default) || void 0 === t ? void 0 : t.call(n));
        return a(Do, f(f(f({
          ref: r
        }, l), e), {}, {
          columns: o || [],
          expandedRowRender: n.expandedRowRender || e.expandedRowRender,
          contextSlots: d({}, n)
        }), n)
      }
    }
  }),
  Ao = e({
    name: "ATableColumn",
    slots: Object,
    render: () => null
  }),
  Ho = e({
    name: "ATableColumnGroup",
    slots: Object,
    __ANT_TABLE_COLUMN_GROUP: !0,
    render: () => null
  }),
  jo = pl,
  Fo = fl,
  zo = d(hl, {
    Cell: Fo,
    Row: jo,
    name: "ATableSummary"
  }),
  Lo = d(Bo, {
    SELECTION_ALL: Nl,
    SELECTION_INVERT: Pl,
    SELECTION_NONE: Rl,
    SELECTION_COLUMN: Ol,
    EXPAND_COLUMN: nl,
    Column: Ao,
    ColumnGroup: Ho,
    Summary: zo,
    install: e => (e.component(zo.name, zo), e.component(Fo.name, Fo), e.component(jo.name, jo), e.component(Bo.name, Bo), e.component(Ao.name, Ao), e.component(Ho.name, Ho), e)
  });
export {
  Lo as _
};
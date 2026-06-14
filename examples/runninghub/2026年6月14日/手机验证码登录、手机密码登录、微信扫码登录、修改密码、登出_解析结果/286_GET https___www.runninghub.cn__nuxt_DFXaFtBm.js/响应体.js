import {
  ad as e,
  Y as t,
  fo as l,
  ac as o,
  fp as n,
  eA as a,
  a6 as i,
  dG as s,
  bp as r,
  gM as u,
  r as c,
  j as v,
  v as d,
  E as p,
  I as h,
  a8 as f,
  af as m,
  g,
  s as b,
  t as y,
  D as S,
  dB as w,
  w as O,
  cZ as M,
  T as x,
  b_ as I,
  f9 as C,
  a1 as E,
  hM as H,
  cq as T,
  bX as R,
  n as N,
  g$ as $,
  cl as F,
  fh as D,
  gk as V,
  a9 as L,
  gl as k,
  cm as A,
  bZ as P,
  h2 as j,
  gm as _,
  hN as B,
  fg as z,
  cy as U,
  a7 as Y,
  g9 as K
} from "./DqA9KkXm.js";
import {
  d as G,
  u as W,
  T as X,
  i as q,
  a as Z,
  e as J,
  f as Q,
  h as ee,
  t as te,
  B as le,
  b as oe,
  c as ne,
  g as ae
} from "./DzpSd_QE.js";
import {
  u as ie
} from "./C40BWTMG.js";
import {
  u as se
} from "./BNM_APa3.js";
const re = (n, a) => {
  let {
    height: i,
    offset: s,
    prefixCls: r,
    onInnerResize: u
  } = n, {
    slots: c
  } = a;
  var v;
  let d = {},
    p = {
      display: "flex",
      flexDirection: "column"
    };
  return void 0 !== s && (d = {
    height: `${i}px`,
    position: "relative",
    overflow: "hidden"
  }, p = e(e({}, p), {
    transform: `translateY(${s}px)`,
    position: "absolute",
    left: 0,
    right: 0,
    top: 0
  })), t("div", {
    style: d
  }, [t(l, {
    onResize: e => {
      let {
        offsetHeight: t
      } = e;
      t && u && u()
    }
  }, {
    default: () => [t("div", {
      style: p,
      class: o({
        [`${r}-holder-inner`]: r
      })
    }, [null === (v = c.default) || void 0 === v ? void 0 : v.call(c)])]
  })])
};
re.displayName = "Filter", re.inheritAttrs = !1, re.props = {
  prefixCls: String,
  height: Number,
  offset: Number,
  onInnerResize: Function
};
const ue = (e, t) => {
  let {
    setRef: l
  } = e, {
    slots: o
  } = t;
  var i;
  const s = n(null === (i = o.default) || void 0 === i ? void 0 : i.call(o));
  return s && s.length ? a(s[0], {
    ref: l
  }) : s
};
ue.props = {
  setRef: {
    type: Function,
    default: () => {}
  }
};

function ce(e) {
  return "touches" in e ? e.touches[0].pageY : e.pageY
}
const ve = i({
  compatConfig: {
    MODE: 3
  },
  name: "ScrollBar",
  inheritAttrs: !1,
  props: {
    prefixCls: String,
    scrollTop: Number,
    scrollHeight: Number,
    height: Number,
    count: Number,
    onScroll: {
      type: Function
    },
    onStartMove: {
      type: Function
    },
    onStopMove: {
      type: Function
    }
  },
  setup: () => ({
    moveRaf: null,
    scrollbarRef: G(),
    thumbRef: G(),
    visibleTimeout: null,
    state: r({
      dragging: !1,
      pageY: null,
      startTop: null,
      visible: !1
    })
  }),
  watch: {
    scrollTop: {
      handler() {
        this.delayHidden()
      },
      flush: "post"
    }
  },
  mounted() {
    var e, t;
    null === (e = this.scrollbarRef.current) || void 0 === e || e.addEventListener("touchstart", this.onScrollbarTouchStart, !!u && {
      passive: !1
    }), null === (t = this.thumbRef.current) || void 0 === t || t.addEventListener("touchstart", this.onMouseDown, !!u && {
      passive: !1
    })
  },
  beforeUnmount() {
    this.removeEvents(), clearTimeout(this.visibleTimeout)
  },
  methods: {
    delayHidden() {
      clearTimeout(this.visibleTimeout), this.state.visible = !0, this.visibleTimeout = setTimeout((() => {
        this.state.visible = !1
      }), 2e3)
    },
    onScrollbarTouchStart(e) {
      e.preventDefault()
    },
    onContainerMouseDown(e) {
      e.stopPropagation(), e.preventDefault()
    },
    patchEvents() {
      window.addEventListener("mousemove", this.onMouseMove), window.addEventListener("mouseup", this.onMouseUp), this.thumbRef.current.addEventListener("touchmove", this.onMouseMove, !!u && {
        passive: !1
      }), this.thumbRef.current.addEventListener("touchend", this.onMouseUp)
    },
    removeEvents() {
      window.removeEventListener("mousemove", this.onMouseMove), window.removeEventListener("mouseup", this.onMouseUp), this.scrollbarRef.current.removeEventListener("touchstart", this.onScrollbarTouchStart, !!u && {
        passive: !1
      }), this.thumbRef.current && (this.thumbRef.current.removeEventListener("touchstart", this.onMouseDown, !!u && {
        passive: !1
      }), this.thumbRef.current.removeEventListener("touchmove", this.onMouseMove, !!u && {
        passive: !1
      }), this.thumbRef.current.removeEventListener("touchend", this.onMouseUp)), s.cancel(this.moveRaf)
    },
    onMouseDown(t) {
      const {
        onStartMove: l
      } = this.$props;
      e(this.state, {
        dragging: !0,
        pageY: ce(t),
        startTop: this.getTop()
      }), l(), this.patchEvents(), t.stopPropagation(), t.preventDefault()
    },
    onMouseMove(e) {
      const {
        dragging: t,
        pageY: l,
        startTop: o
      } = this.state, {
        onScroll: n
      } = this.$props;
      if (s.cancel(this.moveRaf), t) {
        const t = o + (ce(e) - l),
          a = this.getEnableScrollRange(),
          i = this.getEnableHeightRange(),
          r = i ? t / i : 0,
          u = Math.ceil(r * a);
        this.moveRaf = s((() => {
          n(u)
        }))
      }
    },
    onMouseUp() {
      const {
        onStopMove: e
      } = this.$props;
      this.state.dragging = !1, e(), this.removeEvents()
    },
    getSpinHeight() {
      const {
        height: e,
        scrollHeight: t
      } = this.$props;
      let l = e / t * 100;
      return l = Math.max(l, 20), l = Math.min(l, e / 2), Math.floor(l)
    },
    getEnableScrollRange() {
      const {
        scrollHeight: e,
        height: t
      } = this.$props;
      return e - t || 0
    },
    getEnableHeightRange() {
      const {
        height: e
      } = this.$props;
      return e - this.getSpinHeight() || 0
    },
    getTop() {
      const {
        scrollTop: e
      } = this.$props, t = this.getEnableScrollRange(), l = this.getEnableHeightRange();
      if (0 === e || 0 === t) return 0;
      return e / t * l
    },
    showScroll() {
      const {
        height: e,
        scrollHeight: t
      } = this.$props;
      return t > e
    }
  },
  render() {
    const {
      dragging: e,
      visible: l
    } = this.state, {
      prefixCls: n
    } = this.$props, a = this.getSpinHeight() + "px", i = this.getTop() + "px", s = this.showScroll(), r = s && l;
    return t("div", {
      ref: this.scrollbarRef,
      class: o(`${n}-scrollbar`, {
        [`${n}-scrollbar-show`]: s
      }),
      style: {
        width: "8px",
        top: 0,
        bottom: 0,
        right: 0,
        position: "absolute",
        display: r ? void 0 : "none"
      },
      onMousedown: this.onContainerMouseDown,
      onMousemove: this.delayHidden
    }, [t("div", {
      ref: this.thumbRef,
      class: o(`${n}-scrollbar-thumb`, {
        [`${n}-scrollbar-thumb-moving`]: e
      }),
      style: {
        width: "100%",
        height: a,
        top: i,
        left: 0,
        position: "absolute",
        background: "rgba(0, 0, 0, 0.5)",
        borderRadius: "99px",
        cursor: "pointer",
        userSelect: "none"
      },
      onMousedown: this.onMouseDown
    }, null)])
  }
});
const de = "object" == typeof navigator && /Firefox/i.test(navigator.userAgent),
  pe = (e, t) => {
    let l = !1,
      o = null;
    return function(n) {
      let a = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const i = n < 0 && e.value || n > 0 && t.value;
      return a && i ? (clearTimeout(o), l = !1) : i && !l || (clearTimeout(o), l = !0, o = setTimeout((() => {
        l = !1
      }), 50)), !l && i
    }
  };
const he = 14 / 15;
var fe = function(e, t) {
  var l = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (l[o] = e[o]);
  if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
    var n = 0;
    for (o = Object.getOwnPropertySymbols(e); n < o.length; n++) t.indexOf(o[n]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[n]) && (l[o[n]] = e[o[n]])
  }
  return l
};
const me = [],
  ge = {
    overflowY: "auto",
    overflowAnchor: "none"
  };
const be = i({
  compatConfig: {
    MODE: 3
  },
  name: "List",
  inheritAttrs: !1,
  props: {
    prefixCls: String,
    data: f.array,
    height: Number,
    itemHeight: Number,
    fullHeight: {
      type: Boolean,
      default: void 0
    },
    itemKey: {
      type: [String, Number, Function],
      required: !0
    },
    component: {
      type: [String, Object]
    },
    virtual: {
      type: Boolean,
      default: void 0
    },
    children: Function,
    onScroll: Function,
    onMousedown: Function,
    onMouseenter: Function,
    onVisibleChange: Function
  },
  setup(t, l) {
    let {
      expose: o
    } = l;
    const n = g((() => {
        const {
          height: e,
          itemHeight: l,
          virtual: o
        } = t;
        return !(!1 === o || !e || !l)
      })),
      a = g((() => {
        const {
          height: e,
          itemHeight: l,
          data: o
        } = t;
        return n.value && o && l * o.length > e
      })),
      i = r({
        scrollTop: 0,
        scrollMoving: !1
      }),
      f = g((() => t.data || me)),
      m = b([]);
    v(f, (() => {
      m.value = y(f.value).slice()
    }), {
      immediate: !0
    });
    const M = b((e => {}));
    v((() => t.itemKey), (e => {
      M.value = "function" == typeof e ? e : t => null == t ? void 0 : t[e]
    }), {
      immediate: !0
    });
    const x = b(),
      I = b(),
      C = b(),
      E = e => M.value(e),
      H = {
        getKey: E
      };

    function T(e) {
      let t;
      t = "function" == typeof e ? e(i.scrollTop) : e;
      const l = function(e) {
        let t = e;
        Number.isNaN(L.value) || (t = Math.min(t, L.value));
        return t = Math.max(t, 0), t
      }(t);
      x.value && (x.value.scrollTop = l), i.scrollTop = l
    }
    const [R, N, $, F] = function(e, t) {
      const l = new Map,
        o = new Map,
        n = c(Symbol("update"));
      let a;

      function i() {
        s.cancel(a)
      }

      function r() {
        i(), a = s((() => {
          l.forEach(((e, t) => {
            if (e && e.offsetParent) {
              const {
                offsetHeight: l
              } = e;
              o.get(t) !== l && (n.value = Symbol("update"), o.set(t, e.offsetHeight))
            }
          }))
        }))
      }
      return v(e, (() => {
        n.value = Symbol("update")
      })), d((() => {
        i()
      })), [function(e, o) {
        const n = t(e);
        l.get(n), o ? (l.set(n, o.$el || o), r()) : l.delete(n)
      }, r, o, n]
    }(m, E), D = r({
      scrollHeight: void 0,
      start: 0,
      end: 0,
      offset: void 0
    }), V = b(0);
    p((() => {
      S((() => {
        var e;
        V.value = (null === (e = I.value) || void 0 === e ? void 0 : e.offsetHeight) || 0
      }))
    })), w((() => {
      S((() => {
        var e;
        V.value = (null === (e = I.value) || void 0 === e ? void 0 : e.offsetHeight) || 0
      }))
    })), v([n, m], (() => {
      n.value || e(D, {
        scrollHeight: void 0,
        start: 0,
        end: m.value.length - 1,
        offset: void 0
      })
    }), {
      immediate: !0
    }), v([n, m, V, a], (() => {
      n.value && !a.value && e(D, {
        scrollHeight: V.value,
        start: 0,
        end: m.value.length - 1,
        offset: void 0
      }), x.value && (i.scrollTop = x.value.scrollTop)
    }), {
      immediate: !0
    }), v([a, n, () => i.scrollTop, m, F, () => t.height, V], (() => {
      if (!n.value || !a.value) return;
      let l, o, s, r = 0;
      const u = m.value.length,
        c = m.value,
        v = i.scrollTop,
        {
          itemHeight: d,
          height: p
        } = t,
        h = v + p;
      for (let e = 0; e < u; e += 1) {
        const t = c[e],
          n = E(t);
        let a = $.get(n);
        void 0 === a && (a = d);
        const i = r + a;
        void 0 === l && i >= v && (l = e, o = r), void 0 === s && i > h && (s = e), r = i
      }
      void 0 === l && (l = 0, o = 0, s = Math.ceil(p / d)), void 0 === s && (s = u - 1), s = Math.min(s + 1, u), e(D, {
        scrollHeight: r,
        start: l,
        end: s,
        offset: o
      })
    }), {
      immediate: !0
    });
    const L = g((() => D.scrollHeight - t.height));
    const k = g((() => i.scrollTop <= 0)),
      A = g((() => i.scrollTop >= L.value)),
      P = pe(k, A);
    const [j, _] = function(e, t, l, o) {
      let n = 0,
        a = null,
        i = null,
        r = !1;
      const u = pe(t, l);
      return [function(t) {
        if (!e.value) return;
        s.cancel(a);
        const {
          deltaY: l
        } = t;
        n += l, i = l, u(l) || (de || t.preventDefault(), a = s((() => {
          o(n * (r ? 10 : 1)), n = 0
        })))
      }, function(t) {
        e.value && (r = t.detail === i)
      }]
    }(n, k, A, (e => {
      T((t => t + e))
    }));

    function B(e) {
      n.value && e.preventDefault()
    }! function(e, t, l) {
      let o = !1,
        n = 0,
        a = null,
        i = null;
      const s = () => {
          a && (a.removeEventListener("touchmove", r), a.removeEventListener("touchend", u))
        },
        r = e => {
          if (o) {
            const t = Math.ceil(e.touches[0].pageY);
            let o = n - t;
            n = t, l(o) && e.preventDefault(), clearInterval(i), i = setInterval((() => {
              o *= he, (!l(o, !0) || Math.abs(o) <= .1) && clearInterval(i)
            }), 16)
          }
        },
        u = () => {
          o = !1, s()
        },
        c = e => {
          s(), 1 !== e.touches.length || o || (o = !0, n = Math.ceil(e.touches[0].pageY), a = e.target, a.addEventListener("touchmove", r, {
            passive: !1
          }), a.addEventListener("touchend", u))
        },
        d = () => {};
      p((() => {
        document.addEventListener("touchmove", d, {
          passive: !1
        }), v(e, (e => {
          t.value.removeEventListener("touchstart", c), s(), clearInterval(i), e && t.value.addEventListener("touchstart", c, {
            passive: !1
          })
        }), {
          immediate: !0
        })
      })), h((() => {
        document.removeEventListener("touchmove", d)
      }))
    }(n, x, ((e, t) => !P(e, t) && (j({
      preventDefault() {},
      deltaY: e
    }), !0)));
    const z = () => {
      x.value && (x.value.removeEventListener("wheel", j, !!u && {
        passive: !1
      }), x.value.removeEventListener("DOMMouseScroll", _), x.value.removeEventListener("MozMousePixelScroll", B))
    };
    O((() => {
      S((() => {
        x.value && (z(), x.value.addEventListener("wheel", j, !!u && {
          passive: !1
        }), x.value.addEventListener("DOMMouseScroll", _), x.value.addEventListener("MozMousePixelScroll", B))
      }))
    })), h((() => {
      z()
    }));
    const U = function(e, t, l, o, n, a, i, r) {
      let u;
      return c => {
        if (null == c) return void r();
        s.cancel(u);
        const v = t.value,
          d = o.itemHeight;
        if ("number" == typeof c) i(c);
        else if (c && "object" == typeof c) {
          let t;
          const {
            align: o
          } = c;
          "index" in c ? ({
            index: t
          } = c) : t = v.findIndex((e => n(e) === c.key));
          const {
            offset: r = 0
          } = c, p = (c, h) => {
            if (c < 0 || !e.value) return;
            const f = e.value.clientHeight;
            let m = !1,
              g = h;
            if (f) {
              const a = h || o;
              let s = 0,
                u = 0,
                c = 0;
              const p = Math.min(v.length, t);
              for (let e = 0; e <= p; e += 1) {
                const o = n(v[e]);
                u = s;
                const a = l.get(o);
                c = u + (void 0 === a ? d : a), s = c, e === t && void 0 === a && (m = !0)
              }
              const b = e.value.scrollTop;
              let y = null;
              switch (a) {
                case "top":
                  y = u - r;
                  break;
                case "bottom":
                  y = c - f + r;
                  break;
                default:
                  u < b ? g = "top" : c > b + f && (g = "bottom")
              }
              null !== y && y !== b && i(y)
            }
            u = s((() => {
              m && a(), p(c - 1, g)
            }), 2)
          };
          p(5)
        }
      }
    }(x, m, $, t, E, N, T, (() => {
      var e;
      null === (e = C.value) || void 0 === e || e.delayHidden()
    }));
    o({
      scrollTo: U
    });
    const Y = g((() => {
      let l = null;
      return t.height && (l = e({
        [t.fullHeight ? "height" : "maxHeight"]: t.height + "px"
      }, ge), n.value && (l.overflowY = "hidden", i.scrollMoving && (l.pointerEvents = "none"))), l
    }));
    v([() => D.start, () => D.end, m], (() => {
      if (t.onVisibleChange) {
        const e = m.value.slice(D.start, D.end + 1);
        t.onVisibleChange(e, m.value)
      }
    }), {
      flush: "post"
    });
    return {
      state: i,
      mergedData: m,
      componentStyle: Y,
      onFallbackScroll: function(e) {
        var l;
        const {
          scrollTop: o
        } = e.currentTarget;
        o !== i.scrollTop && T(o), null === (l = t.onScroll) || void 0 === l || l.call(t, e)
      },
      onScrollBar: function(e) {
        T(e)
      },
      componentRef: x,
      useVirtual: n,
      calRes: D,
      collectHeight: N,
      setInstance: R,
      sharedConfig: H,
      scrollBarRef: C,
      fillerInnerRef: I,
      delayHideScrollBar: () => {
        var e;
        null === (e = C.value) || void 0 === e || e.delayHidden()
      }
    }
  },
  render() {
    const l = e(e({}, this.$props), this.$attrs),
      {
        prefixCls: n = "rc-virtual-list",
        height: a,
        itemHeight: i,
        fullHeight: s,
        data: r,
        itemKey: u,
        virtual: c,
        component: v = "div",
        onScroll: d,
        children: p = this.$slots.default,
        style: h,
        class: f
      } = l,
      g = fe(l, ["prefixCls", "height", "itemHeight", "fullHeight", "data", "itemKey", "virtual", "component", "onScroll", "children", "style", "class"]),
      b = o(n, f),
      {
        scrollTop: y
      } = this.state,
      {
        scrollHeight: S,
        offset: w,
        start: O,
        end: M
      } = this.calRes,
      {
        componentStyle: x,
        onFallbackScroll: I,
        onScrollBar: C,
        useVirtual: E,
        collectHeight: H,
        sharedConfig: T,
        setInstance: R,
        mergedData: N,
        delayHideScrollBar: $
      } = this;
    return t("div", m({
      style: e(e({}, h), {
        position: "relative"
      }),
      class: b
    }, g), [t(v, {
      class: `${n}-holder`,
      style: x,
      ref: "componentRef",
      onScroll: I,
      onMouseenter: $
    }, {
      default: () => [t(re, {
        prefixCls: n,
        height: S,
        offset: w,
        onInnerResize: H,
        ref: "fillerInnerRef"
      }, {
        default: () => function(e, l, o, n, a, i) {
          let {
            getKey: s
          } = i;
          return e.slice(l, o + 1).map(((e, o) => {
            const i = a(e, l + o, {}),
              r = s(e);
            return t(ue, {
              key: r,
              setRef: t => n(e, t)
            }, {
              default: () => [i]
            })
          }))
        }(N, O, M, R, p, T)
      })]
    }), E && t(ve, {
      ref: "scrollBarRef",
      prefixCls: n,
      scrollTop: y,
      height: a,
      scrollHeight: S,
      count: N.length,
      onScroll: C,
      onStartMove: () => {
        this.state.scrollMoving = !0
      },
      onStopMove: () => {
        this.state.scrollMoving = !1
      }
    }, null)])
  }
});
const ye = Symbol("SelectContextKey");
var Se = function(e, t) {
  var l = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (l[o] = e[o]);
  if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
    var n = 0;
    for (o = Object.getOwnPropertySymbols(e); n < o.length; n++) t.indexOf(o[n]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[n]) && (l[o[n]] = e[o[n]])
  }
  return l
};

function we(e) {
  return "string" == typeof e || "number" == typeof e
}
const Oe = i({
  compatConfig: {
    MODE: 3
  },
  name: "OptionList",
  inheritAttrs: !1,
  setup(e, l) {
    let {
      expose: n,
      slots: a
    } = l;
    const i = W(),
      s = x(ye, {}),
      u = g((() => `${i.prefixCls}-item`)),
      c = ie((() => s.flattenOptions), [() => i.open, () => s.flattenOptions], (e => e[0])),
      d = G(),
      p = e => {
        e.preventDefault()
      },
      h = e => {
        d.current && d.current.scrollTo("number" == typeof e ? {
          index: e
        } : e)
      },
      f = function(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const l = c.value.length;
        for (let o = 0; o < l; o += 1) {
          const n = (e + o * t + l) % l,
            {
              group: a,
              data: i
            } = c.value[n];
          if (!a && !i.disabled) return n
        }
        return -1
      },
      b = r({
        activeIndex: f(0)
      }),
      w = function(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        b.activeIndex = e;
        const l = {
            source: t ? "keyboard" : "mouse"
          },
          o = c.value[e];
        o ? s.onActiveValue(o.value, e, l) : s.onActiveValue(null, -1, l)
      };
    v([() => c.value.length, () => i.searchValue], (() => {
      w(!1 !== s.defaultActiveFirstOption ? f(0) : -1)
    }), {
      immediate: !0
    });
    const O = e => s.rawValues.has(e) && "combobox" !== i.mode;
    v([() => i.open, () => i.searchValue], (() => {
      if (!i.multiple && i.open && 1 === s.rawValues.size) {
        const e = Array.from(s.rawValues)[0],
          t = y(c.value).findIndex((t => {
            let {
              data: l
            } = t;
            return l[s.fieldNames.value] === e
          })); - 1 !== t && (w(t), S((() => {
          h(t)
        })))
      }
      i.open && S((() => {
        var e;
        null === (e = d.current) || void 0 === e || e.scrollTo(void 0)
      }))
    }), {
      immediate: !0,
      flush: "post"
    });
    const M = e => {
        void 0 !== e && s.onSelect(e, {
          selected: !s.rawValues.has(e)
        }), i.multiple || i.toggleOpen(!1)
      },
      R = e => "function" == typeof e.label ? e.label() : e.label;

    function N(e) {
      const l = c.value[e];
      if (!l) return null;
      const o = l.data || {},
        {
          value: n
        } = o,
        {
          group: a
        } = l,
        s = H(o, !0),
        r = R(l);
      return l ? t("div", m(m({
        "aria-label": "string" != typeof r || a ? null : r
      }, s), {}, {
        key: e,
        role: a ? "presentation" : "option",
        id: `${i.id}_list_${e}`,
        "aria-selected": O(n)
      }), [n]) : null
    }
    return n({
      onKeydown: e => {
        const {
          which: t,
          ctrlKey: l
        } = e;
        switch (t) {
          case T.N:
          case T.P:
          case T.UP:
          case T.DOWN: {
            let e = 0;
            if (t === T.UP ? e = -1 : t === T.DOWN ? e = 1 : /(mac\sos|macintosh)/i.test(navigator.appVersion) && l && (t === T.N ? e = 1 : t === T.P && (e = -1)), 0 !== e) {
              const t = f(b.activeIndex + e, e);
              h(t), w(t, !0)
            }
            break
          }
          case T.ENTER: {
            const t = c.value[b.activeIndex];
            t && !t.data.disabled ? M(t.value) : M(void 0), i.open && e.preventDefault();
            break
          }
          case T.ESC:
            i.toggleOpen(!1), i.open && e.stopPropagation()
        }
      },
      onKeyup: () => {},
      scrollTo: e => {
        h(e)
      }
    }), () => {
      const {
        id: e,
        notFoundContent: l,
        onPopupScroll: n
      } = i, {
        menuItemSelectedIcon: r,
        fieldNames: v,
        virtual: h,
        listHeight: f,
        listItemHeight: g
      } = s, y = a.option, {
        activeIndex: S
      } = b, x = Object.keys(v).map((e => v[e]));
      return 0 === c.value.length ? t("div", {
        role: "listbox",
        id: `${e}_list`,
        class: `${u.value}-empty`,
        onMousedown: p
      }, [l]) : t(E, null, [t("div", {
        role: "listbox",
        id: `${e}_list`,
        style: {
          height: 0,
          width: 0,
          overflow: "hidden"
        }
      }, [N(S - 1), N(S), N(S + 1)]), t(be, {
        itemKey: "key",
        ref: d,
        data: c.value,
        height: f,
        itemHeight: g,
        fullHeight: !1,
        onMousedown: p,
        onScroll: n,
        virtual: h
      }, {
        default: (e, l) => {
          var n;
          const {
            group: a,
            groupOption: i,
            data: s,
            value: c
          } = e, {
            key: v
          } = s, d = "function" == typeof e.label ? e.label() : e.label;
          if (a) {
            const e = null !== (n = s.title) && void 0 !== n ? n : we(d) && d;
            return t("div", {
              class: o(u.value, `${u.value}-group`),
              title: e
            }, [y ? y(s) : void 0 !== d ? d : v])
          }
          const {
            disabled: p,
            title: h,
            children: f,
            style: g,
            class: b,
            className: E
          } = s, H = Se(s, ["disabled", "title", "children", "style", "class", "className"]), T = I(H, x), N = O(c), $ = `${u.value}-option`, F = o(u.value, $, b, E, {
            [`${$}-grouped`]: i,
            [`${$}-active`]: S === l && !p,
            [`${$}-disabled`]: p,
            [`${$}-selected`]: N
          }), D = R(e), V = !r || "function" == typeof r || N, L = "number" == typeof D ? D : D || c;
          let k = we(L) ? L.toString() : void 0;
          return void 0 !== h && (k = h), t("div", m(m({}, T), {}, {
            "aria-selected": N,
            class: F,
            title: k,
            onMousemove: e => {
              H.onMousemove && H.onMousemove(e), S === l || p || w(l)
            },
            onClick: e => {
              p || M(c), H.onClick && H.onClick(e)
            },
            style: g
          }), [t("div", {
            class: `${$}-content`
          }, [y ? y(s) : L]), C(r) || N, V && t(X, {
            class: `${u.value}-option-state`,
            customizeIcon: r,
            customizeIconProps: {
              isSelected: N
            }
          }, {
            default: () => [N ? "✓" : null]
          })])
        }
      })])
    }
  }
});
var Me = function(e, t) {
  var l = {};
  for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (l[o] = e[o]);
  if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
    var n = 0;
    for (o = Object.getOwnPropertySymbols(e); n < o.length; n++) t.indexOf(o[n]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[n]) && (l[o[n]] = e[o[n]])
  }
  return l
};

function xe(t) {
  let l = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return n(t).map(((t, o) => {
    var n;
    if (!C(t) || !t.type) return null;
    const {
      type: {
        isSelectOptGroup: a
      },
      key: i,
      children: s,
      props: r
    } = t;
    if (l || !a) return function(t) {
      const l = t,
        {
          key: o,
          children: n
        } = l,
        a = l.props,
        {
          value: i,
          disabled: s
        } = a,
        r = Me(a, ["value", "disabled"]),
        u = null == n ? void 0 : n.default;
      return e({
        key: o,
        value: void 0 !== i ? i : o,
        children: u,
        disabled: s || "" === s
      }, r)
    }(t);
    const u = s && s.default ? s.default() : void 0,
      c = (null == r ? void 0 : r.label) || (null === (n = s.label) || void 0 === n ? void 0 : n.call(s)) || i;
    return e(e({
      key: `__RC_SELECT_GRP__${null===i?o:String(i)}__`
    }, r), {
      label: c,
      options: xe(u || [])
    })
  })).filter((e => e))
}

function Ie(e) {
  return Array.isArray(e) ? e : void 0 !== e ? [e] : []
}

function Ce(e, t) {
  return Ie(e).join("").toUpperCase().includes(t)
}
const Ee = ["inputValue"];

function He() {
  return e(e({}, oe()), {
    prefixCls: String,
    id: String,
    backfill: {
      type: Boolean,
      default: void 0
    },
    fieldNames: Object,
    inputValue: String,
    searchValue: String,
    onSearch: Function,
    autoClearSearchValue: {
      type: Boolean,
      default: void 0
    },
    onSelect: Function,
    onDeselect: Function,
    filterOption: {
      type: [Boolean, Function],
      default: void 0
    },
    filterSort: Function,
    optionFilterProp: String,
    optionLabelProp: String,
    options: Array,
    defaultActiveFirstOption: {
      type: Boolean,
      default: void 0
    },
    virtual: {
      type: Boolean,
      default: void 0
    },
    listHeight: Number,
    listItemHeight: Number,
    menuItemSelectedIcon: f.any,
    mode: String,
    labelInValue: {
      type: Boolean,
      default: void 0
    },
    value: f.any,
    defaultValue: f.any,
    onChange: Function,
    children: Array
  })
}
const Te = i({
    compatConfig: {
      MODE: 3
    },
    name: "VcSelect",
    inheritAttrs: !1,
    props: R(He(), {
      prefixCls: "vc-select",
      autoClearSearchValue: !0,
      listHeight: 200,
      listItemHeight: 20,
      dropdownMatchSelectWidth: !0
    }),
    setup(l, o) {
      let {
        expose: n,
        attrs: a,
        slots: i
      } = o;
      const s = Z(N(l, "id")),
        r = g((() => J(l.mode))),
        u = g((() => !(l.options || !l.children))),
        d = g((() => (void 0 !== l.filterOption || "combobox" !== l.mode) && l.filterOption)),
        p = g((() => Q(l.fieldNames, u.value))),
        [h, f] = se("", {
          value: g((() => void 0 !== l.searchValue ? l.searchValue : l.inputValue)),
          postState: e => e || ""
        }),
        S = function(e, t, l) {
          const o = b(),
            n = b(),
            a = b(),
            i = b([]);
          return v([e, t], (() => {
            e.value ? i.value = y(e.value).slice() : i.value = xe(t.value)
          }), {
            immediate: !0,
            deep: !0
          }), O((() => {
            const e = i.value,
              t = new Map,
              s = new Map,
              r = l.value;
            ! function e(l) {
              let o = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
              for (let n = 0; n < l.length; n += 1) {
                const a = l[n];
                !a[r.options] || o ? (t.set(a[r.value], a), s.set(a[r.label], a)) : e(a[r.options], !0)
              }
            }(e), o.value = e, n.value = t, a.value = s
          })), {
            options: o,
            valueOptions: n,
            labelOptions: a
          }
        }(N(l, "options"), N(l, "children"), p),
        {
          valueOptions: w,
          labelOptions: x,
          options: C
        } = S,
        E = e => Ie(e).map((e => {
          var t, o;
          let n, a, i, s;
          var r;
          (r = e) && "object" == typeof r ? (i = e.key, a = e.label, n = null !== (t = e.value) && void 0 !== t ? t : i) : n = e;
          const u = w.value.get(n);
          return u && (void 0 === a && (a = null == u ? void 0 : u[l.optionLabelProp || p.value.label]), void 0 === i && (i = null !== (o = null == u ? void 0 : u.key) && void 0 !== o ? o : n), s = null == u ? void 0 : u.disabled), {
            label: a,
            value: n,
            key: i,
            disabled: s,
            option: u
          }
        })),
        [H, T] = se(l.defaultValue, {
          value: N(l, "value")
        }),
        R = g((() => {
          var e;
          const t = E(H.value);
          return "combobox" !== l.mode || (null === (e = t[0]) || void 0 === e ? void 0 : e.value) ? t : []
        })),
        [F, D] = ((t, l) => {
          const o = b({
            values: new Map,
            options: new Map
          });
          return [g((() => {
            const {
              values: n,
              options: a
            } = o.value, i = t.value.map((t => {
              var l;
              return void 0 === t.label ? e(e({}, t), {
                label: null === (l = n.get(t.value)) || void 0 === l ? void 0 : l.label
              }) : t
            })), s = new Map, r = new Map;
            return i.forEach((e => {
              s.set(e.value, e), r.set(e.value, l.value.get(e.value) || a.get(e.value))
            })), o.value.values = s, o.value.options = r, i
          })), e => l.value.get(e) || o.value.options.get(e)]
        })(R, w),
        V = g((() => {
          if (!l.mode && 1 === F.value.length) {
            const e = F.value[0];
            if (null === e.value && (null === e.label || void 0 === e.label)) return []
          }
          return F.value.map((t => {
            var l;
            return e(e({}, t), {
              label: null !== (l = "function" == typeof t.label ? t.label() : t.label) && void 0 !== l ? l : t.value
            })
          }))
        })),
        L = g((() => new Set(F.value.map((e => e.value)))));
      O((() => {
        var e;
        if ("combobox" === l.mode) {
          const t = null === (e = F.value[0]) || void 0 === e ? void 0 : e.value;
          null != t && f(String(t))
        }
      }), {
        flush: "post"
      });
      const k = (e, t) => {
          const l = null != t ? t : e;
          return {
            [p.value.value]: e,
            [p.value.label]: l
          }
        },
        A = b();
      O((() => {
        if ("tags" !== l.mode) return void(A.value = C.value);
        const e = C.value.slice();
        [...F.value].sort(((e, t) => e.value < t.value ? -1 : 1)).forEach((t => {
          const l = t.value;
          (e => w.value.has(e))(l) || e.push(k(l, t.label))
        })), A.value = e
      }));
      const P = (j = A, _ = p, B = h, z = d, U = N(l, "optionFilterProp"), g((() => {
        const t = B.value,
          l = null == U ? void 0 : U.value,
          o = null == z ? void 0 : z.value;
        if (!t || !1 === o) return j.value;
        const {
          options: n,
          label: a,
          value: i
        } = _.value, s = [], r = "function" == typeof o, u = t.toUpperCase(), c = r ? o : (e, t) => l ? Ce(t[l], u) : t[n] ? Ce(t["children" !== a ? a : "label"], u) : Ce(t[i], u), v = r ? e => q(e) : e => e;
        return j.value.forEach((l => {
          if (l[n])
            if (c(t, v(l))) s.push(l);
            else {
              const o = l[n].filter((e => c(t, v(e))));
              o.length && s.push(e(e({}, l), {
                [n]: o
              }))
            }
          else c(t, v(l)) && s.push(l)
        })), s
      })));
      var j, _, B, z, U;
      const Y = g((() => "tags" !== l.mode || !h.value || P.value.some((e => e[l.optionFilterProp || "value"] === h.value)) ? P.value : [k(h.value), ...P.value])),
        K = g((() => l.filterSort ? [...Y.value].sort(((e, t) => l.filterSort(e, t))) : Y.value)),
        G = g((() => ee(K.value, {
          fieldNames: p.value,
          childrenAsData: u.value
        }))),
        W = t => {
          const o = E(t);
          if (T(o), l.onChange && (o.length !== F.value.length || o.some(((e, t) => {
              var l;
              return (null === (l = F.value[t]) || void 0 === l ? void 0 : l.value) !== (null == e ? void 0 : e.value)
            })))) {
            const t = l.labelInValue ? o.map((t => e(e({}, t), {
                originLabel: t.label,
                label: "function" == typeof t.label ? t.label() : t.label
              }))) : o.map((e => e.value)),
              n = o.map((e => q(D(e.value))));
            l.onChange(r.value ? t : t[0], r.value ? n : n[0])
          }
        },
        [X, oe] = $(null),
        [ne, ae] = $(0),
        ie = g((() => void 0 !== l.defaultActiveFirstOption ? l.defaultActiveFirstOption : "combobox" !== l.mode)),
        re = (e, t) => {
          const o = () => {
            var t;
            const o = D(e),
              n = null == o ? void 0 : o[p.value.label];
            return [l.labelInValue ? {
              label: "function" == typeof n ? n() : n,
              originLabel: n,
              value: e,
              key: null !== (t = null == o ? void 0 : o.key) && void 0 !== t ? t : e
            } : e, q(o)]
          };
          if (t && l.onSelect) {
            const [e, t] = o();
            l.onSelect(e, t)
          } else if (!t && l.onDeselect) {
            const [e, t] = o();
            l.onDeselect(e, t)
          }
        },
        ue = (e, t) => {
          W(e), "remove" !== t.type && "clear" !== t.type || t.values.forEach((e => {
            re(e.value, !1)
          }))
        },
        ce = (e, t) => {
          var o;
          if (f(e), oe(null), "submit" !== t.source) "blur" !== t.source && ("combobox" === l.mode && W(e), null === (o = l.onSearch) || void 0 === o || o.call(l, e));
          else {
            const t = (e || "").trim();
            if (t) {
              const e = Array.from(new Set([...L.value, t]));
              W(e), re(t, !0), f("")
            }
          }
        },
        ve = e => {
          let t = e;
          "tags" !== l.mode && (t = e.map((e => {
            const t = x.value.get(e);
            return null == t ? void 0 : t.value
          })).filter((e => void 0 !== e)));
          const o = Array.from(new Set([...L.value, ...t]));
          W(o), o.forEach((e => {
            re(e, !0)
          }))
        },
        de = g((() => !1 !== l.virtual && !1 !== l.dropdownMatchSelectWidth));
      ! function(e) {
        M(ye, e)
      }(te(e(e({}, S), {
        flattenOptions: G,
        onActiveValue: function(e, t) {
          let {
            source: o = "keyboard"
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          ae(t), l.backfill && "combobox" === l.mode && null !== e && "keyboard" === o && oe(String(e))
        },
        defaultActiveFirstOption: ie,
        onSelect: (e, t) => {
          let o;
          const n = !r.value || t.selected;
          o = n ? r.value ? [...F.value, e] : [e] : F.value.filter((t => t.value !== e)), W(o), re(e, n), "combobox" === l.mode ? oe("") : r.value && !l.autoClearSearchValue || (f(""), oe(""))
        },
        menuItemSelectedIcon: N(l, "menuItemSelectedIcon"),
        rawValues: L,
        fieldNames: p,
        virtual: de,
        listHeight: N(l, "listHeight"),
        listItemHeight: N(l, "listItemHeight"),
        childrenAsData: u
      })));
      const pe = c();
      n({
        focus() {
          var e;
          null === (e = pe.value) || void 0 === e || e.focus()
        },
        blur() {
          var e;
          null === (e = pe.value) || void 0 === e || e.blur()
        },
        scrollTo(e) {
          var t;
          null === (t = pe.value) || void 0 === t || t.scrollTo(e)
        }
      });
      const he = g((() => I(l, ["id", "mode", "prefixCls", "backfill", "fieldNames", "inputValue", "searchValue", "onSearch", "autoClearSearchValue", "onSelect", "onDeselect", "dropdownMatchSelectWidth", "filterOption", "filterSort", "optionFilterProp", "optionLabelProp", "options", "children", "defaultActiveFirstOption", "menuItemSelectedIcon", "virtual", "listHeight", "listItemHeight", "value", "defaultValue", "labelInValue", "onChange"])));
      return () => t(le, m(m(m({}, he.value), a), {}, {
        id: s,
        prefixCls: l.prefixCls,
        ref: pe,
        omitDomProps: Ee,
        mode: l.mode,
        displayValues: V.value,
        onDisplayValuesChange: ue,
        searchValue: h.value,
        onSearch: ce,
        onSearchSplit: ve,
        dropdownMatchSelectWidth: l.dropdownMatchSelectWidth,
        OptionList: Oe,
        emptyOptions: !G.value.length,
        activeValue: X.value,
        activeDescendantId: `${s}_list_${ne.value}`
      }), i)
    }
  }),
  Re = () => null;
Re.isSelectOption = !0, Re.displayName = "ASelectOption";
const Ne = () => null;
Ne.isSelectOptGroup = !0, Ne.displayName = "ASelectOptGroup";
const $e = () => e(e({}, I(He(), ["inputIcon", "mode", "getInputElement", "getRawInputElement", "backfill"])), {
    value: K([Array, Object, String, Number]),
    defaultValue: K([Array, Object, String, Number]),
    notFoundContent: f.any,
    suffixIcon: f.any,
    itemIcon: f.any,
    size: U(),
    mode: U(),
    bordered: Y(!0),
    transitionName: String,
    choiceTransitionName: U(""),
    popupClassName: String,
    dropdownClassName: String,
    placement: U(),
    status: U(),
    "onUpdate:value": z()
  }),
  Fe = "SECRET_COMBOBOX_MODE_DO_NOT_USE",
  De = i({
    compatConfig: {
      MODE: 3
    },
    name: "ASelect",
    Option: Re,
    OptGroup: Ne,
    inheritAttrs: !1,
    props: R($e(), {
      listHeight: 256,
      listItemHeight: 24
    }),
    SECRET_COMBOBOX_MODE_DO_NOT_USE: Fe,
    slots: Object,
    setup(l, n) {
      let {
        attrs: a,
        emit: i,
        slots: s,
        expose: r
      } = n;
      const u = c(),
        v = F(),
        d = D.useInject(),
        p = g((() => V(d.status, l.status))),
        h = g((() => {
          const {
            mode: e
          } = l;
          if ("combobox" !== e) return e === Fe ? "combobox" : e
        })),
        {
          prefixCls: f,
          direction: b,
          renderEmpty: y,
          size: S,
          getPrefixCls: w,
          getPopupContainer: O,
          disabled: M,
          select: x
        } = L("select", l),
        {
          compactSize: C,
          compactItemClassnames: E
        } = k(f, b),
        H = g((() => C.value || S.value)),
        T = A(),
        R = g((() => {
          var e;
          return null !== (e = M.value) && void 0 !== e ? e : T.value
        })),
        [N, $] = ne(f),
        z = g((() => w())),
        U = g((() => void 0 !== l.placement ? l.placement : "rtl" === b.value ? "bottomRight" : "bottomLeft")),
        Y = g((() => P(z.value, j(U.value), l.transitionName))),
        K = g((() => o({
          [`${f.value}-lg`]: "large" === H.value,
          [`${f.value}-sm`]: "small" === H.value,
          [`${f.value}-rtl`]: "rtl" === b.value,
          [`${f.value}-borderless`]: !l.bordered,
          [`${f.value}-in-form-item`]: d.isFormItemInput
        }, _(f.value, p.value, d.hasFeedback), E.value, $.value))),
        G = function() {
          for (var e = arguments.length, t = new Array(e), l = 0; l < e; l++) t[l] = arguments[l];
          i("update:value", t[0]), i("change", ...t), v.onFieldChange()
        },
        W = e => {
          i("blur", e), v.onFieldBlur()
        };
      r({
        blur: () => {
          var e;
          null === (e = u.value) || void 0 === e || e.blur()
        },
        focus: () => {
          var e;
          null === (e = u.value) || void 0 === e || e.focus()
        },
        scrollTo: e => {
          var t;
          null === (t = u.value) || void 0 === t || t.scrollTo(e)
        }
      });
      const X = g((() => "multiple" === h.value || "tags" === h.value)),
        q = g((() => void 0 !== l.showArrow ? l.showArrow : l.loading || !(X.value || "combobox" === h.value)));
      return () => {
        var n, i, r, c;
        const {
          notFoundContent: p,
          listHeight: g = 256,
          listItemHeight: S = 24,
          popupClassName: w,
          dropdownClassName: M,
          virtual: C,
          dropdownMatchSelectWidth: E,
          id: H = v.id.value,
          placeholder: T = (null === (n = s.placeholder) || void 0 === n ? void 0 : n.call(s)),
          showArrow: F
        } = l, {
          hasFeedback: D,
          feedbackIcon: V
        } = d;
        let L;
        L = void 0 !== p ? p : s.notFoundContent ? s.notFoundContent() : "combobox" === h.value ? null : (null == y ? void 0 : y("Select")) || t(B, {
          componentName: "Select"
        }, null);
        const {
          suffixIcon: k,
          itemIcon: A,
          removeIcon: P,
          clearIcon: j
        } = ae(e(e({}, l), {
          multiple: X.value,
          prefixCls: f.value,
          hasFeedback: D,
          feedbackIcon: V,
          showArrow: q.value
        }), s), _ = I(l, ["prefixCls", "suffixIcon", "itemIcon", "removeIcon", "clearIcon", "size", "bordered", "status"]), z = o(w || M, {
          [`${f.value}-dropdown-${b.value}`]: "rtl" === b.value
        }, $.value);
        return N(t(Te, m(m(m({
          ref: u,
          virtual: C,
          dropdownMatchSelectWidth: E
        }, _), a), {}, {
          showSearch: null !== (i = l.showSearch) && void 0 !== i ? i : null === (r = null == x ? void 0 : x.value) || void 0 === r ? void 0 : r.showSearch,
          placeholder: T,
          listHeight: g,
          listItemHeight: S,
          mode: h.value,
          prefixCls: f.value,
          direction: b.value,
          inputIcon: k,
          menuItemSelectedIcon: A,
          removeIcon: P,
          clearIcon: j,
          notFoundContent: L,
          class: [K.value, a.class],
          getPopupContainer: null == O ? void 0 : O.value,
          dropdownClassName: z,
          onChange: G,
          onBlur: W,
          id: H,
          dropdownRender: _.dropdownRender || s.dropdownRender,
          transitionName: Y.value,
          children: null === (c = s.default) || void 0 === c ? void 0 : c.call(s),
          tagRender: l.tagRender || s.tagRender,
          optionLabelRender: s.optionLabel,
          maxTagPlaceholder: l.maxTagPlaceholder || s.maxTagPlaceholder,
          showArrow: D || F,
          disabled: R.value
        }), {
          option: s.option
        }))
      }
    }
  });
De.install = function(e) {
  return e.component(De.name, De), e.component(De.Option.displayName, De.Option), e.component(De.OptGroup.displayName, De.OptGroup), e
};
const Ve = De.Option,
  Le = De.OptGroup;
export {
  be as L, De as S, Le as a, Ve as b, $e as s
};
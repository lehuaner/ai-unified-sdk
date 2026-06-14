import {
  c2 as e,
  h4 as t,
  h5 as a,
  h6 as o,
  h7 as n,
  h8 as i,
  h9 as l,
  ha as r,
  s,
  I as d,
  dG as c,
  a6 as u,
  r as v,
  g as p,
  Y as b,
  ac as h,
  cq as $,
  w as f,
  ad as g,
  fg as m,
  a8 as y,
  g$ as x,
  E as k,
  j as C,
  hb as _,
  dd as S,
  hc as w,
  de as T,
  df as P,
  T as B,
  cZ as E,
  hd as R,
  fo as L,
  af as I,
  cx as D,
  fa as A,
  he as M,
  bQ as G,
  bR as N,
  bU as H,
  gA as O,
  ck as z,
  bX as W,
  fp as j,
  b_ as K,
  f9 as X,
  eG as F,
  fC as Y,
  a9 as V,
  e0 as U,
  fj as q,
  cy as Q,
  a7 as Z,
  g9 as J
} from "./DqA9KkXm.js";
import {
  u as ee
} from "./DgKzc9IL.js";
import {
  i as te
} from "./VPrdNIIw.js";
import {
  u as ae
} from "./BNM_APa3.js";
import {
  P as oe
} from "./Cjx5bttP.js";

function ne(i, l, r, s) {
  if (!e(i)) return i;
  for (var d = -1, c = (l = t(l, i)).length, u = c - 1, v = i; null != v && ++d < c;) {
    var p = a(l[d]),
      b = r;
    if ("__proto__" === p || "constructor" === p || "prototype" === p) return i;
    if (d != u) {
      var h = v[p];
      void 0 === (b = void 0) && (b = e(h) ? h : o(l[d + 1]) ? [] : {})
    }
    n(v, p, b), v = v[p]
  }
  return i
}

function ie(e, a) {
  return function(e, a, o) {
    for (var n = -1, l = a.length, r = {}; ++n < l;) {
      var s = a[n],
        d = i(e, s);
      o(d, s) && ne(r, t(s, e), d)
    }
    return r
  }(e, a, (function(t, a) {
    return l(e, a)
  }))
}
var le = r((function(e, t) {
  return null == e ? {} : ie(e, t)
}));

function re(e) {
  const t = s([]),
    a = s("function" == typeof e ? e() : e),
    o = function(e) {
      const t = s(),
        a = s(!1);
      return d((() => {
          a.value = !0, c.cancel(t.value)
        })),
        function() {
          for (var o = arguments.length, n = new Array(o), i = 0; i < o; i++) n[i] = arguments[i];
          a.value || (c.cancel(t.value), t.value = c((() => {
            e(...n)
          })))
        }
    }((() => {
      let e = a.value;
      t.value.forEach((t => {
        e = t(e)
      })), t.value = [], a.value = e
    }));
  return [a, function(e) {
    t.value.push(e), o()
  }]
}
const se = u({
    compatConfig: {
      MODE: 3
    },
    name: "TabNode",
    props: {
      id: {
        type: String
      },
      prefixCls: {
        type: String
      },
      tab: {
        type: Object
      },
      active: {
        type: Boolean
      },
      closable: {
        type: Boolean
      },
      editable: {
        type: Object
      },
      onClick: {
        type: Function
      },
      onResize: {
        type: Function
      },
      renderWrapper: {
        type: Function
      },
      removeAriaLabel: {
        type: String
      },
      onFocus: {
        type: Function
      }
    },
    emits: ["click", "resize", "remove", "focus"],
    setup(e, t) {
      let {
        expose: a,
        attrs: o
      } = t;
      const n = v();

      function i(t) {
        var a;
        (null === (a = e.tab) || void 0 === a ? void 0 : a.disabled) || e.onClick(t)
      }
      a({
        domRef: n
      });
      const l = p((() => {
        var t;
        return e.editable && !1 !== e.closable && !(null === (t = e.tab) || void 0 === t ? void 0 : t.disabled)
      }));
      return () => {
        var t;
        const {
          prefixCls: a,
          id: r,
          active: s,
          tab: {
            key: d,
            tab: c,
            disabled: u,
            closeIcon: v
          },
          renderWrapper: p,
          removeAriaLabel: f,
          editable: g,
          onFocus: m
        } = e, y = `${a}-tab`, x = b("div", {
          key: d,
          ref: n,
          class: h(y, {
            [`${y}-with-remove`]: l.value,
            [`${y}-active`]: s,
            [`${y}-disabled`]: u
          }),
          style: o.style,
          onClick: i
        }, [b("div", {
          role: "tab",
          "aria-selected": s,
          id: r && `${r}-tab-${d}`,
          class: `${y}-btn`,
          "aria-controls": r && `${r}-panel-${d}`,
          "aria-disabled": u,
          tabindex: u ? null : 0,
          onClick: e => {
            e.stopPropagation(), i(e)
          },
          onKeydown: e => {
            [$.SPACE, $.ENTER].includes(e.which) && (e.preventDefault(), i(e))
          },
          onFocus: m
        }, ["function" == typeof c ? c() : c]), l.value && b("button", {
          type: "button",
          "aria-label": f || "remove",
          tabindex: 0,
          class: `${y}-remove`,
          onClick: t => {
            t.stopPropagation(),
              function(t) {
                var a;
                t.preventDefault(), t.stopPropagation(), e.editable.onEdit("remove", {
                  key: null === (a = e.tab) || void 0 === a ? void 0 : a.key,
                  event: t
                })
              }(t)
          }
        }, [(null == v ? void 0 : v()) || (null === (t = g.removeIcon) || void 0 === t ? void 0 : t.call(g)) || "×"])]);
        return p ? p(x) : x
      }
    }
  }),
  de = {
    width: 0,
    height: 0,
    left: 0,
    top: 0
  };
const ce = u({
    compatConfig: {
      MODE: 3
    },
    name: "AddButton",
    inheritAttrs: !1,
    props: {
      prefixCls: String,
      editable: {
        type: Object
      },
      locale: {
        type: Object,
        default: void 0
      }
    },
    setup(e, t) {
      let {
        expose: a,
        attrs: o
      } = t;
      const n = v();
      return a({
        domRef: n
      }), () => {
        const {
          prefixCls: t,
          editable: a,
          locale: i
        } = e;
        return a && !1 !== a.showAdd ? b("button", {
          ref: n,
          type: "button",
          class: `${t}-nav-add`,
          style: o.style,
          "aria-label": (null == i ? void 0 : i.addAriaLabel) || "Add tab",
          onClick: e => {
            a.onEdit("add", {
              event: e
            })
          }
        }, [a.addIcon ? a.addIcon() : "+"]) : null
      }
    }
  }),
  ue = u({
    compatConfig: {
      MODE: 3
    },
    name: "OperationNode",
    inheritAttrs: !1,
    props: {
      prefixCls: {
        type: String
      },
      id: {
        type: String
      },
      tabs: {
        type: Object
      },
      rtl: {
        type: Boolean
      },
      tabBarGutter: {
        type: Number
      },
      activeKey: {
        type: [String, Number]
      },
      mobile: {
        type: Boolean
      },
      moreIcon: y.any,
      moreTransitionName: {
        type: String
      },
      editable: {
        type: Object
      },
      locale: {
        type: Object,
        default: void 0
      },
      removeAriaLabel: String,
      onTabClick: {
        type: Function
      },
      popupClassName: String,
      getPopupContainer: m()
    },
    emits: ["tabClick"],
    slots: Object,
    setup(e, t) {
      let {
        attrs: a,
        slots: o
      } = t;
      const [n, i] = x(!1), [l, r] = x(null), s = t => {
        const a = e.tabs.filter((e => !e.disabled));
        let o = a.findIndex((e => e.key === l.value)) || 0;
        const n = a.length;
        for (let e = 0; e < n; e += 1) {
          o = (o + t + n) % n;
          const e = a[o];
          if (!e.disabled) return void r(e.key)
        }
      }, d = t => {
        const {
          which: a
        } = t;
        if (n.value) switch (a) {
          case $.UP:
            s(-1), t.preventDefault();
            break;
          case $.DOWN:
            s(1), t.preventDefault();
            break;
          case $.ESC:
            i(!1);
            break;
          case $.SPACE:
          case $.ENTER:
            null !== l.value && e.onTabClick(l.value, t)
        } else [$.DOWN, $.SPACE, $.ENTER].includes(a) && (i(!0), t.preventDefault())
      }, c = p((() => `${e.id}-more-popup`)), u = p((() => null !== l.value ? `${c.value}-${l.value}` : null));
      return k((() => {
        C(l, (() => {
          const e = document.getElementById(u.value);
          e && e.scrollIntoView && e.scrollIntoView(!1)
        }), {
          flush: "post",
          immediate: !0
        })
      })), C(n, (() => {
        n.value || r(null)
      })), _({}), () => {
        var t;
        const {
          prefixCls: r,
          id: s,
          tabs: v,
          locale: p,
          mobile: $,
          moreIcon: f = (null === (t = o.moreIcon) || void 0 === t ? void 0 : t.call(o)) || b(S, null, null),
          moreTransitionName: g,
          editable: m,
          tabBarGutter: y,
          rtl: x,
          onTabClick: k,
          popupClassName: C
        } = e;
        if (!v.length) return null;
        const _ = `${r}-dropdown`,
          B = null == p ? void 0 : p.dropdownAriaLabel,
          E = {
            [x ? "marginRight" : "marginLeft"]: y
          };
        v.length || (E.visibility = "hidden", E.order = 1);
        const R = h({
            [`${_}-rtl`]: x,
            [`${C}`]: !0
          }),
          L = $ ? null : b(w, {
            prefixCls: _,
            trigger: ["hover"],
            visible: n.value,
            transitionName: g,
            onVisibleChange: i,
            overlayClassName: R,
            mouseEnterDelay: .1,
            mouseLeaveDelay: .1,
            getPopupContainer: e.getPopupContainer
          }, {
            overlay: () => b(T, {
              onClick: e => {
                let {
                  key: t,
                  domEvent: a
                } = e;
                k(t, a), i(!1)
              },
              id: c.value,
              tabindex: -1,
              role: "listbox",
              "aria-activedescendant": u.value,
              selectedKeys: [l.value],
              "aria-label": void 0 !== B ? B : "expanded dropdown"
            }, {
              default: () => [v.map((t => {
                var a, o;
                const n = m && !1 !== t.closable && !t.disabled;
                return b(P, {
                  key: t.key,
                  id: `${c.value}-${t.key}`,
                  role: "option",
                  "aria-controls": s && `${s}-panel-${t.key}`,
                  disabled: t.disabled
                }, {
                  default: () => [b("span", null, ["function" == typeof t.tab ? t.tab() : t.tab]), n && b("button", {
                    type: "button",
                    "aria-label": e.removeAriaLabel || "remove",
                    tabindex: 0,
                    class: `${_}-menu-item-remove`,
                    onClick: a => {
                      var o, n;
                      a.stopPropagation(), o = a, n = t.key, o.preventDefault(), o.stopPropagation(), e.editable.onEdit("remove", {
                        key: n,
                        event: o
                      })
                    }
                  }, [(null === (a = t.closeIcon) || void 0 === a ? void 0 : a.call(t)) || (null === (o = m.removeIcon) || void 0 === o ? void 0 : o.call(m)) || "×"])]
                })
              }))]
            }),
            default: () => b("button", {
              type: "button",
              class: `${r}-nav-more`,
              style: E,
              tabindex: -1,
              "aria-hidden": "true",
              "aria-haspopup": "listbox",
              "aria-controls": c.value,
              id: `${s}-more`,
              "aria-expanded": n.value,
              onKeydown: d
            }, [f])
          });
        return b("div", {
          class: h(`${r}-nav-operations`, a.class),
          style: a.style
        }, [L, b(ce, {
          prefixCls: r,
          locale: p,
          editable: m
        }, null)])
      }
    }
  }),
  ve = Symbol("tabsContextKey"),
  pe = () => B(ve, {
    tabs: v([]),
    prefixCls: v()
  }),
  be = Math.pow(.995, 20);

function he(e, t) {
  const a = v(e);
  return [a, function(e) {
    const o = "function" == typeof e ? e(a.value) : e;
    o !== a.value && t(o, a.value), a.value = o
  }]
}
const $e = {
    width: 0,
    height: 0,
    left: 0,
    top: 0,
    right: 0
  },
  fe = u({
    compatConfig: {
      MODE: 3
    },
    name: "TabNavList",
    inheritAttrs: !1,
    props: {
      id: {
        type: String
      },
      tabPosition: {
        type: String
      },
      activeKey: {
        type: [String, Number]
      },
      rtl: {
        type: Boolean
      },
      animated: D(),
      editable: D(),
      moreIcon: y.any,
      moreTransitionName: {
        type: String
      },
      mobile: {
        type: Boolean
      },
      tabBarGutter: {
        type: Number
      },
      renderTabBar: {
        type: Function
      },
      locale: D(),
      popupClassName: String,
      getPopupContainer: m(),
      onTabClick: {
        type: Function
      },
      onTabScroll: {
        type: Function
      }
    },
    slots: Object,
    emits: ["tabClick", "tabScroll"],
    setup(e, t) {
      let {
        attrs: a,
        slots: o
      } = t;
      const {
        tabs: n,
        prefixCls: i
      } = pe(), l = s(), r = s(), u = s(), $ = s(), [m, y] = ee(), _ = p((() => "top" === e.tabPosition || "bottom" === e.tabPosition)), [S, w] = he(0, ((t, a) => {
        _.value && e.onTabScroll && e.onTabScroll({
          direction: t > a ? "left" : "right"
        })
      })), [T, P] = he(0, ((t, a) => {
        !_.value && e.onTabScroll && e.onTabScroll({
          direction: t > a ? "top" : "bottom"
        })
      })), [B, E] = x(0), [D, A] = x(0), [M, G] = x(null), [N, H] = x(null), [O, z] = x(0), [W, j] = x(0), [K, X] = re(new Map), F = function(e, t) {
        const a = v(new Map);
        return f((() => {
          var o, n;
          const i = new Map,
            l = e.value,
            r = t.value.get(null === (o = l[0]) || void 0 === o ? void 0 : o.key) || de,
            s = r.left + r.width;
          for (let e = 0; e < l.length; e += 1) {
            const {
              key: a
            } = l[e];
            let o = t.value.get(a);
            o || (o = t.value.get(null === (n = l[e - 1]) || void 0 === n ? void 0 : n.key) || de);
            const r = i.get(a) || g({}, o);
            r.right = s - r.left - r.width, i.set(a, r)
          }
          a.value = new Map(i)
        })), a
      }(n, K), Y = p((() => `${i.value}-nav-operations-hidden`)), V = s(0), U = s(0);
      f((() => {
        _.value ? e.rtl ? (V.value = 0, U.value = Math.max(0, B.value - M.value)) : (V.value = Math.min(0, M.value - B.value), U.value = 0) : (V.value = Math.min(0, N.value - D.value), U.value = 0)
      }));
      const q = e => e < V.value ? V.value : e > U.value ? U.value : e,
        Q = s(),
        [Z, J] = x(),
        te = () => {
          J(Date.now())
        },
        ae = () => {
          clearTimeout(Q.value)
        },
        oe = (e, t) => {
          e((e => q(e + t)))
        };
      ! function(e, t) {
        const [a, o] = x(), [n, i] = x(0), [l, r] = x(0), [s, c] = x(), u = v(), p = v(), b = v({
          onTouchStart: function(e) {
            const {
              screenX: t,
              screenY: a
            } = e.touches[0];
            o({
              x: t,
              y: a
            }), clearInterval(u.value)
          },
          onTouchMove: function(e) {
            if (!a.value) return;
            e.preventDefault();
            const {
              screenX: l,
              screenY: s
            } = e.touches[0], d = l - a.value.x, u = s - a.value.y;
            t(d, u), o({
              x: l,
              y: s
            });
            const v = Date.now();
            r(v - n.value), i(v), c({
              x: d,
              y: u
            })
          },
          onTouchEnd: function() {
            if (!a.value) return;
            const e = s.value;
            if (o(null), c(null), e) {
              const a = e.x / l.value,
                o = e.y / l.value,
                n = Math.abs(a),
                i = Math.abs(o);
              if (Math.max(n, i) < .1) return;
              let r = a,
                s = o;
              u.value = setInterval((() => {
                Math.abs(r) < .01 && Math.abs(s) < .01 ? clearInterval(u.value) : (r *= be, s *= be, t(20 * r, 20 * s))
              }), 20)
            }
          },
          onWheel: function(e) {
            const {
              deltaX: a,
              deltaY: o
            } = e;
            let n = 0;
            const i = Math.abs(a),
              l = Math.abs(o);
            i === l ? n = "x" === p.value ? a : o : i > l ? (n = a, p.value = "x") : (n = o, p.value = "y"), t(-n, -n) && e.preventDefault()
          }
        });

        function h(e) {
          b.value.onTouchStart(e)
        }

        function $(e) {
          b.value.onTouchMove(e)
        }

        function f(e) {
          b.value.onTouchEnd(e)
        }

        function g(e) {
          b.value.onWheel(e)
        }
        k((() => {
          var t, a;
          document.addEventListener("touchmove", $, {
            passive: !1
          }), document.addEventListener("touchend", f, {
            passive: !1
          }), null === (t = e.value) || void 0 === t || t.addEventListener("touchstart", h, {
            passive: !1
          }), null === (a = e.value) || void 0 === a || a.addEventListener("wheel", g, {
            passive: !1
          })
        })), d((() => {
          document.removeEventListener("touchmove", $), document.removeEventListener("touchend", f)
        }))
      }(l, ((e, t) => {
        if (_.value) {
          if (M.value >= B.value) return !1;
          oe(w, e)
        } else {
          if (N.value >= D.value) return !1;
          oe(P, t)
        }
        return ae(), te(), !0
      })), C(Z, (() => {
        ae(), Z.value && (Q.value = setTimeout((() => {
          J(0)
        }), 100))
      }));
      const ne = function() {
          let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e.activeKey;
          const a = F.value.get(t) || {
            width: 0,
            height: 0,
            left: 0,
            right: 0,
            top: 0
          };
          if (_.value) {
            let t = S.value;
            e.rtl ? a.right < S.value ? t = a.right : a.right + a.width > S.value + M.value && (t = a.right + a.width - M.value) : a.left < -S.value ? t = -a.left : a.left + a.width > -S.value + M.value && (t = -(a.left + a.width - M.value)), P(0), w(q(t))
          } else {
            let e = T.value;
            a.top < -T.value ? e = -a.top : a.top + a.height > -T.value + N.value && (e = -(a.top + a.height - N.value)), w(0), P(q(e))
          }
        },
        ie = s(0),
        ve = s(0);
      f((() => {
        let t, a, o, i, l, r;
        const s = F.value;
        ["top", "bottom"].includes(e.tabPosition) ? (t = "width", i = M.value, l = B.value, r = O.value, a = e.rtl ? "right" : "left", o = Math.abs(S.value)) : (t = "height", i = N.value, l = B.value, r = W.value, a = "top", o = -T.value);
        let d = i;
        l + r > i && l < i && (d = i - r);
        const c = n.value;
        if (!c.length) return [ie.value, ve.value] = [0, 0];
        const u = c.length;
        let v = u;
        for (let e = 0; e < u; e += 1) {
          const n = s.get(c[e].key) || $e;
          if (n[a] + n[t] > o + d) {
            v = e - 1;
            break
          }
        }
        let p = 0;
        for (let e = u - 1; e >= 0; e -= 1) {
          if ((s.get(c[e].key) || $e)[a] < o) {
            p = e + 1;
            break
          }
        }
        return [ie.value, ve.value] = [p, v]
      }));
      const fe = () => {
        X((() => {
          var e;
          const t = new Map,
            a = null === (e = r.value) || void 0 === e ? void 0 : e.getBoundingClientRect();
          return n.value.forEach((e => {
            let {
              key: o
            } = e;
            const n = y.value.get(o),
              i = (null == n ? void 0 : n.$el) || n;
            if (i) {
              const [e, n, l, r] = ((e, t) => {
                const {
                  offsetWidth: a,
                  offsetHeight: o,
                  offsetTop: n,
                  offsetLeft: i
                } = e, {
                  width: l,
                  height: r,
                  x: s,
                  y: d
                } = e.getBoundingClientRect();
                return Math.abs(l - a) < 1 ? [l, r, s - t.x, d - t.y] : [a, o, i, n]
              })(i, a);
              t.set(o, {
                width: e,
                height: n,
                left: l,
                top: r
              })
            }
          })), t
        }))
      };
      C((() => n.value.map((e => e.key)).join("%%")), (() => {
        fe()
      }), {
        flush: "post"
      });
      const ge = () => {
          var e, t, a, o, n;
          const i = (null === (e = l.value) || void 0 === e ? void 0 : e.offsetWidth) || 0,
            s = (null === (t = l.value) || void 0 === t ? void 0 : t.offsetHeight) || 0,
            d = (null === (a = $.value) || void 0 === a ? void 0 : a.$el) || {},
            c = d.offsetWidth || 0,
            u = d.offsetHeight || 0;
          G(i), H(s), z(c), j(u);
          const v = ((null === (o = r.value) || void 0 === o ? void 0 : o.offsetWidth) || 0) - c,
            p = ((null === (n = r.value) || void 0 === n ? void 0 : n.offsetHeight) || 0) - u;
          E(v), A(p), fe()
        },
        me = p((() => [...n.value.slice(0, ie.value), ...n.value.slice(ve.value + 1)])),
        [ye, xe] = x(),
        ke = p((() => F.value.get(e.activeKey))),
        Ce = s(),
        _e = () => {
          c.cancel(Ce.value)
        };
      C([ke, _, () => e.rtl], (() => {
        const t = {};
        ke.value && (_.value ? (e.rtl ? t.right = R(ke.value.right) : t.left = R(ke.value.left), t.width = R(ke.value.width)) : (t.top = R(ke.value.top), t.height = R(ke.value.height))), _e(), Ce.value = c((() => {
          xe(t)
        }))
      })), C([() => e.activeKey, ke, F, _], (() => {
        ne()
      }), {
        flush: "post"
      }), C([() => e.rtl, () => e.tabBarGutter, () => e.activeKey, () => n.value], (() => {
        ge()
      }), {
        flush: "post"
      });
      const Se = e => {
        let {
          position: t,
          prefixCls: a,
          extra: o
        } = e;
        if (!o) return null;
        const n = null == o ? void 0 : o({
          position: t
        });
        return n ? b("div", {
          class: `${a}-extra-content`
        }, [n]) : null
      };
      return d((() => {
        ae(), _e()
      })), () => {
        const {
          id: t,
          animated: s,
          activeKey: d,
          rtl: c,
          editable: v,
          locale: p,
          tabPosition: f,
          tabBarGutter: y,
          onTabClick: x
        } = e, {
          class: k,
          style: C
        } = a, w = i.value, P = !!me.value.length, E = `${w}-nav-wrap`;
        let R, A, G, H;
        _.value ? c ? (A = S.value > 0, R = S.value + M.value < B.value) : (R = S.value < 0, A = -S.value + M.value < B.value) : (G = T.value < 0, H = -T.value + N.value < D.value);
        const O = {};
        "top" === f || "bottom" === f ? O[c ? "marginRight" : "marginLeft"] = "number" == typeof y ? `${y}px` : y : O.marginTop = "number" == typeof y ? `${y}px` : y;
        const z = n.value.map(((e, a) => {
          const {
            key: n
          } = e;
          return b(se, {
            id: t,
            prefixCls: w,
            key: n,
            tab: e,
            style: 0 === a ? void 0 : O,
            closable: e.closable,
            editable: v,
            active: n === d,
            removeAriaLabel: null == p ? void 0 : p.removeAriaLabel,
            ref: m(n),
            onClick: e => {
              x(n, e)
            },
            onFocus: () => {
              ne(n), te(), l.value && (c || (l.value.scrollLeft = 0), l.value.scrollTop = 0)
            }
          }, o)
        }));
        return b("div", {
          role: "tablist",
          class: h(`${w}-nav`, k),
          style: C,
          onKeydown: () => {
            te()
          }
        }, [b(Se, {
          position: "left",
          prefixCls: w,
          extra: o.leftExtra
        }, null), b(L, {
          onResize: ge
        }, {
          default: () => [b("div", {
            class: h(E, {
              [`${E}-ping-left`]: R,
              [`${E}-ping-right`]: A,
              [`${E}-ping-top`]: G,
              [`${E}-ping-bottom`]: H
            }),
            ref: l
          }, [b(L, {
            onResize: ge
          }, {
            default: () => [b("div", {
              ref: r,
              class: `${w}-nav-list`,
              style: {
                transform: `translate(${S.value}px, ${T.value}px)`,
                transition: Z.value ? "none" : void 0
              }
            }, [z, b(ce, {
              ref: $,
              prefixCls: w,
              locale: p,
              editable: v,
              style: g(g({}, 0 === z.length ? void 0 : O), {
                visibility: P ? "hidden" : null
              })
            }, null), b("div", {
              class: h(`${w}-ink-bar`, {
                [`${w}-ink-bar-animated`]: s.inkBar
              }),
              style: ye.value
            }, null)])]
          })])]
        }), b(ue, I(I({}, e), {}, {
          removeAriaLabel: null == p ? void 0 : p.removeAriaLabel,
          ref: u,
          prefixCls: w,
          tabs: me.value,
          class: !P && Y.value
        }), le(o, ["moreIcon"])), b(Se, {
          position: "right",
          prefixCls: w,
          extra: o.rightExtra
        }, null), b(Se, {
          position: "right",
          prefixCls: w,
          extra: o.tabBarExtraContent
        }, null)])
      }
    }
  }),
  ge = u({
    compatConfig: {
      MODE: 3
    },
    name: "TabPanelList",
    inheritAttrs: !1,
    props: {
      activeKey: {
        type: [String, Number]
      },
      id: {
        type: String
      },
      rtl: {
        type: Boolean
      },
      animated: {
        type: Object,
        default: void 0
      },
      tabPosition: {
        type: String
      },
      destroyInactiveTabPane: {
        type: Boolean
      }
    },
    setup(e) {
      const {
        tabs: t,
        prefixCls: a
      } = pe();
      return () => {
        const {
          id: o,
          activeKey: n,
          animated: i,
          tabPosition: l,
          rtl: r,
          destroyInactiveTabPane: s
        } = e, d = i.tabPane, c = a.value, u = t.value.findIndex((e => e.key === n));
        return b("div", {
          class: `${c}-content-holder`
        }, [b("div", {
          class: [`${c}-content`, `${c}-content-${l}`, {
            [`${c}-content-animated`]: d
          }],
          style: u && d ? {
            [r ? "marginRight" : "marginLeft"]: `-${u}00%`
          } : null
        }, [t.value.map((e => A(e.node, {
          key: e.key,
          prefixCls: c,
          tabKey: e.key,
          id: o,
          animated: d,
          active: e.key === n,
          destroyInactiveTabPane: s
        })))])])
      }
    }
  }),
  me = e => {
    const {
      componentCls: t,
      motionDurationSlow: a
    } = e;
    return [{
        [t]: {
          [`${t}-switch`]: {
            "&-appear, &-enter": {
              transition: "none",
              "&-start": {
                opacity: 0
              },
              "&-active": {
                opacity: 1,
                transition: `opacity ${a}`
              }
            },
            "&-leave": {
              position: "absolute",
              transition: "none",
              inset: 0,
              "&-start": {
                opacity: 1
              },
              "&-active": {
                opacity: 0,
                transition: `opacity ${a}`
              }
            }
          }
        }
      },
      [M(e, "slide-up"), M(e, "slide-down")]
    ]
  },
  ye = e => {
    const {
      componentCls: t,
      tabsCardHorizontalPadding: a,
      tabsCardHeadBackground: o,
      tabsCardGutter: n,
      colorSplit: i
    } = e;
    return {
      [`${t}-card`]: {
        [`> ${t}-nav, > div > ${t}-nav`]: {
          [`${t}-tab`]: {
            margin: 0,
            padding: a,
            background: o,
            border: `${e.lineWidth}px ${e.lineType} ${i}`,
            transition: `all ${e.motionDurationSlow} ${e.motionEaseInOut}`
          },
          [`${t}-tab-active`]: {
            color: e.colorPrimary,
            background: e.colorBgContainer
          },
          [`${t}-ink-bar`]: {
            visibility: "hidden"
          }
        },
        [`&${t}-top, &${t}-bottom`]: {
          [`> ${t}-nav, > div > ${t}-nav`]: {
            [`${t}-tab + ${t}-tab`]: {
              marginLeft: {
                _skip_check_: !0,
                value: `${n}px`
              }
            }
          }
        },
        [`&${t}-top`]: {
          [`> ${t}-nav, > div > ${t}-nav`]: {
            [`${t}-tab`]: {
              borderRadius: `${e.borderRadiusLG}px ${e.borderRadiusLG}px 0 0`
            },
            [`${t}-tab-active`]: {
              borderBottomColor: e.colorBgContainer
            }
          }
        },
        [`&${t}-bottom`]: {
          [`> ${t}-nav, > div > ${t}-nav`]: {
            [`${t}-tab`]: {
              borderRadius: `0 0 ${e.borderRadiusLG}px ${e.borderRadiusLG}px`
            },
            [`${t}-tab-active`]: {
              borderTopColor: e.colorBgContainer
            }
          }
        },
        [`&${t}-left, &${t}-right`]: {
          [`> ${t}-nav, > div > ${t}-nav`]: {
            [`${t}-tab + ${t}-tab`]: {
              marginTop: `${n}px`
            }
          }
        },
        [`&${t}-left`]: {
          [`> ${t}-nav, > div > ${t}-nav`]: {
            [`${t}-tab`]: {
              borderRadius: {
                _skip_check_: !0,
                value: `${e.borderRadiusLG}px 0 0 ${e.borderRadiusLG}px`
              }
            },
            [`${t}-tab-active`]: {
              borderRightColor: {
                _skip_check_: !0,
                value: e.colorBgContainer
              }
            }
          }
        },
        [`&${t}-right`]: {
          [`> ${t}-nav, > div > ${t}-nav`]: {
            [`${t}-tab`]: {
              borderRadius: {
                _skip_check_: !0,
                value: `0 ${e.borderRadiusLG}px ${e.borderRadiusLG}px 0`
              }
            },
            [`${t}-tab-active`]: {
              borderLeftColor: {
                _skip_check_: !0,
                value: e.colorBgContainer
              }
            }
          }
        }
      }
    }
  },
  xe = e => {
    const {
      componentCls: t,
      tabsHoverColor: a,
      dropdownEdgeChildVerticalPadding: o
    } = e;
    return {
      [`${t}-dropdown`]: g(g({}, H(e)), {
        position: "absolute",
        top: -9999,
        left: {
          _skip_check_: !0,
          value: -9999
        },
        zIndex: e.zIndexPopup,
        display: "block",
        "&-hidden": {
          display: "none"
        },
        [`${t}-dropdown-menu`]: {
          maxHeight: e.tabsDropdownHeight,
          margin: 0,
          padding: `${o}px 0`,
          overflowX: "hidden",
          overflowY: "auto",
          textAlign: {
            _skip_check_: !0,
            value: "left"
          },
          listStyleType: "none",
          backgroundColor: e.colorBgContainer,
          backgroundClip: "padding-box",
          borderRadius: e.borderRadiusLG,
          outline: "none",
          boxShadow: e.boxShadowSecondary,
          "&-item": g(g({}, O), {
            display: "flex",
            alignItems: "center",
            minWidth: e.tabsDropdownWidth,
            margin: 0,
            padding: `${e.paddingXXS}px ${e.paddingSM}px`,
            color: e.colorText,
            fontWeight: "normal",
            fontSize: e.fontSize,
            lineHeight: e.lineHeight,
            cursor: "pointer",
            transition: `all ${e.motionDurationSlow}`,
            "> span": {
              flex: 1,
              whiteSpace: "nowrap"
            },
            "&-remove": {
              flex: "none",
              marginLeft: {
                _skip_check_: !0,
                value: e.marginSM
              },
              color: e.colorTextDescription,
              fontSize: e.fontSizeSM,
              background: "transparent",
              border: 0,
              cursor: "pointer",
              "&:hover": {
                color: a
              }
            },
            "&:hover": {
              background: e.controlItemBgHover
            },
            "&-disabled": {
              "&, &:hover": {
                color: e.colorTextDisabled,
                background: "transparent",
                cursor: "not-allowed"
              }
            }
          })
        }
      })
    }
  },
  ke = e => {
    const {
      componentCls: t,
      margin: a,
      colorSplit: o
    } = e;
    return {
      [`${t}-top, ${t}-bottom`]: {
        flexDirection: "column",
        [`> ${t}-nav, > div > ${t}-nav`]: {
          margin: `0 0 ${a}px 0`,
          "&::before": {
            position: "absolute",
            right: {
              _skip_check_: !0,
              value: 0
            },
            left: {
              _skip_check_: !0,
              value: 0
            },
            borderBottom: `${e.lineWidth}px ${e.lineType} ${o}`,
            content: "''"
          },
          [`${t}-ink-bar`]: {
            height: e.lineWidthBold,
            "&-animated": {
              transition: `width ${e.motionDurationSlow}, left ${e.motionDurationSlow},\n            right ${e.motionDurationSlow}`
            }
          },
          [`${t}-nav-wrap`]: {
            "&::before, &::after": {
              top: 0,
              bottom: 0,
              width: e.controlHeight
            },
            "&::before": {
              left: {
                _skip_check_: !0,
                value: 0
              },
              boxShadow: e.boxShadowTabsOverflowLeft
            },
            "&::after": {
              right: {
                _skip_check_: !0,
                value: 0
              },
              boxShadow: e.boxShadowTabsOverflowRight
            },
            [`&${t}-nav-wrap-ping-left::before`]: {
              opacity: 1
            },
            [`&${t}-nav-wrap-ping-right::after`]: {
              opacity: 1
            }
          }
        }
      },
      [`${t}-top`]: {
        [`> ${t}-nav,\n        > div > ${t}-nav`]: {
          "&::before": {
            bottom: 0
          },
          [`${t}-ink-bar`]: {
            bottom: 0
          }
        }
      },
      [`${t}-bottom`]: {
        [`> ${t}-nav, > div > ${t}-nav`]: {
          order: 1,
          marginTop: `${a}px`,
          marginBottom: 0,
          "&::before": {
            top: 0
          },
          [`${t}-ink-bar`]: {
            top: 0
          }
        },
        [`> ${t}-content-holder, > div > ${t}-content-holder`]: {
          order: 0
        }
      },
      [`${t}-left, ${t}-right`]: {
        [`> ${t}-nav, > div > ${t}-nav`]: {
          flexDirection: "column",
          minWidth: 1.25 * e.controlHeight,
          [`${t}-tab`]: {
            padding: `${e.paddingXS}px ${e.paddingLG}px`,
            textAlign: "center"
          },
          [`${t}-tab + ${t}-tab`]: {
            margin: `${e.margin}px 0 0 0`
          },
          [`${t}-nav-wrap`]: {
            flexDirection: "column",
            "&::before, &::after": {
              right: {
                _skip_check_: !0,
                value: 0
              },
              left: {
                _skip_check_: !0,
                value: 0
              },
              height: e.controlHeight
            },
            "&::before": {
              top: 0,
              boxShadow: e.boxShadowTabsOverflowTop
            },
            "&::after": {
              bottom: 0,
              boxShadow: e.boxShadowTabsOverflowBottom
            },
            [`&${t}-nav-wrap-ping-top::before`]: {
              opacity: 1
            },
            [`&${t}-nav-wrap-ping-bottom::after`]: {
              opacity: 1
            }
          },
          [`${t}-ink-bar`]: {
            width: e.lineWidthBold,
            "&-animated": {
              transition: `height ${e.motionDurationSlow}, top ${e.motionDurationSlow}`
            }
          },
          [`${t}-nav-list, ${t}-nav-operations`]: {
            flex: "1 0 auto",
            flexDirection: "column"
          }
        }
      },
      [`${t}-left`]: {
        [`> ${t}-nav, > div > ${t}-nav`]: {
          [`${t}-ink-bar`]: {
            right: {
              _skip_check_: !0,
              value: 0
            }
          }
        },
        [`> ${t}-content-holder, > div > ${t}-content-holder`]: {
          marginLeft: {
            _skip_check_: !0,
            value: `-${e.lineWidth}px`
          },
          borderLeft: {
            _skip_check_: !0,
            value: `${e.lineWidth}px ${e.lineType} ${e.colorBorder}`
          },
          [`> ${t}-content > ${t}-tabpane`]: {
            paddingLeft: {
              _skip_check_: !0,
              value: e.paddingLG
            }
          }
        }
      },
      [`${t}-right`]: {
        [`> ${t}-nav, > div > ${t}-nav`]: {
          order: 1,
          [`${t}-ink-bar`]: {
            left: {
              _skip_check_: !0,
              value: 0
            }
          }
        },
        [`> ${t}-content-holder, > div > ${t}-content-holder`]: {
          order: 0,
          marginRight: {
            _skip_check_: !0,
            value: -e.lineWidth
          },
          borderRight: {
            _skip_check_: !0,
            value: `${e.lineWidth}px ${e.lineType} ${e.colorBorder}`
          },
          [`> ${t}-content > ${t}-tabpane`]: {
            paddingRight: {
              _skip_check_: !0,
              value: e.paddingLG
            }
          }
        }
      }
    }
  },
  Ce = e => {
    const {
      componentCls: t,
      padding: a
    } = e;
    return {
      [t]: {
        "&-small": {
          [`> ${t}-nav`]: {
            [`${t}-tab`]: {
              padding: `${e.paddingXS}px 0`,
              fontSize: e.fontSize
            }
          }
        },
        "&-large": {
          [`> ${t}-nav`]: {
            [`${t}-tab`]: {
              padding: `${a}px 0`,
              fontSize: e.fontSizeLG
            }
          }
        }
      },
      [`${t}-card`]: {
        [`&${t}-small`]: {
          [`> ${t}-nav`]: {
            [`${t}-tab`]: {
              padding: `${1.5*e.paddingXXS}px ${a}px`
            }
          },
          [`&${t}-bottom`]: {
            [`> ${t}-nav ${t}-tab`]: {
              borderRadius: `0 0 ${e.borderRadius}px ${e.borderRadius}px`
            }
          },
          [`&${t}-top`]: {
            [`> ${t}-nav ${t}-tab`]: {
              borderRadius: `${e.borderRadius}px ${e.borderRadius}px 0 0`
            }
          },
          [`&${t}-right`]: {
            [`> ${t}-nav ${t}-tab`]: {
              borderRadius: {
                _skip_check_: !0,
                value: `0 ${e.borderRadius}px ${e.borderRadius}px 0`
              }
            }
          },
          [`&${t}-left`]: {
            [`> ${t}-nav ${t}-tab`]: {
              borderRadius: {
                _skip_check_: !0,
                value: `${e.borderRadius}px 0 0 ${e.borderRadius}px`
              }
            }
          }
        },
        [`&${t}-large`]: {
          [`> ${t}-nav`]: {
            [`${t}-tab`]: {
              padding: `${e.paddingXS}px ${a}px ${1.5*e.paddingXXS}px`
            }
          }
        }
      }
    }
  },
  _e = e => {
    const {
      componentCls: t,
      tabsActiveColor: a,
      tabsHoverColor: o,
      iconCls: n,
      tabsHorizontalGutter: i
    } = e, l = `${t}-tab`;
    return {
      [l]: {
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        padding: `${e.paddingSM}px 0`,
        fontSize: `${e.fontSize}px`,
        background: "transparent",
        border: 0,
        outline: "none",
        cursor: "pointer",
        "&-btn, &-remove": g({
          "&:focus:not(:focus-visible), &:active": {
            color: a
          }
        }, z(e)),
        "&-btn": {
          outline: "none",
          transition: "all 0.3s"
        },
        "&-remove": {
          flex: "none",
          marginRight: {
            _skip_check_: !0,
            value: -e.marginXXS
          },
          marginLeft: {
            _skip_check_: !0,
            value: e.marginXS
          },
          color: e.colorTextDescription,
          fontSize: e.fontSizeSM,
          background: "transparent",
          border: "none",
          outline: "none",
          cursor: "pointer",
          transition: `all ${e.motionDurationSlow}`,
          "&:hover": {
            color: e.colorTextHeading
          }
        },
        "&:hover": {
          color: o
        },
        [`&${l}-active ${l}-btn`]: {
          color: e.colorPrimary,
          textShadow: e.tabsActiveTextShadow
        },
        [`&${l}-disabled`]: {
          color: e.colorTextDisabled,
          cursor: "not-allowed"
        },
        [`&${l}-disabled ${l}-btn, &${l}-disabled ${t}-remove`]: {
          "&:focus, &:active": {
            color: e.colorTextDisabled
          }
        },
        [`& ${l}-remove ${n}`]: {
          margin: 0
        },
        [n]: {
          marginRight: {
            _skip_check_: !0,
            value: e.marginSM
          }
        }
      },
      [`${l} + ${l}`]: {
        margin: {
          _skip_check_: !0,
          value: `0 0 0 ${i}px`
        }
      }
    }
  },
  Se = e => {
    const {
      componentCls: t,
      tabsHorizontalGutter: a,
      iconCls: o,
      tabsCardGutter: n
    } = e, i = `${t}-rtl`;
    return {
      [i]: {
        direction: "rtl",
        [`${t}-nav`]: {
          [`${t}-tab`]: {
            margin: {
              _skip_check_: !0,
              value: `0 0 0 ${a}px`
            },
            [`${t}-tab:last-of-type`]: {
              marginLeft: {
                _skip_check_: !0,
                value: 0
              }
            },
            [o]: {
              marginRight: {
                _skip_check_: !0,
                value: 0
              },
              marginLeft: {
                _skip_check_: !0,
                value: `${e.marginSM}px`
              }
            },
            [`${t}-tab-remove`]: {
              marginRight: {
                _skip_check_: !0,
                value: `${e.marginXS}px`
              },
              marginLeft: {
                _skip_check_: !0,
                value: `-${e.marginXXS}px`
              },
              [o]: {
                margin: 0
              }
            }
          }
        },
        [`&${t}-left`]: {
          [`> ${t}-nav`]: {
            order: 1
          },
          [`> ${t}-content-holder`]: {
            order: 0
          }
        },
        [`&${t}-right`]: {
          [`> ${t}-nav`]: {
            order: 0
          },
          [`> ${t}-content-holder`]: {
            order: 1
          }
        },
        [`&${t}-card${t}-top, &${t}-card${t}-bottom`]: {
          [`> ${t}-nav, > div > ${t}-nav`]: {
            [`${t}-tab + ${t}-tab`]: {
              marginRight: {
                _skip_check_: !0,
                value: `${n}px`
              },
              marginLeft: {
                _skip_check_: !0,
                value: 0
              }
            }
          }
        }
      },
      [`${t}-dropdown-rtl`]: {
        direction: "rtl"
      },
      [`${t}-menu-item`]: {
        [`${t}-dropdown-rtl`]: {
          textAlign: {
            _skip_check_: !0,
            value: "right"
          }
        }
      }
    }
  },
  we = e => {
    const {
      componentCls: t,
      tabsCardHorizontalPadding: a,
      tabsCardHeight: o,
      tabsCardGutter: n,
      tabsHoverColor: i,
      tabsActiveColor: l,
      colorSplit: r
    } = e;
    return {
      [t]: g(g(g(g({}, H(e)), {
        display: "flex",
        [`> ${t}-nav, > div > ${t}-nav`]: {
          position: "relative",
          display: "flex",
          flex: "none",
          alignItems: "center",
          [`${t}-nav-wrap`]: {
            position: "relative",
            display: "flex",
            flex: "auto",
            alignSelf: "stretch",
            overflow: "hidden",
            whiteSpace: "nowrap",
            transform: "translate(0)",
            "&::before, &::after": {
              position: "absolute",
              zIndex: 1,
              opacity: 0,
              transition: `opacity ${e.motionDurationSlow}`,
              content: "''",
              pointerEvents: "none"
            }
          },
          [`${t}-nav-list`]: {
            position: "relative",
            display: "flex",
            transition: `opacity ${e.motionDurationSlow}`
          },
          [`${t}-nav-operations`]: {
            display: "flex",
            alignSelf: "stretch"
          },
          [`${t}-nav-operations-hidden`]: {
            position: "absolute",
            visibility: "hidden",
            pointerEvents: "none"
          },
          [`${t}-nav-more`]: {
            position: "relative",
            padding: a,
            background: "transparent",
            border: 0,
            "&::after": {
              position: "absolute",
              right: {
                _skip_check_: !0,
                value: 0
              },
              bottom: 0,
              left: {
                _skip_check_: !0,
                value: 0
              },
              height: e.controlHeightLG / 8,
              transform: "translateY(100%)",
              content: "''"
            }
          },
          [`${t}-nav-add`]: g({
            minWidth: `${o}px`,
            marginLeft: {
              _skip_check_: !0,
              value: `${n}px`
            },
            padding: `0 ${e.paddingXS}px`,
            background: "transparent",
            border: `${e.lineWidth}px ${e.lineType} ${r}`,
            borderRadius: `${e.borderRadiusLG}px ${e.borderRadiusLG}px 0 0`,
            outline: "none",
            cursor: "pointer",
            color: e.colorText,
            transition: `all ${e.motionDurationSlow} ${e.motionEaseInOut}`,
            "&:hover": {
              color: i
            },
            "&:active, &:focus:not(:focus-visible)": {
              color: l
            }
          }, z(e))
        },
        [`${t}-extra-content`]: {
          flex: "none"
        },
        [`${t}-ink-bar`]: {
          position: "absolute",
          background: e.colorPrimary,
          pointerEvents: "none"
        }
      }), _e(e)), {
        [`${t}-content`]: {
          position: "relative",
          display: "flex",
          width: "100%",
          "&-animated": {
            transition: "margin 0.3s"
          }
        },
        [`${t}-content-holder`]: {
          flex: "auto",
          minWidth: 0,
          minHeight: 0
        },
        [`${t}-tabpane`]: {
          outline: "none",
          flex: "none",
          width: "100%"
        }
      }),
      [`${t}-centered`]: {
        [`> ${t}-nav, > div > ${t}-nav`]: {
          [`${t}-nav-wrap`]: {
            [`&:not([class*='${t}-nav-wrap-ping'])`]: {
              justifyContent: "center"
            }
          }
        }
      }
    }
  },
  Te = G("Tabs", (e => {
    const t = e.controlHeightLG,
      a = N(e, {
        tabsHoverColor: e.colorPrimaryHover,
        tabsActiveColor: e.colorPrimaryActive,
        tabsCardHorizontalPadding: `${(t-Math.round(e.fontSize*e.lineHeight))/2-e.lineWidth}px ${e.padding}px`,
        tabsCardHeight: t,
        tabsCardGutter: e.marginXXS / 2,
        tabsHorizontalGutter: 32,
        tabsCardHeadBackground: e.colorFillAlter,
        dropdownEdgeChildVerticalPadding: e.paddingXXS,
        tabsActiveTextShadow: "0 0 0.25px currentcolor",
        tabsDropdownHeight: 200,
        tabsDropdownWidth: 120
      });
    return [Ce(a), Se(a), ke(a), xe(a), ye(a), we(a), me(a)]
  }), (e => ({
    zIndexPopup: e.zIndexPopupBase + 50
  })));
let Pe = 0;
const Be = () => ({
  prefixCls: {
    type: String
  },
  id: {
    type: String
  },
  popupClassName: String,
  getPopupContainer: m(),
  activeKey: {
    type: [String, Number]
  },
  defaultActiveKey: {
    type: [String, Number]
  },
  direction: Q(),
  animated: J([Boolean, Object]),
  renderTabBar: m(),
  tabBarGutter: {
    type: Number
  },
  tabBarStyle: D(),
  tabPosition: Q(),
  destroyInactiveTabPane: Z(),
  hideAdd: Boolean,
  type: Q(),
  size: Q(),
  centered: Boolean,
  onEdit: m(),
  onChange: m(),
  onTabClick: m(),
  onTabScroll: m(),
  "onUpdate:activeKey": m(),
  locale: D(),
  onPrevClick: m(),
  onNextClick: m(),
  tabBarExtraContent: y.any
});
const Ee = u({
    compatConfig: {
      MODE: 3
    },
    name: "InternalTabs",
    inheritAttrs: !1,
    props: g(g({}, W(Be(), {
      tabPosition: "top",
      animated: {
        inkBar: !0,
        tabPane: !1
      }
    })), {
      tabs: q()
    }),
    slots: Object,
    setup(e, t) {
      let {
        attrs: a,
        slots: o
      } = t;
      Y(!(void 0 !== e.onPrevClick || void 0 !== e.onNextClick), "Tabs", "`onPrevClick / @prevClick` and `onNextClick / @nextClick` has been removed. Please use `onTabScroll / @tabScroll` instead."), Y(!(void 0 !== e.tabBarExtraContent), "Tabs", "`tabBarExtraContent` prop has been removed. Please use `rightExtra` slot instead."), Y(!(void 0 !== o.tabBarExtraContent), "Tabs", "`tabBarExtraContent` slot is deprecated. Please use `rightExtra` slot instead.");
      const {
        prefixCls: n,
        direction: i,
        size: l,
        rootPrefixCls: r,
        getPopupContainer: s
      } = V("tabs", e), [d, c] = Te(n), u = p((() => "rtl" === i.value)), v = p((() => {
        const {
          animated: t,
          tabPosition: a
        } = e;
        return !1 === t || ["left", "right"].includes(a) ? {
          inkBar: !1,
          tabPane: !1
        } : !0 === t ? {
          inkBar: !0,
          tabPane: !0
        } : g({
          inkBar: !0,
          tabPane: !1
        }, "object" == typeof t ? t : {})
      })), [$, m] = x(!1);
      k((() => {
        m(te())
      }));
      const [y, C] = ae((() => {
        var t;
        return null === (t = e.tabs[0]) || void 0 === t ? void 0 : t.key
      }), {
        value: p((() => e.activeKey)),
        defaultValue: e.defaultActiveKey
      }), [_, S] = x((() => e.tabs.findIndex((e => e.key === y.value))));
      f((() => {
        var t;
        let a = e.tabs.findIndex((e => e.key === y.value)); - 1 === a && (a = Math.max(0, Math.min(_.value, e.tabs.length - 1)), C(null === (t = e.tabs[a]) || void 0 === t ? void 0 : t.key)), S(a)
      }));
      const [w, T] = ae(null, {
        value: p((() => e.id))
      }), P = p((() => $.value && !["left", "right"].includes(e.tabPosition) ? "top" : e.tabPosition));
      k((() => {
        e.id || (T(`rc-tabs-${Pe}`), Pe += 1)
      }));
      const B = (t, a) => {
        var o, n;
        null === (o = e.onTabClick) || void 0 === o || o.call(e, t, a);
        const i = t !== y.value;
        C(t), i && (null === (n = e.onChange) || void 0 === n || n.call(e, t))
      };
      return (e => {
        E(ve, e)
      })({
        tabs: p((() => e.tabs)),
        prefixCls: n
      }), () => {
        const {
          id: t,
          type: i,
          tabBarGutter: p,
          tabBarStyle: f,
          locale: m,
          destroyInactiveTabPane: x,
          renderTabBar: k = o.renderTabBar,
          onTabScroll: C,
          hideAdd: _,
          centered: S
        } = e, T = {
          id: w.value,
          activeKey: y.value,
          animated: v.value,
          tabPosition: P.value,
          rtl: u.value,
          mobile: $.value
        };
        let E, R;
        "editable-card" === i && (E = {
          onEdit: (t, a) => {
            let {
              key: o,
              event: n
            } = a;
            var i;
            null === (i = e.onEdit) || void 0 === i || i.call(e, "add" === t ? n : o, t)
          },
          removeIcon: () => b(U, null, null),
          addIcon: o.addIcon ? o.addIcon : () => b(oe, null, null),
          showAdd: !0 !== _
        });
        const L = g(g({}, T), {
          moreTransitionName: `${r.value}-slide-up`,
          editable: E,
          locale: m,
          tabBarGutter: p,
          onTabClick: B,
          onTabScroll: C,
          style: f,
          getPopupContainer: s.value,
          popupClassName: h(e.popupClassName, c.value)
        });
        R = k ? k(g(g({}, L), {
          DefaultTabBar: fe
        })) : b(fe, L, le(o, ["moreIcon", "leftExtra", "rightExtra", "tabBarExtraContent"]));
        const D = n.value;
        return d(b("div", I(I({}, a), {}, {
          id: t,
          class: h(D, `${D}-${P.value}`, {
            [c.value]: !0,
            [`${D}-${l.value}`]: l.value,
            [`${D}-card`]: ["card", "editable-card"].includes(i),
            [`${D}-editable-card`]: "editable-card" === i,
            [`${D}-centered`]: S,
            [`${D}-mobile`]: $.value,
            [`${D}-editable`]: "editable-card" === i,
            [`${D}-rtl`]: u.value
          }, a.class)
        }), [R, b(ge, I(I({
          destroyInactiveTabPane: x
        }, T), {}, {
          animated: v.value
        }), null)]))
      }
    }
  }),
  Re = u({
    compatConfig: {
      MODE: 3
    },
    name: "ATabs",
    inheritAttrs: !1,
    props: W(Be(), {
      tabPosition: "top",
      animated: {
        inkBar: !0,
        tabPane: !1
      }
    }),
    slots: Object,
    setup(e, t) {
      let {
        attrs: a,
        slots: o,
        emit: n
      } = t;
      const i = e => {
        n("update:activeKey", e), n("change", e)
      };
      return () => {
        var t;
        const n = j(null === (t = o.default) || void 0 === t ? void 0 : t.call(o)).map((e => {
          if (X(e)) {
            const t = g({}, e.props || {});
            for (const [e, u] of Object.entries(t)) delete t[e], t[F(e)] = u;
            const a = e.children || {},
              o = void 0 !== e.key ? e.key : void 0,
              {
                tab: n = a.tab,
                disabled: i,
                forceRender: l,
                closable: r,
                animated: s,
                active: d,
                destroyInactiveTabPane: c
              } = t;
            return g(g({
              key: o
            }, t), {
              node: e,
              closeIcon: a.closeIcon,
              tab: n,
              disabled: "" === i || i,
              forceRender: "" === l || l,
              closable: "" === r || r,
              animated: "" === s || s,
              active: "" === d || d,
              destroyInactiveTabPane: "" === c || c
            })
          }
          return null
        })).filter((e => e));
        return b(Ee, I(I(I({}, K(e, ["onUpdate:activeKey"])), a), {}, {
          onChange: i,
          tabs: n
        }), o)
      }
    }
  }),
  Le = u({
    compatConfig: {
      MODE: 3
    },
    name: "ATabPane",
    inheritAttrs: !1,
    __ANT_TAB_PANE: !0,
    props: {
      tab: y.any,
      disabled: {
        type: Boolean
      },
      forceRender: {
        type: Boolean
      },
      closable: {
        type: Boolean
      },
      animated: {
        type: Boolean
      },
      active: {
        type: Boolean
      },
      destroyInactiveTabPane: {
        type: Boolean
      },
      prefixCls: {
        type: String
      },
      tabKey: {
        type: [String, Number]
      },
      id: {
        type: String
      }
    },
    slots: Object,
    setup(e, t) {
      let {
        attrs: a,
        slots: o
      } = t;
      const n = v(e.forceRender);
      C([() => e.active, () => e.destroyInactiveTabPane], (() => {
        e.active ? n.value = !0 : e.destroyInactiveTabPane && (n.value = !1)
      }), {
        immediate: !0
      });
      const i = p((() => e.active ? {} : e.animated ? {
        visibility: "hidden",
        height: 0,
        overflowY: "hidden"
      } : {
        display: "none"
      }));
      return () => {
        var t;
        const {
          prefixCls: l,
          forceRender: r,
          id: s,
          active: d,
          tabKey: c
        } = e;
        return b("div", {
          id: s && `${s}-panel-${c}`,
          role: "tabpanel",
          tabindex: d ? 0 : -1,
          "aria-labelledby": s && `${s}-tab-${c}`,
          "aria-hidden": !d,
          style: [i.value, a.style],
          class: [`${l}-tabpane`, d && `${l}-tabpane-active`, a.class]
        }, [(d || n.value || r) && (null === (t = o.default) || void 0 === t ? void 0 : t.call(o))])
      }
    }
  });
Re.TabPane = Le, Re.install = function(e) {
  return e.component(Re.name, Re), e.component(Le.name, Le), e
};
export {
  Re as T, Le as _
};
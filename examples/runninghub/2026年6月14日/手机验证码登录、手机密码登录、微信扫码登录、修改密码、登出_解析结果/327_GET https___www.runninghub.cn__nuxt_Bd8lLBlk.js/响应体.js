import {
  bQ as e,
  bR as t,
  ad as o,
  a6 as r,
  Y as a,
  a9 as n,
  r as l,
  g as i,
  cZ as s,
  fF as d,
  bP as c,
  bX as u,
  T as g,
  s as p,
  j as h,
  E as m,
  I as f,
  ac as v,
  ci as b,
  a_ as x,
  af as y,
  a8 as $,
  ag as S,
  fG as C
} from "./DqA9KkXm.js";
import {
  i as w
} from "./DFkNItwV.js";
const k = e => {
    const {
      componentCls: t,
      colorBgContainer: o,
      colorBgBody: r,
      colorText: a
    } = e;
    return {
      [`${t}-sider-light`]: {
        background: o,
        [`${t}-sider-trigger`]: {
          color: a,
          background: o
        },
        [`${t}-sider-zero-width-trigger`]: {
          color: a,
          background: o,
          border: `1px solid ${r}`,
          borderInlineStart: 0
        }
      }
    }
  },
  H = e => {
    const {
      antCls: t,
      componentCls: r,
      colorText: a,
      colorTextLightSolid: n,
      colorBgHeader: l,
      colorBgBody: i,
      colorBgTrigger: s,
      layoutHeaderHeight: d,
      layoutHeaderPaddingInline: c,
      layoutHeaderColor: u,
      layoutFooterPadding: g,
      layoutTriggerHeight: p,
      layoutZeroTriggerSize: h,
      motionDurationMid: m,
      motionDurationSlow: f,
      fontSize: v,
      borderRadius: b
    } = e;
    return {
      [r]: o(o({
        display: "flex",
        flex: "auto",
        flexDirection: "column",
        color: a,
        minHeight: 0,
        background: i,
        "&, *": {
          boxSizing: "border-box"
        },
        [`&${r}-has-sider`]: {
          flexDirection: "row",
          [`> ${r}, > ${r}-content`]: {
            width: 0
          }
        },
        [`${r}-header, &${r}-footer`]: {
          flex: "0 0 auto"
        },
        [`${r}-header`]: {
          height: d,
          paddingInline: c,
          color: u,
          lineHeight: `${d}px`,
          background: l,
          [`${t}-menu`]: {
            lineHeight: "inherit"
          }
        },
        [`${r}-footer`]: {
          padding: g,
          color: a,
          fontSize: v,
          background: i
        },
        [`${r}-content`]: {
          flex: "auto",
          minHeight: 0
        },
        [`${r}-sider`]: {
          position: "relative",
          minWidth: 0,
          background: l,
          transition: `all ${m}, background 0s`,
          "&-children": {
            height: "100%",
            marginTop: -.1,
            paddingTop: .1,
            [`${t}-menu${t}-menu-inline-collapsed`]: {
              width: "auto"
            }
          },
          "&-has-trigger": {
            paddingBottom: p
          },
          "&-right": {
            order: 1
          },
          "&-trigger": {
            position: "fixed",
            bottom: 0,
            zIndex: 1,
            height: p,
            color: n,
            lineHeight: `${p}px`,
            textAlign: "center",
            background: s,
            cursor: "pointer",
            transition: `all ${m}`
          },
          "&-zero-width": {
            "> *": {
              overflow: "hidden"
            },
            "&-trigger": {
              position: "absolute",
              top: d,
              insetInlineEnd: -h,
              zIndex: 1,
              width: h,
              height: h,
              color: n,
              fontSize: e.fontSizeXL,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: l,
              borderStartStartRadius: 0,
              borderStartEndRadius: b,
              borderEndEndRadius: b,
              borderEndStartRadius: 0,
              cursor: "pointer",
              transition: `background ${f} ease`,
              "&::after": {
                position: "absolute",
                inset: 0,
                background: "transparent",
                transition: `all ${f}`,
                content: '""'
              },
              "&:hover::after": {
                background: "rgba(255, 255, 255, 0.2)"
              },
              "&-right": {
                insetInlineStart: -h,
                borderStartStartRadius: b,
                borderStartEndRadius: 0,
                borderEndEndRadius: 0,
                borderEndStartRadius: b
              }
            }
          }
        }
      }, k(e)), {
        "&-rtl": {
          direction: "rtl"
        }
      })
    }
  },
  z = e("Layout", (e => {
    const {
      colorText: o,
      controlHeightSM: r,
      controlHeight: a,
      controlHeightLG: n,
      marginXXS: l
    } = e, i = 1.25 * n, s = t(e, {
      layoutHeaderHeight: 2 * a,
      layoutHeaderPaddingInline: i,
      layoutHeaderColor: o,
      layoutFooterPadding: `${r}px ${i}px`,
      layoutTriggerHeight: n + 2 * l,
      layoutZeroTriggerSize: n
    });
    return [H(s)]
  }), (e => {
    const {
      colorBgLayout: t
    } = e;
    return {
      colorBgHeader: "#001529",
      colorBgBody: t,
      colorBgTrigger: "#002140"
    }
  })),
  B = () => ({
    prefixCls: String,
    hasSider: {
      type: Boolean,
      default: void 0
    },
    tagName: String
  });

function O(e) {
  let {
    suffixCls: t,
    tagName: l,
    name: i
  } = e;
  return e => r({
    compatConfig: {
      MODE: 3
    },
    name: i,
    props: B(),
    setup(r, i) {
      let {
        slots: s
      } = i;
      const {
        prefixCls: d
      } = n(t, r);
      return () => {
        const t = o(o({}, r), {
          prefixCls: d.value,
          tagName: l
        });
        return a(e, t, s)
      }
    }
  })
}
const E = r({
    compatConfig: {
      MODE: 3
    },
    props: B(),
    setup(e, t) {
      let {
        slots: o
      } = t;
      return () => a(e.tagName, {
        class: e.prefixCls
      }, o)
    }
  }),
  T = r({
    compatConfig: {
      MODE: 3
    },
    inheritAttrs: !1,
    props: B(),
    setup(e, t) {
      let {
        slots: r,
        attrs: c
      } = t;
      const {
        prefixCls: u,
        direction: g
      } = n("", e), [p, h] = z(u), m = l([]);
      s(d, {
        addSider: e => {
          m.value = [...m.value, e]
        },
        removeSider: e => {
          m.value = m.value.filter((t => t !== e))
        }
      });
      const f = i((() => {
        const {
          prefixCls: t,
          hasSider: o
        } = e;
        return {
          [h.value]: !0,
          [`${t}`]: !0,
          [`${t}-has-sider`]: "boolean" == typeof o ? o : m.value.length > 0,
          [`${t}-rtl`]: "rtl" === g.value
        }
      }));
      return () => {
        const {
          tagName: t
        } = e;
        return p(a(t, o(o({}, c), {
          class: [f.value, c.class]
        }), r))
      }
    }
  }),
  L = O({
    suffixCls: "layout",
    tagName: "section",
    name: "ALayout"
  })(T),
  A = O({
    suffixCls: "layout-header",
    tagName: "header",
    name: "ALayoutHeader"
  })(E),
  j = O({
    suffixCls: "layout-footer",
    tagName: "footer",
    name: "ALayoutFooter"
  })(E),
  I = O({
    suffixCls: "layout-content",
    tagName: "main",
    name: "ALayoutContent"
  })(E);
var N = {
  icon: {
    tag: "svg",
    attrs: {
      viewBox: "0 0 1024 1024",
      focusable: "false"
    },
    children: [{
      tag: "path",
      attrs: {
        d: "M912 192H328c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h584c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zm0 284H328c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h584c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zm0 284H328c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h584c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zM104 228a56 56 0 10112 0 56 56 0 10-112 0zm0 284a56 56 0 10112 0 56 56 0 10-112 0zm0 284a56 56 0 10112 0 56 56 0 10-112 0z"
      }
    }]
  },
  name: "bars",
  theme: "outlined"
};

function R(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = null != arguments[t] ? Object(arguments[t]) : {},
      r = Object.keys(o);
    "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(o).filter((function(e) {
      return Object.getOwnPropertyDescriptor(o, e).enumerable
    })))), r.forEach((function(t) {
      D(e, t, o[t])
    }))
  }
  return e
}

function D(e, t, o) {
  return t in e ? Object.defineProperty(e, t, {
    value: o,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = o, e
}
var F = function(e, t) {
  var o = R({}, e, t.attrs);
  return a(c, R({}, o, {
    icon: N
  }), null)
};
F.displayName = "BarsOutlined", F.inheritAttrs = !1;
const M = {
    xs: "479.98px",
    sm: "575.98px",
    md: "767.98px",
    lg: "991.98px",
    xl: "1199.98px",
    xxl: "1599.98px",
    xxxl: "1999.98px"
  },
  P = (() => {
    let e = 0;
    return function() {
      return e += 1, `${arguments.length>0&&void 0!==arguments[0]?arguments[0]:""}${e}`
    }
  })(),
  W = r({
    compatConfig: {
      MODE: 3
    },
    name: "ALayoutSider",
    inheritAttrs: !1,
    props: u({
      prefixCls: String,
      collapsible: {
        type: Boolean,
        default: void 0
      },
      collapsed: {
        type: Boolean,
        default: void 0
      },
      defaultCollapsed: {
        type: Boolean,
        default: void 0
      },
      reverseArrow: {
        type: Boolean,
        default: void 0
      },
      zeroWidthTriggerStyle: {
        type: Object,
        default: void 0
      },
      trigger: $.any,
      width: $.oneOfType([$.number, $.string]),
      collapsedWidth: $.oneOfType([$.number, $.string]),
      breakpoint: $.oneOf(S("xs", "sm", "md", "lg", "xl", "xxl", "xxxl")),
      theme: $.oneOf(S("light", "dark")).def("dark"),
      onBreakpoint: Function,
      onCollapse: Function
    }, {
      collapsible: !1,
      defaultCollapsed: !1,
      reverseArrow: !1,
      width: 200,
      collapsedWidth: 80
    }),
    emits: ["breakpoint", "update:collapsed", "collapse"],
    setup(e, t) {
      let {
        emit: o,
        attrs: r,
        slots: l
      } = t;
      const {
        prefixCls: i
      } = n("layout-sider", e), c = g(d, void 0), u = p(!!(void 0 !== e.collapsed ? e.collapsed : e.defaultCollapsed)), $ = p(!1);
      h((() => e.collapsed), (() => {
        u.value = !!e.collapsed
      })), s(C, u);
      const S = (t, r) => {
          void 0 === e.collapsed && (u.value = t), o("update:collapsed", t), o("collapse", t, r)
        },
        k = p((e => {
          $.value = e.matches, o("breakpoint", e.matches), u.value !== e.matches && S(e.matches, "responsive")
        }));
      let H;

      function z(e) {
        return k.value(e)
      }
      const B = P("ant-sider-");
      c && c.addSider(B), m((() => {
        h((() => e.breakpoint), (() => {
          try {
            null == H || H.removeEventListener("change", z)
          } catch (t) {
            null == H || H.removeListener(z)
          }
          if ("undefined" != typeof window) {
            const {
              matchMedia: o
            } = window;
            if (o && e.breakpoint && e.breakpoint in M) {
              H = o(`(max-width: ${M[e.breakpoint]})`);
              try {
                H.addEventListener("change", z)
              } catch (t) {
                H.addListener(z)
              }
              z(H)
            }
          }
        }), {
          immediate: !0
        })
      })), f((() => {
        try {
          null == H || H.removeEventListener("change", z)
        } catch (e) {
          null == H || H.removeListener(z)
        }
        c && c.removeSider(B)
      }));
      const O = () => {
        S(!u.value, "clickTrigger")
      };
      return () => {
        var t, o;
        const n = i.value,
          {
            collapsedWidth: s,
            width: d,
            reverseArrow: c,
            zeroWidthTriggerStyle: g,
            trigger: p = (null === (t = l.trigger) || void 0 === t ? void 0 : t.call(l)),
            collapsible: h,
            theme: m
          } = e,
          f = u.value ? s : d,
          S = w(f) ? `${f}px` : String(f),
          C = 0 === parseFloat(String(s || 0)) ? a("span", {
            onClick: O,
            class: v(`${n}-zero-width-trigger`, `${n}-zero-width-trigger-${c?"right":"left"}`),
            style: g
          }, [p || a(F, null, null)]) : null,
          k = {
            expanded: a(c ? x : b, null, null),
            collapsed: a(c ? b : x, null, null)
          },
          H = u.value ? "collapsed" : "expanded",
          z = null !== p ? C || a("div", {
            class: `${n}-trigger`,
            onClick: O,
            style: {
              width: S
            }
          }, [p || k[H]]) : null,
          B = [r.style, {
            flex: `0 0 ${S}`,
            maxWidth: S,
            minWidth: S,
            width: S
          }],
          E = v(n, `${n}-${m}`, {
            [`${n}-collapsed`]: !!u.value,
            [`${n}-has-trigger`]: h && null !== p && !C,
            [`${n}-below`]: !!$.value,
            [`${n}-zero-width`]: 0 === parseFloat(S)
          }, r.class);
        return a("aside", y(y({}, r), {}, {
          class: E,
          style: B
        }), [a("div", {
          class: `${n}-children`
        }, [null === (o = l.default) || void 0 === o ? void 0 : o.call(l)]), h || $.value && C ? z : null])
      }
    }
  }),
  X = A,
  Z = W,
  G = I,
  _ = o(L, {
    Header: A,
    Footer: j,
    Content: I,
    Sider: W,
    install: e => (e.component(L.name, L), e.component(A.name, A), e.component(j.name, j), e.component(W.name, W), e.component(I.name, I), e)
  });
export {
  X as L, _, G as a, Z as b
};
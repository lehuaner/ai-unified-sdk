import {
  bQ as o,
  bR as e,
  bS as t,
  ad as n,
  bT as r,
  bU as a,
  bV as i,
  bW as l,
  a6 as s,
  bX as d,
  r as p,
  bY as c,
  a9 as u,
  g,
  ac as v,
  Y as b,
  af as m,
  bZ as $,
  b_ as x,
  ar as h,
  b$ as f,
  ae as C,
  a1 as y,
  c0 as P,
  c1 as S
} from "./DqA9KkXm.js";
const k = o => {
    const {
      componentCls: e,
      popoverBg: t,
      popoverColor: i,
      width: l,
      fontWeightStrong: s,
      popoverPadding: d,
      boxShadowSecondary: p,
      colorTextHeading: c,
      borderRadiusLG: u,
      zIndexPopup: g,
      marginXS: v,
      colorBgElevated: b
    } = o;
    return [{
      [e]: n(n({}, a(o)), {
        position: "absolute",
        top: 0,
        left: {
          _skip_check_: !0,
          value: 0
        },
        zIndex: g,
        fontWeight: "normal",
        whiteSpace: "normal",
        textAlign: "start",
        cursor: "auto",
        userSelect: "text",
        "--antd-arrow-background-color": b,
        "&-rtl": {
          direction: "rtl"
        },
        "&-hidden": {
          display: "none"
        },
        [`${e}-content`]: {
          position: "relative"
        },
        [`${e}-inner`]: {
          backgroundColor: t,
          backgroundClip: "padding-box",
          borderRadius: u,
          boxShadow: p,
          padding: d
        },
        [`${e}-title`]: {
          minWidth: l,
          marginBottom: v,
          color: c,
          fontWeight: s
        },
        [`${e}-inner-content`]: {
          color: i
        }
      })
    }, r(o, {
      colorBg: "var(--antd-arrow-background-color)"
    }), {
      [`${e}-pure`]: {
        position: "relative",
        maxWidth: "none",
        [`${e}-content`]: {
          display: "inline-block"
        }
      }
    }]
  },
  w = o => {
    const {
      componentCls: e
    } = o;
    return {
      [e]: i.map((t => {
        const n = o[`${t}-6`];
        return {
          [`&${e}-${t}`]: {
            "--antd-arrow-background-color": n,
            [`${e}-inner`]: {
              backgroundColor: n
            },
            [`${e}-arrow`]: {
              background: "transparent"
            }
          }
        }
      }))
    }
  },
  B = o => {
    const {
      componentCls: e,
      lineWidth: t,
      lineType: n,
      colorSplit: r,
      paddingSM: a,
      controlHeight: i,
      fontSize: l,
      lineHeight: s,
      padding: d
    } = o, p = i - Math.round(l * s), c = p / 2, u = p / 2 - t, g = d;
    return {
      [e]: {
        [`${e}-inner`]: {
          padding: 0
        },
        [`${e}-title`]: {
          margin: 0,
          padding: `${c}px ${g}px ${u}px`,
          borderBottom: `${t}px ${n} ${r}`
        },
        [`${e}-inner-content`]: {
          padding: `${a}px ${g}px`
        }
      }
    }
  },
  z = o("Popover", (o => {
    const {
      colorBgElevated: n,
      colorText: r,
      wireframe: a
    } = o, i = e(o, {
      popoverBg: n,
      popoverColor: r,
      popoverPadding: 12
    });
    return [k(i), w(i), a && B(i), t(i, "zoom-big")]
  }), (o => {
    let {
      zIndexPopupBase: e
    } = o;
    return {
      zIndexPopup: e + 30,
      width: 177
    }
  })),
  A = l(s({
    compatConfig: {
      MODE: 3
    },
    name: "APopover",
    inheritAttrs: !1,
    props: d(n(n({}, P()), {
      content: S(),
      title: S()
    }), n(n({}, f()), {
      trigger: "hover",
      placement: "top",
      mouseEnterDelay: .1,
      mouseLeaveDelay: .1
    })),
    setup(o, e) {
      let {
        expose: t,
        slots: n,
        attrs: r
      } = e;
      const a = p();
      c(void 0 === o.visible), t({
        getPopupDomNode: () => {
          var o, e;
          return null === (e = null === (o = a.value) || void 0 === o ? void 0 : o.getPopupDomNode) || void 0 === e ? void 0 : e.call(o)
        }
      });
      const {
        prefixCls: i,
        configProvider: l
      } = u("popover", o), [s, d] = z(i), f = g((() => l.getPrefixCls())), P = () => {
        var e, t;
        const {
          title: r = C(null === (e = n.title) || void 0 === e ? void 0 : e.call(n)),
          content: a = C(null === (t = n.content) || void 0 === t ? void 0 : t.call(n))
        } = o, l = !!(Array.isArray(r) ? r.length : r), s = !!(Array.isArray(a) ? a.length : r);
        return l || s ? b(y, null, [l && b("div", {
          class: `${i.value}-title`
        }, [r]), b("div", {
          class: `${i.value}-inner-content`
        }, [a])]) : null
      };
      return () => {
        const e = v(o.overlayClassName, d.value);
        return s(b(h, m(m(m({}, x(o, ["title", "content"])), r), {}, {
          prefixCls: i.value,
          ref: a,
          overlayClassName: e,
          transitionName: $(f.value, "zoom-big", o.transitionName),
          "data-popover-inject": !0
        }), {
          title: P,
          default: n.default
        }))
      }
    }
  }));
export {
  A as _
};
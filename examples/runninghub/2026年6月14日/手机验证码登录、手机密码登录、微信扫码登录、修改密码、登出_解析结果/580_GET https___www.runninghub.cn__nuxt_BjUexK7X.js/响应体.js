import {
  bQ as e,
  bR as t,
  ad as a,
  bU as r,
  T as o,
  cZ as i,
  a6 as l,
  a8 as s,
  s as n,
  a9 as u,
  g as p,
  fn as c,
  j as g,
  D as v,
  E as d,
  co as f,
  Y as m,
  fo as S,
  af as h,
  w as x,
  fp as y,
  fa as b
} from "./DqA9KkXm.js";
import {
  u as $
} from "./CnmN6th0.js";
import {
  e as z
} from "./Ctv0KRy6.js";
import {
  _ as C
} from "./UBo3FUxI.js";
const k = e => {
    const {
      antCls: t,
      componentCls: o,
      iconCls: i,
      avatarBg: l,
      avatarColor: s,
      containerSize: n,
      containerSizeLG: u,
      containerSizeSM: p,
      textFontSize: c,
      textFontSizeLG: g,
      textFontSizeSM: v,
      borderRadius: d,
      borderRadiusLG: f,
      borderRadiusSM: m,
      lineWidth: S,
      lineType: h
    } = e, x = (e, t, a) => ({
      width: e,
      height: e,
      lineHeight: e - 2 * S + "px",
      borderRadius: "50%",
      [`&${o}-square`]: {
        borderRadius: a
      },
      [`${o}-string`]: {
        position: "absolute",
        left: {
          _skip_check_: !0,
          value: "50%"
        },
        transformOrigin: "0 center"
      },
      [`&${o}-icon`]: {
        fontSize: t,
        [`> ${i}`]: {
          margin: 0
        }
      }
    });
    return {
      [o]: a(a(a(a({}, r(e)), {
        position: "relative",
        display: "inline-block",
        overflow: "hidden",
        color: s,
        whiteSpace: "nowrap",
        textAlign: "center",
        verticalAlign: "middle",
        background: l,
        border: `${S}px ${h} transparent`,
        "&-image": {
          background: "transparent"
        },
        [`${t}-image-img`]: {
          display: "block"
        }
      }), x(n, c, d)), {
        "&-lg": a({}, x(u, g, f)),
        "&-sm": a({}, x(p, v, m)),
        "> img": {
          display: "block",
          width: "100%",
          height: "100%",
          objectFit: "cover"
        }
      })
    }
  },
  j = e => {
    const {
      componentCls: t,
      groupBorderColor: a,
      groupOverlapping: r,
      groupSpace: o
    } = e;
    return {
      [`${t}-group`]: {
        display: "inline-flex",
        [`${t}`]: {
          borderColor: a
        },
        "> *:not(:first-child)": {
          marginInlineStart: r
        }
      },
      [`${t}-group-popover`]: {
        [`${t} + ${t}`]: {
          marginInlineStart: o
        }
      }
    }
  },
  A = e("Avatar", (e => {
    const {
      colorTextLightSolid: a,
      colorTextPlaceholder: r
    } = e, o = t(e, {
      avatarBg: r,
      avatarColor: a
    });
    return [k(o), j(o)]
  }), (e => {
    const {
      controlHeight: t,
      controlHeightLG: a,
      controlHeightSM: r,
      fontSize: o,
      fontSizeLG: i,
      fontSizeXL: l,
      fontSizeHeading3: s,
      marginXS: n,
      marginXXS: u,
      colorBorderBg: p
    } = e;
    return {
      containerSize: t,
      containerSizeLG: a,
      containerSizeSM: r,
      textFontSize: Math.round((i + l) / 2),
      textFontSizeLG: s,
      textFontSizeSM: o,
      groupSpace: u,
      groupOverlapping: -n,
      groupBorderColor: p
    }
  })),
  O = Symbol("AvatarContextKey"),
  G = l({
    compatConfig: {
      MODE: 3
    },
    name: "AAvatar",
    inheritAttrs: !1,
    props: {
      prefixCls: String,
      shape: {
        type: String,
        default: "circle"
      },
      size: {
        type: [Number, String, Object],
        default: () => "default"
      },
      src: String,
      srcset: String,
      icon: s.any,
      alt: String,
      gap: Number,
      draggable: {
        type: Boolean,
        default: void 0
      },
      crossOrigin: String,
      loadError: {
        type: Function
      }
    },
    slots: Object,
    setup(e, t) {
      let {
        slots: r,
        attrs: i
      } = t;
      const l = n(!0),
        s = n(!1),
        x = n(1),
        y = n(null),
        b = n(null),
        {
          prefixCls: C
        } = u("avatar", e),
        [k, j] = A(C),
        G = o(O, {}),
        L = p((() => "default" === e.size ? G.size : e.size)),
        M = $(),
        w = z((() => {
          if ("object" != typeof e.size) return;
          const t = c.find((e => M.value[e]));
          return e.size[t]
        })),
        F = () => {
          if (!y.value || !b.value) return;
          const t = y.value.offsetWidth,
            a = b.value.offsetWidth;
          if (0 !== t && 0 !== a) {
            const {
              gap: r = 4
            } = e;
            2 * r < a && (x.value = a - 2 * r < t ? (a - 2 * r) / t : 1)
          }
        },
        H = () => {
          const {
            loadError: t
          } = e;
          !1 !== (null == t ? void 0 : t()) && (l.value = !1)
        };
      return g((() => e.src), (() => {
        v((() => {
          l.value = !0, x.value = 1
        }))
      })), g((() => e.gap), (() => {
        v((() => {
          F()
        }))
      })), d((() => {
        v((() => {
          F(), s.value = !0
        }))
      })), () => {
        var t, o;
        const {
          shape: n,
          src: u,
          alt: p,
          srcset: c,
          draggable: g,
          crossOrigin: v
        } = e, d = null !== (t = G.shape) && void 0 !== t ? t : n, $ = f(r, e, "icon"), z = C.value, A = {
          [`${i.class}`]: !!i.class,
          [z]: !0,
          [`${z}-lg`]: "large" === L.value,
          [`${z}-sm`]: "small" === L.value,
          [`${z}-${d}`]: !0,
          [`${z}-image`]: u && l.value,
          [`${z}-icon`]: $,
          [j.value]: !0
        }, O = "number" == typeof L.value ? {
          width: `${L.value}px`,
          height: `${L.value}px`,
          lineHeight: `${L.value}px`,
          fontSize: $ ? L.value / 2 + "px" : "18px"
        } : {}, M = null === (o = r.default) || void 0 === o ? void 0 : o.call(r);
        let T;
        if (u && l.value) T = m("img", {
          draggable: g,
          src: u,
          srcset: c,
          onError: H,
          alt: p,
          crossorigin: v
        }, null);
        else if ($) T = $;
        else if (s.value || 1 !== x.value) {
          const e = `scale(${x.value}) translateX(-50%)`,
            t = {
              msTransform: e,
              WebkitTransform: e,
              transform: e
            },
            r = "number" == typeof L.value ? {
              lineHeight: `${L.value}px`
            } : {};
          T = m(S, {
            onResize: F
          }, {
            default: () => [m("span", {
              class: `${z}-string`,
              ref: y,
              style: a(a({}, r), t)
            }, [M])]
          })
        } else T = m("span", {
          class: `${z}-string`,
          ref: y,
          style: {
            opacity: 0
          }
        }, [M]);
        return k(m("span", h(h({}, i), {}, {
          ref: b,
          class: A,
          style: [O, (B = !!$, w.value ? {
            width: `${w.value}px`,
            height: `${w.value}px`,
            lineHeight: `${w.value}px`,
            fontSize: (B ? w.value / 2 : 18) + "px"
          } : {}), i.style]
        }), [T]));
        var B
      }
    }
  }),
  L = l({
    compatConfig: {
      MODE: 3
    },
    name: "AAvatarGroup",
    inheritAttrs: !1,
    props: {
      prefixCls: String,
      maxCount: Number,
      maxStyle: {
        type: Object,
        default: void 0
      },
      maxPopoverPlacement: {
        type: String,
        default: "top"
      },
      maxPopoverTrigger: String,
      size: {
        type: [Number, String, Object],
        default: "default"
      },
      shape: {
        type: String,
        default: "circle"
      }
    },
    setup(e, t) {
      let {
        slots: a,
        attrs: r
      } = t;
      const {
        prefixCls: o,
        direction: l
      } = u("avatar", e), s = p((() => `${o.value}-group`)), [n, c] = A(o);
      return x((() => {
        (e => {
          i(O, e)
        })({
          size: e.size,
          shape: e.shape
        })
      })), () => {
        const {
          maxPopoverPlacement: t = "top",
          maxCount: o,
          maxStyle: i,
          maxPopoverTrigger: u = "hover",
          shape: p
        } = e, g = {
          [s.value]: !0,
          [`${s.value}-rtl`]: "rtl" === l.value,
          [`${r.class}`]: !!r.class,
          [c.value]: !0
        }, v = f(a, e), d = y(v).map(((e, t) => b(e, {
          key: `avatar-key-${t}`
        }))), S = d.length;
        if (o && o < S) {
          const e = d.slice(0, o),
            a = d.slice(o, S);
          return e.push(m(C, {
            key: "avatar-popover-key",
            content: a,
            trigger: u,
            placement: t,
            overlayClassName: `${s.value}-popover`
          }, {
            default: () => [m(G, {
              style: i,
              shape: p
            }, {
              default: () => ["+" + (S - o)]
            })]
          })), n(m("div", h(h({}, r), {}, {
            class: g,
            style: r.style
          }), [e]))
        }
        return n(m("div", h(h({}, r), {}, {
          class: g,
          style: r.style
        }), [d]))
      }
    }
  });
G.Group = L, G.install = function(e) {
  return e.component(G.name, G), e.component(L.name, L), e
};
export {
  G as A
};
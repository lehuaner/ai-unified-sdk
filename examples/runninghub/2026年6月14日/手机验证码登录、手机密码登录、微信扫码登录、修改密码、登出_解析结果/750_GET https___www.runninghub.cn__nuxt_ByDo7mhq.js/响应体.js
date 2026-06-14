import {
  bQ as e,
  bR as t,
  bW as n,
  a6 as o,
  a8 as c,
  a9 as a,
  Y as r,
  fp as s,
  af as i,
  eB as l,
  p as m,
  Q as d,
  l as u,
  T as p,
  r as v,
  e as h,
  o as f,
  K as I,
  $ as y,
  an as g,
  a0 as S,
  cG as w,
  aq as b,
  aK as x,
  O as T,
  g as C,
  aH as Q,
  V as L,
  Z as _,
  h as k,
  aE as U,
  aY as $,
  cz as D,
  hK as M,
  a1 as B,
  a2 as F,
  ek as z,
  E as R,
  j as A,
  c9 as H,
  v as P,
  W as j
} from "./DqA9KkXm.js"; /* empty css        */
import {
  r as N
} from "./DARGJsSY.js";
import {
  d as O
} from "./DkARfvBR.js";
import {
  A as G
} from "./BjUexK7X.js";
const E = e => {
    const {
      componentCls: t,
      commentBg: n,
      commentPaddingBase: o,
      commentNestIndent: c,
      commentFontSizeBase: a,
      commentFontSizeSm: r,
      commentAuthorNameColor: s,
      commentAuthorTimeColor: i,
      commentActionColor: l,
      commentActionHoverColor: m,
      commentActionsMarginBottom: d,
      commentActionsMarginTop: u,
      commentContentDetailPMarginBottom: p
    } = e;
    return {
      [t]: {
        position: "relative",
        backgroundColor: n,
        [`${t}-inner`]: {
          display: "flex",
          padding: o
        },
        [`${t}-avatar`]: {
          position: "relative",
          flexShrink: 0,
          marginRight: e.marginSM,
          cursor: "pointer",
          img: {
            width: "32px",
            height: "32px",
            borderRadius: "50%"
          }
        },
        [`${t}-content`]: {
          position: "relative",
          flex: "1 1 auto",
          minWidth: "1px",
          fontSize: a,
          wordWrap: "break-word",
          "&-author": {
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "flex-start",
            marginBottom: e.marginXXS,
            fontSize: a,
            "& > a,& > span": {
              paddingRight: e.paddingXS,
              fontSize: r,
              lineHeight: "18px"
            },
            "&-name": {
              color: s,
              fontSize: a,
              transition: `color ${e.motionDurationSlow}`,
              "> *": {
                color: s,
                "&:hover": {
                  color: s
                }
              }
            },
            "&-time": {
              color: i,
              whiteSpace: "nowrap",
              cursor: "auto"
            }
          },
          "&-detail p": {
            marginBottom: p,
            whiteSpace: "pre-wrap"
          }
        },
        [`${t}-actions`]: {
          marginTop: u,
          marginBottom: d,
          paddingLeft: 0,
          "> li": {
            display: "inline-block",
            color: l,
            "> span": {
              marginRight: "10px",
              color: l,
              fontSize: r,
              cursor: "pointer",
              transition: `color ${e.motionDurationSlow}`,
              userSelect: "none",
              "&:hover": {
                color: m
              }
            }
          }
        },
        [`${t}-nested`]: {
          marginLeft: c
        },
        "&-rtl": {
          direction: "rtl"
        }
      }
    }
  },
  W = e("Comment", (e => {
    const n = t(e, {
      commentBg: "inherit",
      commentPaddingBase: `${e.paddingMD}px 0`,
      commentNestIndent: "44px",
      commentFontSizeBase: e.fontSize,
      commentFontSizeSm: e.fontSizeSM,
      commentAuthorNameColor: e.colorTextTertiary,
      commentAuthorTimeColor: e.colorTextPlaceholder,
      commentActionColor: e.colorTextTertiary,
      commentActionHoverColor: e.colorTextSecondary,
      commentActionsMarginBottom: "inherit",
      commentActionsMarginTop: e.marginSM,
      commentContentDetailPMarginBottom: "inherit"
    });
    return [E(n)]
  })),
  Z = n(o({
    compatConfig: {
      MODE: 3
    },
    name: "AComment",
    inheritAttrs: !1,
    props: {
      actions: Array,
      author: c.any,
      avatar: c.any,
      content: c.any,
      prefixCls: String,
      datetime: c.any
    },
    slots: Object,
    setup(e, t) {
      let {
        slots: n,
        attrs: o
      } = t;
      const {
        prefixCls: c,
        direction: l
      } = a("comment", e), [m, d] = W(c), u = (e, t) => r("div", {
        class: `${e}-nested`
      }, [t]), p = e => {
        if (!e || !e.length) return null;
        return e.map(((e, t) => r("li", {
          key: `action-${t}`
        }, [e])))
      };
      return () => {
        var t, a, v, h, f, I, y, g, S, w, b;
        const x = c.value,
          T = null !== (t = e.actions) && void 0 !== t ? t : null === (a = n.actions) || void 0 === a ? void 0 : a.call(n),
          C = null !== (v = e.author) && void 0 !== v ? v : null === (h = n.author) || void 0 === h ? void 0 : h.call(n),
          Q = null !== (f = e.avatar) && void 0 !== f ? f : null === (I = n.avatar) || void 0 === I ? void 0 : I.call(n),
          L = null !== (y = e.content) && void 0 !== y ? y : null === (g = n.content) || void 0 === g ? void 0 : g.call(n),
          _ = null !== (S = e.datetime) && void 0 !== S ? S : null === (w = n.datetime) || void 0 === w ? void 0 : w.call(n),
          k = r("div", {
            class: `${x}-avatar`
          }, ["string" == typeof Q ? r("img", {
            src: Q,
            alt: "comment-avatar"
          }, null) : Q]),
          U = T ? r("ul", {
            class: `${x}-actions`
          }, [p(Array.isArray(T) ? T : [T])]) : null,
          $ = r("div", {
            class: `${x}-content-author`
          }, [C && r("span", {
            class: `${x}-content-author-name`
          }, [C]), _ && r("span", {
            class: `${x}-content-author-time`
          }, [_])]),
          D = r("div", {
            class: `${x}-content`
          }, [$, r("div", {
            class: `${x}-content-detail`
          }, [L]), U]),
          M = r("div", {
            class: `${x}-inner`
          }, [k, D]),
          B = s(null === (b = n.default) || void 0 === b ? void 0 : b.call(n));
        return m(r("div", i(i({}, o), {}, {
          class: [x, {
            [`${x}-rtl`]: "rtl" === l.value
          }, o.class, d.value]
        }), [M, B && B.length ? u(x, B) : null]))
      }
    }
  })),
  q = {
    class: "comment-item-warp"
  },
  K = {
    class: "comment-title"
  },
  X = {
    key: 0,
    class: "comment-size"
  },
  Y = {
    key: 0,
    class: "comment-box"
  },
  V = {
    class: "comment-wrap"
  },
  J = T(o({
    __name: "CommentBoxTop",
    props: {
      headIcon: {
        default: ""
      },
      contentType: {
        default: ""
      },
      commentUserId: {
        default: ""
      },
      contentId: {
        default: ""
      },
      parentId: {
        default: ""
      },
      type: {
        default: "main"
      },
      commentSize: {
        default: 0
      },
      showCommentSize: {
        type: Boolean,
        default: !1
      },
      closeHandleFn: {
        type: Function,
        default: () => {}
      }
    },
    emits: ["refreshMainList", "refreshList", "hideInput"],
    setup(e, {
      emit: t
    }) {
      const {
        createCommentRes: n
      } = l(), {
        proxy: o
      } = m(), {
        t: c
      } = d();
      u();
      const {
        onShowLoginRegisterModal: a,
        dataLoginUserInfo: s
      } = p("user"), i = e, T = t, C = v(""), Q = v(!1), L = async () => {
        if (C.value) try {
          if (!s.userId) return i.closeHandleFn?.(), void a();
          await n({
            contentId: i.contentId,
            content: C.value,
            commentType: i.contentType,
            parentId: i.parentId
          }), x.success(`${c("PostDetails.AddCommentSuccess")}`), C.value = "", Q.value = !1, "main" !== i.type && T("hideInput"), T("refreshList")
        } catch (e) {
          console.warn(e)
        }
      };
      return (e, t) => {
        const n = w;
        return f(), h("div", q, [I("h3", K, [g(S(e.$t("WorksSquare.Comment")) + " ", 1), e.showCommentSize ? (f(), h("span", X, "(" + S(e.commentSize) + ")", 1)) : y("", !0)]), "main" === i.type || Q.value ? (f(), h("div", Y, [I("div", V, [r(n, {
          value: C.value,
          "onUpdate:value": t[0] || (t[0] = e => C.value = e),
          bordered: !1,
          placeholder: e.$t("PostDetails.AddComment"),
          "auto-size": ""
        }, null, 8, ["value", "placeholder"]), I("div", {
          class: b(C.value ? "btn-wrap active" : "btn-wrap")
        }, [C.value ? (f(), h("div", {
          key: 0,
          class: b("replay-btn " + (C.value ? "" : "disable")),
          onClick: L
        }, S("main" === i.type ? e.$t("PostDetails.CommentTo") : e.$t("PostDetails.ReplyTo")), 3)) : y("", !0)], 2)])])) : y("", !0)])
      }
    }
  }), [
    ["__scopeId", "data-v-ab080b78"]
  ]),
  ee = {
    class: "animate__animated animate__fadeIn comment-item-warp"
  },
  te = {
    class: "comment-item-warp-btn"
  },
  ne = {
    style: {
      "font-size": "12px",
      position: "relative",
      top: "-1px"
    }
  },
  oe = ["src"],
  ce = ["src"],
  ae = {
    key: 0,
    class: "animate__animated animate__fadeIn comment-box"
  },
  re = {
    class: "comment-wrap"
  },
  se = T(o({
    __name: "CommentBox",
    props: {
      headIcon: String,
      contentType: String,
      commentUserId: String,
      commentUserName: String,
      contentId: String,
      parentId: String,
      parentSubmitTimeStr: String,
      type: String,
      closeHandleFn: void 0 | Function,
      owner: {
        type: Object,
        default: () => ({})
      },
      canDelete: {
        type: Boolean,
        default: void 0
      }
    },
    emits: ["refreshMainList", "refreshList", "hideInput"],
    setup(e, {
      emit: t
    }) {
      const {
        createCommentRes: n,
        commentDellRes: o
      } = l(), {
        proxy: c
      } = m(), {
        t: a
      } = d();
      u();
      const {
        onShowLoginRegisterModal: s,
        dataLoginUserInfo: i
      } = p("user"), T = e, $ = t, D = v(""), M = v(!1), B = C((() => {
        const e = Q();
        if (!e) return !1;
        if ("boolean" == typeof T.canDelete) return T.canDelete;
        const t = String(T.commentUserId) === String(e),
          n = T.owner && String(T.owner.id) === String(e);
        return t || n
      })), F = () => {
        M.value = !0
      }, z = () => {
        U.confirm({
          title: a("PostDetails.DeleteConfirmTitle"),
          content: a("PostDetails.DeleteConfirmContent"),
          okText: a("PostDetails.DeleteConfirmOk"),
          cancelText: a("Cancel"),
          okType: "danger",
          async onOk() {
            try {
              await o({
                id: T.parentId
              }), x.success(`${a("PostDetails.DellCommentSuccess")}`), "sub-two" === T.type || $("refreshMainList"), $("refreshList")
            } catch (e) {
              console.error(e)
            }
          }
        })
      }, R = () => {
        D.value = "", M.value = !1, "main" !== T.type && $("hideInput")
      }, A = async () => {
        if (D.value) try {
          if (!i.userId) return T.closeHandleFn?.(), void s();
          await n({
            contentId: T.contentId,
            content: D.value,
            commentType: T.contentType,
            parentId: T.parentId
          }), x.success(`${a("PostDetails.AddCommentSuccess")}`), R(), $("refreshList")
        } catch (e) {
          console.warn(e)
        }
      };
      return (e, t) => {
        const n = w;
        return f(), h("div", ee, [I("div", te, [I("span", ne, S(T.parentSubmitTimeStr), 1), "main" !== T.type ? (f(), L(N, {
          key: 0,
          onClick: F
        }, {
          default: _((() => [I("img", {
            src: k("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' fill='none' version='1.1' width='12' height='12' viewBox='0 0 12 12'%3e%3cdefs%3e%3cclipPath id='master_svg0_269_20169'%3e%3crect x='0' y='0' width='12' height='12' rx='0'/%3e%3c/clipPath%3e%3cfilter id='master_svg1_269_20171' filterUnits='objectBoundingBox' color-interpolation-filters='sRGB' x='-2' y='-1.8285714285714285' width='5' height='5.571428571428571'%3e%3cfeFlood flood-opacity='0' result='BackgroundImageFix'/%3e%3cfeColorMatrix in='SourceAlpha' type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0'/%3e%3cfeOffset dy='4' dx='0'/%3e%3cfeGaussianBlur stdDeviation='5'/%3e%3cfeColorMatrix type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.30000001192092896 0'/%3e%3cfeBlend mode='normal' in2='BackgroundImageFix' result='effect1_dropShadow'/%3e%3cfeBlend mode='normal' in='SourceGraphic' in2='effect1_dropShadow' result='shape'/%3e%3c/filter%3e%3cfilter id='master_svg2_269_20170' filterUnits='objectBoundingBox' color-interpolation-filters='sRGB' x='-20' y='-16' width='45' height='40'%3e%3cfeFlood flood-opacity='0' result='BackgroundImageFix'/%3e%3cfeColorMatrix in='SourceAlpha' type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0'/%3e%3cfeOffset dy='4' dx='0'/%3e%3cfeGaussianBlur stdDeviation='5'/%3e%3cfeColorMatrix type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.30000001192092896 0'/%3e%3cfeBlend mode='normal' in2='BackgroundImageFix' result='effect1_dropShadow'/%3e%3cfeBlend mode='normal' in='SourceGraphic' in2='effect1_dropShadow' result='shape'/%3e%3c/filter%3e%3c/defs%3e%3cg clip-path='url(%23master_svg0_269_20169)'%3e%3cg filter='url(%23master_svg1_269_20171)'%3e%3cpath d='M10.98995%2c8.98995Q11.4%2c8.5799%2c11.4%2c8L11.4%2c2.5Q11.4%2c1.9201%2c10.98995%2c1.5100504Q10.5799%2c1.1%2c10%2c1.1L2%2c1.1Q1.420101%2c1.1%2c1.0100506%2c1.5100505Q0.6%2c1.920101%2c0.6%2c2.5L0.6%2c8Q0.6%2c8.5799%2c1.0100505%2c8.98995Q1.420101%2c9.4%2c2%2c9.4L2.85%2c9.4L2.85%2c10.25Q2.85%2c10.2894%2c2.85769%2c10.32804Q2.86537%2c10.36667%2c2.8804499999999997%2c10.40307Q2.8955200000000003%2c10.43947%2c2.9174100000000003%2c10.47223Q2.9393000000000002%2c10.50498%2c2.96716%2c10.53284Q2.9950099999999997%2c10.5607%2c3.02777%2c10.58259Q3.06053%2c10.60447%2c3.09693%2c10.61955Q3.13332%2c10.63463%2c3.17196%2c10.64231Q3.2106%2c10.65%2c3.25%2c10.65Q3.34443%2c10.65%2c3.42889%2c10.60777L5.84443%2c9.4L10%2c9.4Q10.5799%2c9.4%2c10.98995%2c8.98995ZM10.6%2c2.5L10.6%2c8Q10.6%2c8.248529999999999%2c10.42426%2c8.42426Q10.24853%2c8.6%2c10%2c8.6L5.75%2c8.6Q5.65557%2c8.6%2c5.57112%2c8.64223L3.65%2c9.60279L3.65%2c9Q3.65%2c8.9606%2c3.64231%2c8.92196Q3.63463%2c8.883320000000001%2c3.61955%2c8.84693Q3.60448%2c8.81053%2c3.58259%2c8.77777Q3.5607%2c8.74501%2c3.53284%2c8.71716Q3.50499%2c8.6893%2c3.47223%2c8.66741Q3.43947%2c8.645520000000001%2c3.40307%2c8.63045Q3.36668%2c8.61537%2c3.32804%2c8.60769Q3.2894%2c8.6%2c3.25%2c8.6L2%2c8.6Q1.7514729999999998%2c8.6%2c1.575736%2c8.42426Q1.4%2c8.248529999999999%2c1.4%2c8L1.4%2c2.5Q1.4%2c2.251472%2c1.575736%2c2.075736Q1.7514720000000001%2c1.9%2c2%2c1.9L10%2c1.9Q10.24853%2c1.9%2c10.42426%2c2.075736Q10.6%2c2.251472%2c10.6%2c2.5Z' fill-rule='evenodd' fill='%239DA2A8' fill-opacity='1'/%3e%3c/g%3e%3cg filter='url(%23master_svg2_269_20170)'%3e%3cpath d='M3.5%2c4.85L8.5%2c4.85Q8.5394%2c4.85%2c8.57804%2c4.857686Q8.61667%2c4.865372%2c8.65307%2c4.880448Q8.68947%2c4.895525%2c8.72223%2c4.917412Q8.75498%2c4.9393%2c8.78284%2c4.967157Q8.8107%2c4.995015%2c8.83259%2c5.027772Q8.85447%2c5.060529%2c8.86955%2c5.096927Q8.88463%2c5.133324%2c8.89231%2c5.1719639Q8.9%2c5.2106034%2c8.9%2c5.25Q8.9%2c5.2893966%2c8.89231%2c5.3280361Q8.88463%2c5.366676%2c8.86955%2c5.403073Q8.85447%2c5.439471%2c8.83259%2c5.472228Q8.8107%2c5.504985%2c8.78284%2c5.532843Q8.75498%2c5.5607%2c8.72223%2c5.582588Q8.68947%2c5.604475%2c8.65307%2c5.619552Q8.61667%2c5.634628%2c8.57804%2c5.642314Q8.5394%2c5.65%2c8.5%2c5.65L3.5%2c5.65Q3.4606034%2c5.65%2c3.4219639%2c5.642314Q3.383324%2c5.634628%2c3.346927%2c5.619552Q3.310529%2c5.604475%2c3.277772%2c5.582588Q3.245015%2c5.5607%2c3.217157%2c5.532843Q3.1893000000000002%2c5.504985%2c3.167412%2c5.472228Q3.145525%2c5.439471%2c3.130448%2c5.403073Q3.115372%2c5.366676%2c3.107686%2c5.3280361Q3.1%2c5.2893966%2c3.1%2c5.25Q3.1%2c5.2106034%2c3.107686%2c5.1719639Q3.115372%2c5.133324%2c3.130448%2c5.096927Q3.145525%2c5.060529%2c3.167412%2c5.027772Q3.1893000000000002%2c4.995015%2c3.217157%2c4.967157Q3.245015%2c4.9393%2c3.277772%2c4.917412Q3.310529%2c4.895525%2c3.346927%2c4.880448Q3.383324%2c4.865372%2c3.4219639%2c4.857686Q3.4606034%2c4.85%2c3.5%2c4.85Z' fill-rule='evenodd' fill='%239DA2A8' fill-opacity='1'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e"),
            style: {
              position: "relative",
              top: "1px",
              "margin-right": "2px"
            },
            alt: ""
          }, null, 8, oe), I("span", null, S(e.$t("PostDetails.ReplyTo")), 1)])),
          _: 1
        })) : y("", !0), !M.value && B.value ? (f(), L(N, {
          key: 1,
          onClick: z
        }, {
          default: _((() => [I("img", {
            src: k(O),
            style: {
              "margin-right": "2px"
            },
            alt: ""
          }, null, 8, ce), g(" " + S(e.$t("Delete")), 1)])),
          _: 1
        })) : y("", !0)]), "main" === T.type || M.value ? (f(), h("div", ae, [I("div", re, [r(n, {
          value: D.value,
          "onUpdate:value": t[0] || (t[0] = e => D.value = e),
          bordered: !1,
          placeholder: `${e.$t("PostDetails.ReplyTo")} : @ ${T.commentUserName}`,
          "auto-size": ""
        }, null, 8, ["value", "placeholder"]), I("div", {
          class: b(D.value ? "btn-wrap active" : "btn-wrap")
        }, [D.value ? (f(), h("div", {
          key: 0,
          class: b("replay-btn " + (D.value ? "" : "disable")),
          onClick: A
        }, S("main" === T.type ? e.$t("PostDetails.CommentTo") : e.$t("PostDetails.ReplyTo")), 3)) : y("", !0), "main" !== T.type || D.value ? (f(), h("div", {
          key: 1,
          class: "cancel-btn",
          onClick: R
        }, S(e.$t("Cancel")), 1)) : y("", !0)], 2)])])) : y("", !0)])
      }
    }
  }), [
    ["__scopeId", "data-v-50168e11"]
  ]),
  ie = {
    key: 0,
    class: "author-tag"
  },
  le = {
    key: 0,
    style: {
      "font-size": "12px",
      color: "rgba(255, 255, 255, 0.7)",
      "font-weight": "normal",
      "margin-right": "8px"
    }
  },
  me = {
    style: {
      "font-size": "12px",
      color: "#bec4ca"
    }
  },
  de = T(o({
    __name: "SubCommentItem",
    props: {
      subItem: Object,
      headIcon: String,
      contentType: String,
      contentId: String,
      parentSubmitTimeStr: String,
      replyUseId: String,
      commentUserId: String,
      closeHandleFn: Function,
      owner: Object
    },
    emits: ["refreshList"],
    setup(e, {
      emit: t
    }) {
      const {
        dataLoginUserInfo: n
      } = p("user"), o = $(), c = e, a = t, s = e => {
        c.closeHandleFn?.(), o.push({
          name: "user",
          params: {
            userId: e
          }
        })
      }, i = () => {
        a("refreshList")
      };
      return (e, t) => {
        const n = G,
          o = Z;
        return f(), L(o, {
          class: "sub-comment"
        }, {
          actions: _((() => [r(se, {
            type: "sub-two",
            headIcon: c.headIcon,
            parentSubmitTimeStr: k(M)(c.subItem?.createTime),
            parentId: c.subItem?.id,
            commentUserId: c.subItem?.commentUser?.id,
            contentType: c.contentType,
            contentId: c.contentId,
            onRefreshList: i,
            commentUserName: c.subItem?.commentUser.name,
            owner: c.owner,
            canDelete: c.subItem?.canDelete
          }, null, 8, ["headIcon", "parentSubmitTimeStr", "parentId", "commentUserId", "contentType", "contentId", "commentUserName", "owner", "canDelete"])])),
          author: _((() => [I("span", {
            style: {
              "font-size": "15px",
              color: "#fff",
              "font-weight": "normal",
              cursor: "pointer"
            },
            onClick: t[0] || (t[0] = e => s(c.subItem?.commentUser?.id))
          }, S(c.subItem?.commentUser?.name), 1), c.subItem?.commentUser?.id === c.owner?.id ? (f(), h("span", ie, S(e.$t("Model.AuthorTag")), 1)) : y("", !0)])),
          avatar: _((() => [r(n, {
            onClick: t[1] || (t[1] = e => s(c.subItem?.commentUser?.id)),
            src: c.subItem?.commentUser?.avatar || k(D)
          }, null, 8, ["src"])])),
          content: _((() => [c.commentUserId !== c.subItem?.parentId ? (f(), h("span", le, S(e.$t("PostDetails.ReplyTo")), 1)) : y("", !0), c.commentUserId !== c.subItem?.parentId ? (f(), h("span", {
            key: 1,
            style: {
              "font-size": "12px",
              color: "#fff",
              "font-weight": "normal",
              cursor: "pointer",
              "margin-right": "8px"
            },
            onClick: t[2] || (t[2] = e => s(c.subItem?.replyUser?.id))
          }, S(c.subItem?.replyUser?.name), 1)) : y("", !0), I("span", me, S(c.subItem?.content), 1)])),
          _: 1
        })
      }
    }
  }), [
    ["__scopeId", "data-v-8b03cf67"]
  ]),
  ue = {
    key: 0,
    class: "author-tag"
  },
  pe = T(o({
    __name: "MainCommentItem",
    props: {
      mainItem: Object,
      headIcon: String,
      contentType: String,
      contentId: String,
      index: Number,
      owner: Object,
      closeHandleFn: Function
    },
    emits: ["refreshSubList", "refreshMainList", "loadMoreSubList"],
    setup(e, {
      emit: t
    }) {
      const n = e,
        o = t,
        {
          dataLoginUserInfo: c
        } = p("user"),
        a = $(),
        s = e => {
          n.closeHandleFn?.(), a.push({
            name: "user",
            params: {
              userId: e
            }
          })
        },
        i = () => {
          o("refreshSubList", {
            parentId: n.mainItem?.id,
            index: n.index
          })
        },
        l = () => {
          o("refreshMainList")
        },
        m = () => {
          o("loadMoreSubList", {
            parentId: n.mainItem?.id,
            index: n.index
          })
        };
      return (e, t) => {
        const o = G,
          c = Z;
        return f(), L(c, {
          class: "main-content-wrap"
        }, {
          actions: _((() => [r(se, {
            type: "sub",
            headIcon: n.headIcon,
            parentSubmitTimeStr: k(M)(n.mainItem?.createTime),
            parentId: n.mainItem?.id,
            commentUserId: n.mainItem?.commentUser?.id,
            contentType: n.contentType,
            contentId: n.contentId,
            onRefreshList: i,
            onRefreshMainList: l,
            commentUserName: n.mainItem?.commentUser.name,
            closeHandleFn: n.closeHandleFn,
            owner: n.owner,
            canDelete: n.mainItem?.canDelete
          }, null, 8, ["headIcon", "parentSubmitTimeStr", "parentId", "commentUserId", "contentType", "contentId", "commentUserName", "closeHandleFn", "owner", "canDelete"])])),
          author: _((() => [I("span", {
            onClick: t[0] || (t[0] = e => s(n.mainItem?.commentUser?.id))
          }, S(n.mainItem?.commentUser.name || e.$t("MysteriousUser")), 1), n.mainItem?.commentUser?.id === n.owner?.id ? (f(), h("span", ue, S(e.$t("Model.AuthorTag")), 1)) : y("", !0)])),
          avatar: _((() => [r(o, {
            onClick: t[1] || (t[1] = e => s(n.mainItem?.commentUser?.id)),
            src: n.mainItem?.commentUser?.avatar || n.headIcon
          }, null, 8, ["src"])])),
          content: _((() => [I("p", null, S(n.mainItem?.content), 1)])),
          default: _((() => [(f(!0), h(B, null, F(n.mainItem?.children?.records, (e => (f(), L(de, {
            key: e.id,
            parentSubmitTimeStr: k(M)(n.mainItem?.createTime),
            subItem: e,
            owner: n.owner,
            headIcon: n.headIcon,
            commentUserId: n.mainItem?.id,
            contentType: n.contentType,
            contentId: n.contentId,
            onRefreshList: i,
            closeHandleFn: n.closeHandleFn
          }, null, 8, ["parentSubmitTimeStr", "subItem", "owner", "headIcon", "commentUserId", "contentType", "contentId", "closeHandleFn"])))), 128)), n.mainItem?.children?.hasNext ? (f(), h("div", {
            key: 0,
            class: "load-more-btn",
            onClick: m
          }, S(e.$t("PostDetails.ReadMoreReviews")), 1)) : y("", !0)])),
          _: 1
        })
      }
    }
  }), [
    ["__scopeId", "data-v-afee2e4c"]
  ]),
  ve = "" + new URL("comment-empty.DT_HK2Rr.png", import.meta.url).href,
  he = {
    key: 1,
    class: "comment-empty"
  },
  fe = ["src"],
  Ie = {
    key: 2,
    class: "comment-list-content"
  },
  ye = T(o({
    __name: "CommentList",
    props: {
      contentType: String,
      contentId: String,
      showCommentSize: Boolean,
      owner: {
        type: Object,
        default: {}
      },
      showCommentBoxTop: {
        type: Boolean,
        default: !0
      },
      customClass: {
        type: String,
        default: ""
      },
      closeHandleFn: {
        type: Function,
        default: () => {}
      }
    },
    emits: ["refreshTotal"],
    async setup(e, {
      expose: t,
      emit: n
    }) {
      let o, c;
      const {
        commentListRes: a,
        subCommentsRes: r
      } = l(), s = e, i = v(1), m = v(1), d = v(3), u = v(1), g = v(1), w = v(10), x = v(0), T = v(!1), C = v([]), Q = v(""), _ = $(), {
        dataLoginUserInfo: U
      } = p("user"), D = n, M = e => {
        N()
      }, N = async (e = !1) => {
        T.value = !0;
        try {
          if (i.value <= m.value) {
            const t = await a({
              contentId: Q.value,
              current: i.value,
              size: d.value,
              commentType: s.contentType
            });
            T.value = !1, t ? (m.value = Math.ceil(t.total / t.size), C.value = e ? t.records : [...C.value, ...t.records], i.value += 1, x.value = Number(t.total), D("refreshTotal", Number(t.total))) : (x.value = 0, D("refreshTotal", 0))
          }
        } catch (t) {
          console.warn(t), T.value = !1
        }
      }, O = () => {
        i.value = 1, m.value = 1, N(!0)
      }, G = async (e, t) => {
        try {
          const n = await r({
            contentId: Q.value,
            current: u.value,
            size: w.value,
            parentId: e.parentId,
            commentType: s.contentType
          });
          if (t) {
            const t = [...C.value[e.index].children.records];
            C.value[e.index].children = n, C.value[e.index].children.records = [...t, ...n.records]
          } else C.value[e.index].children = n;
          g.value = Math.ceil(n.total / n.size), u.value = Number(n.current)
        } catch (n) {
          console.warn(n)
        }
      }, E = async e => {
        u.value = 1, g.value = 1, C.value[e.index].children = {}, G(e, !1)
      }, W = e => {
        const t = C.value[e.index]?.children?.total || 0;
        g.value = Math.ceil(t / w.value), u.value += 1, console.log("loadMoreSubList", g.value, u.value), u.value <= g.value && G(e, !0)
      }, Z = e => {
        e.target.scrollHeight - e.target.scrollTop < 1.5 * e.target.clientHeight && (T.value || N())
      };
      return z((async (e, t) => {
        Q.value = s.contentId || e.params.id, await O()
      })), R((() => {
        document.querySelector("#post-details-wrap")?.addEventListener("scroll", Z)
      })), t({
        refreshList: O,
        totalCount: x
      }), A((() => s.contentId), (async (e, t) => {
        e !== t && (Q.value = e, await O())
      })), Q.value = s.contentId || _.currentRoute.value.params.id, [o, c] = H((() => N())), await o, c(), P((() => {
        document.querySelector("#post-details-wrap")?.removeEventListener("scroll", Z)
      })), (e, t) => (f(), h("div", {
        class: b(["comment-list", s.customClass])
      }, [s.showCommentBoxTop ? (f(), L(J, {
        key: 0,
        type: "main",
        headIcon: k(U).headIcon,
        contentType: s.contentType,
        contentId: Q.value,
        showCommentSize: s.showCommentSize,
        commentSize: x.value,
        onRefreshList: O,
        closeHandleFn: s.closeHandleFn
      }, null, 8, ["headIcon", "contentType", "contentId", "showCommentSize", "commentSize", "closeHandleFn"])) : y("", !0), C.value && 0 === C.value.length ? (f(), h("div", he, [j(e.$slots, "empty", {}, (() => [I("img", {
        src: k(ve),
        alt: ""
      }, null, 8, fe), I("p", null, S(e.$t("Model.CommentEmpty")), 1)]), !0)])) : (f(), h("div", Ie, [(f(!0), h(B, null, F(C.value, ((e, t) => (f(), L(pe, {
        key: e.id,
        index: t,
        owner: s.owner,
        contentType: s.contentType,
        contentId: Q.value,
        mainItem: e,
        headIcon: k(U).headIcon,
        onRefreshSubList: E,
        onRefreshMainList: O,
        onLoadMoreSubList: W,
        closeHandleFn: s.closeHandleFn
      }, null, 8, ["index", "owner", "contentType", "contentId", "mainItem", "headIcon", "closeHandleFn"])))), 128)), m.value >= i.value && m.value > 1 ? (f(), h("p", {
        key: 0,
        onClick: M,
        class: "show-more-comment"
      }, S(e.$t("PostDetails.ReadMoreReviews")), 1)) : y("", !0)]))], 2))
    }
  }), [
    ["__scopeId", "data-v-e2ef7735"]
  ]);
export {
  ye as C
};
import {
  a6 as e,
  Q as t,
  r as o,
  bA as s,
  g as a,
  J as r,
  j as l,
  E as i,
  I as n,
  e as u,
  o as c,
  K as p,
  $ as f,
  Y as m,
  a0 as v,
  h as d,
  M as w,
  cS as b,
  Z as y,
  a3 as h,
  aq as k,
  O as g
} from "./DqA9KkXm.js";
import {
  R as j
} from "./COLsE1LG.js";
import "./Cf1AJNib.js";
import "./BWIiXB1u.js";
import "./BbZrLd4L.js";
import "./Bb1gWbEh.js";
import "./CXGEYvpL.js";
import "./EliYdJrz.js";
import "./BsfFbNoe.js";
import "./D6GBjViu.js";
import "./CeukYlQO.js";
import "./YSNgqltX.js";
import "./C1fV7jLR.js";
import "./Cjx5bttP.js";
import "./DFXaFtBm.js";
import "./DzpSd_QE.js";
import "./VPrdNIIw.js";
import "./WjHo6wh-.js";
import "./C40BWTMG.js";
import "./BNM_APa3.js";
const q = {
    class: "new-home-works-square-wrapper"
  },
  x = {
    class: "container-mag"
  },
  M = {
    key: 0,
    class: "works-square-header"
  },
  T = {
    class: "works-square-copy"
  },
  S = {
    key: 0,
    class: "works-square-title"
  },
  F = {
    key: 1,
    class: "works-square-subtitle"
  },
  _ = {
    key: 0,
    class: "works-square-explore-more"
  },
  A = g(e({
    __name: "NewHomeWorksSquare",
    props: {
      config: {}
    },
    setup(e) {
      const {
        t: g
      } = t(), A = e, N = o(null), R = o(null), O = o(!1);
      let z = null;
      const I = s(),
        L = a((() => !0 === A.config?.fitBottom)),
        C = o(0);
      let E = null,
        H = null,
        W = null,
        B = null;
      const {
        width: D
      } = r(), P = a((() => D.value <= 600)), U = a((() => P.value ? 3 : 6)), J = a((() => P.value ? 2 : 4)), K = o(!1), Q = [], V = a((() => A.config?.exploreMoreText || g("NewHomeWorksSquare.exploreMore"))), Y = a((() => A.config?.exploreMoreUrl || "/explore")), Z = () => {
        null !== W && cancelAnimationFrame(W), W = requestAnimationFrame((() => {
          W = null, (() => {
            if (!L.value) return void(0 !== C.value && (C.value = 0));
            const e = R.value;
            if (!e) return;
            const t = e.querySelector(".vue3-waterfall-wrapper");
            if (!t) return void(C.value = 0);
            const o = t.querySelectorAll(".waterfall-item");
            if (!o.length) return void(C.value = 0);
            const s = new Map;
            if (o.forEach((e => {
                const t = parseFloat(e.style.left || "0"),
                  o = parseFloat(e.style.top || "0"),
                  a = e.offsetHeight;
                if (!Number.isFinite(t) || !Number.isFinite(o) || !a) return;
                const r = Math.round(t),
                  l = o + a,
                  i = s.get(r);
                (void 0 === i || l > i) && s.set(r, l)
              })), !s.size) return void(C.value = 0);
            if (s.size < 2) return void(C.value = 0);
            const a = Array.from(s.values()),
              r = Math.min(...a);
            Math.max(...a) - r < 1 ? C.value = 0 : C.value = Math.floor(r)
          })()
        }))
      }, $ = () => {
        if (!L.value) return;
        if ("undefined" == typeof window) return;
        const e = R.value;
        if (!e) return;
        const t = e.querySelector(".vue3-waterfall-wrapper");
        t ? ("undefined" != typeof ResizeObserver && (E = new ResizeObserver(Z), E.observe(t)), "undefined" != typeof MutationObserver && (H = new MutationObserver(Z), H.observe(t, {
          childList: !0,
          subtree: !0,
          attributes: !0,
          attributeFilter: ["style"]
        })), Z()) : B = setTimeout($, 200)
      };
      z = l(N, (e => {
        e && !O.value && "function" == typeof e.refreshData && (O.value = !0, e.refreshData(), z?.(), z = null)
      }), {
        flush: "post"
      }), i((() => {
        L.value && (B = setTimeout($, 300))
      })), n((() => {
        z?.(), z = null, B && clearTimeout(B), null !== W && (cancelAnimationFrame(W), W = null), E?.disconnect(), E = null, H?.disconnect(), H = null
      }));
      const G = () => {
          K.value = !0
        },
        X = async e => {
          e && (/^https?:\/\//.test(e) ? window.open(e, "_blank", "noopener,noreferrer") : await I.push(e))
        }, ee = async () => {
          w(1, {
            code: "P00024"
          }), await X(Y.value)
        };
      return (e, t) => {
        const o = b;
        return c(), u("div", q, [p("div", x, [e.config?.title || !P.value && (e.config?.subTitle || e.config?.btnText) ? (c(), u("div", M, [p("div", T, [e.config?.title ? (c(), u("h2", S, v(e.config.title), 1)) : f("", !0), e.config?.subTitle && !P.value ? (c(), u("p", F, v(e.config.subTitle), 1)) : f("", !0)]), e.config?.btnText && !P.value && e.config?.btnVisible ? (c(), u("button", {
          key: 0,
          type: "button",
          class: "works-square-action",
          onClick: t[0] || (t[0] = t => {
            d(w)(1, {
              code: "P00024"
            }), X(e.config?.btnUrl)
          })
        }, v(e.config.btnText), 1)) : f("", !0)])) : f("", !0), m(o, null, {
          default: y((() => [p("div", {
            ref_key: "worksWrapperRef",
            ref: R,
            class: k(["works-list-square", {
              "fit-shortest-col": L.value && C.value > 0
            }]),
            style: h(L.value && C.value > 0 ? {
              "--shortest-col-bottom": C.value + "px"
            } : void 0)
          }, [m(j, {
            ref_key: "worksListRef",
            ref: N,
            scrollBodySelector: "#new-home-scroll",
            activeSortId: "RECOMMEND",
            activeTagId: Q,
            pageType: "worksSquare",
            "always-show-media-type": !0,
            columnNum: U.value,
            domSpace: J.value,
            fillParentWidth: !0,
            maxLoadCount: 1,
            maxItemHeight: 500,
            "open-in-new-tab": !0,
            class: "works-list",
            onLoadLimitReached: G
          }, null, 8, ["columnNum", "domSpace"])], 6), K.value ? (c(), u("div", _, [p("button", {
            type: "button",
            class: "explore-more-btn",
            onClick: ee
          }, v(V.value), 1)])) : f("", !0)])),
          _: 1
        })])])
      }
    }
  }), [
    ["__scopeId", "data-v-eea80013"]
  ]);
export {
  A as
  default
};
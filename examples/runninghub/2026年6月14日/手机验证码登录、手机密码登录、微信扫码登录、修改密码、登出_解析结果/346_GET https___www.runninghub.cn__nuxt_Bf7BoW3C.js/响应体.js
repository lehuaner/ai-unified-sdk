import {
  a6 as e,
  c6 as t,
  g as l,
  c7 as s,
  e as a,
  o,
  K as i,
  a0 as n,
  $ as r,
  a1 as c,
  a2 as d,
  X as p,
  aq as m,
  V as k,
  M as b,
  O as g
} from "./DqA9KkXm.js";
import u from "./DMX_hBxB.js";
import "./C_jZYPmh.js";
const v = {
    class: "new-home-business-coming-soon"
  },
  x = {
    key: 0,
    class: "container-mag"
  },
  f = {
    class: "desktop-layout"
  },
  h = {
    class: "desktop-left"
  },
  w = {
    class: "text-[12px] font-bold tracking-[5px] text-[#CCFF00] mb-6 uppercase"
  },
  y = {
    class: "text-white text-6xl xl:text-[96px] font-thin tracking-[-0.05em] leading-none mb-10 whitespace-pre-line min-w-[380px] h2-title"
  },
  C = ["href"],
  F = {
    key: 1,
    class: "text-[#CCFF00] text-2xl font-black tracking-[-0.01em] uppercase"
  },
  j = {
    class: "desktop-cards-area"
  },
  U = ["href", "target", "onClick"],
  _ = {
    class: "desktop-card-inner bg-[#18181b] border border-white/5 relative overflow-hidden"
  },
  T = {
    class: "desktop-card-title text-[#CCFF00] text-[16px] whitespace-nowrap font-bold"
  },
  M = {
    key: 1,
    class: "mobile-layout"
  },
  O = {
    class: "mobile-header"
  },
  L = {
    class: "mobile-subtitle"
  },
  B = {
    class: "mobile-title"
  },
  H = {
    class: "mobile-grid"
  },
  I = ["href", "target", "onClick"],
  A = {
    class: "mobile-img-wrapper"
  },
  q = {
    class: "mobile-item-title"
  },
  K = ["href"],
  N = {
    key: 1,
    class: "mobile-btn"
  },
  P = g(e({
    __name: "NewHomeBusinessComingSoon",
    props: {
      config: {},
      sectionIndex: {}
    },
    setup(e) {
      const g = e,
        P = t(),
        S = l((() => s(P.value))),
        V = l((() => g.config?.items ? [...g.config.items].sort(((e, t) => (e.itemOrder || 0) - (t.itemOrder || 0))) : [])),
        W = l((() => g.config?.title?.replace(/\\n/g, "\n") || "")),
        X = ["translate-y-[20px] xl:translate-y-[41px]", "translate-y-[40px] xl:translate-y-[89px]", "translate-y-[20px] xl:translate-y-[41px]", "translate-y-[30px] xl:translate-y-[65px]"],
        $ = e => X[e % X.length],
        z = (e, t) => {
          void 0 !== t && b(1, {
            code: "P00017",
            moduleOrder: g.sectionIndex,
            cardOrder: t
          }), e && (e.startsWith("http") ? window.open(e, "_blank") : window.location.href = e)
        };
      return (e, t) => (o(), a("section", v, [S.value ? (o(), a("div", M, [i("div", O, [i("p", L, n(e.config?.subTitle), 1), i("h2", B, n(W.value), 1)]), i("div", H, [V.value.length ? (o(!0), a(c, {
        key: 0
      }, d(V.value.slice(0, 4), ((e, l) => (o(), a("a", {
        key: l,
        href: e.jumpUrl || void 0,
        target: e.jumpUrl ? "_blank" : "_self",
        class: "mobile-grid-item",
        onClick: p((t => z(e.jumpUrl, l)), ["prevent"])
      }, [i("div", A, [e.coverUrl ? (o(), k(u, {
        key: 0,
        image: e.coverUrl,
        videoAutoplay: !0,
        class: "mobile-img",
        alt: e.title
      }, null, 8, ["image", "alt"])) : r("", !0), t[0] || (t[0] = i("div", {
        class: "mobile-img-overlay"
      }, null, -1))]), i("p", q, n(e.title), 1)], 8, I)))), 128)) : r("", !0)]), e.config?.btnUrl ? (o(), a("a", {
        key: 0,
        href: e.config.btnUrl,
        target: "_blank",
        class: "mobile-btn"
      }, [i("span", null, n(e.config?.btnText), 1), t[1] || (t[1] = i("svg", {
        class: "mobile-btn-icon",
        viewBox: "0 0 20 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg"
      }, [i("path", {
        d: "M4.16669 10H15.8334",
        stroke: "#C0FF00",
        "stroke-width": "1.5",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      }), i("path", {
        d: "M10 4.16663L15.8333 9.99996L10 15.8333",
        stroke: "#C0FF00",
        "stroke-width": "1.5",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      })], -1))], 8, K)) : (o(), a("div", N, [i("span", null, n(e.config?.btnText), 1), t[2] || (t[2] = i("svg", {
        class: "mobile-btn-icon",
        viewBox: "0 0 20 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg"
      }, [i("path", {
        d: "M4.16669 10H15.8334",
        stroke: "#C0FF00",
        "stroke-width": "1.5",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      }), i("path", {
        d: "M10 4.16663L15.8333 9.99996L10 15.8333",
        stroke: "#C0FF00",
        "stroke-width": "1.5",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      })], -1))]))])) : (o(), a("div", x, [i("div", f, [i("div", h, [i("div", null, [i("h4", w, n(e.config?.subTitle), 1), i("h2", y, n(W.value), 1)]), e.config?.btnUrl ? (o(), a("a", {
        key: 0,
        href: e.config.btnUrl,
        target: "_blank",
        class: "text-[#CCFF00] text-2xl font-black tracking-[-0.01em] uppercase hover:text-white transition-colors"
      }, n(e.config?.btnText), 9, C)) : (o(), a("div", F, n(e.config?.btnText), 1))]), i("div", j, [V.value.length ? (o(!0), a(c, {
        key: 0
      }, d(V.value, ((e, t) => (o(), a("a", {
        key: t,
        href: e.jumpUrl || void 0,
        target: e.jumpUrl ? "_blank" : "_self",
        class: m(["desktop-card-link block transform", [$(t)]]),
        onClick: p((l => z(e.jumpUrl, t)), ["prevent"])
      }, [i("div", _, [e.coverUrl ? (o(), k(u, {
        key: 0,
        image: e.coverUrl,
        videoAutoplay: !0,
        class: "desktop-card-cover absolute inset-0 w-full h-full object-cover",
        alt: e.title
      }, null, 8, ["image", "alt"])) : r("", !0)]), i("span", T, n(e.title), 1)], 10, U)))), 128)) : r("", !0)])])]))]))
    }
  }), [
    ["__scopeId", "data-v-c01b975d"]
  ]);
export {
  P as
  default
};
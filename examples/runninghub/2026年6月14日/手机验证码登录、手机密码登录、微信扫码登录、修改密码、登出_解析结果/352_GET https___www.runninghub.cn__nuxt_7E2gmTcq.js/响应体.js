import e from "./DMX_hBxB.js";
import {
  a6 as i,
  c6 as l,
  g as t,
  c7 as s,
  e as o,
  o as c,
  K as a,
  a0 as n,
  Y as r,
  M as m,
  O as d
} from "./DqA9KkXm.js";
import "./C_jZYPmh.js";
const f = {
    class: "new-home-ai-apps-bento"
  },
  g = {
    class: "container-mag"
  },
  b = {
    key: 0,
    class: "bento-grid grid grid-cols-1 gap-[4px] md:grid-cols-2 xl:grid-cols-4 xl:grid-rows-1"
  },
  u = {
    class: "bento-cell bento-cell--intro flex min-h-[200px] flex-col justify-between bg-[#09090b] p-8 xl:min-h-0 xl:p-10"
  },
  p = {
    class: "title-block font-semibold leading-9 text-white"
  },
  x = {
    class: "absolute inset-0 w-full h-full"
  },
  v = {
    class: "flex items-start justify-between gap-2 z-10"
  },
  w = {
    class: "m-0 text-xs text-[18px] font-semibold leading-4 tracking-[-0.01em] text-[#22d3ee]"
  },
  h = {
    class: "z-10 m-0 text-[12px] font-semibold leading-[14.63px] tracking-[-0.01em] text-[#fff]"
  },
  k = {
    class: "absolute inset-0 w-full h-full"
  },
  j = {
    class: "z-10 m-0 text-xs text-[18px] font-semibold leading-4 tracking-[-0.01em] text-[#CCFF00]"
  },
  y = {
    class: "z-10 m-0 text-[12px] font-semibold leading-[14.63px] tracking-[-0.01em] text-[#fff]"
  },
  U = {
    class: "absolute inset-0 w-full h-full"
  },
  C = {
    class: "z-10 m-0 text-xs text-[18px] font-semibold leading-4 tracking-[-0.01em] text-white"
  },
  T = {
    type: "button",
    class: "editor-link text-left z-10"
  },
  z = {
    key: 1,
    class: "bento-grid-mobile"
  },
  A = {
    class: "mobile-header"
  },
  _ = {
    class: "mobile-title"
  },
  F = {
    class: "mobile-cards-wrapper"
  },
  I = {
    class: "mobile-card-image"
  },
  O = {
    class: "mobile-card-title z-10"
  },
  M = {
    class: "mobile-card-desc z-10"
  },
  B = {
    class: "mobile-card-image"
  },
  E = {
    class: "mobile-card-title"
  },
  H = {
    class: "mobile-card-desc"
  },
  K = {
    class: "mobile-card-image"
  },
  N = {
    class: "mobile-card-title"
  },
  P = {
    class: "mobile-card-desc"
  },
  Y = d(i({
    __name: "NewHomeAiAppsBento",
    props: {
      config: {},
      sectionIndex: {}
    },
    emits: ["explore", "openEditor"],
    setup(i, {
      emit: d
    }) {
      const Y = i,
        q = d,
        D = l(),
        G = t((() => s(D.value))),
        J = (e, i, l) => {
          if (void 0 !== i) {
            const e = G.value ? "M00014" : "P00019";
            m(1, {
              code: e,
              moduleOrder: Y.sectionIndex,
              cardOrder: i,
              cardTitle: l
            })
          }
          e ? window.open(e, "_blank") : q("explore")
        };
      return (i, l) => (c(), o("section", f, [a("div", g, [G.value ? (c(), o("div", z, [a("div", A, [a("div", _, n(i.config?.title), 1), a("div", {
        class: "mobile-explore",
        onClick: l[5] || (l[5] = e => J(i.config?.subTTitleUrl))
      }, n(i.config?.subTitle) + " ➔", 1)]), a("div", F, [a("div", {
        class: "mobile-card",
        onClick: l[6] || (l[6] = e => J(i.config?.items?.[0]?.jumpUrl, 0, i.config?.items?.[0]?.title))
      }, [a("div", I, [r(e, {
        image: i.config?.items?.[0]?.coverUrl,
        videoAutoplay: !0,
        class: "w-full h-full object-cover"
      }, null, 8, ["image"])]), a("div", O, n(i.config?.items?.[0]?.title), 1), a("div", M, n(i.config?.items?.[0]?.subTitle), 1)]), a("div", {
        class: "mobile-card",
        onClick: l[7] || (l[7] = e => J(i.config?.items?.[1]?.jumpUrl, 1, i.config?.items?.[1]?.title))
      }, [a("div", B, [r(e, {
        image: i.config?.items?.[1]?.coverUrl,
        videoAutoplay: !0,
        class: "w-full h-full object-cover"
      }, null, 8, ["image"])]), a("div", E, n(i.config?.items?.[1]?.title), 1), a("div", H, n(i.config?.items?.[1]?.subTitle), 1)]), a("div", {
        class: "mobile-card",
        onClick: l[8] || (l[8] = e => J(i.config?.items?.[2]?.jumpUrl, 2, i.config?.items?.[2]?.title))
      }, [a("div", K, [r(e, {
        image: i.config?.items?.[2]?.coverUrl,
        videoAutoplay: !0,
        class: "w-full h-full object-cover"
      }, null, 8, ["image"])]), a("div", N, n(i.config?.items?.[2]?.title), 1), a("div", P, n(i.config?.items?.[2]?.subTitle), 1)])])])) : (c(), o("div", b, [a("div", u, [a("div", p, [a("p", {
        class: "m-0 text-2xl tracking-[-0.01em] whitespace-pre-wrap cursor-pointer",
        onClick: l[0] || (l[0] = e => J(i.config?.titleUrl))
      }, n(i.config?.title), 1)]), a("button", {
        type: "button",
        class: "explore-link text-left text-white",
        onClick: l[1] || (l[1] = e => J(i.config?.subTitleUrl))
      }, n(i.config?.subTitle), 1)]), a("div", {
        class: "bento-cell relative bento-cell--feature flex min-h-[200px] flex-col justify-between border border-white/[0.06] bg-[#080808] p-8 xl:border-0 xl:p-8 cursor-pointer",
        onClick: l[2] || (l[2] = e => J(i.config?.items?.[0]?.jumpUrl, 0, i.config?.items?.[0]?.title))
      }, [a("div", x, [r(e, {
        image: i.config?.items?.[0]?.coverUrl,
        videoAutoplay: !0,
        class: "w-full h-full object-cover"
      }, null, 8, ["image"])]), a("div", v, [a("p", w, n(i.config?.items?.[0]?.title), 1)]), a("p", h, n(i.config?.items?.[0]?.subTitle), 1)]), a("div", {
        class: "relative bento-cell bento-cell--highlight flex min-h-[200px] flex-col justify-between border border-[#CCFF00] border-l-2 bg-[#080808] p-8 xl:p-8 cursor-pointer",
        onClick: l[3] || (l[3] = e => J(i.config?.items?.[1]?.jumpUrl, 1, i.config?.items?.[1]?.title))
      }, [a("div", k, [r(e, {
        image: i.config?.items?.[1]?.coverUrl,
        videoAutoplay: !0,
        class: "w-full h-full object-cover"
      }, null, 8, ["image"])]), a("p", j, n(i.config?.items?.[1]?.title), 1), a("p", y, n(i.config?.items?.[1]?.subTitle), 1)]), a("div", {
        class: "relative bento-cell bento-cell--workflow flex min-h-[200px] flex-col justify-between border border-white/[0.06] bg-[rgba(24,24,27,0.5)] p-8 xl:border-0 xl:p-8 cursor-pointer",
        onClick: l[4] || (l[4] = e => J(i.config?.items?.[2]?.jumpUrl, 2, i.config?.items?.[2]?.title))
      }, [a("div", U, [r(e, {
        image: i.config?.items?.[2]?.coverUrl,
        videoAutoplay: !0,
        class: "w-full h-full object-cover"
      }, null, 8, ["image"])]), a("p", C, n(i.config?.items?.[2]?.title), 1), a("button", T, n(i.config?.items?.[2]?.subTitle), 1)])]))])]))
    }
  }), [
    ["__scopeId", "data-v-156079e3"]
  ]);
export {
  Y as
  default
};
import e from "./DMX_hBxB.js";
import {
  a6 as i,
  c6 as t,
  g as o,
  c7 as l,
  e as a,
  o as s,
  $ as r,
  K as n,
  a0 as c,
  a1 as d,
  a2 as m,
  Y as p,
  M as u,
  O as v
} from "./DqA9KkXm.js";
import "./C_jZYPmh.js";
const g = {
    key: 0,
    class: "new-home-big-budget-effects container-mag"
  },
  b = {
    key: 0,
    class: "flex items-end mb-8"
  },
  f = {
    class: "text-[30px] leading-none text-white tracking-[-0.32px] m-0 font-normal"
  },
  k = {
    class: "grid grid-cols-4 gap-1"
  },
  h = ["onClick"],
  x = {
    class: "absolute bottom-10 left-10 z-10"
  },
  y = {
    class: "text-[24px] leading-none text-white tracking-[-0.32px] m-0 font-normal"
  },
  w = {
    key: 1,
    class: "mobile-effects"
  },
  U = {
    key: 0,
    class: "mobile-header"
  },
  O = {
    class: "mobile-title"
  },
  j = {
    class: "mobile-grid"
  },
  _ = ["onClick"],
  C = {
    class: "mobile-item-image-wrapper"
  },
  I = {
    class: "mobile-item-title-wrapper"
  },
  A = {
    class: "mobile-item-title"
  },
  B = v(i({
    __name: "NewHomeBigBudgetEffects",
    props: {
      config: {},
      sectionIndex: {}
    },
    setup(i) {
      const v = i,
        B = t(),
        M = o((() => l(B.value))),
        V = o((() => v.config?.items ?? [])),
        q = (e, i, t) => {
          if (void 0 !== i) {
            const e = M.value ? "M00012" : "P00020";
            u(1, {
              code: e,
              moduleOrder: v.sectionIndex,
              cardOrder: i,
              cardTitle: t
            })
          }
          e && window.open(e, "_blank")
        };
      return (i, t) => (s(), a("div", null, [M.value ? (s(), a("section", w, [!1 !== i.config?.titleVisible ? (s(), a("div", U, [n("h2", O, c(i.config?.title), 1)])) : r("", !0), n("div", j, [(s(!0), a(d, null, m(V.value.sort(((e, i) => e.itemOrder - i.itemOrder)), ((i, t) => (s(), a("div", {
        key: t,
        class: "mobile-item",
        onClick: e => q(i.jumpUrl, t, i.title)
      }, [n("div", C, [p(e, {
        image: i.coverUrl,
        video: i.videoUrl,
        poster: i.thumbnailUrl,
        videoAutoplay: !0,
        class: "mobile-item-image"
      }, null, 8, ["image", "video", "poster"])]), n("div", I, [n("p", A, c(i.title), 1)])], 8, _)))), 128))])])) : (s(), a("section", g, [!1 !== i.config?.titleVisible ? (s(), a("div", b, [n("h2", f, c(i.config?.title), 1)])) : r("", !0), n("div", k, [(s(!0), a(d, null, m(V.value.sort(((e, i) => e.itemOrder - i.itemOrder)), ((i, o) => (s(), a("div", {
        key: o,
        class: "relative aspect-square border border-white/5 bg-[#18181b] group overflow-hidden cursor-pointer",
        onClick: e => q(i.jumpUrl, o, i.title)
      }, [p(e, {
        image: i.coverUrl,
        video: i.videoUrl,
        poster: i.thumbnailUrl,
        videoAutoplay: !0,
        class: "absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      }, null, 8, ["image", "video", "poster"]), n("div", x, [n("h3", y, c(i.title), 1)]), t[0] || (t[0] = n("div", {
        style: {
          "pointer-events": "none"
        },
        class: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"
      }, null, -1))], 8, h)))), 128))])]))]))
    }
  }), [
    ["__scopeId", "data-v-d3efffa5"]
  ]);
export {
  B as
  default
};
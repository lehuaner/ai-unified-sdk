import e from "./DMX_hBxB.js";
import {
  a6 as a,
  r as l,
  c6 as r,
  g as o,
  c7 as i,
  e as s,
  o as t,
  K as c,
  a1 as n,
  a2 as v,
  Y as u,
  $ as d,
  aq as g,
  a0 as m,
  O as f
} from "./DqA9KkXm.js";
import "./C_jZYPmh.js";
const b = {
    class: "new-home-mixed-media-nav-gallery"
  },
  p = {
    key: 0,
    class: "container-mag"
  },
  y = {
    class: "mb-8 flex gap-4"
  },
  h = ["onClick"],
  k = {
    class: "gallery-grid grid grid-cols-4 gap-1"
  },
  U = ["href", "target"],
  j = {
    key: 1,
    class: "cell-main col-span-2 border border-zinc-800 bg-zinc-900"
  },
  z = ["href", "target"],
  _ = {
    key: 3,
    class: "cell-side bg-zinc-800"
  },
  A = ["href", "target"],
  w = {
    key: 5,
    class: "cell-side border-l border-zinc-700 bg-zinc-800"
  },
  x = {
    key: 1,
    class: "mobile-container"
  },
  C = {
    key: 0,
    class: "mobile-gallery"
  },
  O = ["href", "target"],
  F = f(a({
    __name: "NewHomeMixedMediaNavGallery",
    props: {
      config: {}
    },
    setup(a) {
      const f = a,
        F = l(0),
        N = r(),
        I = o((() => i(N.value))),
        M = o((() => f.config ? Array.isArray(f.config) ? f.config : f.config.config && Array.isArray(f.config.config) ? f.config.config : f.config.tabs && Array.isArray(f.config.tabs) ? f.config.tabs : (console.warn("Invalid config format:", f.config), []) : [])),
        q = o((() => M.value[F.value]?.items.sort(((e, a) => e.itemOrder - a.itemOrder)) || []));
      return (a, l) => (t(), s("section", b, [I.value ? (t(), s("div", x, [M.value[0] && M.value[0].items ? (t(), s("div", C, [(t(!0), s(n, null, v(M.value[0]?.items?.sort(((e, a) => e.itemOrder - a.itemOrder))?.slice(0, 3), ((a, l) => (t(), s("a", {
        key: l,
        href: a.jumpUrl || void 0,
        class: "mobile-item",
        target: a.jumpUrl ? "_blank" : "_self"
      }, [u(e, {
        image: a.coverUrl,
        video: a.videoUrl,
        poster: a.thumbnailUrl,
        videoAutoplay: !0,
        class: "mobile-media"
      }, null, 8, ["image", "video", "poster"])], 8, O)))), 128))])) : d("", !0)])) : (t(), s("div", p, [c("div", y, [(t(!0), s(n, null, v(M.value, ((e, a) => (t(), s("button", {
        key: e.tabCode || a,
        type: "button",
        class: g(["tab-chip text-[12px] font-black uppercase", a === F.value ? "border-[#CCFF00] text-[#CCFF00]" : "border-zinc-800 text-zinc-600"]),
        onClick: e => F.value = a
      }, m(e.tabName), 11, h)))), 128))]), c("div", k, [q.value[0] ? (t(), s("a", {
        key: 0,
        href: q.value[0].jumpUrl || void 0,
        class: "cell-main col-span-2 border border-zinc-800 bg-zinc-900 block overflow-hidden relative group",
        target: q.value[0].jumpUrl ? "_blank" : "_self"
      }, [u(e, {
        image: q.value[0].coverUrl,
        video: q.value[0].videoUrl,
        poster: q.value[0].thumbnailUrl,
        videoAutoplay: !0,
        class: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      }, null, 8, ["image", "video", "poster"])], 8, U)) : (t(), s("div", j)), q.value[1] ? (t(), s("a", {
        key: 2,
        href: q.value[1].jumpUrl || void 0,
        class: "cell-side bg-zinc-800 block overflow-hidden relative group",
        target: q.value[1].jumpUrl ? "_blank" : "_self"
      }, [u(e, {
        image: q.value[1].coverUrl,
        video: q.value[1].videoUrl,
        poster: q.value[1].thumbnailUrl,
        videoAutoplay: !0,
        class: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      }, null, 8, ["image", "video", "poster"])], 8, z)) : (t(), s("div", _)), q.value[2] ? (t(), s("a", {
        key: 4,
        href: q.value[2].jumpUrl || void 0,
        class: "cell-side border-l border-zinc-700 bg-zinc-800 block overflow-hidden relative group",
        target: q.value[2].jumpUrl ? "_blank" : "_self"
      }, [u(e, {
        image: q.value[2].coverUrl,
        video: q.value[2].videoUrl,
        poster: q.value[2].thumbnailUrl,
        videoAutoplay: !0,
        class: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      }, null, 8, ["image", "video", "poster"])], 8, A)) : (t(), s("div", w))])]))]))
    }
  }), [
    ["__scopeId", "data-v-3af34ddf"]
  ]);
export {
  F as
  default
};
import e from "./DMX_hBxB.js";
import {
  a6 as l,
  c6 as a,
  g as i,
  c7 as t,
  e as s,
  o,
  K as r,
  $ as n,
  a0 as c,
  a1 as d,
  a2 as m,
  Y as u,
  M as v,
  O as b
} from "./DqA9KkXm.js";
import "./C_jZYPmh.js";
const f = {
    class: "new-home-inspiration-gallery max-md:mb-0 bg-zinc-950/20"
  },
  p = {
    key: 0,
    class: "container-mag"
  },
  g = {
    class: "mb-12 flex items-end justify-between"
  },
  k = {
    class: "section-title"
  },
  h = ["href"],
  y = {
    key: 1,
    type: "button",
    class: "more-link label-mono underline underline-offset-8"
  },
  U = {
    class: "grid grid-cols-4 gap-1"
  },
  w = {
    class: "aspect-[3/4] overflow-hidden bg-zinc-900 relative"
  },
  x = ["onClick"],
  j = {
    class: "p-6"
  },
  _ = {
    class: "text-base font-black"
  },
  O = {
    key: 1,
    class: "mobile-gallery"
  },
  I = {
    class: "mobile-header"
  },
  T = {
    class: "mobile-title"
  },
  z = ["href"],
  A = {
    key: 1,
    type: "button",
    class: "mobile-more"
  },
  C = {
    class: "mobile-list"
  },
  G = {
    class: "mobile-img-wrap"
  },
  H = {
    class: "mobile-item-title"
  },
  K = ["href"],
  L = b(l({
    __name: "NewHomeInspirationGallery",
    props: {
      config: {},
      ctaLabel: {},
      sectionIndex: {}
    },
    setup(l) {
      const b = l,
        L = a(),
        M = i((() => t(L.value))),
        N = i((() => b.config?.title ?? "")),
        P = i((() => b.config?.btnText ?? "")),
        W = i((() => b.config?.items ? [...b.config.items].sort(((e, l) => (e.itemOrder || 0) - (l.itemOrder || 0))) : []));
      return (l, a) => (o(), s("section", f, [M.value ? (o(), s("div", O, [r("div", I, [r("h2", T, c(N.value), 1), l.config?.btnUrl ? (o(), s("a", {
        key: 0,
        href: l.config.btnUrl,
        target: "_blank",
        class: "mobile-more"
      }, c(P.value) + " ➔ ", 9, z)) : P.value ? (o(), s("button", A, c(P.value) + " ➔ ", 1)) : n("", !0)]), r("div", C, [(o(!0), s(d, null, m(W.value, ((l, a) => (o(), s("div", {
        key: a,
        class: "mobile-item"
      }, [r("div", G, [u(e, {
        image: l.coverUrl,
        video: l.videoUrl,
        poster: l.thumbnailUrl,
        videoAutoplay: !0,
        class: "mobile-img"
      }, null, 8, ["image", "video", "poster"])]), r("div", H, c(l.title), 1), l.jumpUrl ? (o(), s("a", {
        key: 0,
        href: l.jumpUrl,
        target: "_blank",
        class: "mobile-link-overlay"
      }, null, 8, K)) : n("", !0)])))), 128))])])) : (o(), s("div", p, [r("div", g, [r("h2", k, c(N.value), 1), l.config?.btnUrl ? (o(), s("a", {
        key: 0,
        href: l.config.btnUrl,
        target: "_blank",
        class: "more-link label-mono underline underline-offset-8"
      }, c(P.value), 9, h)) : P.value ? (o(), s("button", y, c(P.value), 1)) : n("", !0)]), r("div", U, [(o(!0), s(d, null, m(W.value, ((l, a) => (o(), s("div", {
        key: a,
        class: "sharp-card group p-1"
      }, [r("div", w, [u(e, {
        image: l.coverUrl,
        video: l.videoUrl,
        poster: l.thumbnailUrl,
        videoAutoplay: !0,
        class: "h-full w-full object-cover"
      }, null, 8, ["image", "video", "poster"]), l.buttonText ? (o(), s("div", {
        key: 0,
        class: "jump-button",
        onClick: e => {
          return i = l.buttonUrl, t = a, s = l.title, void 0 !== t && v(1, {
            code: "P00018",
            moduleOrder: b.sectionIndex,
            cardOrder: t,
            cardTitle: s
          }), void(i && (i.startsWith("http") ? window.open(i, "_blank") : window.location.href = i));
          var i, t, s
        }
      }, c(l.buttonText), 9, x)) : n("", !0)]), r("div", j, [r("h4", _, c(l.title), 1)])])))), 128))])]))]))
    }
  }), [
    ["__scopeId", "data-v-3f85253a"]
  ]);
export {
  L as
  default
};
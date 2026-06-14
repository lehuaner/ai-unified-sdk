import e from "./DMX_hBxB.js";
import {
  a6 as r,
  g as t,
  e as l,
  o,
  K as a,
  $ as i,
  a0 as s,
  h as n,
  M as c,
  Y as d,
  a1 as u,
  a2 as m,
  O as g
} from "./DqA9KkXm.js";
import "./C_jZYPmh.js";
const h = {
    class: "new-home-hero-grid"
  },
  b = {
    class: "container-mag"
  },
  v = {
    key: 0,
    class: "section-header mb-8"
  },
  p = {
    class: "section-title text-[64px] leading-none text-[#CCFF00] font-normal"
  },
  f = {
    class: "module-grid"
  },
  U = ["href", "target"],
  x = {
    key: 0,
    class: "hero-btn-overlay"
  },
  j = {
    class: "hero-btn"
  },
  k = ["href", "target", "onClick"],
  T = {
    key: 0,
    class: "grid-btn-overlay"
  },
  y = {
    class: "grid-btn"
  },
  O = g(r({
    __name: "NewHomeHeroGrid",
    props: {
      config: {},
      sectionIndex: {}
    },
    setup(r) {
      const g = r,
        O = t((() => {
          const e = {
            bgUrl: "",
            bgThumbnailUrl: "",
            jumpUrl: "",
            btnText: "",
            btnTextEn: "",
            itemOrder: 1
          };
          if (!g.config) return {
            title: "",
            titleEn: "",
            hero: e,
            items: []
          };
          let r = g.config;
          return g.config.config && (r = g.config.config), {
            title: r.title || "",
            titleEn: r.titleEn || "",
            hero: {
              bgUrl: r.hero?.bgUrl || "",
              bgThumbnailUrl: r.hero?.bgThumbnailUrl || "",
              jumpUrl: r.hero?.jumpUrl || "",
              btnText: r.hero?.btnText || "",
              btnTextEn: r.hero?.btnTextEn || "",
              itemOrder: r.hero?.itemOrder || 1
            },
            items: Array.isArray(r.items) ? [...r.items].sort(((e, r) => (e.itemOrder ?? 0) - (r.itemOrder ?? 0))) : []
          }
        }));
      return (r, t) => (o(), l("section", h, [a("div", b, [O.value.title ? (o(), l("div", v, [a("h2", p, s(O.value.title), 1)])) : i("", !0), a("div", f, [a("a", {
        class: "hero-cell bg-[#18181b] block overflow-hidden relative group",
        href: O.value.hero.jumpUrl || void 0,
        target: O.value.hero.jumpUrl ? "_blank" : "_self",
        onClick: t[0] || (t[0] = e => n(c)(1, {
          code: "P00024",
          moduleOrder: g.sectionIndex,
          cardOrder: 0
        }))
      }, [d(e, {
        image: O.value.hero.bgUrl,
        poster: O.value.hero.bgThumbnailUrl,
        videoAutoplay: !1,
        class: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      }, null, 8, ["image", "poster"]), O.value.hero.btnText ? (o(), l("div", x, [a("span", j, s(O.value.hero.btnText), 1)])) : i("", !0)], 8, U), (o(!0), l(u, null, m(O.value.items, ((r, t) => (o(), l("a", {
        key: t,
        href: r.jumpUrl || void 0,
        target: r.jumpUrl ? "_blank" : "_self",
        class: "grid-cell bg-[#18181b] block overflow-hidden relative group",
        onClick: e => n(c)(1, {
          code: "P00024",
          moduleOrder: g.sectionIndex,
          cardOrder: t + 1
        })
      }, [d(e, {
        image: r.coverUrl,
        poster: r.thumbnailUrl,
        videoAutoplay: !1,
        class: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      }, null, 8, ["image", "poster"]), r.title ? (o(), l("div", T, [a("span", y, s(r.title), 1)])) : i("", !0)], 8, k)))), 128))])])]))
    }
  }), [
    ["__scopeId", "data-v-3a4d1dfe"]
  ]);
export {
  O as
  default
};
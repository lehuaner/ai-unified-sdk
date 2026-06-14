import e from "./DMX_hBxB.js";
import {
  a6 as l,
  g as t,
  e as a,
  o as r,
  K as s,
  $ as i,
  Y as o,
  a0 as n,
  h as c,
  M as d,
  a1 as u,
  a2 as g,
  O as b
} from "./DqA9KkXm.js";
import "./C_jZYPmh.js";
const p = {
    class: "new-home-kling-exclusive"
  },
  v = {
    class: "container-mag"
  },
  f = {
    class: "module-grid grid grid-cols-12 gap-1"
  },
  m = {
    class: "panel-left col-span-4 flex flex-col justify-between bg-[#CCFF00] p-16 relative overflow-hidden"
  },
  x = {
    key: 0,
    class: "absolute inset-0 w-full h-full z-0"
  },
  h = {
    class: "relative z-10"
  },
  k = {
    style: {
      "font-weight": "400"
    },
    class: "title-kling text-7xl uppercase leading-none text-black whitespace-pre-wrap font-weight-[400] break-words"
  },
  U = ["href"],
  w = {
    class: "panel-right col-span-8 grid grid-cols-3 gap-1"
  },
  y = ["href", "target", "onClick"],
  j = b(l({
    __name: "NewHomeKlingExclusive",
    props: {
      config: {},
      sectionIndex: {}
    },
    setup(l) {
      const b = l,
        j = t((() => {
          if (!b.config) return {
            title: "",
            btnText: "",
            btnUrl: "",
            bgUrl: "",
            items: []
          };
          let e = b.config;
          return b.config.config && (e = b.config.config), {
            title: e.title || "",
            btnText: e.btnText || "",
            btnUrl: e.btnUrl || "",
            bgUrl: e.bgUrl || "",
            items: Array.isArray(e.items) && e.items.length > 0 ? e.items : []
          }
        }));
      return (l, t) => (r(), a("section", p, [s("div", v, [s("div", f, [s("div", m, [j.value.bgUrl ? (r(), a("div", x, [o(e, {
        image: j.value.bgUrl,
        video: j.value.bgVideoUrl,
        poster: j.value.bgThumbnailUrl,
        videoAutoplay: !0,
        class: "w-full h-full object-cover"
      }, null, 8, ["image", "video", "poster"])])) : i("", !0), s("div", h, [t[2] || (t[2] = s("span", {
        class: "label-rh mb-6 block text-[12px] uppercase text-black"
      }, " Exclusive On RunningHub ", -1)), s("h2", k, n(j.value.title), 1)]), j.value.btnUrl ? (r(), a("a", {
        key: 1,
        href: j.value.btnUrl,
        target: "_blank",
        style: {
          "font-weight": "400"
        },
        class: "cta-offer relative z-10 bg-black py-5 text-xs uppercase text-white text-center block",
        onClick: t[0] || (t[0] = e => c(d)(1, {
          code: "P00022",
          moduleOrder: b.sectionIndex,
          cardOrder: 0
        }))
      }, n(j.value.btnText), 9, U)) : (r(), a("button", {
        key: 2,
        type: "button",
        class: "cta-offer relative z-10 bg-black py-5 text-xs uppercase text-white",
        onClick: t[1] || (t[1] = e => c(d)(1, {
          code: "P00022",
          moduleOrder: b.sectionIndex,
          cardOrder: 0
        }))
      }, n(j.value.btnText), 1))]), s("div", w, [(r(!0), a(u, null, g(j.value.items, ((l, t) => (r(), a("a", {
        key: t,
        href: l.jumpUrl || void 0,
        target: l.jumpUrl ? "_blank" : "_self",
        class: "cell-tile bg-zinc-900 block overflow-hidden relative group",
        onClick: e => c(d)(1, {
          code: "P00022",
          moduleOrder: b.sectionIndex,
          cardOrder: t + 1
        })
      }, [o(e, {
        image: l.coverUrl,
        video: l.videoUrl,
        poster: l.thumbnailUrl,
        videoAutoplay: !0,
        class: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      }, null, 8, ["image", "video", "poster"])], 8, y)))), 128))])])])]))
    }
  }), [
    ["__scopeId", "data-v-05ed2888"]
  ]);
export {
  j as
  default
};
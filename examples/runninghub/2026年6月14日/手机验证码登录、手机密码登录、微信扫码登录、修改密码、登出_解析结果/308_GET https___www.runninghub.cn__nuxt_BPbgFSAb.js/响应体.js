import e from "./DMX_hBxB.js";
import o from "./D9Rn5Z2S.js";
import {
  a6 as i,
  e as t,
  o as s,
  K as l,
  Y as a,
  a0 as r,
  M as c,
  O as n
} from "./DqA9KkXm.js";
import "./C_jZYPmh.js";
const m = {
    class: "new-home-hero-masonry"
  },
  d = {
    class: "container-mag"
  },
  f = {
    class: "hero-masonry-grid grid grid-cols-12 gap-2"
  },
  g = {
    class: "p-10 absolute bottom-0 left-0 w-full bg-[#18181B]"
  },
  p = {
    class: "mag-heading text-5xl"
  },
  b = {
    class: "text-xs text-zinc-500 mt-4 leading-relaxed max-w-xs"
  },
  u = {
    class: "col-span-3 flex flex-col gap-2 h-full"
  },
  v = {
    class: "absolute inset-0 p-8 flex flex-col justify-end"
  },
  x = {
    class: "text-[12px] font-bold text-[#CCFF00] uppercase mb-2"
  },
  h = {
    class: "text-xl font-black"
  },
  w = {
    class: "h-1/2 card relative border border-[#CCFF00]/30 p-8 flex flex-col justify-center bg-[#CCFF00]/5"
  },
  C = {
    class: "text-4xl font-black text-[#CCFF00] mb-4"
  },
  j = {
    class: "text-[12px] uppercase font-bold text-white tracking-widest mb-6 leading-relaxed"
  },
  U = n(i({
    __name: "NewHomeHeroMasonry",
    props: {
      config: {},
      sectionIndex: {}
    },
    setup(i) {
      const n = (e, o) => {
        void 0 !== o && c(1, {
          code: "P00015",
          cardOrder: o
        }), e && (e.startsWith("http") ? window.open(e, "_blank") : window.location.href = e)
      };
      return (i, c) => (s(), t("section", m, [l("div", d, [l("div", f, [l("div", {
        class: "col-span-4 card relative img-zoom border border-white/5 h-full",
        onClick: c[0] || (c[0] = e => n(i.config.items[0]?.jumpUrl, 0))
      }, [a(e, {
        image: i.config.items[0]?.coverUrl,
        video: i.config.items[0]?.videoUrl,
        poster: i.config.items[0]?.thumbnailUrl,
        videoAutoplay: !0,
        class: "w-full h-full object-cover"
      }, null, 8, ["image", "video", "poster"]), a(o, {
        class: "ai-entity-orb"
      })]), l("div", {
        class: "col-span-5 card relative img-zoom border border-white/5 bg-zinc-900 h-full",
        onClick: c[1] || (c[1] = e => n(i.config.items[1]?.jumpUrl, 1))
      }, [a(e, {
        image: i.config.items[1]?.coverUrl,
        video: i.config.items[1]?.videoUrl,
        poster: i.config.items[1]?.thumbnailUrl,
        videoAutoplay: !0,
        class: "w-full h-[70%] object-cover"
      }, null, 8, ["image", "video", "poster"]), l("div", g, [l("h2", p, r(i.config.items[1]?.title), 1), l("p", b, r(i.config.items[1]?.subTitle), 1)])]), l("div", u, [l("div", {
        class: "h-1/2 card relative img-zoom border border-white/10",
        onClick: c[2] || (c[2] = e => n(i.config.items[2]?.jumpUrl, 2))
      }, [a(e, {
        image: i.config.items[2]?.coverUrl,
        video: i.config.items[2]?.videoUrl,
        poster: i.config.items[2]?.thumbnailUrl,
        videoAutoplay: !0,
        class: "w-full h-full object-cover"
      }, null, 8, ["image", "video", "poster"]), l("div", v, [l("span", x, r(i.config.items[2]?.title), 1), l("h3", h, r(i.config.items[2]?.subTitle), 1)])]), l("div", w, [l("span", C, r(i.config.items[3]?.title), 1), l("p", j, r(i.config.items[3]?.subTitle), 1), l("button", {
        class: "btn-mag border-[#CCFF00] text-[#CCFF00]",
        onClick: c[3] || (c[3] = e => n(i.config.items[3]?.jumpUrl, 3))
      }, r(i.config.items[3]?.buttonText), 1)])])])])]))
    }
  }), [
    ["__scopeId", "data-v-e586ad26"]
  ]);
export {
  U as
  default
};
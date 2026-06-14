import e from "./DMX_hBxB.js";
import {
  a6 as o,
  c6 as t,
  g as i,
  c7 as l,
  e as r,
  o as n,
  K as s,
  Y as a,
  a0 as c,
  M as d,
  O as b
} from "./DqA9KkXm.js";
import "./C_jZYPmh.js";
const f = {
    class: "new-home-community-banner"
  },
  g = {
    key: 0
  },
  u = {
    class: "relative border border-white/10 flex items-center px-20 overflow-hidden group banner-inner"
  },
  v = {
    class: "relative z-10 max-w-2xl"
  },
  m = {
    class: "mag-title text-6xl"
  },
  p = {
    class: "text-zinc-500 text-sm mt-6 mb-10 leading-relaxed"
  },
  x = {
    key: 1
  },
  h = {
    class: "relative h-[70.256vw] border border-[#cf0] border-right-[none] flex overflow-hidden group banner-inner mb-box"
  },
  w = {
    class: "w-[60%] h-full shrink-0 border-r border-[#cf0] relative left-box"
  },
  y = {
    class: "relative z-10 flex-1 h-full p-[4.102vw] flex flex-col justify-between right-box"
  },
  k = {
    class: "text-[#555] text-[2.307vw] font-bold uppercase"
  },
  U = {
    class: "mag-title text-[6.153vw] leading-[1.1] text-[#cf0] mt-[26vw] line-height-[1.1]"
  },
  C = b(o({
    __name: "NewHomeCommunityBanner",
    props: {
      config: {},
      sectionIndex: {}
    },
    setup(o) {
      const b = o,
        C = t(),
        T = i((() => l(C.value))),
        j = (e, o) => {
          if (void 0 !== o) {
            const e = T.value ? "M00013" : "P00021";
            d(1, {
              code: e,
              moduleOrder: b.sectionIndex,
              elementType: o
            })
          }
          e && (e.startsWith("http") ? window.open(e, "_blank") : window.location.href = e)
        };
      return (o, t) => (n(), r("section", f, [T.value ? (n(), r("div", x, [s("div", h, [s("div", w, [a(e, {
        image: o.config?.sideImageUrl,
        video: o.config?.sideVideoUrl,
        poster: o.config?.sideThumbnailUrl,
        videoAutoplay: !0,
        class: "w-full h-full object-cover"
      }, null, 8, ["image", "video", "poster"])]), s("div", y, [s("div", k, c(o.config?.subTitle), 1), s("h2", U, c(o.config?.title), 1), s("div", {
        class: "border border-[#222] p-[2.051vw] mt-auto text-center",
        onClick: t[2] || (t[2] = e => j(o.config?.btnUrl, 1))
      }, c(o.config?.btnText), 1)])])])) : (n(), r("div", g, [t[3] || (t[3] = s("div", {
        class: "line-glow mb-20"
      }, null, -1)), s("div", u, [s("div", {
        class: "absolute cursor-pointer right-0 top-0 w-1/2 h-full group-hover:grayscale-0 transition-all duration-1000",
        onClick: t[0] || (t[0] = e => j(o.config?.sideImageJumpUrl, 2))
      }, [a(e, {
        image: o.config?.sideImageUrl,
        video: o.config?.sideVideoUrl,
        poster: o.config?.sideThumbnailUrl,
        videoAutoplay: !0,
        class: "w-full h-full object-cover"
      }, null, 8, ["image", "video", "poster"])]), s("div", v, [s("h2", m, c(o.config?.title), 1), s("p", p, c(o.config?.subTitle), 1), s("button", {
        type: "button",
        class: "btn-community cursor-pointer border border-zinc-700 bg-white px-6 py-3 text-[12px] font-black uppercase tracking-widest text-black transition hover:border-[#CCFF00] hover:bg-[#CCFF00]",
        onClick: t[1] || (t[1] = e => j(o.config?.btnUrl, 1))
      }, c(o.config?.btnText), 1)])])]))]))
    }
  }), [
    ["__scopeId", "data-v-54db5036"]
  ]);
export {
  C as
  default
};
import {
  a6 as e,
  g as a,
  r as t,
  e as o,
  $ as r,
  o as n,
  a1 as l,
  a2 as s,
  a3 as i,
  K as c,
  X as d,
  aq as u,
  O as f
} from "./DqA9KkXm.js";
const p = {
    key: 0,
    class: "ad-card-stack z-50 size-[220px] fixed right-4 bottom-4"
  },
  g = ["onClick"],
  b = ["src", "alt"],
  h = ["onClick"],
  v = f(e({
    name: "NewHomeAdCard",
    __name: "NewHomeAdCard",
    props: {
      config: {}
    },
    setup(e) {
      const f = e,
        v = a((() => {
          const e = f.config?.items;
          return Array.isArray(e) ? e.map(((e, a) => ({
            id: `ad-card-${a}`,
            image: e.coverUrl,
            alt: `ad-card-${a}`,
            href: e.jumpUrl || ""
          }))) : []
        })),
        m = t(new Set),
        w = a((() => v.value.filter((e => !m.value.has(e.id))))),
        k = [{
          translateY: 0,
          scale: 1
        }, {
          translateY: -25,
          scale: .92
        }];

      function y(e) {
        const a = k[e] ?? k[k.length - 1];
        return {
          opacity: 1,
          transform: `translateY(${a.translateY}px) scale(${a.scale})`,
          zIndex: 100 - e
        }
      }
      return (e, a) => w.value.length > 0 ? (n(), o("div", p, [(n(!0), o(l, null, s(w.value, ((e, t) => (n(), o("div", {
        key: e.id,
        class: "ad-card group size-full absolute right-0 bottom-0 bg-zinc-800 cursor-pointer rounded-2xl overflow-hidden border border-white/10",
        style: i(y(t)),
        onClick: e => function(e) {
          if (0 !== e) return;
          const a = w.value[0];
          a?.href && "undefined" != typeof window && window.open(a.href, "_blank", "noopener,noreferrer")
        }(t)
      }, [c("img", {
        src: e.image,
        alt: e.alt,
        class: "ad-card__img w-full h-full object-cover transition-transform duration-300",
        draggable: "false"
      }, null, 8, b), c("div", {
        class: "absolute top-0 left-0 bg-black size-full pointer-events-none",
        style: i({
          opacity: .1 * t
        })
      }, null, 4), c("div", {
        class: u(["absolute inset-0 w-full h-full transition-opacity duration-300", 0 === t ? "opacity-100" : "opacity-0"])
      }, [0 === t ? (n(), o("button", {
        key: 0,
        type: "button",
        class: "pointer-events-auto cursor-pointer absolute top-2 right-2 size-8 rounded-full transition-colors duration-300 bg-black/30 hover:bg-black/60 flex justify-center items-center z-10 appearance-none border-none outline-none",
        "aria-label": "close",
        onClick: d((e => function(e) {
          const a = w.value[e];
          a && m.value.add(a.id)
        }(t)), ["stop"])
      }, a[0] || (a[0] = [c("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "16",
        height: "16",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        class: "text-white"
      }, [c("path", {
        d: "M18 6l-12 12"
      }), c("path", {
        d: "M6 6l12 12"
      })], -1)]), 8, h)) : r("", !0)], 2)], 12, g)))), 128))])) : r("", !0)
    }
  }), [
    ["__scopeId", "data-v-9ff27766"]
  ]);
export {
  v as
  default
};
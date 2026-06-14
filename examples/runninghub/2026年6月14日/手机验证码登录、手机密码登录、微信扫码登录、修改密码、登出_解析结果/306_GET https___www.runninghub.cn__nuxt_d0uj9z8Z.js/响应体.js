import {
  a6 as t,
  r as e,
  E as a,
  v as s,
  e as n,
  o as c,
  K as l,
  a0 as o,
  M as r,
  O as i
} from "./DqA9KkXm.js";
const p = {
    class: "new-home-marketing-placard"
  },
  x = {
    class: "container-mag"
  },
  d = {
    class: "marketing-placard"
  },
  u = {
    class: "flex flex-wrap items-center gap-10"
  },
  v = {
    class: "flex gap-4 border border-white/5 bg-black/40 p-4"
  },
  b = {
    class: "text-center"
  },
  f = {
    class: "block text-2xl font-black text-[#FF1493]"
  },
  g = {
    class: "text-center"
  },
  k = {
    class: "block text-2xl font-black"
  },
  w = {
    class: "text-center"
  },
  h = {
    class: "block text-2xl font-black"
  },
  m = {
    class: "text-center"
  },
  S = {
    class: "block text-2xl font-black"
  },
  z = {
    class: "text-xl font-black uppercase tracking-tighter"
  },
  M = {
    class: "mt-1 text-[12px] font-bold uppercase tracking-widest text-zinc-500 sub-title"
  },
  I = i(t({
    __name: "NewHomeMarketingPlacard",
    props: {
      config: {},
      sectionIndex: {}
    },
    setup(t) {
      const i = t,
        I = e("00"),
        T = e("00"),
        _ = e("00"),
        F = e("00");
      let y = null;
      const D = () => {
        const t = new Date(i.config.countdownEndTime).getTime() - (new Date).getTime();
        if (t < 0) return I.value = "00", T.value = "00", _.value = "00", F.value = "00", void(y && clearInterval(y));
        const e = Math.floor(t / 864e5),
          a = Math.floor(t % 864e5 / 36e5),
          s = Math.floor(t % 36e5 / 6e4),
          n = Math.floor(t % 6e4 / 1e3);
        I.value = e.toString().padStart(2, "0"), T.value = a.toString().padStart(2, "0"), _.value = s.toString().padStart(2, "0"), F.value = n.toString().padStart(2, "0")
      };
      return a((() => {
        D(), y = window.setInterval(D, 1e3)
      })), s((() => {
        y && clearInterval(y)
      })), (t, e) => (c(), n("section", p, [l("div", x, [e[8] || (e[8] = l("div", {
        class: "divider mb-[10px]"
      }, null, -1)), l("div", d, [l("div", u, [l("div", v, [l("div", b, [l("span", f, o(I.value), 1), e[1] || (e[1] = l("span", {
        class: "text-[12px] uppercase text-zinc-500"
      }, "Days", -1))]), e[5] || (e[5] = l("div", {
        class: "text-center font-bold text-zinc-700"
      }, ":", -1)), l("div", g, [l("span", k, o(T.value), 1), e[2] || (e[2] = l("span", {
        class: "text-[12px] uppercase text-zinc-500"
      }, "Hrs", -1))]), e[6] || (e[6] = l("div", {
        class: "text-center font-bold text-zinc-700"
      }, ":", -1)), l("div", w, [l("span", h, o(_.value), 1), e[3] || (e[3] = l("span", {
        class: "text-[12px] uppercase text-zinc-500"
      }, "Min", -1))]), e[7] || (e[7] = l("div", {
        class: "text-center font-bold text-zinc-700"
      }, ":", -1)), l("div", m, [l("span", S, o(F.value), 1), e[4] || (e[4] = l("span", {
        class: "text-[12px] uppercase text-zinc-500"
      }, "Sec", -1))])]), l("div", null, [l("h2", z, o(t.config.title), 1), l("p", M, o(t.config.subTitle), 1)])]), l("button", {
        type: "button",
        class: "bg-[#FF1493] px-8 py-3 text-[12px] font-black uppercase tracking-widest text-white shadow-lg shadow-pink-500/20 transition border-none outline-none cursor-pointer",
        onClick: e[0] || (e[0] = e => {
          return a = t.config.btnUrl, r(1, {
            code: "P00016"
          }), void(a && (a.startsWith("http") ? window.open(a, "_blank") : window.location.href = a));
          var a
        })
      }, o(t.config.btnText), 1)])])]))
    }
  }), [
    ["__scopeId", "data-v-9b90f74c"]
  ]);
export {
  I as
  default
};
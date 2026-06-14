import {
  a6 as e,
  r,
  g as a,
  s as n,
  l as o,
  c6 as t,
  c7 as s,
  e as l,
  $ as i,
  o as p,
  V as u,
  h as b,
  Z as c,
  a1 as d,
  a2 as h,
  K as m,
  Y as w,
  X as k,
  a0 as g,
  M as v,
  O as f
} from "./DqA9KkXm.js";
import {
  S as j,
  a as C
} from "./DCS5oDLx.js";
import {
  P as y
} from "./By2SAVhb.js";
import {
  A as M
} from "./C6Nuxa5X.js"; /* empty css        */
import x from "./DMX_hBxB.js";
import {
  g as _
} from "./CEJW-k5n.js";
import "./BCYU-l_c.js";
import "./C_jZYPmh.js";
const U = {
    key: 0,
    class: "hero-carousel-wrap"
  },
  B = ["onClick"],
  L = ["onClick"],
  H = {
    class: "hero-banner-btn-text"
  },
  T = {
    class: "hero-banner-btn-text"
  },
  I = f(e({
    __name: "HeroBannerCarousel",
    props: {
      banners: {},
      autoplayInterval: {
        default: 5e3
      },
      reportCode: {
        default: ""
      },
      reportCodeMobile: {
        default: ""
      },
      linkTarget: {
        default: "_blank"
      }
    },
    emits: ["bannerClick"],
    setup(e, {
      emit: f
    }) {
      const I = e,
        E = f,
        O = [M, y],
        S = r(null),
        V = a((() => S.value)),
        A = n(null),
        K = o(),
        $ = t(),
        z = a((() => s($.value))),
        P = e => {
          A.value = e
        },
        R = e => {
          return (r = e.imageUrl) && /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(r) ? _(e.imageUrl) : "";
          var r
        },
        W = e => ((K.value ? e.buttonTextEn : e.buttonText) || "").toString().trim(),
        X = e => "yes" === e.jumpEnabled && !!W(e),
        Y = e => {
          e && (e.startsWith("http") ? window.open(e, I.linkTarget) : window.location.href = e)
        },
        Z = (e, r) => {
          const a = z.value ? I.reportCodeMobile : I.reportCode;
          a && v(1, {
            code: a
          }), Y(e.jumpUrl), E("bannerClick", e, r)
        };
      return (e, r) => e.banners.length ? (p(), l("div", U, [e.banners.length > 1 ? (p(), u(b(j), {
        key: 0,
        modules: O,
        autoplay: {
          delay: e.autoplayInterval,
          disableOnInteraction: !1,
          pauseOnMouseEnter: !0
        },
        pagination: !z.value && {
          el: V.value,
          clickable: !0
        },
        loop: !0,
        class: "hero-carousel-swiper",
        onSwiper: P
      }, {
        default: c((() => [(p(!0), l(d, null, h(e.banners, ((e, a) => (p(), u(b(C), {
          key: a
        }, {
          default: c((() => [m("section", {
            class: "hero-banner",
            onClick: r => Z(e, a)
          }, [w(x, {
            image: e.imageUrl,
            poster: R(e),
            alt: "",
            class: "hero-banner-image"
          }, null, 8, ["image", "poster"]), X(e) ? (p(), l("button", {
            key: 0,
            class: "hero-banner-btn",
            type: "button",
            onClick: k((r => Y(e.jumpUrl)), ["stop"])
          }, [m("span", H, g(W(e)), 1), r[2] || (r[2] = m("svg", {
            class: "hero-banner-btn-arrow hero-banner-btn-arrow--pc",
            viewBox: "0 0 12 12",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            "aria-hidden": "true"
          }, [m("path", {
            d: "M3.5 8.5L8.5 3.5M8.5 3.5H4M8.5 3.5V8",
            stroke: "currentColor",
            "stroke-width": "1.2",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          })], -1)), r[3] || (r[3] = m("svg", {
            class: "hero-banner-btn-arrow hero-banner-btn-arrow--mobile",
            viewBox: "0 0 20 20",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            "aria-hidden": "true"
          }, [m("path", {
            d: "M4.5 10H15.5M11.5 6L15.5 10L11.5 14",
            stroke: "currentColor",
            "stroke-width": "1.2",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          })], -1))], 8, L)) : i("", !0)], 8, B)])),
          _: 2
        }, 1024)))), 128))])),
        _: 1
      }, 8, ["autoplay", "pagination"])) : (p(), l("section", {
        key: 1,
        class: "hero-banner",
        onClick: r[1] || (r[1] = r => Z(e.banners[0], 0))
      }, [w(x, {
        image: e.banners[0].imageUrl,
        poster: R(e.banners[0]),
        alt: "",
        class: "hero-banner-image"
      }, null, 8, ["image", "poster"]), X(e.banners[0]) ? (p(), l("button", {
        key: 0,
        class: "hero-banner-btn",
        type: "button",
        onClick: r[0] || (r[0] = k((r => Y(e.banners[0].jumpUrl)), ["stop"]))
      }, [m("span", T, g(W(e.banners[0])), 1), r[4] || (r[4] = m("svg", {
        class: "hero-banner-btn-arrow hero-banner-btn-arrow--pc",
        viewBox: "0 0 12 12",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        "aria-hidden": "true"
      }, [m("path", {
        d: "M3.5 8.5L8.5 3.5M8.5 3.5H4M8.5 3.5V8",
        stroke: "currentColor",
        "stroke-width": "1.2",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      })], -1)), r[5] || (r[5] = m("svg", {
        class: "hero-banner-btn-arrow hero-banner-btn-arrow--mobile",
        viewBox: "0 0 20 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        "aria-hidden": "true"
      }, [m("path", {
        d: "M4.5 10H15.5M11.5 6L15.5 10L11.5 14",
        stroke: "currentColor",
        "stroke-width": "1.2",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      })], -1))])) : i("", !0)])), e.banners.length > 1 && !z.value ? (p(), l("div", {
        key: 2,
        ref_key: "paginationRef",
        ref: S,
        class: "hero-carousel-pagination"
      }, null, 512)) : i("", !0)])) : i("", !0)
    }
  }), [
    ["__scopeId", "data-v-844eb393"]
  ]);
export {
  I as
  default
};
import {
  a6 as e,
  dn as a,
  g as t,
  r as o,
  E as l,
  I as s,
  e as i,
  o as n,
  ca as r,
  h as u,
  K as v,
  aF as d,
  $ as p,
  c3 as c,
  a3 as m,
  aq as y,
  O as g
} from "./DqA9KkXm.js";
import {
  registerVideoAutoplayListeners as f
} from "./C_jZYPmh.js";
const h = ["src"],
  A = ["src", "poster", "preload", "autoplay"],
  b = ["src"],
  w = g(e({
    inheritAttrs: !1,
    __name: "HoverMedia",
    props: {
      image: {},
      video: {},
      poster: {},
      videoAutoplay: {
        type: Boolean,
        default: !1
      }
    },
    setup(e) {
      const g = e,
        w = a(),
        _ = t((() => !!g.video || !!g.image && /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(g.image))),
        I = t((() => g.video ? g.video : g.image && /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(g.image) ? g.image : "")),
        k = t((() => g.poster ? g.poster : g.image && !/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(g.image) ? g.image : "")),
        P = (() => {
          let e = "";
          return e = navigator?.userAgent || "", /MQQBrowser/i.test(e) || /QQ/i.test(e) && /Android|iPhone|iPad|iPod/i.test(e)
        })(),
        x = o(null),
        E = o(null),
        L = o(!1),
        M = o(!1),
        Q = o(!1);
      let $ = null,
        O = null,
        R = !1,
        j = !1;
      const z = o("none");
      let B = null;
      const S = t((() => !!k.value && (!L.value && ((!g.videoAutoplay || !M.value) && (P && g.videoAutoplay, !0))))),
        q = () => {
          M.value = !0
        },
        C = () => {
          M.value = !1
        },
        F = () => {
          Q.value = !0
        },
        H = () => {
          const e = x.value;
          if (!e) return;
          if (P && g.videoAutoplay) return;
          e.muted = !0, e.defaultMuted = !0, e.playsInline = !0;
          const a = e.play();
          a && "function" == typeof a.then && a.then((() => {
            j = !1
          })).catch((() => {
            j = !0
          }))
        },
        K = () => {
          !g.videoAutoplay || P || !R && O || H()
        },
        T = () => {
          const e = x.value;
          if (e && Q.value && e.readyState >= 1) try {
            e.currentTime = 0
          } catch (a) {}
        },
        D = () => {
          L.value = !0, T(), H()
        },
        G = () => {
          L.value = !1;
          const e = x.value;
          e && (e.pause(), T())
        },
        J = () => {
          "visible" === document.visibilityState && g.videoAutoplay && !P && R && H()
        },
        N = () => {
          const e = x.value;
          e && g.videoAutoplay && (P || !R && O || (j || e.paused) && H())
        };
      return l((() => {
        const e = x.value;
        e && (e.muted = !0, e.defaultMuted = !0, e.playsInline = !0, e.controls = !1, e.removeAttribute("controls"), P && g.videoAutoplay || ($ = e.closest(".hover-glow") || e.closest(".card") || E.value, $ && !g.videoAutoplay && (z.value = "metadata", $.addEventListener("mouseenter", D), $.addEventListener("mouseleave", G)), g.videoAutoplay && ("undefined" != typeof IntersectionObserver ? (O = new IntersectionObserver((a => {
          a.forEach((a => {
            R = a.isIntersecting, a.isIntersecting ? (z.value = "auto", H()) : e.pause()
          }))
        }), {
          threshold: .1
        }), O.observe(e)) : (R = !0, H()), B = f(J, N))))
      })), s((() => {
        $ && !g.videoAutoplay && ($.removeEventListener("mouseenter", D), $.removeEventListener("mouseleave", G)), O && (O.disconnect(), O = null), B && (B(), B = null)
      })), (e, a) => _.value ? (n(), i("div", {
        key: 1,
        ref_key: "wrapperRef",
        ref: E,
        class: "hover-media"
      }, [v("video", r({
        ref_key: "videoRef",
        ref: x,
        class: "hover-media__video",
        src: I.value,
        poster: k.value,
        muted: "",
        playsinline: "",
        "webkit-playsinline": "",
        "x5-playsinline": "",
        "x5-video-player-type": "h5-page",
        "x5-video-player-fullscreen": "false",
        "x5-video-orientation": "portraint",
        "t7-video-player-type": "inline",
        "x-webkit-airplay": "allow",
        loop: "",
        preload: u(P) ? "metadata" : z.value,
        disableRemotePlayback: "",
        disablePictureInPicture: "",
        autoplay: e.videoAutoplay && !u(P)
      }, u(w), {
        onLoadedmetadata: F,
        onCanplay: K,
        onPlay: q,
        onPause: C
      }), null, 16, A), k.value ? d((n(), i("img", {
        key: 0,
        class: y([u(w).class, "hover-media__poster"]),
        style: m(u(w).style),
        src: k.value,
        loading: "lazy",
        alt: "",
        "aria-hidden": "true"
      }, null, 14, b)), [
        [c, S.value]
      ]) : p("", !0)], 512)) : (n(), i("img", r({
        key: 0,
        loading: "lazy"
      }, u(w), {
        src: e.image
      }), null, 16, h))
    }
  }), [
    ["__scopeId", "data-v-15341b45"]
  ]);
export {
  w as
  default
};
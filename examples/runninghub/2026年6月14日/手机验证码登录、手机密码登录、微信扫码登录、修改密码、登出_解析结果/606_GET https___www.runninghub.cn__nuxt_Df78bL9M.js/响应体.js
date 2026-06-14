import {
  e,
  o as t,
  K as n,
  a6 as l,
  Q as a,
  r as u,
  g as o,
  E as r,
  D as i,
  eo as s,
  v as c,
  j as d,
  Y as v,
  h as m,
  aq as p,
  O as f
} from "./DqA9KkXm.js";
const h = {
  width: "24",
  height: "24",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
};
const E = {
    render: function(l, a) {
      return t(), e("svg", h, a[0] || (a[0] = [n("path", {
        d: "M12 22C17.5229 22 22 17.5229 22 12C22 6.47715 17.5229 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5229 6.47715 22 12 22Z",
        fill: "black",
        "fill-opacity": "0.3"
      }, null, -1), n("path", {
        d: "M12 1.5C17.799 1.5 22.5 6.20101 22.5 12C22.5 17.799 17.799 22.5 12 22.5C6.20101 22.5 1.5 17.799 1.5 12C1.5 6.20101 6.20101 1.5 12 1.5Z",
        stroke: "white",
        "stroke-opacity": "0.29",
        "stroke-linejoin": "round"
      }, null, -1), n("path", {
        opacity: "0.9",
        d: "M10 12V8.5359L13 10.268L16 12L13 13.7321L10 15.4641V12Z",
        fill: "#D8D8D8",
        stroke: "#D8D8D8",
        "stroke-width": "1.5",
        "stroke-linejoin": "round"
      }, null, -1)]))
    }
  },
  L = ["src", "poster", "muted", "aria-label"],
  b = {
    class: "result-video-icon"
  },
  g = "qc-inline-video-reset-audio",
  k = f(l({
    __name: "QCResultInlineVideo",
    props: {
      src: {},
      poster: {
        default: ""
      },
      ariaLabel: {
        default: ""
      },
      chromeDisabled: {
        type: Boolean,
        default: !1
      }
    },
    emits: ["download"],
    setup(l, {
      emit: f
    }) {
      const h = l,
        {
          t: k
        } = a(),
        y = u(null),
        w = u(null);
      u(null);
      const C = u(null),
        D = u(!1),
        M = u(!0),
        q = u(0),
        P = u(0),
        V = u(!1),
        _ = u(0),
        F = u(!1),
        I = u("main"),
        R = u(!1),
        j = u(!1),
        x = u(1);
      o((() => "undefined" != typeof document && "undefined" != typeof HTMLVideoElement && (!1 !== document.pictureInPictureEnabled && "function" == typeof HTMLVideoElement.prototype.requestPictureInPicture)));
      const T = e => {
        if (!Number.isFinite(e) || e < 0) return "0:00";
        const t = Math.floor(e / 60),
          n = Math.floor(e % 60);
        return `${t}:${String(n).padStart(2,"0")}`
      };
      o((() => {
        const e = q.value;
        if (!e || !Number.isFinite(e)) return 0;
        const t = V.value ? _.value : P.value;
        return Math.min(100, Math.max(0, t / e * 100))
      })), o((() => T(V.value ? _.value : P.value))), o((() => T(q.value)));
      const z = () => {
          const e = y.value;
          e && !V.value && (P.value = e.currentTime)
        },
        S = () => {
          const e = y.value;
          e && (q.value = e.duration || 0, x.value = e.playbackRate)
        },
        Z = () => {
          const e = w.value;
          e && (R.value = (() => {
            const e = document;
            return document.fullscreenElement ?? e.webkitFullscreenElement ?? e.mozFullScreenElement ?? e.msFullscreenElement ?? null
          })() === e)
        },
        B = () => {
          j.value = document.pictureInPictureElement === y.value
        };
      let H;
      const N = () => {
        M.value = !0;
        const e = y.value;
        e && (e.muted = !0)
      };
      return r((() => {
        i((() => {
          w.value?.addEventListener(g, N)
        })), document.addEventListener("fullscreenchange", Z), document.addEventListener("webkitfullscreenchange", Z), document.addEventListener("mozfullscreenchange", Z), document.addEventListener("enterpictureinpicture", B), document.addEventListener("leavepictureinpicture", B), H = s(C, (() => {
          F.value = !1
        }))
      })), c((() => {
        w.value?.removeEventListener(g, N), document.removeEventListener("fullscreenchange", Z), document.removeEventListener("webkitfullscreenchange", Z), document.removeEventListener("mozfullscreenchange", Z), document.removeEventListener("enterpictureinpicture", B), document.removeEventListener("leavepictureinpicture", B), H?.()
      })), d((() => h.src), (() => {
        q.value = 0, P.value = 0, F.value = !1, I.value = "main"
      })), d(F, (e => {
        e || (I.value = "main")
      })), d(M, (e => {
        const t = y.value;
        t && (t.muted = e)
      })), (l, a) => (t(), e("div", {
        ref_key: "rootRef",
        ref: w,
        class: p(["qc-result-inline-video-root", {
          "qc-result-inline-video-root--chrome-disabled": l.chromeDisabled,
          "qc-result-inline-video-root--menu-open": F.value
        }])
      }, [n("video", {
        ref_key: "videoRef",
        ref: y,
        class: "qc-result-video-inline result-img",
        src: l.src,
        poster: l.poster,
        muted: M.value,
        playsinline: "",
        "webkit-playsinline": "",
        loop: "",
        preload: "none",
        draggable: "false",
        "aria-label": l.ariaLabel,
        onTimeupdate: z,
        onLoadedmetadata: S,
        onPlay: a[0] || (a[0] = e => D.value = !0),
        onPause: a[1] || (a[1] = e => D.value = !1)
      }, null, 40, L), n("div", b, [v(m(E), {
        class: "ResultVideo"
      })])], 2))
    }
  }), [
    ["__scopeId", "data-v-e29699a4"]
  ]);
export {
  k as
  default
};
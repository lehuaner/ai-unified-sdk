import {
  a6 as e,
  r as a,
  g as s,
  E as l,
  v as r,
  e as u,
  o as c,
  K as o,
  aq as t,
  c7 as v,
  O as i
} from "./DqA9KkXm.js";
const n = ["src"],
  p = ["src"],
  d = ["src"],
  m = i(e({
    __name: "VideoWan2",
    props: {
      src: {},
      currentIsMobile: {
        type: Boolean,
        default: !1
      }
    },
    setup(e) {
      const i = e,
        m = a(null),
        f = a(!1),
        y = s((() => i.src.toLowerCase().includes(".webp"))),
        g = s((() => i.src.includes("?") ? y.value ? i.src.replace("?", "?imageMogr2/format/jpg/quality/90&") : i.src.replace("?", "?ci-process=snapshot&time=0&format=jpg&") : y.value ? i.src + "?imageMogr2/format/jpg/quality/90" : i.src + "?ci-process=snapshot&time=0&format=jpg")),
        h = () => {
          m.value?.play?.().then((() => {
            f.value = !0
          })).catch((() => {
            m.value && (m.value.muted = !0, m.value?.play?.().then((() => {
              f.value = !0
            })).catch((() => {
              console.error("视频无声播放失败")
            })))
          }))
        },
        M = () => {
          if (!v() && !i.currentIsMobile)
            if (y.value) f.value = !0;
            else if (m.value) {
            m.value.readyState >= 2 ? h() : m.value.addEventListener("canplay", h, {
              once: !0
            })
          }
        },
        b = () => {
          v() || i.currentIsMobile || (y.value ? f.value = !1 : m.value && (m.value.removeEventListener("canplay", h), f.value = !1, m.value?.pause?.(), m.value.currentTime = 0))
        },
        I = () => {
          M()
        },
        j = () => {
          b()
        };
      return l((() => {
        if (y.value) {
          (new Image).src = i.src
        }
        i.currentIsMobile && (y.value ? f.value = !0 : M())
      })), r((() => {
        m.value && b()
      })), (e, a) => (c(), u("div", {
        class: "video-wan2-wrapper",
        onMouseenter: I,
        onMouseleave: j
      }, [o("img", {
        src: g.value,
        class: t(["video-poster", {
          "is-hidden": f.value
        }]),
        alt: ""
      }, null, 10, n), y.value ? (c(), u("img", {
        key: 0,
        src: i.src,
        class: t(["video-player", {
          "is-hidden": !f.value
        }]),
        alt: ""
      }, null, 10, p)) : (c(), u("video", {
        key: 1,
        src: i.src,
        ref_key: "videoRef",
        ref: m,
        loop: "",
        muted: "",
        class: t(["video-player", {
          "is-hidden": !f.value
        }])
      }, null, 10, d))], 32))
    }
  }), [
    ["__scopeId", "data-v-ab2137ef"]
  ]);
export {
  m as
  default
};
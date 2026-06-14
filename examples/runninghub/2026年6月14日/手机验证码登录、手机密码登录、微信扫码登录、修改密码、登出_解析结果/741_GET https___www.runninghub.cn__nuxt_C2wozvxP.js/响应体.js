import {
  a6 as e,
  Q as a,
  g as i,
  r as t,
  j as l,
  e as r,
  $ as n,
  o as s,
  K as o,
  h as u,
  X as c,
  a0 as d,
  a3 as v,
  Y as p,
  aq as h,
  O as m
} from "./DqA9KkXm.js";
import {
  c as _,
  g as k
} from "./CeukYlQO.js";
import {
  Q as w
} from "./DaltRMwt.js";
import {
  Q as f,
  a as b
} from "./Dt5TtATH.js";
import {
  Q as g
} from "./B53tirbG.js";
const q = "data:image/svg+xml,%3csvg width='18' height='18' viewBox='0 0 18 18' fill='none' xmlns='http://www.w3.org/2000/svg'%3e %3cpath d='M10.625 13.5L6.125 9L10.625 4.5' stroke='%239DA2A8' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3e %3c/svg%3e",
  y = {
    key: 0,
    class: "qch5-media-preview",
    role: "dialog",
    "aria-modal": "true"
  },
  C = {
    class: "qch5-media-preview__header"
  },
  M = ["aria-label"],
  x = ["src"],
  Q = {
    class: "qch5-media-preview__stage"
  },
  S = {
    key: 0,
    class: "qch5-media-preview__video-wrap"
  },
  j = ["src", "poster", "muted"],
  L = {
    class: "qch5-media-preview__video-meta"
  },
  R = {
    class: "qch5-media-preview__video-meta-left"
  },
  T = ["aria-label"],
  A = {
    key: 0,
    class: "qch5-media-preview__video-btn-icon",
    viewBox: "0 0 10 10",
    fill: "none",
    "aria-hidden": "true"
  },
  B = {
    key: 1,
    class: "qch5-media-preview__video-btn-icon",
    viewBox: "0 0 10 10",
    fill: "none",
    "aria-hidden": "true"
  },
  P = {
    class: "qch5-media-preview__video-time"
  },
  D = ["aria-label"],
  $ = {
    key: 0,
    class: "qch5-media-preview__video-btn-icon",
    viewBox: "0 0 16 16",
    fill: "none",
    "aria-hidden": "true"
  },
  V = {
    key: 1,
    class: "qch5-media-preview__video-btn-icon",
    viewBox: "0 0 16 16",
    fill: "none",
    "aria-hidden": "true"
  },
  I = ["src", "alt"],
  O = {
    key: 2,
    class: "qch5-media-preview__empty"
  },
  Z = {
    class: "qch5-media-preview__actions"
  },
  E = ["aria-label"],
  F = {
    class: "qch5-media-preview__action-icon",
    "aria-hidden": "true"
  },
  K = ["aria-label"],
  N = {
    class: "qch5-media-preview__action-icon",
    "aria-hidden": "true"
  },
  U = ["disabled", "aria-label"],
  X = {
    class: "qch5-media-preview__action-icon",
    "aria-hidden": "true"
  },
  z = ["aria-label"],
  H = {
    class: "qch5-media-preview__action-icon",
    "aria-hidden": "true"
  },
  Y = m(e({
    __name: "QCH5MediaPreview",
    props: {
      task: {}
    },
    emits: ["close", "use-as-reference", "download", "publish", "delete"],
    setup(e, {
      emit: m
    }) {
      const Y = e,
        G = m,
        {
          t: J
        } = a(),
        W = i((() => Y.task?._source ?? Y.task)),
        ee = i((() => {
          const e = W.value?.results;
          return Array.isArray(e) && e.length ? e[0] : null
        })),
        ae = i((() => {
          if ("video" === Y.task?.previewKind) return "video";
          const e = ee.value;
          return String(e?.outputType || e?.outputTypeRaw || "").toLowerCase().includes("video") ? "video" : "image"
        })),
        ie = i((() => {
          const e = ee.value,
            a = e ? _(e) : "";
          if (a) return String(a);
          return String(e?.url || e?.fileUrl || Y.task?.previewUrl || "").trim()
        })),
        te = i((() => {
          const e = ie.value;
          return e ? k(e, {
            thumbnail: "720x",
            quality: 60,
            videoSnapshot: !0
          }) : ""
        })),
        le = t(null),
        re = t(null),
        ne = t(!1),
        se = t(!1),
        oe = t(0),
        ue = t(0),
        ce = i((() => ue.value ? Math.max(0, Math.min(100, oe.value / ue.value * 100)) : 0));

      function de(e) {
        (!Number.isFinite(e) || e < 0) && (e = 0);
        const a = Math.floor(e),
          i = Math.floor(a / 60),
          t = a % 60;
        return `${String(i).padStart(2,"0")}:${String(t).padStart(2,"0")}`
      }
      const ve = i((() => de(oe.value))),
        pe = i((() => de(ue.value)));

      function he() {
        const e = le.value;
        e && (ue.value = Number.isFinite(e.duration) ? e.duration : 0)
      }

      function me() {
        const e = le.value;
        e && (oe.value = e.currentTime || 0)
      }

      function _e() {
        const e = le.value;
        e && (e.paused ? e.play() : e.pause())
      }

      function ke() {
        se.value = !se.value;
        const e = le.value;
        e && (e.muted = se.value)
      }

      function we(e) {
        const a = re.value,
          i = le.value;
        if (!a || !i || !ue.value) return;
        const t = a.getBoundingClientRect(),
          l = Math.max(0, Math.min(1, (e.clientX - t.left) / t.width));
        i.currentTime = l * ue.value, oe.value = i.currentTime
      }
      l((() => Y.task?.taskId), (() => {
        ne.value = !1, oe.value = 0, ue.value = 0
      }));
      const fe = i((() => {
        if (!Y.task || "completed" !== Y.task.status) return !1;
        const e = ee.value;
        return !!String(e?.outputId ?? e?.id ?? "").trim()
      }));

      function be() {
        Y.task && G("use-as-reference", Y.task)
      }

      function ge() {
        Y.task && G("download", Y.task)
      }

      function qe() {
        Y.task && fe.value && G("publish", Y.task)
      }

      function ye() {
        Y.task && G("delete", Y.task)
      }
      return (e, a) => e.task ? (s(), r("div", y, [o("header", C, [o("button", {
        type: "button",
        class: "qch5-media-preview__back",
        "aria-label": u(J)("Return"),
        onClick: a[0] || (a[0] = e => G("close"))
      }, [o("img", {
        src: u(q),
        alt: ""
      }, null, 8, x)], 8, M)]), o("section", Q, ["video" === ae.value && ie.value ? (s(), r("div", S, [o("video", {
        ref_key: "videoRef",
        ref: le,
        class: "qch5-media-preview__video",
        src: ie.value,
        poster: te.value,
        playsinline: "",
        preload: "auto",
        muted: se.value,
        onLoadedmetadata: he,
        onTimeupdate: me,
        onPlay: a[1] || (a[1] = e => ne.value = !0),
        onPause: a[2] || (a[2] = e => ne.value = !1),
        onEnded: a[3] || (a[3] = e => ne.value = !1),
        onClick: c(_e, ["stop"])
      }, null, 40, j), o("div", {
        class: "qch5-media-preview__video-bar",
        onClick: a[4] || (a[4] = c((() => {}), ["stop"]))
      }, [o("div", L, [o("div", R, [o("button", {
        type: "button",
        class: "qch5-media-preview__video-btn",
        "aria-label": ne.value ? "暂停" : "播放",
        onClick: _e
      }, [ne.value ? (s(), r("svg", B, a[7] || (a[7] = [o("rect", {
        x: "1.5",
        y: "1",
        width: "2.5",
        height: "8",
        rx: "0.5",
        fill: "currentColor"
      }, null, -1), o("rect", {
        x: "6",
        y: "1",
        width: "2.5",
        height: "8",
        rx: "0.5",
        fill: "currentColor"
      }, null, -1)]))) : (s(), r("svg", A, a[6] || (a[6] = [o("path", {
        d: "M8.76 5.83 4.22 8.87a1 1 0 0 1-1.55-.83V1.96a1 1 0 0 1 1.55-.83l4.54 3.04a1 1 0 0 1 0 1.66Z",
        fill: "currentColor"
      }, null, -1)])))], 8, T), o("span", P, d(ve.value) + " / " + d(pe.value), 1)]), o("button", {
        type: "button",
        class: "qch5-media-preview__video-btn",
        "aria-label": se.value ? "取消静音" : "静音",
        onClick: ke
      }, [se.value ? (s(), r("svg", V, a[9] || (a[9] = [o("path", {
        d: "M3.5 6h2L8.5 3.5v9L5.5 10h-2A.5.5 0 0 1 3 9.5v-3a.5.5 0 0 1 .5-.5Z",
        fill: "currentColor"
      }, null, -1), o("path", {
        d: "M11 6l3 4M14 6l-3 4",
        stroke: "currentColor",
        "stroke-width": "1.1",
        "stroke-linecap": "round"
      }, null, -1)]))) : (s(), r("svg", $, a[8] || (a[8] = [o("path", {
        d: "M3.5 6h2L8.5 3.5v9L5.5 10h-2A.5.5 0 0 1 3 9.5v-3a.5.5 0 0 1 .5-.5Z",
        fill: "currentColor"
      }, null, -1), o("path", {
        d: "M11 5.5a3 3 0 0 1 0 5M12.6 3.6a5 5 0 0 1 0 8.8",
        stroke: "currentColor",
        "stroke-width": "1.1",
        "stroke-linecap": "round"
      }, null, -1)])))], 8, D)]), o("div", {
        ref_key: "trackRef",
        ref: re,
        class: "qch5-media-preview__video-track",
        onClick: we
      }, [o("div", {
        class: "qch5-media-preview__video-progress",
        style: v({
          width: `${ce.value}%`
        })
      }, null, 4)], 512)])])) : ie.value ? (s(), r("img", {
        key: 1,
        class: "qch5-media-preview__image",
        src: ie.value,
        alt: u(J)("QuickCreate.QuickCreate"),
        onClick: a[5] || (a[5] = c((() => {}), ["stop"]))
      }, null, 8, I)) : (s(), r("div", O, d(u(J)("QuickCreate.DefaultError")), 1))]), o("footer", Z, [o("button", {
        type: "button",
        class: "qch5-media-preview__action",
        "aria-label": u(J)("QuickCreateV2.Reference"),
        onClick: be
      }, [o("span", F, [p(u(w))]), o("span", null, d(u(J)("QuickCreateV2.Reference")), 1)], 8, E), o("button", {
        type: "button",
        class: "qch5-media-preview__action",
        "aria-label": u(J)("QuickCreate.Download"),
        onClick: ge
      }, [o("span", N, [p(u(f))]), o("span", null, d(u(J)("QuickCreate.Download")), 1)], 8, K), o("button", {
        type: "button",
        class: h(["qch5-media-preview__action", {
          "is-disabled": !fe.value
        }]),
        disabled: !fe.value,
        "aria-label": u(J)("QuickCreate.Publish"),
        onClick: qe
      }, [o("span", X, [p(u(b))]), o("span", null, d(u(J)("QuickCreate.Publish")), 1)], 10, U), o("button", {
        type: "button",
        class: "qch5-media-preview__action qch5-media-preview__action--delete",
        "aria-label": u(J)("Delete"),
        onClick: ye
      }, [o("span", H, [p(u(g))])], 8, z)])])) : n("", !0)
    }
  }), [
    ["__scopeId", "data-v-78ae323f"]
  ]),
  G = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Y
  }, Symbol.toStringTag, {
    value: "Module"
  }));
export {
  Y as Q, G as a, q as n
};
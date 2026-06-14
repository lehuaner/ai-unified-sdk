import {
  a6 as e,
  Q as a,
  r as t,
  g as l,
  E as o,
  D as i,
  v as s,
  j as n,
  e as c,
  o as r,
  K as p,
  X as d,
  a3 as u,
  $ as b,
  h as m,
  Y as v,
  a1 as g,
  a2 as k,
  V as h,
  aD as f,
  O as C
} from "./DqA9KkXm.js";
import {
  Q as x,
  a as w
} from "./Dt5TtATH.js";
import {
  Q
} from "./B53tirbG.js";
const y = ["src"],
  q = ["data-title", "aria-label", "title"],
  $ = ["data-title", "aria-label", "title"],
  D = ["data-title", "aria-label", "title"],
  _ = ["data-title", "aria-label", "title", "onClick"],
  I = {
    key: 0,
    class: "qc-image-crop-expand-toolbar-divider",
    "aria-hidden": "true"
  },
  V = C(e({
    __name: "QCImageCropExpandPanel",
    props: {
      previewSrc: {},
      selectMode: {
        type: Boolean
      },
      toolItems: {}
    },
    emits: ["close", "download", "publish", "delete", "open-canvas"],
    setup(e) {
      const C = e,
        {
          t: V
        } = a(),
        j = t(null),
        M = t(null),
        P = t(null),
        R = () => {
          const e = j.value,
            a = M.value;
          if (!e) return;
          const t = e.clientWidth,
            l = e.clientHeight;
          if (t <= 0 || l <= 0) return;
          const o = a?.naturalWidth ?? 0,
            i = a?.naturalHeight ?? 0;
          if (!o || !i) return void(P.value = {
            w: t,
            h: l,
            left: 0,
            top: 0
          });
          const s = Math.min(t / o, l / i),
            n = o * s,
            c = i * s;
          P.value = {
            w: n,
            h: c,
            left: (t - n) / 2,
            top: (l - c) / 2
          }
        },
        S = l((() => {
          const e = P.value;
          return e ? {
            position: "absolute",
            left: `${e.left}px`,
            top: `${e.top}px`,
            width: `${e.w}px`,
            height: `${e.h}px`
          } : {
            position: "absolute",
            left: "0",
            top: "0",
            width: "100%",
            height: "100%"
          }
        }));
      let E = null;
      const H = () => {
        i((() => {
          R()
        }))
      };
      return o((() => {
        E = new ResizeObserver((() => R())), i((() => {
          j.value && E?.observe(j.value), H()
        }))
      })), s((() => {
        E?.disconnect(), E = null
      })), n((() => C.previewSrc), (() => {
        P.value = null, H()
      })), (e, a) => (r(), c("div", {
        class: "qc-image-crop-expand-panel",
        role: "dialog",
        "aria-modal": "false",
        onClick: a[6] || (a[6] = a => e.$emit("close"))
      }, [p("div", {
        ref_key: "contentRef",
        ref: j,
        class: "qc-image-crop-expand-content",
        onClick: a[5] || (a[5] = d((() => {}), ["stop"]))
      }, [p("div", {
        class: "qc-image-crop-expand-fitted",
        style: u(S.value)
      }, [p("img", {
        ref_key: "imgRef",
        ref: M,
        class: "qc-image-crop-expand-img",
        src: e.previewSrc,
        alt: "",
        draggable: "false",
        onLoad: R
      }, null, 40, y), e.selectMode ? b("", !0) : (r(), c("div", {
        key: 0,
        class: "qc-image-crop-expand-actions",
        onClick: a[3] || (a[3] = d((() => {}), ["stop"]))
      }, [p("button", {
        type: "button",
        class: "qc-image-crop-expand-action-btn",
        "data-title": m(V)("QuickCreate.Download"),
        "aria-label": m(V)("QuickCreate.Download"),
        title: m(V)("QuickCreate.Download"),
        onClick: a[0] || (a[0] = d((a => e.$emit("download")), ["stop"]))
      }, [v(m(x))], 8, q), p("button", {
        type: "button",
        class: "qc-image-crop-expand-action-btn",
        "data-title": m(V)("QuickCreate.Publish"),
        "aria-label": m(V)("QuickCreate.Publish"),
        title: m(V)("QuickCreate.Publish"),
        onClick: a[1] || (a[1] = d((a => e.$emit("publish")), ["stop"]))
      }, [v(m(w))], 8, $), p("button", {
        type: "button",
        class: "qc-image-crop-expand-action-btn",
        "data-title": m(V)("QuickCreateV2.Delete"),
        "aria-label": m(V)("QuickCreateV2.Delete"),
        title: m(V)("QuickCreateV2.Delete"),
        onClick: a[2] || (a[2] = d((a => e.$emit("delete")), ["stop"]))
      }, [v(m(Q))], 8, D)])), e.selectMode ? b("", !0) : (r(), c("div", {
        key: 1,
        class: "qc-image-crop-expand-toolbar",
        onClick: a[4] || (a[4] = d((() => {}), ["stop"]))
      }, [(r(!0), c(g, null, k(e.toolItems, ((a, t) => (r(), c(g, {
        key: a.tool
      }, [p("button", {
        type: "button",
        class: "qc-image-crop-expand-toolbar-btn",
        "data-title": a.label,
        "aria-label": a.label,
        title: a.label,
        onClick: t => e.$emit("open-canvas", a.tool)
      }, [(r(), h(f(a.icon)))], 8, _), t < e.toolItems.length - 1 ? (r(), c("span", I)) : b("", !0)], 64)))), 128))]))], 4)], 512)]))
    }
  }), [
    ["__scopeId", "data-v-0c502aa9"]
  ]);
export {
  V as
  default
};
import {
  R as a
} from "./o5I2zwYh.js";
import {
  P as t
} from "./BvzPNPx8.js";
import {
  Q as e,
  q as o
} from "./nMEzOlO2.js";
import {
  f as l
} from "./CEDp2q9D.js";
import {
  R as s,
  a6 as i,
  r as n,
  g as d,
  V as p,
  o as u,
  Z as r,
  K as c,
  Y as f,
  e as m,
  $ as g,
  h,
  a0 as v,
  O as C
} from "./DqA9KkXm.js";

function b(a) {
  if (!a || 0 === a.length) return [];
  const t = [];
  for (const e of a) e && (e._pending || e.url && t.push(e));
  return t
}

function _(a, t, e) {
  const o = {
    accepted: [],
    droppedUnsupported: [],
    droppedValidation: []
  };
  if (!a || 0 === a.length) return o;
  const s = new Set(t ?? []),
    i = 0 === s.size;
  for (const n of a) {
    if (!n) continue;
    const a = l(n);
    i || s.has(a) ? e(n) ? o.accepted.push(n) : o.droppedValidation.push(n) : o.droppedUnsupported.push(n)
  }
  return o
}

function y(a) {
  const t = [],
    e = new Set;
  for (const o of a ?? []) o && !e.has(o) && (e.add(o), t.push(o));
  return 1 !== t.length ? null : t[0] ?? null
}

function U(a) {
  const {
    overflow: t,
    multiFileTruncated: e = !1,
    modelMaxCount: o,
    mediaKind: l,
    t: i
  } = a;
  if (!(t > 0 || e) || !l || o <= 0) return;
  const n = "image" === l ? "QuickCreateV2.MultimodalImageUploadLimitTip" : "video" === l ? "QuickCreateV2.MultimodalVideoUploadLimitTip" : "QuickCreateV2.MultimodalAudioUploadLimitTip";
  s.warning(i(n, {
    count: o
  }), {
    duration: 3
  })
}
const k = {
    class: "qc-upload-add-wrap"
  },
  j = {
    class: "qc-add-loading"
  },
  w = {
    key: 0,
    class: "add-label"
  },
  L = ["accept", "multiple"],
  V = C(i({
    __name: "QCUploadAddButton",
    props: {
      tip: {},
      tooltipClass: {},
      addLabel: {},
      accept: {},
      isUploading: {
        type: Boolean
      },
      uploadProgress: {},
      doUpload: {},
      multiple: {
        type: Boolean
      },
      maxCount: {}
    },
    emits: ["upload", "upload-batch"],
    setup(s, {
      emit: i
    }) {
      const C = s,
        b = i,
        _ = n(null),
        y = d((() => {
          return !(a = C.accept) || !String(a).toLowerCase().includes("capture=");
          var a
        })),
        U = () => {
          _.value?.click()
        },
        V = async a => {
          const t = a.target,
            e = Array.from(t.files ?? []);
          if (t.value = "", 0 !== e.length)
            if (1 !== e.length) b("upload-batch", {
              files: e
            });
            else {
              const a = e[0];
              if (null != C.maxCount && C.maxCount > 1) return void b("upload-batch", {
                files: [a]
              });
              const t = await C.doUpload(a);
              t && b("upload", {
                url: t,
                kind: l(a)
              })
            }
        };
      return (l, s) => (u(), p(a, {
        tip: l.tip,
        "overlay-class": l.tooltipClass
      }, {
        default: r((() => [c("div", k, [f(e, {
          loading: l.isUploading,
          onClick: U
        }, {
          loading: r((() => [c("div", j, [f(h(o), {
            class: "qc-add-detect-icon"
          })])])),
          default: r((() => [f(h(t), {
            class: "add-icon"
          }), C.addLabel ? (u(), m("span", w, v(C.addLabel), 1)) : g("", !0)])),
          _: 1
        }, 8, ["loading"]), c("input", {
          ref_key: "fileInputRef",
          ref: _,
          type: "file",
          accept: l.accept,
          multiple: y.value,
          class: "hidden-input",
          onChange: V
        }, null, 40, L)])])),
        _: 1
      }, 8, ["tip", "overlay-class"]))
    }
  }), [
    ["__scopeId", "data-v-526509b8"]
  ]),
  Q = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: V
  }, Symbol.toStringTag, {
    value: "Module"
  }));
export {
  V as Q, _ as a, Q as b, y as i, b as p, U as s
};
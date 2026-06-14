const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./BY2hDDpy.js", "./DqA9KkXm.js", "./entry.BZ4wk-Vl.css"]))) => i.map(i => d[i]);
import {
  aL as e
} from "./DqA9KkXm.js";
import "./BY2hDDpy.js";
const t = "application/x-rh-qc-ref-payload",
  r = "application/x-rh-qc-ref-image",
  n = "application/x-rh-qc-ref-video";

function a(e) {
  return "applied" === e || "invalid" === e ? null : "duplicate" === e ? {
    level: "info",
    i18nKey: "QuickCreateV2.UseAsReferenceDuplicate"
  } : "full" === e ? {
    level: "warning",
    i18nKey: "QuickCreateV2.UseAsReferenceFull"
  } : {
    level: "warning",
    i18nKey: "QuickCreateV2.UseAsReferenceNotSupported"
  }
}

function i(e, a) {
  const i = e.dataTransfer;
  if (!i) return !1;
  const o = "image" === (s = a.kind) ? r : "video" === s ? n : null;
  var s;
  if (!o) return !1;
  try {
    return i.setData(t, JSON.stringify(a)), i.setData(o, "1"), i.effectAllowed = "copy", !0
  } catch {
    return !1
  }
}

function o(e) {
  const r = e.dataTransfer?.getData(t);
  if (!r) return null;
  try {
    const e = JSON.parse(r);
    return e && "string" == typeof e.url && e.url ? "image" !== e.kind && "video" !== e.kind && "audio" !== e.kind ? null : e : null
  } catch {
    return null
  }
}

function s(e) {
  const a = e.dataTransfer?.types;
  if (!a) return !1;
  for (const i of Array.from(a))
    if (i === t || i === r || i === n) return !0;
  return !1
}

function d(e) {
  const t = e.dataTransfer?.types;
  if (!t) return [];
  const a = new Set;
  for (const i of Array.from(t)) i === r ? a.add("image") : i === n && a.add("video");
  return Array.from(a)
}

function u(t, r, n) {
  if (!i(t, r)) return !1;
  if (!t.dataTransfer) return !0;
  if (!0 === n?.useCustomPreview) {
    const a = document.createElement("div");
    a.style.cssText = "width:1px;height:1px;position:fixed;left:-9999px;top:-9999px;opacity:0;pointer-events:none;", document.body.appendChild(a), t.dataTransfer.setDragImage(a, 0, 0), requestAnimationFrame((() => {
      a.parentNode && a.parentNode.removeChild(a)
    }));
    const i = [...n?.extraPreviewItems ?? []];
    return i.push({
      url: n?.dragImageUrl || r.url,
      kind: r.kind
    }), e((async () => {
      const {
        beginDragPreview: e
      } = await import("./BY2hDDpy.js");
      return {
        beginDragPreview: e
      }
    }), __vite__mapDeps([0, 1, 2]), import.meta.url).then((({
      beginDragPreview: e
    }) => {
      e(i, t)
    })), !0
  }
  const a = function(e) {
    if (!e || "undefined" == typeof document) return null;
    try {
      const t = new Image;
      if (t.decoding = "sync", t.src = e, !t.complete || !t.naturalWidth || !t.naturalHeight) return null;
      const r = 120,
        n = t.naturalWidth / t.naturalHeight;
      let a, i;
      return n >= 1 ? (a = r, i = Math.max(1, Math.round(r / n))) : (i = r, a = Math.max(1, Math.round(r * n))), t.style.position = "fixed", t.style.top = "-10000px", t.style.left = "-10000px", t.style.width = `${a}px`, t.style.height = `${i}px`, t.style.borderRadius = "8px", t.style.objectFit = "cover", t.style.pointerEvents = "none", t.setAttribute("aria-hidden", "true"), document.body.appendChild(t), t.offsetWidth, {
        element: t,
        width: a,
        height: i,
        dispose: () => {
          t.parentNode && t.parentNode.removeChild(t)
        }
      }
    } catch {
      return null
    }
  }(n?.dragImageUrl || r.url);
  if (a) {
    t.dataTransfer.setDragImage(a.element, Math.floor(a.width / 2), Math.floor(a.height / 2));
    const e = t.currentTarget,
      r = () => {
        a.dispose(), e && "removeEventListener" in e && e.removeEventListener("dragend", r)
      };
    e && "addEventListener" in e ? e.addEventListener("dragend", r, {
      once: !0
    }) : window.setTimeout(r, 5e3)
  }
  return !0
}
export {
  d as a, s as h, a as i, o as r, u as s
};
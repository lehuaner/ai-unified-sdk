import {
  i as e
} from "./CEDp2q9D.js";
import {
  n as r
} from "./TLk6agWf.js";
const t = "",
  n = "";

function i(e) {
  let t = String(e ?? "");
  return t ? (t = t.replace(new RegExp(`${u(n)}@\\d+${u(n)}`, "g"), ""), t = t.replace(/@(Image|Video|Audio)\s+\d+/gi, ""), r(t)) : ""
}

function u(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function o(r, t, i) {
  let o = null == r ? "" : String(r);
  if (!o.includes(n)) return o;
  const a = r => r.map((r => {
      const t = String(r?.url ?? "").trim();
      return t ? {
        url: t,
        kind: e(t, r?.kind)
      } : null
    })).filter(Boolean),
    l = a(t),
    s = a(i);
  if (!l.length) return o.replace(/\u001f@\d+\u001f/g, "");
  const f = e => `${e.kind}@@${e.url}`,
    d = new Map;
  s.forEach(((e, r) => {
    const t = f(e),
      n = d.get(t);
    n ? n.push(r) : d.set(t, [r])
  }));
  const c = new Map;
  l.forEach(((e, r) => {
    const t = f(e),
      n = d.get(t);
    if (!n?.length) return;
    const i = n.shift();
    null != i && c.set(r, i)
  }));
  const m = new RegExp(`${u(n)}@(\\d+)${u(n)}`, "g");
  return o = o.replace(m, ((e, r) => {
    const t = parseInt(r, 10);
    if (!Number.isFinite(t)) return e;
    const i = c.get(t);
    return null == i || i < 0 ? "" : (e => `${n}@${e}${n}`)(i)
  })), o
}

function a(e) {
  return "firstLastFrame" === e.creationMode && e.firstFrame?.url && e.lastFrame?.url ? [{
    url: e.firstFrame.url,
    kind: "image"
  }, {
    url: e.lastFrame.url,
    kind: "image"
  }] : "freeCreation" === e.creationMode && e.firstFrame?.url && !e.lastFrame?.url ? [{
    url: e.firstFrame.url,
    kind: "image"
  }, ...e.uploads ?? [], ...e.mentionExpandUploadsSuffix ?? []] : [...e.uploads ?? [], ...e.mentionExpandUploadsSuffix ?? []]
}
const l = (r, t) => null != r && String(r).includes(n) ? String(r).replace(/\u001f@(\d+)\u001f/g, ((r, n) => {
  const i = parseInt(n, 10);
  return !Number.isFinite(i) || i < 0 ? "" : ((r, t) => {
    const n = a(t),
      i = t.creationMode;
    if ("firstLastFrame" === i) return `@Image ${r+1}`;
    if (("image" === t.type || "subjectRef" === i || "freeCreation" === i) && !n.some((r => {
        const t = e(r.url, r.kind);
        return "video" === t || "audio" === t
      }))) return `@Image ${r+1}`;
    if (r < 0 || r >= n.length) return "";
    const u = n[r],
      o = e(u.url, u.kind);
    let l = 0;
    for (let a = 0; a <= r; a++) e(n[a].url, n[a].kind) === o && l++;
    return `@${"video"===o?"Video":"audio"===o?"Audio":"Image"} ${l}`
  })(i, t)
})) : r;

function s(e, r, t, n) {
  const i = r.map((e => String(e || "").trim())).filter(Boolean),
    u = t.map((e => String(e || "").trim())).filter(Boolean),
    o = n.map((e => String(e || "").trim())).filter(Boolean),
    a = String(e ?? "");
  return /@(Image|Video|Audio)\s+\d+/i.test(a) ? 0 === i.length && 0 === u.length && 0 === o.length ? null : [...i.map((e => ({
    url: e,
    kind: "image"
  }))), ...u.map((e => ({
    url: e,
    kind: "video"
  }))), ...o.map((e => ({
    url: e,
    kind: "audio"
  })))] : null
}

function f(r, t) {
  if (null == r) return "";
  const i = String(r);
  if (!i.includes("@")) return i;
  if (i.includes(n)) return i;
  const u = function(e) {
    return a(e)
  }(t);
  if (!u.length) return i;
  return i.replace(/@(Image|Video|Audio)\s+(\d+)/gi, ((r, i, o) => {
    const a = parseInt(o, 10);
    if (!Number.isFinite(a) || a < 1) return "";
    const l = /^video$/i.test(i) ? "video" : /^audio$/i.test(i) ? "audio" : "image";
    let s;
    if ("firstLastFrame" === t.creationMode && t.firstFrame?.url && t.lastFrame?.url) {
      if ("image" !== l) return "";
      s = a - 1
    } else if ("image" !== t.type && ("subjectRef" !== t.creationMode && "freeCreation" !== t.creationMode || u.some((r => {
        const t = e(r.url, r.kind);
        return "video" === t || "audio" === t
      })))) s = function(r, t, n) {
      if (t < 1 || !n.length) return -1;
      let i = 0;
      for (let u = 0; u < n.length; u++)
        if (e(n[u].url, n[u].kind) === r && (i++, i === t)) return u;
      return -1
    }(l, a, u);
    else {
      if ("image" !== l) return "";
      s = a - 1
    }
    return s < 0 || s >= u.length ? "" : `${n}@${s}${n}`
  }))
}
export {
  t as Q, f as a, s as b, l as e, o as r, i as s
};
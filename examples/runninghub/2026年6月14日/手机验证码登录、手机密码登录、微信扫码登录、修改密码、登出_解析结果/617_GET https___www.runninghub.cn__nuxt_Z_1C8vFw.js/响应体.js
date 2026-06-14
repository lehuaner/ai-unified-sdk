import {
  i as t
} from "./CEDp2q9D.js";
import {
  s as n,
  f as e,
  a as i,
  b as r
} from "./Ba2dNbXf.js";
import {
  Q as s
} from "./BZHZSzj1.js";

function a(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
}

function o(t, n) {
  const e = n.split("\n");
  let i = t;
  return e.forEach(((t, n) => {
    n > 0 && (i += "<br />"), i += a(t)
  })), i
}

function u(n, e) {
  const i = n?.name ?? `@${e}`,
    r = n?.url ?? "";
  if (!r) return a(i);
  const o = t(r, n?.kind);
  let u;
  if ("audio" === o) u = `<span class="qc-mention-tag-audio" aria-hidden="true">${s}</span>`;
  else if ("video" === o) {
    u = `<img class="qc-mention-tag-img" src="${a(function(t){const n=t.split("?")[0];return n?`${n}?ci-process=snapshot&time=0&width=64&format=jpg`:t}(r))}" alt="" />`
  } else {
    u = `<img class="qc-mention-tag-img" src="${a(function(t){const n=t.trim();if(!n||n.startsWith("blob:")||n.includes("X-Amz-Signature"))return n;const e=n.split("?")[0];return e?`${e}?imageMogr2/thumbnail/x64>/format/webp/rquality/50/ignore-error/1/minisize/1`:n}(r))}" alt="" />`
  }
  return `${u}<span class="qc-mention-tag-label">${a(i)}</span>`
}

function c(n) {
  const e = n?.url ?? "";
  if (!e) return "";
  const i = t(e, n?.kind);
  return ` data-url="${a(e)}" data-kind="${i}"`
}

function l(s, a) {
  const o = n(a.isAiDomain, a.isAIForGoogleUser),
    u = String((s?.requestParams ?? {}).creationMode ?? "").trim(),
    c = Array.isArray(s?.inputs) ? s.inputs : [];
  if ("firstLastFrame" === u && s?.firstFrameUrl && s?.lastFrameUrl) {
    const t = a.firstLastFrameNames,
      n = t?.[0] ?? e(1, o),
      i = t?.[1] ?? e(2, o);
    return [{
      url: String(s.firstFrameUrl),
      kind: "image",
      name: n
    }, {
      url: String(s.lastFrameUrl),
      kind: "image",
      name: i
    }]
  }
  if (!c.length) return [];
  const l = s?.type;
  if ("image" === l) return c.map(((n, i) => {
    const r = String(n?.url || "");
    return {
      url: r,
      kind: t(r, n?.kind),
      name: e(i + 1, o)
    }
  }));
  if ("video" === l) {
    if ("subjectRef" === u || "freeCreation" === u) {
      const n = [];
      "freeCreation" === u && s?.firstFrameUrl && n.push({
        url: String(s.firstFrameUrl),
        kind: "image",
        name: a.firstLastFrameNames?.[0] ?? e(1, o)
      });
      for (let e = 0; e < c.length; e++) {
        const r = String(c[e]?.url || ""),
          s = t(r, c[e]?.kind);
        n.push({
          url: r,
          kind: s,
          name: i(e + 1, o)
        })
      }
      return n
    }
    if ("multimodal" === u || new Set(c.map((n => t(String(n?.url || ""), n?.kind)))).size > 1) return c.map(((n, e) => {
      const i = String(n?.url || ""),
        s = t(i, n?.kind);
      let a = 0;
      for (let r = 0; r <= e; r++) {
        t(String(c[r]?.url || ""), c[r]?.kind) === s && a++
      }
      return {
        url: i,
        kind: s,
        name: r(s, a, o)
      }
    }))
  }
  return c.map(((n, i) => {
    const r = String(n?.url || "");
    return {
      url: r,
      kind: t(r, n?.kind),
      name: e(i + 1, o)
    }
  }))
}

function m(t) {
  const n = t.toLowerCase();
  return "video" === n ? "video" : "audio" === n ? "audio" : "image"
}

function f(t, n, e) {
  return t.filter((t => t.kind === n))[e - 1]
}

function d(t, n) {
  const e = function(t) {
    const n = [];
    let e = 0;
    for (; e < t.length;) {
      const i = t.indexOf("", e);
      if (-1 === i) {
        n.push({
          type: "text",
          content: t.slice(e)
        });
        break
      }
      const r = t.indexOf("", i + 1);
      if (-1 === r) {
        n.push({
          type: "text",
          content: t.slice(e)
        });
        break
      }
      const s = t.slice(i + 1, r);
      if (s.startsWith("@")) {
        const a = parseInt(s.slice(1), 10);
        if (!isNaN(a)) {
          i > e && n.push({
            type: "text",
            content: t.slice(e, i)
          }), n.push({
            type: "mention",
            index: a
          }), e = r + 1;
          continue
        }
      }
      n.push({
        type: "text",
        content: t.slice(e, r + 1)
      }), e = r + 1
    }
    return n
  }(t);
  let i = "";
  for (const r of e)
    if ("text" === r.type && null != r.content) i = o(i, r.content);
    else if ("mention" === r.type && null != r.index) {
    const t = n[r.index];
    i += `<span class="qc-mention-tag"${c(t)}>${u(t,r.index)}</span>`
  }
  return i
}

function p(t, n) {
  const e = String(t ?? "");
  return e ? n.length ? e.includes("") ? d(e, n) : /@(Image|Video|Audio)\s+\d+/i.test(e) ? function(t, n) {
    const e = /@(Image|Video|Audio)\s+(\d+)/gi;
    let i, r = "",
      s = 0;
    for (; null !== (i = e.exec(t));) {
      i.index > s && (r = o(r, t.slice(s, i.index)));
      const e = m(i[1]),
        a = parseInt(i[2], 10),
        l = Number.isFinite(a) && a > 0 ? f(n, e, a) : void 0;
      r += `<span class="qc-mention-tag"${c(l)}>${u(l,a)}</span>`, s = i.index + i[0].length
    }
    return s < t.length && (r = o(r, t.slice(s))), r
  }(e, n) : o("", e) : o("", e) : ""
}
export {
  p as a, l as b
};
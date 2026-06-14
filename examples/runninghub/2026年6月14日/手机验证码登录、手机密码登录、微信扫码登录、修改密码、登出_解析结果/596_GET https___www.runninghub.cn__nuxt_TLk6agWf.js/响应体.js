import {
  a as r
} from "./CEDp2q9D.js";

function t(r) {
  if (!r || "object" != typeof r) return {};
  const t = r.params,
    i = t && "object" == typeof t && !Array.isArray(t) ? t : {},
    n = r.createRequest,
    e = n && "object" == typeof n && null !== n && "object" == typeof n.params && null !== n.params && !Array.isArray(n.params) ? n.params : {},
    {
      params: a,
      createRequest: s,
      ...o
    } = r;
  return {
    ...e,
    ...i,
    ...o
  }
}

function i(r) {
  if (null == r) return "";
  if ("string" == typeof r) {
    return r.trim() || ""
  }
  return "object" == typeof r && r && "string" == typeof r.url ? String(r.url).trim() : ""
}

function n(r) {
  if (r && "object" == typeof r) {
    if (!i(r.firstFrameUrl)) {
      const t = i(r.first_frame_url) || i(r.firstFrame) || i(r.firstImageUrl) || i(r.first_image_url);
      t && (r.firstFrameUrl = t)
    }
    if (!i(r.lastFrameUrl)) {
      const t = i(r.last_frame_url) || i(r.lastFrame) || i(r.lastImageUrl) || i(r.last_image_url);
      t && (r.lastFrameUrl = t)
    }
  }
}

function e(r, t, i = []) {
  const n = [],
    e = new Set;
  for (const a of i) {
    const i = String(a || "").trim();
    i && !e.has(i) && (e.add(i), n.push(t?.[i], r?.[i]))
  }
  n.push(t?.ratio, t?.aspectRatio, r?.ratio, r?.aspectRatio);
  for (const a of n) {
    if (null == a) continue;
    const r = String(a).trim();
    if (r) return r
  }
  return ""
}

function a(r) {
  let i = {};
  try {
    const t = r?._raw?.ext;
    "string" == typeof t && t.trim() ? i = JSON.parse(t) : t && "object" == typeof t && (i = t)
  } catch {
    i = {}
  }
  const e = i.apiParams && "object" == typeof i.apiParams ? {
      ...i.apiParams
    } : {},
    a = r?._raw ?? {},
    s = {
      ...e,
      ...t(function(r) {
        if (null == r) return {};
        if ("object" == typeof r && !Array.isArray(r)) return r;
        if ("string" == typeof r && r.trim()) try {
          const t = JSON.parse(r);
          if (t && "object" == typeof t && !Array.isArray(t)) return t
        } catch {}
        return {}
      }(a.apiRequestParams ?? a.requestInfo?.apiRequestParams ?? null)),
      ...t(r?.requestParams && "object" == typeof r.requestParams ? r.requestParams : {})
    };
  return n(s), s
}

function s(r) {
  try {
    const t = r?._raw?.ext;
    let i = {};
    "string" == typeof t && t.trim() ? i = JSON.parse(t) : t && "object" == typeof t && (i = t);
    const n = i?.bindingId ?? i?.binding_id;
    return null != n && String(n).trim() ? String(n).trim() : ""
  } catch {
    return ""
  }
}

function o(r) {
  let t = String(r ?? "").replace(/\r\n/g, "\n");
  return t = t.replace(/([：:])\s*(?=\s*1\.)/g, "$1\n"), t = t.replace(/([\u4e00-\u9fff\u3002\uff0c\uff01!？?])\s*((?:[2-9]\d?|1\d)\.)(?=[\u4e00-\u9fff])/g, "$1\n$2"), t.replace(/^\s+|\s+$/g, "")
}

function f(r, t) {
  const i = [t?.prompt, t?.description, r?.prompt, r?.description, t?.dialogue, r?.dialogue];
  for (const n of i) {
    if (null == n) continue;
    const r = String(n);
    if (r.trim()) return o(r)
  }
  return ""
}

function u(t, i) {
  const n = r => (Array.isArray(r) ? r : []).map((r => String(r || "").trim())).filter(Boolean),
    e = Array.isArray(t?.inputs) ? t.inputs : [],
    a = n(i.imageUrls).concat(n(i.inputUrls)),
    s = n("string" == typeof i.image ? [i.image] : i.image).concat(n("string" == typeof i.imageUrl ? [i.imageUrl] : i.imageUrl)),
    o = n(i.videoUrls),
    f = n(i.audioUrls),
    u = String(t?.firstFrameUrl ?? i.firstFrameUrl ?? "").trim(),
    c = String(t?.lastFrameUrl ?? i.lastFrameUrl ?? "").trim(),
    m = new Set,
    l = [],
    p = [],
    g = [],
    d = (r, t) => {
      r && !m.has(r) && (m.add(r), t.push(r))
    };
  u && d(u, l), c && d(c, l);
  for (const y of e) {
    const t = String(y?.url || "").trim();
    if (!t) continue;
    const i = r(y);
    d(t, "video" === i ? p : "audio" === i ? g : l)
  }
  for (const r of a) d(r, l);
  for (const r of s) d(r, l);
  for (const r of o) d(r, p);
  for (const r of f) d(r, g);
  return {
    images: l,
    videos: p,
    audios: g,
    firstFrameUrl: u,
    lastFrameUrl: c
  }
}

function c(r, t) {
  const i = [r?.bindingId, r?.binding_id, r?._raw?.bindingId, r?._raw?.binding_id, s(r)].map((r => null != r && String(r).trim() ? String(r).trim() : "")).find(Boolean) || "";
  if (i && t.some((r => String(r.id) === i))) return i;
  const n = String(r?.model ?? "").trim();
  if (!n) return "";
  const e = t.find((r => String(r.name ?? "").trim() === n));
  if (e) return String(e.id);
  const a = t.find((r => String(r.name ?? "").trim() && (n.includes(String(r.name).trim()) || String(r.name).trim().includes(n))));
  return a ? String(a.id) : ""
}
export {
  n as a, e as b, u as e, t as f, a as m, o as n, f as p, c as r
};
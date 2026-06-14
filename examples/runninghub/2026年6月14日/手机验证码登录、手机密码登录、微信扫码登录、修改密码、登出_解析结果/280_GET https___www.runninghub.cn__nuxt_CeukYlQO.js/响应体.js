const t = ["mp4", "webm", "mov", "m4v", "ogg", "avi", "mkv", "flv"];

function i(i) {
  const r = String(i ?? "").trim().toLowerCase();
  return !!r && (!!r.includes("video") || t.includes(r))
}

function r(i) {
  if (String(i?.outputType ?? "").trim().toLowerCase().includes("video")) return !0;
  const r = String(i?.outputTypeRaw ?? "").trim().toLowerCase();
  if (r && (r.includes("video") || t.includes(r))) return !0;
  const n = String(i?.url || i?.fileUrl || "").split("?")[0].toLowerCase().split(".").pop() || "";
  return t.includes(n)
}

function n(t) {
  if (null == t) return null;
  const i = String(t).trim();
  if (!i) return null;
  const r = i.match(/^(\d+)\s*[x×]\s*(\d+)$/i);
  if (!r) return null;
  const n = Number(r[1]),
    e = Number(r[2]);
  return !Number.isFinite(n) || !Number.isFinite(e) || n < 1 || e < 1 ? null : {
    w: n,
    h: e
  }
}

function e(t, i) {
  const r = n(t?.outputSize);
  return r ? Math.max(r.w, r.h) >= 7680 : (e = i?.resolution, "8k" === String(e ?? "").trim().toLowerCase().replace(/[\s_-]+/g, ""));
  var e
}
const u = [480, 640, 720, 960, 1280];

function o(t) {
  const i = String(t || "").trim();
  return i ? i.split("?")[0] || i : ""
}

function s(t, i) {
  const r = Number(i?.displayWidth),
    o = Number(i?.displayHeight),
    s = Math.max(Number.isFinite(r) && r > 0 ? r : 0, Number.isFinite(o) && o > 0 ? o : 0);
  if (s <= 0) return u[0];
  const l = n(t?.outputSize),
    a = l ? Math.max(l.w, l.h) : Number.POSITIVE_INFINITY,
    m = Math.min(Math.ceil(s * function(t) {
      const i = Number(t ?? ("undefined" != typeof window ? window.devicePixelRatio : 1));
      return !Number.isFinite(i) || i <= 1 ? 1 : Math.min(i, 1.5)
    }(i?.dpr)), a),
    c = e(t, i?.task) ? 960 : u[u.length - 1],
    f = u.filter((t => t <= c));
  return f.find((t => m <= t)) ?? f[f.length - 1]
}

function l(i, r, n) {
  const e = String(i || "").trim();
  if (!e) return "";
  if (e.startsWith("blob:")) return e;
  if (e.includes("X-Amz-Signature")) return e;
  const u = o(e);
  if (!u) return e;
  const s = u.split("?")[0].toLowerCase();
  if (t.some((t => s.endsWith(`.${t}`)))) return e;
  const l = "list" === r ? n?.thumbOverride || "x480>" : "x1440>",
    a = "list" === r ? Number(n?.qualityOverride) || 68 : 80;
  return d(u, {
    thumbnail: l,
    quality: a
  })
}

function a(t, i) {
  if (r(t)) return String(t?.url || t?.fileUrl || "").trim();
  const n = String(t?.fileUrl || t?.url || "").trim(),
    e = s(t, i),
    u = function(t) {
      return t >= 960 ? 72 : t >= 720 ? 70 : 68
    }(e);
  return l(n, "list", {
    thumbOverride: `x${e}>`,
    qualityOverride: u
  })
}

function m(t) {
  if (r(t)) return "";
  return l(String(t?.fileUrl || t?.url || "").trim(), "preview")
}

function c(t) {
  return o(String(t?.fileUrl || t?.url || "").trim())
}
const f = [".myqcloud.com", "xiaoyaoyou.com"],
  d = (t, i = {}) => {
    const {
      thumbnail: r = "x480>",
      quality: n = 60,
      format: e = "webp",
      strip: u = !0,
      ignoreError: o = !0,
      minisize: s = 1,
      videoSnapshot: l = !1,
      snapshotTime: a = .1
    } = i;
    if (!t || t.startsWith("blob:")) return t;
    if (t.includes("imageMogr2/") || t.includes("ci-process=snapshot")) return t;
    if (t.includes("X-Amz-Signature")) return t;
    if (l && /\.(mp4|mov|avi|webm|mkv|flv|wmv|m4v)(\?|$)/i.test(t)) {
      const i = t.includes("?") ? "&" : "?";
      return `${t}${i}ci-process=snapshot&time=${a}&format=jpg&${[`imageMogr2/thumbnail/${r}`,`format/${e}`,`rquality/${n}`,u?"strip/1":"",o?"ignore-error/1":"",s?`minisize/${s}`:""].filter(Boolean).join("/")}`
    }
    if (!(t => {
        if (!t || t.startsWith("blob:")) return !1;
        if (t.includes("imageMogr2/") || t.includes("ci-process=snapshot")) return !1;
        if (t.includes("X-Amz-Signature")) return !1;
        try {
          const i = new URL(t).hostname.toLowerCase();
          return f.some((t => i.endsWith(t)))
        } catch {
          return !1
        }
      })(t)) return t;
    const m = t.includes("?") ? "&" : "?";
    return `${t}${m}imageMogr2/${[`thumbnail/${r}`,`format/${e}`,`rquality/${n}`,u?"strip/1":"",o?"ignore-error/1":"",s?`minisize/${s}`:""].filter(Boolean).join("/")}`
  };
export {
  t as Q, r as a, m as b, c, a as d, d as g, i, n as p
};
const t = (t, r) => !r || r.required ? t : t.length ? t.some((t => a(t))) ? t : ["", ...t] : t,
  a = t => {
    const a = String(t ?? "").trim().toLowerCase();
    return "" === a || "auto" === a || "adaptive" === a
  },
  r = t => {
    const a = String(t ?? "").trim(),
      r = a.toLowerCase();
    return "" === a || "auto" === r || "adaptive" === r ? "Auto" : a
  },
  e = (t, a) => String(t ?? "").trim().toLowerCase() === String(a ?? "").trim().toLowerCase();

function n(t, a, r) {
  const e = Math.abs(Math.trunc(t)),
    n = Math.abs(Math.trunc(a)),
    o = Math.max(1, Math.trunc(r));
  if (!e || !n) return {
    widthPx: o,
    heightPx: o
  };
  const h = Math.max(e, n);
  return {
    widthPx: Math.max(8, Math.round(o * e / h)),
    heightPx: Math.max(8, Math.round(o * n / h))
  }
}
export {
  n as c, r as f, a as i, e as q, t as w
};
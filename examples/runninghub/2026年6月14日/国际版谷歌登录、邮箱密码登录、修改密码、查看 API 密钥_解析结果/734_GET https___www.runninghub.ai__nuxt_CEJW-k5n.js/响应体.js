function t(t, s = .1) {
  const r = String(t ?? "");
  return r ? r.startsWith("blob:") || r.startsWith("data:") || /#t=/.test(r) ? r : `${r}#t=${s}` : ""
}
const s = [".myqcloud.com", "xiaoyaoyou.com"];

function r(t, r = {}) {
  const o = String(t ?? "").trim();
  if (! function(t) {
      if (!t || t.startsWith("blob:") || t.startsWith("data:")) return !1;
      try {
        const r = new URL(t),
          o = r.hostname.toLowerCase();
        for (const t of r.searchParams.keys())
          if (/^x-(amz|tos)-/i.test(t)) return !1;
        return s.some((t => o.endsWith(t)))
      } catch {
        return !1
      }
    }(o)) return "";
  if (o.includes("ci-process=snapshot")) return o;
  const {
    time: n = .15,
    width: i = 256
  } = r;
  return `${o.split("?")[0]||o}?ci-process=snapshot&time=${n}&format=jpg&width=${i}`
}
export {
  r as g, t as w
};
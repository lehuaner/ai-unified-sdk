function t(t) {
  const i = null == t ? "" : String(t).trim();
  if (!i) return null;
  let n = null,
    e = i;
  const l = e.indexOf("||");
  if (l >= 0) {
    n = e.slice(0, l).trim() || null, e = e.slice(l + 2).trim()
  }
  let r = e,
    c = e;
  const s = e.indexOf("|");
  return s >= 0 && (r = e.slice(0, s).trim(), c = e.slice(s + 1).trim()), !r && c && (r = c), !c && r && (c = r), {
    code: n,
    textEn: r,
    textZh: c
  }
}
export {
  t as p
};
function e() {
  let e;
  return {
    anchorObserver: (n, t, o, i = 0) => {
      e && e.disconnect(), e = new IntersectionObserver((e => {
        e[0].intersectionRatio <= 0 || o && o()
      }), {
        root: n,
        rootMargin: `0px 0px ${i}px 0px`
      }), t && e.observe(t)
    },
    anchorDisconnect: () => {
      e && e.disconnect()
    },
    anchorIsHidden: (e, n, t, o = 0) => {
      let i = !0;
      const r = t.getBoundingClientRect().top;
      if (e) {
        r - n.getBoundingClientRect().top <= n.clientHeight + o && (i = !1)
      } else r <= n.clientHeight + o && (i = !1);
      return i
    }
  }
}
export {
  e as u
};
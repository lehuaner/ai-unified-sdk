const e = new Set,
  t = new Set;
let n = !1;

function i() {
  "visible" === document.visibilityState && e.forEach((e => e()))
}

function o() {
  t.forEach((e => e()))
}

function d(d, c) {
  return e.add(d), t.add(c), n || (n = !0, document.addEventListener("visibilitychange", i), document.addEventListener("touchstart", o, {
    passive: !0
  }), document.addEventListener("pointerdown", o, {
    passive: !0
  }), document.addEventListener("click", o, {
    passive: !0
  })), () => {
    e.delete(d), t.delete(c), n && (e.size > 0 || t.size > 0 || (n = !1, document.removeEventListener("visibilitychange", i), document.removeEventListener("touchstart", o), document.removeEventListener("pointerdown", o), document.removeEventListener("click", o)))
  }
}
export {
  d as registerVideoAutoplayListeners
};
import {
  r as e
} from "./DqA9KkXm.js";
const n = e({
  active: !1,
  x: 0,
  y: 0,
  items: []
});
let t = 0,
  i = null,
  r = 0,
  o = 0,
  a = 0,
  l = 0;
const c = e => {
    r = e.clientX, o = e.clientY
  },
  d = () => {
    if (!n.value.active) return void(i = null);
    const e = a + .35 * (r - a),
      t = l + .35 * (o - l);
    a = e, l = t, n.value = {
      ...n.value,
      x: Math.round(e),
      y: Math.round(t)
    }, i = requestAnimationFrame(d)
  },
  u = () => {
    L()
  },
  v = () => {
    L()
  };
let m = !1;
const s = () => {
  document.removeEventListener("dragover", c), document.removeEventListener("dragend", u), document.removeEventListener("drop", v), m = !1
};

function E(e, s) {
  e.length && (t += 1, t > 1 || (r = s.clientX, o = s.clientY, a = s.clientX, l = s.clientY, n.value = {
    active: !0,
    x: s.clientX,
    y: s.clientY,
    items: [...e]
  }, m || (document.addEventListener("dragover", c, {
    passive: !0
  }), document.addEventListener("dragend", u), document.addEventListener("drop", v), m = !0), null == i && (i = requestAnimationFrame(d))))
}

function L() {
  t = 0, null != i && (cancelAnimationFrame(i), i = null), n.value = {
    active: !1,
    x: 0,
    y: 0,
    items: []
  }, a = 0, l = 0, r = 0, o = 0, s()
}
export {
  E as beginDragPreview, L as endDragPreview, n as qcDragPreviewState
};
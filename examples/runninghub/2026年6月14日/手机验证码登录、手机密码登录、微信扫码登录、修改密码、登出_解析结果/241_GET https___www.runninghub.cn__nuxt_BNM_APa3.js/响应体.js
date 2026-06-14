import {
  r as a,
  h as e,
  w as t,
  j as o,
  t as u
} from "./DqA9KkXm.js";

function n(n, l) {
  const {
    defaultValue: v,
    value: s = a()
  } = l || {};
  let f = "function" == typeof n ? n() : n;
  void 0 !== s.value && (f = e(s)), void 0 !== v && (f = "function" == typeof v ? v() : v);
  const i = a(f),
    c = a(f);
  return t((() => {
    let a = void 0 !== s.value ? s.value : i.value;
    l.postState && (a = l.postState(a)), c.value = a
  })), o(s, (() => {
    i.value = s.value
  })), [c, function(a) {
    const e = c.value;
    i.value = a, u(c.value) !== a && l.onChange && l.onChange(a, e)
  }]
}
export {
  n as u
};
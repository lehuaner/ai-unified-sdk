import {
  s,
  aw as u,
  E as a,
  v as e
} from "./DqA9KkXm.js";

function n() {
  const n = s({});
  let r = null;
  const t = u();
  return a((() => {
    r = t.value.subscribe((s => {
      n.value = s
    }))
  })), e((() => {
    t.value.unsubscribe(r)
  })), n
}
export {
  n as u
};
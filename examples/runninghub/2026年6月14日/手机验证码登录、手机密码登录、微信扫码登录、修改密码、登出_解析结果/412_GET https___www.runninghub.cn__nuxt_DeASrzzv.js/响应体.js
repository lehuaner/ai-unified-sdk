import {
  a6 as a,
  p as e,
  Q as s,
  l as t,
  r as o,
  E as m,
  at as l,
  e as c,
  o as n,
  K as i,
  a0 as r,
  h as u
} from "./DqA9KkXm.js";
const p = {
    class: "comment-item-one"
  },
  v = ["title"],
  d = {
    class: "cio-bottom d-flex align-items-center"
  },
  f = ["src"],
  g = {
    class: "cio-nickname"
  },
  x = a({
    __name: "CommentItemOne",
    props: {
      data: {
        default: null
      }
    },
    setup(a) {
      const x = a,
        {
          proxy: P
        } = e(),
        {
          t: _
        } = s();
      t();
      const h = o(x.data);
      return m((() => {
        h.value = l(x.data)
      })), (a, e) => (n(), c("div", p, [i("p", {
        class: "cio-info",
        title: h.value?.comment
      }, r(h.value?.comment), 9, v), i("div", d, [i("img", {
        class: "cio-avatar me-08",
        src: h.value?.userPhoto,
        alt: ""
      }, null, 8, f), i("p", g, r(u(_)("HomePage.FromUser") + h.value?.userName + u(_)("HomePage.Reviews")), 1)])]))
    }
  });
export {
  x as _
};
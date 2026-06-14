import {
  a6 as a,
  r as t,
  E as e,
  at as s,
  e as l,
  o as n,
  K as i,
  a0 as o
} from "./DqA9KkXm.js";
const r = {
    class: "comment-item-two"
  },
  c = {
    class: "cit-head d-flex align-items-center"
  },
  m = ["src"],
  u = ["title"],
  d = a({
    __name: "CommentItemTwo",
    props: {
      data: {
        default: null
      }
    },
    setup(a) {
      const d = a,
        v = t(d.data);
      return e((() => {
        v.value = s(d.data)
      })), (a, t) => (n(), l("div", r, [i("div", c, [i("img", {
        src: v.value?.avatar,
        alt: ""
      }, null, 8, m), i("p", null, o(v.value?.name), 1)]), i("h4", {
        class: "cit-info text-wrap-truncate",
        title: v.value?.info
      }, o(v.value?.info), 9, u)]))
    }
  });
export {
  d as _
};
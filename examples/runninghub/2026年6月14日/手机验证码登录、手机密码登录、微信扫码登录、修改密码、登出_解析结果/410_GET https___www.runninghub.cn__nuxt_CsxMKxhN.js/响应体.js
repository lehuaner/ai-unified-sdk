import {
  _ as a
} from "./DeASrzzv.js";
import {
  _ as t
} from "./B0htu9dn.js";
import {
  a6 as s,
  ba as e,
  r as o,
  E as m,
  at as r,
  e as l,
  o as n,
  V as p,
  $ as d,
  h as u
} from "./DqA9KkXm.js";
const f = {
    class: "comment-item-wrap"
  },
  i = s({
    __name: "CommentItem",
    props: {
      type: {
        default: e.One
      },
      data: {
        default: null
      }
    },
    setup(s) {
      const i = s,
        y = o(i.type);
      return m((() => {
        y.value = r(i.type)
      })), (s, o) => (n(), l("div", f, [y.value === u(e).One ? (n(), p(a, {
        key: 0,
        data: i.data
      }, null, 8, ["data"])) : d("", !0), y.value === u(e).Two ? (n(), p(t, {
        key: 1,
        data: i.data
      }, null, 8, ["data"])) : d("", !0)]))
    }
  });
export {
  i as _
};
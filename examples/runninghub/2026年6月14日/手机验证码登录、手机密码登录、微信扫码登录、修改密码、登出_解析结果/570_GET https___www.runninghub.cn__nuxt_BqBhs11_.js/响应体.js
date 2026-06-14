import {
  a6 as s,
  aY as a,
  e as t,
  o as e,
  K as o,
  V as r,
  $ as c,
  h as l,
  ci as n,
  a0 as p,
  W as i,
  O as u
} from "./DqA9KkXm.js"; /* empty css        */
const d = {
    class: "header-nav"
  },
  h = {
    class: "back"
  },
  m = {
    class: "title"
  },
  k = {
    class: "extra"
  },
  v = u(s({
    __name: "rhH5HeaderNav",
    props: {
      title: {},
      showBack: {
        type: Boolean,
        default: () => !0
      },
      customUrl: {
        default: () => ""
      }
    },
    setup(s) {
      const u = a(),
        v = s,
        b = () => {
          if (v.customUrl) return u.push(v.customUrl);
          u.go(-1)
        };
      return (s, a) => (e(), t("div", d, [o("span", h, [s.showBack ? (e(), r(l(n), {
        key: 0,
        class: "tags-btn labels-wrap-right",
        onClick: b
      })) : c("", !0)]), o("span", m, p(v.title), 1), o("span", k, [i(s.$slots, "extra", {}, void 0, !0)])]))
    }
  }), [
    ["__scopeId", "data-v-b8ecc08e"]
  ]);
export {
  v as r
};
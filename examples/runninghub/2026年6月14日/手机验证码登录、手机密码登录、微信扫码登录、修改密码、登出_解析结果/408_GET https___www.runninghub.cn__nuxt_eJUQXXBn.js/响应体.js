import {
  _ as a
} from "./4cDCzH0C.js";
import {
  a6 as s,
  Q as e,
  l,
  al as t,
  aY as u,
  J as i,
  r as o,
  g as r,
  j as c,
  E as n,
  at as v,
  cF as m,
  V as d,
  o as p,
  Z as f,
  K as w,
  a0 as g,
  aq as k,
  e as _,
  $ as h,
  h as y,
  X as I,
  a3 as j,
  cz as b,
  O as C
} from "./DqA9KkXm.js";
import {
  f as N
} from "./D_9qqm-R.js";
import {
  c as $
} from "./BF4hCkmu.js";
const x = ["title"],
  M = {
    class: "post-img-filter"
  },
  O = ["src", "alt"],
  U = {
    class: "resource-type"
  },
  V = {
    class: "resource-version"
  },
  q = {
    class: "hover-wrap"
  },
  z = {
    class: "user"
  },
  E = {
    class: "title"
  },
  F = {
    key: 0,
    class: "like-count"
  },
  J = ["src"],
  K = {
    key: 0,
    class: "bottom-box"
  },
  L = {
    class: "user-info"
  },
  Q = {
    key: 0,
    class: "like-count"
  },
  S = ["src"],
  T = C(s({
    __name: "ModelListItem",
    props: {
      item: null
    },
    setup(s) {
      const {
        t: C
      } = e();
      l();
      const T = s,
        X = t(),
        Y = u(),
        {
          width: Z
        } = i(),
        A = o(null),
        B = o(!1),
        D = r((() => Z.value <= 600)),
        G = a => {
          Y.push({
            name: "user",
            params: {
              userId: a
            }
          })
        };
      return c((() => T.item), (a => {
        A.value = a
      }), {
        immediate: !0
      }), n((() => {
        A.value = v(T.item), B.value = m()
      })), (s, e) => {
        const l = a;
        return p(), d(l, {
          id: A.value?.id,
          class: "animate__animated animate__fadeIn waterfall-flow-list resource-item-wrap",
          to: `/model/public/${A.value?.id}`
        }, {
          default: f((() => [w("div", {
            class: "post-item-wrap",
            title: A.value?.resourceName
          }, [w("div", M, [w("img", {
            class: "post-img",
            src: A.value?.thumbnailUrl || A.value?.posterUrl,
            alt: A.value?.resourceName
          }, null, 8, O)]), w("div", U, g(A.value?.resourceType), 1), w("div", V, [w("span", null, g(A.value?.versions?.[0]?.version || ""), 1)]), w("div", q, [w("div", {
            class: k({
              "user-use-count-ugc": B.value,
              "user-use-count": !0
            })
          }, [w("div", z, [w("div", {
            class: k(B.value ? "output-name-hide" : "output-name")
          }, [w("h1", E, g(A.value?.resourceName), 1), B.value && "home" != y(X).name && !y(D) ? (p(), _("div", F, [w("img", {
            src: y($),
            class: "like-icon",
            alt: ""
          }, null, 8, J), w("span", null, g(y(N)(A.value?.statisticsInfo?.collectCount || 0)), 1)])) : h("", !0)], 2)]), B.value ? h("", !0) : (p(), _("div", K, [w("div", L, [w("div", {
            class: "img",
            style: j({
              backgroundImage: `url(${A.value?.owner?.avatar||y(b)})`
            }),
            onClick: e[0] || (e[0] = I((a => G(A.value?.owner?.id)), ["prevent"]))
          }, null, 4), w("div", {
            class: "name",
            onClick: e[1] || (e[1] = I((a => G(A.value?.owner?.id)), ["prevent"]))
          }, g(A.value?.owner?.name), 1)]), "home" == y(X).name || y(D) && !y(X).meta?.newStyleOnly ? h("", !0) : (p(), _("div", Q, [w("img", {
            src: y($),
            class: "like-icon",
            alt: ""
          }, null, 8, S), w("span", null, g(y(N)(A.value?.statisticsInfo?.collectCount || 0)), 1)]))]))], 2)])], 8, x)])),
          _: 1
        }, 8, ["id", "to"])
      }
    }
  }), [
    ["__scopeId", "data-v-76fa9e45"]
  ]);
export {
  T as M
};
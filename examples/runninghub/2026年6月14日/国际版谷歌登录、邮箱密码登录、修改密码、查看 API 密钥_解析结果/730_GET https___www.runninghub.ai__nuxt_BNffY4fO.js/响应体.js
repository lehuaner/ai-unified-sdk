import {
  B as e,
  a6 as a,
  b4 as t,
  eB as l,
  aY as s,
  al as i,
  r as o,
  g as n,
  E as c,
  I as r,
  b5 as u,
  p as A,
  Q as d,
  l as g,
  q as v,
  eo as f,
  D as m,
  h,
  j as y,
  e as C,
  o as p,
  K as w,
  $ as T,
  a1 as R,
  a2 as I,
  c7 as b,
  aq as k,
  a0 as x,
  O as M
} from "./DqA9KkXm.js";
import {
  M as B
} from "./Cy8b-Mzz.js";
const S = e("tagFilter", {
    state: () => ({
      activeTagId: [],
      oneCategoryActive: "all",
      twoCategoryList: [],
      lastSelectedTag: null,
      lastRoute: null
    }),
    actions: {
      setActiveTagId(e) {
        this.activeTagId = e
      },
      setOneCategoryActive(e) {
        this.oneCategoryActive = e
      },
      setTwoCategoryList(e) {
        this.twoCategoryList = e
      },
      setLastSelectedTag(e) {
        this.lastSelectedTag = e
      },
      setLastRoute(e) {
        this.lastRoute = e
      },
      clearAll() {
        this.activeTagId = [], this.oneCategoryActive = "all", this.twoCategoryList = [], this.lastSelectedTag = null, this.lastRoute = null
      }
    }
  }),
  N = {
    class: "tag-filter"
  },
  F = {
    class: "list"
  },
  U = ["onClick"],
  E = {
    class: "title"
  },
  V = ["src"],
  q = {
    key: 1,
    class: "category-h5-list"
  },
  Y = ["onClick"],
  H = {
    class: "twoCategory-wrap"
  },
  L = ["onClick"],
  O = {
    class: "expand-text"
  },
  Q = ["src"],
  G = M(a({
    name: "RhFilterTag",
    __name: "RhFilterTag",
    props: t({
      maxSelectCount: {
        default: 3
      },
      rang: {
        default: "MODEL"
      },
      routName: {
        default: ""
      },
      hideAll: {
        type: Boolean,
        default: !1
      }
    }, {
      modelValue: [],
      modelModifiers: {}
    }),
    emits: t(["twoCategoryShow"], ["update:modelValue"]),
    setup(e, {
      emit: a
    }) {
      const {
        apiTagTree: t
      } = l(), M = S(), G = s(), Z = i();
      o(null);
      const D = o(null),
        W = o(!1),
        j = o(),
        z = o("up"),
        P = a,
        X = () => {
          "down" === z.value ? z.value = "up" : z.value = "down"
        },
        J = n({
          get: () => M.activeTagId,
          set: e => M.setActiveTagId(e)
        }),
        K = o(null);
      c((() => {
        if (K.value = new ResizeObserver($), K.value?.observe(j.value), M.lastRoute === Z.fullPath && M.lastSelectedTag) de(M.lastSelectedTag);
        else {
          let e = Z?.query?.id;
          if ("string" == typeof e && e.includes("?") && (e = e.substring(0, e.indexOf("?"))), e) {
            const a = String(e).split(",");
            M.setActiveTagId(a), le.value.length > 0 && _(a)
          }
        }
      })), r((() => {
        K.value?.disconnect()
      }));
      const _ = e => {
          const a = e[0];
          if (a?.startsWith("all_")) {
            const e = a.replace("all_", ""),
              t = le.value.find((a => a.id === e));
            t && de(t)
          } else
            for (const t of le.value)
              if (t.childTags?.some((e => e.id === a))) {
                de(t);
                break
              }
        },
        $ = e => {
          e.forEach((e => {
            e.contentRect.height > 48 || e.target.lastElementChild?.offsetTop - e.target?.offsetTop > 8 ? W.value = !0 : W.value = !1
          }))
        },
        ee = u(e, "modelValue", []),
        {
          proxy: ae
        } = A(),
        {
          t: te
        } = d();
      g(), v((() => {
        let e = Z.query.id || "";
        e = e ? e.split(",") : [], J.value = e, ve()
      }));
      const le = o([]),
        se = o(null),
        ie = o(!1),
        oe = o(!1),
        ne = o([]);
      let ce = Z.query.id || "all";
      const re = o(function(e) {
          if ("string" != typeof e) return e;
          const a = e.indexOf("_");
          return -1 !== a && a < e.length - 1 ? e.substring(a + 1) : e
        }(ce)),
        ue = o([]),
        Ae = n((() => {
          let a = (le?.value ?? []).map((a => {
            const t = {
                ...a
              },
              l = Array.isArray(a?.childTags) ? [...a.childTags] : [];
            return !e.hideAll && l.length && l.unshift({
              id: "all_" + a.id,
              name: te("All")
            }), t.childTags = l, t
          }));
          return e.hideAll || a.unshift({
            id: "all",
            name: te("All"),
            childTags: []
          }), a
        }));
      f(se, (e => {
        ie.value = !1
      }));
      const de = a => {
          z.value = "up", re.value = a.id, J.value = ["all_" + a.id], ue.value = a?.childTags ?? [], m((() => {
            P("twoCategoryShow", {
              hidden: ue.value.length,
              twoCategoryRef: j
            })
          })), "all" === re.value && (J.value = []), ge(), setTimeout((() => {
            e.routName && (J.value.length > 0 ? G.replace({
              name: e.routName,
              query: {
                id: h(J).join(",")
              }
            }) : G.replace({
              name: e.routName
            }))
          }))
        },
        ge = () => {
          let e = J.value?.[0] ?? "";
          if (e.includes("all_")) {
            let a = e.replace("all_", "");
            le.value.map((e => {
              if (e.id === a) {
                let a = e.childTags.map((e => e.id));
                ee.value = a.filter((e => !e.includes("all_")))
              }
            }))
          } else ee.value = J.value
        },
        ve = async () => {
          le.value = await t({
            rang: e.rang
          }), ge()
        };
      y((() => Z.fullPath), (e => {
        M.setLastRoute(Z.fullPath)
      })), f(D, (() => {
        oe.value = !1
      }));
      const fe = () => {
          oe.value = !0
        },
        me = () => {
          m((() => {
            const e = ne.value.find((e => e && e.classList.contains("category-active")));
            if (e) {
              const a = e.parentNode,
                t = a.getBoundingClientRect(),
                l = e.getBoundingClientRect(),
                s = l.left - t.left,
                i = a.scrollLeft + s - (t.width / 2 - l.width / 2);
              a.scrollTo({
                left: i,
                behavior: "smooth"
              })
            }
          }))
        };
      return (a, t) => (p(), C("div", N, [w("div", F, [(p(!0), C(R, null, I(h(Ae), (e => (p(), C("div", {
        class: k(["category", {
          "category-active": re.value === e.id,
          "category-selected": !0
        }]),
        ref_for: !0,
        ref_key: "categoryItems",
        ref: ne,
        key: e.id,
        onClick: a => de(e)
      }, [w("div", E, x(e.name), 1)], 10, U)))), 128)), h(b)() ? (p(), C("div", {
        key: 0,
        class: "category-h5-btn",
        ref_key: "h5MenuRef",
        ref: D
      }, [w("img", {
        src: h(B),
        alt: "",
        onClick: fe
      }, null, 8, V)], 512)) : T("", !0), oe.value ? (p(), C("div", q, [(p(!0), C(R, null, I(h(Ae), (e => (p(), C("div", {
        class: k(["item", {
          "category-active": re.value === e.id,
          "category-selected": !0
        }]),
        onClick: a => (async e => {
          de(e), oe.value = !1, await m(), me()
        })(e),
        key: e.id
      }, x(e.name), 11, Y)))), 128))])) : T("", !0)]), w("div", H, [w("div", {
        class: k(`twoCategory  ${z.value}`),
        ref_key: "twoCategoryRef",
        ref: j
      }, [(p(!0), C(R, null, I(ue.value, (a => (p(), C("div", {
        class: k(["item", {
          "item-active": h(J)?.some?.((e => e === a.id))
        }]),
        onClick: t => (a => {
          J.value = [a], ge(), setTimeout((() => {
            e.routName && (J.value.length > 0 ? G.replace({
              name: e.routName,
              query: {
                id: h(J).join(",")
              }
            }) : G.replace({
              name: e.routName
            }))
          }))
        })(a.id),
        key: a.id
      }, x(a.name), 11, L)))), 128))], 2), W.value && ue.value.length ? (p(), C("div", {
        key: 0,
        class: "expand",
        onClick: X
      }, [w("span", O, x("down" === z.value ? h(te)("Ai.expand") : h(te)("Ai.PackUp")), 1), w("img", {
        src: "down" === z.value ? h("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAYAAAByDd+UAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAIZSURBVEiJ3dMxb9pAGMbx/2sjFCSGTshsXWofcofsYaiHSpU6tFLTIerSL1Ap+SRh7AdIlQ5sUZVs7pDOTIgzdMhQyRkYGTqAr0MxBWKDXZjyTKfz6X5+zmd47BGAXq/3pFarhcAB8FYpFe1jc631kTHmQkR+xXH8MgiC3xZAtVp9DhwCyhjzXWvt7Qm7EZGnQNtxHAfAAvB9/xboAoiIsyu6hNUBLMvqtFqtuwUIEMfxyTo6Go38fWCu656lz2V5cRiGlWazeQkcAxhjJiLySin1Yx/YA3AXtAgGS0eaJgiC6drx1o0xN1rrozxsOBy+LoJlNizbdDgcvpvNZl9FpLINy2yY0fQir2lZbGPDtRbnSZKcwr+mlmU5ZbEVUGv9Bqgrpb4UQYGDbVgYhhXHcT7Ytj12XffbAuz3+4e2bffm6zpKqcw3XUbTbMLSO2CMmQLPWq3WXfoN74HJfHyqtT7PAl3XPbMsq1MGAxCRcZIk40VDgCiK2saYa6A+n/ocx/GnIAim6xsOBoOPIjJRSnW3YcC9iASe5+kVMAftxnF8koVmZRv2ANwFLYJlgv+D9vv9um3bV8CLTRjk/Pie590CAX8vE8Bxs9m8DMOwkoNdF8FyG6aJokgZY0LAmU+tNF3C2kWwreAmtNFoHJTFCoF56HxcCisM5qBpCmOlwBy0FFYaTNEkSa5EZDKbzd77vv+z7B6PO38ATLWKUnmFCYgAAAAASUVORK5CYII=") : h("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAYAAAByDd+UAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHoSURBVEiJ3dSxbtNQFMbx/7E7MGRg6OCMDMSO/AjNgDcyIDFEQpXYeIHyHAz0IZA6wIjUbKlEHoABR8di6WY/QAYUJT0MxJHj2ImdhgG+zVe2f/rOtS/875G2D6iqb2ZfgV8iMgqCIPlr4Bq7ExEPwMwyEXnRBm0MlrE8bVHnSOwLMAUQEc/M7lTVPwlYhaVperlarYbHoHtHWodFUbQEiOO447ruLTCAZuOtbaiqF8C0DgMIw3DetmklqKoXZjYGzuuwCnTcBN0Bc0xEOoewIpqm6Sv+fEx70a09PAYrZjKZnHW73RtgBNV7umlYxhzHua7DVPVdkiRvyutRFC3TNL3c11QA4jj2HMf5WcR6vd77qhaq+hG4Wl9eB0Gwc19V04eHh+dhGM7zht4RGMDVem1vU+B8uVw+3TQEmM1mr82sE4bhpwbY3MyeiMjZoaae570VkSwIgvEWWJf1eD4UMREZmplnZjeH0HL2guW9yDHf96cAqjpqi9aCh7A8bdFKsClWQF8Cn4H8/61Fd8C2WJ4kSQZmdnsI3QKPxdqgG7ACy0Qk8n1fm2BN0c3RdgoMwPf9qYgMgfl6aetwyI+2geu63x6LFVNuambP+v3+vQOwWCx+AN8BPQUGW03vgWmWZdlj3/lv5DdsF5OyUntzmwAAAABJRU5ErkJggg=="),
        class: "expand-icon"
      }, null, 8, Q)])) : T("", !0)])]))
    }
  }), [
    ["__scopeId", "data-v-bff1aee3"]
  ]);
export {
  G as R
};
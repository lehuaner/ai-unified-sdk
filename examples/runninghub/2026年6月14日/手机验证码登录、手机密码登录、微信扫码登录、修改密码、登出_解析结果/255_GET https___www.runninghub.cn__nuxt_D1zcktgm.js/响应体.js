import {
  a6 as e,
  l as a,
  Q as l,
  aY as s,
  C as r,
  r as t,
  S as c,
  g as u,
  bp as o,
  bi as i,
  E as n,
  j as v,
  v as d,
  e as p,
  o as h,
  X as m,
  Y as f,
  $ as g,
  ao as y,
  Z as D,
  V as k,
  h as A,
  K as L,
  a0 as T,
  a1 as O,
  a2 as E,
  a3 as _,
  aq as M,
  D as R,
  M as S,
  O as W
} from "./DqA9KkXm.js";
import {
  s as w
} from "./DrjC7X8-.js";
import {
  convertCategoryTypeToApiType as x
} from "./DsArxQDg.js";
import {
  a as b
} from "./DeQB_Srb.js";
import {
  S as N
} from "./D2thPz91.js";
const $ = {
    key: 1,
    class: "api-header-search-clear-box"
  },
  C = ["src"],
  P = {
    key: 0,
    class: "api-header-search-loading"
  },
  I = {
    key: 1,
    class: "api-header-search-empty"
  },
  j = {
    key: 2,
    class: "api-header-search-results"
  },
  B = {
    class: "api-header-search-tabs"
  },
  F = {
    class: "tabs-wrapper"
  },
  H = ["onClick"],
  K = {
    class: "api-header-search-count"
  },
  z = {
    class: "api-header-search-count-badge"
  },
  q = {
    key: 0,
    class: "api-header-search-empty-in-tab"
  },
  Y = ["onClick"],
  Q = ["innerHTML"],
  U = ["innerHTML"],
  V = W(e({
    __name: "ApiHeaderSearch",
    props: {
      categoryType: {}
    },
    setup(e) {
      const W = a(),
        V = e,
        {
          t: X
        } = l(),
        Z = s(),
        {
          skuList: G
        } = r(),
        J = t(""),
        ee = t([]),
        ae = t(!1),
        le = t(!1),
        se = t(null),
        re = t(0),
        te = t(c.STANDARD_MODEL),
        ce = u((() => {
          const e = {
            [c.STANDARD_MODEL]: [],
            [c.WEBAPP]: [],
            [c.WORKFLOW]: []
          };
          return ee.value.forEach((a => {
            const l = a.categoryType || c.STANDARD_MODEL;
            e[l] && e[l].push(a)
          })), e
        })),
        ue = u((() => ce.value[te.value] || []));
      u((() => {
        switch (V.categoryType) {
          case c.STANDARD_MODEL:
            return {
              code: c.STANDARD_MODEL, name: W.value ? "models" : "模型"
            };
          case c.WEBAPP:
            return {
              code: c.WEBAPP, name: W.value ? "AI apps" : "ai应用"
            };
          case c.WORKFLOW:
            return {
              code: c.WORKFLOW, name: W.value ? "workflows" : "工作流"
            };
          default:
            return {
              code: c.STANDARD_MODEL, name: W.value ? "models" : "模型"
            }
        }
      }));
      const oe = o([{
          code: c.STANDARD_MODEL,
          name: W.value ? "models" : "模型"
        }, {
          code: c.WEBAPP,
          name: W.value ? "AI apps" : "ai应用"
        }, {
          code: c.WORKFLOW,
          name: W.value ? "workflows" : "工作流"
        }]),
        ie = t([]),
        ne = t([]),
        ve = t({
          left: "0px",
          width: "0px"
        }),
        de = t(!1),
        pe = (e, a, l) => {
          "item" === l ? (ie.value || (ie.value = []), ie.value[a] = e) : (ne.value || (ne.value = []), ne.value[a] = e)
        },
        he = () => {
          R((() => {
            setTimeout((() => {
              const e = oe.findIndex((e => e.code === te.value)),
                a = ne.value?.[e],
                l = ie.value?.[e];
              if (!a || !l) return;
              const s = a.offsetWidth,
                r = a.offsetLeft,
                t = l.offsetLeft + r;
              s > 0 && t >= 0 ? (ve.value = {
                left: `${t}px`,
                width: `${s}px`
              }, de.value = !0) : setTimeout((() => he()), 150)
            }), 0)
          }))
        },
        me = i((async e => {
          if (!e.trim()) return ee.value = [], void(ae.value = !1);
          ae.value = !0;
          try {
            const a = {
                categoryType: "",
                tagIds: [],
                search: e.trim(),
                categoryTagIds: [],
                owners: [],
                isCollected: !1,
                region: "",
                isWhitelist: !1,
                pageNum: 1,
                pageSize: 50
              },
              l = await G(a);
            if (console.log("skuList-=====", l), l) {
              ee.value = l.page.records, re.value = Math.min(parseInt(l.page.total || "0"), 50);
              const e = oe.find((e => (ce.value[e.code]?.length || 0) > 0));
              te.value = e?.code ?? oe[0].code
            } else ee.value = [], re.value = 0
          } catch (a) {
            console.error("搜索失败:", a), ee.value = [], re.value = 0
          } finally {
            ae.value = !1
          }
        }), 300);
      u((() => ue.value.length));
      const fe = () => {
          J.value.trim() ? me(J.value) : (ee.value = [], re.value = 0, ae.value = !1)
        },
        ge = () => {
          le.value = !0, S(1, {
            code: "P01007"
          }), J.value.trim() && 0 === ee.value.length && !ae.value && me(J.value)
        },
        ye = () => {
          setTimeout((() => {
            le.value = !1
          }), 200)
        },
        De = () => {
          J.value = "", ee.value = [], re.value = 0, te.value = c.STANDARD_MODEL, ae.value = !1, me.cancel()
        },
        ke = (e, a) => {
          if (!e) return "";
          const l = String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
          if (!a || !a.trim()) return l;
          const s = a.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
            r = new RegExp(`(${s})`, "gi");
          return l.replace(r, '<span style="color: #ccff00;">$1</span>')
        },
        Ae = e => {
          se.value && !se.value.contains(e.target) && (le.value = !1)
        };
      return n((() => {
        document.addEventListener("click", Ae), he()
      })), v([() => re.value, () => te.value], (() => {
        J.value && ee.value.length > 0 && he()
      })), d((() => {
        document.removeEventListener("click", Ae), me.cancel()
      })), (e, a) => {
        const l = N,
          s = y;
        return h(), p("div", {
          class: "api-header-search",
          ref_key: "searchContainerRef",
          ref: se,
          onClick: a[2] || (a[2] = m((() => {}), ["stop"]))
        }, [f(s, {
          value: J.value,
          "onUpdate:value": a[0] || (a[0] = e => J.value = e),
          placeholder: e.$t("Search") + "...",
          class: "api-header-search-input",
          size: "middle",
          maxlength: 100,
          onInput: fe,
          onFocus: ge,
          onBlur: ye
        }, {
          suffix: D((() => [ae.value ? (h(), k(l, {
            key: 0,
            size: "small"
          })) : J.value ? (h(), p("div", $, [f(A(b), {
            class: "api-header-search-clear",
            onClick: m(De, ["stop"])
          })])) : (h(), p("img", {
            key: 2,
            src: A(w),
            class: "api-header-search-icon"
          }, null, 8, C))])),
          _: 1
        }, 8, ["value", "placeholder"]), le.value && (ee.value.length > 0 || ae.value || J.value && !ae.value) ? (h(), p("div", {
          key: 0,
          class: "api-header-search-dropdown",
          onMousedown: a[1] || (a[1] = m((() => {}), ["prevent"]))
        }, [ae.value ? (h(), p("div", P, [f(l, {
          size: "small"
        }), L("span", null, T(e.$t("Common.Loading")), 1)])) : 0 === ee.value.length && J.value ? (h(), p("div", I, T(e.$t("NoData")), 1)) : (h(), p("div", j, [L("div", B, [L("div", F, [(h(!0), p(O, null, E(oe, ((e, a) => (h(), p("div", {
          key: e.code,
          class: M(["tab-item", {
            active: e.code === te.value
          }]),
          ref_for: !0,
          ref: e => pe(e, a, "item"),
          onClick: a => (e => {
            te.value = e.code
          })(e)
        }, [L("div", K, [L("span", {
          class: "api-header-search-count-text",
          ref_for: !0,
          ref: e => pe(e, a, "text")
        }, T(e.name), 513), L("span", z, T((ce.value[e.code] || []).length), 1)])], 10, H)))), 128)), L("div", {
          class: M(["tab-slider", {
            visible: de.value
          }]),
          style: _(ve.value)
        }, null, 6)])]), 0 === ue.value.length ? (h(), p("div", q, T(e.$t("NoData")), 1)) : (h(!0), p(O, {
          key: 1
        }, E(ue.value, (e => (h(), p("div", {
          key: e.id,
          class: "api-header-search-result-item",
          onClick: a => (e => {
            Z.push({
              name: "apiDetail",
              params: {
                id: e.id
              },
              query: x(e.categoryType)
            }), De(), le.value = !1
          })(e)
        }, [L("div", {
          class: "api-header-search-result-name",
          innerHTML: ke(e.name, J.value)
        }, null, 8, Q), L("div", {
          class: "api-header-search-result-desc",
          innerHTML: ke(e.description || "", J.value)
        }, null, 8, U)], 8, Y)))), 128))]))], 32)) : g("", !0)], 512)
      }
    }
  }), [
    ["__scopeId", "data-v-d86fabb7"]
  ]);
export {
  V as
  default
};
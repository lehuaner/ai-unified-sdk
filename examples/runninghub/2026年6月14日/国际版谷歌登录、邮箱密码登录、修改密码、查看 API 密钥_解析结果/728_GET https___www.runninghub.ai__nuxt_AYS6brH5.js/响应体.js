import {
  a6 as c,
  Q as e,
  l as a,
  aY as t,
  r as s,
  dQ as l,
  c9 as o,
  et as r,
  E as i,
  cF as p,
  G as n,
  F as u,
  v as g,
  aC as v,
  e as y,
  o as d,
  V as m,
  $ as _,
  aF as f,
  a1 as L,
  a2 as h,
  Z as C,
  an as x,
  c3 as w,
  K as A,
  Y as B,
  h as G,
  dR as V,
  O as b
} from "./DqA9KkXm.js";
import {
  A as M
} from "./BuezWYXh.js";
import {
  u as E
} from "./BnIyyqti.js";
const Z = {
    class: "resource-list-wrap",
    id: "aiListWrap"
  },
  k = {
    class: "empty-wrap",
    style: {
      "padding-top": "310px"
    }
  },
  q = b(c({
    __name: "AiListSeo",
    props: {
      open: {
        type: Boolean
      },
      type: {},
      label: {},
      sort: {},
      tagVal: {},
      sortVal: {
        default: ""
      },
      isSystem: {
        type: Boolean
      },
      searchVal: {},
      targetSreach: {},
      pageType: {},
      hideRadio: {
        type: Boolean
      },
      workflowId: {},
      baseModels: {},
      scrollParentId: {},
      itemWidth: {},
      apiType: {},
      uiType: {},
      sortTime: {},
      externalOpen: {
        type: Boolean,
        default: !0
      }
    },
    async setup(c) {
      let b, q;
      const {
        webappList: F
      } = E(), {
        t: P
      } = e();
      a();
      const T = c,
        S = t();
      s([]);
      const W = s(l(S.currentRoute.value.query.page) || 1),
        D = s(l(S.currentRoute.value.query.page) || 1),
        I = s(!1),
        R = s(null);
      s(0), s(0), s(0), s(null), s(0);
      const j = s([]);
      s();
      const O = s(!1),
        z = s(!1),
        H = async (c = !1) => {
          I.value = !0;
          try {
            if (W.value <= D.value) {
              const e = {
                  size: 30,
                  current: W.value,
                  search: T.searchVal,
                  tags: T.tagVal,
                  sort: T.sortVal,
                  ...T.sortTime?.value
                },
                a = await F(e);
              I.value = !1, a && (c && (j.value = []), D.value = Math.ceil(a.total / a.size), j.value = [...j.value, ...a.records], z.value = !j.value.length, W.value += 1)
            }
          } catch (e) {
            I.value = !1, j.value = [], z.value = !0, console.warn(e)
          }
        }, Q = c => {
          c.target === R.value && c.target.scrollHeight - c.target.scrollTop < 2 * c.target.clientHeight && (I.value || H())
        }, Y = () => {
          R.value = T.scrollParentId ? document.querySelector(T.scrollParentId) : document.querySelector("#aiListWrap")
        };
      return [b, q] = o((() => H())), await b, q(), r([() => T.tagVal, () => T.sortVal, () => T.searchVal, () => T.sortTime], (() => {
        (async () => {
          W.value = 1, D.value = 1, H(!0)
        })()
      }), {
        debounce: 200,
        maxWait: 1e3
      }), i((() => {
        O.value = p(), Y(), R.value?.removeEventListener("scroll", Q), R.value?.addEventListener("scroll", Q)
      })), n((() => {
        R.value && (R.value = document.querySelector("#aiListWrap"))
      })), u((() => {
        Y()
      })), g((() => {
        R.value && R.value.removeEventListener("scroll", Q)
      })), (c, e) => {
        const a = v("router-link"),
          t = V;
        return d(), y("div", Z, [(d(!0), y(L, null, h(j.value, ((e, a) => (d(), m(M, {
          class: "resource-item-wrap",
          key: c.sortVal + a,
          item: e,
          external: T.externalOpen
        }, null, 8, ["item", "external"])))), 128)), W.value - 1 >= 1 ? (d(), m(a, {
          key: 0,
          style: {
            display: "none"
          },
          to: {
            name: "home",
            query: {
              page: W.value - 1
            }
          }
        }, {
          default: C((() => e[0] || (e[0] = [x("上一页")]))),
          _: 1
        }, 8, ["to"])) : _("", !0), D.value > W.value ? (d(), m(a, {
          key: 1,
          style: {
            display: "none"
          },
          to: {
            name: "home",
            query: {
              page: 1 * W.value + 1
            }
          }
        }, {
          default: C((() => e[1] || (e[1] = [x("下一页")]))),
          _: 1
        }, 8, ["to"])) : _("", !0), f(A("div", k, [B(t, {
          image: G("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' fill='none' version='1.1' width='90' height='90' viewBox='0 0 90 90'%3e%3cdefs%3e%3clinearGradient x1='0.5' y1='0' x2='0.5' y2='1' id='master_svg0_109_09786'%3e%3cstop offset='0%25' stop-color='%233A3F47' stop-opacity='1'/%3e%3cstop offset='100%25' stop-color='%232A2D33' stop-opacity='0.7200000286102295'/%3e%3c/linearGradient%3e%3clinearGradient x1='0.5' y1='0' x2='0.5' y2='1' id='master_svg1_109_09786'%3e%3cstop offset='0%25' stop-color='%233A3F47' stop-opacity='1'/%3e%3cstop offset='100%25' stop-color='%232A2D33' stop-opacity='0.7200000286102295'/%3e%3c/linearGradient%3e%3clinearGradient x1='0.5' y1='0' x2='0.5' y2='0.8721142411231995' id='master_svg2_109_09795'%3e%3cstop offset='0%25' stop-color='%23BEC4CA' stop-opacity='1'/%3e%3cstop offset='100%25' stop-color='%23BEC4CA' stop-opacity='0'/%3e%3c/linearGradient%3e%3cclipPath id='master_svg3_269_08975'%3e%3crect x='22' y='11' width='44.000003814697266' height='44' rx='0'/%3e%3c/clipPath%3e%3cclipPath id='master_svg4_269_08976'%3e%3crect x='22' y='11' width='44' height='44' rx='0'/%3e%3c/clipPath%3e%3clinearGradient x1='0.5' y1='0' x2='0.5' y2='1' id='master_svg5_119_07924'%3e%3cstop offset='0%25' stop-color='%23BEC4CA' stop-opacity='1'/%3e%3cstop offset='100%25' stop-color='%23BEC4CA' stop-opacity='0'/%3e%3c/linearGradient%3e%3clinearGradient x1='0.5' y1='0' x2='0.5' y2='1' id='master_svg6_109_09792'%3e%3cstop offset='0%25' stop-color='%233B3F45' stop-opacity='1'/%3e%3cstop offset='100%25' stop-color='%233B3F45' stop-opacity='0.27000001072883606'/%3e%3c/linearGradient%3e%3c/defs%3e%3cg%3e%3cg style='opacity:0%3b'%3e%3crect x='0' y='0' width='90' height='90' rx='0' fill='%23D8D8D8' fill-opacity='1'/%3e%3c/g%3e%3cg%3e%3cpath d='M78%2c57L88%2c57L78%2c42L78%2c57Z' fill='url(%23master_svg0_109_09786)' fill-opacity='1'/%3e%3c/g%3e%3cg transform='matrix(-1%2c0%2c0%2c1%2c22%2c0)'%3e%3cpath d='M11%2c57L21%2c57L11%2c42L11%2c57Z' fill='url(%23master_svg1_109_09786)' fill-opacity='1'/%3e%3c/g%3e%3cg style='opacity:0.30000001192092896%3b'%3e%3cpath d='M11%2c84C11%2c87.3137%2c13.68629%2c90%2c17%2c90L72%2c90C75.3137%2c90%2c78%2c87.3137%2c78%2c84L78%2c6C78%2c2.68629%2c75.3137%2c0%2c72%2c0L17%2c0C13.68629%2c0%2c11%2c2.68629%2c11%2c6L11%2c84Z' fill='url(%23master_svg2_109_09795)' fill-opacity='1'/%3e%3c/g%3e%3cg clip-path='url(%23master_svg3_269_08975)'%3e%3cg clip-path='url(%23master_svg4_269_08976)'%3e%3cg%3e%3cg%3e%3c/g%3e%3cg%3e%3c/g%3e%3cg%3e%3cg style='opacity:0.30000001192092896%3b'%3e%3cpath d='M61.9712%2c22.54269L61.7311%2c25.01892L61.7073%2c25.19423C61.5972%2c25.71481%2c61.1374%2c26.08702%2c60.6052%2c26.086289999999998L57.7638%2c26.086289999999998C55.8491%2c26.086289999999998%2c54.447500000000005%2c24.7313%2c54.447500000000005%2c22.97913C54.447500000000005%2c22.8367%2c54.4567%2c22.68969%2c54.474900000000005%2c22.54269C54.730599999999995%2c20.58691%2c56.533%2c19%2c58.602%2c19L58.6842%2c19C60.7523%2c19%2c62.2269%2c20.58691%2c61.9712%2c22.54269ZM56.8918%2c29.0419L58.8293%2c29.0419C60.1757%2c29.0419%2c61.2266%2c30.206200000000003%2c61.0892%2c31.5455L59.915%2c43.073899999999995C59.7972%2c44.2338%2c58.8208%2c45.1164%2c57.655100000000004%2c45.1164L55.7167%2c45.1164C54.3708%2c45.116299999999995%2c53.32%2c43.952600000000004%2c53.456900000000005%2c42.6137L54.6311%2c31.084400000000002C54.7487%2c29.9242%2c55.7257%2c29.041600000000003%2c56.8918%2c29.0419ZM49.227599999999995%2c45.1164L46.5231%2c45.1164C45.491299999999995%2c45.1164%2c44.5901%2c44.371300000000005%2c44.3271%2c43.374300000000005L40.2421%2c27.92338C40.203900000000004%2c27.77947%2c40.0801%2c27.67464%2c39.9318%2c27.66077C39.7836%2c27.64691%2c39.6425%2c27.72696%2c39.5783%2c27.86129L34.32087%2c38.882000000000005C34.20889%2c39.1175%2c34.38053%2c39.389399999999995%2c34.64135%2c39.3896L39.3409%2c39.3896C40.175399999999996%2c39.3896%2c40.7251%2c40.2589%2c40.3672%2c41.0131L39.0588%2c43.768699999999995C38.6826%2c44.5612%2c37.8836%2c45.1164%2c37.0071%2c45.1164L28.27455%2c45.1164C26.603647%2c45.1164%2c25.504317%2c43.322199999999995%2c26.224725%2c41.8147L35.72242%2c21.9072C36.0995%2c21.11648%2c36.8966%2c20.6636%2c37.7722%2c20.6636L43.2269%2c20.6636C44.258700000000005%2c20.6636%2c45.1599%2c21.35753%2c45.422799999999995%2c22.35551L50.8738%2c42.9762C51.1602%2c44.0569%2c50.345600000000005%2c45.115899999999996%2c49.227599999999995%2c45.1164Z' fill='url(%23master_svg5_119_07924)' fill-opacity='1'/%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3cg%3e%3cpath d='M1%2c84C1%2c87.3137%2c3.68629%2c90%2c7%2c90L82%2c90C85.3137%2c90%2c88%2c87.3137%2c88%2c84L88%2c57L73.768%2c57C71.0928%2c57%2c68.7408%2c58.77109%2c68.0016%2c61.342150000000004L67.6234%2c62.657849999999996C66.8842%2c65.22891%2c64.5322%2c67%2c61.857%2c67L44.5%2c67L27.143%2c67C24.4678%2c67%2c22.1158%2c65.22891%2c21.3766%2c62.65784L20.9984%2c61.342150000000004C20.2592%2c58.77109%2c17.9072%2c57%2c15.232%2c57L1%2c57L1%2c84Z' fill='url(%23master_svg6_109_09792)' fill-opacity='1'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e"),
          description: G(P)("NoWebapp"),
          class: "empty-list"
        }, null, 8, ["image", "description"])], 512), [
          [w, z.value]
        ])])
      }
    }
  }), [
    ["__scopeId", "data-v-6eeb3dcd"]
  ]);
export {
  q as A
};
import {
  a6 as s,
  b4 as t,
  ea as a,
  Q as r,
  g as e,
  b5 as o,
  aF as i,
  c3 as m,
  e as p,
  o as j,
  aq as n,
  h as c,
  K as d,
  Y as l,
  Z as v,
  V as u,
  $ as f,
  a1 as b,
  a2 as y,
  O as h,
  aY as C,
  al as T,
  aC as g,
  W as _
} from "./DqA9KkXm.js";
import {
  C as k,
  a as w
} from "./DnKpWAJw.js";
import {
  T as H,
  _ as K
} from "./SM2Ihw-t.js";
import "./DfDQzrq-.js";
import "./CgTkT2-M.js"; /* empty css        */
import "./BDul21W_.js";
import "./ClU5L6og.js";
import "./DuwObkRW.js";
import "./D2thPz91.js";
import "./CuTTmdq_.js";
import "./2HXpwKUB.js"; /* empty css        */
import "./CoNBwMeP.js";
import "./CjDfX1Zy.js";
import "./CeKr9fni.js";
import "./Br3nA63A.js";
import "./C1262OH_.js";
import "./D_9qqm-R.js";
import "./CR8L9wKw.js";
import "./CtUcSXvr.js"; /* empty css        */ /* empty css        */
import "./DWN7NR18.js";
import "./B1uFfZ3O.js";
import "./BoxCd-2L.js"; /* empty css        */
import "./KBjY-Tao.js";
import "./DaauUQWt.js"; /* empty css        */ /* empty css        */
import "./DXt2qtY6.js";
import "./B_aS9q6k.js"; /* empty css        */
import "./Chd0Mz1I.js"; /* empty css        */
import "./DudbAUUx.js"; /* empty css        */ /* empty css        */ /* empty css        */ /* empty css        */
import "./rrZuidh7.js";
import "./UBo3FUxI.js";
import "./VMH815w8.js";
import "./V17qusUm.js";
import "./CGk6-r7i.js"; /* empty css        */
import "./BnbqxOZn.js";
import "./Bc7TV4R0.js";
import "./DujhOqnv.js";
import "./VPrdNIIw.js"; /* empty css        */ /* empty css        */
import "./Bb1gWbEh.js";
import "./BoKlnblb.js";
import "./DFkNItwV.js"; /* empty css        */
import "./BLFelhJw.js";
import "./7bobmYlj.js";
import "./APaPEUw_.js";
import "./C3DQFeiX.js";
import "./DGtVdfr5.js";
import "./BpAUtNU6.js";
import "./Eoywe-Nc.js";
import "./0OQQGrtr.js"; /* empty css        */
import "./Dr_t6bcq.js";
import "./Ck-r6MN1.js";
import "./CosKXAkU.js";
import "./T_sQfUXT.js"; /* empty css        */ /* empty css        */
import "./DJ54OP8g.js";
import "./CYjjx83D.js";
import "./C4jSYCpV.js"; /* empty css        */
import "./C59beoZ1.js"; /* empty css        */
import "./GZZrYIM0.js"; /* empty css        */ /* empty css        */
import "./B4e2z6yL.js";
import "./DxLN0Tho.js"; /* empty css        */
import "./WEXE2UfZ.js";
import "./BRIY9LGl.js";
import "./DD2xjmKI.js"; /* empty css        */
import "./B2uV4n0P.js";
import "./BYpRsLlY.js";
import "./CwWrsgyK.js";
import "./D6uxq2d4.js";
import "./WjHo6wh-.js";
import "./DgKzc9IL.js";
import "./BNM_APa3.js";
import "./B_v7XU9n.js";
import "./D9J3Un4W.js";
import "./Cjx5bttP.js";
const M = {
    class: "canvas-page-header-inner"
  },
  Y = h(s({
    __name: "CanvasPageHeader",
    props: t({
      hidden: {
        type: Boolean,
        default: !1
      },
      redirectTo: {
        default: "/projects"
      }
    }, {
      activeTab: {},
      activeTabModifiers: {}
    }),
    emits: ["update:activeTab"],
    setup(s) {
      const t = a(),
        {
          t: h
        } = r(),
        C = e((() => [{
          key: "camp",
          label: h("canvas.gatheringCamp") || "聚光营地"
        }, {
          key: "me",
          label: h("canvas.myCanvas") || "我的画布"
        }, {
          key: "team",
          label: h("canvas.teamTab") || "团队项目"
        }, {
          key: "recommend",
          label: h("canvas.commonWorkflows")
        }])),
        T = o(s, "activeTab");
      return (s, a) => {
        const r = K,
          e = H;
        return i((j(), p("div", {
          class: n(["canvas-page-header", {
            "is-new-version": c(t)
          }])
        }, [d("div", M, [l(k, {
          "redirect-to": s.redirectTo
        }, {
          default: v((() => [C.value.length > 0 ? (j(), u(e, {
            key: 0,
            activeKey: T.value,
            "onUpdate:activeKey": a[0] || (a[0] = s => T.value = s),
            class: "canvas-tabs",
            "more-icon": null
          }, {
            default: v((() => [(j(!0), p(b, null, y(C.value, (s => (j(), u(r, {
              key: s.key,
              tab: s.label
            }, null, 8, ["tab"])))), 128))])),
            _: 1
          }, 8, ["activeKey"])) : f("", !0)])),
          _: 1
        }, 8, ["redirect-to"]), l(w)])], 2)), [
          [m, !s.hidden]
        ])
      }
    }
  }), [
    ["__scopeId", "data-v-396766e3"]
  ]),
  B = {
    class: "canvas-page-layout-content"
  },
  L = h(s({
    __name: "CanvasPageLayout",
    props: {
      showHeader: {
        type: Boolean,
        default: !0
      },
      headerHidden: {
        type: Boolean,
        default: !1
      },
      redirectTo: {
        default: "/projects"
      }
    },
    setup(s) {
      const t = C(),
        a = T(),
        r = ["camp", "me", "team", "recommend"],
        o = {
          projectsCanvasMe: "me",
          projectsCanvasTeam: "team",
          projectsCanvasRecommend: "recommend",
          projectsCanvasCamp: "camp"
        },
        i = {
          me: "projectsCanvasMe",
          team: "projectsCanvasTeam",
          recommend: "projectsCanvasRecommend",
          camp: "projectsCanvasCamp"
        },
        m = e({
          get() {
            const s = a.name;
            if (o[s]) return o[s];
            const t = a.params?.id;
            return r.includes(t) ? t : ""
          },
          set(s) {
            if (!s) return;
            const a = i[s];
            a ? t.push({
              name: a
            }) : t.push({
              name: "infiniteCanvas",
              params: {
                id: s
              }
            })
          }
        });
      return (s, t) => {
        const a = g("router-view");
        return j(), p("div", {
          class: n(["canvas-page-layout", {
            "has-header": s.showHeader
          }])
        }, [s.showHeader ? (j(), u(Y, {
          key: 0,
          "active-tab": m.value,
          "onUpdate:activeTab": t[0] || (t[0] = s => m.value = s),
          hidden: s.headerHidden,
          "redirect-to": s.redirectTo
        }, null, 8, ["active-tab", "hidden", "redirect-to"])) : f("", !0), d("div", B, [_(s.$slots, "default", {}, (() => [l(a)]), !0)])], 2)
      }
    }
  }), [
    ["__scopeId", "data-v-f1d5df3a"]
  ]);
export {
  L as
  default
};
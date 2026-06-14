import {
  a6 as e,
  al as t,
  ed as o,
  g as r,
  ef as s,
  u as a,
  I as m,
  j as i,
  D as p,
  aC as l,
  e as n,
  o as j,
  a1 as c,
  K as u,
  Y as f,
  W as d,
  V as w,
  Z as h,
  dD as v,
  eg as y,
  aD as S,
  aq as g,
  a4 as k,
  $ as x,
  O as b
} from "./DqA9KkXm.js";
import H from "./D6_TPMnk.js";
import {
  c as A,
  a as _
} from "./D6hnY8eS.js";
import "./D6dLvoHM.js";
import "./NwUOTXpu.js";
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
import "./YSNgqltX.js";
import "./BR1yBUlt.js";
const I = "newStyleNavClick",
  P = b(e({
    __name: "index",
    setup(e) {
      const b = t(),
        P = o(),
        T = r((() => !!P.default));
      A(["newStyleExploreActiveTab", "newStyleShortFilmsState", "newStyleSearchActiveType"]);
      const C = s(),
        E = r((() => C.allCache)),
        D = new Set(["home", "explore", "aiApps", "workflowHome", "modelHome", "apiPage", "search"]),
        F = r((() => {
          switch (b.name) {
            case "home":
              return "home";
            case "explore":
              return "explore";
            case "aiApps":
              return "ai-apps";
            case "workflowHome":
              return "workflow";
            case "modelHome":
              return "model";
            case "apiPage":
              return "api";
            default:
              return "other"
          }
        })),
        N = r((() => "workflowHome" === b.name ? "workflow" : "")),
        V = new Set(["home", "explore", "aiApps", "workflowHome", "workspace", "user"]),
        Y = r((() => {
          const e = b.name;
          return "string" == typeof e && V.has(e)
        })),
        q = {
          explore: ["newStyleExploreActiveTab", "newStyleShortFilmsState"],
          search: ["newStyleSearchActiveType"]
        },
        B = a();
      let K = 0;
      return m((() => {
        K++
      })), i((() => b.fullPath), (async () => {
        await p();
        const e = document.getElementById("new-home-scroll");
        if (!e) return;
        const t = "string" == typeof b.name ? b.name : "";
        let o = null;
        try {
          o = sessionStorage.getItem(I)
        } catch {}
        if (o) {
          K++;
          try {
            sessionStorage.removeItem(I)
          } catch {}
          return t && (_((e => {
            switch (e) {
              case "home":
                return "home";
              case "explore":
                return "explore";
              case "aiApps":
                return "aiApps";
              case "workflowHome":
                return "workflowHome";
              case "modelHome":
                return "modelHome";
              case "apiPage":
                return "apiPage";
              case "search":
                return "search";
              default:
                return e
            }
          })(t)), (q[t] || []).forEach((e => {
            try {
              sessionStorage.removeItem(e)
            } catch {}
          }))), void e.scrollTo({
            top: 0
          })
        }
        t && D.has(t) ? K++ : (() => {
          const e = ++K,
            t = b.fullPath,
            o = B.hook("page:finish", (() => {
              o(), p((() => {
                if (e !== K) return;
                if (b.fullPath !== t) return;
                const o = document.getElementById("new-home-scroll");
                o?.scrollTo({
                  top: 0
                })
              }))
            }))
        })()
      })), (e, t) => {
        const o = l("router-view");
        return j(), n(c, null, [u("div", {
          id: "new-home-scroll",
          class: g(["h-screen w-full overflow-y-auto bg-[#000] pt-[72px]", {
            "has-mobile-bottom-nav": Y.value
          }])
        }, [f(H, {
          "active-nav": F.value,
          "active-nav-id": N.value
        }, null, 8, ["active-nav", "active-nav-id"]), T.value ? d(e.$slots, "default", {
          key: 0
        }, void 0, !0) : (j(), w(o, {
          key: 1
        }, {
          default: h((({
            Component: e,
            route: o
          }) => [(j(), w(v, {
            include: E.value
          }, [(j(), w(y, null, {
            fallback: h((() => t[0] || (t[0] = [u("div", {
              class: "flex items-center justify-center w-full h-[calc(100vh-64px)]"
            }, [u("div", {
              class: "w-8 h-8 border-4 border-[#ccff00] border-t-transparent rounded-full animate-spin"
            })], -1)]))),
            default: h((() => [(j(), w(S(e), {
              key: o.meta?.defaultRouteKey || o.name
            }))])),
            _: 2
          }, 1024))], 1032, ["include"]))])),
          _: 1
        }))], 2), f(o, {
          name: "modal"
        }, {
          default: h((({
            Component: e
          }) => [f(k, {
            name: "fade-fast"
          }, {
            default: h((() => [e ? (j(), w(S(e), {
              key: 0
            })) : x("", !0)])),
            _: 2
          }, 1024)])),
          _: 1
        })], 64)
      }
    }
  }), [
    ["__scopeId", "data-v-781921b3"]
  ]);
export {
  P as
  default
};
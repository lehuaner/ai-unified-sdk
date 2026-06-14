import {
  a6 as e,
  l as t,
  Q as r,
  bA as a,
  c5 as i,
  g as l,
  r as s,
  j as o,
  I as n,
  E as p,
  D as c,
  e as d,
  o as h,
  a1 as m,
  K as u,
  V as b,
  aF as x,
  c3 as f,
  h as v,
  a2 as w,
  Y as k,
  S as j,
  cS as g,
  Z as y,
  X as H,
  a4 as C,
  $ as A,
  an as N,
  a0 as _,
  aq as R,
  a5 as K,
  de as L,
  df as M,
  dg as S,
  dj as W,
  dk as D,
  i as I,
  O as P
} from "./DqA9KkXm.js";
import {
  _ as E
} from "./D6dLvoHM.js";
import {
  U as O
} from "./BDul21W_.js";
import z from "./D1zcktgm.js";
import {
  C as B
} from "./D9J3Un4W.js";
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
import "./DrjC7X8-.js";
import "./DsArxQDg.js";
import "./DeQB_Srb.js";
const T = {
    class: "api-home-header fixed top-0 left-0 right-0 z-[100] h-[56px] md:h-[72px] bg-[rgba(0,0,0,0.8)] backdrop-blur-[6px] border-b border-[rgba(255,255,255,0.05)]"
  },
  U = {
    class: "hidden md:flex items-center h-full px-[80px] max-w-[1920px] mx-auto gap-[28px]"
  },
  q = {
    class: "flex flex-1 min-w-0 items-center gap-[4px]"
  },
  G = ["onClick"],
  V = {
    key: 0,
    class: "nav-new-badge"
  },
  X = ["href", "onClick"],
  Y = {
    key: 0,
    class: "nav-new-badge"
  },
  F = {
    class: "api-home-search flex-shrink-0"
  },
  Q = {
    class: "flex items-center right-btn gap-[24px] flex-shrink-0"
  },
  Z = ["title"],
  $ = {
    class: "flex md:hidden items-center justify-between h-full px-[16px]"
  },
  J = {
    class: "flex items-center gap-[12px] min-w-0"
  },
  ee = ["aria-expanded"],
  te = {
    class: "flex items-center right-btn gap-[16px] flex-shrink-0"
  },
  re = ["title"],
  ae = {
    key: 0,
    class: "fixed inset-0 z-[100] flex md:hidden"
  },
  ie = {
    class: "flex-1 overflow-y-auto py-[12px]"
  },
  le = {
    key: 0,
    class: "api-drawer-group"
  },
  se = {
    class: "api-drawer-group-title"
  },
  oe = {
    key: 0,
    class: "api-drawer-new-badge"
  },
  ne = ["onClick"],
  pe = ["onClick"],
  ce = {
    key: 0,
    class: "api-drawer-new-badge"
  },
  de = P(e({
    __name: "ApiHomeHeader",
    setup(e) {
      const P = t(),
        {
          t: de
        } = r(),
        he = a(),
        me = i(),
        ue = e => {
          const t = (e.href || "").split("?")[0];
          return !(!t || "#" === t) && (me.path === t || me.path.startsWith(t + "/"))
        },
        be = l((() => [{
          label: de("ApiKey.HeaderNav.Console"),
          href: "/call-api/bill-task"
        }, {
          label: de("ApiKey.HeaderNav.Llm"),
          href: "/call-api/llm/models",
          isNew: !0,
          children: [{
            label: de("ApiKey.HeaderNav.LlmModels"),
            href: "/call-api/llm/models"
          }, {
            label: de("ApiKey.HeaderNav.LlmPlayground"),
            href: "/call-api/llm/playground"
          }, {
            label: de("ApiKey.HeaderNav.LlmLogs"),
            href: "/call-api/bill-task?tab=llmLogs"
          }]
        }, {
          label: de("ApiKey.HeaderNav.ModelApi"),
          href: "/call-api/search-api/standard-model?search="
        }, {
          label: de("ApiKey.HeaderNav.AppApi"),
          href: "/call-api/search-api/webapp?search="
        }, {
          label: de("ApiKey.HeaderNav.WorkflowApi"),
          href: "/call-api/search-api/workflow?search="
        }, {
          label: de("ApiKey.HeaderNav.ApiKeys"),
          href: "/enterprise-api/consumerApi"
        }, {
          label: de("ApiKey.HeaderNav.ApiPrice"),
          href: "/third-party-fees"
        }, {
          label: de("ApiKey.HeaderNav.DocCenter"),
          href: "#",
          isDoc: !0
        }, {
          label: de("ApiKey.HeaderNav.GoGithub"),
          href: "https://github.com/HM-RunningHub",
          children: [{
            label: de("ApiKey.HeaderNav.RhCli"),
            href: "https://github.com/HM-RunningHub/RH_CLI"
          }, {
            label: de("ApiKey.HeaderNav.RhSkills"),
            href: "https://github.com/HM-RunningHub/OpenClaw_RH_Skills"
          }, {
            label: de("ApiKey.HeaderNav.ComfyuiPlugin"),
            href: "https://github.com/HM-RunningHub/ComfyUI_RH_OpenAPI"
          }, {
            label: de("ApiKey.HeaderNav.AiDeveloperKit"),
            href: "https://github.com/HM-RunningHub/ComfyUI_RH_OpenAPI/tree/main/developer-kit"
          }]
        }])),
        xe = e => e.isDoc ? P.value ? W : D : e.href,
        fe = () => {
          he.push("/call-api")
        },
        ve = l((() => P.value ? "Back to RunningHub" : "返回 RunningHub")),
        we = () => {
          const e = I ? "https://www.runninghub.ai/" : "https://www.runninghub.cn/";
          window.location.href = e
        },
        ke = e => {
          const t = xe(e);
          t.startsWith("http") ? window.open(t, "_blank") : "#" !== t && (t.includes("/call-api/search-api/") ? window.location.href = t : he.push(t))
        },
        je = e => {
          const t = e.href;
          t && "#" !== t && (t.startsWith("http") ? (e => {
            e && window.open(e, "_blank")
          })(t) : he.push(t))
        },
        ge = s(!1),
        ye = () => {
          ge.value = !1, document.body.style.overflow = ""
        },
        He = () => {
          ge.value ? ye() : (ge.value = !0, document.body.style.overflow = "hidden")
        },
        Ce = () => {
          ye(), fe()
        };
      o((() => me.path), (() => {
        ge.value && ye()
      })), n((() => {
        document.body.style.overflow = ""
      }));
      const Ae = s(null),
        Ne = s(null),
        _e = s(!1),
        Re = s(!1),
        Ke = s(!1),
        Le = () => {
          const e = Ae.value;
          if (!e) return _e.value = !1, Re.value = !1, void(Ke.value = !1);
          const {
            scrollLeft: t,
            clientWidth: r,
            scrollWidth: a
          } = e, i = a > r + 2;
          if (_e.value = i, !i) return Re.value = !1, void(Ke.value = !1);
          Re.value = t > 2, Ke.value = t + r < a - 2
        },
        Me = () => {
          Le()
        },
        Se = e => {
          const t = Ae.value;
          if (!t) return;
          const r = Math.max(120, Math.round(.65 * t.clientWidth));
          t.scrollBy({
            left: e * r,
            behavior: "smooth"
          })
        };
      let We = null;
      const De = () => {
        Le()
      };
      return p((() => {
        Le(), window.addEventListener("resize", De);
        const e = Ae.value,
          t = Ne.value;
        "undefined" != typeof ResizeObserver && (We = new ResizeObserver((() => {
          Le()
        })), e && We.observe(e), t && We.observe(t))
      })), n((() => {
        window.removeEventListener("resize", De), We?.disconnect(), We = null
      })), o(be, (() => {
        c((() => Le()))
      })), (e, t) => {
        const r = M,
          a = L,
          i = S,
          l = g;
        return h(), d(m, null, [u("header", T, [u("div", U, [u("div", {
          class: "flex items-center gap-[8px] h-[30px] cursor-pointer flex-shrink-0",
          onClick: fe
        }, t[3] || (t[3] = [u("img", {
          src: E,
          alt: "RunningHub",
          class: "h-[18px] w-auto"
        }, null, -1), u("span", {
          class: "text-white text-[16px] font-black tracking-[0.64px] leading-[22px]"
        }, "API", -1)])), u("div", q, [x(u("button", {
          type: "button",
          class: "nav-scroll-arrow flex h-[32px] w-[28px] flex-shrink-0 items-center justify-center rounded-[8px] bg-white/5 text-[#d8d8d8] transition-colors hover:bg-white/10 hover:text-white",
          "aria-label": "Scroll nav left",
          onClick: t[0] || (t[0] = e => Se(-1))
        }, t[4] || (t[4] = [u("svg", {
          class: "h-[16px] w-[16px]",
          viewBox: "0 0 24 24",
          fill: "none",
          "aria-hidden": "true"
        }, [u("path", {
          d: "M14 6L8 12L14 18",
          stroke: "currentColor",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        })], -1)]), 512), [
          [f, v(_e) && v(Re)]
        ]), u("div", {
          ref_key: "navScrollRef",
          ref: Ae,
          class: "nav-scroll min-w-0 flex-1 overflow-x-auto py-[16px] -my-[16px]",
          onScrollPassive: Me
        }, [u("nav", {
          ref_key: "navScrollContentRef",
          ref: Ne,
          class: "flex items-center gap-[32px] min-w-max"
        }, [(h(!0), d(m, null, w(v(be), (e => (h(), d(m, {
          key: e.label
        }, [e.children && e.children.length ? (h(), b(i, {
          key: 0,
          placement: "bottomLeft",
          "overlay-class-name": "api-home-header-dropdown"
        }, {
          overlay: y((() => [k(a, null, {
            default: y((() => [(h(!0), d(m, null, w(e.children, (e => (h(), b(r, {
              key: e.label,
              onClick: t => je(e)
            }, {
              default: y((() => [N(_(e.label), 1)])),
              _: 2
            }, 1032, ["onClick"])))), 128))])),
            _: 2
          }, 1024)])),
          default: y((() => [u("a", {
            href: "#",
            class: R([{
              "nav-active": ue(e)
            }, "relative text-[#d8d8d8] text-[14px] font-normal tracking-[0.56px] leading-[22px] no-underline transition-colors hover:text-white whitespace-nowrap"]),
            onClick: H((t => je(e)), ["prevent"])
          }, [N(_(e.label) + " ", 1), e.isNew ? (h(), d("span", V, "NEW")) : A("", !0)], 10, G)])),
          _: 2
        }, 1024)) : (h(), d("a", {
          key: 1,
          href: xe(e),
          class: R([{
            "nav-active": ue(e)
          }, "relative text-[#d8d8d8] text-[14px] font-normal tracking-[0.56px] leading-[22px] no-underline transition-colors hover:text-white whitespace-nowrap"]),
          onClick: H((t => ke(e)), ["prevent"])
        }, [N(_(e.label) + " ", 1), e.isNew ? (h(), d("span", Y, "NEW")) : A("", !0)], 10, X))], 64)))), 128))], 512)], 544), x(u("button", {
          type: "button",
          class: "nav-scroll-arrow flex h-[32px] w-[28px] flex-shrink-0 items-center justify-center rounded-[8px] bg-white/5 text-[#d8d8d8] transition-colors hover:bg-white/10 hover:text-white",
          "aria-label": "Scroll nav right",
          onClick: t[1] || (t[1] = e => Se(1))
        }, t[5] || (t[5] = [u("svg", {
          class: "h-[16px] w-[16px]",
          viewBox: "0 0 24 24",
          fill: "none",
          "aria-hidden": "true"
        }, [u("path", {
          d: "M10 6L16 12L10 18",
          stroke: "currentColor",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        })], -1)]), 512), [
          [f, v(_e) && v(Ke)]
        ])]), u("div", F, [k(z, {
          categoryType: v(j).STANDARD_MODEL
        }, null, 8, ["categoryType"])]), u("div", Q, [u("button", {
          class: "header-back-btn",
          type: "button",
          title: v(ve),
          onClick: we
        }, [k(v(B))], 8, Z), k(l, null, {
          default: y((() => [k(O, {
            forceDefaultScene: "",
            apiHeader: ""
          })])),
          _: 1
        })])]), u("div", $, [u("div", J, [u("button", {
          type: "button",
          class: "mobile-menu-btn flex h-[32px] w-[32px] flex-shrink-0 items-center justify-center bg-transparent p-0 text-white",
          "aria-expanded": v(ge),
          "aria-label": "Menu",
          onClick: H(He, ["stop"])
        }, t[6] || (t[6] = [u("svg", {
          class: "h-[20px] w-[20px]",
          viewBox: "0 0 24 24",
          fill: "none",
          "aria-hidden": "true"
        }, [u("path", {
          d: "M4 6H20",
          stroke: "currentColor",
          "stroke-width": "2",
          "stroke-linecap": "round"
        }), u("path", {
          d: "M4 12H20",
          stroke: "currentColor",
          "stroke-width": "2",
          "stroke-linecap": "round"
        }), u("path", {
          d: "M4 18H20",
          stroke: "currentColor",
          "stroke-width": "2",
          "stroke-linecap": "round"
        })], -1)]), 8, ee), u("div", {
          class: "flex items-center gap-[6px] min-w-0 cursor-pointer",
          onClick: fe
        }, t[7] || (t[7] = [u("img", {
          src: E,
          alt: "RunningHub",
          class: "h-[16px] w-auto"
        }, null, -1), u("span", {
          class: "text-white text-[15px] font-black tracking-[0.6px] leading-[20px]"
        }, "API", -1)]))]), u("div", te, [u("button", {
          class: "header-back-btn",
          type: "button",
          title: v(ve),
          onClick: we
        }, [k(v(B))], 8, re), k(l, null, {
          default: y((() => [k(O, {
            forceDefaultScene: "",
            apiHeader: ""
          })])),
          _: 1
        })])])]), (h(), b(K, {
          to: "body"
        }, [k(C, {
          name: "api-drawer"
        }, {
          default: y((() => [v(ge) ? (h(), d("div", ae, [u("div", {
            class: "absolute inset-0 bg-black/60",
            onClick: ye
          }), u("div", {
            class: "api-drawer-content relative w-[300px] max-w-[85vw] h-full bg-[rgba(10,10,10,0.96)] backdrop-blur-[16px] border-r border-[rgba(255,255,255,0.08)] flex flex-col",
            onClick: t[2] || (t[2] = H((() => {}), ["stop"]))
          }, [u("div", {
            class: "flex items-center justify-between h-[56px] px-[20px] border-b border-[rgba(255,255,255,0.08)] flex-shrink-0"
          }, [u("div", {
            class: "flex items-center gap-[6px] cursor-pointer",
            onClick: Ce
          }, t[8] || (t[8] = [u("img", {
            src: E,
            alt: "RunningHub",
            class: "h-[16px] w-auto"
          }, null, -1), u("span", {
            class: "text-white text-[15px] font-black tracking-[0.6px]"
          }, "API", -1)])), u("div", {
            class: "flex h-[32px] w-[32px] items-center justify-center bg-transparent p-0 text-[#9ca3af] hover:text-white cursor-pointer",
            role: "button",
            "aria-label": "Close",
            onClick: ye
          }, t[9] || (t[9] = [u("svg", {
            class: "h-[20px] w-[20px]",
            viewBox: "0 0 24 24",
            fill: "none",
            "aria-hidden": "true"
          }, [u("path", {
            d: "M6 6L18 18",
            stroke: "currentColor",
            "stroke-width": "2",
            "stroke-linecap": "round"
          }), u("path", {
            d: "M18 6L6 18",
            stroke: "currentColor",
            "stroke-width": "2",
            "stroke-linecap": "round"
          })], -1)]))]), u("nav", ie, [(h(!0), d(m, null, w(v(be), (e => (h(), d(m, {
            key: e.label
          }, [e.children && e.children.length ? (h(), d("div", le, [u("div", se, [N(_(e.label) + " ", 1), e.isNew ? (h(), d("span", oe, "NEW")) : A("", !0)]), (h(!0), d(m, null, w(e.children, (e => (h(), d("button", {
            key: e.label,
            type: "button",
            class: "api-drawer-link api-drawer-link--child",
            onClick: t => (e => {
              ye(), je(e)
            })(e)
          }, _(e.label), 9, ne)))), 128))])) : (h(), d("button", {
            key: 1,
            type: "button",
            class: R(["api-drawer-link", {
              "api-drawer-link--active": ue(e)
            }]),
            onClick: t => (e => {
              ye(), ke(e)
            })(e)
          }, [N(_(e.label) + " ", 1), e.isNew ? (h(), d("span", ce, "NEW")) : A("", !0)], 10, pe))], 64)))), 128))])])])) : A("", !0)])),
          _: 1
        })]))], 64)
      }
    }
  }), [
    ["__scopeId", "data-v-6ee09c8c"]
  ]);
export {
  de as
  default
};
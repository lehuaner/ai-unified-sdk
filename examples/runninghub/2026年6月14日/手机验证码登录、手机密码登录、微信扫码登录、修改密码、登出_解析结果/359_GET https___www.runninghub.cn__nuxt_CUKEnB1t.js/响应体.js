import {
  a6 as e,
  r as a,
  e as l,
  o as n,
  K as i,
  a1 as r,
  a2 as s,
  aq as t,
  $ as o,
  a0 as u,
  X as m,
  O as p,
  l as c,
  T as d,
  aY as k,
  al as y,
  Q as h,
  bt as A,
  g as v,
  dj as f,
  dk as w,
  Y as C
} from "./DqA9KkXm.js";
const g = {
    class: "api-nav-menu"
  },
  L = {
    class: "menu-list"
  },
  _ = ["onClick"],
  b = {
    key: 0,
    class: "api-center-badge"
  },
  I = ["onClick"],
  K = p(e({
    __name: "ApiNavMenu",
    props: {
      menuList: {},
      currentMenuKey: {}
    },
    emits: ["menuClick", "childClick"],
    setup(e, {
      emit: p
    }) {
      const c = p,
        d = a("");
      return (e, a) => (n(), l("div", g, [i("div", L, [(n(!0), l(r, null, s(e.menuList, (a => (n(), l("div", {
        class: t(["menu-item", {
          active: e.currentMenuKey === a.key,
          open: d.value === a.key
        }]),
        key: a.key,
        onClick: e => (e => {
          e.children?.length && (d.value = d.value === e.key ? "" : e.key), c("menuClick", e.key)
        })(a)
      }, [i("span", null, u(a.name), 1), a.children?.length ? (n(), l("div", b, [(n(!0), l(r, null, s(a.children, (e => (n(), l("p", {
        key: e.key,
        onClick: m((l => ((e, a) => {
          d.value = "", c("childClick", {
            itemKey: e.key,
            child: a
          }), a.inplace || window.open(a.url, "_blank")
        })(a, e)), ["stop"])
      }, u(e.name), 9, I)))), 128))])) : o("", !0)], 10, _)))), 128))])]))
    }
  }), [
    ["__scopeId", "data-v-3c8e0402"]
  ]),
  M = {
    class: "call-api-header-ui"
  },
  R = p(e({
    __name: "CallApiHeaderUI",
    setup(e) {
      const a = c(),
        {
          dataLoginUserInfo: i,
          onShowLoginRegisterModal: r
        } = d("user"),
        s = k(),
        t = y(),
        {
          t: o
        } = h(),
        u = A(),
        m = v((() => "apiDetail" === t.name)),
        p = new Set(["llm-models", "llm-playground"]),
        g = v((() => [{
          key: "api-center",
          name: o("ApiLand.ApiCenter"),
          matchRoutes: ["callApiNew", "standardApi", "searchApi", "searchCategory", "apiDetail", "webappApi", "workflowApi", "apiLandCenter"],
          routeName: "apiLandCenter",
          children: [{
            key: "model",
            name: o("ApiKey.StandardModelAPI"),
            url: "/call-api/standard-api"
          }, {
            key: "webapp",
            name: o("ApiKey.AiApplicationAPI"),
            url: "/call-api/webapp-api"
          }, {
            key: "workflow",
            name: o("ApiKey.ComfyUIWorkflowAPI"),
            url: "/call-api/workflow-api"
          }]
        }, {
          key: "llm-console",
          name: o("llm.menu.root"),
          matchRoutes: ["llmModels", "llmPlayground", "llmLogs", "llmRoot"],
          children: [{
            key: "llm-models",
            name: o("llm.menu.models"),
            url: "/call-api/llm/models",
            inplace: !0
          }, {
            key: "llm-playground",
            name: o("llm.menu.playground"),
            url: "/call-api/llm/playground",
            inplace: !0
          }, {
            key: "llm-logs",
            name: o("llm.menu.logs"),
            url: "/call-api/bill-task?tab=llmLogs",
            inplace: !0
          }]
        }, {
          key: "bill-task",
          name: o("User.Console"),
          matchRoutes: ["apiBillAndTask"],
          routeName: "apiBillAndTask",
          requiresAuth: !0
        }, {
          key: "consumer-api",
          name: o("ApiLand.ConsumerApi"),
          matchRoutes: ["enterpriseApi"],
          routeName: "enterpriseApi",
          params: {
            currentType: "consumerApi"
          },
          requiresAuth: !0
        }, {
          key: "api-doc",
          name: o("ApiLand.ApiDoc"),
          matchRoutes: [],
          externalUrl: () => a.value ? f : w
        }, {
          key: "third-party-fees",
          name: o("ApiLand.ThirdPartyFees"),
          matchRoutes: ["thirdPartyFees"],
          routeName: "thirdPartyFees"
        }])),
        L = v((() => g.value.filter((e => "llm-console" !== e.key || u.whiteListConfig.llm_menu_show)).map((({
          key: e,
          name: a,
          children: l
        }) => ({
          key: e,
          name: a,
          children: l
        }))))),
        _ = v((() => {
          const e = t.name;
          return e ? g.value.find((a => a.matchRoutes.includes(e)))?.key ?? "" : ""
        })),
        b = e => {
          const a = g.value.find((a => a.key === e));
          if (!a) return;
          if (a.externalUrl) return void window.open(a.externalUrl(), "_blank");
          if (a.requiresAuth && !i?.userId) return void r();
          if ("llm-console" === a.key) return;
          if (!a.routeName) return;
          const l = {
            name: a.routeName,
            params: a.params
          };
          m.value && !a.inplaceMain ? window.open(s.resolve(l).href, "_blank") : s.push(l)
        },
        I = e => {
          const {
            itemKey: a,
            child: l
          } = e;
          if (!l.inplace) return;
          const n = g.value.find((e => e.key === a));
          !(n?.requiresAuth || "llm-console" === a && !p.has(l.key)) || i?.userId ? s.push(l.url) : r()
        };
      return (e, a) => (n(), l("div", M, [C(K, {
        menuList: L.value,
        currentMenuKey: _.value,
        onMenuClick: b,
        onChildClick: I
      }, null, 8, ["menuList", "currentMenuKey"])]))
    }
  }), [
    ["__scopeId", "data-v-8a4ec938"]
  ]);
export {
  R as
  default
};
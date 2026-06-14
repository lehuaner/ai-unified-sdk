import {
  a6 as e,
  Q as o,
  g as s,
  e as l,
  o as i,
  K as t,
  a0 as a,
  a1 as n,
  a2 as c,
  h as r,
  O as v
} from "./DqA9KkXm.js";
const p = {
    class: "dev-tools-section"
  },
  u = {
    class: "dev-tools-inner"
  },
  d = {
    class: "dev-tools-header"
  },
  h = {
    class: "dev-tools-title"
  },
  m = {
    href: "https://github.com/HM-RunningHub",
    target: "_blank",
    rel: "noopener noreferrer",
    class: "dev-tools-github-btn"
  },
  H = {
    class: "dev-tools-grid"
  },
  y = ["href"],
  g = {
    class: "dev-tool-card-top"
  },
  D = {
    class: "dev-tool-icon"
  },
  b = {
    class: "dev-tool-name"
  },
  T = {
    class: "dev-tool-desc"
  },
  A = v(e({
    __name: "DeveloperTools",
    setup(e) {
      const {
        t: v
      } = o(), A = s((() => [{
        key: "rhCli",
        icon: "⌨️",
        title: v("ApiKey.Home.DevTools.RhCli.Title"),
        desc: v("ApiKey.Home.DevTools.RhCli.Desc"),
        url: "https://github.com/HM-RunningHub/RH_CLI"
      }, {
        key: "rhSkills",
        icon: "🧩",
        title: v("ApiKey.Home.DevTools.RhSkills.Title"),
        desc: v("ApiKey.Home.DevTools.RhSkills.Desc"),
        url: "https://github.com/HM-RunningHub/OpenClaw_RH_Skills"
      }, {
        key: "comfyuiPlugin",
        icon: "🔌",
        title: v("ApiKey.Home.DevTools.ComfyuiPlugin.Title"),
        desc: v("ApiKey.Home.DevTools.ComfyuiPlugin.Desc"),
        url: "https://github.com/HM-RunningHub/ComfyUI_RH_OpenAPI"
      }, {
        key: "aiDeveloperKit",
        icon: "🛠️",
        title: v("ApiKey.Home.DevTools.AiDeveloperKit.Title"),
        desc: v("ApiKey.Home.DevTools.AiDeveloperKit.Desc"),
        url: "https://github.com/HM-RunningHub/ComfyUI_RH_OpenAPI/tree/main/developer-kit"
      }]));
      return (e, o) => (i(), l("section", p, [t("div", u, [t("div", d, [t("h2", h, a(e.$t("ApiKey.Home.DevToolsTitle")), 1), t("a", m, a(e.$t("ApiKey.Home.DevToolsGoGithub")) + " ↗ ", 1)]), t("div", H, [(i(!0), l(n, null, c(r(A), (e => (i(), l("a", {
        key: e.key,
        href: e.url,
        target: "_blank",
        rel: "noopener noreferrer",
        class: "dev-tool-card"
      }, [t("div", g, [t("div", D, a(e.icon), 1), o[0] || (o[0] = t("span", {
        class: "dev-tool-arrow"
      }, "↗", -1))]), t("h3", b, a(e.title), 1), t("p", T, a(e.desc), 1)], 8, y)))), 128))])])]))
    }
  }), [
    ["__scopeId", "data-v-a733c3b8"]
  ]);
export {
  A as
  default
};
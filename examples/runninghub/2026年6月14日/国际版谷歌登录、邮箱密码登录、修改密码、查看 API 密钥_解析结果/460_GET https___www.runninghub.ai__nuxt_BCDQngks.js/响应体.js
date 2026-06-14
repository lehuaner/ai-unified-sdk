import {
  _ as i
} from "./B5ZsDuM0.js";
import {
  a6 as n,
  e,
  o as t,
  K as o,
  Y as s,
  h as r,
  bw as f
} from "./DqA9KkXm.js";
import {
  _ as m
} from "./C1Ra5wTw.js";
import {
  _ as a
} from "./p5Ovjl7P.js";
const l = "" + new URL("invite-code-h5-bg-top.CuN9QU7P.png", import.meta.url).href,
  v = "" + new URL("invite-code-h5-bg-bottom.B2B9QCs2.png", import.meta.url).href,
  c = {
    class: "invite-mobile-container"
  },
  I = ["src"],
  p = ["src"],
  u = n({
    __name: "mobile",
    props: {
      inviteInfo: Object
    },
    emits: ["refreshInfo"],
    setup(n, {
      emit: u
    }) {
      const b = u;
      return (u, g) => (t(), e("div", c, [o("img", {
        class: "invite-m-bg",
        src: r(l),
        alt: ""
      }, null, 8, I), o("img", {
        class: "invite-m-bg invite-m-bg2",
        src: r(v),
        alt: ""
      }, null, 8, p), s(a, {
        inviteInfo: n.inviteInfo
      }, null, 8, ["inviteInfo"]), s(m, {
        inviteInfo: n.inviteInfo
      }, null, 8, ["inviteInfo"]), s(f, {
        inviteInfo: n.inviteInfo,
        onBindSuccess: g[0] || (g[0] = i => b("refreshInfo"))
      }, null, 8, ["inviteInfo"]), s(i, {
        inviteInfo: n.inviteInfo
      }, null, 8, ["inviteInfo"])]))
    }
  });
export {
  u as _
};
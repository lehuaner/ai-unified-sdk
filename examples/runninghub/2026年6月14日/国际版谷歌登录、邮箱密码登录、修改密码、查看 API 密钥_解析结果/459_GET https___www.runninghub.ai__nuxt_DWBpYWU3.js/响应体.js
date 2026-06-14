import {
  a6 as e,
  er as i,
  T as n,
  r as s,
  g as t,
  bp as o,
  c6 as a,
  V as r,
  e as f,
  h as v,
  c7 as l,
  o as m,
  K as d,
  Y as p,
  $ as I,
  Z as c,
  an as u,
  a0 as j,
  cS as g
} from "./DqA9KkXm.js";
import {
  _ as C
} from "./BCDQngks.js";
import {
  _
} from "./B5ZsDuM0.js";
import {
  _ as y,
  M as b
} from "./p5Ovjl7P.js";
import {
  _ as h
} from "./C1Ra5wTw.js";
import k from "./CrblIwH4.js";
import "./SM2Ihw-t.js";
import "./DgKzc9IL.js";
import "./VPrdNIIw.js";
import "./BNM_APa3.js";
import "./Cjx5bttP.js";
import "./UBo3FUxI.js";
import "./CwWQRpKf.js";
import "./BzVE8tDt.js";
const R = "" + new URL("invite-pc-bg.DTwmDPvj.png", import.meta.url).href,
  U = {
    key: 1,
    class: "invite-wrap p-4"
  },
  w = ["src"],
  L = {
    class: "invite-container"
  },
  P = {
    key: 0,
    class: "become-rh-partner medal"
  },
  x = ["src"],
  D = e({
    __name: "index",
    setup(e) {
      const {
        getInviteInfo: D
      } = i(), {
        dataLoginUserInfo: K
      } = n("user"), T = s(), $ = t((() => !!K.isKOL)), H = o({
        usedInviteCode: "",
        inviteCode: "",
        inviteCodeUsed: !1,
        inviteConfig: "{}"
      }), M = async () => {
        let e = await D({});
        console.log("getInviteInfo", e), H.inviteCode = e.inviteCode, H.inviteCodeUsed = e.inviteCodeUsed, H.inviteConfig = e.inviteConfig, H.usedInviteCode = e.usedInviteCode
      };
      M();
      const O = a();
      return (e, i) => {
        const n = g;
        return v(l)(v(O)) ? (m(), r(C, {
          key: 0,
          inviteInfo: H,
          onRefreshInfo: M
        }, null, 8, ["inviteInfo"])) : (m(), f("div", U, [d("img", {
          class: "invite-bg",
          src: v(R),
          alt: ""
        }, null, 8, w), d("div", L, [p(y, {
          inviteInfo: H
        }, null, 8, ["inviteInfo"]), v(K).userId ? (m(), r(n, {
          key: 0
        }, {
          default: c((() => [v($) ? (m(), f("div", P, [d("img", {
            src: v(b),
            alt: ""
          }, null, 8, x), i[0] || (i[0] = u()), d("span", null, j(e.$t("Invite.RHPartner")), 1)])) : I("", !0)])),
          _: 1
        })) : I("", !0), p(h, {
          inviteInfo: H,
          onRefreshInfo: M
        }, null, 8, ["inviteInfo"]), p(k, {
          inviteInfo: H,
          ref_key: "promotionPartnerRef",
          ref: T
        }, null, 8, ["inviteInfo"]), p(_, {
          inviteInfo: H
        }, null, 8, ["inviteInfo"])])]))
      }
    }
  });
export {
  D as
  default
};
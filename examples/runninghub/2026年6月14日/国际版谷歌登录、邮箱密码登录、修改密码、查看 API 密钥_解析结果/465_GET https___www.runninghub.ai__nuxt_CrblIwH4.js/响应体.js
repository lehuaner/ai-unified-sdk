import {
  a6 as n,
  T as t,
  dm as i,
  p as e,
  Q as s,
  l as a,
  g as r,
  c6 as o,
  r as c,
  e as l,
  o as d,
  Y as v,
  aE as p,
  Z as m,
  K as f,
  a0 as u,
  h as I,
  i as C,
  an as P,
  O as g
} from "./DqA9KkXm.js";
import {
  C as $,
  a as b,
  P as h
} from "./BzVE8tDt.js";
const w = {
    class: "my-invite-code"
  },
  _ = {
    class: "partner-modal-content"
  },
  k = {
    class: "partner-title"
  },
  y = {
    class: "partner-desc"
  },
  E = {
    class: "partner-condition"
  },
  T = {
    class: "partner-condition-title"
  },
  U = {
    key: 0,
    class: "partner-condition-list"
  },
  q = {
    class: "partner-condition-item"
  },
  x = ["src"],
  N = {
    class: "partner-condition-item"
  },
  A = ["src"],
  B = {
    key: 1,
    class: "partner-condition-list"
  },
  F = {
    class: "partner-condition-item"
  },
  j = ["src"],
  O = {
    class: "partner-benefit"
  },
  S = {
    class: "partner-benefit-title"
  },
  G = {
    class: "partner-benefit-list"
  },
  L = {
    class: "partner-benefit-item"
  },
  M = ["src"],
  R = {
    class: "partner-benefit-item"
  },
  V = ["src"],
  D = {
    class: "partner-benefit-item"
  },
  J = ["src"],
  K = {
    key: 0,
    class: "partner-qrcode"
  },
  Q = ["src"],
  W = {
    class: "qrcode-tip"
  },
  Y = {
    key: 1,
    class: "partner-qrcode"
  },
  Z = {
    class: "qrcode-tip"
  },
  z = g(n({
    __name: "PromotionPartner",
    props: {
      inviteInfo: Object
    },
    emits: ["refreshInfo"],
    setup(n, {
      expose: g,
      emit: z
    }) {
      const H = n,
        {
          dataLoginUserInfo: X,
          onGetUserInfo: nn,
          onShowLoginRegisterModal: tn
        } = t("user");
      i();
      const {
        proxy: en
      } = e(), {
        t: sn
      } = s();
      a(), r((() => "en_US" === X.userFlag || !X.userFlag)), r((() => H.inviteInfo?.inviteConfig && JSON.parse(H.inviteInfo?.inviteConfig) || {})), o();
      const an = c(!1),
        rn = () => {
          window.open("https://discord.com/invite/NwsCCVFU9a", "_blank")
        };
      return g({
        handlePartner: () => {
          X.userId ? an.value = !0 : tn()
        }
      }), (n, t) => {
        const i = p;
        return d(), l("div", w, [v(i, {
          class: "bind-invite-code-modal",
          centered: "",
          open: an.value,
          "onUpdate:open": t[0] || (t[0] = n => an.value = n),
          footer: null,
          width: "600px"
        }, {
          default: m((() => [f("div", _, [f("div", k, u(n.$t("Invite.PartnerTitle")), 1), f("div", y, u(n.$t("Invite.PartnerGreeting")), 1), f("div", E, [f("div", T, u(("isEn" in n ? n.isEn : I(C)) ? n.$t("Invite.PartnerConditionTitleAI") : n.$t("Invite.PartnerConditionTitle")), 1), ("isEn" in n ? n.isEn : I(C)) ? (d(), l("div", B, [f("div", F, [f("img", {
            class: "icon",
            src: I($),
            alt: "icon"
          }, null, 8, j), P(" " + u(n.$t("Invite.PartnerConditionAI")), 1)])])) : (d(), l("div", U, [f("div", q, [f("img", {
            class: "icon",
            src: I($),
            alt: "icon"
          }, null, 8, x), P(" " + u(n.$t("Invite.PartnerConditionCN_1")), 1)]), f("div", N, [f("img", {
            class: "icon",
            src: I($),
            alt: "icon"
          }, null, 8, A), P(" " + u(n.$t("Invite.PartnerConditionCN_2")), 1)])]))]), f("div", O, [f("div", S, u(n.$t("Invite.PartnerBenefitTitle")), 1), f("div", G, [f("div", L, [f("img", {
            class: "icon-crown",
            src: I(b),
            alt: "icon"
          }, null, 8, M), P(" " + u(n.$t("Invite.PartnerBenefit1")), 1)]), f("div", R, [f("img", {
            class: "icon-crown",
            src: I(b),
            alt: "icon"
          }, null, 8, V), P(" " + u(n.$t("Invite.PartnerBenefit2")), 1)]), f("div", D, [f("img", {
            class: "icon-crown",
            src: I(b),
            alt: "icon"
          }, null, 8, J), P(" " + u(n.$t("Invite.PartnerBenefit3")), 1)])])]), ("isEn" in n ? n.isEn : I(C)) ? (d(), l("div", Y, [f("div", Z, [f("p", null, u(n.$t("Invite.PartnerCallToAction")), 1), f("p", null, [P(u(n.$t("Invite.PartnerContactDiscord")) + "(", 1), f("span", {
            class: "discord-link",
            onClick: rn
          }, "https://discord.com/invite/NwsCCVFU9a"), t[1] || (t[1] = P(") "))]), f("p", null, [P(u(n.$t("Invite.PartnerContact")) + " ", 1), t[2] || (t[2] = f("span", {
            style: {
              color: "#efefef"
            }
          }, "Max-Runninghub", -1))])])])) : (d(), l("div", K, [f("img", {
            class: "qrcode-img",
            src: I(h),
            alt: "二维码"
          }, null, 8, Q), f("div", W, [f("p", null, u(n.$t("Invite.PartnerCallToAction")), 1), f("p", null, u(n.$t("Invite.PartnerContactWechat")), 1)])]))])])),
          _: 1
        }, 8, ["open"])])
      }
    }
  }), [
    ["__scopeId", "data-v-bac8b809"]
  ]);
export {
  z as
  default
};
import {
  a6 as n,
  T as e,
  dm as i,
  p as t,
  Q as s,
  l as o,
  g as c,
  c6 as a,
  r as l,
  e as v,
  o as d,
  Y as r,
  aE as u,
  Z as f,
  bw as I,
  h as m,
  c7 as g,
  K as p,
  a0 as b,
  ap as C,
  an as y,
  ex as L,
  aq as X,
  V as w,
  $ as k,
  R as A
} from "./DqA9KkXm.js";
import {
  R as h
} from "./CwWQRpKf.js";
const x = "" + new URL("invite-m-fangbg.D16Q5qYE.png", import.meta.url).href,
  z = {
    class: "my-invite-code"
  },
  B = {
    key: 0,
    class: "mic-m-container m-block"
  },
  T = ["src"],
  W = {
    class: "m-block-title"
  },
  Z = {
    class: "d-flex mt-2"
  },
  O = {
    class: "code-text h4 mb-0 me-6"
  },
  S = {
    class: "gray-content"
  },
  U = {
    key: 1,
    class: "mic-pc-container d-flex"
  },
  P = {
    class: "invite-code-block"
  },
  Q = ["src"],
  j = {
    class: "ic-content"
  },
  R = {
    class: "d-flex align-items-center justify-content-between"
  },
  V = {
    class: "ic-block-title"
  },
  D = {
    class: "mt-7 d-flex align-items-center"
  },
  Y = {
    class: "code-text h4 mb-0 me-6"
  },
  E = ["src"],
  H = {
    class: "invite-code-block right-block"
  },
  N = ["src"],
  F = {
    class: "ic-content"
  },
  K = {
    class: "d-flex align-items-center justify-content-between"
  },
  q = {
    class: "ic-block-title"
  },
  G = ["src"],
  M = {
    class: "gray-content w-100"
  },
  J = {
    class: "inner-text"
  },
  $ = n({
    __name: "MyInviteCode",
    props: {
      inviteInfo: Object
    },
    emits: ["refreshInfo"],
    setup(n, {
      emit: $
    }) {
      const _ = n,
        {
          dataLoginUserInfo: nn,
          onGetUserInfo: en,
          onShowLoginRegisterModal: tn
        } = e("user"),
        sn = i(),
        on = $,
        {
          proxy: cn
        } = t(),
        {
          t: an
        } = s();
      o();
      const ln = c((() => _.inviteInfo?.inviteConfig && JSON.parse(_.inviteInfo?.inviteConfig) || {})),
        vn = a(),
        dn = l(!1),
        rn = async () => {
          if (nn.userId) try {
            const n = _.inviteInfo?.inviteCode;
            await navigator.clipboard.writeText(n), A.success(an("Invite.CopyLinkSuccess"))
          } catch (n) {
            A.error("复制失败，请手动复制")
          } else tn()
        }, un = () => {
          dn.value = !1, on("refreshInfo")
        }, fn = () => {
          if (!nn.userId) return void tn();
          const n = an("Invite.linkTip", {
            inviteCode: _.inviteInfo?.inviteCode,
            amount: ln.value?.gainCoin?.inviteeCoin,
            url: sn.value.origin
          });
          navigator.clipboard.writeText(n), A.success(an("Invite.InvitationLink"))
        };
      return (e, i) => {
        const t = u,
          s = C;
        return d(), v("div", z, [r(t, {
          class: "bind-invite-code-modal",
          centered: "",
          open: dn.value,
          "onUpdate:open": i[0] || (i[0] = n => dn.value = n),
          footer: null,
          width: "580px"
        }, {
          default: f((() => [r(I, {
            onBindSuccess: un,
            inviteInfo: n.inviteInfo
          }, null, 8, ["inviteInfo"])])),
          _: 1
        }, 8, ["open"]), m(g)(m(vn)) ? (d(), v("div", B, [p("img", {
          class: "m-block-bg",
          src: m(x),
          alt: ""
        }, null, 8, T), p("div", null, [p("div", W, b(e.$t("Invite.MyInviteCode")), 1), p("div", Z, [p("span", O, b(n.inviteInfo?.inviteCode), 1), r(s, {
          type: "link",
          class: "rh-button text-success p-0",
          onClick: rn
        }, {
          default: f((() => [y(b(e.$t("Invite.CopyLink")), 1)])),
          _: 1
        })]), p("div", S, b(e.$t("Invite.linkTip", {
          inviteCode: n.inviteInfo?.inviteCode,
          amount: ln.value?.gainCoin?.inviteeCoin,
          url: m(sn).origin
        })), 1), r(s, {
          type: "primary",
          shape: "round",
          class: "rh-button w-100 text-black mt-5 p-0 fs18",
          onClick: fn
        }, {
          default: f((() => [y(b(e.$t("Invite.CopyShareLink")), 1)])),
          _: 1
        })])])) : (d(), v("div", U, [p("div", P, [p("img", {
          class: "ic-block-bg",
          src: m(L),
          alt: ""
        }, null, 8, Q), p("div", j, [p("div", R, [p("div", V, b(e.$t("Invite.InviteCode")), 1), p("div", {
          class: X(["text-primary", {
            "disabled-btn": n.inviteInfo?.inviteCodeUsed
          }]),
          onClick: i[1] || (i[1] = e => n.inviteInfo?.inviteCodeUsed ? "" : void(nn.userId ? dn.value = !0 : tn()))
        }, b(n.inviteInfo?.inviteCodeUsed ? e.$t("Invite.AlreadyBoundBtn", {
          inviteCode: n.inviteInfo?.usedInviteCode
        }) : e.$t("Invite.FillInviteCode")), 3)]), p("div", D, [p("span", Y, b(n.inviteInfo?.inviteCode), 1), n.inviteInfo?.inviteCode ? (d(), w(s, {
          key: 0,
          type: "link",
          class: "copy-link-button text-success p-0",
          onClick: rn
        }, {
          default: f((() => [p("img", {
            class: "copy-bg",
            src: m("data:image/png;base64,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"),
            alt: ""
          }, null, 8, E), y(" " + b(e.$t("Invite.CopyLink")), 1)])),
          _: 1
        })) : k("", !0)])])]), p("div", H, [p("img", {
          class: "ic-block-bg",
          src: m(L),
          alt: ""
        }, null, 8, N), p("div", F, [p("div", K, [p("div", q, b(e.$t("Invite.InviteFriendLink")), 1), p("div", {
          class: "copy-share-btn",
          onClick: fn
        }, [y(b(e.$t("Invite.CopyShareLink")) + " ", 1), p("img", {
          class: "ic-icon ms-1",
          src: m(h),
          alt: ""
        }, null, 8, G)])]), p("div", M, [p("span", J, b(e.$t("Invite.linkTip", {
          inviteCode: n.inviteInfo?.inviteCode,
          amount: ln.value?.gainCoin?.inviteeCoin,
          url: m(sn).origin
        })), 1)])])])]))])
      }
    }
  });
export {
  $ as _
};
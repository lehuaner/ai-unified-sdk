import {
  a6 as e,
  b4 as a,
  P as s,
  b5 as t,
  p as i,
  Q as l,
  l as n,
  r as c,
  e as o,
  o as r,
  aq as d,
  $ as u,
  Y as g,
  K as m,
  h as v,
  a3 as p,
  ap as A,
  Z as k,
  an as f,
  a0 as I,
  R as b,
  c7 as w,
  cc as U,
  aY as h,
  T as y,
  aH as C,
  g as x,
  E as L,
  a_ as S,
  aK as F,
  aQ as N,
  fw as Q,
  cg as R,
  O as V
} from "./DqA9KkXm.js";
import {
  r as E
} from "./BqBhs11_.js";
const B = {
    for: "uploadInput"
  },
  J = e({
    __name: "ChangeAvatar",
    props: a({
      modelValue: {},
      direction: {
        default: "horizontal"
      },
      nickName: {}
    }, {
      modelValue: {},
      modelModifiers: {}
    }),
    emits: a(["update:modelValue"], ["update:modelValue"]),
    setup(e, {
      emit: a
    }) {
      const {
        editUser: U
      } = s(), h = e, y = t(e, "modelValue"), C = a, {
        proxy: x
      } = i(), {
        t: L
      } = l();
      n();
      const S = c(""),
        F = c(),
        N = () => F.value.click(),
        Q = e => {
          const a = e.target.files[0],
            {
              type: s,
              size: t
            } = a;
          if (!/(png|jpeg|jpg|gif)$/gim.test(s)) return void b.error(L("User.OnlySupports"));
          if (t > 2097152) return void b.error(L("User.ImageLarge"));
          const i = new FileReader;
          i.readAsDataURL(a), i.onload = e => {
            S.value = e.target.result, w() ? R(a) : C("update:modelValue", a)
          }
        },
        R = e => {
          if (!h.nickName) return void b.error(L("Error.NicknameRequired"));
          const a = new FormData;
          a.append("headIcon", e), a.append("nickName", h.nickName), U(a).then((e => {
            b.success(L("Success"))
          }))
        };
      return (e, a) => {
        const s = A;
        return r(), o("div", {
          class: d(["change-avatar", h.direction])
        }, [v(S) || y.value ? (r(), o("div", {
          key: 0,
          class: "img",
          style: p({
            backgroundImage: `url(${v(S)||y.value})`
          })
        }, null, 4)) : u("", !0), g(s, {
          class: "rh-button",
          onClick: N
        }, {
          default: k((() => [f(I(e.$t("User.ModifiedHead")), 1)])),
          _: 1
        }), m("label", B, [m("input", {
          type: "file",
          id: "uploadInput",
          ref_key: "uploadFile",
          ref: F,
          onChange: Q,
          accept: "image/*"
        }, null, 544)])], 2)
      }
    }
  }),
  j = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAIqSURBVFiF7ZaxaxRREIe/2bcXLnBiioCFGkmw0E6wsIjFWdgLxngkaFhy4HVaCFqk2E7/AIOgJ8uBMSgKprCyOIQLKEFsFQQFCxO0UAjcQfLeWJi7S4jJrrecCt6vWt7Om9+3782wA/+7JElQGFb9gyPLUyAnU5kJL2W9XgmCoJEYIAyr/tDIynOFfBrztrTm2cbpJoQfF75/+HNB8fKqLFjnrjukEbfnV8r4xhd1Icik9fqLwK1EAJ6YUVAQZi4FE287MW/qdjQ/02dkUoTjrfzx2zQLsGZ1NY35TkoA0F1tuYIwrPpDh7+ctdYeba6JcEwV+oxcvluZ/54kqXhmqXhh/NlvAbSq3ZH3pN0cqq3HK5vXd5U67lUePp6eOn8uMcCB4ZWSQl6VBedsaPG+AXgiRg05XddEX99nGETlJqJj5ejBmWIw8TQRQLMyjfNKxaCwnMRsB328E81dNca88TwzCuwKsK0Ig2A8jTkAzdNT0cG42L/eBT2AHkAP4I8CZHyz7fcfOw+kkkiuPPfkEIA4m0VdCKDK664CiC97UUB1TOza2JaXyqJx9XJ3ASyrG5f7Hqi11pVFcfX7m4fSrgA4Vbsx79amLxaC3WL/vS6IomggbdKMkRyACLFzZBtAeQfgTPZGGogoigZQvQaAk1dx8a0Za3b2US67xy0BRzo13yJl8dOHffkwPLWeCAB+0juvv4RwQqCjU1CRr+r0hXH18uZq72kn/QDxTbw2QpSbJQAAAABJRU5ErkJggg==",
  _ = {
    class: "account-settings-mobile"
  },
  T = {
    class: "avatar-section"
  },
  q = {
    class: "settings-list"
  },
  O = {
    class: "setting-block"
  },
  K = {
    class: "item-label"
  },
  P = {
    class: "item-value"
  },
  z = {
    class: "text-value"
  },
  H = {
    class: "setting-item"
  },
  W = {
    class: "item-label"
  },
  X = {
    class: "item-value"
  },
  Z = {
    class: "text-value"
  },
  G = ["src"],
  $ = {
    class: "item-label"
  },
  M = {
    class: "item-value"
  },
  Y = {
    class: "text-muted"
  },
  D = {
    class: "item-label"
  },
  ee = {
    class: "item-value"
  },
  ae = {
    class: "text-muted"
  },
  se = {
    key: 0,
    class: "setting-block"
  },
  te = {
    class: "item-label"
  },
  ie = {
    class: "item-value"
  },
  le = {
    key: 0,
    class: "text-muted"
  },
  ne = ["src"],
  ce = {
    key: 1,
    class: "text-muted"
  },
  oe = V(e({
    __name: "mobile",
    setup(e) {
      const {
        wxPublicConnect: a,
        unbindWxLogin: s
      } = U(), {
        proxy: t
      } = i(), {
        t: d
      } = l();
      n();
      const p = c({
          nickName: "",
          id: "",
          headIcon: null,
          desc: ""
        }),
        A = h(),
        {
          onShowLoginRegisterModal: k,
          onGetUserInfo: f,
          dataLoginUserInfo: w
        } = y("user"),
        V = C(),
        B = x((() => p.value.wxUnionId)),
        oe = x((() => "en_US" === w.userFlag || !w.userFlag)),
        re = async () => {
          try {
            const e = localStorage.getItem("userInfo"),
              a = C();
            e && e.id ? p.value = JSON.parse(e) : a && (await f(a), p.value = JSON.parse(localStorage.getItem("userInfo")))
          } catch (e) {
            console.log("获取个人信息失败", e)
          }
        }, de = () => {
          navigator.clipboard.writeText(p.value.id).then((() => {
            F.success(d("ApiKey.CopiedSuccessfully"))
          })).catch((() => {
            F.error(d("ApiKey.CopyFailed"))
          }))
        }, ue = e => {
          A.push(e)
        }, ge = async () => {
          if (B.value) return await N.warning({
            title: d("Earnings.Unbind"),
            content: d("LoginV2.Unbind")
          }), void s({
            userId: p.value.id
          }).then((async e => {
            b.success(d("LoginV2.UnbindSuccess")), await f(V), re()
          }));
          Q() ? (localStorage.setItem(R.RH_WX_LOGIN_REDIRECT_TYPE, "bind"), a({
            url: "/wx-public-callback"
          }).then((e => {
            window.location.href = e.url
          }))) : b.warn(d("LoginV2.WechatBindTip"))
        };
      return L((() => {
        re()
      })), (e, a) => (r(), o("div", _, [g(E, {
        title: e.$t("User.AccountSetting"),
        showBack: !0
      }, null, 8, ["title"]), m("div", T, [g(J, {
        "model-value": p.value.headIcon,
        "onUpdate:modelValue": a[0] || (a[0] = e => p.value.headIcon = e),
        "nick-name": p.value.nickName,
        direction: "vertical"
      }, null, 8, ["model-value", "nick-name"])]), m("div", q, [m("div", O, [m("div", {
        class: "setting-item",
        onClick: a[1] || (a[1] = e => ue("/user-setting/update-nickname"))
      }, [m("div", K, I(e.$t("User.Nickname")), 1), m("div", P, [m("span", z, I(p.value.nickName), 1), g(v(S))])]), m("div", H, [m("div", W, I(e.$t("User.UserId")), 1), m("div", X, [m("span", Z, I(p.value.id), 1), m("img", {
        class: "copy-icon",
        src: v(j),
        width: "20",
        height: "20",
        onClick: de
      }, null, 8, G)])]), m("div", {
        class: "setting-item",
        onClick: a[2] || (a[2] = e => ue("/user-setting/update-introduce"))
      }, [m("div", $, I(e.$t("User.Introduce")), 1), m("div", M, [m("span", Y, I(p.value.introduce), 1), g(v(S))])]), m("div", {
        class: "setting-item",
        onClick: a[3] || (a[3] = e => ue("/user-setting/update-password"))
      }, [m("div", D, I(e.$t("Password")), 1), m("div", ee, [m("span", ae, I(e.$t("LoginV2.ChangePassword")), 1), g(v(S))])])]), v(oe) ? u("", !0) : (r(), o("div", se, [m("div", {
        class: "setting-item",
        onClick: ge
      }, [m("div", te, I(e.$t("LoginV2.BindWechat")), 1), m("div", ie, [v(B) ? (r(), o("span", le, [m("img", {
        class: "wx-avatar me-2",
        src: p.value.wxHeadImgUrl,
        alt: ""
      }, null, 8, ne), m("span", null, I(p.value.wxNickName), 1)])) : (r(), o("span", ce, I(e.$t("LoginV2.UnbindWechat")), 1)), g(v(S))])])]))])]))
    }
  }), [
    ["__scopeId", "data-v-7d6b88af"]
  ]),
  re = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: oe
  }, Symbol.toStringTag, {
    value: "Module"
  }));
export {
  oe as M, j as R, J as _, re as m
};
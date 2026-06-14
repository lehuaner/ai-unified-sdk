import {
  a6 as s,
  p as a,
  Q as e,
  l as o,
  T as n,
  aH as t,
  r as l,
  j as r,
  E as p,
  bl as i,
  bm as c,
  v as u,
  V as b,
  o as _,
  aE as d,
  h as f,
  bn as m,
  Z as v,
  Y as C,
  bo as S
} from "./DqA9KkXm.js";
const y = s({
  __name: "BindWXModal",
  props: {
    visible: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["close"],
  setup(s, {
    emit: y
  }) {
    const E = y,
      {
        proxy: U
      } = a(),
      {
        t: G
      } = e();
    o();
    const {
      onGetUserInfo: I
    } = n("user"), O = t(), W = s, X = l(W.visible);
    r((() => W.visible), (s => {
      X.value = s
    }));
    const j = () => {
        E("close")
      },
      x = async s => {
        await I(O), E("close")
      };
    return p((() => {
      i.on(c.WX_LOGIN_SUCCESS, x)
    })), u((() => {
      i.off(c.WX_LOGIN_SUCCESS, x)
    })), (s, a) => {
      const e = d;
      return _(), b(e, {
        open: f(X),
        "onUpdate:open": a[0] || (a[0] = s => m(X) ? X.value = s : null),
        destroyOnClose: !0,
        footer: null,
        onCancel: j
      }, {
        default: v((() => [C(S, {
          type: "bind"
        })])),
        _: 1
      }, 8, ["open"])
    }
  }
});
export {
  y as _
};
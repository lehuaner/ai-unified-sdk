import {
  a6 as o,
  Q as l,
  P as s,
  T as a,
  r as e,
  g as t,
  aH as r,
  w as n,
  e as c,
  $ as u,
  o as w,
  X as d,
  a1 as f,
  Y as i,
  an as v,
  h as F,
  a0 as I,
  R as g,
  O as S
} from "./DqA9KkXm.js";
import {
  a as p
} from "./DZ7-VUYL.js";
const y = S(o({
  name: "FollowButton",
  __name: "FollowButton",
  props: {
    followId: {
      default: ""
    }
  },
  setup(o) {
    const S = o,
      {
        t: y
      } = l(),
      {
        followUser: h,
        cancelFollowUser: m,
        isFollowed: U
      } = s(),
      {
        onShowLoginRegisterModal: k
      } = a("user"),
      _ = e(!1),
      $ = e(!1),
      j = t((() => {
        const o = r(),
          l = S.followId ? String(S.followId) : "";
        return !!o && !!l && String(o) === l
      })),
      B = async () => {
        const o = S.followId ? String(S.followId) : "";
        if (o && !j.value)
          if (r()) {
            if (!$.value) {
              $.value = !0;
              try {
                _.value ? (await m({
                  followId: o
                }), _.value = !1, g.destroy(), g.success(y("User.CancelFollowSuccess"))) : (await h({
                  followId: o
                }), _.value = !0, g.destroy(), g.success(y("User.FollowSuccess")))
              } catch (l) {
                console.error("changeFollowStatus error:", l)
              } finally {
                $.value = !1
              }
            }
          } else k?.()
      };
    return n((() => {
      (o => {
        const l = o ? String(o) : "",
          s = r();
        l && s && String(s) !== l ? U({
          followId: l
        }).then((o => {
          _.value = o
        })).catch((() => {
          _.value = !1
        })) : _.value = !1
      })(S.followId)
    })), (o, l) => j.value ? u("", !0) : (w(), c("div", {
      key: 0,
      class: "follow-btn",
      onClick: d(B, ["stop"])
    }, [_.value ? (w(), c(f, {
      key: 1
    }, [v(I(o.$t("User.Followed")), 1)], 64)) : (w(), c(f, {
      key: 0
    }, [i(F(p)), v(" " + I(o.$t("User.Follow")), 1)], 64))]))
  }
}), [
  ["__scopeId", "data-v-1c878201"]
]);
export {
  y as F
};
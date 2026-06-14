import {
  _ as a
} from "./4cDCzH0C.js";
import {
  a6 as e,
  Q as s,
  l,
  J as t,
  aY as o,
  al as i,
  r,
  g as n,
  j as u,
  E as c,
  at as v,
  cF as m,
  v as d,
  c7 as p,
  V as f,
  o as g,
  Z as y,
  K as k,
  e as h,
  $ as w,
  aF as _,
  c3 as I,
  aq as j,
  h as C,
  dl as b,
  a3 as L,
  a0 as E,
  X as W,
  cz as M,
  dU as $,
  dV as F,
  c4 as V,
  O as z
} from "./DqA9KkXm.js";
import {
  u as O
} from "./Bdjrop4w.js";
import {
  I as S
} from "./CXGEYvpL.js";
import {
  r as U
} from "./EliYdJrz.js";
import {
  f as q
} from "./D_9qqm-R.js";
import {
  c as R
} from "./BF4hCkmu.js";
import {
  f as T
} from "./rNfXSVoW.js";
const x = ["title"],
  H = {
    class: "post-img-filter"
  },
  N = ["src", "alt"],
  P = ["src", "alt"],
  D = ["src"],
  J = {
    key: 1,
    class: "image-container"
  },
  K = ["src", "alt"],
  Q = ["src"],
  X = ["src"],
  Y = {
    key: 2
  },
  Z = {
    class: "hover-wrap"
  },
  A = {
    class: "user"
  },
  B = {
    class: "title"
  },
  G = {
    key: 0,
    class: "like-count"
  },
  aa = ["src"],
  ea = {
    key: 1,
    class: "use-count"
  },
  sa = ["src"],
  la = {
    key: 0,
    class: "animate__animated animate__fadeIn output-desc"
  },
  ta = {
    key: 1,
    class: "bottom-box"
  },
  oa = {
    class: "user-info"
  },
  ia = {
    key: 0,
    class: "like-count"
  },
  ra = ["src"],
  na = {
    key: 1,
    class: "like-count"
  },
  ua = ["src"],
  ca = {
    class: "count-info"
  },
  va = {
    class: "use-count"
  },
  ma = ["src"],
  da = z(e({
    __name: "WorkflowListItem",
    props: {
      item: null,
      detailFrom: {
        type: String,
        default: ""
      }
    },
    setup(e) {
      const {
        t: z
      } = s(), da = l(), pa = e, {
        width: fa
      } = t(), ga = o(), ya = i(), ka = r(null), ha = r(!1), wa = n((() => ka.value?.id ? `/post/${ka.value.id}` : "")), _a = () => {
        pa.detailFrom ? $(pa.detailFrom) : F()
      }, Ia = n((() => fa.value <= 600)), ja = r(null), Ca = r(!1), ba = r(!1);
      u((() => pa.item), (a => {
        ka.value = a
      })), c((() => {
        ka.value = v(pa.item), ha.value = m()
      })), d((() => {
        ja.value && Fa()
      }));
      const La = () => {
          Ca.value = !0
        },
        Ea = a => {
          const e = a.target;
          e.src = V, e.classList.add("error-img"), console.warn("Image load failed:", e.src)
        },
        Wa = () => {},
        Ma = a => {
          if (!a) return !1;
          const e = a.toLowerCase();
          return [".mp4", ".webm", ".ogg", ".mov", ".avi", ".wmv", ".flv", ".mkv"].some((a => e.endsWith(a)))
        },
        $a = async () => {
          if (p()) return;
          const a = ja.value;
          if (a) try {
            Ca.value || (a.load(), await new Promise((e => {
              a.addEventListener("loadeddata", e, {
                once: !0
              })
            }))), a.muted = !0, a.currentTime = 0, a.readyState < 3 && await new Promise((e => {
              a.addEventListener("canplay", e, {
                once: !0
              })
            })), await a.play(), ba.value = !0
          } catch (e) {
            console.error("Video play error:", e), ba.value = !1
          }
        }, Fa = () => {
          if (p()) return;
          const a = ja.value;
          if (a) try {
            ba.value = !1, setTimeout((() => {
              ba.value || (a.pause(), a.currentTime = 0)
            }), 300)
          } catch (e) {
            console.error("Video pause error:", e)
          }
        }, Va = (a = "") => a.replace(/<[^>]+>/g, ""), za = a => {
          ga.push({
            name: "user",
            params: {
              userId: a
            }
          })
        };
      return (s, l) => {
        const t = a;
        return g(), f(t, {
          id: ka.value?.id,
          class: "animate__animated animate__fadeIn waterfall-flow-list resource-item-wrap",
          to: wa.value,
          onClick: _a
        }, {
          default: y((() => {
            return [k("div", {
              class: "post-item-wrap",
              title: ka.value?.name
            }, [k("div", H, [Ma(ka.value?.covers?.[0]?.url) ? (g(), h("div", {
              key: 0,
              onMouseenter: $a,
              onMouseleave: Fa,
              class: "video-container"
            }, [_(k("img", {
              src: (t = ka.value?.covers?.[0]?.url, t ? `${t}?ci-process=snapshot&time=0&format=jpg&quality=75` : V),
              class: "avatar",
              loading: "lazy",
              onError: Ea,
              onLoad: Wa,
              alt: ka.value?.name
            }, null, 40, N), [
              [I, !ba.value]
            ]), _(k("video", {
              class: "post-video",
              src: ka.value?.covers?.[0]?.url,
              alt: ka.value?.name,
              height: "100%",
              ref_key: "videoRef",
              ref: ja,
              loop: "",
              muted: "",
              playsinline: "",
              preload: "metadata",
              onLoadeddata: La
            }, null, 40, P), [
              [I, ba.value]
            ]), k("div", {
              class: j(["video-overlay", {
                "fade-in": ba.value
              }])
            }, [k("img", {
              src: C(b),
              class: "video-icon",
              alt: "video"
            }, null, 8, D)], 2)], 32)) : (g(), h("div", J, [k("img", {
              class: "post-img",
              style: L({
                height: "" + (1 * ka.value?.covers?.[0]?.imageWidth / (1 * ka.value?.covers?.[0]?.imageHeight) < .75 ? "auto" : "100%"),
                width: "" + (1 * ka.value?.covers?.[0]?.imageWidth / (1 * ka.value?.covers?.[0]?.imageHeight) < .75 ? "100%" : "auto")
              }),
              loading: "lazy",
              onError: Ea,
              onLoad: Wa,
              src: (a = ka.value, a?.covers?.[0]?.thumbnailUri ? `${a.covers[0].thumbnailUri}?imageMogr2/format/webp/rquality/75/ignore-error/1/minisize/1` : V),
              alt: ka.value?.name
            }, null, 44, K)]))]), "RECOMMEND" === e.item?.labels ? (g(), h("div", {
              key: 0,
              class: j(C(da) ? "recommend-en" : "recommend")
            }, [C(da) ? (g(), h("img", {
              key: 0,
              src: C(U),
              alt: "",
              height: "24"
            }, null, 8, Q)) : (g(), h("img", {
              key: 1,
              src: C(S),
              alt: ""
            }, null, 8, X)), C(da) ? w("", !0) : (g(), h("span", Y, E(s.$t("WorkflowMall.Recommend")), 1))], 2)) : w("", !0), k("div", Z, [k("div", {
              class: j({
                "user-use-count-ugc": ha.value,
                "user-use-count": !0
              })
            }, [k("div", A, [k("div", {
              class: j(ha.value ? "output-name-hide" : "output-name")
            }, [k("h1", B, E(ka.value?.name), 1), ha.value && "home" != C(ya).name && !Ia.value ? (g(), h("div", G, [k("img", {
              src: C(R),
              class: "like-icon",
              alt: ""
            }, null, 8, aa), k("span", null, E(C(q)(ka.value?.statisticsInfo?.collectCount || 0)), 1)])) : w("", !0), ha.value ? (g(), h("div", ea, [k("img", {
              src: C(O),
              class: "use-icon",
              alt: ""
            }, null, 8, sa), k("span", null, E(C(q)(ka.value?.statisticsInfo?.useCount)), 1)])) : w("", !0)], 2), ka.value?.desc ? (g(), h("div", la, E(Va(ka.value?.desc)), 1)) : w("", !0), ha.value ? w("", !0) : (g(), h("div", ta, [k("div", oa, [k("div", {
              class: "img",
              style: L({
                backgroundImage: `url(${ka.value?.owner?.avatar||C(M)})`
              }),
              onClick: l[0] || (l[0] = W((a => za(ka.value?.owner?.id)), ["stop", "prevent"]))
            }, null, 4), k("div", {
              class: "name",
              onClick: l[1] || (l[1] = W((a => za(ka.value?.owner?.id)), ["stop", "prevent"]))
            }, E(ka.value?.owner?.name), 1)]), "home" == C(ya).name || Ia.value && !C(ya).meta?.newStyleOnly ? w("", !0) : (g(), h("div", ia, [k("img", {
              src: C(T),
              class: "like-icon",
              alt: ""
            }, null, 8, ra), k("span", null, E(C(q)(ka.value?.statisticsInfo?.likeCount || 0)), 1)])), "home" == C(ya).name || Ia.value && !C(ya).meta?.newStyleOnly ? w("", !0) : (g(), h("div", na, [k("img", {
              src: C(R),
              class: "like-icon",
              alt: ""
            }, null, 8, ua), k("span", null, E(C(q)(ka.value?.statisticsInfo?.collectCount || 0)), 1)])), k("div", ca, [k("div", va, [k("img", {
              src: C(O),
              class: "use-icon",
              alt: ""
            }, null, 8, ma), k("span", null, E(C(q)(ka.value?.statisticsInfo?.useCount)), 1)])])]))])], 2)])], 8, x)];
            var a, t
          })),
          _: 1
        }, 8, ["id", "to"])
      }
    }
  }), [
    ["__scopeId", "data-v-679f5c95"]
  ]);
export {
  da as W
};
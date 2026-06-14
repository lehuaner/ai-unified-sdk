import {
  _ as a
} from "./4cDCzH0C.js";
import {
  a6 as e,
  Q as s,
  l,
  J as t,
  r,
  aY as o,
  al as i,
  g as n,
  j as u,
  E as c,
  at as m,
  cF as v,
  v as d,
  c7 as p,
  V as f,
  o as g,
  Z as y,
  K as h,
  e as w,
  $ as k,
  aF as I,
  c3 as b,
  aq as _,
  h as j,
  dl as C,
  a3 as L,
  a0 as E,
  X as M,
  cz as $,
  M as W,
  c4 as q,
  O as A
} from "./DqA9KkXm.js";
import {
  I as x
} from "./CXGEYvpL.js";
import {
  r as z
} from "./EliYdJrz.js";
import {
  u as O
} from "./Bdjrop4w.js";
import {
  f as P
} from "./D_9qqm-R.js";
import {
  c as R
} from "./BF4hCkmu.js";
import {
  f as V
} from "./rNfXSVoW.js";
const H = ["title"],
  S = {
    class: "post-img-filter"
  },
  T = ["src", "alt"],
  U = ["src", "alt"],
  F = ["src"],
  N = {
    key: 1,
    class: "image-container"
  },
  B = ["src", "alt"],
  D = ["src"],
  J = ["src"],
  K = {
    key: 2
  },
  Q = {
    class: "hover-wrap"
  },
  X = {
    class: "user"
  },
  Y = {
    class: "title"
  },
  Z = {
    key: 0,
    class: "like-count"
  },
  G = ["src"],
  aa = {
    key: 1,
    class: "use-count"
  },
  ea = ["src"],
  sa = {
    key: 0,
    class: "bottom-box"
  },
  la = {
    class: "user-info"
  },
  ta = {
    key: 0,
    class: "like-count"
  },
  ra = ["src"],
  oa = {
    key: 1,
    class: "like-count"
  },
  ia = ["src"],
  na = {
    class: "use-count"
  },
  ua = ["src"],
  ca = A(e({
    __name: "AIListItem",
    props: {
      item: {
        default: null
      },
      external: {
        type: Boolean,
        default: !0
      }
    },
    setup(e) {
      const {
        t: A
      } = s(), ca = l(), ma = e, {
        width: va
      } = t(), da = r(null), pa = o(), fa = i(), ga = r(!1), ya = n((() => {
        const a = (e = fa.query.tab, Array.isArray(e) ? e[0] : e);
        var e;
        return "home" === fa.name && "ai-apps" === a || "aiApps" === fa.name
      })), ha = n((() => {
        const a = da.value?.id;
        return a ? ya.value ? {
          path: `/ai-detail/${a}`,
          query: {
            from: "new-home",
            tab: "ai-apps",
            sourcePath: fa.fullPath
          }
        } : `/ai-detail/${a}` : ""
      })), wa = n((() => va.value <= 600));
      u((() => ma.item), (a => {
        da.value = a
      }), {
        immediate: !0
      });
      const ka = r(null),
        Ia = r(!1),
        ba = r(!1);
      c((() => {
        da.value = m(ma.item), ga.value = v()
      })), d((() => {
        ka.value && Ma()
      }));
      const _a = () => {
          Ia.value = !0
        },
        ja = a => {
          const e = a.target;
          e.src = q, e.classList.add("error-img"), console.warn("Image load failed:", e.src)
        },
        Ca = () => {},
        La = a => {
          if (!a) return !1;
          const e = a.toLowerCase();
          return [".mp4", ".webm", ".ogg", ".mov", ".avi", ".wmv", ".flv", ".mkv"].some((a => e.endsWith(a)))
        },
        Ea = async () => {
          if (p()) return;
          const a = ka.value;
          if (a) try {
            Ia.value || (a.load(), await new Promise((e => {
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
        }, Ma = () => {
          if (p()) return;
          const a = ka.value;
          if (a) try {
            ba.value = !1, setTimeout((() => {
              ba.value || (a.pause(), a.currentTime = 0)
            }), 300)
          } catch (e) {
            console.error("Video pause error:", e)
          }
        }, $a = a => {
          pa.push({
            name: "user",
            params: {
              userId: a
            }
          })
        };
      return (e, s) => {
        const l = a;
        return g(), f(l, {
          id: da.value?.id,
          target: e.external ? "_blank" : "_self",
          onClick: s[2] || (s[2] = a => {
            j(W)(4, {
              code: "W-RH-1003",
              desc: "点击webapp",
              webappId: da.value?.id
            })
          }),
          class: "animate__animated animate__fadeIn waterfall-flow-list resource-item-wrap",
          to: j(ha)
        }, {
          default: y((() => {
            return [h("div", {
              class: "post-item-wrap",
              title: da.value?.name
            }, [h("div", S, [La(da.value?.covers?.[0]?.url) ? (g(), w("div", {
              key: 0,
              onMouseenter: Ea,
              onMouseleave: Ma,
              class: "video-container"
            }, [I(h("img", {
              src: (l = da.value?.covers?.[0]?.url, l ? `${l}?ci-process=snapshot&time=0&format=jpg&quality=75` : q),
              class: "avatar",
              loading: "lazy",
              onError: ja,
              onLoad: Ca,
              alt: da.value?.name
            }, null, 40, T), [
              [b, !ba.value]
            ]), I(h("video", {
              class: "post-video",
              src: da.value?.covers?.[0]?.url,
              alt: da.value?.name,
              height: "100%",
              ref_key: "videoRef",
              ref: ka,
              loop: "",
              muted: "",
              playsinline: "",
              preload: "metadata",
              onLoadeddata: _a
            }, null, 40, U), [
              [b, ba.value]
            ]), h("div", {
              class: _(["video-overlay", {
                "fade-in": ba.value
              }])
            }, [h("img", {
              src: j(C),
              class: "video-icon",
              alt: "video"
            }, null, 8, F)], 2)], 32)) : (g(), w("div", N, [h("img", {
              class: "post-img",
              style: L({
                height: "" + (1 * da.value?.covers?.[0]?.imageWidth / (1 * da.value?.covers?.[0]?.imageHeight) < .75 ? "auto" : "100%"),
                width: "" + (1 * da.value?.covers?.[0]?.imageWidth / (1 * da.value?.covers?.[0]?.imageHeight) < .75 ? "100%" : "auto")
              }),
              loading: "lazy",
              onError: ja,
              onLoad: Ca,
              src: (a = da.value, a?.covers?.[0]?.thumbnailUri ? `${a.covers[0].thumbnailUri}?imageMogr2/format/webp/rquality/75/ignore-error/1/minisize/1` : q),
              alt: da.value?.name
            }, null, 44, B)]))]), "RECOMMEND" === da.value?.labels ? (g(), w("div", {
              key: 0,
              class: _(j(ca) ? "recommend-en" : "recommend")
            }, [j(ca) ? (g(), w("img", {
              key: 0,
              src: j(z),
              alt: "",
              height: "24"
            }, null, 8, D)) : (g(), w("img", {
              key: 1,
              src: j(x),
              alt: ""
            }, null, 8, J)), j(ca) ? k("", !0) : (g(), w("span", K, E(e.$t("WorkflowMall.Recommend")), 1))], 2)) : k("", !0), h("div", Q, [h("div", {
              class: _({
                "user-use-count-ugc": ga.value,
                "user-use-count": !0
              })
            }, [h("div", X, [h("div", {
              class: _(ga.value ? "output-name-hide" : "output-name")
            }, [h("h1", Y, E(da.value?.name), 1), ga.value && "home" != j(fa).name && !j(wa) ? (g(), w("div", Z, [h("img", {
              src: j(R),
              class: "like-icon",
              alt: ""
            }, null, 8, G), h("span", null, E(j(P)(da.value?.statisticsInfo?.collectCount || 0)), 1)])) : k("", !0), ga.value ? (g(), w("div", aa, [h("img", {
              src: j(O),
              class: "use-icon",
              alt: ""
            }, null, 8, ea), h("span", null, E(j(P)(da.value?.statisticsInfo?.useCount)), 1)])) : k("", !0)], 2), ga.value ? k("", !0) : (g(), w("div", sa, [h("div", la, [h("div", {
              class: "img",
              style: L({
                backgroundImage: `url(${da.value?.owner?.avatar||j($)})`
              }),
              onClick: s[0] || (s[0] = M((a => $a(da.value?.owner?.id)), ["prevent"]))
            }, null, 4), h("div", {
              class: "name",
              onClick: s[1] || (s[1] = M((a => $a(da.value?.owner?.id)), ["prevent"]))
            }, E(da.value?.owner?.name), 1)]), "home" == j(fa).name || j(wa) && !j(fa).meta?.newStyleOnly ? k("", !0) : (g(), w("div", ta, [h("img", {
              src: j(V),
              class: "like-icon",
              alt: ""
            }, null, 8, ra), h("span", null, E(j(P)(da.value?.statisticsInfo?.likeCount || 0)), 1)])), "home" == j(fa).name || j(wa) && !j(fa).meta?.newStyleOnly ? k("", !0) : (g(), w("div", oa, [h("img", {
              src: j(R),
              class: "like-icon",
              alt: ""
            }, null, 8, ia), h("span", null, E(j(P)(da.value?.statisticsInfo?.collectCount || 0)), 1)])), h("div", na, [h("img", {
              src: j(O),
              class: "use-icon",
              alt: ""
            }, null, 8, ua), h("span", null, E(j(P)(da.value?.statisticsInfo?.useCount)), 1)])]))])], 2)])], 8, H)];
            var a, l
          })),
          _: 1
        }, 8, ["id", "target", "to"])
      }
    }
  }), [
    ["__scopeId", "data-v-74e35a20"]
  ]);
export {
  ca as A
};
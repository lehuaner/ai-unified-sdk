import {
  u as e,
  a6 as a,
  c6 as l,
  r as t,
  E as s,
  F as o,
  Q as r,
  d7 as i,
  l as n,
  c5 as c,
  c9 as p,
  g as u,
  c7 as d,
  D as v,
  v as m,
  e as g,
  o as h,
  V as w,
  $ as f,
  K as k,
  aq as b,
  Y as y,
  a1 as C,
  a2 as A,
  a0 as j,
  h as M,
  M as E,
  aF as T,
  c3 as S,
  Z as P,
  cS as L,
  O
} from "./DqA9KkXm.js";
import {
  A as U
} from "./AYS6brH5.js";
import {
  R as x
} from "./BNffY4fO.js";
import z from "./DMX_hBxB.js";
import F from "./Vpv0ssn1.js";
import {
  u as D
} from "./D0Io3oQa.js";
import {
  f as N
} from "./D_9qqm-R.js";
import {
  f as $
} from "./rNfXSVoW.js";
import {
  c as R
} from "./BF4hCkmu.js";
import {
  i as W
} from "./BLJL5X2Z.js";
import {
  u as I
} from "./D6hnY8eS.js";
import {
  u as B
} from "./C0uKu67-.js";
import {
  S as _
} from "./DFXaFtBm.js";
import "./BuezWYXh.js";
import "./4cDCzH0C.js";
import "./CXGEYvpL.js";
import "./EliYdJrz.js";
import "./Bdjrop4w.js";
import "./BnIyyqti.js";
import "./Cy8b-Mzz.js";
import "./C_jZYPmh.js";
import "./DCS5oDLx.js";
import "./BCYU-l_c.js";
import "./By2SAVhb.js";
import "./C6Nuxa5X.js"; /* empty css        */
import "./CEJW-k5n.js";
import "./DzpSd_QE.js";
import "./VPrdNIIw.js";
import "./WjHo6wh-.js";
import "./C40BWTMG.js";
import "./BNM_APa3.js";
const K = {
    class: "new-home-ai-apps-page"
  },
  H = ["onClick"],
  V = {
    key: 2,
    class: "featured-module"
  },
  q = {
    class: "module-head featured-head"
  },
  G = {
    class: "featured-head-desc"
  },
  Q = {
    class: "featured-total"
  },
  Y = {
    class: "section-head"
  },
  Z = {
    class: "section-head-main"
  },
  J = ["aria-label", "onClick"],
  X = ["onScrollPassive"],
  ee = ["onClick"],
  ae = {
    class: "app-card-mask"
  },
  le = {
    class: "app-card-title"
  },
  te = {
    class: "app-card-meta"
  },
  se = {
    class: "meta-left"
  },
  oe = {
    class: "app-card-author"
  },
  re = {
    class: "meta-right"
  },
  ie = {
    class: "app-card-score"
  },
  ne = {
    class: "app-card-stats"
  },
  ce = {
    class: "stat-item"
  },
  pe = ["src"],
  ue = {
    class: "stat-item"
  },
  de = ["src"],
  ve = {
    class: "stat-item"
  },
  me = ["src"],
  ge = ["aria-label", "onClick"],
  he = {
    key: 3,
    class: "mobile-special-module"
  },
  we = {
    class: "special-title"
  },
  fe = {
    class: "special-content"
  },
  ke = {
    class: "special-desc"
  },
  be = {
    class: "plaza-module"
  },
  ye = {
    class: "plaza-sticky"
  },
  Ce = {
    class: "module-head plaza-head"
  },
  Ae = {
    class: "plaza-title-row"
  },
  je = {
    class: "plaza-desc"
  },
  Me = {
    class: "plaza-filter-row"
  },
  Ee = {
    class: "plaza-actions"
  },
  Te = a({
    name: "NewHomeAiApps",
    __name: "index",
    async setup(a) {
      let O, Te;
      const Se = l(),
        Pe = t(!1),
        Le = () => {
          if (Pe.value) return;
          Pe.value = !0;
          const e = d(Se.value) ? "M01001" : "P01001";
          E(1, {
            code: e,
            navPage: d(Se.value) ? 2 : 4
          })
        };
      s((() => {
        Le()
      })), o((() => {
        Pe.value = !1, Le()
      }));
      const {
        t: Oe
      } = r();
      i({
        title: () => Oe("SeoOpt.AIAppSEOTitle"),
        ogTitle: () => Oe("SeoOpt.AIAppSEOTitle"),
        description: () => Oe("SeoOpt.AIAppSEODescription"),
        ogDescription: () => Oe("SeoOpt.AIAppSEODescription"),
        keywords: () => Oe("SeoOpt.AIAppSEOKeywords")
      });
      const Ue = n(),
        xe = c(),
        {
          getAiAppPublished: ze,
          getAiAppDraft: Fe
        } = function() {
          const {
            $Service: a
          } = e(), l = a;
          return {
            getAiAppPublished: function(e, a) {
              return (e || l).post("/api/secondary-page/ai-app/published", {
                pageKey: "ai-app",
                ...a
              })
            },
            getAiAppDraft: function(e, a) {
              return (e || l).post("/api/secondary-page/ai-app/draft", {
                pageKey: "ai-app",
                ...a
              })
            }
          }
        }();
      I("aiApps").setupScrollRestore();
      const De = "preview" === xe.params.preview,
        Ne = "aiAppPageData-" + (De ? "preview" : "published"),
        {
          data: $e
        } = ([O, Te] = p((async () => B(Ne, (async () => {
          try {
            return (De ? await Fe() : await ze()) || null
          } catch (e) {
            return console.error("Fetch ai-app page data error:", e), null
          }
        }), {
          watch: [Ue]
        }))), O = await O, Te(), O),
        Re = u((() => d(Se.value) ? $e.value?.pageForm?.mobile : $e.value?.pageForm?.pc)),
        We = u((() => $e.value?.pageForm?.mobile)),
        Ie = u((() => {
          const e = Re.value;
          return Array.isArray(e?.banners) && e.banners.some((e => e.imageUrl)) ? e.banners.filter((e => e.imageUrl)) : e?.banner?.imageUrl ? [e.banner] : []
        })),
        Be = u((() => Re.value?.autoplayInterval ?? 5e3)),
        _e = u((() => Re.value?.bigCard || {
          imageUrl: "",
          jumpUrl: ""
        })),
        Ke = u((() => !!Re.value?.bigCard?.imageUrl)),
        He = u((() => {
          const e = [...Re.value?.squareCards || []].filter((e => e.imageUrl)).sort(((e, a) => (e.sort ?? 0) - (a.sort ?? 0))),
            a = [...Re.value?.rectCards || []].filter((e => e.imageUrl)).sort(((e, a) => (e.sort ?? 0) - (a.sort ?? 0))),
            l = (e, a) => ({
              imageUrl: e.imageUrl,
              jumpUrl: e.jumpUrl,
              wide: a
            }),
            t = [];
          e[0] && t.push(l(e[0], !1)), a[0] && t.push(l(a[0], !0)), e[1] && t.push(l(e[1], !1));
          const s = [];
          a[1] && s.push(l(a[1], !0)), e[2] && s.push(l(e[2], !1)), e[3] && s.push(l(e[3], !1));
          const o = e => e.reduce(((e, a) => e + (a.wide ? 2 : 1)), 0),
            r = Ke.value ? 4 : 6;
          let i = 0;
          for (; o(t) < r && i < s.length;) {
            const e = s[i];
            o(t) + (e.wide ? 2 : 1) <= r ? t.push(s.splice(i, 1)[0]) : i++
          }
          if (o(t) < r && s.length > 0) {
            const e = s.findIndex((e => e.wide)),
              a = t.findIndex((e => !e.wide));
            if (-1 !== e && -1 !== a && o(t) + 1 <= r) {
              const l = t.splice(a, 1)[0],
                i = s.splice(e, 1)[0];
              t.push(i), s.unshift(l);
              let n = 0;
              for (; o(t) < r && n < s.length;) {
                const e = s[n];
                o(t) + (e.wide ? 2 : 1) <= r ? t.push(s.splice(n, 1)[0]) : n++
              }
            }
          }
          return [...t, ...s]
        })),
        Ve = u((() => {
          const e = Ke.value ? 4 : 6;
          return He.value.reduce(((e, a) => e + (a.wide ? 2 : 1)), 0) <= e ? 1 : 2
        })),
        qe = u((() => [...Re.value?.recommendGroups || []].sort(((e, a) => e.sort - a.sort)).map((e => ({
          ...e,
          slots: (e.slots || []).filter((e => e.imageUrl))
        }))).filter((e => e.slots.length > 0)))),
        Ge = u((() => d(Se.value))),
        Qe = e => {
          e && (e.startsWith("http") ? window.open(e, "_blank") : window.location.href = e)
        },
        Ye = [{
          key: "RECOMMEND",
          label: Oe("WorkflowMall.FilterRecommend")
        }, {
          key: "REPUTATION",
          label: Oe("WorkflowMall.FilterPopular")
        }, {
          key: "HOTTEST",
          label: Oe("WorkflowMall.FilterHottest")
        }, {
          key: "NEWEST",
          label: Oe("WorkflowMall.FilterNewest")
        }],
        Ze = [{
          key: "3",
          label: Oe("Ai.Filter3Day"),
          value: {
            days: 3
          }
        }, {
          key: "7",
          label: Oe("Ai.Filter7Day"),
          value: {
            days: 7
          }
        }, {
          key: "30",
          label: Oe("Ai.Filter1Month"),
          value: {
            days: 30
          }
        }, {
          key: "90",
          label: Oe("Ai.Filter3Month"),
          value: {
            days: 90
          }
        }],
        Je = t("RECOMMEND"),
        Xe = t(void 0),
        ea = t({}),
        aa = t([]),
        la = t(null),
        ta = t(null),
        {
          canTagsScroll: sa,
          tagsAtStart: oa,
          tagsAtEnd: ra,
          canTwoCatScroll: ia,
          twoCatAtStart: na,
          twoCatAtEnd: ca,
          scrollTagsLeft: pa,
          scrollTagsRight: ua,
          scrollTwoCatLeft: da,
          scrollTwoCatRight: va
        } = D(ta),
        ma = t([]),
        ga = t([]),
        ha = new Map,
        wa = e => {
          const a = ma.value[e],
            l = ga.value[e];
          if (!a || !l) return;
          const t = a.scrollWidth - a.clientWidth;
          l.classList.toggle("can-scroll-left", a.scrollLeft > 1), l.classList.toggle("can-scroll-right", t - a.scrollLeft > 1)
        },
        fa = u((() => qe.value.reduce(((e, a) => e + (a.slots?.length || 0)), 0))),
        ka = u((() => {
          return (e = fa.value) < 1e3 ? `${e}` : Ue.value ? e >= 1e6 ? `${Math.floor(e/1e6)}M+` : `${Math.floor(e/1e3)}K+` : e >= 1e8 ? `${Math.floor(e/1e8)}亿+` : e >= 1e4 ? `${Math.floor(e/1e4)}万+` : `${Math.floor(e/1e3)}千+`;
          var e
        })),
        ba = () => {
          ma.value.forEach(((e, a) => wa(a)))
        };
      s((() => {
        console.log("aiAppPageData请求数据成功", $e.value), v((() => {
          ba()
        })), window.addEventListener("resize", ba)
      })), m((() => {
        window.removeEventListener("resize", ba), ha.forEach((e => window.cancelAnimationFrame(e))), ha.clear()
      }));
      const ya = u((() => "RECOMMEND" === Je.value || "NEWEST" === Je.value)),
        Ca = u((() => ya.value ? Oe("Ai.FilterNoTime") : Oe("Ai.Filter3Day"))),
        Aa = e => {
          if (Je.value = e, "RECOMMEND" === e || "NEWEST" === e) return Xe.value = void 0, void(ea.value = {});
          const a = Ze[0];
          Xe.value = a.key, ea.value = a
        },
        ja = e => {
          const a = Ze.find((a => a.key === e));
          a && (Xe.value = a.key, ea.value = a)
        },
        Ma = e => {
          if (!la.value) return;
          let a = 58;
          const l = !!e?.hidden,
            t = e?.twoCategoryRef;
          if (t?.value) {
            const e = t.value.getBoundingClientRect();
            a = e.height + 10
          }
          v((() => {
            la.value && (la.value.style.marginTop = `${l?a:0}px`)
          }))
        };
      return (e, a) => {
        const l = _,
          t = L;
        return h(), g("div", K, [Ie.value.length ? (h(), w(F, {
          key: 0,
          banners: Ie.value,
          "autoplay-interval": Be.value,
          "report-code": "P01002",
          "report-code-mobile": "M01002",
          class: "hero-banner-wrap"
        }, null, 8, ["banners", "autoplay-interval"])) : f("", !0), Ke.value || He.value.length ? (h(), g("section", {
          key: 1,
          class: b(["editorial-section", {
            "editorial-no-bigcard": !Ke.value
          }])
        }, [Ke.value ? (h(), g("article", {
          key: 0,
          class: "editorial-main",
          onClick: a[0] || (a[0] = e => Qe(_e.value.jumpUrl))
        }, [y(z, {
          image: _e.value.imageUrl,
          alt: "",
          class: "editorial-main-image"
        }, null, 8, ["image"])])) : f("", !0), He.value.length ? (h(), g("div", {
          key: 1,
          class: b(["editorial-grid", {
            "editorial-grid-single-row": 1 === Ve.value
          }])
        }, [(h(!0), g(C, null, A(He.value, ((e, a) => (h(), g("article", {
          key: a,
          class: b(["editorial-card", {
            "editorial-card-wide": e.wide
          }]),
          onClick: l => {
            M(E)(1, {
              code: "P01003",
              cardOrder: a
            }), Qe(e.jumpUrl)
          }
        }, [y(z, {
          image: e.imageUrl,
          alt: "",
          class: "editorial-card-image"
        }, null, 8, ["image"])], 10, H)))), 128))], 2)) : f("", !0)], 2)) : f("", !0), qe.value.length ? (h(), g("section", V, [k("div", q, [k("div", null, [k("h2", null, j(e.$t("Ai.FeaturedApplications")), 1), k("p", G, j(e.$t("Ai.AIAppPageDesc")), 1)]), k("span", Q, j(M(Ue) ? "Total" : "总数") + ": " + j(ka.value), 1)]), (h(!0), g(C, null, A(qe.value, ((l, t) => (h(), g("section", {
          key: l.id,
          class: "category-section"
        }, [k("div", Y, [k("div", Z, [k("h3", null, j(l.title), 1)])]), k("div", {
          class: "section-grid-wrap",
          ref_for: !0,
          ref: e => ((e, a) => {
            e instanceof HTMLElement && (ga.value[a] = e, v((() => wa(a))))
          })(e, t)
        }, [k("button", {
          type: "button",
          class: "scroll-arrow left",
          "aria-label": e.$t("common.previous") || "Previous",
          onClick: e => (e => {
            const a = ma.value[e];
            a && a.scrollBy({
              left: .8 * -a.clientWidth,
              behavior: "smooth"
            })
          })(t)
        }, a[9] || (a[9] = [k("svg", {
          width: "24",
          height: "24",
          viewBox: "0 0 24 24",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [k("path", {
          d: "M15 18L9 12L15 6",
          stroke: "white",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        })], -1)]), 8, J), k("div", {
          class: "section-grid",
          ref_for: !0,
          ref: e => ((e, a) => {
            e instanceof HTMLElement && (ma.value[a] = e, v((() => wa(a))))
          })(e, t),
          onScrollPassive: e => (e => {
            if (ha.has(e)) return;
            const a = window.requestAnimationFrame((() => {
              ha.delete(e), wa(e)
            }));
            ha.set(e, a)
          })(t)
        }, [(h(!0), g(C, null, A(l.slots, ((e, l) => (h(), g("article", {
          key: l,
          class: "app-card",
          onClick: a => {
            M(E)(1, {
              code: Ge.value ? "M01003" : "P01004",
              recommendGroupOrder: t,
              cardOrder: l,
              cardTitle: e.title
            }), Qe(e.jumpUrl)
          }
        }, [y(z, {
          image: e.imageUrl,
          alt: e.title,
          class: "app-card-image"
        }, null, 8, ["image", "alt"]), k("div", ae, [k("p", le, j(e.title), 1), k("div", te, [k("span", se, [k("span", oe, "@" + j(e.author), 1)]), k("span", re, [a[10] || (a[10] = k("i", {
          class: "score-star"
        }, "★", -1)), k("span", ie, j(e.collectCount || 0), 1)])]), k("div", ne, [k("span", ce, [k("img", {
          src: M($),
          alt: ""
        }, null, 8, pe), k("span", null, j(M(N)(e.likeCount || 0)), 1)]), k("span", ue, [k("img", {
          src: M(R),
          alt: ""
        }, null, 8, de), k("span", null, j(M(N)(e.collectCount || 0)), 1)]), k("span", ve, [k("img", {
          src: M(W),
          alt: ""
        }, null, 8, me), k("span", null, j(M(N)(e.playCount || 0)), 1)])])])], 8, ee)))), 128))], 40, X), k("button", {
          type: "button",
          class: "scroll-arrow right",
          "aria-label": e.$t("common.next") || "Next",
          onClick: e => (e => {
            const a = ma.value[e];
            a && a.scrollBy({
              left: .8 * a.clientWidth,
              behavior: "smooth"
            })
          })(t)
        }, a[11] || (a[11] = [k("svg", {
          width: "24",
          height: "24",
          viewBox: "0 0 24 24",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [k("path", {
          d: "M9 18L15 12L9 6",
          stroke: "white",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        })], -1)]), 8, ge)], 512)])))), 128))])) : f("", !0), We.value?.dualCard ? (h(), g("section", he, [k("div", we, j(We.value.dualCard.moduleTitle), 1), k("div", fe, [k("div", {
          class: "special-bg-wrap",
          onClick: a[1] || (a[1] = e => {
            M(E)(1, {
              code: "M01004",
              cardOrder: 0
            }), Qe(We.value.dualCard.link1)
          })
        }, [y(z, {
          class: "special-bg",
          image: We.value.dualCard.cover1,
          alt: ""
        }, null, 8, ["image"])]), k("div", {
          class: "special-fg-wrap",
          onClick: a[2] || (a[2] = e => {
            M(E)(1, {
              code: "M01004",
              cardOrder: 1
            }), Qe(We.value.dualCard.link2)
          })
        }, [y(z, {
          class: "special-fg",
          image: We.value.dualCard.cover2,
          alt: ""
        }, null, 8, ["image"])])]), k("div", ke, j(We.value.dualCard.bottomText), 1)])) : f("", !0), We.value?.singleCard ? (h(), g("section", {
          key: 4,
          class: "w-full mt-[6vw]",
          onClick: a[3] || (a[3] = e => {
            M(E)(1, {
              code: "M01005"
            }), Qe(We.value.singleCard.link)
          })
        }, [y(z, {
          class: "w-full h-auto object-cover",
          image: We.value.singleCard.cover,
          alt: ""
        }, null, 8, ["image"])])) : f("", !0), k("section", be, [k("div", ye, [k("div", Ce, [k("div", Ae, [k("h2", {
          class: b({
            "is-en": M(Ue)
          })
        }, j(e.$t("Ai.AIAppPlaza")), 3), k("p", je, j(e.$t("Ai.AIAppPageDesc")), 1)])]), k("div", Me, [k("div", {
          class: b(["plaza-tags", {
            "has-scroll": M(sa)
          }]),
          ref_key: "plazaTagsRef",
          ref: ta
        }, [T(k("button", {
          class: "tags-scroll-btn tags-scroll-btn--left",
          type: "button",
          onClick: a[4] || (a[4] = (...e) => M(pa) && M(pa)(...e))
        }, a[12] || (a[12] = [k("svg", {
          width: "16",
          height: "16",
          viewBox: "0 0 16 16",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [k("path", {
          d: "M10 3L5 8L10 13",
          stroke: "currentColor",
          "stroke-width": "1.5",
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        })], -1)]), 512), [
          [S, M(sa) && !M(oa)]
        ]), y(x, {
          modelValue: aa.value,
          "onUpdate:modelValue": a[5] || (a[5] = e => aa.value = e),
          rang: "WEBAPP",
          onTwoCategoryShow: Ma
        }, null, 8, ["modelValue"]), T(k("button", {
          class: "tags-scroll-btn tags-scroll-btn--right",
          type: "button",
          onClick: a[6] || (a[6] = (...e) => M(ua) && M(ua)(...e))
        }, a[13] || (a[13] = [k("svg", {
          width: "16",
          height: "16",
          viewBox: "0 0 16 16",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [k("path", {
          d: "M6 3L11 8L6 13",
          stroke: "currentColor",
          "stroke-width": "1.5",
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        })], -1)]), 512), [
          [S, M(sa) && !M(ra)]
        ]), T(k("button", {
          class: "two-cat-scroll-btn two-cat-scroll-btn--left",
          type: "button",
          onClick: a[7] || (a[7] = (...e) => M(da) && M(da)(...e))
        }, a[14] || (a[14] = [k("svg", {
          width: "16",
          height: "16",
          viewBox: "0 0 16 16",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [k("path", {
          d: "M10 3L5 8L10 13",
          stroke: "currentColor",
          "stroke-width": "1.5",
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        })], -1)]), 512), [
          [S, M(ia) && !M(na)]
        ]), T(k("button", {
          class: "two-cat-scroll-btn two-cat-scroll-btn--right",
          type: "button",
          onClick: a[8] || (a[8] = (...e) => M(va) && M(va)(...e))
        }, a[15] || (a[15] = [k("svg", {
          width: "16",
          height: "16",
          viewBox: "0 0 16 16",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [k("path", {
          d: "M6 3L11 8L6 13",
          stroke: "currentColor",
          "stroke-width": "1.5",
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        })], -1)]), 512), [
          [S, M(ia) && !M(ca)]
        ])], 2), k("div", Ee, [y(l, {
          class: "plaza-select",
          popupClassName: "rh-dropdown-overlay filter-dropdown plaza-dropdown",
          options: Ye,
          "field-names": {
            label: "label",
            value: "key"
          },
          value: Je.value,
          getPopupContainer: e => e.parentNode,
          onChange: Aa
        }, null, 8, ["value", "getPopupContainer"]), y(l, {
          class: "plaza-select plaza-select-time",
          popupClassName: "rh-dropdown-overlay filter-dropdown plaza-dropdown",
          options: Ze,
          "field-names": {
            label: "label",
            value: "key"
          },
          value: Xe.value,
          disabled: ya.value,
          placeholder: Ca.value,
          getPopupContainer: e => e.parentNode,
          onChange: ja
        }, null, 8, ["value", "disabled", "placeholder", "getPopupContainer"])])])]), k("div", {
          class: "plaza-list-wrap",
          ref_key: "waterflowDom",
          ref: la
        }, [y(t, null, {
          default: P((() => [y(U, {
            type: "post",
            "scroll-parent-id": "#new-home-scroll",
            "tag-val": aa.value,
            "sort-val": Je.value,
            "sort-time": ea.value,
            "external-open": !1,
            "dom-space": 18
          }, null, 8, ["tag-val", "sort-val", "sort-time"])])),
          _: 1
        })], 512)])])
      }
    }
  }),
  Se = O(Te, [
    ["__scopeId", "data-v-66ae3582"]
  ]);
export {
  Se as
  default
};
import {
  a6 as e,
  Q as a,
  g as t,
  r as l,
  e as s,
  o,
  K as i,
  aq as r,
  a0 as n,
  an as c,
  $ as u,
  h as d,
  M as m,
  aK as p,
  O as v,
  E as f,
  j as A,
  D as g,
  v as I,
  a1 as y,
  a2 as k,
  W as w,
  aY as h,
  al as C,
  l as b,
  eB as D,
  p as S,
  T as R,
  au as E,
  bi as T,
  V as P,
  aE as L,
  X as q,
  Z as O,
  Y as M,
  aF as W,
  c3 as B,
  c7 as H,
  ci as N,
  a_ as U,
  em as G,
  ap as z,
  ai as Z,
  dh as j,
  aH as x,
  fr as F,
  a$ as V,
  di as Y,
  cg as K,
  at as X,
  d7 as Q
} from "./DqA9KkXm.js";
import {
  f as J,
  a as _,
  c as $,
  b as ee
} from "./BWIiXB1u.js";
import {
  C as ae
} from "./ByDo7mhq.js";
import {
  F as te
} from "./CfQKWQlV.js";
import {
  d as le
} from "./Bd8dp0eB.js";
import {
  h as se
} from "./D_9qqm-R.js";
import {
  Q as oe
} from "./BogWPTYi.js";
import {
  w as ie
} from "./ConIep09.js";
import {
  w as re
} from "./BaxZHnb7.js";
import {
  u as ne
} from "./Dvsb8Cmq.js";
import {
  u as ce
} from "./cD9wmrh4.js";
import {
  u as ue
} from "./DK07yYty.js";
import {
  u as de
} from "./Bb1gWbEh.js";
import {
  S as me
} from "./D2thPz91.js"; /* empty css        */
import "./DARGJsSY.js";
import "./DkARfvBR.js";
import "./BjUexK7X.js";
import "./CnmN6th0.js";
import "./Ctv0KRy6.js";
import "./UBo3FUxI.js";
import "./DZ7-VUYL.js";
const pe = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHzSURBVFiF7Zexa1NBGMB/373XpLR2EBfpIoKJUpSKaHHsLAju1qqIi6ODgih0cJC4OCkOHWq0gW75F3SwLoKZIimIIFKnIjFNo/E+hzQmD1PSe9cEC+833bt73/d+3Pvu3j1I2GdIrKjKy/Ogo15PDptljl5f9xMqL05KMFIU5KyXTIst4LbNXHnW3WlcMphw5MEeyQCMAk8oPT3Y3Rm6ZFA1xwUFkZw9Nnc3tsr6i3FTlR9AivTESeBNe8hphkBl22wztgzA4fna37Yh6B5yFBo8iVA//i3qL0uHTD24r+jpdpcgb21m7t7whVZWAqk3XoNORTconeXzq8f8tEMWmq6dEcIpAERy7dVk0VWOXN6gkh+ykAnH202vfcaD/66oE6F+JEL9SIT64XQeAq2CoKoXjM8mqfZA58J+jy2kagsiwUURmQFmYguJ2c6nJZY/fYgtRPZawVaWNgVzC0jFFmod5t9rOnjIwkLkA+n4yoDM1aJCcVf3lhcnOHGj2mtIdwgZXFGv5S+ZMLVh1vI5lzD3GdolRpkGAoVzTnGDEopLVEh/dwrs6/Mxr8ydpe10qou+ssavj6SDJkJoamO1vTiQCVraqYB7EZ2hUze/IXoHaHibtFbSqt1qPHKJ6f1vXy5MEjSzfjZaJzv/zitHwn7gD+vxjH1z86iGAAAAAElFTkSuQmCC",
  ve = {
    class: "prompt-component"
  },
  fe = {
    class: "prompt-tabs"
  },
  Ae = {
    class: "prompt-content"
  },
  ge = {
    class: "content-text"
  },
  Ie = ["src"],
  ye = {
    class: "params-section"
  },
  ke = {
    key: 0,
    class: "param-item"
  },
  we = {
    class: "param-label"
  },
  he = {
    class: "param-value"
  },
  Ce = {
    key: 1,
    class: "param-item"
  },
  be = {
    class: "param-label"
  },
  De = {
    class: "param-value"
  },
  Se = {
    key: 2,
    class: "param-item"
  },
  Re = {
    class: "param-label"
  },
  Ee = {
    class: "param-value"
  },
  Te = {
    key: 3,
    class: "param-item"
  },
  Pe = {
    class: "param-label"
  },
  Le = {
    class: "param-value"
  },
  qe = {
    key: 4,
    class: "param-item"
  },
  Oe = {
    class: "param-label"
  },
  Me = {
    class: "param-value"
  },
  We = v(e({
    __name: "PromptComponent",
    props: {
      creationDetailInfo: {}
    },
    emits: ["copy"],
    setup(e, {
      emit: v
    }) {
      const {
        t: f
      } = a(), A = t((() => C.creationDetailInfo?.fastParamsData?.description)), g = t((() => C.creationDetailInfo?.fastParamsData?.negativePrompt)), I = t((() => C.creationDetailInfo?.fastParamsData?.sampler)), y = t((() => C.creationDetailInfo?.fastParamsData?.seed)), k = t((() => C.creationDetailInfo?.fastParamsData?.scheduler)), w = t((() => C.creationDetailInfo?.fastParamsData?.steps)), h = t((() => C.creationDetailInfo?.fastParamsData?.denoise)), C = e, b = v, D = l("positive"), S = async () => {
        const e = "positive" === D.value ? A.value : g.value;
        m(1, {
          code: "MODEL_CREATE_CopyParams",
          eventId: "MODEL_CREATE_CopyParams",
          desc: "复制参数成功",
          CopyType: "positive" === D.value ? 1 : 2
        });
        try {
          await navigator.clipboard.writeText(e), p.success(f("AiApplication.copied")), b("copy", e)
        } catch (a) {
          const t = document.createElement("textarea");
          t.value = e, document.body.appendChild(t), t.select(), document.execCommand("copy"), document.body.removeChild(t), p.success(f("AiApplication.copied")), b("copy", e)
        }
      };
      return (e, a) => (o(), s("div", ve, [i("div", fe, [i("div", {
        class: r(["tab-item", {
          active: "positive" === D.value
        }]),
        onClick: a[0] || (a[0] = e => D.value = "positive")
      }, n(e.$t("WorksSquare.Prompt")), 3), i("div", {
        class: r(["tab-item", {
          active: "negative" === D.value
        }]),
        onClick: a[1] || (a[1] = e => D.value = "negative")
      }, n(e.$t("WorksSquare.NegativePrompt")), 3)]), i("div", Ae, [i("div", ge, [c(n("positive" === D.value ? A.value : g.value) + " ", 1), ("positive" === D.value ? A.value : g.value) ? (o(), s("span", {
        key: 0,
        class: "copy-button",
        onClick: S
      }, [c(n(e.$t("Copy")) + " ", 1), i("img", {
        src: d(pe),
        alt: "copy",
        class: "copy-icon"
      }, null, 8, Ie)])) : u("", !0)])]), a[2] || (a[2] = i("div", {
        class: "prompt-border"
      }, null, -1)), i("div", ye, [I.value ? (o(), s("div", ke, [i("span", we, n(e.$t("WorksSquare.SamplingMethod")), 1), i("span", he, n(I.value), 1)])) : u("", !0), y.value ? (o(), s("div", Ce, [i("span", be, n(e.$t("WorksSquare.RandomSeed")), 1), i("span", De, n(y.value), 1)])) : u("", !0), k.value ? (o(), s("div", Se, [i("span", Re, n(e.$t("WorksSquare.Scheduler")), 1), i("span", Ee, n(k.value), 1)])) : u("", !0), w.value ? (o(), s("div", Te, [i("span", Pe, n(e.$t("WorksSquare.Steps")), 1), i("span", Le, n(w.value), 1)])) : u("", !0), h.value ? (o(), s("div", qe, [i("span", Oe, n(e.$t("WorksSquare.Denoise")), 1), i("span", Me, n(h.value), 1)])) : u("", !0)])]))
    }
  }), [
    ["__scopeId", "data-v-48d17760"]
  ]),
  Be = {
    class: "model-card"
  },
  He = {
    class: "model-thumbnail"
  },
  Ne = ["src"],
  Ue = {
    class: "model-details"
  },
  Ge = {
    class: "model-name"
  },
  ze = {
    key: 0,
    class: "fs14 fw-normal text-gray"
  },
  Ze = {
    class: "model-type-tags"
  },
  je = {
    class: "model-type"
  },
  xe = {
    class: "model-tags"
  },
  Fe = ["title"],
  Ve = ["title"],
  Ye = v(e({
    __name: "ModelInfoComponent",
    props: {
      modelInfo: {}
    },
    setup: e => (e, a) => (o(), s("div", {
      class: r(e.modelInfo?.delFlag ? "model-info-component deleted" : "model-info-component")
    }, [i("div", Be, [i("div", He, [i("img", {
      src: e.modelInfo?.thumbnailUrl || d(le)
    }, null, 8, Ne)]), i("div", Ue, [i("div", Ge, [c(n(e.modelInfo?.resourceName || "") + " ", 1), e.modelInfo?.delFlag ? (o(), s("span", ze, n(e.$t("ModelEcology.Deleted")), 1)) : u("", !0)]), i("div", Ze, [i("span", je, n(e.modelInfo?.resourceType || ""), 1), i("div", xe, [e.modelInfo?.triggerWords ? (o(), s("span", {
      key: 0,
      class: "tag trigger-tag text-truncate",
      title: e.modelInfo?.triggerWords
    }, n(e.modelInfo?.triggerWords || ""), 9, Fe)) : u("", !0), e.modelInfo?.fastParamsModelInfo?.strength ? (o(), s("span", {
      key: 1,
      class: "tag version-tag text-truncate",
      title: e.modelInfo?.fastParamsModelInfo?.strength
    }, n(e.modelInfo?.fastParamsModelInfo?.strength || ""), 9, Ve)) : u("", !0)])])])])], 2))
  }), [
    ["__scopeId", "data-v-7accc27e"]
  ]),
  Ke = {
    class: "creative-description-component 1"
  },
  Xe = {
    class: "description-title"
  },
  Qe = {
    class: "description-content"
  },
  Je = {
    class: "content-text"
  },
  _e = ["src"],
  $e = {
    class: "params-section"
  },
  ea = {
    key: 0,
    class: "param-item"
  },
  aa = {
    class: "param-label"
  },
  ta = {
    class: "param-value"
  },
  la = {
    key: 1,
    class: "param-item"
  },
  sa = {
    class: "param-label"
  },
  oa = {
    class: "param-value"
  },
  ia = {
    key: 2,
    class: "param-item"
  },
  ra = {
    class: "param-label"
  },
  na = {
    class: "param-value"
  },
  ca = {
    key: 3,
    class: "param-item"
  },
  ua = {
    class: "param-label"
  },
  da = {
    class: "param-value"
  },
  ma = {
    key: 4,
    class: "param-item"
  },
  pa = {
    class: "param-label"
  },
  va = {
    class: "param-value"
  },
  fa = v(e({
    __name: "CreativeDescriptionComponent",
    props: {
      creationDetailInfo: {}
    },
    emits: ["copy"],
    setup(e, {
      emit: l
    }) {
      const {
        t: r
      } = a(), m = e, v = t((() => m.creationDetailInfo?.fastParamsData?.description));
      t((() => m.creationDetailInfo?.fastParamsData?.negativePrompt));
      const A = t((() => m.creationDetailInfo?.fastParamsData?.sampler)),
        g = t((() => m.creationDetailInfo?.fastParamsData?.seed)),
        I = t((() => m.creationDetailInfo?.fastParamsData?.scheduler)),
        y = t((() => m.creationDetailInfo?.fastParamsData?.steps)),
        k = t((() => m.creationDetailInfo?.fastParamsData?.denoise)),
        w = l,
        h = async () => {
          try {
            await navigator.clipboard.writeText(v.value), p.success(r("AiApplication.copied")), w("copy", v.value)
          } catch (e) {
            const a = document.createElement("textarea");
            a.value = v.value, document.body.appendChild(a), a.select(), document.execCommand("copy"), document.body.removeChild(a), p.success(r("AiApplication.copied")), w("copy", v.value)
          }
        };
      return f((() => {
        console.log("creationDetailInfo", m.creationDetailInfo)
      })), (e, a) => (o(), s("div", Ke, [i("div", Xe, n(e.$t("QuickCreate.CreativeDescription")), 1), i("div", Qe, [i("div", Je, [c(n(v.value) + " ", 1), i("span", {
        class: "copy-button",
        onClick: h
      }, [c(n(e.$t("Copy")) + " ", 1), i("img", {
        src: d(pe),
        alt: "copy",
        class: "copy-icon"
      }, null, 8, _e)])])]), i("div", $e, [A.value ? (o(), s("div", ea, [i("span", aa, n(e.$t("WorksSquare.SamplingMethod")), 1), i("span", ta, n(A.value), 1)])) : u("", !0), g.value ? (o(), s("div", la, [i("span", sa, n(e.$t("WorksSquare.RandomSeed")), 1), i("span", oa, n(g.value), 1)])) : u("", !0), I.value ? (o(), s("div", ia, [i("span", ra, n(e.$t("WorksSquare.Scheduler")), 1), i("span", na, n(I.value), 1)])) : u("", !0), y.value ? (o(), s("div", ca, [i("span", ua, n(e.$t("WorksSquare.Steps")), 1), i("span", da, n(y.value), 1)])) : u("", !0), k.value ? (o(), s("div", ma, [i("span", pa, n(e.$t("WorksSquare.Denoise")), 1), i("span", va, n(k.value), 1)])) : u("", !0)])]))
    }
  }), [
    ["__scopeId", "data-v-17ae8f2a"]
  ]),
  Aa = ["id"],
  ga = ["onClick"],
  Ia = ["src"],
  ya = v(e({
    __name: "ScrollLoadList",
    props: {
      items: {
        default: () => []
      },
      imagesObj: {},
      scrollId: {
        default: "scroll-load-list"
      },
      contentId: {},
      threshold: {
        default: 50
      },
      debounceTime: {
        default: 100
      }
    },
    emits: ["load-more", "item-click"],
    setup(e, {
      expose: a,
      emit: t
    }) {
      const l = e,
        n = t;
      let c = null;
      const u = () => {
          c && clearTimeout(c), c = setTimeout((() => {
            (() => {
              const e = document.getElementById(l.scrollId);
              if (!e) return;
              const {
                scrollTop: a,
                scrollHeight: t,
                clientHeight: s
              } = e;
              a + s >= t - l.threshold && n("load-more")
            })()
          }), l.debounceTime)
        },
        d = e => {
          if (!e) return re;
          return /\.(mp4|avi|mov|wmv|flv|webm|mkv)$/i.test(e) ? `${e}?ci-process=snapshot&time=0&format=jpg&width=66` : `${e}?imageMogr2/format/webp/quality/60/thumbnail/66/ignore-error/1/minisize/1`
        },
        m = () => {
          g((() => {
            const e = document.getElementById(l.scrollId);
            if (!e) return;
            const a = e.querySelector(".scroll-item.active");
            if (!a) return;
            const t = e.clientHeight,
              s = e.scrollTop,
              o = a.offsetTop + a.offsetHeight / 2,
              i = s + t / 2,
              r = t / 2;
            Math.abs(o - i) != r && p()
          }))
        };
      A((() => l.items), (() => {}), {
        deep: !0
      }), f((() => {
        g((() => {
          (() => {
            const e = document.getElementById(l.scrollId);
            e && e.addEventListener("scroll", u)
          })(), m()
        }))
      })), I((() => {
        (() => {
          const e = document.getElementById(l.scrollId);
          e && e.removeEventListener("scroll", u), c && (clearTimeout(c), c = null)
        })()
      }));
      const p = () => {
        g((() => {
          const e = document.getElementById(l.scrollId);
          if (!e) return;
          const a = e.querySelector(".scroll-item.active");
          if (!a) return;
          const t = e.getBoundingClientRect(),
            s = a.getBoundingClientRect(),
            o = a.offsetTop + s.height / 2 - (t.top + t.height / 2);
          e.scrollTop += o
        }))
      };
      return a({
        scrollActiveToCenter: p,
        checkAndCenterActive: m
      }), (e, a) => (o(), s("div", {
        class: "scroll-load-list",
        id: e.scrollId
      }, [(o(!0), s(y, null, k(e.items, ((a, t) => (o(), s("div", {
        key: t,
        class: r(["animate__animated animate__fadeIn scroll-item", {
          active: l.contentId === a.id
        }]),
        onClick: e => (e => {
          n("item-click", e)
        })(a)
      }, [w(e.$slots, "item", {
        item: a,
        index: t
      }, (() => [i("img", {
        src: d(a?.creationShowreelInfo?.fileUrl),
        alt: "",
        loading: "lazy",
        decoding: "async"
      }, null, 8, Ia)]), !0)], 10, ga)))), 128))], 8, Aa))
    }
  }), [
    ["__scopeId", "data-v-cdb85e7d"]
  ]),
  ka = "" + new URL("wan2.2.CRMGUvQF.png", import.meta.url).href,
  wa = {
    key: 0,
    style: {
      display: "flex",
      "justify-content": "center",
      "align-items": "center",
      height: "760px"
    }
  },
  ha = {
    class: "content-wrapper"
  },
  Ca = {
    class: "top-section"
  },
  ba = ["src"],
  Da = {
    class: "right-tools"
  },
  Sa = ["src"],
  Ra = {
    class: "item-content"
  },
  Ea = ["src"],
  Ta = {
    class: "item-content"
  },
  Pa = ["src"],
  La = ["src"],
  qa = {
    class: "main-image-wrapper"
  },
  Oa = {
    class: "main-image"
  },
  Ma = ["src"],
  Wa = ["src"],
  Ba = {
    key: 2,
    class: "slide-controls"
  },
  Ha = ["onClick"],
  Na = ["src"],
  Ua = {
    key: 0,
    class: "slide-nav-wrapper"
  },
  Ga = {
    class: "animate__animated animate__fadeIn animate__faster right-section"
  },
  za = {
    class: "right-section-scroll no-scrollbar"
  },
  Za = {
    class: "user-info"
  },
  ja = ["src"],
  xa = {
    class: "center"
  },
  Fa = {
    class: "name"
  },
  Va = {
    class: "stats"
  },
  Ya = {
    class: "action-bar"
  },
  Ka = {
    class: "bar-description"
  },
  Xa = {
    key: 0,
    class: "bar-title"
  },
  Qa = {
    class: "comments-wrap"
  },
  Ja = {
    key: 0,
    class: "bottom-action"
  },
  _a = {
    key: 0,
    class: "scroll-section"
  },
  $a = v(e({
    __name: "WorkDetailModalPage",
    props: {
      visible: {
        type: Boolean
      },
      data: {},
      activeSortId: {},
      from: {},
      fromId: {},
      searchVal: {},
      isShare: {
        type: Boolean
      },
      list: {},
      queryListParam: {},
      seoPage: {
        type: Boolean
      }
    },
    emits: ["close"],
    setup(e, {
      emit: v
    }) {
      const I = e,
        w = h(),
        {
          safeBack: le
        } = ne("/explore"),
        re = C(),
        pe = b();
      D();
      const {
        proxy: ve
      } = S(), {
        t: fe
      } = a(), Ae = l(!1), {
        onShowLoginRegisterModal: ge,
        dataLoginUserInfo: Ie
      } = R("user"), {
        getLikeOrCollectCreate: ye,
        getLikeOrCollectCancel: ke,
        creationDetail: we,
        creationList: he,
        getUserCollectList: Ce,
        getCreationList: be
      } = de(), {
        getStatusWithCollectAction: De
      } = ce(), {
        workflowCopyRes: Se
      } = ue(), {
        getWebAppDetailApi: Re
      } = E(), Ee = l(), Te = l({}), Pe = t((() => Te.value || null)), Le = l(!1), qe = l(!1), Oe = l(0), Me = l(0), Be = l([]), He = l(1), Ne = l(!1), Ue = l(!0), Ge = l(0), ze = l(I.visible || !0), Ze = t((() => "mp4" === Qe.value?.fileType)), je = t((() => 3 === Qe.value?.creationType)), xe = l(null), Fe = l(!0), Ve = l({}), Ke = t((() => Pe.value?.creationDetailInfos || [])), Xe = l({
        hasFrom: re.query.from,
        isLoadRecommend: !1,
        canLoadMore: !1
      }), Qe = t((() => {
        let e = Ke.value[Ge.value] || Ke.value[0];
        if (e && 3 === e.creationType) try {
          if (e.fastParamsData = JSON.parse(e.fastParams), e.modelRelations = e.modelRelations || [], "MODEL_ECOLOGY_VIDEO" === e.displayType) {
            const a = e?.modelRelations?.find((e => "WAN2.2" === e.resourceName));
            a || e.modelRelations.unshift({
              seq: 0,
              thumbnailUrl: ka,
              resourceName: "WAN2.2",
              resourceType: fe("ModelEcology.VideoModel")
            })
          }
          e.modelRelations = e.modelRelations.sort(((e, a) => Number(e.seq) - Number(a.seq))) || [], e.modelRelations?.map((a => {
            const t = e.fastParamsData?.loraModelList?.find((e => e.detailId === a.resourceDetailId));
            return t && (a.fastParamsModelInfo = t), a
          }))
        } catch (a) {
          console.error(a)
        }
        return e || null
      })), Je = t((() => Ge.value > 0)), _e = t((() => Ge.value < Ke.value.length - 1)), $e = () => {
        const e = document.querySelector(".main-image");
        return e ? {
          width: e.clientWidth,
          height: e.clientHeight
        } : {
          width: 720,
          height: 720
        }
      }, ea = () => {
        Je.value && (Ge.value--, la())
      };
      t((() => {
        if (!Qe.value?.imageSize) return 0;
        const [e, a] = Qe.value.imageSize.split("×").map(Number), {
          width: t,
          height: l
        } = $e();
        let s;
        const o = e / a;
        s = o > t / l ? t : l * o;
        return Math.max(0, (t - s) / 2) + 12
      })), t((() => {
        if (!Qe.value?.imageSize) return 0;
        const [e, a] = Qe.value.imageSize.split("×").map(Number), {
          width: t,
          height: l
        } = $e();
        let s;
        const o = e / a;
        s = o > t / l ? t / o : l;
        return Math.max(0, (l - s) / 2) + 8
      }));
      const aa = () => {
          _e.value && (Ge.value++, la())
        },
        ta = () => {
          _e.value ? Ge.value++ : la()
        },
        la = () => {
          xe.value && (clearTimeout(xe.value), xe.value = null), Fe.value = !1
        },
        sa = () => {
          if (!Fe.value) return;
          const e = Ke.value[Ge.value] || Ke.value[0];
          "mp4" === e?.fileType ? console.log("当前是视频，等待视频播放完成") : xe.value = setTimeout((() => {
            ta(), Fe.value && sa()
          }), 4e3)
        },
        oa = () => {
          Fe.value && (ta(), Fe.value && sa())
        },
        ia = t((() => Pe.value?.id || re.params.id || I.data?.id || "")),
        ra = v;
      l(null);
      const na = async () => {
        if (!Ie.userId) return void ge();
        if (Qe.value?.creationType === Z.MODEL_ECOLOGY) return m(1, {
          code: "MODEL_CREATE_Works_CreatClicknumber1",
          eventId: "MODEL_CREATE_Works_CreatClicknumber1",
          desc: "作品中点击一键同款次数",
          type: j[Qe.value?.fastTemplateCode]
        }), m(1, {
          code: "MODEL_CREATE_Works_Creat_Clicknumber2",
          eventId: "MODEL_CREATE_Works_Creat_Clicknumber2",
          desc: "点击【一键同款】的去重人数",
          userId: x(),
          type: j[Qe.value?.fastTemplateCode]
        }), void window.open(w.resolve({
          name: "modelCology",
          query: {
            outputId: Qe.value.outputId,
            fastTemplateCode: Qe.value.fastTemplateCode,
            webappId: Qe.value.webappId
          }
        }).href, "_blank");
        let e, a = "mp4" === Qe.value?.fileType ? Qe.value?.fileUrl + "?ci-process=snapshot&time=0&format=jpg&width=320&height=426" : "gif" === Qe.value?.fileType ? Qe.value?.fileUrl + "?imageMogr2/format/jpg" : Qe.value?.fileUrl;
        Qe.value?.contentType === F.WORKFLOW ? (e = await Se({
          creationRequest: {
            requestType: Qe.value?.workflowState ? 1 : 2,
            fileUrl: a
          },
          workflowId: Qe.value?.workflowId,
          creationId: ia.value,
          copyMode: 1,
          contentType: 1
        }), window.open(w.resolve({
          name: "workflow",
          params: {
            id: e.id
          }
        }).href, "_blank")) : Qe.value?.contentType === F.WEBAPP ? (e = await Re({
          creationRequest: {
            outputId: Qe.value.outputId,
            requestType: Qe.value?.webappState ? 1 : 2,
            fileUrl: a
          },
          webappId: Qe.value?.webappId,
          creationId: ia.value
        }), window.open(w.resolve({
          name: "aiDetail",
          params: {
            webappId: e.id
          },
          query: {
            creationId: ia.value,
            creationRequest: JSON.stringify({
              outputId: Qe.value.outputId,
              requestType: Qe.value?.webappState ? 1 : 2
            })
          }
        }).href, "_blank")) : Qe.value?.contentType === F.FAST_WEBAPP ? window.open(w.resolve({
          name: "quickCreate",
          query: {
            outputId: Qe.value.outputId,
            fastTemplateCode: Qe.value.fastTemplateCode,
            webappId: Qe.value.webappId
          }
        }).href, "_blank") : Qe.value?.contentType === F.FAST_WEBAPP_V2 && window.open(w.resolve({
          name: "quickCreate",
          query: {
            [oe]: Qe.value.outputId
          }
        }).href, "_blank")
      }, ca = (e = !0) => {
        e && le(), ze.value = !1, ra("close")
      }, ua = t((() => {
        const e = JSON.parse(localStorage.getItem("userInfo"))?.inviteCode || "";
        return `${window.location.origin}/works-details-page/${ia.value}?inviteCode=${e}`
      })), da = t((() => `超好玩，推荐给你！\n体验地址：${ua.value}`)), ma = t((() => `It's extremely fun and I highly recommend it to you!\nExperience link: ${ua.value}`));
      t((() => pe.value ? ma.value : da.value));
      const pa = () => {
          Ie.userId ? (m(1, {
            code: "MODEL_CREATE_WorkShare",
            eventId: "MODEL_CREATE_WorkShare",
            desc: "复制链接成功",
            WorkID: ia.value,
            Result: 1
          }), se(fe, ua.value)) : ge()
        },
        va = async () => {
          if (!Ie.userId) return void ge();
          const {
            outputId: e,
            fileUrl: a,
            fileType: t
          } = Qe.value, l = a?.split("/").pop() || "";
          Y(a, l, t, "")
        }, Aa = e => {
          if (!Ie.userId) return void ge();
          let a, t = "";
          1 === e ? (a = Le.value ? ke : ye, t = Le.value ? fe("WorksSquare.Unliked") : fe("WorksSquare.Liked")) : (a = qe.value ? ke : ye, t = qe.value ? fe("Collect.CancelCollect") : fe("Collect.Collected"));
          a({
            dataId: ia.value,
            operateType: e,
            dataType: "CREATION"
          }).then((e => {
            p.success(t), ga()
          }))
        }, ga = async () => {
          if (!x()) return;
          const e = {
            dataId: ia.value,
            dataType: "CREATION"
          };
          De(e).then((e => {
            qe.value = e.collected, Le.value = e.liked, Oe.value = e.likeCount || 0, Me.value = e.collectCount || 0
          }))
        }, Ia = l(!0), $a = async (e, a, t, l) => {
          let s = {};
          a || (Ia.value = !0), "webapp" == I.from ? s.webappId = I.fromId : "workflow" == I.from ? s.workflowId = I.fromId : "user" !== I.from && "user-pub" !== I.from || (s.isUserList = !0, s.userId = t || I?.data?.owner?.id);
          const o = await we({
            creationId: e,
            queryType: "current",
            sort: Ve.value.activeSortId ?? "",
            ...s,
            search: Ve.value.searchVal ?? "",
            tags: Ve.value.tags ?? [],
            ...Ve.value
          }).catch((() => {
            Ia.value = !1
          }));
          Ia.value = !1;
          const i = o || {};
          return i?.currentResponse && (Te.value = i?.currentResponse, Le.value = i?.currentResponse?.liked || !1, qe.value = i?.currentResponse?.collected || !1, Oe.value = i?.currentResponse?.statisticsInfo?.likeCount || 0, Me.value = i?.currentResponse?.statisticsInfo?.collectCount || 0), l && (Ge.value = 0), g((() => {
            Ke.value.length <= 1 || (la(), Fe.value = !0, g((() => {
              sa()
            })))
          })), i
        }, et = () => {
          w.push(`/user-center/${Pe.value?.owner?.id}`)
        }, at = async (e, a = "scroll") => {
          const {
            id: t,
            owner: l
          } = e;
          la(), await $a(t, a, "user" === I.from || "user-pub" === I.from ? l?.id : void 0, !0), "scroll-left" === a && lt.value?.scrollActiveToCenter()
        }, tt = async () => {
          if (Xe.value.canLoadMore && !Ne.value && Ue.value && (!Xe.value.hasFrom || Xe.value.isLoadRecommend)) try {
            Ne.value = !0;
            let e = he,
              a = {
                ...Ve.value,
                size: 30
              };
            switch (I.from) {
              case "user":
                e = Ce, a = {
                  ...I.queryListParam
                };
                break;
              case "user-pub":
                e = be, a = {
                  ...I.queryListParam
                }
            }
            const {
              records: t
            } = await e({
              ...a,
              current: He.value + 1
            });
            t && t.length > 0 ? (Be.value.push(...t), He.value++) : (Ue.value = !1, console.log("没有更多数据了"))
          } catch (e) {
            console.error("加载更多数据失败:", e)
          } finally {
            Ne.value = !1
          }
        };
      A((() => I.visible), (async e => {
        e && await (async () => {
          He.value = 1, Be.value = [], Ue.value = !0
        })()
      }));
      const lt = l(),
        st = T((e => {
          e.preventDefault();
          const a = Be.value.findIndex((e => e.id === ia.value));
          if (-1 === a) return;
          const t = document.getElementById("scroll-item-wrapper"),
            l = t?.querySelector(".scroll-item.active");
          if (!t || !l) return;
          const s = t.clientHeight,
            o = l.offsetTop,
            i = l.offsetHeight,
            r = t.scrollTop + s / 2 - i / 2,
            n = Math.abs(o - r) < 2,
            c = e.deltaY > 0;
          let u = a;
          if (c && a < Be.value.length - 1 ? u++ : !c && a > 0 && u--, u === a) n || lt.value?.scrollActiveToCenter(), c && a === Be.value.length - 1 && Ue.value && tt();
          else {
            const e = Be.value[u];
            e && (at(e, "scroll-left"), g((() => {
              lt.value?.scrollActiveToCenter()
            })))
          }
        }), 100),
        ot = e => {
          console.log("复制提示词:", e)
        },
        it = e => {
          console.log("复制创意描述:", e)
        },
        rt = () => {
          try {
            const e = sessionStorage.getItem("workDetailDataList");
            if (Ve.value = JSON.parse(sessionStorage.getItem(K.RH_WORK_DETAIL_QUERY_PARAM)) || {}, He.value = Ve.value.current || 1, Ae.value = !!re.query.inviteCode, G(e)) {
              Xe.value.isLoadRecommend = !0;
              he({
                current: 1,
                size: 30,
                sort: "RECOMMEND",
                tags: []
              }).then((e => {
                Be.value = e.records
              }))
            } else Be.value = (e => {
              if (e.length <= 30) return e;
              const a = e.findIndex((e => e.id === ia.value));
              if (-1 === a) return e.slice(0, 30);
              let t = a - 15,
                l = a + 15;
              if (t < 0) {
                const a = Math.abs(t);
                t = 0, l = Math.min(e.length, l + a)
              }
              if (l > e.length) {
                const a = l - e.length;
                l = e.length, t = Math.max(0, t - a)
              }
              return l - t > 30 && (l = t + 30), e.slice(t, l)
            })(X(JSON.parse(e ?? "[]"))), sessionStorage.removeItem("workDetailDataList");
            sessionStorage.removeItem(K.RH_WORK_DETAIL_QUERY_PARAM)
          } catch (e) {
            console.error("获取查询参数失败:", e)
          }
        };
      return (async () => {
        const e = await $a(ia.value);
        e?.currentResponse && Q({
          title: fe("SeoOpt.WorksSquareDetailsSEOTitle", {
            title: e?.currentResponse?.intro || ""
          }),
          ogTitle: fe("SeoOpt.WorksSquareDetailsSEOTitle", {
            title: e?.currentResponse?.intro || ""
          }),
          keywords: fe("SeoOpt.WorksSquareDetailsSEOKeywords"),
          description: fe("SeoOpt.WorksSquareDetailsSEODescription", {
            WorksSquareSEODescription: e?.currentResponse?.intro || ""
          }),
          ogDescription: fe("SeoOpt.WorksSquareDetailsSEODescription", {
            WorksSquareSEODescription: e?.currentResponse?.intro || ""
          })
        })
      })(), f((() => {
        rt()
      })), (e, a) => {
        const t = me,
          l = z,
          m = L;
        return o(), P(m, {
          class: "work-detail-modal",
          onContextmenu: a[6] || (a[6] = q((() => {}), ["prevent"])),
          visible: ze.value,
          footer: null,
          closable: !1,
          fullScreen: "",
          width: "100%"
        }, {
          default: O((() => {
            return [Ia.value ? (o(), s("div", wa, [M(t)])) : (o(), s("div", {
              key: 1,
              class: "modal-content",
              onClick: a[5] || (a[5] = q((() => {}), ["stop"]))
            }, [i("div", ha, [i("div", {
              class: "animate__animated animate__fadeIn animate__faster left-section",
              onWheel: a[4] || (a[4] = e => Be.value && Be.value.length ? d(st)(e) : null)
            }, [i("div", Ca, [i("div", {
              class: "back-btn",
              onClick: a[0] || (a[0] = e => ca(!0))
            }, [i("img", {
              src: d("data:image/png;base64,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"),
              alt: ""
            }, null, 8, ba)]), i("div", Da, [i("img", {
              src: d("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAABCCAYAAADjVADoAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAOKSURBVHic7ZpRbuM2EIb/UYrIj+oJagOFLL45QN8b38C5QfYEG58gzgmSPUFyg90beA9QwHkjJRSge4K6b1YCc/aFLgyv3FUoOTKK+d4iIeT4N/nPkGNAEARBEAQhDOpycq11H8A1Ea3iOH4aDAarrmL5qauJAYCIHgFcAkBZlh8BDDqLpauJtdZ9IrK7z+I4/rmrVRF1Mekh1ut10tXcJyVEl4gQHhHCI0J4RAiPCOERITwihEeE8IgQHhHCI0J4RAiPCOEJvpix1ibr9XoEYKmUWrYb1tsoimK02WwSpdTX0DGCV0RZlgsimhOR1VrPQsdpitZ65pxbENHcGGOttUF3GkFC5Hk+AdDf/k1Et8aYz6FBhGCtTfI8fySi253H/ZeXl8uQ8YKEIKKqrTApy3LhL2SPita6X5blgpmv9985555DxgwSIk3TZ2a+q3jVJ6J5URSjkHHrUBTFiIjmuytyh2moXwV7hFJqRkRXAPYvW/vOuYUx5iZ07EMYY26cc4sKEVbMPM6y7CF07EbpczgcfmHmCwBV38J9myZaFMU9gPuKV0tmvmiSMdBGHaGUWjLzGMB3gWxNtIlvWGsTY8zcOVe1wr7GcXzRRvpupaBSSi2zLBsf8I0JEc1DxNia4rYJtEsURQ9Zlo3b6oO0WlkqpWYAphWv+l6M2qlNa31JRFV+AADTNE2r5gmm9RI7y7KHKIqqfGMrxg99wxhz4zPDfl3S2BQPcbSWn2/pVaa5KIoeNpvNp/2WHzMPzs7OPh7wgyUzj49Vzh+192mtTcqyfAQw+W5ioj+Z+de9x38A+K1iqC9xHH84Zl/0XZrAWuvZXilcG2a+895zVN6tG+4LrKo64BArZp4qpZ6OGNa/1BbCH7u3e/cpZK8WRTFyzn0+kAl2WUZRdJWm6ZvPDaFx1r6P8Mfu7Qf4HcD4rUGmafqstR7/x1kBAJ6Z+SpN0yBTDI2z1orwpvf37jNmHoQ6uLU2eX19vd3PDkT0dH5+Pg01xSZx1loR6/U6IWrPTvwHnWqt//EmugJwNxwOG9UHTeLs9DdUPhvMrLVJlz8kw6lc3nYtAk5FiFNAhPCIEB4RwiNCeEQIT3AdQUT3eZ53nvZ2YebgBlOTgmrCzA3+/bT432+NXq9Xa9XWEsIfWhr1DTpiWbdqrb01mPkDgOsoin5pFNo74Zz7q9frtX7JKwiCIAiCsM83tmiHCAZVgPcAAAAASUVORK5CYII="),
              class: "icon",
              onClick: va
            }, null, 8, Sa), i("div", Ra, [i("img", {
              src: Le.value ? d(J) : d(_),
              class: "icon",
              onClick: a[1] || (a[1] = e => Aa(1))
            }, null, 8, Ea), W(i("span", null, n(Oe.value), 513), [
              [B, Oe.value > 0]
            ])]), i("div", Ta, [i("img", {
              src: qe.value ? d($) : d(ee),
              class: "icon",
              onClick: a[2] || (a[2] = e => Aa(2))
            }, null, 8, Pa), W(i("span", null, n(Me.value), 513), [
              [B, Me.value > 0]
            ])]), i("img", {
              src: d("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAsCAYAAAAehFoBAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAPuSURBVFiF7VhdaBxVFP7OHTeIFLvSWrMIxRgyc+8mUJ9MsNBKtfSl9kEEQYQiPsRWcMEqKmINRVB8KKJS6h9CRQMRtJQGhGrzVpGCBWF37mxcYkttBSlrAkWzP3N8mBkYQ+7M7ma2+LDfy9x77vnO/fbcnzmzwAADDDBAEqhTR631TiKaZuY9zLyNiHLGoEQV3/d3KaVurB1zXXefEGLKwLvZarW+LBaL13sWXKvVNjebzY8APJnmG4cQYr9t2/NxW7Vavd/3/VoK9Uo+ny8ODw/fXG/wtiSm53lbG43GBSIai5mXmVkT0d8J1Eqz2Ty31thut5eJaAXAnQnc7SsrKw8DmF9vMFGw7/uzMbHXiOh527bPEJGfxDNBKXVDa/0gEU35vk8IVqLEzA+smfcuUwyj4EqlspeIHg27v7fb7YfGx8ev9CI0DimlB8BDsIKvrhWbBmEaIKKnY93DWYiNQ2tdYua3Y6YfOuEZM0xEuwGAma8rpc5kITKC67rTAN6L+sw8TUQtAI+kcY0ZBlBAIPzXrIQi2AYHiehEzHRIKfVxp/ykQzcUPpu9y/svtNZPMPNnYaKYiF5wHOdkNzGSMpwptNYHAHwFwEKwci85jvNhNM7MbtS0LKtsinNLBFcqlb0AvgaQC8W+5jjO8biPUupHZt7ZarUmx8bGLpliJd7DWcB13d1EdDraYsx8TEr5znq+SqkLafH6muFyuTxJRGcB3BGa3lVKvbmRmH0T7HneDsuyvgOwCUFmj0spX0njLS0t5ZPG+yJ4cXGxyMzfA4gmf18pdSSNp7Uura6u1j3P+9bkk7lg13XtVqt1HsDW0HRSSlnqkP4YgtU4YHLI9NC5rnsfEZ0HcA+C2+ATx3EOdxEiKneNicw0w0KIDwDciyBLp2ZnZ58DwJnOkWUwZr4UPk9JKZ+ZmZnpqQxNQqaCpZRHc7lcXil1sNeaOQ2ZH7rR0dHlDdBTP9luWS2RFf5vglMPaNIXx19hc1OmkpLR+5bwff9a2LTn5uasTGWZsQXBLfOHycF8QQsRfWPlJyYm9vRDXRyu624BUIy6Rl0JMb6IGkR0bGFhod+l6JHozSuEOGtyMgp2HOdiWBqCiKYKhcLn/doa1Wr1cSJ6Oez+Wa/XPzX5Jm7ycrm83bKsiwC2Idhb5yzLesO27Z+yEFqr1TY3Go0XhRCvM7MVzvGUUmq2J8EIfv2k7/vz0YEIg/5GRL8wc10I0UutQMxcALALwO1RWABHpZRvJRI7ia61HgFwAsC+bv7x7AJXmbmklPomzbGryT3P2wHgWWbeD+DuDd7Rl4noZwCnh4aG5kZGRv7ZQKwBBhhggBD/Ao+RXi/aaMNCAAAAAElFTkSuQmCC"),
              class: "icon",
              onClick: pa
            }, null, 8, La)])]), i("div", qa, [i("div", Oa, ["mp4" === Qe.value?.fileType ? (o(), s("video", {
              key: Qe.value?.fileUrl,
              class: "video-item",
              width: "100%",
              height: "auto",
              onContextmenu: a[3] || (a[3] = q((() => {}), ["prevent"])),
              "webkit-playsinline": "",
              playsInline: "",
              "x5-playsinline": "",
              "t7-video-player-type": "inline",
              "x5-video-player-type": "h5-page",
              "x-webkit-airplay": "allow",
              disablePictureInPicture: "",
              preload: "metadata",
              autoplay: "",
              controls: "",
              controlslist: "nodownload noplaybackrate",
              onEnded: oa
            }, [i("source", {
              src: Qe.value?.fileUrl,
              type: "video/mp4"
            }, null, 8, Ma)], 32)) : (o(), s("img", {
              key: `img-${Qe.value?.fileUrl}`,
              src: Qe.value?.fileUrl + `?imageMogr2/format/webp/rquality/${d(H)()?"100":"60"}/ignore-error/1/minisize/1`,
              alt: "work image"
            }, null, 8, Wa)), Ke.value.length > 1 ? (o(), s("div", Ba, [(o(!0), s(y, null, k(Ke.value, ((e, t) => (o(), s("div", {
              class: r(["slide-nav", {
                "slide-nav-active": Ge.value === t
              }]),
              key: e.id,
              onClick: e => (e => {
                Ge.value = e, la()
              })(t)
            }, a[7] || (a[7] = [i("span", null, null, -1)]), 10, Ha)))), 128))])) : u("", !0), !e.$isAI && Qe.value?.fileUrl && 0 === Qe.value?.isWatermark ? (o(), s("img", {
              key: 3,
              src: d(ie),
              class: "watermark"
            }, null, 8, Na)) : u("", !0)])]), Ke.value.length > 1 ? (o(), s("div", Ua, [i("div", {
              class: r(["slide-nav-btn", {
                disabled: !Je.value
              }]),
              onClick: ea
            }, [M(d(N))], 2), i("div", {
              class: r(["slide-nav-btn", {
                disabled: !_e.value
              }]),
              onClick: aa
            }, [M(d(U))], 2)])) : u("", !0)], 32), i("div", Ga, [i("div", za, [i("div", Za, [i("div", {
              class: "left",
              onClick: et
            }, [i("img", {
              src: Pe.value?.owner?.avatar,
              class: "avatar"
            }, null, 8, ja)]), i("div", xa, [i("span", Fa, n(Pe.value?.owner?.name), 1), i("div", Va, [i("span", null, n((m = Pe.value?.publishTime, m ? V(m).format("YYYY-MM-DD") : "")), 1)])]), Pe.value?.owner?.id ? (o(), P(te, {
              key: 0,
              "follow-id": Pe.value?.owner?.id
            }, null, 8, ["follow-id"])) : u("", !0)]), i("div", Ya, [i("div", Ka, [i("p", null, n(e.$t("WorksSquare.WorkDescription")), 1), c(" " + n(Pe.value?.intro || e.$t("WorksSquare.NoDescription")), 1)]), Qe.value?.name ? (o(), s("div", Xa, n(Qe.value?.name), 1)) : u("", !0)]), je.value && Ze.value ? (o(), P(fa, {
              key: 0,
              "creation-detail-info": Qe.value,
              onCopy: it
            }, null, 8, ["creation-detail-info"])) : u("", !0), je.value && !Ze.value ? (o(), P(We, {
              key: 1,
              "creation-detail-info": Qe.value,
              onCopy: ot
            }, null, 8, ["creation-detail-info"])) : u("", !0), je.value ? (o(!0), s(y, {
              key: 2
            }, k(Qe.value?.modelRelations, (e => (o(), P(Ye, {
              "model-info": e
            }, null, 8, ["model-info"])))), 256)) : u("", !0), i("div", Qa, [M(ae, {
              ref_key: "commentWrapListRef",
              ref: Ee,
              owner: Pe.value?.owner,
              contentType: "CREATION",
              contentId: ia.value,
              closeHandleFn: () => ca(!1),
              showCommentSize: ""
            }, null, 8, ["owner", "contentId", "closeHandleFn"])])]), d(G)(Be.value) ? u("", !0) : (o(), s("div", Ja, [M(l, {
              type: "primary",
              class: "copy-btn",
              onClick: na
            }, {
              default: O((() => [c(n(e.$t("WorksSquare.CopyStyle")), 1)])),
              _: 1
            })]))]), d(G)(Be.value) || Ae.value ? u("", !0) : (o(), s("div", _a, [M(ya, {
              ref_key: "scrollListRef",
              ref: lt,
              items: Be.value,
              contentId: ia.value,
              imagesObj: Te.value,
              "scroll-id": "scroll-item-wrapper",
              onLoadMore: tt,
              onItemClick: at
            }, null, 8, ["items", "contentId", "imagesObj"])]))])]))];
            var m
          })),
          _: 1
        }, 8, ["visible"])
      }
    }
  }), [
    ["__scopeId", "data-v-d3ccbfef"]
  ]);
export {
  $a as
  default
};
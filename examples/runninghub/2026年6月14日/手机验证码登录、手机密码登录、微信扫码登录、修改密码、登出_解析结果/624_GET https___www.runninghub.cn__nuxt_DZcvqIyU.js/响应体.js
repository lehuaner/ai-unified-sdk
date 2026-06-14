import {
  a6 as a,
  e,
  o as t,
  $ as s,
  f as r,
  h as l,
  O as i,
  Q as o,
  r as n,
  g as d,
  e_ as c,
  e$ as m,
  V as p,
  K as u,
  a0 as g,
  a1 as v,
  cD as y,
  Y as f,
  ao as D,
  X as b,
  aq as k,
  D as I,
  R as h
} from "./DqA9KkXm.js";
import {
  u as w
} from "./CBDfav8j.js";
import {
  t as T,
  a as N
} from "./iQy-BFVh.js";
import x from "./DdRfL8ZX.js";
import {
  w as E,
  l as L,
  a as A
} from "./CN6YFMyu.js";
import {
  E as S
} from "./CCKS95BW.js";
const C = "" + new URL("lora_loading.42a9_8pt.mp4", import.meta.url).href,
  P = {
    class: "gradient-dash-border",
    "aria-hidden": "true"
  },
  U = {
    key: 0,
    class: "gdb-svg",
    viewBox: "0 0 100 100",
    preserveAspectRatio: "none"
  },
  _ = ["src"],
  V = i(a({
    __name: "RHTicker",
    props: {
      type: {
        default: "video"
      }
    },
    setup: a => (a, i) => (t(), e("div", P, ["ticker" === a.type ? (t(), e("svg", U, i[0] || (i[0] = [r('<defs data-v-a0d4b92f><linearGradient id="gdb-grad" x1="0%" y1="0%" x2="100%" y2="0%" data-v-a0d4b92f><stop offset="0%" stop-color="#02DBA3" data-v-a0d4b92f></stop><stop offset="25%" stop-color="#02DBA3" data-v-a0d4b92f></stop><stop offset="50%" stop-color="#02DBA3" data-v-a0d4b92f></stop><stop offset="75%" stop-color="#02DBA3" data-v-a0d4b92f></stop><stop offset="100%" stop-color="#02DBA3" data-v-a0d4b92f></stop></linearGradient></defs><rect x="0" y="0" width="100" height="100" rx="0" ry="0" fill="none" stroke="url(#gdb-grad)" stroke-width="1" stroke-linecap="round" stroke-dasharray="4 6" data-v-a0d4b92f></rect>', 2)]))) : s("", !0), "video" === a.type ? (t(), e("video", {
      key: 1,
      class: "ticker-video",
      src: l(C),
      autoplay: "",
      loop: "",
      muted: ""
    }, null, 8, _)) : s("", !0)]))
  }), [
    ["__scopeId", "data-v-a0d4b92f"]
  ]),
  R = {
    class: "train-detail-data-item-wrap"
  },
  W = {
    key: 0,
    class: "noise-wrap"
  },
  j = {
    key: 1,
    class: "noise-wrap"
  },
  B = {
    key: 2,
    class: "text-gray h-100 w-100 d-flex align-items-center justify-content-center"
  },
  M = {
    key: 3,
    class: "lora-item-wrap lora-item-success"
  },
  F = {
    key: 0,
    class: "text-gray h-100 w-100 d-flex align-items-center justify-content-center"
  },
  G = {
    key: 1,
    class: "text-gray h-100 w-100 d-flex align-items-center justify-content-center"
  },
  X = ["src"],
  Q = ["src"],
  H = ["src"],
  O = ["src"],
  q = {
    class: "lora-item-bottom"
  },
  Y = {
    key: 0,
    class: "lora-item-bottom-input"
  },
  $ = ["title"],
  z = {
    key: 4,
    class: "text-center"
  },
  K = {
    key: 0,
    class: "text-center"
  },
  J = ["src"],
  Z = {
    class: "text-failed"
  },
  aa = {
    key: 5,
    class: "lora-item-wrap lora-item-running w-100 h-100"
  },
  ea = ["src"],
  ta = ["src"],
  sa = ["src"],
  ra = ["src"],
  la = {
    class: "lora-item-bottom"
  },
  ia = {
    class: "w-75 d-inline-block text-truncate align-bottom"
  },
  oa = {
    key: 6,
    class: "text-center"
  },
  na = {
    key: 0,
    class: "text-center"
  },
  da = ["src"],
  ca = {
    class: "text-failed"
  },
  ma = {
    key: 7,
    class: "text-center"
  },
  pa = {
    key: 0,
    class: "text-center"
  },
  ua = ["src"],
  ga = {
    class: "text-failed"
  },
  va = i(a({
    __name: "TrainDetailDataItem",
    props: {
      parentData: {},
      data: {},
      modelType: {},
      baseModelSubType: {}
    },
    emits: ["refresh"],
    setup(a, {
      emit: r
    }) {
      const {
        trainingModelsRename: i
      } = w(), {
        t: C
      } = o(), P = r, U = a, _ = n(null), va = d((() => ({
        [c.QUEUE]: {
          previewText: C("Pretrain.Queueing"),
          bgImage: null
        },
        [c.RUNNING]: {
          previewText: C("Pretrain.Generating"),
          bgImage: null
        },
        [c.SUCCESS]: {
          previewText: "",
          bgImage: null
        },
        [c.FAILED]: {
          previewText: C("Pretrain.LoraFailed"),
          bgImage: N
        },
        [c.CANCELLED]: {
          previewText: C("Pretrain.LoraCancelled"),
          bgImage: T
        },
        [c.WAITING]: {
          previewText: C("Pretrain.Waiting"),
          bgImage: null
        }
      }))), ya = d((() => [c.FAILED, c.CANCELLED].includes(U.parentData.status) && va.value[U.parentData.status]?.bgImage)), fa = d((() => {
        if (wa.value) return !1;
        return [c.RUNNING, c.QUEUE].includes(U.parentData.status) && !U.data.coverImage
      })), Da = d((() => !wa.value && U.parentData.status === c.FAILED)), ba = d((() => U.data.status === m.DELETE || U.data.status === m.EXPIRED)), ka = d((() => U.parentData.expired && U.parentData.status === c.SUCCESS)), Ia = d((() => U.data.status === m.UPLOAD_FAILED)), ha = d((() => "WAN2.2-I2V" === U.parentData?.modelType || "WAN2.2-T2V" === U.parentData?.modelType)), wa = d((() => ha.value && 100 === U.data.progress)), Ta = d((() => U.parentData.status === c.SUCCESS || wa.value)), Na = d((() => {
        const a = U.data.coverImage;
        return !!a && (a.toLowerCase().includes(".mp4") || a.toLowerCase().includes(".webp"))
      })), xa = async (a, e) => {
        switch (e) {
          case "edit":
            a.isEdit = !0, await I(), _.value?.focus();
            break;
          case "blur":
            Ea(a)
        }
      }, Ea = async a => {
        a.loraName ? (a.isEdit = !1, i({
          trainingId: U.parentData.trainingId,
          modelId: a.loraId,
          newName: a.loraName
        }).then((() => {
          P("refresh")
        })).catch((a => {
          h.error(C("Pretrain.RenameFailed"))
        }))) : h.error(C("Pretrain.ModelNameRequired"))
      };
      return (a, r) => {
        const i = y,
          o = D;
        return t(), e("div", R, [fa.value ? (t(), p(V, {
          key: 0
        })) : s("", !0), u("div", {
          class: k(["train-detail-data-item", a.data.isSelect ? "train-detail-data-item-select" : "", a.parentData.status, (fa.value, "")])
        }, ["WAN2.2-I2V" !== a.modelType && "WAN2.2-T2V" !== a.modelType || "low" !== a.baseModelSubType ? s("", !0) : (t(), e("div", W, g(l(C)("Pretrain.LowNoise")), 1)), "WAN2.2-I2V" !== a.modelType && "WAN2.2-T2V" !== a.modelType || "high" !== a.baseModelSubType ? s("", !0) : (t(), e("div", j, g(l(C)("Pretrain.HighNoise")), 1)), ka.value ? (t(), e("div", B, g(l(C)("Pretrain.ModelHasBeenDeleted")), 1)) : Ta.value ? (t(), e("div", M, [ba.value ? (t(), e("div", F, g(l(C)("Pretrain.ModelHasBeenDeleted")), 1)) : Ia.value ? (t(), e("div", G, g(l(C)("Pretrain.LoraFailed")), 1)) : (t(), e(v, {
          key: 2
        }, [Na.value ? (t(), p(x, {
          key: 0,
          src: a.data.coverImage,
          class: "lora-item-image w-100 h-100"
        }, null, 8, ["src"])) : a.data.coverImage && !Na.value ? (t(), e("img", {
          key: 1,
          class: "lora-item-image w-100 h-100",
          src: a.data.coverImage,
          alt: ""
        }, null, 8, X)) : "WAN2.2-I2V" === a.parentData?.modelType || "WAN2.2-T2V" === a.parentData?.modelType ? (t(), e("img", {
          key: 2,
          class: "lora-item-image w-100 h-100",
          src: l(E),
          alt: ""
        }, null, 8, Q)) : "LTX2-I2V" === a.parentData?.modelType ? (t(), e("img", {
          key: 3,
          class: "lora-item-image w-100 h-100",
          src: l(L),
          alt: ""
        }, null, 8, H)) : "LTX23-I2V" === a.parentData?.modelType ? (t(), e("img", {
          key: 4,
          class: "lora-item-image w-100 h-100",
          src: l(A),
          alt: ""
        }, null, 8, O)) : s("", !0), (n = a.data, (U.parentData.status === c.SUCCESS || wa.value) && n.isSelect && "RUNNING" !== a.parentData.status ? (t(), p(i, {
          key: 5,
          checked: a.data.isSelect,
          "onUpdate:checked": r[0] || (r[0] = e => a.data.isSelect = e),
          class: "rh-checkbox lora-item-checkbox"
        }, null, 8, ["checked"])) : s("", !0)), u("div", q, [a.data.isEdit ? (t(), e("div", Y, [f(o, {
          ref_key: "inputRef",
          ref: _,
          maxLength: "30",
          value: a.data.loraName,
          "onUpdate:value": r[1] || (r[1] = e => a.data.loraName = e),
          valueModifiers: {
            trim: !0
          },
          class: "rh-input h-100",
          onPressEnter: r[2] || (r[2] = e => Ea(a.data)),
          onBlur: r[3] || (r[3] = e => xa(a.data, "blur"))
        }, null, 8, ["value"])])) : (t(), e("div", {
          key: 1,
          class: "lora-item-content-title",
          onClick: r[4] || (r[4] = b((e => xa(a.data, "edit")), ["stop"]))
        }, [u("span", {
          class: "w-75 d-inline-block text-truncate align-bottom",
          title: a.data.loraName
        }, g(a.data.loraName), 9, $), f(l(S), {
          class: "rh-icon"
        })]))])], 64))])) : Da.value ? (t(), e("div", z, [ya.value ? (t(), e("div", K, [u("img", {
          class: "bg-image",
          src: va.value[a.parentData.status]?.bgImage,
          alt: ""
        }, null, 8, J)])) : s("", !0), u("span", Z, g(l(C)("Pretrain.LoraFailed")), 1)])) : a.parentData.status === l(c).RUNNING ? (t(), e("div", aa, [a.data.coverImage && Na.value ? (t(), p(x, {
          key: 0,
          src: a.data.coverImage,
          class: "lora-item-image w-100 h-100"
        }, null, 8, ["src"])) : a.data.coverImage && !Na.value ? (t(), e("img", {
          key: 1,
          class: "lora-item-image w-100 h-100",
          src: a.data.coverImage,
          alt: ""
        }, null, 8, ea)) : 100 !== a.data?.progress || "WAN2.2-I2V" !== a.parentData?.modelType && "WAN2.2-T2V" !== a.parentData?.modelType ? 100 === a.data?.progress && "LTX2-I2V" === a.parentData?.modelType ? (t(), e("img", {
          key: 3,
          class: "lora-item-image w-100 h-100",
          src: l(L),
          alt: ""
        }, null, 8, sa)) : 100 === a.data?.progress && "LTX23-I2V" === a.parentData?.modelType ? (t(), e("img", {
          key: 4,
          class: "lora-item-image w-100 h-100",
          src: l(A),
          alt: ""
        }, null, 8, ra)) : s("", !0) : (t(), e("img", {
          key: 2,
          class: "lora-item-image w-100 h-100",
          src: l(E),
          alt: ""
        }, null, 8, ta)), u("div", la, [u("span", ia, g(a.data.progress) + "%", 1)])])) : a.parentData.status === l(c).CANCELLED ? (t(), e("div", oa, [ya.value ? (t(), e("div", na, [u("img", {
          class: "bg-image",
          src: va.value[a.parentData.status]?.bgImage,
          alt: ""
        }, null, 8, da)])) : s("", !0), u("span", ca, g(l(C)("Pretrain.LoraCancelled")), 1)])) : a.parentData.status === l(c).QUEUE ? (t(), e("div", ma, [ya.value ? (t(), e("div", pa, [u("img", {
          class: "bg-image",
          src: va.value[a.parentData.status]?.bgImage,
          alt: ""
        }, null, 8, ua)])) : s("", !0), u("span", ga, g(va.value[a.parentData.status]?.previewText), 1)])) : s("", !0)], 2)]);
        var n
      }
    }
  }), [
    ["__scopeId", "data-v-86631ddf"]
  ]),
  ya = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: va
  }, Symbol.toStringTag, {
    value: "Module"
  }));
export {
  V as R, va as T, ya as a
};
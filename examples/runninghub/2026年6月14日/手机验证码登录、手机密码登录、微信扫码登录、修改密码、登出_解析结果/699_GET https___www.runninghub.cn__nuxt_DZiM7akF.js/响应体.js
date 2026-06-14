import {
  R as e
} from "./Rk3PSd3J.js";
import {
  r as s
} from "./D8pe5KM3.js";
import {
  a6 as o,
  b4 as a,
  Q as l,
  b5 as i,
  r as t,
  e as r,
  o as m,
  K as p,
  Y as d,
  a3 as u,
  a0 as c,
  h as v,
  a1 as j,
  cZ as n,
  O as h
} from "./DqA9KkXm.js";
import "./DdVB0PZX.js";
import "./DVW8W0hb.js";
import "./BSDbmUSC.js";
import "./BW_zTKgX.js";
import "./hiaKg8wJ.js";
import "./BZ3yKOUS.js";
import "./CNCqJFyf.js";
import "./DARGJsSY.js"; /* empty css        */
import "./Bdjrop4w.js";
import "./D_9qqm-R.js";
import "./BF4hCkmu.js";
import "./BnIyyqti.js";
import "./DK07yYty.js"; /* empty css        */
import "./D8PL_d9J.js";
import "./cD9wmrh4.js";
import "./CYuklTl-.js";
import "./BbZrLd4L.js";
import "./Bb1gWbEh.js";
import "./DCS5oDLx.js";
import "./BCYU-l_c.js";
const y = ["title"],
  I = {
    class: "model-library"
  },
  M = {
    class: "library-text"
  },
  b = ["src"],
  f = h(o({
    name: "AIModel",
    __name: "ApiModel",
    props: a({
      childItem: {
        default: () => ({})
      }
    }, {
      modelValue: {},
      modelModifiers: {}
    }),
    emits: ["update:modelValue"],
    setup(o) {
      const a = o,
        {
          t: h
        } = l(),
        f = i(o, "modelValue"),
        N = t(!1),
        R = t(""),
        T = t(""),
        C = t(!1),
        A = t(""),
        E = t(!1);
      n("choiceAIModel", (e => {
        let s = "";
        const o = e?.versionResourceName?.lastIndexOf?.("/");
        s = e?.versionResourceName?.substring(o + 1), f.value = s, N.value = !1
      }));
      const U = () => {
        N.value = !1
      };
      return (o, l) => (m(), r(j, null, [p("div", {
        class: "model-container",
        onClick: l[0] || (l[0] = e => {
          return s = "choice", o = a.childItem.modelType, void(a.childItem.disabled || (E.value = "UNET" === o, N.value = !0, T.value = s, A.value = o || "", R.value = h("ChoiceModel"), C.value = "choice" !== s));
          var s, o
        })
      }, [p("div", {
        class: "center-area ellipsis",
        style: u({
          opacity: f.value ? 1 : .5
        }),
        title: f.value
      }, c(f.value ? f.value : o.$t("NoModel")), 13, y), p("div", I, [p("span", M, c(o.$t("ChoiceModel")), 1), p("img", {
        class: "chevron-icon",
        src: v(s),
        alt: ""
      }, null, 8, b)])]), d(e, {
        open: N.value,
        title: R.value,
        type: T.value,
        hideRadio: C.value,
        resourceType: A.value,
        isUNET: E.value,
        itemWidth: 250,
        onCloseModal: U
      }, null, 8, ["open", "title", "type", "hideRadio", "resourceType", "isUNET"])], 64))
    }
  }), [
    ["__scopeId", "data-v-e20c6bd7"]
  ]);
export {
  f as
  default
};
import {
  R as e
} from "./CnFCAlhg.js";
import {
  a6 as m,
  b4 as a,
  b5 as s,
  E as t,
  v as i,
  e as r,
  o,
  K as u,
  $ as l,
  Y as n,
  h as d,
  O as E
} from "./DqA9KkXm.js";
import {
  _ as p
} from "./Bc7TV4R0.js";
import "./DujhOqnv.js";
import "./VPrdNIIw.js";
const c = {
    class: "number-container"
  },
  _ = {
    class: "number-input"
  },
  N = E(m({
    name: "ApiNumberInput",
    __name: "ApiNumberInput",
    props: a({
      childItem: {
        default: () => {}
      }
    }, {
      modelValue: {},
      modelModifiers: {}
    }),
    emits: ["update:modelValue"],
    setup(m, {
      expose: a
    }) {
      const E = m,
        N = s(m, "modelValue"),
        I = () => {
          let e = Number(E.childItem?.min || 0),
            m = Number(E.childItem?.max || 9999999999);
          e < -Number.MAX_SAFE_INTEGER && (e = -Number.MAX_SAFE_INTEGER), e > Number.MAX_SAFE_INTEGER && (e = Number.MAX_SAFE_INTEGER), m > Number.MAX_SAFE_INTEGER && (m = Number.MAX_SAFE_INTEGER), m < -Number.MAX_SAFE_INTEGER && (m = -Number.MAX_SAFE_INTEGER);
          const a = Math.floor(Math.random() * (m - e + 1)) + e;
          N.value = String(a)
        };
      return t((() => {})), i((() => {})), a({}), (m, a) => {
        const s = p;
        return o(), r("div", c, [u("div", _, [n(s, {
          min: E.childItem?.min || 0,
          max: E.childItem?.max || 9999999999,
          precision: E.childItem?.precision || 0,
          step: E.childItem?.step || 1,
          value: N.value,
          "onUpdate:value": a[0] || (a[0] = e => N.value = e)
        }, null, 8, ["min", "max", "precision", "step", "value"])]), E.childItem?.hasRandom ? (o(), r("div", {
          key: 0,
          class: "random-btn",
          onClick: I
        }, [n(d(e), {
          width: "24",
          height: "24"
        })])) : l("", !0)])
      }
    }
  }), [
    ["__scopeId", "data-v-834e3cee"]
  ]);
export {
  N as
  default
};
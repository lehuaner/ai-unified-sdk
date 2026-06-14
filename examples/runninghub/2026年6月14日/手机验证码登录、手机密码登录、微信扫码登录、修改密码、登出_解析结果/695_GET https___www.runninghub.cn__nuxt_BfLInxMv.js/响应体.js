import {
  a6 as e,
  b4 as c,
  b5 as d,
  g as t,
  e as l,
  o as a,
  K as n,
  Y as h,
  O as s
} from "./DqA9KkXm.js";
import {
  _ as i
} from "./rrZuidh7.js";
const o = {
    class: "boolean-container"
  },
  r = {
    class: "boolean-input"
  },
  u = s(e({
    name: "ApiBoolean",
    __name: "ApiBoolean",
    props: c({
      childItem: {
        default: () => {}
      },
      enStr: {
        default: ""
      }
    }, {
      modelValue: {},
      modelModifiers: {}
    }),
    emits: ["update:modelValue"],
    setup(e) {
      const c = e,
        s = d(e, "modelValue"),
        u = t((() => c.childItem?.["checkedText" + c.enStr] ? c.childItem["checkedText" + c.enStr] : c.childItem?.checkedText ? c.childItem.checkedText : void 0)),
        m = t((() => c.childItem?.["uncheckedText" + c.enStr] ? c.childItem["uncheckedText" + c.enStr] : c.childItem?.uncheckedText ? c.childItem.uncheckedText : void 0));
      return (e, c) => {
        const d = i;
        return a(), l("div", o, [n("div", r, [h(d, {
          size: "small",
          class: "rh-switch",
          checked: s.value,
          "onUpdate:checked": c[0] || (c[0] = e => s.value = e),
          "checked-children": u.value,
          "un-checked-children": m.value
        }, null, 8, ["checked", "checked-children", "un-checked-children"])])])
      }
    }
  }), [
    ["__scopeId", "data-v-d1c02b9b"]
  ]);
export {
  u as
  default
};
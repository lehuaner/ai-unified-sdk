import {
  a6 as t,
  Q as a,
  g as e,
  e as s,
  o as l,
  K as i,
  $ as p,
  aq as n,
  W as u,
  V as o,
  a0 as d,
  Z as r,
  Y as c,
  h as m,
  dH as f,
  an as y,
  O as v
} from "./DqA9KkXm.js";
import {
  _ as I
} from "./UBo3FUxI.js";
const b = {
    class: "item-plane"
  },
  h = ["title"],
  k = {
    key: 0,
    class: "required-tag"
  },
  x = ["title"],
  g = {
    class: "tips-grid"
  },
  N = {
    class: "field-key-icon"
  },
  _ = ["disabled"],
  A = {
    key: 0,
    class: "max-hint"
  },
  T = v(t({
    name: "ApiTitleWarp",
    __name: "ApiTitleWarp",
    props: {
      title: {
        default: ""
      },
      alignType: {
        default: "vertical"
      },
      currentIsMobile: {
        type: Boolean,
        default: !1
      },
      required: {
        type: Boolean,
        default: !1
      },
      subtitle: {},
      fieldKey: {
        default: ""
      },
      paramDesc: {
        default: ""
      },
      multipleInputs: {
        type: Boolean,
        default: !1
      },
      maxInpuNum: {
        default: 1
      },
      inputsChildList: {
        default: () => []
      }
    },
    emits: ["addInput"],
    setup(t, {
      emit: v
    }) {
      const {
        t: T
      } = a(), q = t, z = v, D = e((() => (q.inputsChildList?.length + 1 || 1) >= q.maxInpuNum)), $ = () => {
        D.value || z("addInput")
      };
      return (t, a) => {
        const e = I;
        return l(), s("div", b, [i("div", {
          class: n(["plane-top", "horizontal" === t.alignType ? "horizontal" : "vertical"])
        }, [q.title ? (l(), s("div", {
          key: 0,
          class: n(["title", "ellipsis", "horizontal" === t.alignType ? "horizontal" : "vertical"]),
          title: q.title
        }, [q.required ? (l(), s("span", k, "*")) : p("", !0), i("span", null, d(q.title), 1), q.subtitle ? (l(), s("span", {
          key: 1,
          class: "subtitle ellipsis",
          title: q.subtitle
        }, "(" + d(q.subtitle) + ")", 9, x)) : p("", !0), q.fieldKey ? (l(), o(e, {
          key: 2,
          placement: "top",
          "overlay-class-name": [q.currentIsMobile ? "tips-popover-h5-class" : "tips-popover-pc-class"]
        }, {
          content: r((() => [i("div", g, d(q.paramDesc), 1)])),
          default: r((() => [i("span", N, [c(m(f))])])),
          _: 1
        }, 8, ["overlay-class-name"])) : p("", !0)], 10, h)) : p("", !0), u(t.$slots, "default", {}, void 0, !0)], 2), q.multipleInputs ? (l(), s("button", {
          key: 0,
          class: "add-input-btn",
          disabled: D.value,
          onClick: $
        }, [y(d(t.$t("ApiDetail.AddInputItem")) + " ", 1), Number.isFinite(q.maxInpuNum) && q.maxInpuNum > 1 ? (l(), s("span", A, " (" + d(t.$t("ApiDetail.MaxItems", {
          count: q.maxInpuNum
        })) + ") ", 1)) : p("", !0)], 8, _)) : p("", !0)])
      }
    }
  }), [
    ["__scopeId", "data-v-925a8a4f"]
  ]);
export {
  T as
  default
};
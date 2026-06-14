import {
  a6 as e,
  V as a,
  o as t,
  ar as l,
  Z as o,
  K as s,
  W as r,
  an as n,
  a0 as p,
  O as i
} from "./DqA9KkXm.js";
const d = {
    class: "rh-hover-tooltip-trigger"
  },
  u = i(e({
    __name: "RHHoverTooltip",
    props: {
      tip: {},
      placement: {
        default: "top"
      },
      overlayClass: {
        default: ""
      },
      enterDelay: {
        default: .1
      },
      leaveDelay: {
        default: .1
      }
    },
    setup(e) {
      const i = () => ("undefined" != typeof globalThis && globalThis.document?.body) ?? null;
      return (e, u) => {
        const v = l;
        return t(), a(v, {
          placement: e.placement,
          trigger: e.tip ? "hover" : [],
          open: !!e.tip && void 0,
          "overlay-class-name": "rh-hover-tooltip" + (e.overlayClass ? ` ${e.overlayClass}` : ""),
          "get-popup-container": i,
          "mouse-enter-delay": e.enterDelay,
          "mouse-leave-delay": e.leaveDelay,
          "transition-name": ""
        }, {
          title: o((() => [n(p(e.tip), 1)])),
          default: o((() => [s("span", d, [r(e.$slots, "default", {}, void 0, !0)])])),
          _: 3
        }, 8, ["placement", "trigger", "open", "overlay-class-name", "mouse-enter-delay", "mouse-leave-delay"])
      }
    }
  }), [
    ["__scopeId", "data-v-821b0df1"]
  ]);
export {
  u as R
};
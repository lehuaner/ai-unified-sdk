import {
  r as a
} from "./DD2xjmKI.js";
import {
  a6 as e,
  g as l,
  e as s,
  o as t,
  aq as r,
  K as o,
  a3 as i,
  $ as d,
  h as n,
  a0 as u,
  O as c
} from "./DqA9KkXm.js"; /* empty css        */
const g = ["src", "alt"],
  f = {
    key: 1,
    class: "rh-loading__default"
  },
  m = ["src"],
  _ = c(e({
    __name: "RHLoading",
    props: {
      overlay: {
        type: Boolean,
        default: !1
      },
      imageSrc: {
        default: a
      },
      alt: {
        default: "Loading..."
      },
      text: {
        default: ""
      },
      size: {
        default: "medium"
      },
      duration: {
        default: 1
      },
      textColor: {
        default: "#ffffff"
      },
      backgroundColor: {
        default: "rgba(0, 0, 0, 0.6)"
      }
    },
    setup(e) {
      const c = e,
        _ = l((() => c.overlay ? {
          backgroundColor: c.backgroundColor
        } : {})),
        p = l((() => {
          let a;
          if ("number" == typeof c.size) a = `${c.size}px`;
          else switch (c.size) {
            case "small":
              a = "24px";
              break;
            case "large":
              a = "64px";
              break;
            default:
              a = "40px"
          }
          return {
            width: a,
            height: a,
            animationDuration: `${c.duration}s`
          }
        })),
        h = l((() => ({
          color: c.textColor
        })));
      return (e, l) => (t(), s("div", {
        class: r(["rh-loading", {
          "rh-loading--overlay": e.overlay
        }])
      }, [o("div", {
        class: "rh-loading__container",
        style: i(_.value)
      }, [o("div", {
        class: "rh-loading__spinner",
        style: i(p.value)
      }, [e.imageSrc ? (t(), s("img", {
        key: 0,
        src: e.imageSrc,
        alt: e.alt,
        class: "rh-loading__image"
      }, null, 8, g)) : (t(), s("div", f, [o("img", {
        src: n(a),
        alt: "Loading...",
        class: "rh-loading__image"
      }, null, 8, m)]))], 4), e.text ? (t(), s("div", {
        key: 0,
        class: "rh-loading__text",
        style: i(h.value)
      }, u(e.text), 5)) : d("", !0)], 4)], 2))
    }
  }), [
    ["__scopeId", "data-v-1361d639"]
  ]);
export {
  _ as R
};
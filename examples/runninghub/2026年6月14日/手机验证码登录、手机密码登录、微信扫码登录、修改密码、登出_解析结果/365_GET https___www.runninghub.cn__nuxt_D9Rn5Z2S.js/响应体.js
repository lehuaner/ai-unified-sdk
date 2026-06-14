import {
  a6 as e,
  r as a,
  g as t,
  E as l,
  I as n,
  e as i,
  o,
  K as s,
  f as u,
  a3 as r,
  aq as v,
  aM as d,
  X as c,
  O as m
} from "./DqA9KkXm.js";
const h = ["title"],
  p = {
    class: "home-agent-orb__motion"
  },
  y = m(e({
    __name: "HomeAgentOrb",
    props: {
      title: {
        default: "Create a canvas and open Agent"
      }
    },
    emits: ["click"],
    setup(e) {
      const m = a(null),
        y = a("normal"),
        _ = a(!1),
        g = a(!1),
        w = a(0),
        f = a(0),
        b = a(0),
        z = a(0),
        M = a(0),
        x = a(0),
        T = a(0),
        k = a(0);
      let $ = 0,
        E = null,
        X = null,
        q = null,
        A = 0,
        L = 0,
        Y = 0,
        C = 0,
        F = 0;
      const H = t((() => ({
          transform: `translate(${b.value}px, ${z.value}px) scale(${g.value?.92:1})`
        }))),
        I = t((() => ({
          transform: `translate(${T.value}px, ${k.value}px)`
        }))),
        K = t((() => ({
          "is-sleepy": "sleepy" === y.value,
          "is-dizzy": "dizzy" === y.value
        }))),
        O = t((() => ({
          "is-blink": _.value,
          "is-happy": "happy" === y.value,
          "is-surprised": "surprised" === y.value,
          "is-sleepy": "sleepy" === y.value,
          "is-dizzy-left": "dizzy" === y.value
        }))),
        R = t((() => ({
          "is-blink": _.value,
          "is-happy": "happy" === y.value,
          "is-surprised": "surprised" === y.value,
          "is-sleepy": "sleepy" === y.value,
          "is-dizzy-right": "dizzy" === y.value
        })));

      function j() {
        q && (clearTimeout(q), q = null)
      }

      function B(e, a) {
        j(), y.value = e, C = 0, F = 0, q = setTimeout((() => {
          y.value = "normal", q = null, D()
        }), a)
      }

      function D() {
        E && clearTimeout(E), "sleepy" === y.value && (y.value = "normal"), E = setTimeout((() => {
          "normal" !== y.value || g.value || (y.value = "sleepy")
        }), 4e3)
      }

      function W(e) {
        D();
        const a = function() {
            const e = m.value?.getBoundingClientRect();
            return e ? {
              x: e.left + e.width / 2,
              y: e.top + e.height / 2
            } : {
              x: window.innerWidth / 2,
              y: window.innerHeight / 2
            }
          }(),
          t = e.clientX - a.x,
          l = e.clientY - a.y,
          n = Math.sqrt(t * t + l * l),
          i = Math.atan2(l, t),
          o = Math.min(.085 * n, 14);
        M.value = Math.cos(i) * o, x.value = Math.sin(i) * o;
        const s = Math.min(.045 * n, 7);
        w.value = Math.cos(i) * s, f.value = Math.sin(i) * s;
        const u = Date.now();
        if (!A) return L = e.clientX, Y = e.clientY, void(A = u);
        const r = u - A;
        if (r <= 40) return;
        const v = e.clientX - L,
          d = e.clientY - Y,
          c = Math.sqrt(v * v + d * d),
          h = r > 0 ? c / r : 0,
          p = Math.sign(v);
        p !== F && 0 !== p && h > 2 ? (C++, F = p, window.setTimeout((() => {
          C = Math.max(0, C - 1)
        }), 1e3)) : 0 !== p && (F = p), g.value || "normal" !== y.value || (C > 4 ? B("dizzy", 1500) : h > 6 && B("surprised", 600)), L = e.clientX, Y = e.clientY, A = u
      }

      function G() {
        j(), g.value = !0, C = 0, y.value = "happy"
      }

      function J() {
        g.value && (g.value = !1, y.value = "normal", D())
      }

      function N() {
        X && clearTimeout(X), X = setTimeout((() => {
          "normal" === y.value && (_.value = !0, window.setTimeout((() => {
            _.value = !1
          }), 120)), N()
        }), 2500 * Math.random() + 1500)
      }

      function P() {
        const e = .08;
        b.value += (w.value - b.value) * e, z.value += (f.value - z.value) * e, T.value += (M.value - T.value) * e, k.value += (x.value - k.value) * e, $ = window.requestAnimationFrame(P)
      }
      return l((() => {
        window.addEventListener("mousemove", W), window.addEventListener("mouseup", J), P(), N(), D()
      })), n((() => {
        window.removeEventListener("mousemove", W), window.removeEventListener("mouseup", J), $ && window.cancelAnimationFrame($), E && clearTimeout(E), X && clearTimeout(X), j()
      })), (e, a) => (o(), i("div", {
        ref_key: "orbRef",
        ref: m,
        class: "home-agent-orb",
        role: "button",
        tabindex: "0",
        title: e.title,
        style: r(H.value),
        onMousedown: G,
        onClick: a[0] || (a[0] = a => e.$emit("click", a)),
        onKeydown: a[1] || (a[1] = d(c((a => e.$emit("click", a)), ["prevent"]), ["enter", "space"]))
      }, [s("div", p, [a[2] || (a[2] = u('<div class="home-agent-orb__glow" data-v-14dddca2></div><div class="home-agent-orb__layer home-agent-orb__layer--1" data-v-14dddca2></div><div class="home-agent-orb__layer home-agent-orb__layer--2" data-v-14dddca2></div><div class="home-agent-orb__layer home-agent-orb__layer--3" data-v-14dddca2></div><div class="home-agent-orb__core" data-v-14dddca2></div>', 5)), s("div", {
        class: v(["home-agent-orb__eyes", K.value]),
        style: r(I.value),
        "aria-hidden": "true"
      }, [s("div", {
        class: v(["home-agent-orb__eye home-agent-orb__eye--left", O.value])
      }, null, 2), s("div", {
        class: v(["home-agent-orb__eye home-agent-orb__eye--right", R.value])
      }, null, 2)], 6)])], 44, h))
    }
  }), [
    ["__scopeId", "data-v-14dddca2"]
  ]);
export {
  y as
  default
};
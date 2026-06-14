import {
  bA as e,
  a6 as t,
  r as a,
  u as r,
  E as n,
  bB as l,
  I as o,
  bC as u,
  aC as i,
  bD as s,
  bE as c,
  g as v,
  bF as f,
  bG as d,
  bH as p,
  bI as h,
  bJ as g,
  bK as b,
  bL as y,
  bM as m,
  bN as x,
  bO as q
} from "./DqA9KkXm.js";
async function C(t, a = e()) {
  const {
    path: r,
    matched: n
  } = a.resolve(t);
  if (!n.length) return;
  if (a._routePreloaded ||= new Set, a._routePreloaded.has(r)) return;
  const l = a._preloadPromises ||= [];
  if (l.length > 4) return Promise.all(l).then((() => C(t, a)));
  a._routePreloaded.add(r);
  const o = n.map((e => e.components?.default)).filter((e => "function" == typeof e));
  for (const e of o) {
    const t = Promise.resolve(e()).catch((() => {})).finally((() => l.splice(l.indexOf(t))));
    l.push(t)
  }
  await Promise.all(l)
}

function S(b) {
  const y = b.componentName || "NuxtLink";

  function q(e) {
    return !g && "string" == typeof e && e.startsWith("#")
  }

  function S(e, t) {
    if (!e || "append" !== b.trailingSlash && "remove" !== b.trailingSlash) return e;
    if ("string" == typeof e) return w(e, b.trailingSlash);
    const a = "path" in e && void 0 !== e.path ? e.path : t(e).path;
    return {
      ...e,
      name: void 0,
      path: w(a, b.trailingSlash)
    }
  }

  function A(t) {
    const a = e(),
      r = p(),
      n = v((() => !!t.target && "_self" !== t.target)),
      l = v((() => {
        const e = t.to || t.href || "";
        return "string" == typeof e && f(e, {
          acceptRelative: !0
        })
      })),
      o = i("RouterLink"),
      u = o && "string" != typeof o ? o.useLink : void 0,
      s = v((() => {
        if (t.external) return !0;
        const e = t.to || t.href || "";
        return "object" != typeof e && ("" === e || l.value)
      })),
      g = v((() => {
        const e = t.to || t.href || "";
        return s.value ? e : S(e, a.resolve)
      })),
      b = s.value ? void 0 : u?.({
        ...t,
        to: g
      }),
      y = v((() => {
        if (!g.value || l.value || q(g.value)) return g.value;
        if (s.value) {
          const e = "object" == typeof g.value && "path" in g.value ? c(g.value) : g.value;
          return S("object" == typeof e ? a.resolve(e).href : e, a.resolve)
        }
        return "object" == typeof g.value ? a.resolve(g.value)?.href ?? null : S(d(r.app.baseURL, g.value), a.resolve)
      }));
    return {
      to: g,
      hasTarget: n,
      isAbsoluteUrl: l,
      isExternal: s,
      href: y,
      isActive: b?.isActive ?? v((() => g.value === a.currentRoute.value.path)),
      isExactActive: b?.isExactActive ?? v((() => g.value === a.currentRoute.value.path)),
      route: b?.route ?? v((() => a.resolve(g.value))),
      async navigate(e) {
        await h(y.value, {
          replace: t.replace,
          external: s.value || n.value
        })
      }
    }
  }
  return t({
    name: y,
    props: {
      to: {
        type: [String, Object],
        default: void 0,
        required: !1
      },
      href: {
        type: [String, Object],
        default: void 0,
        required: !1
      },
      target: {
        type: String,
        default: void 0,
        required: !1
      },
      rel: {
        type: String,
        default: void 0,
        required: !1
      },
      noRel: {
        type: Boolean,
        default: void 0,
        required: !1
      },
      prefetch: {
        type: Boolean,
        default: void 0,
        required: !1
      },
      prefetchOn: {
        type: [String, Object],
        default: void 0,
        required: !1
      },
      noPrefetch: {
        type: Boolean,
        default: void 0,
        required: !1
      },
      activeClass: {
        type: String,
        default: void 0,
        required: !1
      },
      exactActiveClass: {
        type: String,
        default: void 0,
        required: !1
      },
      prefetchedClass: {
        type: String,
        default: void 0,
        required: !1
      },
      replace: {
        type: Boolean,
        default: void 0,
        required: !1
      },
      ariaCurrentValue: {
        type: String,
        default: void 0,
        required: !1
      },
      external: {
        type: Boolean,
        default: void 0,
        required: !1
      },
      custom: {
        type: Boolean,
        default: void 0,
        required: !1
      }
    },
    useLink: A,
    setup(t, {
      slots: v
    }) {
      const f = e(),
        {
          to: d,
          href: p,
          navigate: h,
          isExternal: g,
          hasTarget: y,
          isAbsoluteUrl: S
        } = A(t),
        w = a(!1),
        R = a(null),
        O = e => {
          R.value = t.custom ? e?.$el?.nextElementSibling : e?.$el
        };

      function _(e) {
        return !w.value && ("string" == typeof t.prefetchOn ? t.prefetchOn === e : t.prefetchOn?.[e] ?? b.prefetchOn?.[e]) && !1 !== (t.prefetch ?? b.prefetch) && !0 !== t.noPrefetch && "_blank" !== t.target && ! function() {
          const e = navigator.connection;
          if (e && (e.saveData || P.test(e.effectiveType))) return !0;
          return !1
        }()
      }
      async function k(e = r()) {
        if (w.value) return;
        w.value = !0;
        const t = "string" == typeof d.value ? d.value : g.value ? c(d.value) : f.resolve(d.value).fullPath,
          a = g.value ? new URL(t, window.location.href).href : t;
        await Promise.all([e.hooks.callHook("link:prefetch", a).catch((() => {})), !g.value && !y.value && C(d.value, f).catch((() => {}))])
      }
      if (_("visibility")) {
        const e = r();
        let t, a = null;
        n((() => {
          const n = function() {
            const e = r();
            if (e._observer) return e._observer;
            let t = null;
            const a = new Map,
              n = (e, r) => (t ||= new IntersectionObserver((e => {
                for (const t of e) {
                  const e = a.get(t.target);
                  (t.isIntersecting || t.intersectionRatio > 0) && e && e()
                }
              })), a.set(e, r), t.observe(e), () => {
                a.delete(e), t?.unobserve(e), 0 === a.size && (t?.disconnect(), t = null)
              }),
              l = e._observer = {
                observe: n
              };
            return l
          }();
          l((() => {
            t = m((() => {
              R?.value?.tagName && (a = n.observe(R.value, (async () => {
                a?.(), a = null, await k(e)
              })))
            }))
          }))
        })), o((() => {
          t && x(t), a?.(), a = null
        }))
      }
      return () => {
        if (!g.value && !y.value && !q(d.value)) {
          const e = {
            ref: O,
            to: d.value,
            activeClass: t.activeClass || b.activeClass,
            exactActiveClass: t.exactActiveClass || b.exactActiveClass,
            replace: t.replace,
            ariaCurrentValue: t.ariaCurrentValue,
            custom: t.custom
          };
          return t.custom || (_("interaction") && (e.onPointerenter = k.bind(null, void 0), e.onFocus = k.bind(null, void 0)), w.value && (e.class = t.prefetchedClass || b.prefetchedClass), e.rel = t.rel || void 0), u(i("RouterLink"), e, v.default)
        }
        const e = t.target || null,
          a = ((...e) => e.find((e => void 0 !== e)))(t.noRel ? "" : t.rel, b.externalRelAttribute, S.value || y.value ? "noopener noreferrer" : "") || null;
        return t.custom ? v.default ? v.default({
          href: p.value,
          navigate: h,
          prefetch: k,
          get route() {
            if (!p.value) return;
            const e = new URL(p.value, window.location.href);
            return {
              path: e.pathname,
              fullPath: e.pathname,
              get query() {
                return s(e.search)
              },
              hash: e.hash,
              params: {},
              name: void 0,
              matched: [],
              redirectedFrom: void 0,
              meta: {},
              href: p.value
            }
          },
          rel: a,
          target: e,
          isExternal: g.value || y.value,
          isActive: !1,
          isExactActive: !1
        }) : null : u("a", {
          ref: R,
          href: p.value || null,
          rel: a,
          target: e
        }, v.default?.())
      }
    }
  })
}
const A = S(q);

function w(e, t) {
  const a = "append" === t ? b : y;
  return f(e) && !e.startsWith("http") ? e : a(e, !0)
}
const P = /2g/;
export {
  A as _
};
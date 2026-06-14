import {
  u as a,
  m as e,
  r as s,
  s as t,
  n as r,
  p as n,
  q as o,
  v as i,
  j as c,
  x as l,
  y as d,
  z as u,
  h as y
} from "./DqA9KkXm.js";

function f(...f) {
  const p = "string" == typeof f[f.length - 1] ? f.pop() : void 0;
  "string" != typeof f[0] && f.unshift(p);
  let [_, m, v = {}] = f;
  if ("string" != typeof _) throw new TypeError("[nuxt] [asyncData] key must be a string.");
  if ("function" != typeof m) throw new TypeError("[nuxt] [asyncData] handler must be a function.");
  const D = a(),
    h = m;
  v.server ??= !0, v.default ??= () => e.value, v.getCachedData ??= () => D.isHydrating ? D.payload.data[_] : D.static.data[_], v.lazy ??= !1, v.immediate ??= !0, v.deep ??= e.deep, v.dedupe ??= "cancel";
  const g = v.getCachedData(_, D),
    P = null != g;
  if (!D._asyncData[_] || !v.immediate) {
    D.payload._errors[_] ??= e.errorValue;
    const a = v.deep ? s : t;
    D._asyncData[_] = {
      data: a(P ? g : v.default()),
      pending: s(!P),
      error: r(D.payload._errors, _),
      status: s("idle"),
      _default: v.default
    }
  }
  const w = {
    ...D._asyncData[_]
  };
  delete w._default, w.refresh = w.execute = (a = {}) => {
    if (D._asyncDataPromises[_]) {
      if ("defer" === (s = a.dedupe ?? v.dedupe) || !1 === s) return D._asyncDataPromises[_];
      D._asyncDataPromises[_].cancelled = !0
    }
    var s;
    if (a._initial || D.isHydrating && !1 !== a._initial) {
      const e = a._initial ? g : v.getCachedData(_, D);
      if (null != e) return Promise.resolve(e)
    }
    w.pending.value = !0, w.status.value = "pending";
    const t = new Promise(((a, e) => {
      try {
        a(h(D))
      } catch (s) {
        e(s)
      }
    })).then((async a => {
      if (t.cancelled) return D._asyncDataPromises[_];
      let s = a;
      v.transform && (s = await v.transform(a)), v.pick && (s = function(a, e) {
        const s = {};
        for (const t of e) s[t] = a[t];
        return s
      }(s, v.pick)), D.payload.data[_] = s, w.data.value = s, w.error.value = e.errorValue, w.status.value = "success"
    })).catch((a => {
      if (t.cancelled) return D._asyncDataPromises[_];
      w.error.value = u(a), w.data.value = y(v.default()), w.status.value = "error"
    })).finally((() => {
      t.cancelled || (w.pending.value = !1, delete D._asyncDataPromises[_])
    }));
    return D._asyncDataPromises[_] = t, D._asyncDataPromises[_]
  }, w.clear = () => function(a, s) {
    s in a.payload.data && (a.payload.data[s] = void 0);
    s in a.payload._errors && (a.payload._errors[s] = e.errorValue);
    a._asyncData[s] && (a._asyncData[s].data.value = void 0, a._asyncData[s].error.value = e.errorValue, a._asyncData[s].pending.value = !1, a._asyncData[s].status.value = "idle");
    s in a._asyncDataPromises && (a._asyncDataPromises[s] && (a._asyncDataPromises[s].cancelled = !0), a._asyncDataPromises[s] = void 0)
  }(D, _);
  const x = () => w.refresh({
      _initial: !0
    }),
    b = !1 !== v.server && D.payload.serverRendered;
  {
    const a = n();
    if (a && b && v.immediate && !a.sp && (a.sp = []), a && !a._nuxtOnBeforeMountCbs) {
      a._nuxtOnBeforeMountCbs = [];
      const e = a._nuxtOnBeforeMountCbs;
      o((() => {
        e.forEach((a => {
          a()
        })), e.splice(0, e.length)
      })), i((() => e.splice(0, e.length)))
    }
    b && D.isHydrating && (w.error.value || null != g) ? (w.pending.value = !1, w.status.value = w.error.value ? "error" : "success") : a && (D.payload.serverRendered && D.isHydrating || v.lazy) && v.immediate ? a._nuxtOnBeforeMountCbs.push(x) : v.immediate && x();
    const e = d();
    if (v.watch) {
      const a = c(v.watch, (() => w.refresh()));
      e && l(a)
    }
    const s = D.hook("app:data:refresh", (async a => {
      a && !a.includes(_) || await w.refresh()
    }));
    e && l(s)
  }
  const C = Promise.resolve(D._asyncDataPromises[_]).then((() => w));
  return Object.assign(C, w), C
}
export {
  f as u
};
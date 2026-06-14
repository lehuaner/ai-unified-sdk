/**
 * web-cn-sesdk-umd.prod.js
 * version: 1.3.3
 * LastModified: 2026/5/20 13:49:11 GMT+0800
 */
! function(e, t) {
  "object" == typeof exports && "undefined" != typeof module ? module.exports = t() : "function" == typeof define && define.amd ? define(t) : (e = "undefined" != typeof globalThis ? globalThis : e || self).SESDK = t()
}(this, (function() {
  "use strict";
  var e = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {};

  function t(e, t) {
    return e(t = {
      exports: {}
    }, t.exports), t.exports
  }
  var n, r, i = function(e) {
      return e && e.Math === Math && e
    },
    o = i("object" == typeof globalThis && globalThis) || i("object" == typeof window && window) || i("object" == typeof self && self) || i("object" == typeof e && e) || i("object" == typeof e && e) || function() {
      return this
    }() || Function("return this")(),
    a = function(e) {
      try {
        return !!e()
      } catch (e) {
        return !0
      }
    },
    u = !a((function() {
      return 7 !== Object.defineProperty({}, 1, {
        get: function() {
          return 7
        }
      })[1]
    })),
    s = !a((function() {
      var e = function() {}.bind();
      return "function" != typeof e || e.hasOwnProperty("prototype")
    })),
    c = Function.prototype.call,
    f = s ? c.bind(c) : function() {
      return c.apply(c, arguments)
    },
    l = {}.propertyIsEnumerable,
    p = Object.getOwnPropertyDescriptor,
    d = p && !l.call({
      1: 2
    }, 1) ? function(e) {
      var t = p(this, e);
      return !!t && t.enumerable
    } : l,
    g = {
      f: d
    },
    v = function(e, t) {
      return {
        enumerable: !(1 & e),
        configurable: !(2 & e),
        writable: !(4 & e),
        value: t
      }
    },
    h = Function.prototype,
    m = h.call,
    y = s && h.bind.bind(m, m),
    _ = s ? y : function(e) {
      return function() {
        return m.apply(e, arguments)
      }
    },
    b = _({}.toString),
    w = _("".slice),
    S = function(e) {
      return w(b(e), 8, -1)
    },
    x = Object,
    E = _("".split),
    O = a((function() {
      return !x("z").propertyIsEnumerable(0)
    })) ? function(e) {
      return "String" === S(e) ? E(e, "") : x(e)
    } : x,
    T = function(e) {
      return null == e
    },
    k = TypeError,
    I = function(e) {
      if (T(e)) throw new k("Can't call method on " + e);
      return e
    },
    A = function(e) {
      return O(I(e))
    },
    D = "object" == typeof document && document.all,
    P = void 0 === D && void 0 !== D ? function(e) {
      return "function" == typeof e || e === D
    } : function(e) {
      return "function" == typeof e
    },
    C = function(e) {
      return "object" == typeof e ? null !== e : P(e)
    },
    R = function(e, t) {
      return arguments.length < 2 ? (n = o[e], P(n) ? n : void 0) : o[e] && o[e][t];
      var n
    },
    j = _({}.isPrototypeOf),
    $ = o.navigator,
    M = $ && $.userAgent,
    L = M ? String(M) : "",
    N = o.process,
    B = o.Deno,
    U = N && N.versions || B && B.version,
    V = U && U.v8;
  V && (r = (n = V.split("."))[0] > 0 && n[0] < 4 ? 1 : +(n[0] + n[1])), !r && L && (!(n = L.match(/Edge\/(\d+)/)) || n[1] >= 74) && (n = L.match(/Chrome\/(\d+)/)) && (r = +n[1]);
  var F = r,
    W = o.String,
    H = !!Object.getOwnPropertySymbols && !a((function() {
      var e = Symbol("symbol detection");
      return !W(e) || !(Object(e) instanceof Symbol) || !Symbol.sham && F && F < 41
    })),
    K = H && !Symbol.sham && "symbol" == typeof Symbol.iterator,
    q = Object,
    z = K ? function(e) {
      return "symbol" == typeof e
    } : function(e) {
      var t = R("Symbol");
      return P(t) && j(t.prototype, q(e))
    },
    Q = String,
    Y = function(e) {
      try {
        return Q(e)
      } catch (e) {
        return "Object"
      }
    },
    G = TypeError,
    X = function(e) {
      if (P(e)) return e;
      throw new G(Y(e) + " is not a function")
    },
    J = function(e, t) {
      var n = e[t];
      return T(n) ? void 0 : X(n)
    },
    Z = TypeError,
    ee = Object.defineProperty,
    te = function(e, t) {
      try {
        ee(o, e, {
          value: t,
          configurable: !0,
          writable: !0
        })
      } catch (n) {
        o[e] = t
      }
      return t
    },
    ne = t((function(e) {
      var t = "__core-js_shared__",
        n = e.exports = o[t] || te(t, {});
      (n.versions || (n.versions = [])).push({
        version: "3.40.0",
        mode: "global",
        copyright: "© 2014-2025 Denis Pushkarev (zloirock.ru)",
        license: "https://github.com/zloirock/core-js/blob/v3.40.0/LICENSE",
        source: "https://github.com/zloirock/core-js"
      })
    })),
    re = function(e, t) {
      return ne[e] || (ne[e] = t || {})
    },
    ie = Object,
    oe = function(e) {
      return ie(I(e))
    },
    ae = _({}.hasOwnProperty),
    ue = Object.hasOwn || function(e, t) {
      return ae(oe(e), t)
    },
    se = 0,
    ce = Math.random(),
    fe = _(1..toString),
    le = function(e) {
      return "Symbol(" + (void 0 === e ? "" : e) + ")_" + fe(++se + ce, 36)
    },
    pe = o.Symbol,
    de = re("wks"),
    ge = K ? pe.for || pe : pe && pe.withoutSetter || le,
    ve = function(e) {
      return ue(de, e) || (de[e] = H && ue(pe, e) ? pe[e] : ge("Symbol." + e)), de[e]
    },
    he = TypeError,
    me = ve("toPrimitive"),
    ye = function(e, t) {
      if (!C(e) || z(e)) return e;
      var n, r = J(e, me);
      if (r) {
        if (void 0 === t && (t = "default"), n = f(r, e, t), !C(n) || z(n)) return n;
        throw new he("Can't convert object to primitive value")
      }
      return void 0 === t && (t = "number"),
        function(e, t) {
          var n, r;
          if ("string" === t && P(n = e.toString) && !C(r = f(n, e))) return r;
          if (P(n = e.valueOf) && !C(r = f(n, e))) return r;
          if ("string" !== t && P(n = e.toString) && !C(r = f(n, e))) return r;
          throw new Z("Can't convert object to primitive value")
        }(e, t)
    },
    _e = function(e) {
      var t = ye(e, "string");
      return z(t) ? t : t + ""
    },
    be = o.document,
    we = C(be) && C(be.createElement),
    Se = function(e) {
      return we ? be.createElement(e) : {}
    },
    xe = !u && !a((function() {
      return 7 !== Object.defineProperty(Se("div"), "a", {
        get: function() {
          return 7
        }
      }).a
    })),
    Ee = Object.getOwnPropertyDescriptor,
    Oe = u ? Ee : function(e, t) {
      if (e = A(e), t = _e(t), xe) try {
        return Ee(e, t)
      } catch (e) {}
      if (ue(e, t)) return v(!f(g.f, e, t), e[t])
    },
    Te = {
      f: Oe
    },
    ke = u && a((function() {
      return 42 !== Object.defineProperty((function() {}), "prototype", {
        value: 42,
        writable: !1
      }).prototype
    })),
    Ie = String,
    Ae = TypeError,
    De = function(e) {
      if (C(e)) return e;
      throw new Ae(Ie(e) + " is not an object")
    },
    Pe = TypeError,
    Ce = Object.defineProperty,
    Re = Object.getOwnPropertyDescriptor,
    je = "enumerable",
    $e = "configurable",
    Me = "writable",
    Le = u ? ke ? function(e, t, n) {
      if (De(e), t = _e(t), De(n), "function" == typeof e && "prototype" === t && "value" in n && Me in n && !n[Me]) {
        var r = Re(e, t);
        r && r[Me] && (e[t] = n.value, n = {
          configurable: $e in n ? n[$e] : r[$e],
          enumerable: je in n ? n[je] : r[je],
          writable: !1
        })
      }
      return Ce(e, t, n)
    } : Ce : function(e, t, n) {
      if (De(e), t = _e(t), De(n), xe) try {
        return Ce(e, t, n)
      } catch (e) {}
      if ("get" in n || "set" in n) throw new Pe("Accessors not supported");
      return "value" in n && (e[t] = n.value), e
    },
    Ne = {
      f: Le
    },
    Be = u ? function(e, t, n) {
      return Ne.f(e, t, v(1, n))
    } : function(e, t, n) {
      return e[t] = n, e
    },
    Ue = Function.prototype,
    Ve = u && Object.getOwnPropertyDescriptor,
    Fe = ue(Ue, "name"),
    We = {
      EXISTS: Fe,
      PROPER: Fe && "something" === function() {}.name,
      CONFIGURABLE: Fe && (!u || u && Ve(Ue, "name").configurable)
    },
    He = _(Function.toString);
  P(ne.inspectSource) || (ne.inspectSource = function(e) {
    return He(e)
  });
  var Ke, qe, ze, Qe = ne.inspectSource,
    Ye = o.WeakMap,
    Ge = P(Ye) && /native code/.test(String(Ye)),
    Xe = re("keys"),
    Je = function(e) {
      return Xe[e] || (Xe[e] = le(e))
    },
    Ze = {},
    et = "Object already initialized",
    tt = o.TypeError,
    nt = o.WeakMap;
  if (Ge || ne.state) {
    var rt = ne.state || (ne.state = new nt);
    rt.get = rt.get, rt.has = rt.has, rt.set = rt.set, Ke = function(e, t) {
      if (rt.has(e)) throw new tt(et);
      return t.facade = e, rt.set(e, t), t
    }, qe = function(e) {
      return rt.get(e) || {}
    }, ze = function(e) {
      return rt.has(e)
    }
  } else {
    var it = Je("state");
    Ze[it] = !0, Ke = function(e, t) {
      if (ue(e, it)) throw new tt(et);
      return t.facade = e, Be(e, it, t), t
    }, qe = function(e) {
      return ue(e, it) ? e[it] : {}
    }, ze = function(e) {
      return ue(e, it)
    }
  }
  var ot = {
      set: Ke,
      get: qe,
      has: ze,
      enforce: function(e) {
        return ze(e) ? qe(e) : Ke(e, {})
      },
      getterFor: function(e) {
        return function(t) {
          var n;
          if (!C(t) || (n = qe(t)).type !== e) throw new tt("Incompatible receiver, " + e + " required");
          return n
        }
      }
    },
    at = t((function(e) {
      var t = We.CONFIGURABLE,
        n = ot.enforce,
        r = ot.get,
        i = String,
        o = Object.defineProperty,
        s = _("".slice),
        c = _("".replace),
        f = _([].join),
        l = u && !a((function() {
          return 8 !== o((function() {}), "length", {
            value: 8
          }).length
        })),
        p = String(String).split("String"),
        d = e.exports = function(e, r, a) {
          "Symbol(" === s(i(r), 0, 7) && (r = "[" + c(i(r), /^Symbol\(([^)]*)\).*$/, "$1") + "]"), a && a.getter && (r = "get " + r), a && a.setter && (r = "set " + r), (!ue(e, "name") || t && e.name !== r) && (u ? o(e, "name", {
            value: r,
            configurable: !0
          }) : e.name = r), l && a && ue(a, "arity") && e.length !== a.arity && o(e, "length", {
            value: a.arity
          });
          try {
            a && ue(a, "constructor") && a.constructor ? u && o(e, "prototype", {
              writable: !1
            }) : e.prototype && (e.prototype = void 0)
          } catch (e) {}
          var d = n(e);
          return ue(d, "source") || (d.source = f(p, "string" == typeof r ? r : "")), e
        };
      Function.prototype.toString = d((function() {
        return P(this) && r(this).source || Qe(this)
      }), "toString")
    })),
    ut = function(e, t, n, r) {
      r || (r = {});
      var i = r.enumerable,
        o = void 0 !== r.name ? r.name : t;
      if (P(n) && at(n, o, r), r.global) i ? e[t] = n : te(t, n);
      else {
        try {
          r.unsafe ? e[t] && (i = !0) : delete e[t]
        } catch (e) {}
        i ? e[t] = n : Ne.f(e, t, {
          value: n,
          enumerable: !1,
          configurable: !r.nonConfigurable,
          writable: !r.nonWritable
        })
      }
      return e
    },
    st = Math.ceil,
    ct = Math.floor,
    ft = Math.trunc || function(e) {
      var t = +e;
      return (t > 0 ? ct : st)(t)
    },
    lt = function(e) {
      var t = +e;
      return t != t || 0 === t ? 0 : ft(t)
    },
    pt = Math.max,
    dt = Math.min,
    gt = function(e, t) {
      var n = lt(e);
      return n < 0 ? pt(n + t, 0) : dt(n, t)
    },
    vt = Math.min,
    ht = function(e) {
      var t = lt(e);
      return t > 0 ? vt(t, 9007199254740991) : 0
    },
    mt = function(e) {
      return ht(e.length)
    },
    yt = function(e) {
      return function(t, n, r) {
        var i = A(t),
          o = mt(i);
        if (0 === o) return !e && -1;
        var a, u = gt(r, o);
        if (e && n != n) {
          for (; o > u;)
            if ((a = i[u++]) != a) return !0
        } else
          for (; o > u; u++)
            if ((e || u in i) && i[u] === n) return e || u || 0;
        return !e && -1
      }
    },
    _t = {
      includes: yt(!0),
      indexOf: yt(!1)
    }.indexOf,
    bt = _([].push),
    wt = function(e, t) {
      var n, r = A(e),
        i = 0,
        o = [];
      for (n in r) !ue(Ze, n) && ue(r, n) && bt(o, n);
      for (; t.length > i;) ue(r, n = t[i++]) && (~_t(o, n) || bt(o, n));
      return o
    },
    St = ["constructor", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "toLocaleString", "toString", "valueOf"],
    xt = St.concat("length", "prototype"),
    Et = Object.getOwnPropertyNames || function(e) {
      return wt(e, xt)
    },
    Ot = {
      f: Et
    },
    Tt = {
      f: Object.getOwnPropertySymbols
    },
    kt = _([].concat),
    It = R("Reflect", "ownKeys") || function(e) {
      var t = Ot.f(De(e)),
        n = Tt.f;
      return n ? kt(t, n(e)) : t
    },
    At = function(e, t, n) {
      for (var r = It(t), i = Ne.f, o = Te.f, a = 0; a < r.length; a++) {
        var u = r[a];
        ue(e, u) || n && ue(n, u) || i(e, u, o(t, u))
      }
    },
    Dt = /#|\.prototype\./,
    Pt = function(e, t) {
      var n = Rt[Ct(e)];
      return n === $t || n !== jt && (P(t) ? a(t) : !!t)
    },
    Ct = Pt.normalize = function(e) {
      return String(e).replace(Dt, ".").toLowerCase()
    },
    Rt = Pt.data = {},
    jt = Pt.NATIVE = "N",
    $t = Pt.POLYFILL = "P",
    Mt = Pt,
    Lt = Te.f,
    Nt = function(e, t) {
      var n, r, i, a, u, s = e.target,
        c = e.global,
        f = e.stat;
      if (n = c ? o : f ? o[s] || te(s, {}) : o[s] && o[s].prototype)
        for (r in t) {
          if (a = t[r], i = e.dontCallGetSet ? (u = Lt(n, r)) && u.value : n[r], !Mt(c ? r : s + (f ? "." : "#") + r, e.forced) && void 0 !== i) {
            if (typeof a == typeof i) continue;
            At(a, i)
          }(e.sham || i && i.sham) && Be(a, "sham", !0), ut(n, r, a, e)
        }
    },
    Bt = TypeError,
    Ut = function(e, t) {
      if (!delete e[t]) throw new Bt("Cannot delete property " + Y(t) + " of " + Y(e))
    },
    Vt = {};
  Vt[ve("toStringTag")] = "z";
  var Ft, Wt, Ht = "[object z]" === String(Vt),
    Kt = ve("toStringTag"),
    qt = Object,
    zt = "Arguments" === S(function() {
      return arguments
    }()),
    Qt = Ht ? S : function(e) {
      var t, n, r;
      return void 0 === e ? "Undefined" : null === e ? "Null" : "string" == typeof(n = function(e, t) {
        try {
          return e[t]
        } catch (e) {}
      }(t = qt(e), Kt)) ? n : zt ? S(t) : "Object" === (r = S(t)) && P(t.callee) ? "Arguments" : r
    },
    Yt = String,
    Gt = function(e) {
      if ("Symbol" === Qt(e)) throw new TypeError("Cannot convert a Symbol value to a string");
      return Yt(e)
    },
    Xt = _([].slice),
    Jt = Math.floor,
    Zt = function(e, t) {
      var n = e.length;
      if (n < 8)
        for (var r, i, o = 1; o < n;) {
          for (i = o, r = e[o]; i && t(e[i - 1], r) > 0;) e[i] = e[--i];
          i !== o++ && (e[i] = r)
        } else
          for (var a = Jt(n / 2), u = Zt(Xt(e, 0, a), t), s = Zt(Xt(e, a), t), c = u.length, f = s.length, l = 0, p = 0; l < c || p < f;) e[l + p] = l < c && p < f ? t(u[l], s[p]) <= 0 ? u[l++] : s[p++] : l < c ? u[l++] : s[p++];
      return e
    },
    en = Zt,
    tn = L.match(/firefox\/(\d+)/i),
    nn = !!tn && +tn[1],
    rn = /MSIE|Trident/.test(L),
    on = L.match(/AppleWebKit\/(\d+)\./),
    an = !!on && +on[1],
    un = [],
    sn = _(un.sort),
    cn = _(un.push),
    fn = a((function() {
      un.sort(void 0)
    })),
    ln = a((function() {
      un.sort(null)
    })),
    pn = !!(Wt = []["sort"]) && a((function() {
      Wt.call(null, Ft || function() {
        return 1
      }, 1)
    })),
    dn = !a((function() {
      if (F) return F < 70;
      if (!(nn && nn > 3)) {
        if (rn) return !0;
        if (an) return an < 603;
        var e, t, n, r, i = "";
        for (e = 65; e < 76; e++) {
          switch (t = String.fromCharCode(e), e) {
            case 66:
            case 69:
            case 70:
            case 72:
              n = 3;
              break;
            case 68:
            case 71:
              n = 4;
              break;
            default:
              n = 2
          }
          for (r = 0; r < 47; r++) un.push({
            k: t + r,
            v: n
          })
        }
        for (un.sort((function(e, t) {
            return t.v - e.v
          })), r = 0; r < un.length; r++) t = un[r].k.charAt(0), i.charAt(i.length - 1) !== t && (i += t);
        return "DGBEFHACIJK" !== i
      }
    }));
  Nt({
    target: "Array",
    proto: !0,
    forced: fn || !ln || !pn || !dn
  }, {
    sort: function(e) {
      void 0 !== e && X(e);
      var t = oe(this);
      if (dn) return void 0 === e ? sn(t) : sn(t, e);
      var n, r, i = [],
        o = mt(t);
      for (r = 0; r < o; r++) r in t && cn(i, t[r]);
      for (en(i, function(e) {
          return function(t, n) {
            return void 0 === n ? -1 : void 0 === t ? 1 : void 0 !== e ? +e(t, n) || 0 : Gt(t) > Gt(n) ? 1 : -1
          }
        }(e)), n = mt(i), r = 0; r < n;) t[r] = i[r++];
      for (; r < o;) Ut(t, r++);
      return t
    }
  });
  var gn = "undefined" != typeof ArrayBuffer && "undefined" != typeof DataView,
    vn = function(e, t, n) {
      return n.get && at(n.get, t, {
        getter: !0
      }), n.set && at(n.set, t, {
        setter: !0
      }), Ne.f(e, t, n)
    },
    hn = function(e, t, n) {
      for (var r in t) ut(e, r, t[r], n);
      return e
    },
    mn = TypeError,
    yn = function(e, t) {
      if (j(t, e)) return e;
      throw new mn("Incorrect invocation")
    },
    _n = RangeError,
    bn = function(e) {
      if (void 0 === e) return 0;
      var t = lt(e),
        n = ht(t);
      if (t !== n) throw new _n("Wrong length or index");
      return n
    },
    wn = Math.sign || function(e) {
      var t = +e;
      return 0 === t || t != t ? t : t < 0 ? -1 : 1
    },
    Sn = 4503599627370496,
    xn = Math.abs,
    En = function(e, t, n, r) {
      var i = +e,
        o = xn(i),
        a = wn(i);
      if (o < r) return a * function(e) {
        return e + Sn - Sn
      }(o / r / t) * r * t;
      var u = (1 + t / 2220446049250313e-31) * o,
        s = u - (u - o);
      return s > n || s != s ? a * (1 / 0) : a * s
    },
    On = Math.fround || function(e) {
      return En(e, 1.1920928955078125e-7, 34028234663852886e22, 11754943508222875e-54)
    },
    Tn = Array,
    kn = Math.abs,
    In = Math.pow,
    An = Math.floor,
    Dn = Math.log,
    Pn = Math.LN2,
    Cn = function(e, t, n) {
      var r, i, o, a = Tn(n),
        u = 8 * n - t - 1,
        s = (1 << u) - 1,
        c = s >> 1,
        f = 23 === t ? In(2, -24) - In(2, -77) : 0,
        l = e < 0 || 0 === e && 1 / e < 0 ? 1 : 0,
        p = 0;
      for ((e = kn(e)) != e || e === 1 / 0 ? (i = e != e ? 1 : 0, r = s) : (r = An(Dn(e) / Pn), e * (o = In(2, -r)) < 1 && (r--, o *= 2), (e += r + c >= 1 ? f / o : f * In(2, 1 - c)) * o >= 2 && (r++, o /= 2), r + c >= s ? (i = 0, r = s) : r + c >= 1 ? (i = (e * o - 1) * In(2, t), r += c) : (i = e * In(2, c - 1) * In(2, t), r = 0)); t >= 8;) a[p++] = 255 & i, i /= 256, t -= 8;
      for (r = r << t | i, u += t; u > 0;) a[p++] = 255 & r, r /= 256, u -= 8;
      return a[p - 1] |= 128 * l, a
    },
    Rn = function(e, t) {
      var n, r = e.length,
        i = 8 * r - t - 1,
        o = (1 << i) - 1,
        a = o >> 1,
        u = i - 7,
        s = r - 1,
        c = e[s--],
        f = 127 & c;
      for (c >>= 7; u > 0;) f = 256 * f + e[s--], u -= 8;
      for (n = f & (1 << -u) - 1, f >>= -u, u += t; u > 0;) n = 256 * n + e[s--], u -= 8;
      if (0 === f) f = 1 - a;
      else {
        if (f === o) return n ? NaN : c ? -1 / 0 : 1 / 0;
        n += In(2, t), f -= a
      }
      return (c ? -1 : 1) * n * In(2, f - t)
    },
    jn = !a((function() {
      function e() {}
      return e.prototype.constructor = null, Object.getPrototypeOf(new e) !== e.prototype
    })),
    $n = Je("IE_PROTO"),
    Mn = Object,
    Ln = Mn.prototype,
    Nn = jn ? Mn.getPrototypeOf : function(e) {
      var t = oe(e);
      if (ue(t, $n)) return t[$n];
      var n = t.constructor;
      return P(n) && t instanceof n ? n.prototype : t instanceof Mn ? Ln : null
    },
    Bn = String,
    Un = TypeError,
    Vn = function(e) {
      if (function(e) {
          return C(e) || null === e
        }(e)) return e;
      throw new Un("Can't set " + Bn(e) + " as a prototype")
    },
    Fn = Object.setPrototypeOf || ("__proto__" in {} ? function() {
      var e, t = !1,
        n = {};
      try {
        e = function(e, t, n) {
          try {
            return _(X(Object.getOwnPropertyDescriptor(e, t)[n]))
          } catch (e) {}
        }(Object.prototype, "__proto__", "set"), e(n, []), t = n instanceof Array
      } catch (e) {}
      return function(n, r) {
        return I(n), Vn(r), C(n) ? (t ? e(n, r) : n.__proto__ = r, n) : n
      }
    }() : void 0),
    Wn = function(e) {
      for (var t = oe(this), n = mt(t), r = arguments.length, i = gt(r > 1 ? arguments[1] : void 0, n), o = r > 2 ? arguments[2] : void 0, a = void 0 === o ? n : gt(o, n); a > i;) t[i++] = e;
      return t
    },
    Hn = function(e, t, n) {
      var r, i;
      return Fn && P(r = t.constructor) && r !== n && C(i = r.prototype) && i !== n.prototype && Fn(e, i), e
    },
    Kn = Ne.f,
    qn = ve("toStringTag"),
    zn = function(e, t, n) {
      e && !n && (e = e.prototype), e && !ue(e, qn) && Kn(e, qn, {
        configurable: !0,
        value: t
      })
    },
    Qn = We.PROPER,
    Yn = We.CONFIGURABLE,
    Gn = "ArrayBuffer",
    Xn = "DataView",
    Jn = "prototype",
    Zn = "Wrong index",
    er = ot.getterFor(Gn),
    tr = ot.getterFor(Xn),
    nr = ot.set,
    rr = o[Gn],
    ir = rr,
    or = ir && ir[Jn],
    ar = o[Xn],
    ur = ar && ar[Jn],
    sr = Object.prototype,
    cr = o.Array,
    fr = o.RangeError,
    lr = _(Wn),
    pr = _([].reverse),
    dr = Cn,
    gr = Rn,
    vr = function(e) {
      return [255 & e]
    },
    hr = function(e) {
      return [255 & e, e >> 8 & 255]
    },
    mr = function(e) {
      return [255 & e, e >> 8 & 255, e >> 16 & 255, e >> 24 & 255]
    },
    yr = function(e) {
      return e[3] << 24 | e[2] << 16 | e[1] << 8 | e[0]
    },
    _r = function(e) {
      return dr(On(e), 23, 4)
    },
    br = function(e) {
      return dr(e, 52, 8)
    },
    wr = function(e, t, n) {
      vn(e[Jn], t, {
        configurable: !0,
        get: function() {
          return n(this)[t]
        }
      })
    },
    Sr = function(e, t, n, r) {
      var i = tr(e),
        o = bn(n),
        a = !!r;
      if (o + t > i.byteLength) throw new fr(Zn);
      var u = i.bytes,
        s = o + i.byteOffset,
        c = Xt(u, s, s + t);
      return a ? c : pr(c)
    },
    xr = function(e, t, n, r, i, o) {
      var a = tr(e),
        u = bn(n),
        s = r(+i),
        c = !!o;
      if (u + t > a.byteLength) throw new fr(Zn);
      for (var f = a.bytes, l = u + a.byteOffset, p = 0; p < t; p++) f[l + p] = s[c ? p : t - p - 1]
    };
  if (gn) {
    var Er = Qn && rr.name !== Gn;
    a((function() {
      rr(1)
    })) && a((function() {
      new rr(-1)
    })) && !a((function() {
      return new rr, new rr(1.5), new rr(NaN), 1 !== rr.length || Er && !Yn
    })) ? Er && Yn && Be(rr, "name", Gn) : ((ir = function(e) {
      return yn(this, or), Hn(new rr(bn(e)), this, ir)
    })[Jn] = or, or.constructor = ir, At(ir, rr)), Fn && Nn(ur) !== sr && Fn(ur, sr);
    var Or = new ar(new ir(2)),
      Tr = _(ur.setInt8);
    Or.setInt8(0, 2147483648), Or.setInt8(1, 2147483649), !Or.getInt8(0) && Or.getInt8(1) || hn(ur, {
      setInt8: function(e, t) {
        Tr(this, e, t << 24 >> 24)
      },
      setUint8: function(e, t) {
        Tr(this, e, t << 24 >> 24)
      }
    }, {
      unsafe: !0
    })
  } else or = (ir = function(e) {
    yn(this, or);
    var t = bn(e);
    nr(this, {
      type: Gn,
      bytes: lr(cr(t), 0),
      byteLength: t
    }), u || (this.byteLength = t, this.detached = !1)
  })[Jn], ur = (ar = function(e, t, n) {
    yn(this, ur), yn(e, or);
    var r = er(e),
      i = r.byteLength,
      o = lt(t);
    if (o < 0 || o > i) throw new fr("Wrong offset");
    if (o + (n = void 0 === n ? i - o : ht(n)) > i) throw new fr("Wrong length");
    nr(this, {
      type: Xn,
      buffer: e,
      byteLength: n,
      byteOffset: o,
      bytes: r.bytes
    }), u || (this.buffer = e, this.byteLength = n, this.byteOffset = o)
  })[Jn], u && (wr(ir, "byteLength", er), wr(ar, "buffer", tr), wr(ar, "byteLength", tr), wr(ar, "byteOffset", tr)), hn(ur, {
    getInt8: function(e) {
      return Sr(this, 1, e)[0] << 24 >> 24
    },
    getUint8: function(e) {
      return Sr(this, 1, e)[0]
    },
    getInt16: function(e) {
      var t = Sr(this, 2, e, arguments.length > 1 && arguments[1]);
      return (t[1] << 8 | t[0]) << 16 >> 16
    },
    getUint16: function(e) {
      var t = Sr(this, 2, e, arguments.length > 1 && arguments[1]);
      return t[1] << 8 | t[0]
    },
    getInt32: function(e) {
      return yr(Sr(this, 4, e, arguments.length > 1 && arguments[1]))
    },
    getUint32: function(e) {
      return yr(Sr(this, 4, e, arguments.length > 1 && arguments[1])) >>> 0
    },
    getFloat32: function(e) {
      return gr(Sr(this, 4, e, arguments.length > 1 && arguments[1]), 23)
    },
    getFloat64: function(e) {
      return gr(Sr(this, 8, e, arguments.length > 1 && arguments[1]), 52)
    },
    setInt8: function(e, t) {
      xr(this, 1, e, vr, t)
    },
    setUint8: function(e, t) {
      xr(this, 1, e, vr, t)
    },
    setInt16: function(e, t) {
      xr(this, 2, e, hr, t, arguments.length > 2 && arguments[2])
    },
    setUint16: function(e, t) {
      xr(this, 2, e, hr, t, arguments.length > 2 && arguments[2])
    },
    setInt32: function(e, t) {
      xr(this, 4, e, mr, t, arguments.length > 2 && arguments[2])
    },
    setUint32: function(e, t) {
      xr(this, 4, e, mr, t, arguments.length > 2 && arguments[2])
    },
    setFloat32: function(e, t) {
      xr(this, 4, e, _r, t, arguments.length > 2 && arguments[2])
    },
    setFloat64: function(e, t) {
      xr(this, 8, e, br, t, arguments.length > 2 && arguments[2])
    }
  });
  zn(ir, Gn), zn(ar, Xn);
  var kr = {
      ArrayBuffer: ir,
      DataView: ar
    },
    Ir = ve("species"),
    Ar = function(e) {
      var t = R(e);
      u && t && !t[Ir] && vn(t, Ir, {
        configurable: !0,
        get: function() {
          return this
        }
      })
    },
    Dr = "ArrayBuffer",
    Pr = kr[Dr],
    Cr = o[Dr];
  Nt({
    global: !0,
    constructor: !0,
    forced: Cr !== Pr
  }, {
    ArrayBuffer: Pr
  }), Ar(Dr);
  var Rr = function(e) {
      if ("Function" === S(e)) return _(e)
    },
    jr = kr.ArrayBuffer,
    $r = kr.DataView,
    Mr = $r.prototype,
    Lr = Rr(jr.prototype.slice),
    Nr = Rr(Mr.getUint8),
    Br = Rr(Mr.setUint8),
    Ur = a((function() {
      return !new jr(2).slice(1, void 0).byteLength
    }));
  Nt({
    target: "ArrayBuffer",
    proto: !0,
    unsafe: !0,
    forced: Ur
  }, {
    slice: function(e, t) {
      if (Lr && void 0 === t) return Lr(De(this), e);
      for (var n = De(this).byteLength, r = gt(e, n), i = gt(void 0 === t ? n : t, n), o = new jr(ht(i - r)), a = new $r(this), u = new $r(o), s = 0; r < i;) Br(u, s++, Nr(a, r++));
      return o
    }
  });
  var Vr, Fr = Object.keys || function(e) {
      return wt(e, St)
    },
    Wr = u && !ke ? Object.defineProperties : function(e, t) {
      De(e);
      for (var n, r = A(t), i = Fr(t), o = i.length, a = 0; o > a;) Ne.f(e, n = i[a++], r[n]);
      return e
    },
    Hr = {
      f: Wr
    },
    Kr = R("document", "documentElement"),
    qr = "prototype",
    zr = "script",
    Qr = Je("IE_PROTO"),
    Yr = function() {},
    Gr = function(e) {
      return "<" + zr + ">" + e + "</" + zr + ">"
    },
    Xr = function(e) {
      e.write(Gr("")), e.close();
      var t = e.parentWindow.Object;
      return e = null, t
    },
    Jr = function() {
      try {
        Vr = new ActiveXObject("htmlfile")
      } catch (e) {}
      var e, t, n;
      Jr = "undefined" != typeof document ? document.domain && Vr ? Xr(Vr) : (t = Se("iframe"), n = "java" + zr + ":", t.style.display = "none", Kr.appendChild(t), t.src = String(n), (e = t.contentWindow.document).open(), e.write(Gr("document.F=Object")), e.close(), e.F) : Xr(Vr);
      for (var r = St.length; r--;) delete Jr[qr][St[r]];
      return Jr()
    };
  Ze[Qr] = !0;
  var Zr = Object.create || function(e, t) {
      var n;
      return null !== e ? (Yr[qr] = De(e), n = new Yr, Yr[qr] = null, n[Qr] = e) : n = Jr(), void 0 === t ? n : Hr.f(n, t)
    },
    ei = ve("match"),
    ti = function() {
      var e = De(this),
        t = "";
      return e.hasIndices && (t += "d"), e.global && (t += "g"), e.ignoreCase && (t += "i"), e.multiline && (t += "m"), e.dotAll && (t += "s"), e.unicode && (t += "u"), e.unicodeSets && (t += "v"), e.sticky && (t += "y"), t
    },
    ni = RegExp.prototype,
    ri = o.RegExp,
    ii = a((function() {
      var e = ri("a", "y");
      return e.lastIndex = 2, null !== e.exec("abcd")
    })),
    oi = ii || a((function() {
      return !ri("a", "y").sticky
    })),
    ai = ii || a((function() {
      var e = ri("^r", "gy");
      return e.lastIndex = 2, null !== e.exec("str")
    })),
    ui = {
      BROKEN_CARET: ai,
      MISSED_STICKY: oi,
      UNSUPPORTED_Y: ii
    },
    si = Ne.f,
    ci = function(e, t, n) {
      n in e || si(e, n, {
        configurable: !0,
        get: function() {
          return t[n]
        },
        set: function(e) {
          t[n] = e
        }
      })
    },
    fi = o.RegExp,
    li = a((function() {
      var e = fi(".", "s");
      return !(e.dotAll && e.test("\n") && "s" === e.flags)
    })),
    pi = o.RegExp,
    di = a((function() {
      var e = pi("(?<a>b)", "g");
      return "b" !== e.exec("b").groups.a || "bc" !== "b".replace(e, "$<a>c")
    })),
    gi = Ot.f,
    vi = ot.enforce,
    hi = ve("match"),
    mi = o.RegExp,
    yi = mi.prototype,
    _i = o.SyntaxError,
    bi = _(yi.exec),
    wi = _("".charAt),
    Si = _("".replace),
    xi = _("".indexOf),
    Ei = _("".slice),
    Oi = /^\?<[^\s\d!#%&*+<=>@^][^\s!#%&*+<=>@^]*>/,
    Ti = /a/g,
    ki = /a/g,
    Ii = new mi(Ti) !== Ti,
    Ai = ui.MISSED_STICKY,
    Di = ui.UNSUPPORTED_Y,
    Pi = u && (!Ii || Ai || li || di || a((function() {
      return ki[hi] = !1, mi(Ti) !== Ti || mi(ki) === ki || "/a/i" !== String(mi(Ti, "i"))
    })));
  if (Mt("RegExp", Pi)) {
    for (var Ci = function(e, t) {
        var n, r, i, o, a, u, s, c, l = j(yi, this),
          p = C(n = e) && (void 0 !== (r = n[ei]) ? !!r : "RegExp" === S(n)),
          d = void 0 === t,
          g = [],
          v = e;
        if (!l && p && d && e.constructor === Ci) return e;
        if ((p || j(yi, e)) && (e = e.source, d && (t = function(e) {
            var t = e.flags;
            return void 0 !== t || "flags" in ni || ue(e, "flags") || !j(ni, e) ? t : f(ti, e)
          }(v))), e = void 0 === e ? "" : Gt(e), t = void 0 === t ? "" : Gt(t), v = e, li && "dotAll" in Ti && (o = !!t && xi(t, "s") > -1) && (t = Si(t, /s/g, "")), i = t, Ai && "sticky" in Ti && (a = !!t && xi(t, "y") > -1) && Di && (t = Si(t, /y/g, "")), di && (u = function(e) {
            for (var t, n = e.length, r = 0, i = "", o = [], a = Zr(null), u = !1, s = !1, c = 0, f = ""; r <= n; r++) {
              if ("\\" === (t = wi(e, r))) t += wi(e, ++r);
              else if ("]" === t) u = !1;
              else if (!u) switch (!0) {
                case "[" === t:
                  u = !0;
                  break;
                case "(" === t:
                  if (i += t, "?:" === Ei(e, r + 1, r + 3)) continue;
                  bi(Oi, Ei(e, r + 1)) && (r += 2, s = !0), c++;
                  continue;
                case ">" === t && s:
                  if ("" === f || ue(a, f)) throw new _i("Invalid capture group name");
                  a[f] = !0, o[o.length] = [f, c], s = !1, f = "";
                  continue
              }
              s ? f += t : i += t
            }
            return [i, o]
          }(e), e = u[0], g = u[1]), s = Hn(mi(e, t), l ? this : yi, Ci), (o || a || g.length) && (c = vi(s), o && (c.dotAll = !0, c.raw = Ci(function(e) {
            for (var t, n = e.length, r = 0, i = "", o = !1; r <= n; r++) "\\" !== (t = wi(e, r)) ? o || "." !== t ? ("[" === t ? o = !0 : "]" === t && (o = !1), i += t) : i += "[\\s\\S]" : i += t + wi(e, ++r);
            return i
          }(e), i)), a && (c.sticky = !0), g.length && (c.groups = g)), e !== v) try {
          Be(s, "source", "" === v ? "(?:)" : v)
        } catch (e) {}
        return s
      }, Ri = gi(mi), ji = 0; Ri.length > ji;) ci(Ci, mi, Ri[ji++]);
    yi.constructor = Ci, Ci.prototype = yi, ut(o, "RegExp", Ci, {
      constructor: !0
    })
  }
  Ar("RegExp");
  var $i = ot.get,
    Mi = re("native-string-replace", String.prototype.replace),
    Li = RegExp.prototype.exec,
    Ni = Li,
    Bi = _("".charAt),
    Ui = _("".indexOf),
    Vi = _("".replace),
    Fi = _("".slice),
    Wi = function() {
      var e = /a/,
        t = /b*/g;
      return f(Li, e, "a"), f(Li, t, "a"), 0 !== e.lastIndex || 0 !== t.lastIndex
    }(),
    Hi = ui.BROKEN_CARET,
    Ki = void 0 !== /()??/.exec("")[1];
  (Wi || Ki || Hi || li || di) && (Ni = function(e) {
    var t, n, r, i, o, a, u, s = this,
      c = $i(s),
      l = Gt(e),
      p = c.raw;
    if (p) return p.lastIndex = s.lastIndex, t = f(Ni, p, l), s.lastIndex = p.lastIndex, t;
    var d = c.groups,
      g = Hi && s.sticky,
      v = f(ti, s),
      h = s.source,
      m = 0,
      y = l;
    if (g && (v = Vi(v, "y", ""), -1 === Ui(v, "g") && (v += "g"), y = Fi(l, s.lastIndex), s.lastIndex > 0 && (!s.multiline || s.multiline && "\n" !== Bi(l, s.lastIndex - 1)) && (h = "(?: " + h + ")", y = " " + y, m++), n = new RegExp("^(?:" + h + ")", v)), Ki && (n = new RegExp("^" + h + "$(?!\\s)", v)), Wi && (r = s.lastIndex), i = f(Li, g ? n : s, y), g ? i ? (i.input = Fi(i.input, m), i[0] = Fi(i[0], m), i.index = s.lastIndex, s.lastIndex += i[0].length) : s.lastIndex = 0 : Wi && i && (s.lastIndex = s.global ? i.index + i[0].length : r), Ki && i && i.length > 1 && f(Mi, i[0], n, (function() {
        for (o = 1; o < arguments.length - 2; o++) void 0 === arguments[o] && (i[o] = void 0)
      })), i && d)
      for (i.groups = a = Zr(null), o = 0; o < d.length; o++) a[(u = d[o])[0]] = i[u[1]];
    return i
  });
  var qi = Ni;
  Nt({
    target: "RegExp",
    proto: !0,
    forced: /./.exec !== qi
  }, {
    exec: qi
  });
  var zi = Function.prototype,
    Qi = zi.apply,
    Yi = zi.call,
    Gi = "object" == typeof Reflect && Reflect.apply || (s ? Yi.bind(Qi) : function() {
      return Yi.apply(Qi, arguments)
    }),
    Xi = ve("species"),
    Ji = RegExp.prototype,
    Zi = _("".charAt),
    eo = _("".charCodeAt),
    to = _("".slice),
    no = function(e) {
      return function(t, n) {
        var r, i, o = Gt(I(t)),
          a = lt(n),
          u = o.length;
        return a < 0 || a >= u ? e ? "" : void 0 : (r = eo(o, a)) < 55296 || r > 56319 || a + 1 === u || (i = eo(o, a + 1)) < 56320 || i > 57343 ? e ? Zi(o, a) : r : e ? to(o, a, a + 2) : i - 56320 + (r - 55296 << 10) + 65536
      }
    },
    ro = {
      codeAt: no(!1),
      charAt: no(!0)
    }.charAt,
    io = function(e, t, n) {
      return t + (n ? ro(e, t).length : 1)
    },
    oo = Math.floor,
    ao = _("".charAt),
    uo = _("".replace),
    so = _("".slice),
    co = /\$([$&'`]|\d{1,2}|<[^>]*>)/g,
    fo = /\$([$&'`]|\d{1,2})/g,
    lo = function(e, t, n, r, i, o) {
      var a = n + e.length,
        u = r.length,
        s = fo;
      return void 0 !== i && (i = oe(i), s = co), uo(o, s, (function(o, s) {
        var c;
        switch (ao(s, 0)) {
          case "$":
            return "$";
          case "&":
            return e;
          case "`":
            return so(t, 0, n);
          case "'":
            return so(t, a);
          case "<":
            c = i[so(s, 1, -1)];
            break;
          default:
            var f = +s;
            if (0 === f) return o;
            if (f > u) {
              var l = oo(f / 10);
              return 0 === l ? o : l <= u ? void 0 === r[l - 1] ? ao(s, 1) : r[l - 1] + ao(s, 1) : o
            }
            c = r[f - 1]
        }
        return void 0 === c ? "" : c
      }))
    },
    po = TypeError,
    go = function(e, t) {
      var n = e.exec;
      if (P(n)) {
        var r = f(n, e, t);
        return null !== r && De(r), r
      }
      if ("RegExp" === S(e)) return f(qi, e, t);
      throw new po("RegExp#exec called on incompatible receiver")
    },
    vo = ve("replace"),
    ho = Math.max,
    mo = Math.min,
    yo = _([].concat),
    _o = _([].push),
    bo = _("".indexOf),
    wo = _("".slice),
    So = "$0" === "a".replace(/./, "$0"),
    xo = !!/./ [vo] && "" === /./ [vo]("a", "$0"),
    Eo = !a((function() {
      var e = /./;
      return e.exec = function() {
        var e = [];
        return e.groups = {
          a: "7"
        }, e
      }, "7" !== "".replace(e, "$<a>")
    }));
  ! function(e, t, n, r) {
    var i = ve(e),
      o = !a((function() {
        var t = {};
        return t[i] = function() {
          return 7
        }, 7 !== "" [e](t)
      })),
      u = o && !a((function() {
        var t = !1,
          n = /a/;
        return "split" === e && ((n = {}).constructor = {}, n.constructor[Xi] = function() {
          return n
        }, n.flags = "", n[i] = /./ [i]), n.exec = function() {
          return t = !0, null
        }, n[i](""), !t
      }));
    if (!o || !u || n) {
      var s = /./ [i],
        c = t(i, "" [e], (function(e, t, n, r, i) {
          var a = t.exec;
          return a === qi || a === Ji.exec ? o && !i ? {
            done: !0,
            value: f(s, t, n, r)
          } : {
            done: !0,
            value: f(e, n, t, r)
          } : {
            done: !1
          }
        }));
      ut(String.prototype, e, c[0]), ut(Ji, i, c[1])
    }
    r && Be(Ji[i], "sham", !0)
  }("replace", (function(e, t, n) {
    var r = xo ? "$" : "$0";
    return [function(e, n) {
      var r = I(this),
        i = T(e) ? void 0 : J(e, vo);
      return i ? f(i, e, r, n) : f(t, Gt(r), e, n)
    }, function(e, i) {
      var o = De(this),
        a = Gt(e);
      if ("string" == typeof i && -1 === bo(i, r) && -1 === bo(i, "$<")) {
        var u = n(t, o, a, i);
        if (u.done) return u.value
      }
      var s = P(i);
      s || (i = Gt(i));
      var c, f = o.global;
      f && (c = o.unicode, o.lastIndex = 0);
      for (var l, p = []; null !== (l = go(o, a)) && (_o(p, l), f);) {
        "" === Gt(l[0]) && (o.lastIndex = io(a, ht(o.lastIndex), c))
      }
      for (var d, g = "", v = 0, h = 0; h < p.length; h++) {
        for (var m, y = Gt((l = p[h])[0]), _ = ho(mo(lt(l.index), a.length), 0), b = [], w = 1; w < l.length; w++) _o(b, void 0 === (d = l[w]) ? d : String(d));
        var S = l.groups;
        if (s) {
          var x = yo([y], b, _, a);
          void 0 !== S && _o(x, S), m = Gt(Gi(i, void 0, x))
        } else m = lo(y, a, _, b, S, i);
        _ >= v && (g += wo(a, v, _) + m, v = _ + y.length)
      }
      return g + wo(a, v)
    }]
  }), !Eo || !So || xo);
  var Oo = ve("iterator"),
    To = !1;
  try {
    var ko = 0,
      Io = {
        next: function() {
          return {
            done: !!ko++
          }
        },
        return: function() {
          To = !0
        }
      };
    Io[Oo] = function() {
      return this
    }, Array.from(Io, (function() {
      throw 2
    }))
  } catch (e) {}
  var Ao, Do, Po, Co = ot.enforce,
    Ro = ot.get,
    jo = o.Int8Array,
    $o = jo && jo.prototype,
    Mo = o.Uint8ClampedArray,
    Lo = Mo && Mo.prototype,
    No = jo && Nn(jo),
    Bo = $o && Nn($o),
    Uo = Object.prototype,
    Vo = o.TypeError,
    Fo = ve("toStringTag"),
    Wo = le("TYPED_ARRAY_TAG"),
    Ho = "TypedArrayConstructor",
    Ko = gn && !!Fn && "Opera" !== Qt(o.opera),
    qo = !1,
    zo = {
      Int8Array: 1,
      Uint8Array: 1,
      Uint8ClampedArray: 1,
      Int16Array: 2,
      Uint16Array: 2,
      Int32Array: 4,
      Uint32Array: 4,
      Float32Array: 4,
      Float64Array: 8
    },
    Qo = {
      BigInt64Array: 8,
      BigUint64Array: 8
    },
    Yo = function(e) {
      var t = Nn(e);
      if (C(t)) {
        var n = Ro(t);
        return n && ue(n, Ho) ? n[Ho] : Yo(t)
      }
    },
    Go = function(e) {
      if (!C(e)) return !1;
      var t = Qt(e);
      return ue(zo, t) || ue(Qo, t)
    };
  for (Ao in zo)(Po = (Do = o[Ao]) && Do.prototype) ? Co(Po)[Ho] = Do : Ko = !1;
  for (Ao in Qo)(Po = (Do = o[Ao]) && Do.prototype) && (Co(Po)[Ho] = Do);
  if ((!Ko || !P(No) || No === Function.prototype) && (No = function() {
      throw new Vo("Incorrect invocation")
    }, Ko))
    for (Ao in zo) o[Ao] && Fn(o[Ao], No);
  if ((!Ko || !Bo || Bo === Uo) && (Bo = No.prototype, Ko))
    for (Ao in zo) o[Ao] && Fn(o[Ao].prototype, Bo);
  if (Ko && Nn(Lo) !== Bo && Fn(Lo, Bo), u && !ue(Bo, Fo))
    for (Ao in qo = !0, vn(Bo, Fo, {
        configurable: !0,
        get: function() {
          return C(this) ? this[Wo] : void 0
        }
      }), zo) o[Ao] && Be(o[Ao], Wo, Ao);
  var Xo = {
      NATIVE_ARRAY_BUFFER_VIEWS: Ko,
      TYPED_ARRAY_TAG: qo && Wo,
      aTypedArray: function(e) {
        if (Go(e)) return e;
        throw new Vo("Target is not a typed array")
      },
      aTypedArrayConstructor: function(e) {
        if (P(e) && (!Fn || j(No, e))) return e;
        throw new Vo(Y(e) + " is not a typed array constructor")
      },
      exportTypedArrayMethod: function(e, t, n, r) {
        if (u) {
          if (n)
            for (var i in zo) {
              var a = o[i];
              if (a && ue(a.prototype, e)) try {
                delete a.prototype[e]
              } catch (n) {
                try {
                  a.prototype[e] = t
                } catch (e) {}
              }
            }
          Bo[e] && !n || ut(Bo, e, n ? t : Ko && $o[e] || t, r)
        }
      },
      exportTypedArrayStaticMethod: function(e, t, n) {
        var r, i;
        if (u) {
          if (Fn) {
            if (n)
              for (r in zo)
                if ((i = o[r]) && ue(i, e)) try {
                  delete i[e]
                } catch (e) {}
            if (No[e] && !n) return;
            try {
              return ut(No, e, n ? t : Ko && No[e] || t)
            } catch (e) {}
          }
          for (r in zo) !(i = o[r]) || i[e] && !n || ut(i, e, t)
        }
      },
      getTypedArrayConstructor: Yo,
      isView: function(e) {
        if (!C(e)) return !1;
        var t = Qt(e);
        return "DataView" === t || ue(zo, t) || ue(Qo, t)
      },
      isTypedArray: Go,
      TypedArray: No,
      TypedArrayPrototype: Bo
    },
    Jo = Xo.NATIVE_ARRAY_BUFFER_VIEWS,
    Zo = o.ArrayBuffer,
    ea = o.Int8Array,
    ta = !Jo || !a((function() {
      ea(1)
    })) || !a((function() {
      new ea(-1)
    })) || ! function(e, t) {
      try {
        if (!t && !To) return !1
      } catch (e) {
        return !1
      }
      var n = !1;
      try {
        var r = {};
        r[Oo] = function() {
          return {
            next: function() {
              return {
                done: n = !0
              }
            }
          }
        }, e(r)
      } catch (e) {}
      return n
    }((function(e) {
      new ea, new ea(null), new ea(1.5), new ea(e)
    }), !0) || a((function() {
      return 1 !== new ea(new Zo(2), 1, void 0).length
    })),
    na = Math.floor,
    ra = Number.isInteger || function(e) {
      return !C(e) && isFinite(e) && na(e) === e
    },
    ia = RangeError,
    oa = RangeError,
    aa = function(e, t) {
      var n = function(e) {
        var t = lt(e);
        if (t < 0) throw new ia("The argument can't be less than 0");
        return t
      }(e);
      if (n % t) throw new oa("Wrong offset");
      return n
    },
    ua = Math.round,
    sa = Rr(Rr.bind),
    ca = function(e, t) {
      return X(e), void 0 === t ? e : s ? sa(e, t) : function() {
        return e.apply(t, arguments)
      }
    },
    fa = function() {},
    la = R("Reflect", "construct"),
    pa = /^\s*(?:class|function)\b/,
    da = _(pa.exec),
    ga = !pa.test(fa),
    va = function(e) {
      if (!P(e)) return !1;
      try {
        return la(fa, [], e), !0
      } catch (e) {
        return !1
      }
    },
    ha = function(e) {
      if (!P(e)) return !1;
      switch (Qt(e)) {
        case "AsyncFunction":
        case "GeneratorFunction":
        case "AsyncGeneratorFunction":
          return !1
      }
      try {
        return ga || !!da(pa, Qe(e))
      } catch (e) {
        return !0
      }
    };
  ha.sham = !0;
  var ma = !la || a((function() {
      var e;
      return va(va.call) || !va(Object) || !va((function() {
        e = !0
      })) || e
    })) ? ha : va,
    ya = TypeError,
    _a = {},
    ba = ve("iterator"),
    wa = function(e) {
      if (!T(e)) return J(e, ba) || J(e, "@@iterator") || _a[Qt(e)]
    },
    Sa = TypeError,
    xa = ve("iterator"),
    Ea = Array.prototype,
    Oa = TypeError,
    Ta = function(e) {
      var t = ye(e, "number");
      if ("number" == typeof t) throw new Oa("Can't convert number to bigint");
      return BigInt(t)
    },
    ka = Xo.aTypedArrayConstructor,
    Ia = function(e) {
      var t, n, r, i, o, a, u, s, c, l = function(e) {
          if (ma(e)) return e;
          throw new ya(Y(e) + " is not a constructor")
        }(this),
        p = oe(e),
        d = arguments.length,
        g = d > 1 ? arguments[1] : void 0,
        v = void 0 !== g,
        h = wa(p);
      if (h && (void 0 === (c = h) || _a.Array !== c && Ea[xa] !== c))
        for (u = function(e, t) {
            var n = arguments.length < 2 ? wa(e) : t;
            if (X(n)) return De(f(n, e));
            throw new Sa(Y(e) + " is not iterable")
          }(p, h), s = u.next, p = []; !(a = f(s, u)).done;) p.push(a.value);
      for (v && d > 2 && (g = ca(g, arguments[2])), n = mt(p), i = function(e) {
          var t = Qt(e);
          return "BigInt64Array" === t || "BigUint64Array" === t
        }(r = new(ka(l))(n)), t = 0; n > t; t++) o = v ? g(p[t], t) : p[t], r[t] = i ? Ta(o) : +o;
      return r
    },
    Aa = Array.isArray || function(e) {
      return "Array" === S(e)
    },
    Da = ve("species"),
    Pa = Array,
    Ca = function(e, t) {
      return new(function(e) {
        var t;
        return Aa(e) && (t = e.constructor, (ma(t) && (t === Pa || Aa(t.prototype)) || C(t) && null === (t = t[Da])) && (t = void 0)), void 0 === t ? Pa : t
      }(e))(0 === t ? 0 : t)
    },
    Ra = _([].push),
    ja = function(e) {
      var t = 1 === e,
        n = 2 === e,
        r = 3 === e,
        i = 4 === e,
        o = 6 === e,
        a = 7 === e,
        u = 5 === e || o;
      return function(s, c, f, l) {
        for (var p, d, g = oe(s), v = O(g), h = mt(v), m = ca(c, f), y = 0, _ = l || Ca, b = t ? _(s, h) : n || a ? _(s, 0) : void 0; h > y; y++)
          if ((u || y in v) && (d = m(p = v[y], y, g), e))
            if (t) b[y] = d;
            else if (d) switch (e) {
          case 3:
            return !0;
          case 5:
            return p;
          case 6:
            return y;
          case 2:
            Ra(b, p)
        } else switch (e) {
          case 4:
            return !1;
          case 7:
            Ra(b, p)
        }
        return o ? -1 : r || i ? i : b
      }
    },
    $a = {
      forEach: ja(0),
      map: ja(1),
      filter: ja(2),
      some: ja(3),
      every: ja(4),
      find: ja(5),
      findIndex: ja(6),
      filterReject: ja(7)
    },
    Ma = function(e, t, n) {
      for (var r = 0, i = arguments.length > 2 ? n : mt(t), o = new e(i); i > r;) o[r] = t[r++];
      return o
    },
    La = t((function(e) {
      var t = Ot.f,
        n = $a.forEach,
        r = ot.get,
        i = ot.set,
        a = ot.enforce,
        s = Ne.f,
        c = Te.f,
        l = o.RangeError,
        p = kr.ArrayBuffer,
        d = p.prototype,
        g = kr.DataView,
        h = Xo.NATIVE_ARRAY_BUFFER_VIEWS,
        m = Xo.TYPED_ARRAY_TAG,
        y = Xo.TypedArray,
        _ = Xo.TypedArrayPrototype,
        b = Xo.isTypedArray,
        w = "BYTES_PER_ELEMENT",
        S = "Wrong length",
        x = function(e, t) {
          vn(e, t, {
            configurable: !0,
            get: function() {
              return r(this)[t]
            }
          })
        },
        E = function(e) {
          var t;
          return j(d, e) || "ArrayBuffer" === (t = Qt(e)) || "SharedArrayBuffer" === t
        },
        O = function(e, t) {
          return b(e) && !z(t) && t in e && ra(+t) && t >= 0
        },
        T = function(e, t) {
          return t = _e(t), O(e, t) ? v(2, e[t]) : c(e, t)
        },
        k = function(e, t, n) {
          return t = _e(t), !(O(e, t) && C(n) && ue(n, "value")) || ue(n, "get") || ue(n, "set") || n.configurable || ue(n, "writable") && !n.writable || ue(n, "enumerable") && !n.enumerable ? s(e, t, n) : (e[t] = n.value, e)
        };
      u ? (h || (Te.f = T, Ne.f = k, x(_, "buffer"), x(_, "byteOffset"), x(_, "byteLength"), x(_, "length")), Nt({
        target: "Object",
        stat: !0,
        forced: !h
      }, {
        getOwnPropertyDescriptor: T,
        defineProperty: k
      }), e.exports = function(e, u, c) {
        var d = e.match(/\d+/)[0] / 8,
          v = e + (c ? "Clamped" : "") + "Array",
          x = "get" + e,
          O = "set" + e,
          T = o[v],
          k = T,
          I = k && k.prototype,
          A = {},
          D = function(e, t, n) {
            var i = r(e);
            i.view[O](t * d + i.byteOffset, c ? function(e) {
              var t = ua(e);
              return t < 0 ? 0 : t > 255 ? 255 : 255 & t
            }(n) : n, !0)
          },
          P = function(e, t) {
            s(e, t, {
              get: function() {
                return function(e, t) {
                  var n = r(e);
                  return n.view[x](t * d + n.byteOffset, !0)
                }(this, t)
              },
              set: function(e) {
                return D(this, t, e)
              },
              enumerable: !0
            })
          };
        h ? ta && (k = u((function(e, t, n, r) {
          return yn(e, I), Hn(C(t) ? E(t) ? void 0 !== r ? new T(t, aa(n, d), r) : void 0 !== n ? new T(t, aa(n, d)) : new T(t) : b(t) ? Ma(k, t) : f(Ia, k, t) : new T(bn(t)), e, k)
        })), Fn && Fn(k, y), n(t(T), (function(e) {
          e in k || Be(k, e, T[e])
        })), k.prototype = I) : (k = u((function(e, t, n, r) {
          yn(e, I);
          var o, a, u, s = 0,
            c = 0;
          if (C(t)) {
            if (!E(t)) return b(t) ? Ma(k, t) : f(Ia, k, t);
            o = t, c = aa(n, d);
            var v = t.byteLength;
            if (void 0 === r) {
              if (v % d) throw new l(S);
              if ((a = v - c) < 0) throw new l(S)
            } else if ((a = ht(r) * d) + c > v) throw new l(S);
            u = a / d
          } else u = bn(t), o = new p(a = u * d);
          for (i(e, {
              buffer: o,
              byteOffset: c,
              byteLength: a,
              length: u,
              view: new g(o)
            }); s < u;) P(e, s++)
        })), Fn && Fn(k, y), I = k.prototype = Zr(_)), I.constructor !== k && Be(I, "constructor", k), a(I).TypedArrayConstructor = k, m && Be(I, m, v);
        var R = k !== T;
        A[v] = k, Nt({
          global: !0,
          constructor: !0,
          forced: R,
          sham: !h
        }, A), w in k || Be(k, w, d), w in I || Be(I, w, d), Ar(v)
      }) : e.exports = function() {}
    }));
  La("Uint8", (function(e) {
    return function(t, n, r) {
      return e(this, t, n, r)
    }
  }));
  var Na = Xo.aTypedArray,
    Ba = Xo.exportTypedArrayMethod,
    Ua = _("".slice);
  Ba("fill", (function(e) {
    var t = arguments.length;
    Na(this);
    var n = "Big" === Ua(Qt(this), 0, 3) ? Ta(e) : +e;
    return f(Wn, this, n, t > 1 ? arguments[1] : void 0, t > 2 ? arguments[2] : void 0)
  }), a((function() {
    var e = 0;
    return new Int8Array(2).fill({
      valueOf: function() {
        return e++
      }
    }), 1 !== e
  })));
  var Va = o.RangeError,
    Fa = o.Int8Array,
    Wa = Fa && Fa.prototype,
    Ha = Wa && Wa.set,
    Ka = Xo.aTypedArray,
    qa = Xo.exportTypedArrayMethod,
    za = !a((function() {
      var e = new Uint8ClampedArray(2);
      return f(Ha, e, {
        length: 1,
        0: 3
      }, 1), 3 !== e[1]
    })),
    Qa = za && Xo.NATIVE_ARRAY_BUFFER_VIEWS && a((function() {
      var e = new Fa(2);
      return e.set(1), e.set("2", 1), 0 !== e[0] || 2 !== e[1]
    }));
  qa("set", (function(e) {
    Ka(this);
    var t = aa(arguments.length > 1 ? arguments[1] : void 0, 1),
      n = oe(e);
    if (za) return f(Ha, this, n, t);
    var r = this.length,
      i = mt(n),
      o = 0;
    if (i + t > r) throw new Va("Wrong length");
    for (; o < i;) this[t + o] = n[o++]
  }), !za || Qa);
  var Ya = Xo.aTypedArray,
    Ga = Xo.exportTypedArrayMethod,
    Xa = o.Uint16Array,
    Ja = Xa && Rr(Xa.prototype.sort),
    Za = !(!Ja || a((function() {
      Ja(new Xa(2), null)
    })) && a((function() {
      Ja(new Xa(2), {})
    }))),
    eu = !!Ja && !a((function() {
      if (F) return F < 74;
      if (nn) return nn < 67;
      if (rn) return !0;
      if (an) return an < 602;
      var e, t, n = new Xa(516),
        r = Array(516);
      for (e = 0; e < 516; e++) t = e % 4, n[e] = 515 - e, r[e] = e - 2 * t + 3;
      for (Ja(n, (function(e, t) {
          return (e / 4 | 0) - (t / 4 | 0)
        })), e = 0; e < 516; e++)
        if (n[e] !== r[e]) return !0
    }));

  function tu() {
    return tu = Object.assign ? Object.assign.bind() : function(e) {
      for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t];
        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
      }
      return e
    }, tu.apply(null, arguments)
  }

  function nu(e, t) {
    return nu = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
      return e.__proto__ = t, e
    }, nu(e, t)
  }

  function ru() {
    var e = iu.Storage.getItem(iu.STORAGE_EVENT_QUEUE, !0, []);
    e.forEach((function(e) {
      e.status = "toSubmit"
    })), iu.Storage.setItem(iu.STORAGE_EVENT_QUEUE, e), iu.getStateData("debugModel") || null === this.Storage.getItem(iu.STORAGE_IS_FIRST_DAY) && this.Storage.setItem(iu.STORAGE_IS_FIRST_DAY, +new Date)
  }
  Ga("sort", (function(e) {
    return void 0 !== e && X(e), eu ? Ja(this, e) : en(Ya(this), function(e) {
      return function(t, n) {
        return void 0 !== e ? +e(t, n) || 0 : n != n ? -1 : t != t ? 1 : 0 === t && 0 === n ? 1 / t > 0 && 1 / n < 0 ? 1 : -1 : t > n
      }
    }(e))
  }), !eu || Za), Nt({
    global: !0,
    forced: o.globalThis !== o
  }, {
    globalThis: o
  });
  var iu = {
    extend: function() {
      var e = arguments[0] || {};
      for (var t in e) e.hasOwnProperty(t) && (this[t] = e[t]);
      return this
    }
  };
  iu.extend({
    init: function(e) {
      e.reportData._session_id = iu.generateUUID(), e.reportData._visitor_id = this.Storage.getItem("_visitor_id") || e.reportData._distinct_id, e.reportData._account_id = this.Storage.getItem("_account_id") || "";
      var t = this.getStateData("reportData"),
        n = {
          properties: tu({}, t.properties, e.reportData.properties)
        },
        r = iu.Storage.getItem("superProperties", !0, {}),
        i = iu.getStateData("externalReportData.superProperties");
      this.isObject(r) && (i = Object.assign(i, r)), this.setStateData({
        "externalReportData.superProperties": i,
        reportData: tu({}, t, e.reportData, n)
      }), ru.bind(iu)()
    }
  });
  var ou = {
    eventList: {},
    $on: function(e, t) {
      this.eventList[e] || (this.eventList[e] = {}), Array.isArray(this.eventList[e].emitList) && this.eventList[e].emitList.forEach((function(e) {
        return t(e)
      })), Array.isArray(this.eventList[e].onList) || (this.eventList[e].onList = []), this.eventList[e].onList.push(t)
    },
    $emit: function(e, t) {
      this.eventList[e] || (this.eventList[e] = {}), Array.isArray(this.eventList[e].emitList) || (this.eventList[e].emitList = []), this.eventList[e].emitList.push(t), Array.isArray(this.eventList[e].onList) && this.eventList[e].onList.forEach((function(e) {
        return e(t)
      }))
    },
    $off: function(e, t) {
      var n, r = null == (n = this.eventList[e]) ? void 0 : n.onList;
      if (Array.isArray(r))
        for (var i = 0; i < r.length; i++)
          if (t === r[i]) {
            r.splice(i, 1);
            break
          }
    }
  };

  function au(e) {
    return {
      "[object Boolean]": "boolean",
      "[object Number]": "number",
      "[object String]": "string",
      "[object Function]": "function",
      "[object Array]": "array",
      "[object Date]": "date",
      "[object RegExp]": "regExp",
      "[object Undefined]": "undefined",
      "[object Null]": "null",
      "[object Object]": "object",
      "[object Symbol]": "symbol",
      "[object BigInt]": "bigInt",
      "[object Promise]": "promise"
    } [Object.prototype.toString.call(e)]
  }

  function uu(e) {
    return "object" === au(e)
  }
  iu.extend({
    customEvents: ou
  });
  var su = {
    440100: "Please call method:prevInit before initializing",
    440101: "Please configure your appKey/userId correctly!",
    440102: "Please configure the parameter information of trackPageClick correctly!",
    440103: "Please configure your default parameter configuration correctly, you need to pass Array!",
    440105: "Illegal parameter format, String needs to be passed!",
    440106: "Illegal parameter format String must be passed and cannot start with underscore_!",
    440107: "Initialize A/B test, need to load A/B test plugin!",
    440108: "Data request failed {#1}",
    440109: "The plugin is missing the init method!",
    440116: "Illegal parameter format, Array<object> needs to be passed!",
    440117: "Illegal parameter format, need to pass parameter value ({#1})!",
    440119: "Failed to obtain device information!",
    440120: "Illegal parameter format, Object needs to be passed!",
    440122: "Illegal parameter format Requires the correct preconfigured event type ({#1}) or all!",
    440123: "The maximum length of data that can be stored by a single key must be less than 1MB. And the upper limit of all data stores is 10MB",
    440124: "setStorage error {#1}",
    440125: "The mini program openid has not been obtained.",
    440126: "Currently loaded plugin does not match the main SDK runtime environment",
    440127: "Plugin version must be the same as the main SDK version (plugin version {#1}, main SDK version {#2})",
    440601: "error: {#1}. The custom event name must be string type.",
    440602: 'error: {#1}. The custom event name must start with a lowercase letter but cannot start with an underscore. Other characters can contain numbers, lowercase letters, and underscores "_".',
    440603: "error: {#1}. The custom event name must contain a maximum of 40 characters.",
    440604: "Call eventStart first to record the start time.",
    440605: "error: {#1}. The key of custom properties  must be string type",
    440606: 'error: {#1}. The key of custom properties must start with a lowercase letter but cannot start with an underscore. Other characters can contain numbers, lowercase letters, and underscores "_".',
    440607: "error: {#1}. The key of custom properties must contain a maximum of 40 characters.",
    440610: "error: {#1}. The value of each key must be string, number or boolean.",
    440666: "error: reportingToTencentSdk is required, please pass 1, 2 or 3.",
    440667: "error: Lack of required parameters to initialize Tencent Ads SDK.",
    440668: "error: Lack of required Tencent Ads SDK."
  };

  function cu(e, t, n) {
    var r, i, o = t;
    !isNaN(t) && su[t] && (o = "[CODE: " + t + "] " + su[t], n && (r = n, i = function(e, t) {
      o = o.replace(new RegExp(t, "g"), e)
    }, Object.keys(r).forEach((function(e) {
      return i(r[e], e)
    })))), e || (ou.$emit("assertMsg", o), console.warn("SolarEngineSDK " + o))
  }
  var fu = console;

  function lu(e) {
    if (void 0 !== e && "<undefined>" !== e) return Array.isArray(e) ? e.map((function(e) {
      return lu(e)
    })).filter((function(e) {
      return void 0 !== e
    })) : e && "object" == typeof e ? Object.keys(e).reduce((function(t, n) {
      var r = lu(e[n]);
      return void 0 !== r && (t[n] = r), t
    }), {}) : e
  }

  function pu(e, t, n) {
    var r = 'SolarEngineSDK (The "' + e + '" method parameters passed by the developer):',
      i = lu(t),
      o = lu(n);
    if (void 0 !== i || void 0 !== o) return void 0 !== o ? void 0 !== i ? void fu.log(r, i, ",", o) : void fu.log(r, o) : void fu.log(r, i);
    fu.log(r)
  }

  function du(e, t, n) {
    iu.getStateData("logEnabled") && pu(e, t, n)
  }

  function gu(e) {
    return !!uu(e) || (cu(!1, 440120), !1)
  }

  function vu() {
    if ("object" == typeof crypto) {
      if ("function" == typeof crypto.randomUUID) return crypto.randomUUID();
      if ("function" == typeof crypto.getRandomValues && "function" == typeof Uint8Array) return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, (function(e) {
        var t = Number(e);
        return (t ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> t / 4).toString(16)
      }))
    }
    var e = (new Date).getTime(),
      t = "undefined" != typeof performance && performance.now && 1e3 * performance.now() || 0;
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (function(n) {
      var r = 16 * Math.random();
      return e > 0 ? (r = (e + r) % 16 | 0, e = Math.floor(e / 16)) : (r = (t + r) % 16 | 0, t = Math.floor(t / 16)), ("x" === n ? r : 3 & r | 8).toString(16)
    }))
  }

  function hu(e) {
    return null == e ? void 0 : e.replace(/^\s+|\s+$/g, "")
  }
  var mu = function() {
      return iu.getStateData("systemEnv")
    },
    yu = function() {
      return 1 === mu()
    },
    _u = function() {
      return 0 === mu()
    },
    bu = function() {
      return 2 === mu()
    };

  function wu(e, t) {
    void 0 === e && (e = new Date), void 0 === t && (t = "YYYYMMDD");
    var n = {
        "M+": (e = new Date(e)).getMonth() + 1,
        "D+": e.getDate(),
        "H+": e.getHours(),
        "m+": e.getMinutes(),
        "s+": e.getSeconds(),
        "q+": Math.floor((e.getMonth() + 3) / 3),
        S: e.getMilliseconds()
      },
      r = /(Y+)/;
    if (r.test(t)) {
      var i = r.exec(t)[1];
      t = t.replace(i, (e.getFullYear() + "").substring(4 - i.length))
    }
    for (var o in n) {
      var a = new RegExp("(" + o + ")");
      if (a.test(t)) {
        var u = a.exec(t)[1];
        t = t.replace(u, 1 == u.length ? n[o] : ("00" + n[o]).substring(("" + n[o]).length))
      }
    }
    return t
  }
  iu.extend({
    infoLog: pu,
    checkLogEnabled: du,
    deepCopy: function e(t, n) {
      if (void 0 === n && (n = []), null === t || "object" != typeof t) return t;
      var r, i = (r = function(e) {
        return e.original === t
      }, n.find(r));
      if (i) return i.copy;
      var o = Array.isArray(t) ? [] : {};
      return n.push({
        original: t,
        copy: o
      }), Object.keys(t).forEach((function(r) {
        o[r] = e(t[r], n)
      })), o
    },
    stringLikeJsonToObject: function(e) {
      var t, n = {};
      return e ? n = null == (t = e.replace(/(\s*\{)|(\}\s*)/g, "")) || null == (t = t.split(",")) ? void 0 : t.reduce((function(e, t) {
        var n = t.split(":"),
          r = n[0].replace(/^\s*|\s*$/g, ""),
          i = n[1].replace(/^\s*|\s*$/g, "").replace(/^(\"|\')|(\"|\')$/g, "");
        try {
          i = JSON.parse(i)
        } catch (e) {}
        return e[r] = i, e
      }), {}) : n
    },
    isObject: uu,
    checkObject: gu,
    getType: au,
    limitParamType: function(e, t) {
      return !!["string", "number", "boolean"].includes(typeof t) || (cu(!1, 440610, {
        "{#1}": e
      }), !1)
    },
    assert: cu,
    generateUUID: vu,
    trimStr: hu,
    isWeb: _u,
    isXcxEnv: yu
  });
  var Su = {
    getCurDate: function(e) {
      return e ? wu(e) : wu()
    },
    dateFormat: wu
  };
  iu.extend({
    seDate: Su
  });
  var xu = "_event_",
    Eu = "_first_day_time",
    Ou = ["_appInstall", "_appStart", "_appPur", "_appImp"],
    Tu = "_log_count",
    ku = "_event_queue",
    Iu = "_log_event_queue",
    Au = "_log_count_send",
    Du = "_log_install_insert",
    Pu = "_log_install_send",
    Cu = "_setting_host",
    Ru = ["_web", "_mp", "_mp", "_mp"],
    ju = function() {
      return [iu.getCurEnvEventName("_appInstall"), "_mpInstall"]
    };
  iu.extend({
    STORAGE_INSTALL_SEND: Pu,
    STORAGE_IS_FIRST_DAY: Eu,
    STORAGE_EVENT_QUEUE: ku
  }), iu.extend({
    createStorageKey: function(e) {
      return "sesdk_config_" + e
    }
  });
  var $u = new(function(e) {
    function t() {
      var t;
      return (t = e.call(this) || this).settingHost = void 0, t.receiverSDKLogDomain = void 0, t.receiverSDKLogAppkey = void 0, t.receiverSDKLogTenantId = void 0, t
    }
    var n, r;
    return r = e, (n = t).prototype = Object.create(r.prototype), n.prototype.constructor = n, nu(n, r), t
  }((function() {
    this.isPrivate = !1, this.receiverDomain = void 0, this.ruleDomain = void 0, this.openidDomain = void 0, this.packageType = void 0
  })));
  $u.receiverDomain = "api-receiver.detailroi.com", $u.ruleDomain = "rule.detailroi.com", $u.settingHost = "rule.detailroi.com", $u.openidDomain = "api-receiver.detailroi.com", $u.packageType = 1, $u.receiverSDKLogDomain = "api-receiver.detailroi.com", $u.receiverSDKLogAppkey = "e3517aa324f39da3", $u.receiverSDKLogTenantId = "147e6f0c65160558";
  var Mu = {
    get: function(e, t, n) {
      return void 0 === t && (t = {}), void 0 === n && (n = {}), iu.requestHandle({
        url: e,
        method: "get",
        params: t
      }, n)
    },
    post: function(e, t, n) {
      return void 0 === t && (t = {}), void 0 === n && (n = {}), iu.requestHandle({
        url: e,
        method: "post",
        data: t
      }, n)
    }
  };
  iu.extend({
    HttpHelper: Mu
  });
  var Lu = {
    isInMultilinkTest: !1,
    isInApp: !1,
    appData: {
      outlayerData: {},
      properties: {}
    },
    externalReportData: {
      superProperties: {},
      appInstall: {},
      appStart: {},
      appEnd: {}
    },
    pluginProperties: {},
    reportData: {
      _package_type: $u.packageType,
      _tenant_id: "",
      _appkey: "",
      _source_type: "sdk",
      _event_name: "",
      _session_id: "",
      _type: "event",
      _event_id: "",
      _ts: 0,
      _ua: "",
      _distinct_id: "",
      _distinct_id_type: 1001,
      custom_properties: {},
      properties: {
        _platform: 0,
        _os_version: "",
        _screen_width: 0,
        _screen_height: 0,
        _device_model: "",
        _device_type: 0,
        _network_type: 1,
        _lib: 0,
        _lib_version: "1.3.3",
        _browser: "",
        _browser_version: "",
        _is_first_day: !1,
        _is_first_time: !1,
        _log_count: 0,
        _time_zone: function() {
          var e = (new Date).getTimezoneOffset();
          if ("number" == typeof e) return "UTC" + (e > 0 ? "-" : e < 0 ? "+" : "") + Math.abs(e / 60)
        }()
      }
    },
    isHasOpenId: !1,
    systemEnv: 0,
    debugModel: !1,
    logEnabled: !1,
    isSendSDKLog: !0,
    quickAppAllowToSendEvents: !0
  };

  function Nu(e) {
    if (gu(e)) {
      var t = "boolean" == typeof e.delete && e.delete;
      delete e.delete, Object.keys(e).forEach((function(n) {
        var r = Lu,
          i = n.split(".");
        i.length > 1 ? i.forEach((function(o, a) {
          a < i.length - 1 ? r = r[o] : t && r.hasOwnProperty(o) ? delete r[o] : r[o] = e[n]
        })) : t && r.hasOwnProperty(n) ? delete Lu[n] : Lu[n] = e[n]
      }))
    }
  }

  function Bu(e) {
    if (e) {
      if (e.indexOf(".") < 0) return Lu[e];
      var t = Lu,
        n = e.split("."),
        r = null;
      return n.forEach((function(e, i) {
        i < n.length - 1 ? t = t[e] : r = t[e]
      })), r
    }
  }
  iu.extend({
    setStateData: Nu,
    getStateData: Bu
  });
  var Uu = {
    intervalTimer: null,
    receiverSDKLogDomain: $u.receiverSDKLogDomain,
    settingTimeout: 60,
    settingInterval: 1800,
    settingPolingMinRange: 1800,
    settingPolingMaxRange: 86400,
    receiverTimeout: 60,
    receivertRetryTimes: 3,
    ruleTimeout: 60,
    ruleRetryTimes: 3,
    ruleInterval: 1800,
    rulePolingMinRange: 1800,
    rulePolingMaxRange: 86400,
    multilinkTimeout: 60,
    multilinkRetryTimes: 3,
    maskTimeoutCloseTime: .5,
    minMaskTimeoutCloseTime: .2,
    multilinkJumpWaitSendEvent: .3,
    openIdTimeout: 60,
    openIdRetryTimes: 3,
    eventPollingInterval: 10,
    eventPollingMaxCount: 50,
    attDataInterval: 3,
    attRetryLimit: 3,
    distinctWaitTime: 15,
    tencentAttDataInterval: 2,
    tencentAttRetryLimit: 2
  };
  var Vu = [{
    key: "settingTimeout",
    skey: "a"
  }, {
    key: "receiverTimeout",
    skey: "c"
  }, {
    key: "receivertRetryTimes",
    skey: "d",
    zero: !0
  }, {
    key: "ruleTimeout",
    skey: "e"
  }, {
    key: "ruleRetryTimes",
    skey: "f",
    zero: !0
  }, {
    key: "multilinkTimeout",
    skey: "g"
  }, {
    key: "multilinkRetryTimes",
    skey: "h",
    zero: !0
  }, {
    key: "maskTimeoutCloseTime",
    skey: "i"
  }, {
    key: "minMaskTimeoutCloseTime",
    skey: "j"
  }, {
    key: "multilinkJumpWaitSendEvent",
    skey: "k"
  }, {
    key: "openIdTimeout",
    skey: "l"
  }, {
    key: "openIdRetryTimes",
    skey: "m",
    zero: !0
  }, {
    key: "eventPollingInterval",
    skey: "n"
  }, {
    key: "eventPollingMaxCount",
    skey: "o"
  }, {
    key: "settingInterval",
    skey: "p",
    condition: !0
  }, {
    key: "ruleInterval",
    skey: "q",
    condition: !0
  }, {
    key: "attDataInterval",
    skey: "r"
  }, {
    key: "attRetryLimit",
    skey: "s"
  }, {
    key: "distinctWaitTime",
    skey: "t"
  }, {
    key: "tencentAttDataInterval",
    skey: "tr"
  }, {
    key: "tencentAttRetryLimit",
    skey: "ts"
  }];

  function Fu(e, t, n) {
    void 0 === n && (n = !1);
    var r = n ? t >= 0 : t > 0;
    "number" === au(t) && r && (Uu[e] = t)
  }

  function Wu() {
    Uu.isSass && Mu.post("//" + $u.settingHost + "/rule/config/global/info", {
      _appKey: Bu("reportData._appkey"),
      _distinct_id: Bu("reportData._distinct_id")
    }, {
      timeout: 1e3 * Uu.settingTimeout
    }).then((function(e) {
      if (0 === (null == e ? void 0 : e.code)) {
        var t = (null == e ? void 0 : e.data) || {},
          n = t.receiverSDKLogDomain,
          r = t.settingPolingMinRange,
          i = t.settingPolingMaxRange,
          o = t.settingInterval,
          a = t.receiverDomain,
          u = t.ruleDomain,
          s = t.rulePolingMinRange,
          c = t.rulePolingMaxRange,
          f = t.ruleInterval;
        Vu.filter((function(e) {
          return !e.condition
        })).forEach((function(e) {
          return Fu(e.key, t[e.key], e.zero)
        })), n && (Uu.receiverSDKLogDomain = Ku(n)), "number" === au(r) && "number" === au(i) && r < i && (r > 0 && (Uu.settingPolingMinRange = r), i > 0 && (Uu.settingPolingMaxRange = i)), "number" === au(o) && (o < Uu.settingPolingMinRange ? o = Uu.settingPolingMinRange : o > Uu.settingPolingMaxRange && (o = Uu.settingPolingMaxRange), Uu.settingInterval = o), a && (Uu.receiverDomain = Ku(a)), u && (Uu.ruleDomain = Ku(u)), "number" === au(s) && "number" === au(c) && s < c && (s > 0 && (Uu.rulePolingMinRange = s), c > 0 && (Uu.rulePolingMaxRange = c)), "number" === au(f) && (f < Uu.rulePolingMinRange ? f = Uu.rulePolingMinRange : f > Uu.rulePolingMaxRange && (f = Uu.rulePolingMaxRange), Uu.ruleInterval = f), l = Vu.reduce((function(e, t) {
          return e[t.skey] = Uu[t.key], e
        }), {}), iu.Storage.setItem(Cu, Object.assign({
          rcdm: Uu.receiverDomain,
          rdm: Uu.ruleDomain,
          oidm: Uu.openIdDomain
        }, l))
      }
      var l;
      Hu()
    })).catch((function() {
      Hu()
    }))
  }

  function Hu() {
    clearTimeout(Uu.intervalTimer), Uu.intervalTimer = setTimeout((function() {
      return Wu()
    }), 1e3 * Uu.settingInterval)
  }

  function Ku(e) {
    return e.replace(/^\s+|\s+$/g, "").replace(/^(http:\/\/|https:\/\/)/g, "").replace(/\/+$/g, "")
  }

  function qu(e) {
    if (void 0 === e && (e = !1), !e && Uu.receiverApi) return Uu.receiverApi;
    var t = "//" + (e ? Uu.receiverSDKLogDomain : Uu.receiverDomain) + "/datareceiver/receive",
      n = iu.isKS ? t + "/v3/debugObjApi" : t + "/v1/debugApi",
      r = iu.isKS ? t + "/v3/objApi" : t + "/v1/api";
    return Bu("debugModel") && !e ? n : r
  }

  function zu(e) {
    Bu("isInMultilinkTest") ? ou.$on("multilinkTestResponse", (function() {
      "function" == typeof e && e()
    })) : "function" == typeof e && e()
  }
  iu.extend({
    settingData: Uu
  }), iu.extend({
    waitToSendEvent: zu
  });
  var Qu, Yu, Gu = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
    Xu = (Qu = function(e) {
      ! function(t) {
        function n(e, t) {
          var n = (65535 & e) + (65535 & t);
          return (e >> 16) + (t >> 16) + (n >> 16) << 16 | 65535 & n
        }

        function r(e, t, r, i, o, a) {
          return n((a = n(n(t, e), n(i, a))) << o | a >>> 32 - o, r)
        }

        function i(e, t, n, i, o, a, u) {
          return r(t & n | ~t & i, e, t, o, a, u)
        }

        function o(e, t, n, i, o, a, u) {
          return r(t & i | n & ~i, e, t, o, a, u)
        }

        function a(e, t, n, i, o, a, u) {
          return r(t ^ n ^ i, e, t, o, a, u)
        }

        function u(e, t, n, i, o, a, u) {
          return r(n ^ (t | ~i), e, t, o, a, u)
        }

        function s(e, t) {
          var r, s, c, f;
          e[t >> 5] |= 128 << t % 32, e[14 + (t + 64 >>> 9 << 4)] = t;
          for (var l = 1732584193, p = -271733879, d = -1732584194, g = 271733878, v = 0; v < e.length; v += 16) l = i(r = l, s = p, c = d, f = g, e[v], 7, -680876936), g = i(g, l, p, d, e[v + 1], 12, -389564586), d = i(d, g, l, p, e[v + 2], 17, 606105819), p = i(p, d, g, l, e[v + 3], 22, -1044525330), l = i(l, p, d, g, e[v + 4], 7, -176418897), g = i(g, l, p, d, e[v + 5], 12, 1200080426), d = i(d, g, l, p, e[v + 6], 17, -1473231341), p = i(p, d, g, l, e[v + 7], 22, -45705983), l = i(l, p, d, g, e[v + 8], 7, 1770035416), g = i(g, l, p, d, e[v + 9], 12, -1958414417), d = i(d, g, l, p, e[v + 10], 17, -42063), p = i(p, d, g, l, e[v + 11], 22, -1990404162), l = i(l, p, d, g, e[v + 12], 7, 1804603682), g = i(g, l, p, d, e[v + 13], 12, -40341101), d = i(d, g, l, p, e[v + 14], 17, -1502002290), l = o(l, p = i(p, d, g, l, e[v + 15], 22, 1236535329), d, g, e[v + 1], 5, -165796510), g = o(g, l, p, d, e[v + 6], 9, -1069501632), d = o(d, g, l, p, e[v + 11], 14, 643717713), p = o(p, d, g, l, e[v], 20, -373897302), l = o(l, p, d, g, e[v + 5], 5, -701558691), g = o(g, l, p, d, e[v + 10], 9, 38016083), d = o(d, g, l, p, e[v + 15], 14, -660478335), p = o(p, d, g, l, e[v + 4], 20, -405537848), l = o(l, p, d, g, e[v + 9], 5, 568446438), g = o(g, l, p, d, e[v + 14], 9, -1019803690), d = o(d, g, l, p, e[v + 3], 14, -187363961), p = o(p, d, g, l, e[v + 8], 20, 1163531501), l = o(l, p, d, g, e[v + 13], 5, -1444681467), g = o(g, l, p, d, e[v + 2], 9, -51403784), d = o(d, g, l, p, e[v + 7], 14, 1735328473), l = a(l, p = o(p, d, g, l, e[v + 12], 20, -1926607734), d, g, e[v + 5], 4, -378558), g = a(g, l, p, d, e[v + 8], 11, -2022574463), d = a(d, g, l, p, e[v + 11], 16, 1839030562), p = a(p, d, g, l, e[v + 14], 23, -35309556), l = a(l, p, d, g, e[v + 1], 4, -1530992060), g = a(g, l, p, d, e[v + 4], 11, 1272893353), d = a(d, g, l, p, e[v + 7], 16, -155497632), p = a(p, d, g, l, e[v + 10], 23, -1094730640), l = a(l, p, d, g, e[v + 13], 4, 681279174), g = a(g, l, p, d, e[v], 11, -358537222), d = a(d, g, l, p, e[v + 3], 16, -722521979), p = a(p, d, g, l, e[v + 6], 23, 76029189), l = a(l, p, d, g, e[v + 9], 4, -640364487), g = a(g, l, p, d, e[v + 12], 11, -421815835), d = a(d, g, l, p, e[v + 15], 16, 530742520), l = u(l, p = a(p, d, g, l, e[v + 2], 23, -995338651), d, g, e[v], 6, -198630844), g = u(g, l, p, d, e[v + 7], 10, 1126891415), d = u(d, g, l, p, e[v + 14], 15, -1416354905), p = u(p, d, g, l, e[v + 5], 21, -57434055), l = u(l, p, d, g, e[v + 12], 6, 1700485571), g = u(g, l, p, d, e[v + 3], 10, -1894986606), d = u(d, g, l, p, e[v + 10], 15, -1051523), p = u(p, d, g, l, e[v + 1], 21, -2054922799), l = u(l, p, d, g, e[v + 8], 6, 1873313359), g = u(g, l, p, d, e[v + 15], 10, -30611744), d = u(d, g, l, p, e[v + 6], 15, -1560198380), p = u(p, d, g, l, e[v + 13], 21, 1309151649), l = u(l, p, d, g, e[v + 4], 6, -145523070), g = u(g, l, p, d, e[v + 11], 10, -1120210379), d = u(d, g, l, p, e[v + 2], 15, 718787259), p = u(p, d, g, l, e[v + 9], 21, -343485551), l = n(l, r), p = n(p, s), d = n(d, c), g = n(g, f);
          return [l, p, d, g]
        }

        function c(e) {
          for (var t = "", n = 32 * e.length, r = 0; r < n; r += 8) t += String.fromCharCode(e[r >> 5] >>> r % 32 & 255);
          return t
        }

        function f(e) {
          var t = [];
          for (t[(e.length >> 2) - 1] = void 0, r = 0; r < t.length; r += 1) t[r] = 0;
          for (var n = 8 * e.length, r = 0; r < n; r += 8) t[r >> 5] |= (255 & e.charCodeAt(r / 8)) << r % 32;
          return t
        }

        function l(e) {
          for (var t, n = "0123456789abcdef", r = "", i = 0; i < e.length; i += 1) t = e.charCodeAt(i), r += n.charAt(t >>> 4 & 15) + n.charAt(15 & t);
          return r
        }

        function p(e) {
          return unescape(encodeURIComponent(e))
        }

        function d(e) {
          return c(s(f(e = p(e)), 8 * e.length))
        }

        function g(e, t) {
          return function(e, t) {
            var n, r = f(e),
              i = [],
              o = [];
            for (i[15] = o[15] = void 0, 16 < r.length && (r = s(r, 8 * e.length)), n = 0; n < 16; n += 1) i[n] = 909522486 ^ r[n], o[n] = 1549556828 ^ r[n];
            return t = s(i.concat(f(t)), 512 + 8 * t.length), c(s(o.concat(t), 640))
          }(p(e), p(t))
        }

        function v(e, t, n) {
          return t ? n ? g(t, e) : l(g(t, e)) : n ? d(e) : l(d(e))
        }
        e.exports ? e.exports = v : t.md5 = v
      }(Gu)
    }, Qu(Yu = {
      exports: {}
    }), Yu.exports),
    Ju = [115, 111, 108, 97, 114, 101, 110, 103, 105, 110, 101, 50, 48, 50, 51].map((function(e) {
      return String.fromCharCode(e)
    })).join("");

  function Zu(e, t) {
    return Xu(e, t)
  }

  function es(e, t) {
    return t.sort().filter((function(t) {
      return e[t] || 0 === e[t]
    })).map((function(t) {
      return t + "=" + e[t]
    })).join("&")
  }

  function ts(e) {
    return Zu(es(e, ["_appkey", "_account_id", "_distinct_id", "_event_id", "_event_name", "_session_id", "_tenant_id", "_ts", "_visitor_id"]), Ju)
  }

  function ns(e) {
    return e.reduce((function(e, t) {
      return e[t[0]] = {
        keyName: t[1],
        type: t[2],
        isRequired: t[3]
      }, e
    }), {})
  }
  iu.extend({
    createSignData: es,
    getHMACMD5Value: Zu,
    getMD5Value: function(e) {
      return Xu(Ju + e)
    }
  });
  var rs = ns([
      ["adNetworkPlatform", "_ad_platform", "string", !0],
      ["adType", "_ad_type", "int", !0],
      ["adNetworkAppID", "_ad_appid", "string", !1],
      ["adId", "_ad_id", "string", !0],
      ["mediationPlatform", "_mediation_platform", "string", !0],
      ["ecpm", "_ad_ecpm", "number", !0],
      ["currency", "_currency_type", "string", !0],
      ["rendered", "_is_rendered", "boolean", !0]
    ]),
    is = ns([
      ["orderId", "_order_id", "string", !0],
      ["payAmount", "_pay_amount", "number", !0],
      ["currencyType", "_currency_type", "string", !0],
      ["payType", "_pay_type", "string", !0],
      ["productID", "_product_id", "string", !0],
      ["productName", "_product_name", "string", !0],
      ["productCount", "_product_num", "number", !0],
      ["payStatus", "_pay_status", "number", !0],
      ["failReason", "_fail_reason", "string", !1]
    ]),
    os = ns([
      ["adNetwork", "_adnetwork", "string", !0],
      ["subChannel", "_sub_channel", "string", !1],
      ["adAccountID", "_adaccount_id", "string", !1],
      ["adAccountName", "_adaccount_name", "string", !1],
      ["adCampaignID", "_adcampaign_id", "string", !1],
      ["adCampaignName", "_adcampaign_name", "string", !1],
      ["adOfferID", "_adoffer_id", "string", !1],
      ["adOfferName", "_adoffer_name", "string", !1],
      ["adCreativeID", "_adcreative_id", "string", !1],
      ["adCreativeName", "_adcreative_name", "string", !1],
      ["attributionPlatform", "_attribution_platform", "string", !0]
    ]),
    as = tu({}, rs, is, ns([
      ["status", "_status", "string", !1],
      ["regType", "_reg_type", "string", !0],
      ["registerStatus", "_status", "string", !0],
      ["loginType", "_login_type", "string", !0],
      ["loginStatus", "_status", "string", !0],
      ["backFlowDay", "_back_flow_day", "number", !0],
      ["addToWishlistType", "_add_to_wishlist_type", "string", !0],
      ["mpShareTarget", "_mp_share_target", "string", !0],
      ["mpRoleName", "_mp_role_name", "string", !0],
      ["beforeUpgrade", "_before_upgrade", "number", !0],
      ["afterUpgrade", "_after_upgrade", "number", !0]
    ]), os);

  function us(e, t) {
    var n = Object.create(null);
    "object" === au(t.customProperties) && (n = t.customProperties);
    var r = {};
    return e.forEach((function(e) {
      r[as[e].keyName] = t[e]
    })), {
      properties: r,
      customProperties: n
    }
  }
  var ss = {};

  function cs(e) {
    var t = Su.getCurDate() + "_" + e;
    iu.Storage.setItem(Tu, t)
  }

  function fs(e) {
    try {
      e = ["number", "boolean", "undefined", "null", "symbol", "bigInt", "function", "date", "regExp"].includes(au(e)) ? String(e) : ["object", "array"].includes(au(e)) ? JSON.stringify(e) : String(e)
    } catch (t) {
      e = String(e)
    }
    return e
  }

  function ls(e, t) {
    var n = 1024e3;
    return "number" === au(t) && (n = t), fs(e).length >= n
  }

  function ps(e, t) {
    if (ls(e, 1024e3)) {
      var n, r = e.pop();
      ju().includes(r.eventName) && 1 === (null == (n = r.params) || null == (n = n[0]) ? void 0 : n._event_type) ? e.splice(1, 0, r) : t.push(r), ps(e, t)
    }
    return e
  }

  function ds(e) {
    var t, n, r, i = (n = null == (t = iu.Storage.getItem(Tu)) ? void 0 : t.split("_")[0], r = Su.getCurDate(), null === t || +n != +r ? 0 : Number(t.split("_")[1]) + 1);
    return e[0].properties._log_count = i, i
  }

  function gs(e, t, n, r) {
    if (void 0 === t && (t = !1), void 0 === n && (n = 0), void 0 === r && (r = !1), t || !ju().includes(e) || 1 !== n || !r) {
      var i = "" + xu + e;
      iu.Storage.setItem(i, e)
    }
  }

  function vs(e, t, n) {
    var r, i;
    void 0 === e && (e = ""), void 0 === n && (n = !0), n && (i = ds(t));
    var o = {
        eventName: e,
        params: t,
        status: "toSubmit"
      },
      a = iu.Storage.getItem(ku, !0, []);
    a.unshift(o);
    var u = [];
    ps(a, u), u.length && iu.trackLogEvent({
      state: 2,
      message: "Events deleted when local storage is low",
      event_name: u.map((function(e) {
        return e.eventName
      })).join(","),
      log_count: u.map((function(e) {
        var t;
        return null == (t = e.params) || null == (t = t[0]) || null == (t = t.properties) ? void 0 : t._log_count
      })).join(",")
    });
    var s = !1;
    iu.Storage.setItem(ku, a, (function() {
      s = !0
    }));
    var c, f = null == (r = t[0]) ? void 0 : r._event_type;
    return ju().includes(e) && 1 === f && (iu.Storage.setItem(Du, 1), iu.trackLogEvent({
      state: s ? 201 : 101,
      is_success: !s,
      message: e + " store local",
      event_name: e,
      log_count: null == (c = t[0]) ? void 0 : c.properties._log_count
    })), e && gs(e, !1, f, s), n && cs(i), s
  }

  function hs(e) {
    var t = Number(mu()),
      n = Ru[t];
    return Bu("isInApp") ? e : e.replace(/^_app/, n)
  }

  function ms(e) {
    if (void 0 === e && (e = {}), Uu.isSass && Bu("isSendSDKLog") && (!Bu("debugModel") || [202, 6, 101, 201].includes(e.state))) {
      iu.isXcxEnv() && (e.env_version = null == iu.getEnvVersion ? void 0 : iu.getEnvVersion());
      var t = Bu("reportData"),
        n = [tu({}, t, {
          _ts: Date.now(),
          _event_id: vu(),
          _appkey: $u.receiverSDKLogAppkey,
          _tenant_id: $u.receiverSDKLogTenantId,
          _type: "event",
          _event_name: "sesdk_recordLog",
          _event_type: -1,
          properties: tu({}, t.properties),
          custom_properties: tu({
            user_appkey: t._appkey,
            user_tenantId: t._tenant_id,
            user_debugModel: Bu("debugModel"),
            user_domain: Uu.receiverDomain,
            isInApp: Bu("isInApp"),
            installInsert: "1" === iu.Storage.getItem(Du),
            installSend: "1" === iu.Storage.getItem(Pu)
          }, e)
        })];
      n[0].properties._si = ts(n[0]);
      var r = iu.Storage.getItem(Iu, !0, []);
      r.length && (n = n.concat(r), iu.Storage.deleteItem(Iu)), ys(n)
    }
  }

  function ys(e, t) {
    void 0 === t && (t = Uu.receivertRetryTimes);
    var n = iu.isKS ? {
      list: e
    } : e;
    Mu.post(qu(!0), n, {
      timeout: 1e3 * Uu.receiverTimeout
    }).then((function(n) {
      void 0 === n.status && _s(e, t)
    })).catch((function(n) {
      _s(e, t)
    }))
  }

  function _s(e, t) {
    t > 0 ? ys(e, --t) : (e.length > 99 && (e = e.slice(0, 99)), iu.Storage.setItem(Iu, e, null, !0))
  }

  function bs(e, t) {
    void 0 === t && (t = !1);
    var n = iu.Storage.getItem(Au, !0, {}),
      r = Su.getCurDate(),
      i = Object.keys(n).filter((function(e) {
        return e !== r
      }));
    i.length && i.forEach((function(e) {
      ms({
        message: "non-same-day _log_count",
        log_date: e,
        log_count_list: n[e]
      }), delete n[e]
    })), Array.isArray(e) && (e = e.sort((function(e, t) {
      return e - t
    })), n[r] || (n[r] = []), e.length && n[r].push(e.length > 1 ? e.join(",") : e[0]), n[r].length && ((n[r].reduce((function(e, t) {
      return e + String(t).split(",").length
    }), 0) >= 100 || t) && (ms({
      message: "same-day _log_count",
      log_date: r,
      log_count_list: n[r]
    }), t || delete n[r]), iu.Storage.setItem(Au, n)))
  }

  function ws() {
    bs(), Ss([6e4, 3e5, 18e5], 0)
  }

  function Ss(e, t) {
    t > 2 || setTimeout((function() {
      bs([], !0), Ss(e, t + 1)
    }), e[t])
  }

  function xs(e) {
    return "function" == typeof iu.sanitizeReportParams && iu.sanitizeReportParams(e) || e
  }

  function Es(e, t, n, r) {
    void 0 === n && (n = {}), void 0 === r && (r = {}), iu.NATIVE.ready((function() {
      try {
        du("trackEvent called , waitToDealSend . ");
        var i = hs(e);
        ! function(e, t, n) {
          if (Bu("debugModel")) return Nu({
            "reportData.properties._is_first_day": !0,
            "reportData.properties._is_first_time": !0
          });
          var r = Su.getCurDate(),
            i = iu.Storage.getItem(Eu),
            o = r === Su.getCurDate(+i);
          if (Ou.includes(t) && 4 !== n && i > 0) {
            var a = i - i % 36e5,
              u = +new Date;
            o = u >= a - 864e5 && u <= a + 9e7
          }
          Nu({
            "reportData.properties._is_first_day": o
          });
          var s = "" + xu + e;
          Nu({
            "reportData.properties._is_first_time": null === iu.Storage.getItem(s)
          })
        }(i, e, r._event_type), du("trackEvent called , getStateData . ");
        var o = Bu("reportData"),
          a = Bu("externalReportData"),
          u = a[e.replace(/_/, "")] || {},
          s = n.isSendByBeacon;
        delete n.isSendByBeacon;
        var c = [tu({}, o, r, {
          _ts: Date.now(),
          _event_id: vu(),
          _type: "event",
          _event_name: i,
          _event_type: r._event_type || 3,
          properties: tu({}, o.properties, t),
          custom_properties: tu({}, o.custom_properties, a.superProperties, n, u)
        })];
        xs(c);
        var f = _u() && s;
        if (f && (cs(ds(c)), iu.sendBeacon({
            url: qu(),
            data: Ts(c)
          })), _u() && Bu("debugModel")) return gs(i, !0), Ds(Ts(c, !1));
        var l = [1, 2, 3].includes(mu()) && Bu("debugModel");
        if (vs(i, c, -1 !== r._event_type && !l && !f) || Bu("isInMultilinkTest")) return c[0].properties._si = ts(c[0]), ks(qu(), Ts(c));
        Os()
      } catch (e) {
        du("trackEvent exception", JSON.stringify(e)), ms({
          state: 999,
          message: "report errors",
          error_message: JSON.stringify(e)
        })
      }
    }))
  }

  function Os() {
    var e = iu.Storage.getItem(ku, !0, []);
    if (0 !== e.length)
      if (du("postEvent called . ", ""), !bu() || Bu("quickAppAllowToSendEvents"))
        if (!1 !== function(e) {
            if (yu() && !Bu("isHasOpenId")) return cu(!1, 440125), du("isCanPostEvent isHasOpenId false. "), !1;
            var t = e.find((function(e) {
              return "submitting" === e.status
            }));
            return void 0 !== t ? (du("isCanPostEvent isHasSubmitting", "eventItem", t), !1) : (du("isCanPostEvent check success"), !0)
          }(e)) {
          var t = e.splice(0, 100),
            n = [];
          du("postEvent combinedEventItems called. ", "");
          var r = t.map((function(e) {
            e.status = "submitting", n.push(e.params[0]._event_id);
            var t = e.params[0];
            return (iu.isXcxEnv() || bu() || 3 === mu()) && (null == iu.setXcxEventData || iu.setXcxEventData(t)), t._visitor_id = Bu("reportData._visitor_id"), "userset" !== t._type && (t.properties._group_id_list = Bu("reportData.properties._group_id_list"), t.properties._experiment_group_id_list = Bu("reportData.properties._experiment_group_id_list"), t.properties._combination_id = Bu("reportData.properties._combination_id")), t.properties._si = ts(t), t
          }));
          xs(r), e.unshift.apply(e, t), iu.Storage.setItem(ku, e), du("postEvent postEventRequest called. "), ks(qu(), Ts(r))
        } else du("postEvent isCanPostEvent is false . ");
    else du("postEvent quickAppAllowToSendEvents . ")
  }

  function Ts(e, t) {
    void 0 === t && (t = !0);
    var n = Bu("isInApp"),
      r = Bu("appData.outlayerData"),
      i = Bu("appData.properties");
    return n && e.length ? e.map((function(e) {
      if ("userset" !== e._type) return e.properties._primitive_attribute = JSON.stringify(e), (e = Object.assign(e, r)).properties = Object.assign(e.properties, i), t && (e.properties._si = ts(e)), e
    })) : e
  }

  function ks(e, t, n) {
    void 0 === n && (n = Uu.receivertRetryTimes), n === Uu.receivertRetryTimes && du("report data list", t);
    var r = iu.isKS ? {
      list: t
    } : t;
    du("postEventRequest start url: ", e), du("postEventRequest start data: ", t), Mu.post(e, r, {
      timeout: 1e3 * Uu.receiverTimeout
    }).then((function(r) {
      if (du("postEventRequest finished", r), void 0 !== r.status) {
        var i = t.findIndex((function(e) {
          return ju().includes(e._event_name)
        }));
        if (i > -1) {
          var o = t[i]._event_name,
            a = t[i].properties._log_count;
          iu.Storage.setItem(Pu, 1), iu.trackLogEvent({
            state: 202,
            is_success: !1,
            message: o + " report success",
            event_name: o,
            log_count: a
          }), ou.$emit("install_event_send")
        }
        bs(t.map((function(e) {
          return e.properties._log_count
        })));
        var u = iu.Storage.getItem(ku, !0, []),
          s = t.map((function(e) {
            return e._event_id
          })),
          c = u.filter((function(e) {
            return "toSubmit" === e.status
          })).filter((function(e) {
            return !s.includes(e.params[0]._event_id)
          }));
        if (iu.Storage.setItem(ku, c), Bu("isInMultilinkTest")) return;
        Os()
      } else Is(e, t, n, r.msg, r.status)
    })).catch((function(r) {
      Is(e, t, n, (null == r ? void 0 : r.message) || r, (null == r ? void 0 : r.errorCode) || "timeout")
    }))
  }

  function Is(e, t, n, r, i) {
    if (n > 0) ks(e, t, --n);
    else {
      var o = iu.Storage.getItem(ku, !0, []);
      o.forEach((function(e) {
        e.status = "toSubmit"
      })), iu.Storage.setItem(ku, o), ms({
        state: 3,
        code: i,
        message: "failed to report",
        error_message: r,
        event_name: null == t ? void 0 : t.map((function(e) {
          return e._event_name
        })).join(","),
        log_count: null == t ? void 0 : t.map((function(e) {
          var t;
          return null == (t = e.properties) ? void 0 : t._log_count
        })).join(",")
      })
    }
  }

  function As(e, t, n, r) {
    void 0 === r && (r = !0), ju().includes(e) && ms({
      state: 6,
      code: n,
      message: "debug _webInstall report",
      is_success: r,
      error_message: t,
      event_name: e
    })
  }

  function Ds(e, t) {
    var n;
    void 0 === t && (t = Uu.receivertRetryTimes);
    var r = null == (n = e[0]) ? void 0 : n._event_name;
    du("postDebugEvent start url: ", qu()), du("postDebugEvent start data: ", e), Mu.post(qu(), e, {
      timeout: 1e3 * Uu.receiverTimeout
    }).then((function(e) {
      du("postDebugEvent finished", e), As(r, e.msg, e.status)
    })).catch((function(n) {
      du("postDebugEvent exception", JSON.stringify(n)), t > 0 ? (t--, Ds(e, t)) : As(r, (null == n ? void 0 : n.message) || n, (null == n ? void 0 : n.errorCode) || "timeout", !1)
    }))
  }
  iu.extend({
    valueToStr: fs,
    getCurEnvEventName: hs,
    isValueExceedLimit: ls,
    filterCustomProperties: function(e) {
      var t = Object.create(null);
      if (!gu(e)) return t;
      var n = "",
        r = "",
        i = "",
        o = "";
      return function(e) {
        if ("object" !== au(e)) return [];
        var t = Object.keys(e);
        if ("function" !== au(Reflect.ownKeys)) return t;
        var n = Object.getOwnPropertyNames(e),
          r = Reflect.ownKeys(e),
          i = n.filter((function(e) {
            return !t.includes(e)
          }));
        return r.filter((function(e) {
          return !i.includes(e)
        }))
      }(e).forEach((function(a) {
        "string" !== au(a) && (n += String(a) + ", "), "string" !== au(a) || /^[a-z][a-z0-9_]*$/.test(a) || (r += String(a) + ", "), "string" === au(a) && a.length > 40 && (i += String(a) + ", "), ["number", "string", "boolean", "array"].includes(au(e[a])) || (o += String(a) + ", "), t[a] = e[a]
      })), n.length && cu(!1, 440605, {
        "{#1}": n.slice(0, n.length - 2)
      }), r.length && cu(!1, 440606, {
        "{#1}": r.slice(0, r.length - 2)
      }), i.length && cu(!1, 440607, {
        "{#1}": i.slice(0, i.length - 2)
      }), o.length && cu(!1, 440610, {
        "{#1}": o.slice(0, i.length - 2)
      }), t
    },
    getPredefineEventFormattedData: us
  }), iu.extend({
    trackLogEvent: ms
  });
  var Ps = void 0;

  function Cs(e) {
    void 0 === e && (e = Uu.eventPollingMaxCount), clearTimeout(Ps), Ps = setTimeout((function() {
      --e > 0 && (Os(), Cs(e))
    }), 1e3 * Uu.eventPollingInterval)
  }
  iu.extend({
    trackEvent: Es,
    postEvent: Os
  });
  var Rs = !1,
    js = !1,
    $s = !1;

  function Ms(e, t, n) {
    if (null != e && e.enable) {
      if ("function" != typeof(null == t ? void 0 : t.init) && n) return cu(!1, n);
      t.init(e)
    }
  }
  var Ls = {
      prevInit: function(e) {
        void 0 !== e && "" !== e && (js = !0, iu.Storage.setItem("_is_prev_init", 1))
      },
      init: function(e) {
        var t, n, r, i;
        if ("function" == typeof iu.normalizeInitConfig && (e = iu.normalizeInitConfig(e) || e), $s) {
          var o;
          null != (o = e.config) && o.logEnabled && pu("init", "SDK already initialized, skipping duplicate call")
        } else {
          if (!js && !iu.Storage.getItem("_is_prev_init")) return cu(!1, 440100);
          if (gu(e)) {
            if (null != (t = e.config) && t.logEnabled && pu("init", e), !e.appKey || !e.userId) return cu(!1, 440101);
            $s = !0;
            var a = (null == (n = e.config) ? void 0 : n.autoTrackConfig) || {},
              u = a.autoTrack,
              s = a.autoTrackPageClick;
            yu() && u && s && ou.$emit("xcx_proxy_click");
            var c = {};
            c._appkey = e.appKey, c._tenant_id = e.userId, Nu({
                "reportData._appkey": c._appkey
              }),
              function() {
                var e;
                Uu.isSass = !$u.isPrivate, e = iu.Storage.getItem(Cu, !0, {}), Uu.receiverDomain = Uu.isSass && e.rcdm || $u.receiverDomain, Uu.ruleDomain = Uu.isSass && e.rdm || $u.ruleDomain, Uu.openIdDomain = Uu.isSass && e.oidm || $u.openidDomain, Uu.isSass && Vu.forEach((function(t) {
                  Fu(t.key, e[t.skey], t.zero)
                }))
              }(), "function" == typeof iu.afterInitSetting && iu.afterInitSetting(e), yu() && (null == iu.somePrevInit || iu.somePrevInit(e), null == iu.getOpenId || iu.getOpenId(e));
            var f = !!_u() && (null == (r = e.config) ? void 0 : r.isInApp),
              l = e.config || {},
              p = l.debugModel,
              d = l.logEnabled,
              g = l.disableRecordLog,
              v = l.remoteConfig,
              h = l.multilinkTestConfig,
              m = l.getQuickQueryWaitTime,
              y = "number" === au(m) && m > 0;
            Nu({
              isInMultilinkTest: (null == h ? void 0 : h.enable) && (null == (i = iu.multilinkTest) ? void 0 : i.runtime),
              isInApp: !!f,
              debugModel: !!p,
              logEnabled: !!d,
              isSendSDKLog: !g,
              quickAppAllowToSendEvents: !y
            }), bu() ? (iu.allowToSendEvents(y, m), iu.sdkInitData().then((function(e) {
              return _(e)
            }))) : "promise" === au(iu.sdkInitData) ? iu.sdkInitData.then((function(e) {
              return _(e)
            })) : Promise.resolve(iu.sdkInitData).then((function(e) {
              return _(e)
            }))
          }
        }

        function _(t) {
          var n = Object.assign(t, c);
          iu.init({
            reportData: n
          }), f && "function" == typeof iu.initNativeApp && iu.initNativeApp(), yu() ? ou.$on("ready_to_create_distinct", (function() {
            Ms(v, iu.abtest, 440107), b(), "function" == typeof iu.shouldSkipStartSetting && iu.shouldSkipStartSetting(e) || Wu()
          })) : (Ms(v, iu.abtest, 440107), b(), "function" == typeof iu.shouldSkipStartSetting && iu.shouldSkipStartSetting(e) || Wu()), ws(), _u() && Ms(h, iu.multilinkTest), Cs()
        }

        function b() {
          Rs = e, ou.$emit("isReady", e)
        }
      },
      ready: function(e) {
        if ("function" == typeof e) return Rs ? e.call(this, Rs) : void ou.$on("isReady", (function(t) {
          return e(t)
        }))
      },
      use: function(e) {
        if ("function" != typeof(null == e ? void 0 : e.init)) return cu(!1, 440109);
        if (e.env !== mu()) return cu(!1, 440126);
        var t = Bu("reportData.properties._lib_version");
        if (e.version !== t) return cu(!1, 440127, {
          "{#1}": e.version,
          "{#2}": t
        });
        e.init(iu)
      }
    },
    Ns = {
      login: function(e) {
        du("login", e), Nu({
          "reportData._account_id": e
        }), iu.Storage.setItem("_account_id", e)
      },
      getAccountId: function() {
        var e = Bu("reportData");
        return null == e ? void 0 : e._account_id
      },
      logout: function() {
        Nu({
          "reportData._account_id": ""
        }), iu.Storage.deleteItem("_account_id")
      }
    },
    Bs = {
      setVisitorId: function(e) {
        du("setVisitorId", e), Nu({
          "reportData._visitor_id": e
        }), iu.Storage.setItem("_visitor_id", e)
      },
      getVisitorId: function() {
        var e = Bu("reportData");
        return null == e ? void 0 : e._visitor_id
      }
    };

  function Us(e, t, n) {
    if (void 0 === n && (n = !1), !e || !hu(e)) return cu(!1, 440106);
    var r, i = Bu("externalReportData.superProperties");
    Nu("all" === e ? {
      "externalReportData.superProperties": Object.assign(i, t)
    } : ((r = {
      delete: n
    })["externalReportData.superProperties." + e] = t, r));
    var o = iu.Storage.getItem("superProperties", !0);
    "all" === e ? iu.Storage.setItem("superProperties", Object.assign(o, t)) : (delete o[e], iu.Storage.setItem("superProperties", o))
  }
  var Vs = {
      setSuperProperties: function(e) {
        du("setSuperProperties", e), gu(e) && Us("all", e)
      },
      unsetSuperProperty: function(e) {
        du("unsetSuperProperty", e), Us(e, "", !0)
      },
      clearSuperProperties: function() {
        Nu({
          "externalReportData.superProperties": {}
        }), iu.Storage.deleteItem("superProperties")
      }
    },
    Fs = ["appInstall", "appStart", "appEnd", "all"];

  function Ws(e, t) {
    var n = Bu("externalReportData");
    if (e === Fs[Fs.length - 1]) Fs.slice(0, Fs.length - 1).forEach((function(e) {
      var r, i = null === t ? {} : Object.assign(n[e], t);
      Nu(((r = {})["externalReportData." + e] = i, r))
    }));
    else {
      var r, i = null === t ? {} : Object.assign(n[e], t);
      Nu(((r = {})["externalReportData." + e] = i, r))
    }
  }
  var Hs = {
    setPresetEvent: function(e, t) {
      var n;
      du("setPresetEvent", e, t);
      var r = Number(mu()),
        i = Ru[r].replace("_", "");
      if (e = null == (n = e) || null == (n = n.replace(/(mp|web)Install/, Fs[0])) ? void 0 : n.replace(/(mp|web)Start/, Fs[1]), _u() && Fs.includes("appEnd") && Fs.splice(2, 1), !Fs.includes(e)) return cu(!1, 440122, {
        "{#1}": Fs.map((function(e) {
          return e.replace("app", i)
        })).slice(0, Fs.length - 1).join(",")
      });
      t ? gu(t) && Ws(e, t) : Ws(e, null)
    }
  };

  function Ks(e, t) {
    void 0 === t && (t = !0), t && du("eventStart", e), ss[e + (t ? 4 : 1)] = Date.now()
  }

  function qs(e, t, n) {
    if (void 0 === t && (t = {}), void 0 === n && (n = !0), n && du("eventFinish", e, t), gu(t)) {
      var r = n ? 4 : 1,
        i = e + r;
      if (void 0 === ss[i]) return cu(!1, 440604);
      var o = ss[i];
      Es(e, {
        _duration: Date.now() - o
      }, t, {
        _event_type: r
      })
    }
  }
  var zs = {
      eventStart: Ks,
      eventFinish: qs
    },
    Qs = !1;

  function Ys() {
    qs("_appEnd", Bu("externalReportData").appEnd, !1)
  }

  function Gs(e, t) {
    void 0 === t && (t = {}), du(e, t), iu.NATIVE.ready((function() {
      var n = [tu({}, Bu("reportData"), {
        _ts: Date.now(),
        _type: "userset",
        _userset_type: e,
        properties: {},
        custom_properties: t || {}
      })];
      if (function(e) {
          "function" == typeof iu.sanitizeReportParams && iu.sanitizeReportParams(e)
        }(n), _u() && Bu("debugModel")) return Ds(n);
      vs("", n), Os()
    }))
  }
  iu.extend({
    trackAppInstall: function() {
      if (!Qs) {
        var e = hs("_appInstall"),
          t = "" + xu + e;
        iu.Storage.getItem(t) || (Qs = !0, Es("_appInstall", {}, Bu("externalReportData").appInstall, {
          _event_type: 1
        }))
      }
    },
    trackAppStart: function(e) {
      void 0 === e && (e = {}), Ks("_appEnd", !1), Es("_appStart", e, Bu("externalReportData").appStart, {
        _event_type: 1
      })
    },
    trackAppEnd: Ys
  });
  var Xs = ["userDeleteByAccountId", "userDeleteByVisitorId"],
    Js = tu({}, Ls, Ns, Bs, Vs, Hs, {
      trackAppEnd: Ys
    }, zs, {
      track: function(e, t) {
        void 0 === t && (t = {}), du("track", e, t), gu(t) && zu((function() {
          Es(e, {}, t, {
            _event_type: 4
          })
        }))
      }
    }, {
      trackAdImpression: function(e) {
        du("trackAdImpression", e);
        var t = us(["adNetworkPlatform", "adType", "adNetworkAppID", "adId", "mediationPlatform", "ecpm", "currency", "rendered"], e);
        Es("_appImp", t.properties, t.customProperties)
      },
      trackAdClick: function(e) {
        du("trackAdClick", e);
        var t = us(["adNetworkPlatform", "mediationPlatform", "adType", "adId"], e);
        Es("_appClick", t.properties, t.customProperties)
      },
      trackIAP: function(e) {
        du("trackIAP", e);
        var t = us(["orderId", "payAmount", "currencyType", "payType", "productID", "productName", "productCount", "payStatus", "failReason"], e),
          n = t.properties,
          r = t.customProperties;
        "function" == typeof iu.checkTencentEvents ? iu.checkTencentEvents(e, n, "_mpPur").then((function(e) {
          Es("_appPur", n, r)
        })) : Es("_appPur", n, r)
      },
      trackAppAttr: function(e) {
        du("trackAppAttr", e);
        var t = us(["adNetwork", "subChannel", "adAccountID", "adAccountName", "adCampaignID", "adCampaignName", "adOfferID", "adOfferName", "adCreativeID", "adCreativeName", "attributionPlatform"], e);
        Es("_appAttr", t.properties, t.customProperties)
      },
      trackOrder: function(e) {
        du("trackOrder", e);
        var t = us(["orderId", "payAmount", "currencyType", "payType", "status"], e);
        Es("_appOrder", t.properties, t.customProperties)
      },
      trackRegister: function(e) {
        du("trackRegister", e);
        var t = us(["regType", "registerStatus"], e),
          n = t.properties,
          r = t.customProperties;
        "function" == typeof iu.checkTencentEvents ? iu.checkTencentEvents(e, n, "_mpReg").then((function(e) {
          Es("_appReg", n, r)
        })) : Es("_appReg", n, r)
      },
      trackLogin: function(e) {
        du("trackLogin", e);
        var t = us(["loginType", "loginStatus"], e);
        Es("_appLogin", t.properties, t.customProperties)
      }
    }, {
      userInit: function(e) {
        Gs("userInit", e)
      },
      userUpdate: function(e) {
        Gs("userUpdate", e)
      },
      userAdd: function(e) {
        Gs("userAdd", e)
      },
      userUnset: function(e) {
        var t = {};
        Array.isArray(e) && e.forEach((function(e) {
          t[e] = ""
        })), Gs("userUnset", t)
      },
      userAppend: function(e) {
        Gs("userAppend", e)
      },
      userDelete: function(e) {
        if (!Xs.includes(e)) return cu(!1, 440117, {
          "{#1}": Xs.join(" or ")
        });
        Gs(e)
      }
    }, {
      setChannel: function(e) {
        du("setChannel", e), Nu({
          "reportData.properties._channel": e
        })
      },
      setReferrerTitle: function(e) {
        du("setReferrerTitle", e), Nu({
          "reportData.properties._referrer_title": e
        })
      },
      listenErrorMessage: function(e) {
        ou.$on("assertMsg", e)
      }
    }),
    Zs = tu({
      version: "1.3.3"
    }, Js);
  iu.extend({
    NATIVE: Zs
  });
  const ec = iu.createStorageKey,
    tc = {
      setItem(e, t, n) {
        let r = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        "object" == typeof t && (t = JSON.stringify(t));
        try {
          localStorage.setItem(ec(e), t)
        } catch (t) {
          "function" == typeof n && n(), r || iu.trackLogEvent({
            state: 4,
            message: "web本地存储不足",
            stroage_key: e
          })
        }
      },
      getItem(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const r = localStorage.getItem(ec(e));
        let i = r;
        if (t) try {
          i = JSON.parse(r) || n
        } catch (e) {
          i = n
        }
        return i
      },
      deleteItem(e) {
        localStorage.removeItem(ec(e))
      },
      clear() {
        localStorage.clear()
      }
    };

  function nc(e, t, n) {
    return (t = function(e) {
      var t = function(e, t) {
        if ("object" != typeof e || !e) return e;
        var n = e[Symbol.toPrimitive];
        if (void 0 !== n) {
          var r = n.call(e, t || "default");
          if ("object" != typeof r) return r;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === t ? String : Number)(e)
      }(e, "string");
      return "symbol" == typeof t ? t : t + ""
    }(t)) in e ? Object.defineProperty(e, t, {
      value: n,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : e[t] = n, e
  }

  function rc(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var r = Object.getOwnPropertySymbols(e);
      t && (r = r.filter((function(t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable
      }))), n.push.apply(n, r)
    }
    return n
  }

  function ic(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = null != arguments[t] ? arguments[t] : {};
      t % 2 ? rc(Object(n), !0).forEach((function(t) {
        nc(e, t, n[t])
      })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : rc(Object(n)).forEach((function(t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
      }))
    }
    return e
  }
  iu.extend({
    Storage: tc
  }), iu.extend({
    sendBeacon: function(e) {
      if (navigator.sendBeacon) {
        const t = new Blob([JSON.stringify(e.data)], {
          type: "application/json; charset=UTF-8"
        });
        navigator.sendBeacon(e.url, t)
      }
    }
  });
  var oc = t((function(e, t) {
    var n;
    n = function() {
      return function(e) {
        var t = {};

        function n(r) {
          if (t[r]) return t[r].exports;
          var i = t[r] = {
            exports: {},
            id: r,
            loaded: !1
          };
          return e[r].call(i.exports, i, i.exports, n), i.loaded = !0, i.exports
        }
        return n.m = e, n.c = t, n.p = "", n(0)
      }([function(e, t, n) {
        e.exports = n(1)
      }, function(e, t, n) {
        var r = n(2),
          i = n(3),
          o = n(4),
          a = n(22);

        function u(e) {
          var t = new o(e),
            n = i(o.prototype.request, t);
          return r.extend(n, o.prototype, t), r.extend(n, t), n
        }
        var s = u(n(10));
        s.Axios = o, s.create = function(e) {
          return u(a(s.defaults, e))
        }, s.Cancel = n(23), s.CancelToken = n(24), s.isCancel = n(9), s.all = function(e) {
          return Promise.all(e)
        }, s.spread = n(25), e.exports = s, e.exports.default = s
      }, function(e, t, n) {
        var r = n(3),
          i = Object.prototype.toString;

        function o(e) {
          return "[object Array]" === i.call(e)
        }

        function a(e) {
          return void 0 === e
        }

        function u(e) {
          return null !== e && "object" == typeof e
        }

        function s(e) {
          if ("[object Object]" !== i.call(e)) return !1;
          var t = Object.getPrototypeOf(e);
          return null === t || t === Object.prototype
        }

        function c(e) {
          return "[object Function]" === i.call(e)
        }

        function f(e, t) {
          if (null != e)
            if ("object" != typeof e && (e = [e]), o(e))
              for (var n = 0, r = e.length; n < r; n++) t.call(null, e[n], n, e);
            else
              for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && t.call(null, e[i], i, e)
        }
        e.exports = {
          isArray: o,
          isArrayBuffer: function(e) {
            return "[object ArrayBuffer]" === i.call(e)
          },
          isBuffer: function(e) {
            return null !== e && !a(e) && null !== e.constructor && !a(e.constructor) && "function" == typeof e.constructor.isBuffer && e.constructor.isBuffer(e)
          },
          isFormData: function(e) {
            return "undefined" != typeof FormData && e instanceof FormData
          },
          isArrayBufferView: function(e) {
            return "undefined" != typeof ArrayBuffer && ArrayBuffer.isView ? ArrayBuffer.isView(e) : e && e.buffer && e.buffer instanceof ArrayBuffer
          },
          isString: function(e) {
            return "string" == typeof e
          },
          isNumber: function(e) {
            return "number" == typeof e
          },
          isObject: u,
          isPlainObject: s,
          isUndefined: a,
          isDate: function(e) {
            return "[object Date]" === i.call(e)
          },
          isFile: function(e) {
            return "[object File]" === i.call(e)
          },
          isBlob: function(e) {
            return "[object Blob]" === i.call(e)
          },
          isFunction: c,
          isStream: function(e) {
            return u(e) && c(e.pipe)
          },
          isURLSearchParams: function(e) {
            return "undefined" != typeof URLSearchParams && e instanceof URLSearchParams
          },
          isStandardBrowserEnv: function() {
            return ("undefined" == typeof navigator || "ReactNative" !== navigator.product && "NativeScript" !== navigator.product && "NS" !== navigator.product) && "undefined" != typeof window && "undefined" != typeof document
          },
          forEach: f,
          merge: function e() {
            var t = {};

            function n(n, r) {
              s(t[r]) && s(n) ? t[r] = e(t[r], n) : s(n) ? t[r] = e({}, n) : o(n) ? t[r] = n.slice() : t[r] = n
            }
            for (var r = 0, i = arguments.length; r < i; r++) f(arguments[r], n);
            return t
          },
          extend: function(e, t, n) {
            return f(t, (function(t, i) {
              e[i] = n && "function" == typeof t ? r(t, n) : t
            })), e
          },
          trim: function(e) {
            return e.replace(/^\s*/, "").replace(/\s*$/, "")
          },
          stripBOM: function(e) {
            return 65279 === e.charCodeAt(0) && (e = e.slice(1)), e
          }
        }
      }, function(e, t) {
        e.exports = function(e, t) {
          return function() {
            for (var n = new Array(arguments.length), r = 0; r < n.length; r++) n[r] = arguments[r];
            return e.apply(t, n)
          }
        }
      }, function(e, t, n) {
        var r = n(2),
          i = n(5),
          o = n(6),
          a = n(7),
          u = n(22);

        function s(e) {
          this.defaults = e, this.interceptors = {
            request: new o,
            response: new o
          }
        }
        s.prototype.request = function(e) {
          "string" == typeof e ? (e = arguments[1] || {}).url = arguments[0] : e = e || {}, (e = u(this.defaults, e)).method ? e.method = e.method.toLowerCase() : this.defaults.method ? e.method = this.defaults.method.toLowerCase() : e.method = "get";
          var t = [a, void 0],
            n = Promise.resolve(e);
          for (this.interceptors.request.forEach((function(e) {
              t.unshift(e.fulfilled, e.rejected)
            })), this.interceptors.response.forEach((function(e) {
              t.push(e.fulfilled, e.rejected)
            })); t.length;) n = n.then(t.shift(), t.shift());
          return n
        }, s.prototype.getUri = function(e) {
          return e = u(this.defaults, e), i(e.url, e.params, e.paramsSerializer).replace(/^\?/, "")
        }, r.forEach(["delete", "get", "head", "options"], (function(e) {
          s.prototype[e] = function(t, n) {
            return this.request(u(n || {}, {
              method: e,
              url: t
            }))
          }
        })), r.forEach(["post", "put", "patch"], (function(e) {
          s.prototype[e] = function(t, n, r) {
            return this.request(u(r || {}, {
              method: e,
              url: t,
              data: n
            }))
          }
        })), e.exports = s
      }, function(e, t, n) {
        var r = n(2);

        function i(e) {
          return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+").replace(/%5B/gi, "[").replace(/%5D/gi, "]")
        }
        e.exports = function(e, t, n) {
          if (!t) return e;
          var o;
          if (n) o = n(t);
          else if (r.isURLSearchParams(t)) o = t.toString();
          else {
            var a = [];
            r.forEach(t, (function(e, t) {
              null != e && (r.isArray(e) ? t += "[]" : e = [e], r.forEach(e, (function(e) {
                r.isDate(e) ? e = e.toISOString() : r.isObject(e) && (e = JSON.stringify(e)), a.push(i(t) + "=" + i(e))
              })))
            })), o = a.join("&")
          }
          if (o) {
            var u = e.indexOf("#"); - 1 !== u && (e = e.slice(0, u)), e += (-1 === e.indexOf("?") ? "?" : "&") + o
          }
          return e
        }
      }, function(e, t, n) {
        var r = n(2);

        function i() {
          this.handlers = []
        }
        i.prototype.use = function(e, t) {
          return this.handlers.push({
            fulfilled: e,
            rejected: t
          }), this.handlers.length - 1
        }, i.prototype.eject = function(e) {
          this.handlers[e] && (this.handlers[e] = null)
        }, i.prototype.forEach = function(e) {
          r.forEach(this.handlers, (function(t) {
            null !== t && e(t)
          }))
        }, e.exports = i
      }, function(e, t, n) {
        var r = n(2),
          i = n(8),
          o = n(9),
          a = n(10);

        function u(e) {
          e.cancelToken && e.cancelToken.throwIfRequested()
        }
        e.exports = function(e) {
          return u(e), e.headers = e.headers || {}, e.data = i(e.data, e.headers, e.transformRequest), e.headers = r.merge(e.headers.common || {}, e.headers[e.method] || {}, e.headers), r.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (function(t) {
            delete e.headers[t]
          })), (e.adapter || a.adapter)(e).then((function(t) {
            return u(e), t.data = i(t.data, t.headers, e.transformResponse), t
          }), (function(t) {
            return o(t) || (u(e), t && t.response && (t.response.data = i(t.response.data, t.response.headers, e.transformResponse))), Promise.reject(t)
          }))
        }
      }, function(e, t, n) {
        var r = n(2);
        e.exports = function(e, t, n) {
          return r.forEach(n, (function(n) {
            e = n(e, t)
          })), e
        }
      }, function(e, t) {
        e.exports = function(e) {
          return !(!e || !e.__CANCEL__)
        }
      }, function(e, t, n) {
        var r = n(2),
          i = n(11),
          o = {
            "Content-Type": "application/x-www-form-urlencoded"
          };

        function a(e, t) {
          !r.isUndefined(e) && r.isUndefined(e["Content-Type"]) && (e["Content-Type"] = t)
        }
        var u, s = {
          adapter: (("undefined" != typeof XMLHttpRequest || "undefined" != typeof process && "[object process]" === Object.prototype.toString.call(process)) && (u = n(12)), u),
          transformRequest: [function(e, t) {
            return i(t, "Accept"), i(t, "Content-Type"), r.isFormData(e) || r.isArrayBuffer(e) || r.isBuffer(e) || r.isStream(e) || r.isFile(e) || r.isBlob(e) ? e : r.isArrayBufferView(e) ? e.buffer : r.isURLSearchParams(e) ? (a(t, "application/x-www-form-urlencoded;charset=utf-8"), e.toString()) : r.isObject(e) ? (a(t, "application/json;charset=utf-8"), JSON.stringify(e)) : e
          }],
          transformResponse: [function(e) {
            if ("string" == typeof e) try {
              e = JSON.parse(e)
            } catch (e) {}
            return e
          }],
          timeout: 0,
          xsrfCookieName: "XSRF-TOKEN",
          xsrfHeaderName: "X-XSRF-TOKEN",
          maxContentLength: -1,
          maxBodyLength: -1,
          validateStatus: function(e) {
            return e >= 200 && e < 300
          },
          headers: {
            common: {
              Accept: "application/json, text/plain, */*"
            }
          }
        };
        r.forEach(["delete", "get", "head"], (function(e) {
          s.headers[e] = {}
        })), r.forEach(["post", "put", "patch"], (function(e) {
          s.headers[e] = r.merge(o)
        })), e.exports = s
      }, function(e, t, n) {
        var r = n(2);
        e.exports = function(e, t) {
          r.forEach(e, (function(n, r) {
            r !== t && r.toUpperCase() === t.toUpperCase() && (e[t] = n, delete e[r])
          }))
        }
      }, function(e, t, n) {
        var r = n(2),
          i = n(13),
          o = n(16),
          a = n(5),
          u = n(17),
          s = n(20),
          c = n(21),
          f = n(14);
        e.exports = function(e) {
          return new Promise((function(t, n) {
            var l = e.data,
              p = e.headers;
            r.isFormData(l) && delete p["Content-Type"], (r.isBlob(l) || r.isFile(l)) && l.type && delete p["Content-Type"];
            var d = new XMLHttpRequest;
            if (e.auth) {
              var g = e.auth.username || "",
                v = unescape(encodeURIComponent(e.auth.password)) || "";
              p.Authorization = "Basic " + btoa(g + ":" + v)
            }
            var h = u(e.baseURL, e.url);
            if (d.open(e.method.toUpperCase(), a(h, e.params, e.paramsSerializer), !0), d.timeout = e.timeout, d.onreadystatechange = function() {
                if (d && 4 === d.readyState && (0 !== d.status || d.responseURL && 0 === d.responseURL.indexOf("file:"))) {
                  var r = "getAllResponseHeaders" in d ? s(d.getAllResponseHeaders()) : null,
                    o = {
                      data: e.responseType && "text" !== e.responseType ? d.response : d.responseText,
                      status: d.status,
                      statusText: d.statusText,
                      headers: r,
                      config: e,
                      request: d
                    };
                  i(t, n, o), d = null
                }
              }, d.onabort = function() {
                d && (n(f("Request aborted", e, "ECONNABORTED", d)), d = null)
              }, d.onerror = function() {
                n(f("Network Error", e, null, d)), d = null
              }, d.ontimeout = function() {
                var t = "timeout of " + e.timeout + "ms exceeded";
                e.timeoutErrorMessage && (t = e.timeoutErrorMessage), n(f(t, e, "ECONNABORTED", d)), d = null
              }, r.isStandardBrowserEnv()) {
              var m = (e.withCredentials || c(h)) && e.xsrfCookieName ? o.read(e.xsrfCookieName) : void 0;
              m && (p[e.xsrfHeaderName] = m)
            }
            if ("setRequestHeader" in d && r.forEach(p, (function(e, t) {
                void 0 === l && "content-type" === t.toLowerCase() ? delete p[t] : d.setRequestHeader(t, e)
              })), r.isUndefined(e.withCredentials) || (d.withCredentials = !!e.withCredentials), e.responseType) try {
              d.responseType = e.responseType
            } catch (t) {
              if ("json" !== e.responseType) throw t
            }
            "function" == typeof e.onDownloadProgress && d.addEventListener("progress", e.onDownloadProgress), "function" == typeof e.onUploadProgress && d.upload && d.upload.addEventListener("progress", e.onUploadProgress), e.cancelToken && e.cancelToken.promise.then((function(e) {
              d && (d.abort(), n(e), d = null)
            })), l || (l = null), d.send(l)
          }))
        }
      }, function(e, t, n) {
        var r = n(14);
        e.exports = function(e, t, n) {
          var i = n.config.validateStatus;
          n.status && i && !i(n.status) ? t(r("Request failed with status code " + n.status, n.config, null, n.request, n)) : e(n)
        }
      }, function(e, t, n) {
        var r = n(15);
        e.exports = function(e, t, n, i, o) {
          var a = new Error(e);
          return r(a, t, n, i, o)
        }
      }, function(e, t) {
        e.exports = function(e, t, n, r, i) {
          return e.config = t, n && (e.code = n), e.request = r, e.response = i, e.isAxiosError = !0, e.toJSON = function() {
            return {
              message: this.message,
              name: this.name,
              description: this.description,
              number: this.number,
              fileName: this.fileName,
              lineNumber: this.lineNumber,
              columnNumber: this.columnNumber,
              stack: this.stack,
              config: this.config,
              code: this.code
            }
          }, e
        }
      }, function(e, t, n) {
        var r = n(2);
        e.exports = r.isStandardBrowserEnv() ? {
          write: function(e, t, n, i, o, a) {
            var u = [];
            u.push(e + "=" + encodeURIComponent(t)), r.isNumber(n) && u.push("expires=" + new Date(n).toGMTString()), r.isString(i) && u.push("path=" + i), r.isString(o) && u.push("domain=" + o), !0 === a && u.push("secure"), document.cookie = u.join("; ")
          },
          read: function(e) {
            var t = document.cookie.match(new RegExp("(^|;\\s*)(" + e + ")=([^;]*)"));
            return t ? decodeURIComponent(t[3]) : null
          },
          remove: function(e) {
            this.write(e, "", Date.now() - 864e5)
          }
        } : {
          write: function() {},
          read: function() {
            return null
          },
          remove: function() {}
        }
      }, function(e, t, n) {
        var r = n(18),
          i = n(19);
        e.exports = function(e, t) {
          return e && !r(t) ? i(e, t) : t
        }
      }, function(e, t) {
        e.exports = function(e) {
          return /^([a-z][a-z\d\+\-\.]*:)?\/\//i.test(e)
        }
      }, function(e, t) {
        e.exports = function(e, t) {
          return t ? e.replace(/\/+$/, "") + "/" + t.replace(/^\/+/, "") : e
        }
      }, function(e, t, n) {
        var r = n(2),
          i = ["age", "authorization", "content-length", "content-type", "etag", "expires", "from", "host", "if-modified-since", "if-unmodified-since", "last-modified", "location", "max-forwards", "proxy-authorization", "referer", "retry-after", "user-agent"];
        e.exports = function(e) {
          var t, n, o, a = {};
          return e ? (r.forEach(e.split("\n"), (function(e) {
            if (o = e.indexOf(":"), t = r.trim(e.substr(0, o)).toLowerCase(), n = r.trim(e.substr(o + 1)), t) {
              if (a[t] && i.indexOf(t) >= 0) return;
              a[t] = "set-cookie" === t ? (a[t] ? a[t] : []).concat([n]) : a[t] ? a[t] + ", " + n : n
            }
          })), a) : a
        }
      }, function(e, t, n) {
        var r = n(2);
        e.exports = r.isStandardBrowserEnv() ? function() {
          var e, t = /(msie|trident)/i.test(navigator.userAgent),
            n = document.createElement("a");

          function i(e) {
            var r = e;
            return t && (n.setAttribute("href", r), r = n.href), n.setAttribute("href", r), {
              href: n.href,
              protocol: n.protocol ? n.protocol.replace(/:$/, "") : "",
              host: n.host,
              search: n.search ? n.search.replace(/^\?/, "") : "",
              hash: n.hash ? n.hash.replace(/^#/, "") : "",
              hostname: n.hostname,
              port: n.port,
              pathname: "/" === n.pathname.charAt(0) ? n.pathname : "/" + n.pathname
            }
          }
          return e = i(window.location.href),
            function(t) {
              var n = r.isString(t) ? i(t) : t;
              return n.protocol === e.protocol && n.host === e.host
            }
        }() : function() {
          return !0
        }
      }, function(e, t, n) {
        var r = n(2);
        e.exports = function(e, t) {
          t = t || {};
          var n = {},
            i = ["url", "method", "data"],
            o = ["headers", "auth", "proxy", "params"],
            a = ["baseURL", "transformRequest", "transformResponse", "paramsSerializer", "timeout", "timeoutMessage", "withCredentials", "adapter", "responseType", "xsrfCookieName", "xsrfHeaderName", "onUploadProgress", "onDownloadProgress", "decompress", "maxContentLength", "maxBodyLength", "maxRedirects", "transport", "httpAgent", "httpsAgent", "cancelToken", "socketPath", "responseEncoding"],
            u = ["validateStatus"];

          function s(e, t) {
            return r.isPlainObject(e) && r.isPlainObject(t) ? r.merge(e, t) : r.isPlainObject(t) ? r.merge({}, t) : r.isArray(t) ? t.slice() : t
          }

          function c(i) {
            r.isUndefined(t[i]) ? r.isUndefined(e[i]) || (n[i] = s(void 0, e[i])) : n[i] = s(e[i], t[i])
          }
          r.forEach(i, (function(e) {
            r.isUndefined(t[e]) || (n[e] = s(void 0, t[e]))
          })), r.forEach(o, c), r.forEach(a, (function(i) {
            r.isUndefined(t[i]) ? r.isUndefined(e[i]) || (n[i] = s(void 0, e[i])) : n[i] = s(void 0, t[i])
          })), r.forEach(u, (function(r) {
            r in t ? n[r] = s(e[r], t[r]) : r in e && (n[r] = s(void 0, e[r]))
          }));
          var f = i.concat(o).concat(a).concat(u),
            l = Object.keys(e).concat(Object.keys(t)).filter((function(e) {
              return -1 === f.indexOf(e)
            }));
          return r.forEach(l, c), n
        }
      }, function(e, t) {
        function n(e) {
          this.message = e
        }
        n.prototype.toString = function() {
          return "Cancel" + (this.message ? ": " + this.message : "")
        }, n.prototype.__CANCEL__ = !0, e.exports = n
      }, function(e, t, n) {
        var r = n(23);

        function i(e) {
          if ("function" != typeof e) throw new TypeError("executor must be a function.");
          var t;
          this.promise = new Promise((function(e) {
            t = e
          }));
          var n = this;
          e((function(e) {
            n.reason || (n.reason = new r(e), t(n.reason))
          }))
        }
        i.prototype.throwIfRequested = function() {
          if (this.reason) throw this.reason
        }, i.source = function() {
          var e, t = new i((function(t) {
            e = t
          }));
          return {
            token: t,
            cancel: e
          }
        }, e.exports = i
      }, function(e, t) {
        e.exports = function(e) {
          return function(t) {
            return e.apply(null, t)
          }
        }
      }])
    }, e.exports = n()
  }));
  const ac = new class {
    interceptors(e, t) {
      e.interceptors.request.use((e => e), (e => Promise.reject(e))), e.interceptors.response.use((e => (null == e ? void 0 : e.data) || {}), (e => (iu.assert && iu.assert(!1, 440108, {
        "{#1}": e
      }), Promise.reject(e))))
    }
    create(e) {
      let t = ic({
        baseURL: "",
        timeout: 6e4,
        crossDomain: !0,
        headers: {
          "Content-Type": "application/json; charset=utf-8"
        }
      }, e);
      return oc.create(t)
    }
    request(e, t) {
      var n = this.create(t);
      return this.interceptors(n, e.url), n(e)
    }
  };
  iu.extend({
    requestHandle: ac.request.bind(ac)
  });
  const uc = {
    config: {},
    customConfig: []
  };

  function sc(e, t, n) {
    document.addEventListener ? e.addEventListener(t, n, !1) : e.attachEvent ? e.attachEvent("on" + t, (function() {
      n.call(e)
    })) : e["on" + t] = n
  }

  function cc() {
    var e;
    let t = "";
    return (null === (e = uc.customConfig) || void 0 === e || null === (e = e.filter((e => {
      var n, r;
      return t = null === (n = Object.keys(e)) || void 0 === n ? void 0 : n[0], null === (r = location.href) || void 0 === r ? void 0 : r.includes(t)
    }))) || void 0 === e || null === (e = e[0]) || void 0 === e ? void 0 : e[t]) || {}
  }
  const fc = {
    trackPageView() {
      var e, t;
      let n = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
        r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      if (!iu.checkObject(r)) return;
      const i = cc();
      if (!n && uc.config.autoTrackPageView && !i.ignoreTrack) return;
      const o = {
        _page_host: null === (e = location.href) || void 0 === e ? void 0 : e.split("?")[0],
        _referrer_host: null === (t = document.referrer) || void 0 === t ? void 0 : t.split("?")[0]
      };
      iu.trackEvent(iu.getCurEnvEventName("_appViewScreen"), o, r, {
        _event_type: n ? 2 : 3
      })
    },
    setTrackPageView(e) {
      if (iu.checkLogEnabled("setTrackPageView", e), !Array.isArray(e) || e.filter((e => !iu.isObject(e))).length) return iu.assert(!1, 440116);
      uc.customConfig = e
    },
    setAutoTrack(e) {
      iu.checkLogEnabled("setAutoTrack", e), iu.checkObject(e) && ("boolean" == typeof e.autoTrack && (uc.config.autoTrackPageView = e.autoTrack, uc.config.autoTrackPageClick = e.autoTrack), "boolean" == typeof e.autoTrackPageView && ("boolean" == typeof e.autoTrack ? uc.config.autoTrackPageView = e.autoTrack && e.autoTrackPageView : uc.config.autoTrackPageView = e.autoTrackPageView), "boolean" == typeof e.autoTrackPageClick && ("boolean" == typeof e.autoTrack ? uc.config.autoTrackPageClick = e.autoTrack && e.autoTrackPageClick : uc.config.autoTrackPageClick = e.autoTrackPageClick))
    },
    trackPageClick(e) {
      var t;
      let n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      if (!e) return iu.assert(!1, 440102);
      const r = e.dataset,
        i = cc();
      if (!n && uc.config.allowTrackPageClick && !i.ignoreTrack && "true" !== r.ignoreTrack) return;
      const o = iu.stringLikeJsonToObject(null == r ? void 0 : r.customProperty),
        a = {
          _element_id: (null == r ? void 0 : r.elementId) || e.id,
          _element_content: e.innerText,
          _element_type: null === (t = e.tagName) || void 0 === t ? void 0 : t.toLowerCase()
        },
        u = e.getAttribute("name");
      u && (a._element_name = u), e.className && (a._element_class_name = e.className), r.elementTargetUrl ? a._element_target_url = r.elementTargetUrl : "a" === a._element_type && (a._element_target_url = e.getAttribute("href")), iu.trackEvent(iu.getCurEnvEventName("_appElementClick"), a, o, {
        _event_type: n ? 2 : 3
      })
    }
  };
  var lc, pc = t((function(t) {
    ! function(e) {
      function n(e, t) {
        var n = (65535 & e) + (65535 & t);
        return (e >> 16) + (t >> 16) + (n >> 16) << 16 | 65535 & n
      }

      function r(e, t, r, i, o, a) {
        return n((a = n(n(t, e), n(i, a))) << o | a >>> 32 - o, r)
      }

      function i(e, t, n, i, o, a, u) {
        return r(t & n | ~t & i, e, t, o, a, u)
      }

      function o(e, t, n, i, o, a, u) {
        return r(t & i | n & ~i, e, t, o, a, u)
      }

      function a(e, t, n, i, o, a, u) {
        return r(t ^ n ^ i, e, t, o, a, u)
      }

      function u(e, t, n, i, o, a, u) {
        return r(n ^ (t | ~i), e, t, o, a, u)
      }

      function s(e, t) {
        var r, s, c, f;
        e[t >> 5] |= 128 << t % 32, e[14 + (t + 64 >>> 9 << 4)] = t;
        for (var l = 1732584193, p = -271733879, d = -1732584194, g = 271733878, v = 0; v < e.length; v += 16) l = i(r = l, s = p, c = d, f = g, e[v], 7, -680876936), g = i(g, l, p, d, e[v + 1], 12, -389564586), d = i(d, g, l, p, e[v + 2], 17, 606105819), p = i(p, d, g, l, e[v + 3], 22, -1044525330), l = i(l, p, d, g, e[v + 4], 7, -176418897), g = i(g, l, p, d, e[v + 5], 12, 1200080426), d = i(d, g, l, p, e[v + 6], 17, -1473231341), p = i(p, d, g, l, e[v + 7], 22, -45705983), l = i(l, p, d, g, e[v + 8], 7, 1770035416), g = i(g, l, p, d, e[v + 9], 12, -1958414417), d = i(d, g, l, p, e[v + 10], 17, -42063), p = i(p, d, g, l, e[v + 11], 22, -1990404162), l = i(l, p, d, g, e[v + 12], 7, 1804603682), g = i(g, l, p, d, e[v + 13], 12, -40341101), d = i(d, g, l, p, e[v + 14], 17, -1502002290), l = o(l, p = i(p, d, g, l, e[v + 15], 22, 1236535329), d, g, e[v + 1], 5, -165796510), g = o(g, l, p, d, e[v + 6], 9, -1069501632), d = o(d, g, l, p, e[v + 11], 14, 643717713), p = o(p, d, g, l, e[v], 20, -373897302), l = o(l, p, d, g, e[v + 5], 5, -701558691), g = o(g, l, p, d, e[v + 10], 9, 38016083), d = o(d, g, l, p, e[v + 15], 14, -660478335), p = o(p, d, g, l, e[v + 4], 20, -405537848), l = o(l, p, d, g, e[v + 9], 5, 568446438), g = o(g, l, p, d, e[v + 14], 9, -1019803690), d = o(d, g, l, p, e[v + 3], 14, -187363961), p = o(p, d, g, l, e[v + 8], 20, 1163531501), l = o(l, p, d, g, e[v + 13], 5, -1444681467), g = o(g, l, p, d, e[v + 2], 9, -51403784), d = o(d, g, l, p, e[v + 7], 14, 1735328473), l = a(l, p = o(p, d, g, l, e[v + 12], 20, -1926607734), d, g, e[v + 5], 4, -378558), g = a(g, l, p, d, e[v + 8], 11, -2022574463), d = a(d, g, l, p, e[v + 11], 16, 1839030562), p = a(p, d, g, l, e[v + 14], 23, -35309556), l = a(l, p, d, g, e[v + 1], 4, -1530992060), g = a(g, l, p, d, e[v + 4], 11, 1272893353), d = a(d, g, l, p, e[v + 7], 16, -155497632), p = a(p, d, g, l, e[v + 10], 23, -1094730640), l = a(l, p, d, g, e[v + 13], 4, 681279174), g = a(g, l, p, d, e[v], 11, -358537222), d = a(d, g, l, p, e[v + 3], 16, -722521979), p = a(p, d, g, l, e[v + 6], 23, 76029189), l = a(l, p, d, g, e[v + 9], 4, -640364487), g = a(g, l, p, d, e[v + 12], 11, -421815835), d = a(d, g, l, p, e[v + 15], 16, 530742520), l = u(l, p = a(p, d, g, l, e[v + 2], 23, -995338651), d, g, e[v], 6, -198630844), g = u(g, l, p, d, e[v + 7], 10, 1126891415), d = u(d, g, l, p, e[v + 14], 15, -1416354905), p = u(p, d, g, l, e[v + 5], 21, -57434055), l = u(l, p, d, g, e[v + 12], 6, 1700485571), g = u(g, l, p, d, e[v + 3], 10, -1894986606), d = u(d, g, l, p, e[v + 10], 15, -1051523), p = u(p, d, g, l, e[v + 1], 21, -2054922799), l = u(l, p, d, g, e[v + 8], 6, 1873313359), g = u(g, l, p, d, e[v + 15], 10, -30611744), d = u(d, g, l, p, e[v + 6], 15, -1560198380), p = u(p, d, g, l, e[v + 13], 21, 1309151649), l = u(l, p, d, g, e[v + 4], 6, -145523070), g = u(g, l, p, d, e[v + 11], 10, -1120210379), d = u(d, g, l, p, e[v + 2], 15, 718787259), p = u(p, d, g, l, e[v + 9], 21, -343485551), l = n(l, r), p = n(p, s), d = n(d, c), g = n(g, f);
        return [l, p, d, g]
      }

      function c(e) {
        for (var t = "", n = 32 * e.length, r = 0; r < n; r += 8) t += String.fromCharCode(e[r >> 5] >>> r % 32 & 255);
        return t
      }

      function f(e) {
        var t = [];
        for (t[(e.length >> 2) - 1] = void 0, r = 0; r < t.length; r += 1) t[r] = 0;
        for (var n = 8 * e.length, r = 0; r < n; r += 8) t[r >> 5] |= (255 & e.charCodeAt(r / 8)) << r % 32;
        return t
      }

      function l(e) {
        for (var t, n = "0123456789abcdef", r = "", i = 0; i < e.length; i += 1) t = e.charCodeAt(i), r += n.charAt(t >>> 4 & 15) + n.charAt(15 & t);
        return r
      }

      function p(e) {
        return unescape(encodeURIComponent(e))
      }

      function d(e) {
        return c(s(f(e = p(e)), 8 * e.length))
      }

      function g(e, t) {
        return function(e, t) {
          var n, r = f(e),
            i = [],
            o = [];
          for (i[15] = o[15] = void 0, 16 < r.length && (r = s(r, 8 * e.length)), n = 0; n < 16; n += 1) i[n] = 909522486 ^ r[n], o[n] = 1549556828 ^ r[n];
          return t = s(i.concat(f(t)), 512 + 8 * t.length), c(s(o.concat(t), 640))
        }(p(e), p(t))
      }

      function v(e, t, n) {
        return t ? n ? g(t, e) : l(g(t, e)) : n ? d(e) : l(d(e))
      }
      t.exports ? t.exports = v : e.md5 = v
    }(e)
  }));
  const dc = "distinct_id",
    gc = "distinct_id_type",
    vc = [115, 111, 108, 97, 114, 101, 110, 103, 105, 110, 101, 50, 48, 50, 51].map((e => String.fromCharCode(e))).join("");
  let hc = !1;

  function mc(e) {
    return iu.Storage && "function" == typeof iu.Storage.getItem ? iu.Storage.getItem(e) : ""
  }
  "function" == typeof(null === (lc = iu.NATIVE) || void 0 === lc ? void 0 : lc.ready) && iu.NATIVE.ready((() => {
    hc = !0
  }));
  const yc = mc(dc);

  function _c(e) {
    try {
      return decodeURIComponent(e)
    } catch (t) {
      return e
    }
  }

  function bc(e) {
    const t = function(e) {
        const t = e.replace(/\s/g, "+"),
          n = t.length % 4;
        if (!n) return t;
        return t + new Array(5 - n).join("=")
      }(e),
      n = atob(t);
    let r = "";
    for (let e = 0; e < n.length; e++) {
      const t = n.charCodeAt(e).toString(16).toUpperCase();
      r += "%".concat(1 === t.length ? "0" : "").concat(t)
    }
    return decodeURIComponent(r)
  }

  function wc(e) {
    return pc(e, vc)
  }

  function Sc(e) {
    return "string" == typeof e && e.length > 0 && e.length <= 256
  }

  function xc(e) {
    return /^\d+$/.test("".concat(e))
  }

  function Ec(e) {
    if ("string" != typeof e || !e || e.length > 1024) return null;
    const t = function(e) {
        let t = e;
        for (let e = 0; e < 2; e++) {
          const e = _c(t);
          if (e === t) break;
          t = e
        }
        return t
      }(e).replace(/\s/g, "+"),
      n = t.lastIndexOf(".");
    if (n < 0) return null;
    const r = t.slice(0, n),
      i = t.slice(n + 1);
    if (!r || !i || wc(r) !== i) return null;
    try {
      const e = bc(r).split("&").reduce(((e, t) => {
        const n = t.indexOf("="),
          r = n > -1 ? t.slice(0, n) : t,
          i = n > -1 ? t.slice(n + 1) : "";
        return r && (e[_c(r)] = _c(i)), e
      }), {});
      return Sc(e.id) && xc(e.type) ? {
        id: e.id,
        type: Number(e.type)
      } : null
    } catch (e) {
      return null
    }
  }

  function Oc(e, t) {
    iu.sdkInitData && "object" == typeof iu.sdkInitData && (iu.sdkInitData._distinct_id = e, iu.sdkInitData._distinct_id_type = t)
  }

  function Tc(e, t, n) {
    !0 === n && "function" == typeof iu.infoLog && iu.infoLog("setDistinctIDCtx", e, t)
  }

  function kc() {
    let {
      id: e,
      type: t
    } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    if (!Sc(e) || !xc(t)) return "";
    const n = (r = function(e, t) {
      return "id=".concat(encodeURIComponent(e), "&type=").concat(encodeURIComponent(t))
    }(e, t), btoa(encodeURIComponent(r).replace(/%([0-9A-F]{2})/g, ((e, t) => String.fromCharCode(parseInt(t, 16))))));
    var r;
    return encodeURIComponent("".concat(n).concat(".").concat(wc(n)))
  }

  function Ic() {
    let {
      setDistinctIDCtx: e,
      enableDistinctIDCtx: t,
      logEnabled: n
    } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    const r = void 0 !== e && "" !== e;
    if (hc) return void(r && Tc("skip set because SDK already initialized", void 0, n));
    const i = function() {
      const e = mc(dc);
      if (!Sc(e)) return null;
      const t = Ac();
      return Oc(e, t), {
        id: e,
        type: t
      }
    }();
    if (!r) return;
    const o = Ec(e);
    o ? yc && !0 !== t ? Tc("parse success, skip set because local distinct id exists and enableDistinctIDCtx is not true", {
      id: o.id,
      type: o.type,
      localDistinctId: yc,
      localDistinctIdType: null == i ? void 0 : i.type,
      enableDistinctIDCtx: t
    }, n) : (! function(e, t) {
      iu.Storage.setItem(dc, e), iu.Storage.setItem(gc, t), Oc(e, t)
    }(o.id, o.type), Tc("parse success, distinct id set success", {
      id: o.id,
      type: o.type,
      enableDistinctIDCtx: t
    }, n)) : Tc("parse failed", {
      setDistinctIDCtx: e
    }, n)
  }

  function Ac() {
    const e = mc(gc);
    return xc(e) ? Number(e) : 1001
  }

  function Dc(e) {
    iu.waitToSendEvent((() => {
      fc.trackPageView(!0, e)
    }))
  }

  function Pc(e) {
    let t = location.href;
    const n = window.history.pushState,
      r = window.history.replaceState;
    if ("function" === iu.getType(window.history.pushState) && (window.history.pushState = function() {
        n.apply(window.history, arguments), e(t), t = location.href
      }), "function" === iu.getType(window.history.replaceState)) {
      let n = !1;
      window.history.replaceState = function() {
        r.apply(window.history, arguments), !n && e(t), t = location.href, n = !0
      }
    }
    let i;
    i = window.document.documentMode ? "hashchange" : n ? "popstate" : "hashchange", sc(window, i, (function() {
      e(t), t = location.href
    }))
  }

  function Cc(e) {
    var t;
    const n = (null == e || null === (t = e.config) || void 0 === t ? void 0 : t.autoTrackConfig) || {},
      r = n.autoTrack && n.autoTrackPageView,
      i = n.isTrackSinglePage,
      o = n.autoTrack && n.autoTrackPageClick;
    uc.config = {
        autoTrackPageView: r,
        autoTrackPageClick: o
      },
      function(e) {
        const t = cc();
        !uc.config.autoTrackPageView || e || t.ignoreTrack ? Pc((e => {
          e !== location.href && iu.setStateData({
            "reportData.properties._page_name": location.href,
            "reportData.properties._page_url": location.href,
            "reportData.properties._referrer_name": e,
            "reportData.properties._referrer_url": e
          });
          const t = cc(),
            n = iu.filterCustomProperties(t.customProperty || {});
          uc.config.autoTrackPageView && !t.ignoreTrack && Dc(n)
        })) : Dc(iu.filterCustomProperties(t.customProperty || {}))
      }(i), sc(document, "click", (e => {
        var t;
        const n = e || window.event;
        if (!n) return !1;
        var r = n.target || n.srcElement;
        if ("object" != typeof r) return !1;
        if ("string" != typeof r.tagName) return !1;
        var i = r.tagName.toLowerCase();
        if ("body" === i || "html" === i) return !1;
        const o = cc();
        uc.config.autoTrackPageClick && !o.ignoreTrack && "true" !== (null === (t = r.dataset) || void 0 === t ? void 0 : t.ignoreTrack) && fc.trackPageClick(r, !0)
      }))
  }
  iu.NATIVE = Object.assign(iu.NATIVE, ic(ic({}, fc), {}, {
    getDistinctIDCtx: () => new Promise((e => {
      iu.NATIVE.ready((() => {
        e(kc({
          id: iu.getStateData("reportData._distinct_id"),
          type: iu.getStateData("reportData._distinct_id_type")
        }))
      }))
    })),
    getDistinct: () => new Promise((e => {
      iu.NATIVE.ready((() => {
        e({
          distinct_id: iu.getStateData("reportData._distinct_id"),
          distinct_id_type: iu.getStateData("reportData._distinct_id_type")
        })
      }))
    }))
  }));
  const Rc = window || {},
    jc = {
      navigator: Rc.navigator || {},
      infoMap: {
        browser: ["Safari", "Chrome", "Edge", "IE", "Firefox", "Firefox Focus", "Chromium", "Opera", "Vivaldi", "Yandex", "Arora", "Lunascape", "QupZilla", "Coc Coc", "Kindle", "Iceweasel", "Konqueror", "Iceape", "SeaMonkey", "Epiphany", "360", "360SE", "360EE", "UC", "QQBrowser", "QQ", "Baidu", "Maxthon", "Sogou", "LBBROWSER", "2345Explorer", "TheWorld", "XiaoMi", "Quark", "Qiyu", "Wechat", "WechatWork", "Taobao", "Alipay", "Weibo", "Douban", "Suning", "iQiYi"],
        os: ["Windows", "Linux", "Mac OS", "Android", "Ubuntu", "FreeBSD", "Debian", "iOS", "Windows Phone", "BlackBerry", "MeeGo", "Symbian", "Chrome OS", "WebOS"],
        device: ["Mobile", "Tablet", "iPad"]
      }
    },
    $c = {
      matchInfoMap: function() {
        this.matchMap = function() {
          const e = jc.navigator.userAgent || "";
          return {
            Safari: e.indexOf("Safari") > -1,
            Chrome: e.indexOf("Chrome") > -1 || e.indexOf("CriOS") > -1,
            IE: e.indexOf("MSIE") > -1 || e.indexOf("Trident") > -1,
            Edge: e.indexOf("Edge") > -1,
            Firefox: e.indexOf("Firefox") > -1 || e.indexOf("FxiOS") > -1,
            "Firefox Focus": e.indexOf("Focus") > -1,
            Chromium: e.indexOf("Chromium") > -1,
            Opera: e.indexOf("Opera") > -1 || e.indexOf("OPR") > -1,
            Vivaldi: e.indexOf("Vivaldi") > -1,
            Yandex: e.indexOf("YaBrowser") > -1,
            Arora: e.indexOf("Arora") > -1,
            Lunascape: e.indexOf("Lunascape") > -1,
            QupZilla: e.indexOf("QupZilla") > -1,
            "Coc Coc": e.indexOf("coc_coc_browser") > -1,
            Kindle: e.indexOf("Kindle") > -1 || e.indexOf("Silk/") > -1,
            Iceweasel: e.indexOf("Iceweasel") > -1,
            Konqueror: e.indexOf("Konqueror") > -1,
            Iceape: e.indexOf("Iceape") > -1,
            SeaMonkey: e.indexOf("SeaMonkey") > -1,
            Epiphany: e.indexOf("Epiphany") > -1,
            360: e.indexOf("QihooBrowser") > -1 || e.indexOf("QHBrowser") > -1,
            "360EE": e.indexOf("360EE") > -1,
            "360SE": e.indexOf("360SE") > -1,
            UC: e.indexOf("UC") > -1 || e.indexOf(" UBrowser") > -1,
            QQBrowser: e.indexOf("QQBrowser") > -1,
            QQ: e.indexOf("QQ/") > -1,
            Baidu: e.indexOf("Baidu") > -1 || e.indexOf("BIDUBrowser") > -1,
            Maxthon: e.indexOf("Maxthon") > -1,
            Sogou: e.indexOf("MetaSr") > -1 || e.indexOf("Sogou") > -1,
            LBBROWSER: e.indexOf("LBBROWSER") > -1 || e.indexOf("LieBaoFast") > -1,
            "2345Explorer": e.indexOf("2345Explorer") > -1,
            TheWorld: e.indexOf("TheWorld") > -1,
            XiaoMi: e.indexOf("MiuiBrowser") > -1,
            Quark: e.indexOf("Quark") > -1,
            Qiyu: e.indexOf("Qiyu") > -1,
            Wechat: e.indexOf("MicroMessenger") > -1,
            WechatWork: e.indexOf("wxwork/") > -1,
            Taobao: e.indexOf("AliApp(TB") > -1,
            Alipay: e.indexOf("AliApp(AP") > -1,
            Weibo: e.indexOf("Weibo") > -1,
            Douban: e.indexOf("com.douban.frodo") > -1,
            Suning: e.indexOf("SNEBUY-APP") > -1,
            iQiYi: e.indexOf("IqiyiApp") > -1,
            DingTalk: e.indexOf("DingTalk") > -1,
            Vivo: e.indexOf("VivoBrowser") > -1,
            Huawei: e.indexOf("HuaweiBrowser") > -1 || e.indexOf("HUAWEI/") > -1 || e.indexOf("HONOR") > -1 || e.indexOf("HBPC/") > -1,
            Windows: e.indexOf("Windows") > -1,
            Linux: e.indexOf("Linux") > -1 || e.indexOf("X11") > -1,
            "Mac OS": e.indexOf("Macintosh") > -1,
            Android: e.indexOf("Android") > -1 || e.indexOf("Adr") > -1,
            Ubuntu: e.indexOf("Ubuntu") > -1,
            FreeBSD: e.indexOf("FreeBSD") > -1,
            Debian: e.indexOf("Debian") > -1,
            "Windows Phone": e.indexOf("IEMobile") > -1 || e.indexOf("Windows Phone") > -1,
            BlackBerry: e.indexOf("BlackBerry") > -1 || e.indexOf("RIM") > -1,
            MeeGo: e.indexOf("MeeGo") > -1,
            Symbian: e.indexOf("Symbian") > -1,
            iOS: e.indexOf("like Mac OS X") > -1,
            "Chrome OS": e.indexOf("CrOS") > -1,
            WebOS: e.indexOf("hpwOS") > -1,
            Mobile: e.indexOf("Mobi") > -1 || e.indexOf("iPh") > -1 || e.indexOf("480") > -1,
            Tablet: e.indexOf("Tablet") > -1 || e.indexOf("Nexus 7") > -1,
            iPad: e.indexOf("iPad") > -1
          }
        }();
        for (let e in jc.infoMap)
          for (let t = 0; t < jc.infoMap[e].length; t++) {
            let n = jc.infoMap[e][t];
            this.matchMap[n] && (this[e] = n)
          }
      },
      getOS: function() {
        return this.os
      },
      getOSVersion: function() {
        var e = this,
          t = jc.navigator.userAgent || "";
        e.osVersion = "";
        var n = {
          Windows: function() {
            var e = t.replace(/^.*Windows NT ([\d.]+);.*$/, "$1");
            return {
              10: "10 || 11",
              6.3: "8.1",
              6.2: "8",
              6.1: "7",
              "6.0": "Vista",
              5.2: "XP 64-Bit",
              5.1: "XP",
              "5.0": "2000",
              "4.0": "NT 4.0",
              "3.5.1": "NT 3.5.1",
              3.5: "NT 3.5",
              3.1: "NT 3.1"
            } [e] || e
          },
          Android: function() {
            return t.replace(/^.*Android ([\d.]+);.*$/, "$1")
          },
          iOS: function() {
            return t.replace(/^.*OS ([\d_|\.]+) like.*$/, "$1").replace(/_/g, ".")
          },
          Debian: function() {
            return t.replace(/^.*Debian\/([\d.]+).*$/, "$1")
          },
          "Windows Phone": function() {
            return t.replace(/^.*Windows Phone( OS)? ([\d.]+);.*$/, "$2")
          },
          "Mac OS": function() {
            return t.replace(/^.*Mac OS X ([\d_|\.]+).*$/, "$1").replace(/_/g, ".")
          },
          WebOS: function() {
            return t.replace(/^.*hpwOS\/([\d.]+);.*$/, "$1")
          }
        };
        return n[e.os] && (e.osVersion = n[e.os](), e.osVersion === t && (e.osVersion = "")), e.osVersion
      },
      getDeviceType: function() {
        return this.device || "PC"
      },
      getLanguage: function() {
        return jc.navigator.browserLanguage || jc.navigator.language || ""
      },
      getBrowserInfo: function() {
        var e = this,
          t = jc.navigator.userAgent || "",
          n = e.matchMap,
          r = !1;
        if (Rc.chrome) {
          var i = t.replace(/^.*Chrome\/([\d]+).*$/, "$1");
          i > 36 && Rc.showModalDialog ? r = !0 : i > 45 && (r = function(e, t) {
            var n = jc.navigator.mimeTypes;
            if (!n) return !1;
            for (var r in n) {
              var i;
              if ((null === (i = n[r]) || void 0 === i ? void 0 : i[e]) === t) return !0
            }
            return !1
          }("type", "application/vnd.chromium.remoting-viewer"))
        }
        if (n.Baidu && n.Opera && (n.Baidu = !1), n.Mobile && (n.Mobile = !(t.indexOf("iPad") > -1)), r && (n["360SE"] = !0), n.IE || n.Edge) switch (Rc.screenTop - Rc.screenY) {
          case 102:
            n["360EE"] = !0;
            break;
          case 104:
            n["360SE"] = !0
        }
        var o, a = {
          Safari: function() {
            return t.replace(/^.*Version\/([\d.]+).*$/, "$1")
          },
          Chrome: function() {
            return t.replace(/^.*Chrome\/([\d.]+).*$/, "$1").replace(/^.*CriOS\/([\d.]+).*$/, "$1")
          },
          IE: function() {
            return t.replace(/^.*MSIE ([\d.]+).*$/, "$1").replace(/^.*rv:([\d.]+).*$/, "$1")
          },
          Edge: function() {
            return t.replace(/^.*Edge\/([\d.]+).*$/, "$1")
          },
          Firefox: function() {
            return t.replace(/^.*Firefox\/([\d.]+).*$/, "$1").replace(/^.*FxiOS\/([\d.]+).*$/, "$1")
          },
          "Firefox Focus": function() {
            return t.replace(/^.*Focus\/([\d.]+).*$/, "$1")
          },
          Chromium: function() {
            return t.replace(/^.*Chromium\/([\d.]+).*$/, "$1")
          },
          Opera: function() {
            return t.replace(/^.*Opera\/([\d.]+).*$/, "$1").replace(/^.*OPR\/([\d.]+).*$/, "$1")
          },
          Vivaldi: function() {
            return t.replace(/^.*Vivaldi\/([\d.]+).*$/, "$1")
          },
          Yandex: function() {
            return t.replace(/^.*YaBrowser\/([\d.]+).*$/, "$1")
          },
          Arora: function() {
            return t.replace(/^.*Arora\/([\d.]+).*$/, "$1")
          },
          Lunascape: function() {
            return t.replace(/^.*Lunascape[\/\s]([\d.]+).*$/, "$1")
          },
          QupZilla: function() {
            return t.replace(/^.*QupZilla[\/\s]([\d.]+).*$/, "$1")
          },
          "Coc Coc": function() {
            return t.replace(/^.*coc_coc_browser\/([\d.]+).*$/, "$1")
          },
          Kindle: function() {
            return t.replace(/^.*Version\/([\d.]+).*$/, "$1")
          },
          Iceweasel: function() {
            return t.replace(/^.*Iceweasel\/([\d.]+).*$/, "$1")
          },
          Konqueror: function() {
            return t.replace(/^.*Konqueror\/([\d.]+).*$/, "$1")
          },
          Iceape: function() {
            return t.replace(/^.*Iceape\/([\d.]+).*$/, "$1")
          },
          SeaMonkey: function() {
            return t.replace(/^.*SeaMonkey\/([\d.]+).*$/, "$1")
          },
          Epiphany: function() {
            return t.replace(/^.*Epiphany\/([\d.]+).*$/, "$1")
          },
          360: function() {
            return t.replace(/^.*QihooBrowser\/([\d.]+).*$/, "$1")
          },
          "360SE": function() {
            var e = t.replace(/^.*Chrome\/([\d]+).*$/, "$1");
            return {
              63: "10.0",
              55: "9.1",
              45: "8.1",
              42: "8.0",
              31: "7.0",
              21: "6.3"
            } [e] || e
          },
          "360EE": function() {
            var e = t.replace(/^.*Chrome\/([\d]+).*$/, "$1");
            return {
              69: "11.0",
              63: "9.5",
              55: "9.0",
              50: "8.7",
              30: "7.5"
            } [e] || e
          },
          Maxthon: function() {
            return t.replace(/^.*Maxthon\/([\d.]+).*$/, "$1")
          },
          QQBrowser: function() {
            return t.replace(/^.*QQBrowser\/([\d.]+).*$/, "$1")
          },
          QQ: function() {
            return t.replace(/^.*QQ\/([\d.]+).*$/, "$1")
          },
          Baidu: function() {
            return t.replace(/^.*BIDUBrowser[\s\/]([\d.]+).*$/, "$1")
          },
          UC: function() {
            return t.replace(/^.*UC?Browser\/([\d.]+).*$/, "$1")
          },
          Sogou: function() {
            return t.replace(/^.*SE ([\d.X]+).*$/, "$1").replace(/^.*SogouMobileBrowser\/([\d.]+).*$/, "$1")
          },
          Liebao: function() {
            var e = "";
            t.indexOf("LieBaoFast") > -1 && (e = t.replace(/^.*LieBaoFast\/([\d.]+).*$/, "$1"));
            var n = t.replace(/^.*Chrome\/([\d]+).*$/, "$1");
            return e || {
              57: "6.5",
              49: "6.0",
              46: "5.9",
              42: "5.3",
              39: "5.2",
              34: "5.0",
              29: "4.5",
              21: "4.0"
            } [n] || n
          },
          LBBROWSER: function() {
            var e = "";
            t.indexOf("LieBaoFast") > -1 && (e = t.replace(/^.*LieBaoFast\/([\d.]+).*$/, "$1"));
            var n = t.replace(/^.*Chrome\/([\d]+).*$/, "$1");
            return e || {
              57: "6.5",
              49: "6.0",
              46: "5.9",
              42: "5.3",
              39: "5.2",
              34: "5.0",
              29: "4.5",
              21: "4.0"
            } [n] || n
          },
          "2345Explorer": function() {
            return t.replace(/^.*2345Explorer\/([\d.]+).*$/, "$1")
          },
          "115Browser": function() {
            return t.replace(/^.*115Browser\/([\d.]+).*$/, "$1")
          },
          TheWorld: function() {
            return t.replace(/^.*TheWorld ([\d.]+).*$/, "$1")
          },
          XiaoMi: function() {
            return t.replace(/^.*MiuiBrowser\/([\d.]+).*$/, "$1")
          },
          Vivo: function() {
            return t.replace(/^.*VivoBrowser\/([\d.]+).*$/, "$1")
          },
          Quark: function() {
            return t.replace(/^.*Quark\/([\d.]+).*$/, "$1")
          },
          Qiyu: function() {
            return t.replace(/^.*Qiyu\/([\d.]+).*$/, "$1")
          },
          Wechat: function() {
            return t.replace(/^.*MicroMessenger\/([\d.]+).*$/, "$1")
          },
          WechatWork: function() {
            return t.replace(/^.*wxwork\/([\d.]+).*$/, "$1")
          },
          Taobao: function() {
            return t.replace(/^.*AliApp\(TB\/([\d.]+).*$/, "$1")
          },
          Alipay: function() {
            return t.replace(/^.*AliApp\(AP\/([\d.]+).*$/, "$1")
          },
          Weibo: function() {
            return t.replace(/^.*weibo__([\d.]+).*$/, "$1")
          },
          Douban: function() {
            return t.replace(/^.*com.douban.frodo\/([\d.]+).*$/, "$1")
          },
          Suning: function() {
            return t.replace(/^.*SNEBUY-APP([\d.]+).*$/, "$1")
          },
          iQiYi: function() {
            return t.replace(/^.*IqiyiVersion\/([\d.]+).*$/, "$1")
          },
          DingTalk: function() {
            return t.replace(/^.*DingTalk\/([\d.]+).*$/, "$1")
          },
          Huawei: function() {
            return t.replace(/^.*Version\/([\d.]+).*$/, "$1").replace(/^.*HuaweiBrowser\/([\d.]+).*$/, "$1").replace(/^.*HBPC\/([\d.]+).*$/, "$1")
          }
        };
        (e.browserVersion = "", a[e.browser] && (e.browserVersion = a[e.browser](), e.browserVersion === t && (e.browserVersion = "")), "Chrome" === e.browser && t.match(/\S+Browser/)) && (e.browser = null === (o = t.match(/\S+Browser/)) || void 0 === o ? void 0 : o[0], e.version = t.replace(/^.*Browser\/([\d.]+).*$/, "$1"));
        return {
          browser: e.browser,
          browserVersion: e.browserVersion
        }
      },
      getScreenSize: function() {
        var e, t, n, r;
        return {
          width: (null === (e = Rc.screen) || void 0 === e ? void 0 : e.width) || Rc.innerWidth || (null === (t = document) || void 0 === t || null === (t = t.body) || void 0 === t ? void 0 : t.clientWidth) || 0,
          height: (null === (n = Rc.screen) || void 0 === n ? void 0 : n.height) || Rc.innerHeight || (null === (r = document) || void 0 === r || null === (r = r.body) || void 0 === r ? void 0 : r.clientHeight) || 0
        }
      }
    };
  $c.matchInfoMap();
  const Mc = {
    deviceType: $c.getDeviceType(),
    os: $c.getOS(),
    osVersion: $c.getOSVersion(),
    language: $c.getLanguage(),
    browserInfo: $c.getBrowserInfo(),
    screenSize: $c.getScreenSize()
  };

  function Lc(e) {
    const t = {
      1: "Mobile" === e.deviceType && "Android" === e.os,
      2: "Tablet" === e.deviceType && "Android" === e.os,
      3: "Mobile" === e.deviceType && "iOS" === e.os,
      4: "iPad" === e.deviceType,
      5: "Mac OS" === e.os,
      6: "Windows" === e.os
    };
    return +Object.keys(t).filter((e => t[e]))[0] || 0
  }

  function Nc(e) {
    const t = {
      1: "Android" === e.os,
      2: "iOS" === e.os,
      3: "Windows" === e.os,
      4: "Mac OS" === e.os
    };
    return +Object.keys(t).filter((e => t[e]))[0] || 0
  }

  function Bc() {
    const e = iu.Storage.getItem("distinct_id");
    if (e) return e;
    const t = iu.generateUUID();
    return iu.Storage.setItem("distinct_id", t), t
  }
  const Uc = ["_build_id", "_tenant_id", "_appkey", "_account_id", "_visitor_id", "_session_id", "_idfa", "_idfv", "_uuid", "_imei", "_imei2", "_gaid", "_oaid", "_android_id", "_package_type", "_out", "_upt", "_distinct_id", "_distinct_id_type"],
    Vc = ["_language", "_time_zone", "_manufacturer", "_platform", "_os_version", "_screen_width", "_screen_height", "_density", "_device_model", "_device_name", "_device_type", "_network_type", "_app_version", "_app_version_code", "_package_name", "_app_name", "_channel", "_lib", "_lib_version"];
  let Fc = "";

  function Wc(e) {
    let t = {};
    try {
      t = JSON.parse(e)
    } catch (e) {
      t = {}
    }
    if (iu.trackLogEvent({
        message: "app回调js",
        state: 12,
        callbackData: e,
        callbackName: Fc
      }), !iu.isObject(t)) return;
    if (iu.isObject(t.properties)) {
      const e = iu.getStateData("appData.properties");
      iu.setStateData({
        "appData.properties": Object.assign(e, Hc(Vc, t.properties))
      }), delete t.properties
    }
    const n = iu.getStateData("appData.outlayerData");
    iu.setStateData({
      "appData.outlayerData": Object.assign(n, Hc(Uc, t))
    })
  }

  function Hc(e, t) {
    const n = {};
    return e.forEach((e => {
      t.hasOwnProperty(e) && (n[e] = t[e])
    })), n
  }

  function Kc() {
    this.start_time = +new Date, this.page_hidden_status = !1, this.timer = null, this.current_page_url = document.referrer, this.url = location.href, this.title = document.title || "", this.max_duration = 432e6, this.endTimer = null
  }
  Kc.prototype.init = function() {
    this.addEventListener(), this.startEndTimer()
  }, Kc.prototype.refreshPageEndTimer = function() {
    this.timer && (clearTimeout(this.timer), this.timer = null), this.timer = setTimeout((() => {
      this.page_hidden_status = !1
    }), 5e3)
  }, Kc.prototype.refreshEndTimer = function() {
    let e = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
    this.endTimer && (clearTimeout(this.endTimer), this.endTimer = null), e && this.startEndTimer()
  }, Kc.prototype.startEndTimer = function() {
    this.endTimer = setTimeout((() => {
      this.sendEndEvent()
    }), 18e5)
  }, Kc.prototype.hiddenStatusHandler = function() {
    clearTimeout(this.timer), this.timer = null, this.page_hidden_status = !1
  }, Kc.prototype.pageStartHandler = function() {
    this.start_time = +new Date, this.url = location.href, this.title = document.title
  }, Kc.prototype.pageEndHandler = function() {
    let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
    this.page_hidden_status || (this.page_hidden_status = !0, this.sendEndEvent(e), this.refreshPageEndTimer())
  }, Kc.prototype.sendEndEvent = function(e) {
    const t = this.getPageDuration();
    iu.trackEvent("_appEnd", {
      _duration: t,
      _page_name: this.url,
      _page_url: this.url,
      _referrer_name: this.current_page_url,
      _referrer_url: this.current_page_url
    }, {
      isSendByBeacon: e
    }, {
      _event_type: 1
    })
  }, Kc.prototype.addEventListener = function() {
    this.addPageStartListener(), this.addPageSwitchListener(), this.addSinglePageListener(), this.addPageEndListener()
  }, Kc.prototype.addPageStartListener = function() {
    "onpageshow" in window && sc(window, "pageshow", (() => {
      this.pageStartHandler(), this.hiddenStatusHandler()
    }))
  }, Kc.prototype.addSinglePageListener = function() {
    Pc((e => {
      e !== location.href && (this.url = e, this.pageEndHandler(), this.current_page_url = this.url, this.pageStartHandler(), this.hiddenStatusHandler(), this.refreshEndTimer())
    }))
  }, Kc.prototype.addPageEndListener = function() {
    ["pagehide", "beforeunload", "unload"].forEach((e => {
      "on" + e in window && sc(window, e, (() => {
        this.pageEndHandler(!0), this.refreshEndTimer(!1)
      }))
    }))
  }, Kc.prototype.addPageSwitchListener = function() {
    ! function(e) {
      ({
        visibleHandler: "function" === iu.getType(e.visible) ? e.visible : function() {},
        hiddenHandler: "function" === iu.getType(e.hidden) ? e.hidden : function() {},
        visibilityChange: null,
        hidden: null,
        isSupport: function() {
          return void 0 !== document[this.hidden]
        },
        init: function() {
          void 0 !== document.hidden ? (this.hidden = "hidden", this.visibilityChange = "visibilitychange") : void 0 !== document.mozHidden ? (this.hidden = "mozHidden", this.visibilityChange = "mozvisibilitychange") : void 0 !== document.msHidden ? (this.hidden = "msHidden", this.visibilityChange = "msvisibilitychange") : void 0 !== document.webkitHidden && (this.hidden = "webkitHidden", this.visibilityChange = "webkitvisibilitychange"), this.listen()
        },
        listen: function() {
          if (this.isSupport()) {
            var e = this;
            sc(document, this.visibilityChange, (function() {
              document[e.hidden] ? e.hiddenHandler() : e.visibleHandler()
            }))
          } else sc(window, "focus", this.visibleHandler), sc(window, "blur", this.hiddenHandler)
        }
      }).init()
    }({
      visible: () => {
        this.pageStartHandler(), this.hiddenStatusHandler(), this.refreshEndTimer()
      },
      hidden: () => {
        this.url = location.href, this.title = document.title, this.pageEndHandler(), this.refreshEndTimer(!1)
      }
    })
  }, Kc.prototype.getPageDuration = function() {
    let e = +new Date - this.start_time;
    return (isNaN(e) || e < 0 || e > this.max_duration) && (e = 0), e
  };
  const qc = new Kc;
  return iu.extend({
    sdkInitData: function() {
      const e = {
        _distinct_id: Bc(),
        _distinct_id_type: Ac()
      };
      return e._ua = navigator.userAgent, e.properties = function() {
        var e;
        return {
          _browser: Mc.browserInfo.browser,
          _browser_version: Mc.browserInfo.browserVersion,
          _device_model: (null === (e = window) || void 0 === e || null === (e = e.navigator) || void 0 === e ? void 0 : e.platform) || "",
          _device_type: Lc(Mc),
          _os_version: Mc.osVersion,
          _screen_height: Mc.screenSize.height,
          _screen_width: Mc.screenSize.width,
          _platform: Nc(Mc),
          _app_platform: "web",
          _language: Mc.language
        }
      }(), e.properties._lib = 3, e.properties._page_title = document.title, e.properties._page_name = location.href, e.properties._page_url = location.href, e.properties._referrer_name = document.referrer, e.properties._referrer_url = document.referrer, e
    }(),
    initNativeApp: function() {
      Fc = "jssdk" + +new Date;
      const e = "sesdk://interface/getSEAppData?funcName=".concat(Fc);
      var t, n;
      window[Fc] = Wc, "iOS" === Mc.os ? function(e) {
        let t = document.createElement("iframe");
        t.setAttribute("src", e), t.setAttribute("style", "display:none;"), t.setAttribute("height", "0px"), t.setAttribute("width", "0px"), t.setAttribute("frameborder", "0"), document.body.appendChild(t), t.parentNode.removeChild(t), t = null
      }(e) : null === (t = window.SE_APP_JS_Bridge) || void 0 === t || null === (n = t.getSEAppData) || void 0 === n || n.call(t, e), iu.trackLogEvent({
        message: "js请求App",
        state: 11,
        callbackName: Fc
      })
    },
    normalizeInitConfig: e => {
      var t, n, r;
      return Ic({
        setDistinctIDCtx: null == e || null === (t = e.config) || void 0 === t ? void 0 : t.setDistinctIDCtx,
        enableDistinctIDCtx: null == e || null === (n = e.config) || void 0 === n ? void 0 : n.enableDistinctIDCtx,
        logEnabled: null == e || null === (r = e.config) || void 0 === r ? void 0 : r.logEnabled
      }), e
    }
  }), iu.NATIVE.ready((e => {
    var t;
    null !== (t = e.config) && void 0 !== t && t.isInApp || iu.waitToSendEvent((() => {
      iu.trackAppInstall(), iu.trackAppStart()
    })), Cc(e), qc.init()
  })), iu.NATIVE
}));
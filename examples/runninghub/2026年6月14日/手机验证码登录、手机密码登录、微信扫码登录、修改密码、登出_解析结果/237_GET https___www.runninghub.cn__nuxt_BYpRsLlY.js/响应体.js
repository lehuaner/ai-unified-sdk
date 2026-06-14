import {
  i6 as e,
  i7 as t,
  gT as o,
  gV as n,
  eS as r,
  Y as i,
  bP as l,
  a6 as a,
  r as s,
  E as c,
  I as u,
  af as d,
  hM as p,
  bX as f,
  fg as v,
  g9 as m,
  cx as g,
  a7 as h,
  cy as b,
  fj as w,
  ad as y,
  s as $,
  j as S,
  a9 as O,
  g as x,
  fb as I,
  c_ as C,
  a4 as P,
  aF as j,
  c3 as D,
  ar as R,
  w as F,
  i8 as k,
  i9 as T,
  ia as A,
  eZ as E,
  cn as U,
  f9 as L,
  ap as z,
  ae as M,
  ib as H,
  gA as B,
  ey as X,
  cj as _,
  bQ as N,
  bR as V,
  ic as q,
  bU as W,
  cl as G,
  cm as J,
  n as Y,
  fC as K,
  cr as Q,
  cs as Z,
  ac as ee,
  fp as te
} from "./DqA9KkXm.js";
import {
  D as oe
} from "./CwWrsgyK.js";
import {
  _ as ne
} from "./D6uxq2d4.js";
import {
  u as re
} from "./BNM_APa3.js";

function ie(e, t, o, n) {
  for (var r = -1, i = null == e ? 0 : e.length; ++r < i;) {
    var l = e[r];
    t(n, l, o(l), e)
  }
  return n
}
var le, ae = (le = function(o, n) {
  return o && e(o, n, t)
}, function(e, t) {
  if (null == e) return e;
  if (!o(e)) return le(e, t);
  for (var n = e.length, r = -1, i = Object(e); ++r < n && !1 !== t(i[r], r, i););
  return e
});

function se(e, t, o, n) {
  return ae(e, (function(e, r, i) {
    t(n, e, o(e), i)
  })), n
}
var ce, ue, de = (ce = function(e, t, o) {
    e[o ? 0 : 1].push(t)
  }, ue = function() {
    return [
      [],
      []
    ]
  }, function(e, t) {
    var o = r(e) ? ie : se,
      i = ue ? ue() : {};
    return o(e, ce, n(t), i)
  }),
  pe = {
    icon: {
      tag: "svg",
      attrs: {
        viewBox: "64 64 896 896",
        focusable: "false"
      },
      children: [{
        tag: "path",
        attrs: {
          d: "M360 184h-8c4.4 0 8-3.6 8-8v8h304v-8c0 4.4 3.6 8 8 8h-8v72h72v-80c0-35.3-28.7-64-64-64H352c-35.3 0-64 28.7-64 64v80h72v-72zm504 72H160c-17.7 0-32 14.3-32 32v32c0 4.4 3.6 8 8 8h60.4l24.7 523c1.6 34.1 29.8 61 63.9 61h454c34.2 0 62.3-26.8 63.9-61l24.7-523H888c4.4 0 8-3.6 8-8v-32c0-17.7-14.3-32-32-32zM731.3 840H292.7l-24.2-512h487l-24.2 512z"
        }
      }]
    },
    name: "delete",
    theme: "outlined"
  };

function fe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = null != arguments[t] ? Object(arguments[t]) : {},
      n = Object.keys(o);
    "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(o).filter((function(e) {
      return Object.getOwnPropertyDescriptor(o, e).enumerable
    })))), n.forEach((function(t) {
      ve(e, t, o[t])
    }))
  }
  return e
}

function ve(e, t, o) {
  return t in e ? Object.defineProperty(e, t, {
    value: o,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = o, e
}
var me = function(e, t) {
  var o = fe({}, e, t.attrs);
  return i(l, fe({}, o, {
    icon: pe
  }), null)
};

function ge(e) {
  const t = e.responseText || e.response;
  if (!t) return t;
  try {
    return JSON.parse(t)
  } catch (o) {
    return t
  }
}

function he(e) {
  const t = new XMLHttpRequest;
  e.onProgress && t.upload && (t.upload.onprogress = function(t) {
    t.total > 0 && (t.percent = t.loaded / t.total * 100), e.onProgress(t)
  });
  const o = new FormData;
  e.data && Object.keys(e.data).forEach((t => {
    const n = e.data[t];
    Array.isArray(n) ? n.forEach((e => {
      o.append(`${t}[]`, e)
    })) : o.append(t, n)
  })), e.file instanceof Blob ? o.append(e.filename, e.file, e.file.name) : o.append(e.filename, e.file), t.onerror = function(t) {
    e.onError(t)
  }, t.onload = function() {
    return t.status < 200 || t.status >= 300 ? e.onError(function(e, t) {
      const o = `cannot ${e.method} ${e.action} ${t.status}'`,
        n = new Error(o);
      return n.status = t.status, n.method = e.method, n.url = e.action, n
    }(e, t), ge(t)) : e.onSuccess(ge(t), t)
  }, t.open(e.method, e.action, !0), e.withCredentials && "withCredentials" in t && (t.withCredentials = !0);
  const n = e.headers || {};
  return null !== n["X-Requested-With"] && t.setRequestHeader("X-Requested-With", "XMLHttpRequest"), Object.keys(n).forEach((e => {
    null !== n[e] && t.setRequestHeader(e, n[e])
  })), t.send(o), {
    abort() {
      t.abort()
    }
  }
}
me.displayName = "DeleteOutlined", me.inheritAttrs = !1;
const be = +new Date;
let we = 0;

function ye() {
  return `vc-upload-${be}-${++we}`
}
const $e = (e, t) => {
  if (e && t) {
    const o = Array.isArray(t) ? t : t.split(","),
      n = e.name || "",
      r = e.type || "",
      i = r.replace(/\/.*$/, "");
    return o.some((e => {
      const t = e.trim();
      if (/^\*(\/\*)?$/.test(e)) return !0;
      if ("." === t.charAt(0)) {
        const e = n.toLowerCase(),
          o = t.toLowerCase();
        let r = [o];
        return ".jpg" !== o && ".jpeg" !== o || (r = [".jpg", ".jpeg"]), r.some((t => e.endsWith(t)))
      }
      return /\/\*$/.test(t) ? i === t.replace(/\/.*$/, "") : r === t || !!/^\w+$/.test(t)
    }))
  }
  return !0
};
const Se = (e, t, o) => {
    const n = (e, r) => {
      e.path = r || "", e.isFile ? e.file((n => {
        o(n) && (e.fullPath && !n.webkitRelativePath && (Object.defineProperties(n, {
          webkitRelativePath: {
            writable: !0
          }
        }), n.webkitRelativePath = e.fullPath.replace(/^\//, ""), Object.defineProperties(n, {
          webkitRelativePath: {
            writable: !1
          }
        })), t([n]))
      })) : e.isDirectory && function(e, t) {
        const o = e.createReader();
        let n = [];
        ! function e() {
          o.readEntries((o => {
            const r = Array.prototype.slice.apply(o);
            n = n.concat(r), r.length ? e() : t(n)
          }))
        }()
      }(e, (t => {
        t.forEach((t => {
          n(t, `${r}${e.name}/`)
        }))
      }))
    };
    e.forEach((e => {
      n(e.webkitGetAsEntry())
    }))
  },
  Oe = () => ({
    capture: [Boolean, String],
    multipart: {
      type: Boolean,
      default: void 0
    },
    name: String,
    disabled: {
      type: Boolean,
      default: void 0
    },
    componentTag: String,
    action: [String, Function],
    method: String,
    directory: {
      type: Boolean,
      default: void 0
    },
    data: [Object, Function],
    headers: Object,
    accept: String,
    multiple: {
      type: Boolean,
      default: void 0
    },
    onBatchStart: Function,
    onReject: Function,
    onStart: Function,
    onError: Function,
    onSuccess: Function,
    onProgress: Function,
    beforeUpload: Function,
    customRequest: Function,
    withCredentials: {
      type: Boolean,
      default: void 0
    },
    openFileDialogOnClick: {
      type: Boolean,
      default: void 0
    },
    prefixCls: String,
    id: String,
    onMouseenter: Function,
    onMouseleave: Function,
    onClick: Function
  });
var xe = function(e, t, o, n) {
    return new(o || (o = Promise))((function(r, i) {
      function l(e) {
        try {
          s(n.next(e))
        } catch (t) {
          i(t)
        }
      }

      function a(e) {
        try {
          s(n.throw(e))
        } catch (t) {
          i(t)
        }
      }

      function s(e) {
        var t;
        e.done ? r(e.value) : (t = e.value, t instanceof o ? t : new o((function(e) {
          e(t)
        }))).then(l, a)
      }
      s((n = n.apply(e, t || [])).next())
    }))
  },
  Ie = function(e, t) {
    var o = {};
    for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (o[n] = e[n]);
    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
      var r = 0;
      for (n = Object.getOwnPropertySymbols(e); r < n.length; r++) t.indexOf(n[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[r]) && (o[n[r]] = e[n[r]])
    }
    return o
  };
const Ce = a({
  compatConfig: {
    MODE: 3
  },
  name: "AjaxUploader",
  inheritAttrs: !1,
  props: Oe(),
  setup(e, t) {
    let {
      slots: o,
      attrs: n,
      expose: r
    } = t;
    const l = s(ye()),
      a = {},
      f = s();
    let v = !1;
    const m = (t, o) => xe(this, void 0, void 0, (function*() {
        const {
          beforeUpload: n
        } = e;
        let r = t;
        if (n) {
          try {
            r = yield n(t, o)
          } catch (p) {
            r = !1
          }
          if (!1 === r) return {
            origin: t,
            parsedFile: null,
            action: null,
            data: null
          }
        }
        const {
          action: i
        } = e;
        let l;
        l = "function" == typeof i ? yield i(t): i;
        const {
          data: a
        } = e;
        let s;
        s = "function" == typeof a ? yield a(t): a;
        const c = "object" != typeof r && "string" != typeof r || !r ? t : r;
        let u;
        u = c instanceof File ? c : new File([c], t.name, {
          type: t.type
        });
        const d = u;
        return d.uid = t.uid, {
          origin: t,
          data: s,
          parsedFile: d,
          action: l
        }
      })),
      g = e => {
        if (e) {
          const t = e.uid ? e.uid : e;
          a[t] && a[t].abort && a[t].abort(), delete a[t]
        } else Object.keys(a).forEach((e => {
          a[e] && a[e].abort && a[e].abort(), delete a[e]
        }))
      };
    c((() => {
      v = !0
    })), u((() => {
      v = !1, g()
    }));
    const h = t => {
        const o = [...t],
          n = o.map((e => (e.uid = ye(), m(e, o))));
        Promise.all(n).then((t => {
          const {
            onBatchStart: o
          } = e;
          null == o || o(t.map((e => {
            let {
              origin: t,
              parsedFile: o
            } = e;
            return {
              file: t,
              parsedFile: o
            }
          }))), t.filter((e => null !== e.parsedFile)).forEach((t => {
            (t => {
              let {
                data: o,
                origin: n,
                action: r,
                parsedFile: i
              } = t;
              if (!v) return;
              const {
                onStart: l,
                customRequest: s,
                name: c,
                headers: u,
                withCredentials: d,
                method: p
              } = e, {
                uid: f
              } = n, m = s || he, g = {
                action: r,
                filename: c,
                data: o,
                file: i,
                headers: u,
                withCredentials: d,
                method: p || "post",
                onProgress: t => {
                  const {
                    onProgress: o
                  } = e;
                  null == o || o(t, i)
                },
                onSuccess: (t, o) => {
                  const {
                    onSuccess: n
                  } = e;
                  null == n || n(t, i, o), delete a[f]
                },
                onError: (t, o) => {
                  const {
                    onError: n
                  } = e;
                  null == n || n(t, o, i), delete a[f]
                }
              };
              l(n), a[f] = m(g)
            })(t)
          }))
        }))
      },
      b = t => {
        const {
          accept: o,
          directory: n
        } = e, {
          files: r
        } = t.target, i = [...r].filter((e => !n || $e(e, o)));
        h(i), l.value = ye()
      },
      w = t => {
        const o = f.value;
        if (!o) return;
        const {
          onClick: n
        } = e;
        o.click(), n && n(t)
      },
      y = e => {
        "Enter" === e.key && w(e)
      },
      $ = t => {
        const {
          multiple: o
        } = e;
        if (t.preventDefault(), "dragover" !== t.type)
          if (e.directory) Se(Array.prototype.slice.call(t.dataTransfer.items), h, (t => $e(t, e.accept)));
          else {
            const n = de(Array.prototype.slice.call(t.dataTransfer.files), (t => $e(t, e.accept)));
            let r = n[0];
            const i = n[1];
            !1 === o && (r = r.slice(0, 1)), h(r), i.length && e.onReject && e.onReject(i)
          }
      };
    return r({
      abort: g
    }), () => {
      var t;
      const {
        componentTag: r,
        prefixCls: a,
        disabled: s,
        id: c,
        multiple: u,
        accept: v,
        capture: m,
        directory: g,
        openFileDialogOnClick: h,
        onMouseenter: S,
        onMouseleave: O
      } = e, x = Ie(e, ["componentTag", "prefixCls", "disabled", "id", "multiple", "accept", "capture", "directory", "openFileDialogOnClick", "onMouseenter", "onMouseleave"]), I = {
        [a]: !0,
        [`${a}-disabled`]: s,
        [n.class]: !!n.class
      }, C = g ? {
        directory: "directory",
        webkitdirectory: "webkitdirectory"
      } : {};
      return i(r, d(d({}, s ? {} : {
        onClick: h ? w : () => {},
        onKeydown: h ? y : () => {},
        onMouseenter: S,
        onMouseleave: O,
        onDrop: $,
        onDragover: $,
        tabindex: "0"
      }), {}, {
        class: I,
        role: "button",
        style: n.style
      }), {
        default: () => [i("input", d(d(d({}, p(x, {
          aria: !0,
          data: !0
        })), {}, {
          id: c,
          type: "file",
          ref: f,
          onClick: e => e.stopPropagation(),
          onCancel: e => e.stopPropagation(),
          key: l.value,
          style: {
            display: "none"
          },
          accept: v
        }, C), {}, {
          multiple: u,
          onChange: b
        }, null != m ? {
          capture: m
        } : {}), null), null === (t = o.default) || void 0 === t ? void 0 : t.call(o)]
      })
    }
  }
});

function Pe() {}
const je = a({
  compatConfig: {
    MODE: 3
  },
  name: "Upload",
  inheritAttrs: !1,
  props: f(Oe(), {
    componentTag: "span",
    prefixCls: "rc-upload",
    data: {},
    headers: {},
    name: "file",
    multipart: !1,
    onStart: Pe,
    onError: Pe,
    onSuccess: Pe,
    multiple: !1,
    beforeUpload: null,
    customRequest: null,
    withCredentials: !1,
    openFileDialogOnClick: !0
  }),
  setup(e, t) {
    let {
      slots: o,
      attrs: n,
      expose: r
    } = t;
    const l = s();
    return r({
      abort: e => {
        var t;
        null === (t = l.value) || void 0 === t || t.abort(e)
      }
    }), () => i(Ce, d(d(d({}, e), n), {}, {
      ref: l
    }), o)
  }
});
var De = {
  icon: {
    tag: "svg",
    attrs: {
      viewBox: "64 64 896 896",
      focusable: "false"
    },
    children: [{
      tag: "path",
      attrs: {
        d: "M779.3 196.6c-94.2-94.2-247.6-94.2-341.7 0l-261 260.8c-1.7 1.7-2.6 4-2.6 6.4s.9 4.7 2.6 6.4l36.9 36.9a9 9 0 0012.7 0l261-260.8c32.4-32.4 75.5-50.2 121.3-50.2s88.9 17.8 121.2 50.2c32.4 32.4 50.2 75.5 50.2 121.2 0 45.8-17.8 88.8-50.2 121.2l-266 265.9-43.1 43.1c-40.3 40.3-105.8 40.3-146.1 0-19.5-19.5-30.2-45.4-30.2-73s10.7-53.5 30.2-73l263.9-263.8c6.7-6.6 15.5-10.3 24.9-10.3h.1c9.4 0 18.1 3.7 24.7 10.3 6.7 6.7 10.3 15.5 10.3 24.9 0 9.3-3.7 18.1-10.3 24.7L372.4 653c-1.7 1.7-2.6 4-2.6 6.4s.9 4.7 2.6 6.4l36.9 36.9a9 9 0 0012.7 0l215.6-215.6c19.9-19.9 30.8-46.3 30.8-74.4s-11-54.6-30.8-74.4c-41.1-41.1-107.9-41-149 0L463 364 224.8 602.1A172.22 172.22 0 00174 724.8c0 46.3 18.1 89.8 50.8 122.5 33.9 33.8 78.3 50.7 122.7 50.7 44.4 0 88.8-16.9 122.6-50.7l309.2-309C824.8 492.7 850 432 850 367.5c.1-64.6-25.1-125.3-70.7-170.9z"
      }
    }]
  },
  name: "paper-clip",
  theme: "outlined"
};

function Re(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = null != arguments[t] ? Object(arguments[t]) : {},
      n = Object.keys(o);
    "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(o).filter((function(e) {
      return Object.getOwnPropertyDescriptor(o, e).enumerable
    })))), n.forEach((function(t) {
      Fe(e, t, o[t])
    }))
  }
  return e
}

function Fe(e, t, o) {
  return t in e ? Object.defineProperty(e, t, {
    value: o,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = o, e
}
var ke = function(e, t) {
  var o = Re({}, e, t.attrs);
  return i(l, Re({}, o, {
    icon: De
  }), null)
};
ke.displayName = "PaperClipOutlined", ke.inheritAttrs = !1;
var Te = {
  icon: function(e, t) {
    return {
      tag: "svg",
      attrs: {
        viewBox: "64 64 896 896",
        focusable: "false"
      },
      children: [{
        tag: "path",
        attrs: {
          d: "M928 160H96c-17.7 0-32 14.3-32 32v640c0 17.7 14.3 32 32 32h832c17.7 0 32-14.3 32-32V192c0-17.7-14.3-32-32-32zm-40 632H136v-39.9l138.5-164.3 150.1 178L658.1 489 888 761.6V792zm0-129.8L664.2 396.8c-3.2-3.8-9-3.8-12.2 0L424.6 666.4l-144-170.7c-3.2-3.8-9-3.8-12.2 0L136 652.7V232h752v430.2z",
          fill: e
        }
      }, {
        tag: "path",
        attrs: {
          d: "M424.6 765.8l-150.1-178L136 752.1V792h752v-30.4L658.1 489z",
          fill: t
        }
      }, {
        tag: "path",
        attrs: {
          d: "M136 652.7l132.4-157c3.2-3.8 9-3.8 12.2 0l144 170.7L652 396.8c3.2-3.8 9-3.8 12.2 0L888 662.2V232H136v420.7zM304 280a88 88 0 110 176 88 88 0 010-176z",
          fill: t
        }
      }, {
        tag: "path",
        attrs: {
          d: "M276 368a28 28 0 1056 0 28 28 0 10-56 0z",
          fill: t
        }
      }, {
        tag: "path",
        attrs: {
          d: "M304 456a88 88 0 100-176 88 88 0 000 176zm0-116c15.5 0 28 12.5 28 28s-12.5 28-28 28-28-12.5-28-28 12.5-28 28-28z",
          fill: e
        }
      }]
    }
  },
  name: "picture",
  theme: "twotone"
};

function Ae(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = null != arguments[t] ? Object(arguments[t]) : {},
      n = Object.keys(o);
    "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(o).filter((function(e) {
      return Object.getOwnPropertyDescriptor(o, e).enumerable
    })))), n.forEach((function(t) {
      Ee(e, t, o[t])
    }))
  }
  return e
}

function Ee(e, t, o) {
  return t in e ? Object.defineProperty(e, t, {
    value: o,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = o, e
}
var Ue = function(e, t) {
  var o = Ae({}, e, t.attrs);
  return i(l, Ae({}, o, {
    icon: Te
  }), null)
};
Ue.displayName = "PictureTwoTone", Ue.inheritAttrs = !1;
var Le = {
  icon: function(e, t) {
    return {
      tag: "svg",
      attrs: {
        viewBox: "64 64 896 896",
        focusable: "false"
      },
      children: [{
        tag: "path",
        attrs: {
          d: "M534 352V136H232v752h560V394H576a42 42 0 01-42-42z",
          fill: t
        }
      }, {
        tag: "path",
        attrs: {
          d: "M854.6 288.6L639.4 73.4c-6-6-14.1-9.4-22.6-9.4H192c-17.7 0-32 14.3-32 32v832c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V311.3c0-8.5-3.4-16.7-9.4-22.7zM602 137.8L790.2 326H602V137.8zM792 888H232V136h302v216a42 42 0 0042 42h216v494z",
          fill: e
        }
      }]
    }
  },
  name: "file",
  theme: "twotone"
};

function ze(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = null != arguments[t] ? Object(arguments[t]) : {},
      n = Object.keys(o);
    "function" == typeof Object.getOwnPropertySymbols && (n = n.concat(Object.getOwnPropertySymbols(o).filter((function(e) {
      return Object.getOwnPropertyDescriptor(o, e).enumerable
    })))), n.forEach((function(t) {
      Me(e, t, o[t])
    }))
  }
  return e
}

function Me(e, t, o) {
  return t in e ? Object.defineProperty(e, t, {
    value: o,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = o, e
}
var He = function(e, t) {
  var o = ze({}, e, t.attrs);
  return i(l, ze({}, o, {
    icon: Le
  }), null)
};

function Be() {
  return {
    capture: m([Boolean, String]),
    type: b(),
    name: String,
    defaultFileList: w(),
    fileList: w(),
    action: m([String, Function]),
    directory: h(),
    data: m([Object, Function]),
    method: b(),
    headers: g(),
    showUploadList: m([Boolean, Object]),
    multiple: h(),
    accept: String,
    beforeUpload: v(),
    onChange: v(),
    "onUpdate:fileList": v(),
    onDrop: v(),
    listType: b(),
    onPreview: v(),
    onDownload: v(),
    onReject: v(),
    onRemove: v(),
    remove: v(),
    supportServerRender: h(),
    disabled: h(),
    prefixCls: String,
    customRequest: v(),
    withCredentials: h(),
    openFileDialogOnClick: h(),
    locale: g(),
    id: String,
    previewFile: v(),
    transformFile: v(),
    iconRender: v(),
    isImageUrl: v(),
    progress: g(),
    itemRender: v(),
    maxCount: Number,
    height: m([Number, String]),
    removeIcon: v(),
    downloadIcon: v(),
    previewIcon: v()
  }
}

function Xe(e) {
  return y(y({}, e), {
    lastModified: e.lastModified,
    lastModifiedDate: e.lastModifiedDate,
    name: e.name,
    size: e.size,
    type: e.type,
    uid: e.uid,
    percent: 0,
    originFileObj: e
  })
}

function _e(e, t) {
  const o = [...t],
    n = o.findIndex((t => {
      let {
        uid: o
      } = t;
      return o === e.uid
    }));
  return -1 === n ? o.push(e) : o[n] = e, o
}

function Ne(e, t) {
  const o = void 0 !== e.uid ? "uid" : "name";
  return t.filter((t => t[o] === e[o]))[0]
}
He.displayName = "FileTwoTone", He.inheritAttrs = !1;
const Ve = e => 0 === e.indexOf("image/"),
  qe = 200;
const We = a({
    compatConfig: {
      MODE: 3
    },
    name: "ListItem",
    inheritAttrs: !1,
    props: {
      prefixCls: String,
      locale: g(void 0),
      file: g(),
      items: w(),
      listType: b(),
      isImgUrl: v(),
      showRemoveIcon: h(),
      showDownloadIcon: h(),
      showPreviewIcon: h(),
      removeIcon: v(),
      downloadIcon: v(),
      previewIcon: v(),
      iconRender: v(),
      actionIconRender: v(),
      itemRender: v(),
      onPreview: v(),
      onClose: v(),
      onDownload: v(),
      progress: g()
    },
    setup(e, t) {
      let {
        slots: o,
        attrs: n
      } = t;
      var r;
      const l = $(!1),
        a = $();
      c((() => {
        a.value = setTimeout((() => {
          l.value = !0
        }), 300)
      })), u((() => {
        clearTimeout(a.value)
      }));
      const s = $(null === (r = e.file) || void 0 === r ? void 0 : r.status);
      S((() => {
        var t;
        return null === (t = e.file) || void 0 === t ? void 0 : t.status
      }), (e => {
        "removed" !== e && (s.value = e)
      }));
      const {
        rootPrefixCls: p
      } = O("upload", e), f = x((() => I(`${p.value}-fade`)));
      return () => {
        var t, r;
        const {
          prefixCls: a,
          locale: c,
          listType: u,
          file: p,
          items: v,
          progress: m,
          iconRender: g = o.iconRender,
          actionIconRender: h = o.actionIconRender,
          itemRender: b = o.itemRender,
          isImgUrl: w,
          showPreviewIcon: y,
          showRemoveIcon: $,
          showDownloadIcon: S,
          previewIcon: O = o.previewIcon,
          removeIcon: x = o.removeIcon,
          downloadIcon: I = o.downloadIcon,
          onPreview: F,
          onDownload: k,
          onClose: T
        } = e, {
          class: A,
          style: E
        } = n, U = g({
          file: p
        });
        let L = i("div", {
          class: `${a}-text-icon`
        }, [U]);
        if ("picture" === u || "picture-card" === u)
          if ("uploading" === s.value || !p.thumbUrl && !p.url) {
            const e = {
              [`${a}-list-item-thumbnail`]: !0,
              [`${a}-list-item-file`]: "uploading" !== s.value
            };
            L = i("div", {
              class: e
            }, [U])
          } else {
            const e = (null == w ? void 0 : w(p)) ? i("img", {
                src: p.thumbUrl || p.url,
                alt: p.name,
                class: `${a}-list-item-image`,
                crossorigin: p.crossOrigin
              }, null) : U,
              t = {
                [`${a}-list-item-thumbnail`]: !0,
                [`${a}-list-item-file`]: w && !w(p)
              };
            L = i("a", {
              class: t,
              onClick: e => F(p, e),
              href: p.url || p.thumbUrl,
              target: "_blank",
              rel: "noopener noreferrer"
            }, [e])
          } const z = {
            [`${a}-list-item`]: !0,
            [`${a}-list-item-${s.value}`]: !0
          },
          M = "string" == typeof p.linkProps ? JSON.parse(p.linkProps) : p.linkProps,
          H = $ ? h({
            customIcon: x ? x({
              file: p
            }) : i(me, null, null),
            callback: () => T(p),
            prefixCls: a,
            title: c.removeFile
          }) : null,
          B = S && "done" === s.value ? h({
            customIcon: I ? I({
              file: p
            }) : i(oe, null, null),
            callback: () => k(p),
            prefixCls: a,
            title: c.downloadFile
          }) : null,
          X = "picture-card" !== u && i("span", {
            key: "download-delete",
            class: [`${a}-list-item-actions`, {
              picture: "picture" === u
            }]
          }, [B, H]),
          _ = `${a}-list-item-name`,
          N = p.url ? [i("a", d(d({
            key: "view",
            target: "_blank",
            rel: "noopener noreferrer",
            class: _,
            title: p.name
          }, M), {}, {
            href: p.url,
            onClick: e => F(p, e)
          }), [p.name]), X] : [i("span", {
            key: "view",
            class: _,
            onClick: e => F(p, e),
            title: p.name
          }, [p.name]), X],
          V = y ? i("a", {
            href: p.url || p.thumbUrl,
            target: "_blank",
            rel: "noopener noreferrer",
            style: p.url || p.thumbUrl ? void 0 : {
              pointerEvents: "none",
              opacity: .5
            },
            onClick: e => F(p, e),
            title: c.previewFile
          }, [O ? O({
            file: p
          }) : i(C, null, null)]) : null,
          q = "picture-card" === u && "uploading" !== s.value && i("span", {
            class: `${a}-list-item-actions`
          }, [V, "done" === s.value && B, H]),
          W = i("div", {
            class: z
          }, [L, N, q, l.value && i(P, f.value, {
            default: () => [j(i("div", {
              class: `${a}-list-item-progress`
            }, ["percent" in p ? i(ne, d(d({}, m), {}, {
              type: "line",
              percent: p.percent
            }), null) : null]), [
              [D, "uploading" === s.value]
            ])]
          })]),
          G = {
            [`${a}-list-item-container`]: !0,
            [`${A}`]: !!A
          },
          J = p.response && "string" == typeof p.response ? p.response : (null === (t = p.error) || void 0 === t ? void 0 : t.statusText) || (null === (r = p.error) || void 0 === r ? void 0 : r.message) || c.uploadError,
          Y = "error" === s.value ? i(R, {
            title: J,
            getPopupContainer: e => e.parentNode
          }, {
            default: () => [W]
          }) : W;
        return i("div", {
          class: G,
          style: E
        }, [b ? b({
          originNode: Y,
          file: p,
          fileList: v,
          actions: {
            download: k.bind(null, p),
            preview: F.bind(null, p),
            remove: T.bind(null, p)
          }
        }) : Y])
      }
    }
  }),
  Ge = (e, t) => {
    let {
      slots: o
    } = t;
    var n;
    return M(null === (n = o.default) || void 0 === n ? void 0 : n.call(o))[0]
  },
  Je = a({
    compatConfig: {
      MODE: 3
    },
    name: "AUploadList",
    props: f({
      listType: b(),
      onPreview: v(),
      onDownload: v(),
      onRemove: v(),
      items: w(),
      progress: g(),
      prefixCls: b(),
      showRemoveIcon: h(),
      showDownloadIcon: h(),
      showPreviewIcon: h(),
      removeIcon: v(),
      downloadIcon: v(),
      previewIcon: v(),
      locale: g(void 0),
      previewFile: v(),
      iconRender: v(),
      isImageUrl: v(),
      appendAction: v(),
      appendActionVisible: h(),
      itemRender: v()
    }, {
      listType: "text",
      progress: {
        strokeWidth: 2,
        showInfo: !1
      },
      showRemoveIcon: !0,
      showDownloadIcon: !1,
      showPreviewIcon: !0,
      previewFile: function(e) {
        return new Promise((t => {
          if (!e.type || !Ve(e.type)) return void t("");
          const o = document.createElement("canvas");
          o.width = qe, o.height = qe, o.style.cssText = "position: fixed; left: 0; top: 0; width: 200px; height: 200px; z-index: 9999; display: none;", document.body.appendChild(o);
          const n = o.getContext("2d"),
            r = new Image;
          if (r.onload = () => {
              const {
                width: e,
                height: i
              } = r;
              let l = qe,
                a = qe,
                s = 0,
                c = 0;
              e > i ? (a = i * (qe / e), c = -(a - l) / 2) : (l = e * (qe / i), s = -(l - a) / 2), n.drawImage(r, s, c, l, a);
              const u = o.toDataURL();
              document.body.removeChild(o), t(u)
            }, r.crossOrigin = "anonymous", e.type.startsWith("image/svg+xml")) {
            const t = new FileReader;
            t.addEventListener("load", (() => {
              t.result && (r.src = t.result)
            })), t.readAsDataURL(e)
          } else r.src = window.URL.createObjectURL(e)
        }))
      },
      isImageUrl: e => {
        if (e.type && !e.thumbUrl) return Ve(e.type);
        const t = e.thumbUrl || e.url || "",
          o = function() {
            const e = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "").split("/"),
              t = e[e.length - 1].split(/#|\?/)[0];
            return (/\.[^./\\]*$/.exec(t) || [""])[0]
          }(t);
        return !(!/^data:image\//.test(t) && !/(webp|svg|png|gif|jpg|jpeg|jfif|bmp|dpg|ico)$/i.test(o)) || !/^data:/.test(t) && !o
      },
      items: [],
      appendActionVisible: !0
    }),
    setup(e, t) {
      let {
        slots: o,
        expose: n
      } = t;
      const r = $(!1);
      c((() => {
        r.value
      }));
      const l = $([]);
      S((() => e.items), (function() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        l.value = e.slice()
      }), {
        immediate: !0,
        deep: !0
      }), F((() => {
        if ("picture" !== e.listType && "picture-card" !== e.listType) return;
        let t = !1;
        (e.items || []).forEach(((o, n) => {
          "undefined" != typeof document && "undefined" != typeof window && window.FileReader && window.File && (o.originFileObj instanceof File || o.originFileObj instanceof Blob) && void 0 === o.thumbUrl && (o.thumbUrl = "", e.previewFile && e.previewFile(o.originFileObj).then((e => {
            const r = e || "";
            r !== o.thumbUrl && (l.value[n].thumbUrl = r, t = !0)
          })))
        })), t && k(l)
      }));
      const a = (t, o) => {
          if (e.onPreview) return null == o || o.preventDefault(), e.onPreview(t)
        },
        s = t => {
          "function" == typeof e.onDownload ? e.onDownload(t) : t.url && window.open(t.url)
        },
        u = t => {
          var o;
          null === (o = e.onRemove) || void 0 === o || o.call(e, t)
        },
        p = t => {
          let {
            file: n
          } = t;
          const r = e.iconRender || o.iconRender;
          if (r) return r({
            file: n,
            listType: e.listType
          });
          const l = "uploading" === n.status,
            a = e.isImageUrl && e.isImageUrl(n) ? i(Ue, null, null) : i(He, null, null);
          let s = i(l ? U : ke, null, null);
          return "picture" === e.listType ? s = l ? i(U, null, null) : a : "picture-card" === e.listType && (s = l ? e.locale.uploading : a), s
        },
        f = e => {
          const {
            customIcon: t,
            callback: o,
            prefixCls: n,
            title: r
          } = e, l = {
            type: "text",
            size: "small",
            title: r,
            onClick: () => {
              o()
            },
            class: `${n}-list-item-action`
          };
          return L(t) ? i(z, l, {
            icon: () => t
          }) : i(z, l, {
            default: () => [i("span", null, [t])]
          })
        };
      n({
        handlePreview: a,
        handleDownload: s
      });
      const {
        prefixCls: v,
        rootPrefixCls: m
      } = O("upload", e), g = x((() => ({
        [`${v.value}-list`]: !0,
        [`${v.value}-list-${e.listType}`]: !0
      }))), h = x((() => {
        const t = y({}, T(`${m.value}-motion-collapse`));
        delete t.onAfterAppear, delete t.onAfterEnter, delete t.onAfterLeave;
        const o = y(y({}, A(`${v.value}-${"picture-card"===e.listType?"animate-inline":"animate"}`)), {
          class: g.value,
          appear: r.value
        });
        return "picture-card" !== e.listType ? y(y({}, t), o) : o
      }));
      return () => {
        const {
          listType: t,
          locale: n,
          isImageUrl: r,
          showPreviewIcon: c,
          showRemoveIcon: m,
          showDownloadIcon: g,
          removeIcon: b,
          previewIcon: w,
          downloadIcon: $,
          progress: S,
          appendAction: O,
          itemRender: x,
          appendActionVisible: I
        } = e, C = null == O ? void 0 : O(), P = l.value;
        return i(E, d(d({}, h.value), {}, {
          tag: "div"
        }), {
          default: () => [P.map((e => {
            const {
              uid: l
            } = e;
            return i(We, {
              key: l,
              locale: n,
              prefixCls: v.value,
              file: e,
              items: P,
              progress: S,
              listType: t,
              isImgUrl: r,
              showPreviewIcon: c,
              showRemoveIcon: m,
              showDownloadIcon: g,
              onPreview: a,
              onDownload: s,
              onClose: u,
              removeIcon: b,
              previewIcon: w,
              downloadIcon: $,
              itemRender: x
            }, y(y({}, o), {
              iconRender: p,
              actionIconRender: f
            }))
          })), O ? j(i(Ge, {
            key: "__ant_upload_appendAction"
          }, {
            default: () => C
          }), [
            [D, !!I]
          ]) : null]
        })
      }
    }
  }),
  Ye = e => {
    const {
      componentCls: t,
      iconCls: o
    } = e;
    return {
      [`${t}-wrapper`]: {
        [`${t}-drag`]: {
          position: "relative",
          width: "100%",
          height: "100%",
          textAlign: "center",
          background: e.colorFillAlter,
          border: `${e.lineWidth}px dashed ${e.colorBorder}`,
          borderRadius: e.borderRadiusLG,
          cursor: "pointer",
          transition: `border-color ${e.motionDurationSlow}`,
          [t]: {
            padding: `${e.padding}px 0`
          },
          [`${t}-btn`]: {
            display: "table",
            width: "100%",
            height: "100%",
            outline: "none"
          },
          [`${t}-drag-container`]: {
            display: "table-cell",
            verticalAlign: "middle"
          },
          [`&:not(${t}-disabled):hover`]: {
            borderColor: e.colorPrimaryHover
          },
          [`p${t}-drag-icon`]: {
            marginBottom: e.margin,
            [o]: {
              color: e.colorPrimary,
              fontSize: e.uploadThumbnailSize
            }
          },
          [`p${t}-text`]: {
            margin: `0 0 ${e.marginXXS}px`,
            color: e.colorTextHeading,
            fontSize: e.fontSizeLG
          },
          [`p${t}-hint`]: {
            color: e.colorTextDescription,
            fontSize: e.fontSize
          },
          [`&${t}-disabled`]: {
            cursor: "not-allowed",
            [`p${t}-drag-icon ${o},\n            p${t}-text,\n            p${t}-hint\n          `]: {
              color: e.colorTextDisabled
            }
          }
        }
      }
    }
  },
  Ke = e => {
    const {
      componentCls: t,
      antCls: o,
      iconCls: n,
      fontSize: r,
      lineHeight: i
    } = e, l = `${t}-list-item`, a = `${l}-actions`, s = `${l}-action`, c = Math.round(r * i);
    return {
      [`${t}-wrapper`]: {
        [`${t}-list`]: y(y({}, H()), {
          lineHeight: e.lineHeight,
          [l]: {
            position: "relative",
            height: e.lineHeight * r,
            marginTop: e.marginXS,
            fontSize: r,
            display: "flex",
            alignItems: "center",
            transition: `background-color ${e.motionDurationSlow}`,
            "&:hover": {
              backgroundColor: e.controlItemBgHover
            },
            [`${l}-name`]: y(y({}, B), {
              padding: `0 ${e.paddingXS}px`,
              lineHeight: i,
              flex: "auto",
              transition: `all ${e.motionDurationSlow}`
            }),
            [a]: {
              [s]: {
                opacity: 0
              },
              [`${s}${o}-btn-sm`]: {
                height: c,
                border: 0,
                lineHeight: 1,
                "> span": {
                  transform: "scale(1)"
                }
              },
              [`\n              ${s}:focus,\n              &.picture ${s}\n            `]: {
                opacity: 1
              },
              [n]: {
                color: e.colorTextDescription,
                transition: `all ${e.motionDurationSlow}`
              },
              [`&:hover ${n}`]: {
                color: e.colorText
              }
            },
            [`${t}-icon ${n}`]: {
              color: e.colorTextDescription,
              fontSize: r
            },
            [`${l}-progress`]: {
              position: "absolute",
              bottom: -e.uploadProgressOffset,
              width: "100%",
              paddingInlineStart: r + e.paddingXS,
              fontSize: r,
              lineHeight: 0,
              pointerEvents: "none",
              "> div": {
                margin: 0
              }
            }
          },
          [`${l}:hover ${s}`]: {
            opacity: 1,
            color: e.colorText
          },
          [`${l}-error`]: {
            color: e.colorError,
            [`${l}-name, ${t}-icon ${n}`]: {
              color: e.colorError
            },
            [a]: {
              [`${n}, ${n}:hover`]: {
                color: e.colorError
              },
              [s]: {
                opacity: 1
              }
            }
          },
          [`${t}-list-item-container`]: {
            transition: `opacity ${e.motionDurationSlow}, height ${e.motionDurationSlow}`,
            "&::before": {
              display: "table",
              width: 0,
              height: 0,
              content: '""'
            }
          }
        })
      }
    }
  },
  Qe = new X("uploadAnimateInlineIn", {
    from: {
      width: 0,
      height: 0,
      margin: 0,
      padding: 0,
      opacity: 0
    }
  }),
  Ze = new X("uploadAnimateInlineOut", {
    to: {
      width: 0,
      height: 0,
      margin: 0,
      padding: 0,
      opacity: 0
    }
  }),
  et = e => {
    const {
      componentCls: t
    } = e, o = `${t}-animate-inline`;
    return [{
      [`${t}-wrapper`]: {
        [`${o}-appear, ${o}-enter, ${o}-leave`]: {
          animationDuration: e.motionDurationSlow,
          animationTimingFunction: e.motionEaseInOutCirc,
          animationFillMode: "forwards"
        },
        [`${o}-appear, ${o}-enter`]: {
          animationName: Qe
        },
        [`${o}-leave`]: {
          animationName: Ze
        }
      }
    }, Qe, Ze]
  },
  tt = e => {
    const {
      componentCls: t,
      iconCls: o,
      uploadThumbnailSize: n,
      uploadProgressOffset: r
    } = e, i = `${t}-list`, l = `${i}-item`;
    return {
      [`${t}-wrapper`]: {
        [`${i}${i}-picture, ${i}${i}-picture-card`]: {
          [l]: {
            position: "relative",
            height: n + 2 * e.lineWidth + 2 * e.paddingXS,
            padding: e.paddingXS,
            border: `${e.lineWidth}px ${e.lineType} ${e.colorBorder}`,
            borderRadius: e.borderRadiusLG,
            "&:hover": {
              background: "transparent"
            },
            [`${l}-thumbnail`]: y(y({}, B), {
              width: n,
              height: n,
              lineHeight: `${n+e.paddingSM}px`,
              textAlign: "center",
              flex: "none",
              [o]: {
                fontSize: e.fontSizeHeading2,
                color: e.colorPrimary
              },
              img: {
                display: "block",
                width: "100%",
                height: "100%",
                overflow: "hidden"
              }
            }),
            [`${l}-progress`]: {
              bottom: r,
              width: `calc(100% - ${2*e.paddingSM}px)`,
              marginTop: 0,
              paddingInlineStart: n + e.paddingXS
            }
          },
          [`${l}-error`]: {
            borderColor: e.colorError,
            [`${l}-thumbnail ${o}`]: {
              "svg path[fill='#e6f7ff']": {
                fill: e.colorErrorBg
              },
              "svg path[fill='#1890ff']": {
                fill: e.colorError
              }
            }
          },
          [`${l}-uploading`]: {
            borderStyle: "dashed",
            [`${l}-name`]: {
              marginBottom: r
            }
          }
        }
      }
    }
  },
  ot = e => {
    const {
      componentCls: t,
      iconCls: o,
      fontSizeLG: n,
      colorTextLightSolid: r
    } = e, i = `${t}-list`, l = `${i}-item`, a = e.uploadPicCardSize;
    return {
      [`${t}-wrapper${t}-picture-card-wrapper`]: y(y({}, H()), {
        display: "inline-block",
        width: "100%",
        [`${t}${t}-select`]: {
          width: a,
          height: a,
          marginInlineEnd: e.marginXS,
          marginBottom: e.marginXS,
          textAlign: "center",
          verticalAlign: "top",
          backgroundColor: e.colorFillAlter,
          border: `${e.lineWidth}px dashed ${e.colorBorder}`,
          borderRadius: e.borderRadiusLG,
          cursor: "pointer",
          transition: `border-color ${e.motionDurationSlow}`,
          [`> ${t}`]: {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            textAlign: "center"
          },
          [`&:not(${t}-disabled):hover`]: {
            borderColor: e.colorPrimary
          }
        },
        [`${i}${i}-picture-card`]: {
          [`${i}-item-container`]: {
            display: "inline-block",
            width: a,
            height: a,
            marginBlock: `0 ${e.marginXS}px`,
            marginInline: `0 ${e.marginXS}px`,
            verticalAlign: "top"
          },
          "&::after": {
            display: "none"
          },
          [l]: {
            height: "100%",
            margin: 0,
            "&::before": {
              position: "absolute",
              zIndex: 1,
              width: `calc(100% - ${2*e.paddingXS}px)`,
              height: `calc(100% - ${2*e.paddingXS}px)`,
              backgroundColor: e.colorBgMask,
              opacity: 0,
              transition: `all ${e.motionDurationSlow}`,
              content: '" "'
            }
          },
          [`${l}:hover`]: {
            [`&::before, ${l}-actions`]: {
              opacity: 1
            }
          },
          [`${l}-actions`]: {
            position: "absolute",
            insetInlineStart: 0,
            zIndex: 10,
            width: "100%",
            whiteSpace: "nowrap",
            textAlign: "center",
            opacity: 0,
            transition: `all ${e.motionDurationSlow}`,
            [`${o}-eye, ${o}-download, ${o}-delete`]: {
              zIndex: 10,
              width: n,
              margin: `0 ${e.marginXXS}px`,
              fontSize: n,
              cursor: "pointer",
              transition: `all ${e.motionDurationSlow}`
            }
          },
          [`${l}-actions, ${l}-actions:hover`]: {
            [`${o}-eye, ${o}-download, ${o}-delete`]: {
              color: new _(r).setAlpha(.65).toRgbString(),
              "&:hover": {
                color: r
              }
            }
          },
          [`${l}-thumbnail, ${l}-thumbnail img`]: {
            position: "static",
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "contain"
          },
          [`${l}-name`]: {
            display: "none",
            textAlign: "center"
          },
          [`${l}-file + ${l}-name`]: {
            position: "absolute",
            bottom: e.margin,
            display: "block",
            width: `calc(100% - ${2*e.paddingXS}px)`
          },
          [`${l}-uploading`]: {
            [`&${l}`]: {
              backgroundColor: e.colorFillAlter
            },
            [`&::before, ${o}-eye, ${o}-download, ${o}-delete`]: {
              display: "none"
            }
          },
          [`${l}-progress`]: {
            bottom: e.marginXL,
            width: `calc(100% - ${2*e.paddingXS}px)`,
            paddingInlineStart: 0
          }
        }
      })
    }
  },
  nt = e => {
    const {
      componentCls: t
    } = e;
    return {
      [`${t}-rtl`]: {
        direction: "rtl"
      }
    }
  },
  rt = e => {
    const {
      componentCls: t,
      colorTextDisabled: o
    } = e;
    return {
      [`${t}-wrapper`]: y(y({}, W(e)), {
        [t]: {
          outline: 0,
          "input[type='file']": {
            cursor: "pointer"
          }
        },
        [`${t}-select`]: {
          display: "inline-block"
        },
        [`${t}-disabled`]: {
          color: o,
          cursor: "not-allowed"
        }
      })
    }
  },
  it = N("Upload", (e => {
    const {
      fontSizeHeading3: t,
      fontSize: o,
      lineHeight: n,
      lineWidth: r,
      controlHeightLG: i
    } = e, l = Math.round(o * n), a = V(e, {
      uploadThumbnailSize: 2 * t,
      uploadProgressOffset: l / 2 + r,
      uploadPicCardSize: 2.55 * i
    });
    return [rt(a), Ye(a), tt(a), ot(a), Ke(a), et(a), nt(a), q(a)]
  }));
var lt = function(e, t, o, n) {
    return new(o || (o = Promise))((function(r, i) {
      function l(e) {
        try {
          s(n.next(e))
        } catch (t) {
          i(t)
        }
      }

      function a(e) {
        try {
          s(n.throw(e))
        } catch (t) {
          i(t)
        }
      }

      function s(e) {
        var t;
        e.done ? r(e.value) : (t = e.value, t instanceof o ? t : new o((function(e) {
          e(t)
        }))).then(l, a)
      }
      s((n = n.apply(e, t || [])).next())
    }))
  },
  at = function(e, t) {
    var o = {};
    for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (o[n] = e[n]);
    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
      var r = 0;
      for (n = Object.getOwnPropertySymbols(e); r < n.length; r++) t.indexOf(n[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[r]) && (o[n[r]] = e[n[r]])
    }
    return o
  };
const st = `__LIST_IGNORE_${Date.now()}__`,
  ct = a({
    compatConfig: {
      MODE: 3
    },
    name: "AUpload",
    inheritAttrs: !1,
    props: f(Be(), {
      type: "select",
      multiple: !1,
      action: "",
      data: {},
      accept: "",
      showUploadList: !0,
      listType: "text",
      supportServerRender: !0
    }),
    setup(e, t) {
      let {
        slots: o,
        attrs: n,
        expose: r
      } = t;
      const l = G(),
        {
          prefixCls: a,
          direction: u,
          disabled: p
        } = O("upload", e),
        [f, v] = it(a),
        m = J(),
        g = x((() => {
          var e;
          return null !== (e = p.value) && void 0 !== e ? e : m.value
        })),
        [h, b] = re(e.defaultFileList || [], {
          value: Y(e, "fileList"),
          postState: e => {
            const t = Date.now();
            return (null != e ? e : []).map(((e, o) => (e.uid || Object.isFrozen(e) || (e.uid = `__AUTO__${t}_${o}__`), e)))
          }
        }),
        w = s("drop"),
        $ = s(null);
      c((() => {
        K(void 0 !== e.fileList || void 0 === n.value, "Upload", "`value` is not a valid prop, do you mean `fileList`?"), K(void 0 === e.transformFile, "Upload", "`transformFile` is deprecated. Please use `beforeUpload` directly."), K(void 0 === e.remove, "Upload", "`remove` props is deprecated. Please use `remove` event.")
      }));
      const S = (t, o, n) => {
          var r, i;
          let a = [...o];
          1 === e.maxCount ? a = a.slice(-1) : e.maxCount && (a = a.slice(0, e.maxCount)), b(a);
          const s = {
            file: t,
            fileList: a
          };
          n && (s.event = n), null === (r = e["onUpdate:fileList"]) || void 0 === r || r.call(e, s.fileList), null === (i = e.onChange) || void 0 === i || i.call(e, s), l.onFieldChange()
        },
        I = (t, o) => lt(this, void 0, void 0, (function*() {
          const {
            beforeUpload: n,
            transformFile: r
          } = e;
          let i = t;
          if (n) {
            const e = yield n(t, o);
            if (!1 === e) return !1;
            if (delete t[st], e === st) return Object.defineProperty(t, st, {
              value: !0,
              configurable: !0
            }), !1;
            "object" == typeof e && e && (i = e)
          }
          return r && (i = yield r(i)), i
        })),
        C = e => {
          const t = e.filter((e => !e.file[st]));
          if (!t.length) return;
          const o = t.map((e => Xe(e.file)));
          let n = [...h.value];
          o.forEach((e => {
            n = _e(e, n)
          })), o.forEach(((e, o) => {
            let r = e;
            if (t[o].parsedFile) e.status = "uploading";
            else {
              const {
                originFileObj: t
              } = e;
              let o;
              try {
                o = new File([t], t.name, {
                  type: t.type
                })
              } catch (i) {
                o = new Blob([t], {
                  type: t.type
                }), o.name = t.name, o.lastModifiedDate = new Date, o.lastModified = (new Date).getTime()
              }
              o.uid = e.uid, r = o
            }
            S(r, n)
          }))
        },
        P = (e, t, o) => {
          try {
            "string" == typeof e && (e = JSON.parse(e))
          } catch (i) {}
          if (!Ne(t, h.value)) return;
          const n = Xe(t);
          n.status = "done", n.percent = 100, n.response = e, n.xhr = o;
          const r = _e(n, h.value);
          S(n, r)
        },
        j = (e, t) => {
          if (!Ne(t, h.value)) return;
          const o = Xe(t);
          o.status = "uploading", o.percent = e.percent;
          const n = _e(o, h.value);
          S(o, n, e)
        },
        D = (e, t, o) => {
          if (!Ne(o, h.value)) return;
          const n = Xe(o);
          n.error = e, n.response = t, n.status = "error";
          const r = _e(n, h.value);
          S(n, r)
        },
        R = t => {
          let o;
          const n = e.onRemove || e.remove;
          Promise.resolve("function" == typeof n ? n(t) : n).then((e => {
            var n, r;
            if (!1 === e) return;
            const i = function(e, t) {
              const o = void 0 !== e.uid ? "uid" : "name",
                n = t.filter((t => t[o] !== e[o]));
              return n.length === t.length ? null : n
            }(t, h.value);
            i && (o = y(y({}, t), {
              status: "removed"
            }), null === (n = h.value) || void 0 === n || n.forEach((e => {
              const t = void 0 !== o.uid ? "uid" : "name";
              e[t] !== o[t] || Object.isFrozen(e) || (e.status = "removed")
            })), null === (r = $.value) || void 0 === r || r.abort(o), S(o, i))
          }))
        },
        F = t => {
          var o;
          w.value = t.type, "drop" === t.type && (null === (o = e.onDrop) || void 0 === o || o.call(e, t))
        };
      r({
        onBatchStart: C,
        onSuccess: P,
        onProgress: j,
        onError: D,
        fileList: h,
        upload: $
      });
      const [k] = Q("Upload", Z.Upload, x((() => e.locale))), T = (t, n) => {
        const {
          removeIcon: r,
          previewIcon: l,
          downloadIcon: s,
          previewFile: c,
          onPreview: u,
          onDownload: d,
          isImageUrl: p,
          progress: f,
          itemRender: v,
          iconRender: m,
          showUploadList: b
        } = e, {
          showDownloadIcon: w,
          showPreviewIcon: $,
          showRemoveIcon: S
        } = "boolean" == typeof b ? {} : b;
        return b ? i(Je, {
          prefixCls: a.value,
          listType: e.listType,
          items: h.value,
          previewFile: c,
          onPreview: u,
          onDownload: d,
          onRemove: R,
          showRemoveIcon: !g.value && S,
          showPreviewIcon: $,
          showDownloadIcon: w,
          removeIcon: r,
          previewIcon: l,
          downloadIcon: s,
          iconRender: m,
          locale: k.value,
          isImageUrl: p,
          progress: f,
          itemRender: v,
          appendActionVisible: n,
          appendAction: t
        }, y({}, o)) : null == t ? void 0 : t()
      };
      return () => {
        var t, r, s;
        const {
          listType: c,
          type: p
        } = e, {
          class: m,
          style: b
        } = n, S = at(n, ["class", "style"]), O = y(y(y({
          onBatchStart: C,
          onError: D,
          onProgress: j,
          onSuccess: P
        }, S), e), {
          id: null !== (t = e.id) && void 0 !== t ? t : l.id.value,
          prefixCls: a.value,
          beforeUpload: I,
          onChange: void 0,
          disabled: g.value
        });
        delete O.remove, o.default && !g.value || delete O.id;
        const x = {
          [`${a.value}-rtl`]: "rtl" === u.value
        };
        if ("drag" === p) {
          const e = ee(a.value, {
            [`${a.value}-drag`]: !0,
            [`${a.value}-drag-uploading`]: h.value.some((e => "uploading" === e.status)),
            [`${a.value}-drag-hover`]: "dragover" === w.value,
            [`${a.value}-disabled`]: g.value,
            [`${a.value}-rtl`]: "rtl" === u.value
          }, n.class, v.value);
          return f(i("span", d(d({}, n), {}, {
            class: ee(`${a.value}-wrapper`, x, m, v.value)
          }), [i("div", {
            class: e,
            onDrop: F,
            onDragover: F,
            onDragleave: F,
            style: n.style
          }, [i(je, d(d({}, O), {}, {
            ref: $,
            class: `${a.value}-btn`
          }), d({
            default: () => [i("div", {
              class: `${a.value}-drag-container`
            }, [null === (r = o.default) || void 0 === r ? void 0 : r.call(o)])]
          }, o))]), T()]))
        }
        const R = ee(a.value, {
            [`${a.value}-select`]: !0,
            [`${a.value}-select-${c}`]: !0,
            [`${a.value}-disabled`]: g.value,
            [`${a.value}-rtl`]: "rtl" === u.value
          }),
          k = te(null === (s = o.default) || void 0 === s ? void 0 : s.call(o)),
          A = e => i("div", {
            class: R,
            style: e
          }, [i(je, d(d({}, O), {}, {
            ref: $
          }), o)]);
        return f("picture-card" === c ? i("span", d(d({}, n), {}, {
          class: ee(`${a.value}-wrapper`, `${a.value}-picture-card-wrapper`, x, n.class, v.value)
        }), [T(A, !(!k || !k.length))]) : i("span", d(d({}, n), {}, {
          class: ee(`${a.value}-wrapper`, x, n.class, v.value)
        }), [A(k && k.length ? void 0 : {
          display: "none"
        }), T()]))
      }
    }
  });
var ut = function(e, t) {
  var o = {};
  for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (o[n] = e[n]);
  if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
    var r = 0;
    for (n = Object.getOwnPropertySymbols(e); r < n.length; r++) t.indexOf(n[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[r]) && (o[n[r]] = e[n[r]])
  }
  return o
};
const dt = a({
    compatConfig: {
      MODE: 3
    },
    name: "AUploadDragger",
    inheritAttrs: !1,
    props: Be(),
    setup(e, t) {
      let {
        slots: o,
        attrs: n
      } = t;
      return () => {
        const {
          height: t
        } = e, r = ut(e, ["height"]), {
          style: l
        } = n, a = ut(n, ["style"]), s = y(y(y({}, r), a), {
          type: "drag",
          style: y(y({}, l), {
            height: "number" == typeof t ? `${t}px` : t
          })
        });
        return i(ct, s, o)
      }
    }
  }),
  pt = dt,
  ft = y(ct, {
    Dragger: dt,
    LIST_IGNORE: st,
    install: e => (e.component(ct.name, ct), e.component(dt.name, dt), e)
  });
export {
  pt as U, ft as _, ae as b
};
import {
  E as t,
  F as e,
  G as s,
  I as o,
  D as r
} from "./DqA9KkXm.js";
const n = "newStyleScrollTop::",
  l = () => document.getElementById("new-home-scroll"),
  a = (t, e) => !!((t, e) => t.scrollHeight - t.clientHeight >= e - 4)(t, e) && (t.scrollTop = e, !0),
  c = t => `${n}${t}`,
  i = t => {
    try {
      sessionStorage.removeItem(c(t))
    } catch {}
  };
let u = !1;
const h = "newStyleExploreReturn",
  m = () => {
    try {
      sessionStorage.setItem(h, "1")
    } catch {}
  },
  g = () => {
    try {
      sessionStorage.removeItem(h)
    } catch {}
  },
  S = t => {
    if (!u) {
      u = !0;
      try {
        const e = (() => {
            try {
              return "1" === sessionStorage.getItem(h)
            } catch {
              return !1
            }
          })() ? new Set([...t ?? [], c("explore"), h]) : null,
          s = [];
        for (let t = 0; t < sessionStorage.length; t++) {
          const o = sessionStorage.key(t);
          o && o.startsWith(n) && !e?.has(o) && s.push(o)
        }
        s.forEach((t => sessionStorage.removeItem(t))), t && t.forEach((t => {
          e?.has(t) || sessionStorage.removeItem(t)
        }))
      } catch {}
    }
  },
  p = n => {
    const i = c(n);
    let u = null;
    const h = () => {
        u && (u.aborted = !0, u = null)
      },
      m = () => {
        h();
        const t = l();
        if (t) try {
          sessionStorage.setItem(i, String(t.scrollTop || 0))
        } catch {}
      },
      g = async () => {
        h(), await r();
        const t = l();
        if (!t) return;
        let e = null;
        try {
          e = sessionStorage.getItem(i)
        } catch {
          return
        }
        if (null == e) return void(t.scrollTop = 0);
        const s = parseInt(e, 10);
        if (!Number.isFinite(s) || s < 0) return void(t.scrollTop = 0);
        if (a(t, s)) return;
        const o = {
          aborted: !1
        };
        u = o;
        const n = Date.now();
        await new Promise((e => {
          let r = null,
            l = null;
          const c = () => {
              if (r) {
                try {
                  r.disconnect()
                } catch {}
                r = null
              }
              null !== l && (clearInterval(l), l = null), u === o && (u = null), e()
            },
            i = () => {
              o.aborted || a(t, s) || Date.now() - n > 6e3 ? c() : (t => {
                const e = Math.max(0, t.scrollHeight - t.clientHeight);
                e <= 0 || (t.scrollTop = e)
              })(t)
            };
          try {
            r = new MutationObserver((() => i())), r.observe(t, {
              childList: !0,
              subtree: !0,
              characterData: !1,
              attributes: !1
            })
          } catch {
            r = null
          }
          l = window.setInterval(i, 80)
        }))
      };
    return {
      saveScrollTop: m,
      restoreScrollTop: g,
      setupScrollRestore: () => {
        t((() => {
          g()
        })), e((() => {
          g()
        })), s((() => {
          m()
        })), o((() => {
          h()
        }))
      }
    }
  };
export {
  i as a, g as b, S as c, c as n, m as s, p as u
};
import {
  r as t,
  E as e,
  D as l,
  v as o
} from "./DqA9KkXm.js";

function r(r, s = {}) {
  const c = s.scrollStep ?? 200,
    a = t(!1),
    n = t(!0),
    i = t(!1),
    u = t(!1),
    v = t(!0),
    h = t(!1);
  let f = null,
    g = null,
    d = null;
  const y = () => r.value ? r.value.querySelector(".tag-filter .list") : null,
    w = () => {
      const t = y();
      t ? (a.value = t.scrollWidth > t.clientWidth + 1, n.value = t.scrollLeft <= 0, i.value = t.scrollLeft + t.clientWidth >= t.scrollWidth - 2) : a.value = !1
    },
    p = () => {
      const t = f;
      t && t.isConnected ? (u.value = t.scrollWidth > t.clientWidth + 1, v.value = t.scrollLeft <= 0, h.value = t.scrollLeft + t.clientWidth >= t.scrollWidth - 2) : u.value = !1
    },
    C = () => {
      if (!r.value) return;
      const t = r.value.querySelector(".tag-filter .twoCategory");
      t !== f && (f && (f.removeEventListener("scroll", p), g?.unobserve(f)), f = t, f && (f.addEventListener("scroll", p), g?.observe(f)))
    },
    b = () => {
      w(), C(), p(), (() => {
        if (!r.value) return;
        const t = r.value,
          e = t.querySelector(".tag-filter .twoCategory-wrap"),
          l = t.querySelector(".tag-filter .twoCategory-wrap .expand");
        if (!f || !f.isConnected || !e) return t.style.removeProperty("--two-cat-top"), t.style.removeProperty("--two-cat-height"), void t.style.removeProperty("--two-cat-right-offset");
        const o = t.getBoundingClientRect(),
          s = f.getBoundingClientRect(),
          c = l ? l.getBoundingClientRect().width : 0;
        t.style.setProperty("--two-cat-top", s.top - o.top + "px"), t.style.setProperty("--two-cat-height", `${s.height}px`), t.style.setProperty("--two-cat-right-offset", `${c?c+8:0}px`)
      })()
    };
  return e((() => {
    l((() => {
      if (w(), !r.value) return;
      const t = y(),
        e = r.value.querySelector(".tag-filter");
      t && (g = new ResizeObserver(b), g.observe(t), g.observe(r.value), t.addEventListener("scroll", w)), e && (d = new MutationObserver(b), d.observe(e, {
        childList: !0,
        subtree: !0
      })), C()
    }))
  })), o((() => {
    g?.disconnect(), d?.disconnect(), f && f.removeEventListener("scroll", p), f = null
  })), {
    canTagsScroll: a,
    tagsAtStart: n,
    tagsAtEnd: i,
    canTwoCatScroll: u,
    twoCatAtStart: v,
    twoCatAtEnd: h,
    scrollTagsLeft: () => {
      const t = y();
      t && t.scrollBy({
        left: -c,
        behavior: "smooth"
      })
    },
    scrollTagsRight: () => {
      const t = y();
      t && t.scrollBy({
        left: c,
        behavior: "smooth"
      })
    },
    scrollTwoCatLeft: () => {
      f?.scrollBy({
        left: -c,
        behavior: "smooth"
      })
    },
    scrollTwoCatRight: () => {
      f?.scrollBy({
        left: c,
        behavior: "smooth"
      })
    },
    refreshAllOverflow: b
  }
}
export {
  r as u
};
import {
  aY as r,
  D as e
} from "./DqA9KkXm.js";

function a(a = "/") {
  const t = r(),
    o = () => {
      try {
        const r = window.history.state,
          e = !(!r || !r.back);
        let a = !1;
        if (document.referrer) try {
          a = new URL(document.referrer).origin === window.location.origin
        } catch {
          a = !1
        }
        return e || a
      } catch {
        return !1
      }
    };
  return {
    hasPrevSameOrigin: o,
    safeBack: async r => {
      const c = r ?? a;
      await e();
      try {
        o() && window.history.length > 1 ? t.back() : t.replace(c), console.log("safeBack", c)
      } catch (n) {
        console.warn("SafeBack error:", n), t.replace(c)
      }
    }
  }
}
export {
  a as u
};
import {
  u as e
} from "./APaPEUw_.js";
import {
  B as t,
  r as a
} from "./DqA9KkXm.js";
const s = t("taskHistory", (() => {
  const t = a(!1),
    s = a(!1),
    o = a(0),
    r = a(!1),
    {
      getRunCountRes: u
    } = e();
  return {
    exceptCropAPICount: o,
    isShowAPISwitch: s,
    isAPITask: t,
    getExceptCropAPICount: async (e = "webapp", t = {}) => {
      if (r.value) return;
      let a = {};
      "quickcreate" === e && (a = {
        fastCreation: !0,
        creationType: t.creationType || "",
        fastCreationCategoryType: ""
      }), r.value = !0;
      const s = await u(a);
      o.value = Number(s) || 0, r.value = !1
    },
    setIsAPITask: () => {
      t.value = !1
    },
    setIsAPITaskLocal: e => {
      t.value = e
    },
    setExceptCropAPICount: e => {
      o.value = e
    },
    init: async () => {
      await (async () => {
        t.value = !1, s.value = !1
      })()
    }
  }
}));
export {
  s as u
};
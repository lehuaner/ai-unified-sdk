import {
  B as e,
  L as a,
  r as t,
  aj as s,
  ax as n,
  ay as r,
  az as i,
  aA as u,
  aB as o,
  ak as l
} from "./DqA9KkXm.js";
import {
  i as c
} from "./D_9qqm-R.js";
import {
  u as m
} from "./7bobmYlj.js";
import {
  u as v
} from "./APaPEUw_.js";
const d = (e, a, t, s) => {
  let n = 1;
  return 1 === e ? 1 : (n = t < 800 && a <= 1 || t < 980 && a > 1 || a > 1.7 ? 2 : e <= 4 ? e : 4, n)
};

function p(e) {
  if ("number" == typeof e) return Number.isFinite(e) && e > 0 ? e : 1;
  if ("string" != typeof e) return 1;
  const a = e.trim();
  if (!a) return 1;
  if (a.includes(":")) {
    const [e, t] = a.split(":").map(Number);
    return Number.isFinite(e) && Number.isFinite(t) && e > 0 && t > 0 ? e / t : 1
  }
  const t = Number(a);
  return Number.isFinite(t) && t > 0 ? t : 1
}

function T(e, a, t, s = 280) {
  const n = Number.isFinite(a) && a > 0 ? a : 1,
    r = s;
  let i = r * Math.max(n, 1),
    u = r * Math.max(1 / n, 1);
  const o = e > 0 ? (e - 8 * (t - 1)) / t : r;
  if (o > 0 && i > o) {
    const e = o / i;
    i *= e, u *= e
  }
  return {
    width: i,
    height: u
  }
}
const y = (e, a, t) => {
    if (!e) return {
      number: 1,
      ratio: "2",
      scale: 1,
      type: u.SQUARE
    };
    const s = a && a === n.IMAGE_TO_VIDEO || c(t) ? 1 : Number(e.number) || 1;
    e.number = s;
    const r = "RATIO_INDEX_" + e.ratio;
    e.ratio = o[r] || "3:4";
    const i = e.ratio.match(/^(\d+):(\d+)/);
    return i && (e.scale = Number(i[1]) / Number(i[2]), e.type = i[1] > i[2] ? u.HORIZONTAL : u.VERTICAL), e
  },
  f = e("runningTask", (() => {
    const {
      taskListRes: e,
      getCheckThirdApiFreeLimit: u
    } = v(), o = m(), c = a(), d = t([]), p = t([]), T = t(0), f = t(!1), E = t(null), I = t(null), N = t([]), C = t([]), A = t(!0), h = t(""), g = t({
      size: 1e3,
      current: 1,
      fastCreation: !0,
      fastCreationCategoryType: "",
      creationType: 1,
      taskStatus: ["RUNNING", "QUEUED"],
      taskType: ["FAST_WEBAPP", "API", "ExclAPI", "CORPAPI"]
    }), k = t({}), P = t("IMAGE"), b = t(!1), w = t(""), S = t({
      systemType: "PUBLIC",
      modelType: "CKPT",
      searchVal: "",
      queryType: "TYPE",
      activeLabel: ""
    }), L = t({
      rhCoins: 0,
      rhNumber: 1
    }), O = s(), D = t(new Map);
    let U = !1,
      _ = null;
    const x = async (e = "Nano-Banana") => {
      if (!U) {
        U = !0;
        try {
          const a = await u({
            thirdApiType: e
          });
          return void(A.value = a)
        } catch (a) {
          return console.error("getShowFreeTagStatus error:", a), null
        } finally {
          _ && clearTimeout(_), _ = setTimeout((() => {
            U = !1, _ = null
          }), 200)
        }
      }
    }, R = async e => {
      if (c.isLogin) try {
        const a = "string" == typeof e ? JSON.parse(e) : e,
          t = JSON.parse(a.data);
        let s = null;
        switch (a.subEvent) {
          case "CONNECT":
          case "VIRTUAL_COIN_COSTED":
          case "API_CONSUME":
          default:
            break;
          case "SHARED_QUEUED_CHANGED":
            s = d.value.find((e => e.taskId === t.taskId)), s && (s.shareQueueInfo = {
              shareQueueIndex: t.queueIndex
            });
            break;
          case "QUEUED_CHANGED":
            3 === t?.type && "FAILED" === t?.taskStatus && O.emit("task-status-change", t.taskId), s = d.value.find((e => e.taskId === t.taskId)), s && (2 === t?.type || 4 === t?.type || 5 === t?.type ? (d.value = d.value.filter((e => e.taskId !== t.taskId)), O.emit("task-status-change", t.taskId)) : (s.taskStatus = "RUNNING", s.taskExecutedTime || (s.taskExecutedTime = "0"))), B()
        }
      } catch (a) {
        console.error(a)
      }
    }, F = () => {
      B()
    }, B = async a => {
      if (!c.isLogin) return;
      "up" === a && window.dispatchEvent(new CustomEvent("history-content-changed", {
        detail: {
          type: "up"
        }
      }));
      let t = g.value;
      "undefined" != typeof window && "/image-test" === window.location.pathname && (t = {
        ...t,
        fastCreationCategoryType: "LORA_IMAGE"
      });
      const s = await e(t);
      h.value !== n.NANO_BANANA && h.value !== n.NANO_BANANA2 || await x(r[h.value]);
      const i = s?.records ?? [];
      i.forEach((e => {
        try {
          e.fastParamsData = e.fastParams && JSON.parse(e.fastParams), e.fastParamsData = y(e.fastParamsData, e.fastTemplateCode)
        } catch (a) {
          e.fastParamsData = y(e.fastParamsData, e.fastTemplateCode)
        }
      })), d.value = i, T.value = Number(s?.taskRunCount) || 0, d.value.length > 0 ? (await o.getExceptCropAPICount("quickcreate", {
        creationType: t.creationType || "",
        fastCreationCategoryType: t.fastCreationCategoryType || ""
      }), T.value = o.exceptCropAPICount) : (o.setExceptCropAPICount(0), T.value = 0)
    }, G = () => {
      "visible" === document.visibilityState && B()
    }, V = () => {
      i().off("rhTaskWorkflow", R), E.value && clearInterval(E.value), document.removeEventListener("visibilitychange", G)
    };
    return {
      connectWs: () => {
        I.value = i().on("rhTaskWorkflow", R), i().on("disconnect", F), i().on("connect", F), E.value && clearInterval(E.value), E.value = l((() => {
          d.value.map((e => "RUNNING" === e.taskStatus ? (e.taskExecutedTime = Number(e.taskExecutedTime || 0) + 1, e) : (e.taskExecutedTime = 0, e)))
        }), 1e3), document.addEventListener("visibilitychange", G)
      },
      disConnectWS: V,
      resetStore: () => {
        d.value = [], p.value = [], T.value = 0, f.value = !1, E.value && (clearInterval(E.value), E.value = null), I.value = null, g.value = {
          size: 1e3,
          current: 1,
          fastCreation: !0,
          fastCreationCategoryType: "",
          creationType: 1,
          taskStatus: ["RUNNING", "QUEUED"],
          taskType: ["FAST_WEBAPP", "API", "ExclAPI", "CORPAPI"]
        }, P.value = "IMAGE", b.value = !1, w.value = "", S.value = {
          systemType: "PUBLIC",
          modelType: "CKPT",
          searchVal: "",
          queryType: "TYPE",
          activeLabel: ""
        }, L.value = {
          rhCoins: 0,
          rhNumber: 1
        }, D.value.clear(), A.value = !0, h.value = "", O.all.clear(), V()
      },
      initTask: B,
      runningTask: d,
      runningTaskALL: p,
      runBtnStatus: f,
      runningTaskCount: T,
      rhTaskWorkflowState: I,
      queryParams: g,
      creationTypesList: N,
      allTemplates: C,
      event: O,
      reEditQC: e => ("undefined" != typeof window && window.dispatchEvent(new CustomEvent("reEditEvent", {
        detail: e
      })), e),
      showFreeTag: A,
      getShowFreeTagStatus: x,
      activeSubOptionCode: h,
      setImageToVideoLoading: (e, a, t) => {
        const s = `${e}_${a}`;
        t ? D.value.set(s, !0) : D.value.delete(s)
      },
      getImageToVideoLoading: (e, a) => {
        const t = `${e}_${a}`;
        return D.value.has(t)
      },
      hasAnyImageToVideoLoading: () => D.value.size > 0,
      clearAllImageToVideoLoading: () => {
        D.value.clear()
      },
      activeLeftNavType: P,
      setActiveCreation: e => {
        k.value = e
      },
      getActiveCreation: () => k.value,
      filterParams: S,
      showInitImage: b,
      consumptionData: L,
      reEditType: w
    }
  }));
export {
  T as a, y as b, d as g, p, f as u
};
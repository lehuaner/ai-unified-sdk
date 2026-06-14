import {
  a6 as e,
  r as c,
  j as a,
  E as l,
  e as t,
  o as s,
  aq as o,
  K as i,
  a1 as r,
  a2 as n,
  a3 as u,
  a0 as d,
  O as v,
  aY as p,
  aC as m,
  Y as h,
  Z as y,
  an as Q,
  cE as g,
  aN as f,
  p as k,
  Q as w,
  l as T,
  T as b,
  eE as M,
  g as S,
  v as C,
  $ as E,
  h as R,
  V as _,
  dR as N,
  ap as U,
  eC as I,
  aF as x,
  c3 as W,
  aK as $,
  eB as P,
  ao as B,
  ci as A,
  a_ as L,
  eD as D,
  M as H,
  D as Y,
  aE as O,
  ca as K,
  cZ as j
} from "./DqA9KkXm.js";
import {
  r as V
} from "./DdVB0PZX.js";
import {
  s as z,
  r as q
} from "./DVW8W0hb.js";
import {
  s as F
} from "./BW_zTKgX.js";
import {
  R as Z,
  _ as G
} from "./hiaKg8wJ.js"; /* empty css        */
const X = {
    class: "radio-container"
  },
  J = ["onClick"],
  ee = v(e({
    __name: "rhModelselectionTitleTabs",
    props: {
      list: {
        type: Array,
        required: !0
      },
      activeKey: String,
      size: String,
      type: String
    },
    emits: ["onchange"],
    setup(e, {
      emit: v
    }) {
      const p = e,
        m = v,
        h = c(0),
        y = c(0),
        Q = c(null),
        g = c(!1),
        f = () => {
          if (!p.list?.length) return;
          const e = p.list.findIndex((e => e?.id === p.activeKey));
          if (Q.value) {
            const c = Q.value.querySelectorAll(".radio-item");
            if (e >= 0 && c[e]) {
              const a = c[e];
              h.value = a.offsetWidth, y.value = a.offsetLeft
            }
          }
          g.value = !0
        };
      return a((() => p.activeKey), f), l(f), (e, c) => (s(), t("div", {
        class: o(`${p.type} ${p.size} rh-solid-radio-outline-wrap`),
        ref_key: "radioWrap",
        ref: Q
      }, [i("div", X, [(s(!0), t(r, null, n(p.list, (e => (s(), t("div", {
        key: e.id,
        class: o(`${p.activeKey===e.id?"active":""} radio-item ${g.value?"mounted":""}`),
        onClick: () => {
          return c = e.id, void m("onchange", c);
          var c
        }
      }, d(e.val), 11, J)))), 128)), i("div", {
        class: "slider",
        style: u({
          width: `${h.value}px`,
          transform: `translateX(${y.value}px)`
        })
      }, null, 4)])], 2))
    }
  }), [
    ["__scopeId", "data-v-bf85cb8e"]
  ]),
  ce = ["title"],
  ae = {
    class: "resource-type"
  },
  le = {
    class: "resource-version"
  },
  te = {
    class: "resource-wrap"
  },
  se = v(e({
    __name: "ResourceItem2",
    props: {
      data: Object,
      isEdit: Boolean,
      type: String,
      hideRadio: Boolean,
      modelWidth: Number,
      modelHeight: Number,
      workflowId: String
    },
    emits: ["removeModel", "editModel"],
    setup(e, {
      emit: a
    }) {
      const l = p(),
        o = e,
        r = c(o.data.versions[0]),
        n = c(o.data.thumbnailUrl || o.data.posterUrl),
        v = () => {
          l.push({
            name: "modelDetails",
            params: {
              type: "public",
              id: o.data?.id
            }
          })
        };
      return (e, c) => {
        const a = m("router-link");
        return s(), t("div", {
          class: "resource-item-wrap",
          title: o.data.resourceName
        }, [i("div", {
          class: "resource-item",
          style: u({
            height: `${o.modelHeight}px`
          })
        }, [i("div", {
          class: "resource-img-wrap",
          style: u({
            background: `url(${n.value}) no-repeat center/cover`
          })
        }, null, 4), i("div", {
          class: "resource-info-wrap only",
          onClick: v
        }, [i("div", ae, d(o.data.resourceType), 1), i("div", le, [i("span", null, d(r.value.version), 1)]), i("div", te, [h(a, {
          class: "resource-title",
          to: {
            name: "modelDetails",
            params: {
              type: "public",
              id: o.data?.id
            }
          }
        }, {
          default: y((() => [Q(d(o.data.resourceName), 1)])),
          _: 1
        }, 8, ["to"])])])], 4)], 8, ce)
      }
    }
  }), [
    ["__scopeId", "data-v-10b4568e"]
  ]),
  oe = {
    class: "upload-content"
  },
  ie = ["src"],
  re = {
    key: 1,
    class: "empty-wrap",
    style: {
      "margin-top": "150px"
    }
  },
  ne = {
    key: 0,
    class: "empty-rescue-wrap"
  },
  ue = {
    class: "empty-rescue-desc"
  },
  de = v(e({
    __name: "ResourceList",
    props: {
      open: Boolean,
      type: String,
      label: String,
      sort: String,
      isEdit: Boolean,
      isSystem: Boolean,
      searchVal: String,
      targetSreach: Number,
      pageType: String,
      hideRadio: Boolean,
      workflowId: String,
      baseModels: Array,
      scrollParentId: String,
      itemWidth: Number,
      apiType: String,
      uiType: Number,
      isUNET: Boolean,
      disableChoice: Boolean,
      showCheckpointUnetRescue: Boolean
    },
    emits: ["activateCheckpointUnetRescue"],
    setup(e, {
      emit: v
    }) {
      const {
        resourceListRes: m,
        removeResourceRes: P
      } = g(), B = f(), {
        proxy: A
      } = k(), {
        t: L
      } = w();
      T();
      const D = v,
        H = e,
        Y = 2 === H.uiType ? se : Z,
        O = p(),
        K = c([]),
        j = c(1),
        V = c(1),
        q = c(!1),
        G = c(null),
        X = c(0),
        J = c(0),
        ee = c(0),
        ce = c(null),
        ae = c(0);
      let le = null;
      if (b(M.ModelSource)) {
        const {
          from: e
        } = b(M.ModelSource);
        le = e
      }
      let te = null,
        de = 0;
      const ve = c(null),
        pe = S((() => {
          if ("searchPage" === H.apiType) {
            return {
              img: (H.pageType, z),
              text: "modal" === H.pageType ? L("NoModel") : L("NoData")
            }
          }
          return {
            img: F,
            text: L("NoData")
          }
        })),
        me = S((() => H.showCheckpointUnetRescue && !q.value)),
        he = () => {
          const e = parseInt(G.value?.style.paddingLeft, 10) || 0,
            c = parseInt(G.value?.style.paddingRight, 10) || 0,
            a = G.value?.offsetWidth ? G.value.offsetWidth - e - c : 0;
          let l = 18;
          a >= 2300 ? ae.value = 7 : a >= 1800 && a < 2300 ? ae.value = 6 : a >= 1400 && a < 1800 ? ae.value = 5 : a >= 800 && a < 1400 ? ae.value = 4 : a >= 600 && a < 800 ? ae.value = 3 : (ae.value = 2, l = 9);
          const t = (a - l * ae.value) / ae.value,
            s = 4 * t / 3;
          J.value = t, X.value = Math.round(100 * t / a * 10) / 10, ee.value = s
        },
        ye = async () => {
          q.value = !0;
          try {
            if (j.value <= V.value) {
              const e = {
                size: 30,
                current: j.value,
                tags: H.label ? [H.label] : null,
                sort: H.sort,
                resourceType: H.type,
                baseModels: H.baseModels
              };
              "teamModel" === H.apiType ? (e.resourceName = H.searchVal, e.teamId = B.currentTeamId || null) : "searchPage" === H.apiType ? (e.search = H.searchVal, e.systemResource = null) : "modelsPage" === H.apiType ? (e.resourceName = H.searchVal, e.systemResource = null) : (e.resourceName = H.searchVal, e.systemResource = H.isSystem, e.choiceModel = le.value === I.WorkflowNode), e.point = H.isUNET && "CHECKPOINT" === H.type ? "unet" : "";
              let c = await m(e, H.apiType);
              c.records = c?.records ?? [], c?.records.map((e => (e.versions = (e?.versions ?? []).filter((e => "SYNCING" !== e.syncStatus && "SYNC_FAILED" !== e.syncStatus)), e))), await he(), q.value = !1, c && (V.value = Math.ceil(c.total / c.size), K.value = [...K.value, ...c.records], j.value += 1)
            }
          } catch (e) {
            q.value = !1, console.warn(e)
          }
        }, Qe = e => {
          ce.value = e || null, O.push({
            name: "uploadModel",
            params: {
              modelId: e.id
            }
          })
        }, ge = () => {
          D("activateCheckpointUnetRescue")
        }, fe = e => {
          if (e.target !== ve.value) return;
          const c = e.target,
            {
              clientHeight: a,
              scrollTop: l,
              scrollHeight: t
            } = c;
          t - l < 2 * a && (q.value || ye())
        }, ke = async e => {
          try {
            await P({
              resourceId: e
            }), (e => {
              const c = K.value.findIndex((c => c.id === e));
              K.value.splice(c, 1), K.value.length < 10 && ye()
            })(e), $.success(`${L("Delete")}${L("Success")}`)
          } catch (c) {
            console.warn(c)
          }
        };
      l((() => {
        ye(), window.addEventListener("resize", he), ve.value = H.scrollParentId ? document.querySelector(H.scrollParentId) : document.querySelector("#listWrap"), ve.value?.removeEventListener("scroll", fe), ve.value?.addEventListener("scroll", fe), new ResizeObserver((e => {
          te && clearTimeout(te), te = setTimeout((() => {
            e.forEach((e => {
              de !== e.target.clientWidth && (he(), de = e.target.clientWidth)
            })), te = null
          }), 100)
        })).observe(G.value)
      })), C((() => {
        window.removeEventListener("resize", he)
      }));
      const we = ((e, c) => {
        let a = null;
        return () => {
          null !== a && clearTimeout(a), a = setTimeout(e, c)
        }
      })((async () => {
        K.value = [], j.value = 1, V.value = 1, H.open && await ye()
      }), 200);
      return a([() => H.open, () => H.type, () => H.label, () => H.sort, () => H.targetSreach, () => H.isSystem, () => H.searchVal, () => H.baseModels, () => "teamModel" === H.apiType ? B.currentTeamId : null], (() => we()), {
        deep: !0
      }), (c, a) => {
        const l = N,
          v = U;
        return s(), t("div", {
          ref_key: "listWrapDom",
          ref: G,
          class: "resource-list-wrap",
          id: "listWrap"
        }, [e.isEdit && J.value ? (s(), t("div", {
          key: 0,
          class: o(`${H.pageType} upload-dom`),
          style: u({
            width: `${X.value}%`,
            height: `${ee.value}px`
          }),
          onClick: Qe
        }, [i("div", oe, [i("img", {
          src: R("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' fill='none' version='1.1' width='64' height='64' viewBox='0 0 64 64'%3e%3cdefs%3e%3cclipPath id='master_svg0_375_7788'%3e%3crect x='0' y='0' width='64' height='64' rx='0'/%3e%3c/clipPath%3e%3c/defs%3e%3cg clip-path='url(%23master_svg0_375_7788)'%3e%3cg%3e%3cpath d='M29.5%2c16L29.5%2c48.0001Q29.5%2c48.1229%2c29.51204%2c48.2452Q29.52408%2c48.3674%2c29.54804%2c48.4878Q29.572%2c48.6083%2c29.60765%2c48.7258Q29.6433%2c48.8434%2c29.6903%2c48.9568Q29.7373%2c49.0703%2c29.7952%2c49.1786Q29.85309%2c49.2869%2c29.92133%2c49.389Q29.98956%2c49.4912%2c30.06747%2c49.5861Q30.14539%2c49.681%2c30.23223%2c49.7679Q30.31908%2c49.8547%2c30.41402%2c49.9326Q30.508960000000002%2c50.0106%2c30.61107%2c50.0788Q30.71319%2c50.147%2c30.82151%2c50.2049Q30.92982%2c50.2628%2c31.043292%2c50.3098Q31.15676%2c50.3568%2c31.274288%2c50.3925Q31.391817%2c50.4281%2c31.512274%2c50.4521Q31.632731%2c50.476%2c31.754957%2c50.4881Q31.877183%2c50.5001%2c32%2c50.5001Q32.122817%2c50.5001%2c32.245043%2c50.4881Q32.367269%2c50.476%2c32.487726%2c50.4521Q32.608183%2c50.4281%2c32.725712%2c50.3925Q32.84324%2c50.3568%2c32.956708%2c50.3098Q33.07018%2c50.2628%2c33.17849%2c50.2049Q33.28681%2c50.147%2c33.38893%2c50.0788Q33.49104%2c50.0106%2c33.58598%2c49.9326Q33.68092%2c49.8547%2c33.76777%2c49.7679Q33.85461%2c49.681%2c33.93253%2c49.5861Q34.01044%2c49.4912%2c34.07867%2c49.389Q34.14691%2c49.2869%2c34.2048%2c49.1786Q34.2627%2c49.0703%2c34.3097%2c48.9568Q34.356700000000004%2c48.8434%2c34.39235%2c48.7258Q34.428%2c48.6083%2c34.45196%2c48.4878Q34.47592%2c48.3674%2c34.48796%2c48.2452Q34.5%2c48.1229%2c34.5%2c48.0001L34.5%2c16Q34.5%2c15.877183%2c34.48796%2c15.754957Q34.47592%2c15.632731%2c34.45196%2c15.512274Q34.428%2c15.391817%2c34.39235%2c15.274288Q34.356700000000004%2c15.15676%2c34.3097%2c15.043292Q34.2627%2c14.92982%2c34.2048%2c14.82151Q34.14691%2c14.71319%2c34.07867%2c14.61107Q34.01044%2c14.50896%2c33.93253%2c14.41402Q33.85461%2c14.31908%2c33.76777%2c14.23223Q33.68092%2c14.145389999999999%2c33.58598%2c14.06747Q33.49104%2c13.98956%2c33.38893%2c13.921330000000001Q33.28681%2c13.85309%2c33.17849%2c13.7952Q33.07018%2c13.7373%2c32.956708%2c13.6903Q32.84324%2c13.6433%2c32.725712%2c13.60765Q32.608183%2c13.572%2c32.487726%2c13.54804Q32.367269%2c13.52408%2c32.245043%2c13.512039999999999Q32.122817%2c13.5%2c32%2c13.5Q31.877183%2c13.5%2c31.754957%2c13.512039999999999Q31.632731%2c13.52408%2c31.512274%2c13.54804Q31.391817%2c13.572%2c31.274288%2c13.60765Q31.15676%2c13.6433%2c31.043292%2c13.6903Q30.92982%2c13.7373%2c30.82151%2c13.7952Q30.71319%2c13.85309%2c30.61107%2c13.921330000000001Q30.508960000000002%2c13.98956%2c30.41402%2c14.06747Q30.31908%2c14.145389999999999%2c30.23223%2c14.23223Q30.14539%2c14.31908%2c30.06747%2c14.41402Q29.98956%2c14.50896%2c29.92133%2c14.61107Q29.85309%2c14.71319%2c29.7952%2c14.82151Q29.7373%2c14.92982%2c29.6903%2c15.043292Q29.6433%2c15.15676%2c29.60765%2c15.274288Q29.572%2c15.391817%2c29.54804%2c15.512274Q29.52408%2c15.632731%2c29.51204%2c15.754957Q29.5%2c15.877183%2c29.5%2c16Z' fill-rule='evenodd' fill='white' fill-opacity='1'/%3e%3c/g%3e%3cg%3e%3cpath d='M16%2c34.5L48.0005%2c34.5Q48.1233%2c34.5%2c48.2455%2c34.48796Q48.3678%2c34.47592%2c48.4882%2c34.45196Q48.6087%2c34.428%2c48.7262%2c34.39235Q48.8437%2c34.356700000000004%2c48.9572%2c34.3097Q49.0707%2c34.2627%2c49.179%2c34.2048Q49.2873%2c34.14691%2c49.3894%2c34.07867Q49.4915%2c34.01044%2c49.5865%2c33.93253Q49.6814%2c33.85461%2c49.7683%2c33.76777Q49.8551%2c33.68092%2c49.933%2c33.58598Q50.0109%2c33.49104%2c50.0792%2c33.38893Q50.1474%2c33.28681%2c50.2053%2c33.17849Q50.2632%2c33.07018%2c50.3102%2c32.956708Q50.3572%2c32.84324%2c50.3928%2c32.725712Q50.4285%2c32.608183%2c50.4525%2c32.487726Q50.4764%2c32.367269%2c50.4885%2c32.245043Q50.5005%2c32.122817%2c50.5005%2c32Q50.5005%2c31.877183%2c50.4885%2c31.754957Q50.4764%2c31.632731%2c50.4525%2c31.512274Q50.4285%2c31.391817%2c50.3928%2c31.274288Q50.3572%2c31.15676%2c50.3102%2c31.043292Q50.2632%2c30.92982%2c50.2053%2c30.82151Q50.1474%2c30.71319%2c50.0792%2c30.61107Q50.0109%2c30.508960000000002%2c49.933%2c30.41402Q49.8551%2c30.31908%2c49.7683%2c30.23223Q49.6814%2c30.14539%2c49.5865%2c30.06747Q49.4915%2c29.98956%2c49.3894%2c29.92133Q49.2873%2c29.85309%2c49.179%2c29.7952Q49.0707%2c29.7373%2c48.9572%2c29.6903Q48.8437%2c29.6433%2c48.7262%2c29.60765Q48.6087%2c29.572%2c48.4882%2c29.54804Q48.3678%2c29.52408%2c48.2455%2c29.51204Q48.1233%2c29.5%2c48.0005%2c29.5L16%2c29.5Q15.877183%2c29.5%2c15.754957%2c29.51204Q15.632731%2c29.52408%2c15.512274%2c29.54804Q15.391817%2c29.572%2c15.274288%2c29.60765Q15.15676%2c29.6433%2c15.043292%2c29.6903Q14.92982%2c29.7373%2c14.82151%2c29.7952Q14.71319%2c29.85309%2c14.61107%2c29.92133Q14.50896%2c29.98956%2c14.41402%2c30.06747Q14.31908%2c30.14539%2c14.23223%2c30.23223Q14.145389999999999%2c30.31908%2c14.06747%2c30.41402Q13.98956%2c30.508960000000002%2c13.921330000000001%2c30.61107Q13.85309%2c30.71319%2c13.7952%2c30.82151Q13.7373%2c30.92982%2c13.6903%2c31.043292Q13.6433%2c31.15676%2c13.60765%2c31.274288Q13.572%2c31.391817%2c13.54804%2c31.512274Q13.52408%2c31.632731%2c13.512039999999999%2c31.754957Q13.5%2c31.877183%2c13.5%2c32Q13.5%2c32.122817%2c13.512039999999999%2c32.245043Q13.52408%2c32.367269%2c13.54804%2c32.487726Q13.572%2c32.608183%2c13.60765%2c32.725712Q13.6433%2c32.84324%2c13.6903%2c32.956708Q13.7373%2c33.07018%2c13.7952%2c33.17849Q13.85309%2c33.28681%2c13.921330000000001%2c33.38893Q13.98956%2c33.49104%2c14.06747%2c33.58598Q14.145389999999999%2c33.68092%2c14.23223%2c33.76777Q14.31908%2c33.85461%2c14.41402%2c33.93253Q14.50896%2c34.01044%2c14.61107%2c34.07867Q14.71319%2c34.14691%2c14.82151%2c34.2048Q14.92982%2c34.2627%2c15.043292%2c34.3097Q15.15676%2c34.356700000000004%2c15.274288%2c34.39235Q15.391817%2c34.428%2c15.512274%2c34.45196Q15.632731%2c34.47592%2c15.754957%2c34.48796Q15.877183%2c34.5%2c16%2c34.5Z' fill-rule='evenodd' fill='white' fill-opacity='1'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e"),
          alt: ""
        }, null, 8, ie), i("div", null, d(c.$t("Add")) + d(c.$t("My")) + d(c.$t("Model.Model")), 1)])], 6)) : E("", !0), (s(!0), t(r, null, n(K.value, (c => x((s(), _(R(Y), {
          class: o(`${H.pageType} resource-dom`),
          key: c.id,
          style: u({
            width: `${X.value}%`
          }),
          type: H.type,
          data: c,
          isEdit: e.isEdit,
          workflowId: H.workflowId,
          hideRadio: H.hideRadio,
          disableChoice: H.disableChoice,
          modelWidth: J.value,
          modelHeight: ee.value,
          onRemoveModel: ke,
          onEditModel: () => {
            Qe(c)
          }
        }, null, 8, ["class", "style", "type", "data", "isEdit", "workflowId", "hideRadio", "disableChoice", "modelWidth", "modelHeight", "onEditModel"])), [
          [W, J.value]
        ]))), 128)), 0 !== K.value.length || e.isEdit || q.value ? E("", !0) : (s(), t("div", re, [R(me) ? (s(), t("div", ne, [h(l, {
          image: R(pe).img,
          description: R(L)("ModelPicker.CheckpointUnetRescueTitle")
        }, null, 8, ["image", "description"]), i("div", ue, d(R(L)("ModelPicker.CheckpointUnetRescueDesc")), 1), h(v, {
          class: "empty-rescue-btn",
          type: "primary",
          onClick: ge
        }, {
          default: y((() => [Q(d(R(L)("ModelPicker.CheckpointUnetRescueAction")), 1)])),
          _: 1
        })])) : (s(), _(l, {
          key: 1,
          image: R(pe).img,
          description: R(pe).text
        }, null, 8, ["image", "description"]))]))], 512)
      }
    }
  }), [
    ["__scopeId", "data-v-0be4c3ed"]
  ]),
  ve = {
    class: "search-box"
  },
  pe = {
    key: 0,
    class: "search-btn-box"
  },
  me = {
    class: "labels-wrap-box"
  },
  he = ["onClick"],
  ye = {
    key: 0,
    class: "labels-btn"
  },
  Qe = {
    key: 0,
    class: "rescue-entry"
  },
  ge = {
    class: "rescue-entry-content"
  },
  fe = {
    class: "rescue-entry-title"
  },
  ke = {
    class: "rescue-entry-desc"
  },
  we = {
    key: 1,
    class: "rescue-banner"
  },
  Te = {
    class: "rescue-banner-content"
  },
  be = {
    class: "rescue-banner-title"
  },
  Me = {
    class: "rescue-banner-desc"
  },
  Se = {
    class: "modal-resource-list",
    id: "modalScrollWrap"
  },
  Ce = v(e({
    __name: "ResourceWrap",
    props: {
      open: Boolean,
      type: String,
      title: String,
      resourceType: String,
      hideRadio: Boolean,
      workflowId: String,
      height: String,
      itemWidth: Number,
      isUNET: Boolean
    },
    emits: ["createWorkflow", "closeModal"],
    setup(e, {
      expose: v,
      emit: m
    }) {
      const {
        apiTagTree: g
      } = P(), {
        proxy: b
      } = k(), {
        t: M
      } = w();
      T();
      const C = f(),
        N = e,
        I = c(null),
        x = c(0),
        W = c(null),
        $ = c(0),
        O = c(0),
        K = c(0),
        j = c([]),
        z = c(""),
        F = c(999999999),
        Z = c(""),
        X = c(""),
        J = c("SYSTEM"),
        ce = c(0),
        ae = [{
          id: 999999999,
          name: M("All")
        }],
        le = c(!1),
        te = S((() => "UNET" === X.value)),
        se = S((() => te.value ? X.value : Z.value || N.resourceType)),
        oe = S((() => N.isUNET || te.value)),
        ie = S((() => !Z.value || Z.value.split(",").map((e => e.trim().toUpperCase())).filter(Boolean).every((e => "CHECKPOINT" === e)))),
        re = S((() => {
          const e = [{
            id: "SYSTEM",
            val: M("Collect.Public")
          }, {
            id: "MY",
            val: M("Collect.MyUpload")
          }];
          return C.isInTeamSpace && e.push({
            id: "TEAM",
            val: M("Model.TeamModel")
          }), e.push({
            id: "MYCollect",
            val: M("Collect.MyFavorite")
          }), e
        })),
        ne = p(),
        ue = c("down"),
        Ce = (e, c = 200) => {
          if (1 === e) {
            if (O.value -= c, O.value <= K.value) return O.value = K.value, void(x.value = 0);
            x.value += c
          }
          if (2 === e) {
            if (O.value += c, O.value >= 0) return O.value = 0, void(x.value = K.value);
            x.value -= c
          }
        },
        Ee = e => {
          console.log("arr", e), j.value = e
        },
        Re = (e, c) => {
          Z.value = Array.isArray(e) ? e.join(",") : "", c && (j.value = c)
        },
        _e = () => {
          N.hideRadio ? H(1, {
            code: "M-RH-1005-1"
          }) : H(1, {
            code: "M-RH-1005-2"
          });
          const e = ne.resolve({
            name: "uploadModel"
          });
          window.open(e.href, "_blank")
        },
        Ne = S({
          get: () => "edit" === N.type,
          set: () => {
            console.log("")
          }
        }),
        Ue = S((() => !te.value && !N.hideRadio && !Ne.value && "MYCollect" !== J.value && ie.value && "CHECKPOINT" === N.resourceType)),
        Ie = c(ae),
        xe = async () => {
          try {
            const e = await g({
              rang: "MODEL"
            }) || [];
            Ie.value = [...ae, ...e], Ae()
          } catch (e) {
            console.warn(e)
          }
        }, We = e => {
          ce.value++
        }, $e = () => {
          X.value = "UNET", j.value = []
        }, Pe = () => {
          X.value = "", j.value = []
        }, Be = e => {
          X.value = "", J.value = e
        }, Ae = () => {
          Y((() => {
            I.value && W.value && (x.value = I.value.offsetLeft, $.value = W.value.offsetWidth, O.value = $.value - I.value.scrollWidth, K.value = O.value)
          }))
        };
      return l((() => {
        xe()
      })), a((() => C.isInTeamSpace), (e => {
        e || "TEAM" !== J.value || (J.value = "SYSTEM")
      })), a((() => N.type), (e => {
        X.value = "", xe()
      })), a((() => N.resourceType), (() => {
        X.value = ""
      })), v({
        closeModal: () => {
          z.value = "", j.value = [], le.value = !1, ce.value++, F.value = 999999999, Z.value = "", X.value = "", J.value = "SYSTEM", ae.values = [{
            id: 999999999,
            name: M("All")
          }]
        }
      }), (e, c) => {
        const a = B,
          l = U;
        return s(), t("div", {
          class: "resource-model-wrap",
          style: u({
            height: `${N.height||"700px"}`
          })
        }, [h(ee, {
          list: re.value,
          activeKey: J.value,
          onOnchange: Be
        }, null, 8, ["list", "activeKey"]), i("div", {
          class: "screen-wrap",
          onClick: c[1] || (c[1] = () => le.value = !1)
        }, [i("div", ve, [h(a, {
          class: "input-search",
          value: z.value,
          "onUpdate:value": c[0] || (c[0] = e => z.value = e),
          maxlength: 100,
          bordered: !1,
          placeholder: e.$t("SreachPlaceholder"),
          "enter-button": e.$t("Search"),
          onPressEnter: We
        }, null, 8, ["value", "placeholder", "enter-button"]), h(V, {
          onClick: We
        }, {
          default: y((() => [Q(d(e.$t("Search")), 1)])),
          _: 1
        })]), "TEAM" !== J.value ? (s(), t("div", pe, [h(l, {
          type: "primary",
          class: "rh-button d-flex align-items-center upload-btn",
          shape: "round",
          onClick: _e
        }, {
          default: y((() => [Q(d(e.$t("Model.UploadModel")), 1)])),
          _: 1
        })])) : E("", !0)]), i("div", me, [i("div", {
          class: "labels-wrap",
          ref_key: "labelsWrapBox",
          ref: W
        }, [0 !== x.value ? (s(), _(R(A), {
          key: 0,
          class: "tags-btn labels-wrap-left",
          onClick: c[2] || (c[2] = e => Ce(1))
        })) : E("", !0), i("div", {
          class: o(`${ue.value} labels-list`),
          style: u({
            left: `${x.value}px`
          }),
          ref_key: "labelsListDom",
          ref: I
        }, [(s(!0), t(r, null, n(Ie.value, (e => (s(), t("div", {
          class: o((F.value === e.id ? "active" : "") + " label-item"),
          key: e,
          onClick: () => (e => {
            F.value = e.id
          })(e)
        }, d(e.name), 11, he)))), 128))], 6), 0 !== O.value ? (s(), _(R(L), {
          key: 1,
          class: "tags-btn labels-wrap-right",
          onClick: c[3] || (c[3] = e => Ce(2))
        })) : E("", !0)], 512), Ne.value ? E("", !0) : (s(), t("div", ye, [N.open && !te.value ? (s(), _(q, {
          key: 0,
          Custom: "",
          colors: "",
          isUNET: N.isUNET,
          class: "model-screen-btn",
          type: N.resourceType,
          customizeClass: "modal-labels-btn",
          onOnChangeModelTypes: Re,
          onOnChangeBaseModels: Ee
        }, null, 8, ["isUNET", "type"])) : E("", !0)]))]), Ue.value ? (s(), t("div", Qe, [i("div", ge, [i("div", fe, d(R(M)("ModelPicker.CheckpointUnetRescueTitle")), 1), i("div", ke, d(R(M)("ModelPicker.CheckpointUnetRescueDesc")), 1)]), h(l, {
          type: "primary",
          class: "rescue-entry-btn",
          onClick: $e
        }, {
          default: y((() => [Q(d(R(M)("ModelPicker.CheckpointUnetRescueAction")), 1)])),
          _: 1
        })])) : E("", !0), te.value ? (s(), t("div", we, [i("div", Te, [i("div", be, d(R(M)("ModelPicker.CheckpointUnetRescueActiveTitle")), 1), i("div", Me, d(R(M)("ModelPicker.CheckpointUnetRescueActiveDesc")), 1)]), h(l, {
          class: "rescue-banner-btn",
          onClick: Pe
        }, {
          default: y((() => [Q(d(R(M)("ModelPicker.CheckpointUnetRescueBack")), 1)])),
          _: 1
        })])) : E("", !0), i("div", Se, ["MYCollect" === J.value ? (s(), _(G, {
          key: 0,
          type: Z.value || N.resourceType,
          isUNET: N.isUNET,
          "item-type": R(D).WorkFlowWithModel,
          "parent-id": "modalScrollWrap",
          scrollBodySelector: "#modalScrollWrap",
          filter: {
            resourceName: z.value,
            baseModels: j.value,
            resourceType: Z.value || N.resourceType,
            tags: 999999999 === F.value ? null : [F.value]
          },
          isAdaptiveHeight: !1
        }, null, 8, ["type", "isUNET", "item-type", "filter"])) : (s(), _(de, {
          key: J.value,
          pageType: "modal",
          scrollParentId: "#modalScrollWrap",
          open: N.open,
          type: se.value,
          isSystem: !Ne.value && "SYSTEM" === J.value,
          isEdit: Ne.value,
          isUNET: oe.value,
          label: Ne.value || 999999999 === F.value ? null : F.value,
          searchVal: z.value,
          baseModels: j.value,
          targetSreach: ce.value,
          hideRadio: N.hideRadio,
          workflowId: N.workflowId,
          itemWidth: N.itemWidth,
          apiType: "TEAM" === J.value ? "teamModel" : void 0,
          disableChoice: te.value,
          showCheckpointUnetRescue: Ue.value,
          onActivateCheckpointUnetRescue: $e
        }, null, 8, ["open", "type", "isSystem", "isEdit", "isUNET", "label", "searchVal", "baseModels", "targetSreach", "hideRadio", "workflowId", "itemWidth", "apiType", "disableChoice", "showCheckpointUnetRescue"]))])], 4)
      }
    }
  }), [
    ["__scopeId", "data-v-7c042de9"]
  ]),
  Ee = v(e({
    __name: "index",
    props: {
      open: Boolean,
      type: String,
      title: String,
      resourceType: String,
      hideRadio: Boolean,
      workflowId: String,
      itemWidth: Number,
      isUNET: Boolean
    },
    emits: ["createWorkflow", "closeModal"],
    setup(e, {
      emit: a
    }) {
      const l = e,
        t = c(null),
        o = a,
        i = c(I.WorkflowTop);
      j(M.ModelSource, {
        from: i
      });
      const r = S({
          get: () => (i.value = l.hideRadio ? I.WorkflowTop : I.WorkflowNode, l.open),
          set: e => {
            e || (t.value?.closeModal(), o("closeModal"))
          }
        }),
        n = () => {
          console.log("表单验证失败")
        };
      return (e, c) => {
        const a = O;
        return s(), _(a, {
          width: "960px",
          height: "540px",
          style: {
            "min-width": "1080px"
          },
          open: r.value,
          "onUpdate:open": c[0] || (c[0] = e => r.value = e),
          onOk: n,
          footer: null,
          destroyOnClose: !0
        }, {
          default: y((() => [h(Ce, K(l, {
            ref_key: "childComponent",
            ref: t
          }), null, 16)])),
          _: 1
        }, 8, ["open"])
      }
    }
  }), [
    ["__scopeId", "data-v-76d6e650"]
  ]);
export {
  Ee as R, de as a
};
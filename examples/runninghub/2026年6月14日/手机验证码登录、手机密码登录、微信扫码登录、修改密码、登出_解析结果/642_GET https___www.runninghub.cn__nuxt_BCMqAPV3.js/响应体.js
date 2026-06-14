import {
  a6 as e,
  Q as a,
  l,
  g as t,
  r as o,
  j as i,
  n as r,
  E as u,
  v as s,
  be as d,
  V as n,
  o as c,
  Z as m,
  e as v,
  $ as p,
  aq as y,
  K as k,
  a0 as _,
  h as f,
  a1 as g,
  X as b,
  Y as C,
  dW as E,
  a4 as T,
  aF as S,
  a2 as h,
  c3 as N,
  aD as M,
  aE as w,
  bf as Q,
  bg as V,
  O as q
} from "./DqA9KkXm.js";
import {
  QC_EDIT_TOOL_DESCRIPTORS as A,
  isQcEditToolSupported as O,
  getQcEditToolDescriptor as D,
  getSameMediaKindTools as U
} from "./D_-hiX_F.js";
import x from "./bOtiqZ4D.js";
import {
  useQcEditToolPricing as L
} from "./Ckmw8O2C.js"; /* empty css        */
const z = {
    class: "qc-edit-tool-modal__header"
  },
  j = {
    class: "qc-edit-tool-modal__title"
  },
  I = ["aria-label", "disabled"],
  R = {
    key: 0,
    class: "qc-edit-tool-modal__preview"
  },
  P = {
    class: "qc-edit-tool-modal__preview-frame"
  },
  H = ["src"],
  K = {
    key: 1,
    class: "qc-edit-tool-modal__preview-empty"
  },
  F = ["src", "alt"],
  Z = {
    key: 1,
    class: "qc-edit-tool-modal__preview-empty"
  },
  G = {
    key: 0,
    class: "qc-edit-tool-modal__mask-hint"
  },
  B = {
    class: "qc-edit-tool-modal__form"
  },
  W = {
    key: 0,
    class: "qc-edit-tool-modal__style-row"
  },
  X = {
    class: "qc-edit-tool-modal__style-label"
  },
  $ = {
    class: "qc-edit-tool-modal__style-value"
  },
  Y = {
    class: "qc-edit-tool-modal__style-menu"
  },
  J = ["onClick"],
  ee = {
    class: "qc-edit-tool-modal__actions"
  },
  ae = {
    key: 0,
    class: "qc-edit-tool-modal__actions-left"
  },
  le = {
    key: 0,
    class: "qc-edit-tool-modal__stack-hint"
  },
  te = {
    key: 1,
    class: "qc-edit-tool-modal__actions-left"
  },
  oe = {
    key: 0,
    class: "qc-edit-tool-modal__thumb"
  },
  ie = ["src"],
  re = ["src"],
  ue = {
    key: 1,
    class: "qc-edit-tool-modal__model"
  },
  se = {
    key: 2,
    class: "qc-edit-tool-modal__action-tabs"
  },
  de = ["onClick"],
  ne = {
    class: "qc-edit-tool-modal__actions-right"
  },
  ce = q(e({
    __name: "QCEditToolModal",
    props: {
      open: {
        type: Boolean
      },
      tool: {},
      sourceUrl: {},
      task: {},
      buryType: {
        default: void 0
      }
    },
    emits: ["update:open", "cancel", "submit", "switch-tool"],
    setup(e, {
      emit: q
    }) {
      const ce = e,
        me = q,
        {
          t: ve
        } = a(),
        pe = l(),
        ye = t({
          get: () => ce.open,
          set: e => me("update:open", e)
        }),
        ke = o(ce.tool),
        _e = o(""),
        fe = o({});
      i((() => [ce.open, ce.tool]), (([e, a]) => {
        e && (ke.value = O(String(a)) ? String(a) : A[0].tool, _e.value = "", fe.value = {})
      }), {
        immediate: !0
      });
      const ge = t((() => D(ke.value))),
        be = t((() => {
          const e = fe.value || {},
            a = {};
          return Object.keys(e).forEach((l => {
            const t = e[l];
            "string" != typeof t && "number" != typeof t || (a[l] = t)
          })), a
        })),
        {
          currentModel: Ce,
          modelList: Ee,
          modelLabel: Te,
          skuId: Se,
          modelConfig: he,
          initialParams: Ne,
          getParamsKeyByType: Me,
          cost: we,
          feePreviewPricing: Qe,
          freeLimit: Ve,
          freeLimitCount: qe,
          selectModel: Ae
        } = L({
          tool: ke,
          formData: fe,
          enabled: t((() => ce.open)),
          sourceUrl: r(ce, "sourceUrl"),
          prompt: _e
        });
      i((() => Ne.value), (e => {
        if (!e || !Object.keys(e).length) return;
        const a = {
            ...e
          },
          l = fe.value || {};
        Object.keys(l).forEach((e => {
          null != l[e] && "" !== l[e] && (a[e] = l[e])
        })), fe.value = a
      }), {
        immediate: !0,
        deep: !0
      });
      const Oe = {
          standard: "QuickCreateV2.EditToolModelNameStandard",
          lowres: "QuickCreateV2.EditToolModelNameLowRes",
          "low-res": "QuickCreateV2.EditToolModelNameLowRes",
          "low resolution": "QuickCreateV2.EditToolModelNameLowRes",
          highfidelity: "QuickCreateV2.EditToolModelNameHighFidelity",
          "high-fidelity": "QuickCreateV2.EditToolModelNameHighFidelity",
          "high fidelity": "QuickCreateV2.EditToolModelNameHighFidelity",
          digitalart: "QuickCreateV2.EditToolModelNameDigitalArt",
          "digital-art": "QuickCreateV2.EditToolModelNameDigitalArt",
          "digital art": "QuickCreateV2.EditToolModelNameDigitalArt",
          textoptimize: "QuickCreateV2.EditToolModelNameTextOptimize",
          "text-optimize": "QuickCreateV2.EditToolModelNameTextOptimize",
          "text optimization": "QuickCreateV2.EditToolModelNameTextOptimize",
          textrefine: "QuickCreateV2.EditToolModelNameTextOptimize",
          "text refine": "QuickCreateV2.EditToolModelNameTextOptimize",
          "text-refine": "QuickCreateV2.EditToolModelNameTextOptimize",
          cgi: "QuickCreateV2.EditToolModelNameDigitalArt",
          "cg render": "QuickCreateV2.EditToolModelNameDigitalArt",
          "通用": "QuickCreateV2.EditToolModelNameStandard",
          "低分辨率": "QuickCreateV2.EditToolModelNameLowRes",
          "高保真": "QuickCreateV2.EditToolModelNameHighFidelity",
          "数字艺术": "QuickCreateV2.EditToolModelNameDigitalArt",
          "文字优化": "QuickCreateV2.EditToolModelNameTextOptimize"
        },
        De = e => {
          const a = e.name ?? e.modelName ?? "",
            l = (e => {
              const a = e.toLowerCase().replace(/[\s_-]+/g, "");
              for (const [l, t] of Object.entries(Oe)) {
                const e = l.toLowerCase().replace(/[\s_-]+/g, "");
                if (e === a) return t;
                if (!(e.length <= 3) && (a.includes(e) || e.includes(a))) return t
              }
            })(String(a));
          if (l) return ve(l);
          const t = pe.value ? e.skuNameAi ?? e.skuNameEn ?? e.skuName : e.skuNameCn ?? e.skuName;
          return String(t || e.modelCode || "")
        },
        Ue = t((() => {
          const e = new Set;
          return Ee.value.reduce(((a, l) => {
            const t = l.modelCode || "";
            return e.has(t) || (e.add(t), a.push({
              label: De(l) || t,
              value: t
            })), a
          }), [])
        })),
        xe = t((() => Ce.value?.modelCode || "")),
        Le = t((() => (e => {
          const a = String(e.modelCode ?? "").match(/^([a-zA-Z][a-zA-Z0-9]*)/);
          if (a) return a[1];
          const l = String(e.skuNameEn ?? e.skuNameAi ?? ""),
            t = String(e.skuNameCn ?? "");
          for (const r of [l, t]) {
            const e = r.match(/^([a-zA-Z][a-zA-Z0-9]*)/);
            if (e) return e[1]
          }
          const o = De(e),
            i = o.match(/^([a-zA-Z][a-zA-Z0-9_-]*)/);
          return i ? i[1] : o
        })(Ce.value))),
        ze = t((() => {
          const e = Ue.value.find((e => e.value === xe.value));
          return e?.label || ""
        })),
        je = o(!1),
        Ie = () => {
          je.value = !1
        };
      u((() => document.addEventListener("click", Ie))), s((() => document.removeEventListener("click", Ie)));
      const Re = e => {
        fe.value = {}, Ae(String(e))
      };
      i(Ue, (e => {
        const a = ge.value?.tool ?? "";
        if (!Je.has(a)) return;
        if (e.length < 2) return;
        const l = e.find((e => /\bpro\b/i.test(e.label) && !/official/i.test(e.label)));
        l && l.value !== xe.value && Re(l.value)
      }));
      const Pe = t((() => {
          const e = fe.value || {},
            a = e.generateNum ?? e.count ?? e.batchSize ?? 1,
            l = Number(a);
          return Number.isFinite(l) && l >= 1 ? l : 1
        })),
        He = t((() => Se.value ?? void 0)),
        Ke = o(null),
        Fe = t((() => ge.value ? ve(ge.value.labelI18nKey) : ""));
      t((() => ge.value ? U(ge.value.mediaKind) : []));
      const Ze = t((() => {
          const e = ge.value?.modalWidth;
          return null != e ? "number" == typeof e ? `${e}px` : e : "stack" === ge.value?.layoutMode ? "770px" : "video" === ge.value?.mediaKind ? "880px" : "780px"
        })),
        Ge = t((() => "stack" === ge.value?.layoutMode)),
        Be = t((() => Ge.value || !0 === ge.value?.hidePreviewInBody)),
        We = t((() => !ge.value || Ge.value ? "" : ge.value.tool === d.IMAGE_REDRAW ? ve("QuickCreateV2.EditToolMaskHintRedraw") : ge.value.tool === d.IMAGE_ERASE ? ve("QuickCreateV2.EditToolMaskHintErase") : "")),
        Xe = t((() => {
          if (!ge.value || !Ge.value) return "";
          const e = ge.value.stackFooterHintI18nKey;
          return e ? ve(e) : ""
        })),
        $e = t((() => !!ce.sourceUrl && !!ge.value)),
        Ye = new Set([]),
        Je = new Set([d.IMAGE_CUTOUT]),
        ea = new Set([Q.VIDEO_HD]),
        aa = new Set([d.IMAGE_EXPAND, d.IMAGE_REDRAW, d.IMAGE_ERASE]),
        la = new Set([V.SCALE, V.ASPECT_RATIO, "resolution"]),
        ta = new Set(["resolution", "outputResolution"]),
        oa = e => !(!e?.paramName || !1 === e.display) && (!!la.has(String(e.type ?? "")) || !!ta.has(String(e.paramName ?? ""))),
        ia = t((() => {
          const e = ge.value?.tool ?? "";
          if (!aa.has(e)) return null;
          return (Array.isArray(he.value) ? he.value : []).find(oa) ?? null
        })),
        ra = t((() => ia.value?.paramName ? String(ia.value.paramName) : "")),
        ua = t((() => {
          const e = ge.value?.tool ?? "";
          return Ye.has(e) && Ue.value.length > 1
        })),
        sa = t((() => {
          const e = ge.value?.tool ?? "";
          return !Je.has(e) && (ea.has(e) ? Ue.value.length > 0 : Ue.value.length > 1 && !ua.value)
        })),
        da = t((() => {
          if (ua.value) return (e => {
            if (e.length < 2) return e;
            const a = e.map((e => e.label)),
              l = a[0].split(/\s+/);
            let t = 0;
            for (let o = 0; o < l.length && a.every((e => e.split(/\s+/)[o]?.toLowerCase() === l[o].toLowerCase())); o++) t = o + 1;
            return e.map((e => ({
              label: e.label.split(/\s+/).slice(t).join(" ").trim() || "Standard",
              value: e.value
            })))
          })(Ue.value);
          const e = ia.value;
          if (!e) return [];
          return (Array.isArray(e.optionValue) ? e.optionValue : []).map((e => {
            if (null == e) return {
              label: "",
              value: ""
            };
            if ("object" == typeof e && !Array.isArray(e)) {
              const a = e,
                l = a.value ?? a.optionValue ?? a.code,
                t = a.label ?? a.title;
              return {
                label: String(t ?? l ?? ""),
                value: l ?? ""
              }
            }
            return {
              label: String(e),
              value: e
            }
          }))
        })),
        na = t((() => ua.value ? xe.value : ra.value ? String(fe.value[ra.value] ?? "") : "")),
        ca = () => {
          ma.value || (me("cancel"), me("update:open", !1))
        },
        ma = o(!1),
        va = async () => {
          if ($e.value && ge.value && !ma.value) {
            ma.value = !0;
            try {
              let e = {
                ...fe.value
              };
              const a = Ke.value;
              if (a && "function" == typeof a.prepareSubmit) {
                const l = await a.prepareSubmit();
                if (!1 === l) return;
                l && "object" == typeof l && (e = {
                  ...e,
                  ...l
                })
              }
              if (ge.value.tool === Q.VIDEO_HD) {
                const a = String(ce.sourceUrl || "").trim();
                if (a) {
                  const l = (Array.isArray(he.value) ? he.value : []).find((e => {
                      const a = String(e?.type ?? "").toLowerCase();
                      if ("videourl" === a || "video_url" === a) return !0;
                      const l = String(e?.paramName ?? "").toLowerCase();
                      return "videourl" === l || "video_url" === l
                    })),
                    t = l?.paramName?.trim() || "videoUrl";
                  e = {
                    ...e,
                    [t]: a
                  }
                }
              }
              me("submit", {
                tool: ge.value.tool,
                sourceUrl: ce.sourceUrl,
                prompt: _e.value || void 0,
                formData: e,
                task: ce.task,
                skuId: Se.value,
                modelCode: Ce.value?.modelCode ?? null,
                modelLabel: Te.value,
                cost: we.value.coin,
                freeLimit: Ve.value,
                freeLimitCount: qe.value
              }), me("update:open", !1)
            } finally {
              ma.value = !1
            }
          }
        };
      return (e, a) => {
        const l = w;
        return c(), n(l, {
          open: ye.value,
          "onUpdate:open": a[3] || (a[3] = e => ye.value = e),
          footer: null,
          closable: !1,
          maskClosable: !1,
          centered: "",
          width: Ze.value,
          wrapClassName: "qc-edit-tool-modal-wrap",
          destroyOnClose: "",
          maskStyle: {
            backgroundColor: "rgba(0,0,0,.8)",
            backdropFilter: "blur(8px)"
          }
        }, {
          default: m((() => [ge.value ? (c(), v("div", {
            key: 0,
            class: y(["qc-edit-tool-modal", {
              "is-stack": Ge.value
            }])
          }, [k("div", z, [k("span", j, _(Fe.value), 1), k("button", {
            type: "button",
            class: "qc-edit-tool-modal__close",
            "aria-label": f(ve)("Cancel"),
            disabled: ma.value,
            onClick: ca
          }, a[4] || (a[4] = [k("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.6",
            "aria-hidden": "true"
          }, [k("path", {
            d: "M6 6l12 12M18 6L6 18",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          })], -1)]), 8, I)]), k("div", {
            class: y(["qc-edit-tool-modal__body", {
              "is-no-preview": Be.value
            }])
          }, [Be.value ? p("", !0) : (c(), v("div", R, [k("div", P, ["video" === ge.value.mediaKind ? (c(), v(g, {
            key: 0
          }, [e.sourceUrl ? (c(), v("video", {
            key: 0,
            class: "qc-edit-tool-modal__preview-media",
            src: e.sourceUrl,
            muted: "",
            playsinline: "",
            preload: "metadata",
            controls: ""
          }, null, 8, H)) : (c(), v("div", K, _(f(ve)("QuickCreateV2.EditToolNoSource")), 1))], 64)) : (c(), v(g, {
            key: 1
          }, [e.sourceUrl ? (c(), v("img", {
            key: 0,
            class: "qc-edit-tool-modal__preview-media",
            src: e.sourceUrl,
            alt: Fe.value,
            loading: "lazy",
            decoding: "async"
          }, null, 8, F)) : (c(), v("div", Z, _(f(ve)("QuickCreateV2.EditToolNoSource")), 1))], 64))]), We.value ? (c(), v("p", G, _(We.value), 1)) : p("", !0)])), k("div", B, [sa.value ? (c(), v("div", W, [k("span", X, _(f(ve)("QuickCreateV2.EditToolStyle")), 1), k("div", {
            class: y(["qc-edit-tool-modal__style-select", {
              "is-open": je.value
            }]),
            onClick: a[0] || (a[0] = b((e => je.value = !je.value), ["stop"]))
          }, [k("span", $, _(ze.value), 1), C(f(E), {
            class: "qc-edit-tool-modal__style-caret"
          }), C(T, {
            name: "qc-style-fade"
          }, {
            default: m((() => [S(k("div", Y, [(c(!0), v(g, null, h(Ue.value, (e => (c(), v("div", {
              key: String(e.value),
              class: y(["qc-edit-tool-modal__style-item", {
                "is-selected": e.value === xe.value
              }]),
              onClick: b((a => {
                Re(e.value), je.value = !1
              }), ["stop"])
            }, _(e.label), 11, J)))), 128))], 512), [
              [N, je.value]
            ])])),
            _: 1
          })], 2)])) : p("", !0), (c(), n(M(ge.value.formComponent), {
            ref_key: "formInstanceRef",
            ref: Ke,
            formData: fe.value,
            "onUpdate:formData": a[1] || (a[1] = e => fe.value = e),
            prompt: _e.value,
            "onUpdate:prompt": a[2] || (a[2] = e => _e.value = e),
            tool: ge.value.tool,
            "source-url": e.sourceUrl,
            task: e.task,
            "model-config": f(he),
            "get-params-key-by-type": f(Me)
          }, null, 40, ["formData", "prompt", "tool", "source-url", "task", "model-config", "get-params-key-by-type"]))])], 2), k("div", ee, [Ge.value ? (c(), v("div", ae, [Xe.value ? (c(), v("span", le, _(Xe.value), 1)) : p("", !0)])) : f(Te) || e.sourceUrl ? (c(), v("div", te, [e.sourceUrl ? (c(), v("div", oe, ["video" === ge.value?.mediaKind ? (c(), v("video", {
            key: 0,
            class: "qc-edit-tool-modal__thumb-media",
            src: e.sourceUrl,
            muted: "",
            playsinline: "",
            preload: "metadata"
          }, null, 8, ie)) : (c(), v("img", {
            key: 1,
            class: "qc-edit-tool-modal__thumb-media",
            src: e.sourceUrl,
            alt: "",
            loading: "lazy"
          }, null, 8, re))])) : p("", !0), f(Te) ? (c(), v("span", ue, _(f(ve)("QuickCreateV2.EditToolUsingModel")) + ": " + _(Le.value), 1)) : p("", !0)])) : p("", !0), da.value.length > 1 ? (c(), v("div", se, [(c(!0), v(g, null, h(da.value, (e => (c(), v("button", {
            key: String(e.value),
            type: "button",
            class: y(["qc-edit-tool-modal__action-tab", {
              "is-active": String(e.value) === String(na.value)
            }]),
            onClick: a => {
              return l = e.value, void(ua.value ? Re(l) : ra.value && (fe.value = {
                ...fe.value,
                [ra.value]: l
              }));
              var l
            }
          }, _(e.label), 11, de)))), 128))])) : p("", !0), k("div", ne, [C(x, {
            collapsed: "",
            disabled: !$e.value,
            loading: ma.value,
            "loading-text": f(ve)("QuickCreateV2.EditToolPreparing"),
            "disabled-tip": ma.value ? f(ve)("QuickCreateV2.EditToolPreparing") : $e.value ? "" : f(ve)("QuickCreateV2.EditToolNoSource"),
            cost: f(we),
            pricing: f(Qe) ?? void 0,
            "param-selection": be.value,
            "free-count": f(Ve) ? f(qe) ?? 0 : -1,
            "price-quantity": Pe.value,
            "bury-type": e.buryType,
            "bury-model-id": He.value,
            onClick: va
          }, null, 8, ["disabled", "loading", "loading-text", "disabled-tip", "cost", "pricing", "param-selection", "free-count", "price-quantity", "bury-type", "bury-model-id"])])])], 2)) : p("", !0)])),
          _: 1
        }, 8, ["open", "width"])
      }
    }
  }), [
    ["__scopeId", "data-v-f628f5dc"]
  ]),
  me = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: ce
  }, Symbol.toStringTag, {
    value: "Module"
  })),
  ve = Object.freeze(Object.defineProperty({
    __proto__: null,
    QCEditToolModal: ce,
    QC_EDIT_TOOL_DESCRIPTORS: A,
    getQcEditToolDescriptor: D,
    getSameMediaKindTools: U,
    isQcEditToolSupported: O
  }, Symbol.toStringTag, {
    value: "Module"
  }));
export {
  ce as Q, me as a, ve as i
};
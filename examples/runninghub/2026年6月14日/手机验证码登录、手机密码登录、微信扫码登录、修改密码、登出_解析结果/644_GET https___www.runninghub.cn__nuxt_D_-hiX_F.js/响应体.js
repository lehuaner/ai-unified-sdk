const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./C6phDOFe.js", "./BUc_UOIV.js", "./DqA9KkXm.js", "./entry.BZ4wk-Vl.css", "./DujhOqnv.js", "./Beg4gpT3.js", "./QCEditDynamicFields.BXQ09b7p.css", "./Cp-uckdx.js", "./CRzlpJfe.js", "./Fuu8SpbT.js", "./QCEditMaskCanvas.CKPcKkbr.css", "./QCEditFormRedraw.BNuwkWpw.css", "./C0NSRbbh.js", "./QCEditFormErase.B7HTuaoL.css", "./QexiOCaM.js", "./QCEditFormEnhance.vBk-KW70.css", "./BF_TshtC.js", "./pd_Sm2S3.js", "./QCEditOutpaintCanvas.CvYqkwrq.css", "./QCEditFormExpand.Daig2omh.css", "./DSfCcqjY.js", "./QCEditFormCutout.BdPTD1N-.css", "./DzpbwK-I.js", "./QCEditFormCrop.Dy9UgteJ.css", "./Cr9_wcea.js", "./QCEditFormNormalCrop.OdvrNC5G.css", "./CX1v4L2a.js", "./QCEditFormMultiAngle.BQmY1Xqf.css", "./Q3RWfKSa.js", "./ZFEOZDfe.js", "./QCEditFormLighting.CtZynsH7.css", "./d6CPf5tn.js", "./QCEditFormVideoHd.CutlJpNR.css"]))) => i.map(i => d[i]);
import {
  bd as o,
  be as e,
  bf as t,
  aL as i
} from "./DqA9KkXm.js";
import {
  Q as a,
  a as r,
  b as m,
  c as n,
  d as l,
  e as _,
  f as d
} from "./CvunbD6M.js";
import {
  Q as s
} from "./n9hAZJtG.js";
import {
  _ as c
} from "./C65YuUTH.js";
const E = [{
    tool: e.IMAGE_REDRAW,
    mediaKind: "image",
    labelI18nKey: "QuickCreateV2.Repaint",
    icon: a,
    formComponent: o((() => i((() => import("./C6phDOFe.js")), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]), import.meta.url))),
    layoutMode: "stack",
    stackFooterHintI18nKey: "QuickCreateV2.EditToolMaskHintRedraw"
  }, {
    tool: e.IMAGE_ERASE,
    mediaKind: "image",
    labelI18nKey: "QuickCreateV2.Erase",
    icon: r,
    formComponent: o((() => i((() => import("./C0NSRbbh.js")), __vite__mapDeps([12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 13]), import.meta.url))),
    layoutMode: "stack",
    stackFooterHintI18nKey: "QuickCreateV2.EditToolMaskHintErase"
  }, {
    tool: e.IMAGE_ENHANCE,
    mediaKind: "image",
    labelI18nKey: "QuickCreateV2.Enhance",
    icon: m,
    formComponent: o((() => i((() => import("./QexiOCaM.js")), __vite__mapDeps([14, 1, 2, 3, 4, 5, 6, 15]), import.meta.url))),
    hidePreviewInBody: !0,
    modalWidth: 530
  }, {
    tool: e.IMAGE_EXPAND,
    mediaKind: "image",
    labelI18nKey: "QuickCreateV2.Expand",
    icon: n,
    formComponent: o((() => i((() => import("./BF_TshtC.js")), __vite__mapDeps([16, 1, 2, 3, 4, 5, 6, 17, 18, 19]), import.meta.url))),
    layoutMode: "stack",
    stackFooterHintI18nKey: "QuickCreateV2.EditToolOutpaintHint"
  }, {
    tool: e.IMAGE_CUTOUT,
    mediaKind: "image",
    labelI18nKey: "QuickCreateV2.Cutout",
    icon: l,
    formComponent: o((() => i((() => import("./DSfCcqjY.js")), __vite__mapDeps([20, 2, 3, 21]), import.meta.url))),
    layoutMode: "stack",
    stackFooterHintI18nKey: "canvas.imageToolbar.cutoutDesc"
  }, {
    tool: e.IMAGE_CROP,
    mediaKind: "image",
    labelI18nKey: "QuickCreateV2.GridCrop",
    icon: _,
    formComponent: o((() => i((() => import("./DzpbwK-I.js")), __vite__mapDeps([22, 2, 3, 23]), import.meta.url))),
    layoutMode: "stack",
    stackFooterHintI18nKey: "canvas.imageToolbar.gridCropSelectGrid"
  }, {
    tool: e.IMAGE_NORMAL_CROP,
    mediaKind: "image",
    labelI18nKey: "QuickCreateV2.NormalCrop",
    icon: s,
    formComponent: o((() => i((() => import("./Cr9_wcea.js")), __vite__mapDeps([24, 2, 3, 25]), import.meta.url))),
    layoutMode: "stack"
  }, {
    tool: e.IMAGE_MULTIANGLE,
    mediaKind: "image",
    labelI18nKey: "QuickCreateV2.Angle",
    icon: d,
    formComponent: o((() => i((() => import("./CX1v4L2a.js")), __vite__mapDeps([26, 2, 3, 1, 4, 5, 6, 27]), import.meta.url)))
  }, {
    tool: e.IMAGE_LIGHT,
    mediaKind: "image",
    labelI18nKey: "QuickCreateV2.Lighting",
    icon: c,
    formComponent: o((() => i((() => import("./Q3RWfKSa.js")), __vite__mapDeps([28, 2, 3, 29, 30]), import.meta.url))),
    hidePreviewInBody: !0,
    modalWidth: 880
  }, {
    tool: t.VIDEO_HD,
    mediaKind: "video",
    labelI18nKey: "QuickCreateV2.HD",
    icon: m,
    hidePreviewInBody: !0,
    modalWidth: 540,
    formComponent: o((() => i((() => import("./d6CPf5tn.js")), __vite__mapDeps([31, 1, 2, 3, 4, 5, 6, 32]), import.meta.url)))
  }],
  p = E.reduce(((o, e) => (o[e.tool] = e, o)), {}),
  I = o => !!o && Object.prototype.hasOwnProperty.call(p, o),
  u = o => o ? p[o] ?? null : null,
  C = o => E.filter((e => e.mediaKind === o));
export {
  E as QC_EDIT_TOOL_DESCRIPTORS, u as getQcEditToolDescriptor, C as getSameMediaKindTools, I as isQcEditToolSupported
};
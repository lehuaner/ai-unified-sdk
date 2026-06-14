import {
  S as e,
  A as r
} from "./DqA9KkXm.js";
const t = r => {
    switch (r) {
      case e.STANDARD_MODEL:
        return "api_page_search_hot_word_standard_model";
      case e.WEBAPP:
        return "api_page_search_hot_word_webapp";
      case e.WORKFLOW:
        return "api_page_search_hot_word_workflow"
    }
  },
  a = r => {
    switch (r) {
      case e.STANDARD_MODEL:
        return "standard-model";
      case e.WEBAPP:
        return "webapp";
      case e.WORKFLOW:
        return "workflow"
    }
  },
  c = r => {
    switch (r) {
      case "standard-model":
      case "STANDARD_MODEL":
        return e.STANDARD_MODEL;
      case "webapp":
      case "WEBAPP":
        return e.WEBAPP;
      case "workflow":
      case "WORKFLOW":
        return e.WORKFLOW
    }
  },
  p = (r, t, a) => {
    switch (r) {
      case e.STANDARD_MODEL:
        return {
          searchBtn: t("ApiKey.ViewAllStandardModelAPI")
        };
      case e.WEBAPP:
        return {
          searchBtn: t("ApiKey.ViewAllAIApplicationAPI"), searchInputText: t("ApiKey.SearchCuratedAIApplicationAPI")
        };
      case e.WORKFLOW:
        return {
          searchBtn: t("ApiKey.ViewAllWorkflowAPI"), searchInputText: t("ApiKey.SearchCuratedComfyUIWorkflowAPI")
        };
      default:
        return {
          searchBtn: ""
        }
    }
  },
  n = t => {
    switch (t) {
      case e.STANDARD_MODEL:
        return {};
      case e.WEBAPP:
        return {
          apiType: r.WEBAPP_SKU
        };
      case e.WORKFLOW:
        return {
          apiType: r.WORKFLOW_SKU
        }
    }
  },
  s = e => {
    switch (e) {
      case "WORKFLOW":
        return {
          apiType: r.WORKFLOW
        };
      case "WEBAPP":
        return {
          apiType: r.WEBAPP
        };
      case "FAST_WEBAPP":
        return {
          apiType: r.FAST_CREATION
        };
      case "SKU_INNER_API":
      case "SKU_EXTERNAL_API":
        return {
          apiType: r.STANDARD_SKU
        };
      case "SKU_WEBAPP_API":
        return {
          apiType: r.WEBAPP_SKU
        };
      case "SKU_WORKFLOW_API":
        return {
          apiType: r.WORKFLOW_SKU
        };
      default:
        return {}
    }
  },
  i = (r, t, a) => {
    const c = e => {
      let r = "",
        a = "CNY" === e?.currency ? "¥" : "$";
      const c = e?.price,
        p = 0 === c || "0" === c || "" === c || null == c;
      let n = p ? "" : c,
        s = (t ? e?.priceTextEn : e?.priceText) || "";
      const i = s.includes("{price}");
      if (s = s?.replace("{price}", p ? "" : a + n) || "", i && (n = "", a = ""), p && (n = "", a = ""), e && "FIXED" !== e?.priceMode) {
        const a = e.amount && 1 !== e.amount ? e.amount : "";
        r = t ? `/${a}${e?.unitNameEn}` : `/${a}${e?.unitName}`
      }
      return {
        priceType: "NEW",
        currency: a,
        price: n,
        extraText: r,
        priceText: s
      }
    };
    let p = null;
    if (r?.simplePrice) return p = r.simplePrice, c(p);
    if (r?.priceType && r.categoryType && r.categoryType !== e.STANDARD_MODEL) {
      return {
        priceType: "OLD",
        priceText: a(1 == r?.priceType ? "ApiKey.RuntimeFee" : "ApiKey.ThirdPartyAPICallFee")
      }
    }
    return r?.price ? (p = r.price, c(p)) : null
  },
  A = e => {
    const r = Number(e);
    return r < 1e3 ? r : r < 1e4 ? `${parseFloat((r/1e3).toFixed(2))}k` : r < 1e6 ? `${parseFloat((r/1e4).toFixed(2))}w` : `${parseFloat((r/1e6).toFixed(2))}M`
  },
  u = (e, r) => "RH Art",
  o = r => {
    switch (r) {
      case e.STANDARD_MODEL:
        return 4;
      case e.WEBAPP:
        return 9;
      case e.WORKFLOW:
        return 12
    }
  },
  W = r => {
    switch (r) {
      case e.STANDARD_MODEL:
        return 5;
      case e.WEBAPP:
        return 10;
      case e.WORKFLOW:
        return 13
    }
  };
export {
  s as ConvertTaskTypeToApiType, i as converPriceToUI, n as convertCategoryTypeToApiType, a as convertCategoryTypeToRouterPath, c as convertRouterPathToCategoryType, A as convertRunsCountToText, u as convertSourceTypeToText, o as getCategoryTitleIdByCategoryType, p as getConfigByCategoryType, W as getParentIdByCategoryType, t as getSearchKeyWithCategoryType
};
import {
  u as t
} from "./DqA9KkXm.js";

function e() {
  const {
    $Service: e
  } = t(), o = e;
  return {
    getHomeModelList: function(t) {
      const e = {};
      return (t || o).post("/api/portal/home/model/list", {}, {
        headers: e
      })
    },
    getHomeWorkflowList: function(t) {
      const e = {};
      return (t || o).post("/api/portal/home/workflow/list", {}, {
        headers: e
      })
    },
    getHomeWebappList: function(t) {
      const e = {};
      return (t || o).post("/api/portal/home/webapp/list", {}, {
        headers: e
      })
    },
    getHomeDictConfig: function(t, e) {
      const i = {};
      return (t || o).post("/api/portal/getDictConfig", e, {
        headers: i
      })
    },
    getHomePublished: function(t, e, i) {
      return (t || o).post("/api/home/published", e, i)
    },
    getHomeDraft: function(t, e) {
      return (t || o).post("/api/home/draft", e)
    },
    checkHomeWhitelist: function(t) {
      const e = {};
      return (t || o).post("/api/home/whitelist/check", {}, {
        headers: e
      })
    }
  }
}
export {
  e as u
};
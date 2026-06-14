import {
  r as e,
  D as a,
  al as t,
  g as s,
  B as o
} from "./DqA9KkXm.js";

function i({
  isEditing: t,
  label: s,
  onSave: o,
  onCancel: i
}) {
  const r = e(!1);
  let n = !1;
  return {
    isComposing: r,
    handleKeydown: function(e) {
      if ("Enter" === e.key) {
        if (e.isComposing || r.value) return void(n = !0);
        e.preventDefault(), o()
      } else "Escape" === e.key && (e.preventDefault(), i())
    },
    handleCompositionStart: function() {
      r.value = !0
    },
    handleCompositionEnd: function() {
      r.value = !1, n && (n = !1, a((() => o())))
    }
  }
}

function r(e) {
  return "storyCanvas" === e ? "storyCanvas" : "infiniteCanvas"
}

function n() {
  const {
    isStoryCanvas: e
  } = function() {
    const e = t(),
      a = s((() => r(e.name))),
      o = s((() => "storyCanvas" === e.name || "story" === e.meta.canvasVariant ? "story" : "default")),
      i = s((() => "story" === o.value));
    return {
      canvasRouteName: a,
      canvasVariant: o,
      isStoryCanvas: i
    }
  }();
  return {
    isStoryCanvasRoute: e
  }
}
const l = 1,
  u = 2,
  d = 3;

function p(e) {
  return e && e.role && e.subKind && null != e.variantId ? `${e.role}::${e.subKind}::${String(e.variantId)}` : ""
}
const y = {
    name: "美术设定（项目 2063832245262602241）",
    nodes: [{
      id: "character-main-2063832531156213762",
      type: "rh-image",
      position: {
        x: 0,
        y: 0
      },
      data: {
        title: "陆阳-主形象",
        label: "陆阳-主形象",
        storyLabel: "陆阳-主形象",
        storyType: l,
        subType: "text-image",
        modelCode: "text-image-rhart-image-n-pro",
        generateNum: 1,
        status: "finished",
        params: {
          prompt: "陆阳，三视图，正面/侧面/背面",
          aspectRatio: "16:9"
        },
        output: [{
          url: "https://rh-canvas-files.xiaoyaoyou.com/default/volc/asset/asset-20260331192029-8pp89/033119202908998209.png?imageMogr2/quality/100/ignore-error/1",
          success: !0,
          code: 0,
          outputType: "image"
        }],
        storyMeta: {
          role: "CHARACTER",
          subKind: "MAIN",
          characterImageMode: "TURNAROUND",
          op: "GENERATE",
          variantId: "2063832531156213762"
        }
      }
    }, {
      id: "character-outfit-2064276593822838786",
      type: "rh-image",
      position: {
        x: 440,
        y: 0
      },
      data: {
        title: "陆阳-服饰2",
        label: "陆阳-服饰2",
        storyLabel: "陆阳-服饰2",
        storyType: d,
        subType: "image-image",
        modelCode: "image-image-rhart-image-n-g31-flash-official",
        generateNum: 1,
        status: "finished",
        params: {
          prompt: "保持人物一致，更换服饰造型 2"
        },
        output: [{
          url: "https://rh-canvas-files.xiaoyaoyou.com/default/volc/asset/asset-20260415111115-bq22r/041511111548570327.png?imageMogr2/quality/100/ignore-error/1",
          success: !0,
          code: 0,
          outputType: "image"
        }],
        storyMeta: {
          role: "CHARACTER",
          subKind: "OUTFIT",
          characterImageMode: "TURNAROUND",
          op: "EDIT",
          variantId: "2064276593822838786"
        }
      }
    }, {
      id: "character-main-2063832531168796673",
      type: "rh-image",
      position: {
        x: 0,
        y: 800
      },
      data: {
        title: "沈雨-主形象",
        label: "沈雨-主形象",
        storyLabel: "沈雨-主形象",
        storyType: l,
        subType: "text-image",
        modelCode: "text-image-rhart-image-n-pro",
        generateNum: 1,
        status: "finished",
        params: {
          prompt: "沈雨，三视图，正面/侧面/背面",
          aspectRatio: "16:9"
        },
        output: [{
          url: "https://rh-canvas-files.xiaoyaoyou.com/default/volc/asset/asset-20260331113258-54cx4/033111325842526117.png?imageMogr2/quality/100/ignore-error/1",
          success: !0,
          code: 0,
          outputType: "image"
        }],
        storyMeta: {
          role: "CHARACTER",
          subKind: "MAIN",
          characterImageMode: "TURNAROUND",
          op: "GENERATE",
          variantId: "2063832531168796673"
        }
      }
    }, {
      id: "scene-main-2063832442161471489",
      type: "rh-image",
      position: {
        x: 0,
        y: 1600
      },
      data: {
        title: "陆阳家/客厅·日-全景",
        label: "陆阳家/客厅·日",
        storyLabel: "陆阳家/客厅·日",
        storyType: u,
        subType: "text-image",
        modelCode: "text-image-rhart-image-n-pro",
        generateNum: 1,
        status: "finished",
        params: {
          prompt: "陆阳家客厅，白天，360 全景",
          aspectRatio: "16:9"
        },
        output: [{
          url: "https://rh-canvas-files.xiaoyaoyou.com/default/volc/asset/asset-20260331192029-8pp89/033119202908998209.png?imageMogr2/quality/100/ignore-error/1",
          success: !0,
          code: 0,
          outputType: "image"
        }],
        storyMeta: {
          role: "SCENE",
          subKind: "MAIN",
          sceneImageMode: "PANORAMA",
          op: "GENERATE",
          variantId: "2063832442161471489"
        }
      }
    }, {
      id: "scene-main-2063832442182443009",
      type: "rh-image",
      position: {
        x: 0,
        y: 2400
      },
      data: {
        title: "街角咖啡馆·日",
        label: "街角咖啡馆·日",
        storyLabel: "街角咖啡馆·日",
        storyType: u,
        subType: "text-image",
        modelCode: "text-image-rhart-image-n-pro",
        generateNum: 1,
        status: "finished",
        params: {
          prompt: "街角咖啡馆，白天，普通视角",
          aspectRatio: "16:9"
        },
        output: [{
          url: "https://rh-canvas-files.xiaoyaoyou.com/default/volc/asset/asset-20260415111115-bq22r/041511111548570327.png?imageMogr2/quality/100/ignore-error/1",
          success: !0,
          code: 0,
          outputType: "image"
        }],
        storyMeta: {
          role: "SCENE",
          subKind: "MAIN",
          sceneImageMode: "NORMAL",
          op: "GENERATE",
          variantId: "2063832442182443009"
        }
      }
    }, {
      id: "scene-topdown-2063832442195025921",
      type: "rh-image",
      position: {
        x: 0,
        y: 3200
      },
      data: {
        title: "陆阳家/卧室·夜-俯视图",
        label: "陆阳家/卧室·夜",
        storyLabel: "陆阳家/卧室·夜",
        storyType: u,
        subType: "text-image",
        modelCode: "text-image-rhart-image-n-pro",
        generateNum: 1,
        status: "finished",
        params: {
          prompt: "陆阳家卧室，夜晚，俯视视角",
          aspectRatio: "1:1"
        },
        output: [{
          url: "https://rh-canvas-files.xiaoyaoyou.com/default/volc/asset/asset-20260331113258-54cx4/033111325842526117.png?imageMogr2/quality/100/ignore-error/1",
          success: !0,
          code: 0,
          outputType: "image"
        }],
        storyMeta: {
          role: "SCENE",
          subKind: "TOP_DOWN",
          sceneImageMode: "TOP_DOWN",
          op: "GENERATE",
          variantId: "2063832442195025921"
        }
      }
    }, {
      id: "scene-ninegrid-2063832442195025921",
      type: "rh-image",
      position: {
        x: 440,
        y: 3200
      },
      data: {
        title: "陆阳家/卧室·夜-9宫格",
        label: "陆阳家/卧室·夜-9宫格",
        storyLabel: "陆阳家/卧室·夜-9宫格",
        storyType: u,
        subType: "image-image",
        modelCode: "image-image-rhart-image-n-g31-flash-official",
        generateNum: 1,
        status: "finished",
        params: {
          prompt: "以俯视图为参考生成九宫格分块"
        },
        output: [{
          url: "https://rh-canvas-files.xiaoyaoyou.com/default/volc/asset/asset-20260331192029-8pp89/033119202908998209.png?imageMogr2/quality/100/ignore-error/1",
          success: !0,
          code: 0,
          outputType: "image"
        }],
        storyMeta: {
          role: "SCENE",
          subKind: "NINEGRID",
          sceneImageMode: "TOP_DOWN",
          op: "GENERATE",
          variantId: "2063832442195025921"
        }
      }
    }, {
      id: "prop-main-2063832531172990978",
      type: "rh-image",
      position: {
        x: 0,
        y: 4e3
      },
      data: {
        title: "相框",
        label: "相框",
        storyLabel: "相框",
        storyType: d,
        subType: "text-image",
        modelCode: "text-image-rhart-image-n-pro",
        generateNum: 1,
        status: "finished",
        params: {
          prompt: "相框，单视图，白底"
        },
        output: [{
          url: "https://rh-canvas-files.xiaoyaoyou.com/default/volc/asset/asset-20260415111115-bq22r/041511111548570327.png?imageMogr2/quality/100/ignore-error/1",
          success: !0,
          code: 0,
          outputType: "image"
        }],
        storyMeta: {
          role: "PROP",
          subKind: "MAIN",
          op: "GENERATE",
          variantId: "2063832531172990978"
        }
      }
    }, {
      id: "prop-main-2063832531181379585",
      type: "rh-image",
      position: {
        x: 440,
        y: 4e3
      },
      data: {
        title: "咖啡",
        label: "咖啡",
        storyLabel: "咖啡",
        storyType: d,
        subType: "text-image",
        modelCode: "text-image-rhart-image-n-pro",
        generateNum: 1,
        status: "finished",
        params: {
          prompt: "咖啡，单视图，白底"
        },
        output: [{
          url: "https://rh-canvas-files.xiaoyaoyou.com/default/volc/asset/asset-20260331113258-54cx4/033111325842526117.png?imageMogr2/quality/100/ignore-error/1",
          success: !0,
          code: 0,
          outputType: "image"
        }],
        storyMeta: {
          role: "PROP",
          subKind: "MAIN",
          op: "GENERATE",
          variantId: "2063832531181379585"
        }
      }
    }, {
      id: "prop-main-2063832531185573890",
      type: "rh-image",
      position: {
        x: 0,
        y: 4800
      },
      data: {
        title: "纸巾",
        label: "纸巾",
        storyLabel: "纸巾",
        storyType: d,
        subType: "text-image",
        modelCode: "text-image-rhart-image-n-pro",
        generateNum: 1,
        status: "finished",
        params: {
          prompt: "纸巾，单视图，白底"
        },
        output: [{
          url: "https://rh-canvas-files.xiaoyaoyou.com/default/volc/asset/asset-20260331192029-8pp89/033119202908998209.png?imageMogr2/quality/100/ignore-error/1",
          success: !0,
          code: 0,
          outputType: "image"
        }],
        storyMeta: {
          role: "PROP",
          subKind: "MAIN",
          op: "GENERATE",
          variantId: "2063832531185573890"
        }
      }
    }, {
      id: "prop-main-2063832531189768193",
      type: "rh-image",
      position: {
        x: 440,
        y: 4800
      },
      data: {
        title: "蓝色手帕",
        label: "蓝色手帕",
        storyLabel: "蓝色手帕",
        storyType: d,
        subType: "text-image",
        modelCode: "text-image-rhart-image-n-pro",
        generateNum: 1,
        status: "finished",
        params: {
          prompt: "蓝色手帕，单视图，白底"
        },
        output: [{
          url: "https://rh-canvas-files.xiaoyaoyou.com/default/volc/asset/asset-20260415111115-bq22r/041511111548570327.png?imageMogr2/quality/100/ignore-error/1",
          success: !0,
          code: 0,
          outputType: "image"
        }],
        storyMeta: {
          role: "PROP",
          subKind: "MAIN",
          op: "GENERATE",
          variantId: "2063832531189768193"
        }
      }
    }, {
      id: "prop-main-2063832531193962498",
      type: "rh-image",
      position: {
        x: 0,
        y: 5600
      },
      data: {
        title: "行李箱",
        label: "行李箱",
        storyLabel: "行李箱",
        storyType: d,
        subType: "text-image",
        modelCode: "text-image-rhart-image-n-pro",
        generateNum: 1,
        status: "finished",
        params: {
          prompt: "行李箱，单视图，白底"
        },
        output: [{
          url: "https://rh-canvas-files.xiaoyaoyou.com/default/volc/asset/asset-20260331113258-54cx4/033111325842526117.png?imageMogr2/quality/100/ignore-error/1",
          success: !0,
          code: 0,
          outputType: "image"
        }],
        storyMeta: {
          role: "PROP",
          subKind: "MAIN",
          op: "GENERATE",
          variantId: "2063832531193962498"
        }
      }
    }, {
      id: "prop-main-2063832531198156802",
      type: "rh-image",
      position: {
        x: 440,
        y: 5600
      },
      data: {
        title: "密码日记本",
        label: "密码日记本",
        storyLabel: "密码日记本",
        storyType: d,
        subType: "text-image",
        modelCode: "text-image-rhart-image-n-pro",
        generateNum: 1,
        status: "finished",
        params: {
          prompt: "密码日记本，单视图，白底"
        },
        output: [{
          url: "https://rh-canvas-files.xiaoyaoyou.com/default/volc/asset/asset-20260331192029-8pp89/033119202908998209.png?imageMogr2/quality/100/ignore-error/1",
          success: !0,
          code: 0,
          outputType: "image"
        }],
        storyMeta: {
          role: "PROP",
          subKind: "MAIN",
          op: "GENERATE",
          variantId: "2063832531198156802"
        }
      }
    }],
    edges: [{
      source: "character-main-2063832531156213762",
      target: "character-outfit-2064276593822838786"
    }, {
      source: "scene-topdown-2063832442195025921",
      target: "scene-ninegrid-2063832442195025921"
    }]
  },
  c = {
    name: "美术设定（项目 2063832245262602241）",
    tree: [{
      key: "CHARACTER",
      label: "角色",
      kind: "ROLE_GROUP",
      children: [{
        key: "asset-2063832531152019458",
        label: "陆阳",
        kind: "CHARACTER",
        children: [{
          key: "asset-2063832531152019458-TURNAROUND",
          label: "三视图",
          kind: "IMAGE_MODE",
          children: [{
            key: "2063832531156213762",
            label: "陆阳-主形象",
            kind: "ITEM",
            data: {
              title: "陆阳-主形象",
              label: "陆阳-主形象",
              subType: "text-image",
              storyMeta: {
                role: "CHARACTER",
                subKind: "MAIN",
                characterImageMode: "TURNAROUND",
                op: "GENERATE",
                variantId: "2063832531156213762"
              }
            }
          }, {
            key: "2064276593822838786",
            label: "陆阳-服饰2",
            kind: "ITEM",
            data: {
              title: "陆阳-服饰2",
              label: "陆阳-服饰2",
              subType: "image-image",
              storyMeta: {
                role: "CHARACTER",
                subKind: "OUTFIT",
                characterImageMode: "TURNAROUND",
                op: "EDIT",
                variantId: "2064276593822838786"
              }
            }
          }]
        }]
      }, {
        key: "asset-2063832531164602370",
        label: "沈雨",
        kind: "CHARACTER",
        children: [{
          key: "asset-2063832531164602370-TURNAROUND",
          label: "三视图",
          kind: "IMAGE_MODE",
          children: [{
            key: "2063832531168796673",
            label: "沈雨-主形象",
            kind: "ITEM",
            data: {
              title: "沈雨-主形象",
              label: "沈雨-主形象",
              subType: "text-image",
              storyMeta: {
                role: "CHARACTER",
                subKind: "MAIN",
                characterImageMode: "TURNAROUND",
                op: "GENERATE",
                variantId: "2063832531168796673"
              }
            }
          }]
        }]
      }]
    }, {
      key: "SCENE",
      label: "场景",
      kind: "ROLE_GROUP",
      children: [{
        key: "asset-2063832442148888577",
        label: "陆阳家/客厅·日",
        kind: "SCENE",
        children: [{
          key: "asset-2063832442148888577-PANORAMA",
          label: "全景场景",
          kind: "SCENE_MODE",
          children: [{
            key: "2063832442161471489",
            label: "陆阳家/客厅·日-全景",
            kind: "ITEM",
            data: {
              title: "陆阳家/客厅·日-全景",
              label: "陆阳家/客厅·日",
              subType: "text-image",
              storyMeta: {
                role: "SCENE",
                subKind: "MAIN",
                sceneImageMode: "PANORAMA",
                op: "GENERATE",
                variantId: "2063832442161471489"
              }
            }
          }]
        }]
      }, {
        key: "asset-2063832442174054402",
        label: "街角咖啡馆·日",
        kind: "SCENE",
        children: [{
          key: "asset-2063832442174054402-NORMAL",
          label: "普通场景",
          kind: "SCENE_MODE",
          children: [{
            key: "2063832442182443009",
            label: "街角咖啡馆·日-普通",
            kind: "ITEM",
            data: {
              title: "街角咖啡馆·日",
              label: "街角咖啡馆·日",
              subType: "text-image",
              storyMeta: {
                role: "SCENE",
                subKind: "MAIN",
                sceneImageMode: "NORMAL",
                op: "GENERATE",
                variantId: "2063832442182443009"
              }
            }
          }]
        }]
      }, {
        key: "asset-2063832442186637315",
        label: "陆阳家/卧室·夜",
        kind: "SCENE",
        children: [{
          key: "asset-2063832442186637315-TOP_DOWN",
          label: "俯视场景",
          kind: "SCENE_MODE",
          children: [{
            key: "2063832442195025921",
            label: "陆阳家/卧室·夜-俯视",
            kind: "ITEM",
            data: {
              title: "陆阳家/卧室·夜-俯视图",
              label: "陆阳家/卧室·夜",
              subType: "text-image",
              storyMeta: {
                role: "SCENE",
                subKind: "TOP_DOWN",
                sceneImageMode: "TOP_DOWN",
                op: "GENERATE",
                variantId: "2063832442195025921"
              }
            }
          }, {
            key: "2063832442195025921-NINEGRID",
            label: "陆阳家/卧室·夜-9宫格",
            kind: "ITEM",
            data: {
              title: "陆阳家/卧室·夜-9宫格",
              label: "陆阳家/卧室·夜-9宫格",
              subType: "image-image",
              storyMeta: {
                role: "SCENE",
                subKind: "NINEGRID",
                sceneImageMode: "TOP_DOWN",
                op: "GENERATE",
                variantId: "2063832442195025921"
              }
            }
          }]
        }]
      }]
    }, {
      key: "PROP",
      label: "道具",
      kind: "ROLE_GROUP",
      children: [{
        key: "asset-2063832531168796674",
        label: "相框",
        kind: "PROP",
        children: [{
          key: "2063832531172990978",
          label: "相框",
          kind: "ITEM",
          data: {
            title: "相框",
            label: "相框",
            subType: "text-image",
            storyMeta: {
              role: "PROP",
              subKind: "MAIN",
              op: "GENERATE",
              variantId: "2063832531172990978"
            }
          }
        }]
      }, {
        key: "asset-2063832531177185282",
        label: "咖啡",
        kind: "PROP",
        children: [{
          key: "2063832531181379585",
          label: "咖啡",
          kind: "ITEM",
          data: {
            title: "咖啡",
            label: "咖啡",
            subType: "text-image",
            storyMeta: {
              role: "PROP",
              subKind: "MAIN",
              op: "GENERATE",
              variantId: "2063832531181379585"
            }
          }
        }]
      }, {
        key: "asset-2063832531181379586",
        label: "纸巾",
        kind: "PROP",
        children: [{
          key: "2063832531185573890",
          label: "纸巾",
          kind: "ITEM",
          data: {
            title: "纸巾",
            label: "纸巾",
            subType: "text-image",
            storyMeta: {
              role: "PROP",
              subKind: "MAIN",
              op: "GENERATE",
              variantId: "2063832531185573890"
            }
          }
        }]
      }, {
        key: "asset-2063832531185573891",
        label: "蓝色手帕",
        kind: "PROP",
        children: [{
          key: "2063832531189768193",
          label: "蓝色手帕",
          kind: "ITEM",
          data: {
            title: "蓝色手帕",
            label: "蓝色手帕",
            subType: "text-image",
            storyMeta: {
              role: "PROP",
              subKind: "MAIN",
              op: "GENERATE",
              variantId: "2063832531189768193"
            }
          }
        }]
      }, {
        key: "asset-2063832531189768194",
        label: "行李箱",
        kind: "PROP",
        children: [{
          key: "2063832531193962498",
          label: "行李箱",
          kind: "ITEM",
          data: {
            title: "行李箱",
            label: "行李箱",
            subType: "text-image",
            storyMeta: {
              role: "PROP",
              subKind: "MAIN",
              op: "GENERATE",
              variantId: "2063832531193962498"
            }
          }
        }]
      }, {
        key: "asset-2063832531193962499",
        label: "密码日记本",
        kind: "PROP",
        children: [{
          key: "2063832531198156802",
          label: "密码日记本",
          kind: "ITEM",
          data: {
            title: "密码日记本",
            label: "密码日记本",
            subType: "text-image",
            storyMeta: {
              role: "PROP",
              subKind: "MAIN",
              op: "GENERATE",
              variantId: "2063832531198156802"
            }
          }
        }]
      }]
    }],
    edges: [{
      source: "2063832531156213762",
      target: "2064276593822838786"
    }, {
      source: "2063832442195025921",
      target: "2063832442195025921-NINEGRID"
    }]
  };
async function m(e) {
  return await new Promise((e => setTimeout(e, 150))), JSON.parse(JSON.stringify(y))
}
const g = o("storyCanvas", (() => {
  const a = e(null),
    t = e(!1),
    o = e(""),
    i = s((() => function(e) {
      const a = e?.tree;
      if (!Array.isArray(a)) return [];
      const t = [];
      for (const s of a) {
        if ("ROLE_GROUP" !== s?.kind) continue;
        const e = [];
        for (const a of s.children || []) {
          const t = a.children || [],
            s = t.some((e => "IMAGE_MODE" === e.kind || "SCENE_MODE" === e.kind)),
            o = [];
          if (s)
            for (const e of t)
              for (const a of e.children || []) "ITEM" === a.kind && o.push({
                optionLabel: `${e.label}·${a.label}`,
                data: a.data || {}
              });
          else
            for (const e of t) "ITEM" === e.kind && o.push({
              optionLabel: e.label,
              data: e.data || {}
            });
          e.push({
            assetKey: a.key,
            label: a.label,
            hasLevel3: s,
            items: o
          })
        }
        t.push({
          role: s.key,
          label: s.label,
          assets: e
        })
      }
      return t
    }(a.value))),
    r = s((() => function(e) {
      const a = new Map;
      for (const t of e || [])
        for (const e of t.assets)
          for (const s of e.items) {
            const o = p(s.data?.storyMeta);
            o && a.set(o, {
              path: {
                level1: t.role,
                level2: e.assetKey,
                level3: e.hasLevel3 ? o : ""
              },
              leaf: s
            })
          }
      return a
    }(i.value))),
    n = s((() => !!a.value));
  return {
    rawTree: a,
    loading: t,
    isLoaded: n,
    cascadeTree: i,
    cascadeIndex: r,
    loadTree: async function(e, s = !1) {
      const i = String(e || "");
      if (!t.value && (s || !a.value || o.value !== i)) {
        t.value = !0;
        try {
          const e = await async function() {
            return await new Promise((e => setTimeout(e, 120))), JSON.parse(JSON.stringify(c))
          }();
          a.value = e || null, o.value = i
        } catch (r) {
          console.warn("[StoryCanvas] 美术设定树加载失败:", r)
        } finally {
          t.value = !1
        }
      }
    },
    reset: function() {
      a.value = null, o.value = ""
    },
    getLevel1Options: function() {
      return function(e) {
        return (e || []).map((e => ({
          value: e.role,
          label: e.label
        })))
      }(i.value)
    },
    getLevel2Options: function(e) {
      return function(e, a) {
        const t = (e || []).find((e => e.role === a));
        return t ? t.assets.map((e => ({
          value: e.assetKey,
          label: e.label
        }))) : []
      }(i.value, e)
    },
    getLevel3Options: function(e, a) {
      return function(e, a, t) {
        const s = (e || []).find((e => e.role === a));
        if (!s) return [];
        const o = s.assets.find((e => e.assetKey === t));
        return o && o.hasLevel3 ? o.items.map((e => ({
          value: p(e.data?.storyMeta),
          label: e.optionLabel
        }))) : []
      }(i.value, e, a)
    },
    resolveCascadePathFromStoryMeta: function(e) {
      return function(e, a) {
        const t = p(a);
        if (!t || !e) return null;
        const s = e.get(t);
        return s ? {
          ...s.path
        } : null
      }(r.value, e)
    },
    getLeafByPath: function(e, a, t) {
      return function(e, a, t, s) {
        const o = (e || []).find((e => e.role === a));
        if (!o) return null;
        const i = o.assets.find((e => e.assetKey === t));
        if (!i) return null;
        let r = null;
        return r = i.hasLevel3 && s ? i.items.find((e => p(e.data?.storyMeta) === s)) || i.items[0] || null : i.items[0] || null, r ? r.data : null
      }(i.value, e, a, t)
    }
  }
}));
export {
  g as a, n as b, m as f, r, p as s, i as u
};
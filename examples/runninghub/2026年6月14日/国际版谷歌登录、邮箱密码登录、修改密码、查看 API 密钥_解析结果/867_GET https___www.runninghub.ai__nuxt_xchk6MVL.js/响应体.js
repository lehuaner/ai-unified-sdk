import {
  a6 as e,
  T as t,
  p as a,
  Q as i,
  l,
  r,
  V as s,
  o,
  Z as n,
  K as c,
  a0 as p,
  aE as d,
  R as u,
  P as m,
  aO as y,
  aY as v,
  al as h,
  L as f,
  aN as A,
  g,
  d7 as I,
  j as C,
  v as b,
  bp as w,
  bi as k,
  M as K,
  ak as x,
  aH as S,
  aK as P,
  cC as U,
  E as T,
  e as M,
  Y as N,
  $ as _,
  aq as $,
  an as E,
  ap as R,
  ao as L,
  h as D,
  a1 as j,
  a2 as H,
  dR as B,
  X as F,
  cD as V,
  a$ as O,
  ar as q,
  dH as z,
  aF as G,
  aG as X,
  aQ as Y,
  at as W,
  cu as Q,
  a3 as Z,
  O as J
} from "./DqA9KkXm.js";
import {
  _ as ee
} from "./Ct8t_cgc.js"; /* empty css        */
import {
  w as te
} from "./p8DPbxJ-.js";
import {
  _ as ae
} from "./2HXpwKUB.js"; /* empty css        */
import {
  _ as ie
} from "./B4e2z6yL.js"; /* empty css        */
import {
  W as le
} from "./BnbqxOZn.js";
import {
  P as re
} from "./Cjx5bttP.js";
import {
  C as se,
  a as oe
} from "./Beg4gpT3.js";
import {
  _ as ne,
  T as ce
} from "./SM2Ihw-t.js";
import {
  M as pe
} from "./CgUtpg-u.js";
import {
  D as de
} from "./BLO8bHt1.js";
import {
  _ as ue
} from "./rrZuidh7.js";
import {
  _ as me
} from "./Bc7TV4R0.js";
import "./D7vlImjL.js";
import "./Ctv0KRy6.js";
import "./D2thPz91.js";
import "./4kbCkRTR.js";
import "./DmxBWhNg.js";
import "./DFXaFtBm.js";
import "./DzpSd_QE.js";
import "./VPrdNIIw.js";
import "./WjHo6wh-.js";
import "./C40BWTMG.js";
import "./BNM_APa3.js";
import "./CnmN6th0.js";
import "./B9f6Y0Hf.js";
import "./B1uFfZ3O.js";
import "./BoxCd-2L.js";
import "./WQb-5faM.js";
import "./Dbar1Xwe.js";
import "./MUxBaQJQ.js";
import "./DxLN0Tho.js";
import "./DuwObkRW.js";
import "./VMH815w8.js";
import "./V17qusUm.js";
import "./CGk6-r7i.js"; /* empty css        */
import "./CuTTmdq_.js";
import "./Ck-r6MN1.js";
import "./C1262OH_.js"; /* empty css        */ /* empty css        */
import "./DgKzc9IL.js";
import "./DALvFUjW.js";
import "./DujhOqnv.js";
const ye = {
    class: "apikey-title"
  },
  ve = {
    class: "apikey-content"
  },
  he = {
    class: "content"
  },
  fe = e({
    __name: "ApiCallModal",
    props: {
      description: String
    },
    setup(e, {
      expose: m
    }) {
      const {
        dataLoginUserInfo: y
      } = t("user"), {
        proxy: v
      } = a(), {
        t: h
      } = i();
      l();
      const f = e,
        A = r(!1),
        g = async () => {
          try {
            await navigator.clipboard.writeText(f.description || ""), u.success(h("ApiKey.CopiedSuccessfully"))
          } catch (e) {
            u.error(h("ApiKey.CopiedFailed"), e)
          }
        };
      return m({
        setShowModal: e => {
          A.value = e
        }
      }), (e, t) => {
        const a = d;
        return o(), s(a, {
          class: "rh-modal api-call-modal",
          open: A.value,
          "onUpdate:open": t[0] || (t[0] = e => A.value = e),
          title: "",
          width: "535px",
          footer: null,
          centered: ""
        }, {
          default: n((() => [c("div", ye, p(e.$t("ApiKey.ContactSales")), 1), c("div", ve, [c("div", he, [c("div", null, p(f.description), 1)]), c("div", {
            class: "copy",
            onClick: g
          }, p(e.$t("Copy")), 1)])])),
          _: 1
        }, 8, ["open"])
      }
    }
  }),
  Ae = {
    rows: [{
      itemName: "权益项",
      itemNo: null,
      itemRemark: null,
      firstPageShow: !0,
      memberShowContentList: [{
        memberType: 3,
        merge: !1,
        content: ["消费级-会员"],
        shipUrl: null
      }, {
        memberType: 1,
        merge: !1,
        content: ["企业级-共享"],
        shipUrl: null
      }, {
        memberType: 2,
        merge: !1,
        content: ["企业级-独占"],
        shipUrl: null
      }],
      sort: null
    }, {
      itemName: "适用场景",
      itemNo: "100001",
      itemRemark: "",
      firstPageShow: !1,
      memberShowContentList: [{
        memberType: 3,
        merge: !1,
        content: ["个人或团队内部使用"],
        shipUrl: ""
      }, {
        memberType: 1,
        merge: !1,
        content: ["业务有高峰低谷的商业化场景，适配弹性高并发，按使用量计费"],
        shipUrl: ""
      }, {
        memberType: 2,
        merge: !1,
        content: ["业务稳定无高峰低谷，性能敏感场景，调用快速不排队，专属并发按需配置"],
        shipUrl: ""
      }],
      sort: "1"
    }, {
      itemName: "API调用资格条件",
      itemNo: "100009",
      itemRemark: "",
      firstPageShow: !1,
      memberShowContentList: [{
        memberType: 3,
        merge: !1,
        content: ["无"],
        shipUrl: ""
      }, {
        memberType: 1,
        merge: !1,
        content: ["无"],
        shipUrl: ""
      }, {
        memberType: 2,
        merge: !1,
        content: ["无"],
        shipUrl: ""
      }],
      sort: "2"
    }, {
      itemName: "调用说明",
      itemNo: "100010",
      itemRemark: "",
      firstPageShow: !1,
      memberShowContentList: [{
        memberType: 3,
        merge: !1,
        content: ["运行时长费扣RH币、模型 API 调用费（若任务中有节点涉及模型API调用）扣钱包（需对应账户充值）"],
        shipUrl: ""
      }, {
        memberType: 1,
        merge: !1,
        content: ["需充值钱包即可调用"],
        shipUrl: ""
      }, {
        memberType: 2,
        merge: !1,
        content: ["需开通独占机器+充值钱包（若任务中有节点涉及模型API调用，仅扣模型API调用费）"],
        shipUrl: ""
      }],
      sort: "3"
    }, {
      itemName: "可调用API类型",
      itemNo: "100002",
      itemRemark: "",
      firstPageShow: !1,
      memberShowContentList: [{
        memberType: 3,
        merge: !1,
        content: ["AI 应用 API、ComfyUI 工作流 API（不可调用：模型 API）"],
        shipUrl: ""
      }, {
        memberType: 1,
        merge: !1,
        content: ["模型 API、AI 应用 API、ComfyUI 工作流 API"],
        shipUrl: ""
      }, {
        memberType: 2,
        merge: !1,
        content: ["AI 应用 API、ComfyUI 工作流 API（不可调用：模型 API）"],
        shipUrl: ""
      }],
      sort: "4"
    }, {
      itemName: "各API并发配额",
      itemNo: "100013",
      itemRemark: "",
      firstPageShow: !0,
      memberShowContentList: [{
        memberType: 3,
        merge: !1,
        content: ["▸ AI 应用 API + ComfyUI 工作流 API（共享配额，按会员等级分配） ：", " · 免费版 / 轻享版 / 轻享版 Plus / 基础版会员：1", " · 基础版 Plus 会员：3", " · 专业版会员：3", " · 专业版 Plus / Max 会员：5", "▸ 模型 API：不可调用"],
        shipUrl: ""
      }, {
        memberType: 1,
        merge: !1,
        content: ["{count1}"],
        shipUrl: ""
      }, {
        memberType: 2,
        merge: !1,
        content: ["▸ AI 应用 API + ComfyUI 工作流 API：共享配额（并发数 = 实际购买 GPU 数量）", "▸ 模型 API：不可调用"],
        shipUrl: ""
      }],
      sort: "5"
    }, {
      itemName: "各API费用说明",
      itemNo: "100012",
      itemRemark: "",
      firstPageShow: !0,
      memberShowContentList: [{
        memberType: 3,
        merge: !1,
        content: ["▸ 模型 API：不可调用", "▸ AI 应用 / ComfyUI 工作流 API：", "①运行时长费：扣 RH 币", "②模型 API 调用费（若任务中有节点涉及模型API调用）：扣钱包"],
        shipUrl: ""
      }, {
        memberType: 1,
        merge: !1,
        content: ["▸ 模型 API：消耗钱包", "▸ AI 应用 / ComfyUI 工作流 API：消耗钱包，扣任务运行时长费用+任务调用的模型api费用"],
        shipUrl: ""
      }, {
        memberType: 2,
        merge: !1,
        content: ["▸ 模型 API：不可调用", "▸ AI 应用 / ComfyUI 工作流 API：", "①运行时长费：租期内免费", "②模型 API 调用费（若任务中有节点涉及模型API调用）：扣钱包"],
        shipUrl: ""
      }],
      sort: "6"
    }, {
      itemName: "运行时长计费说明",
      itemNo: "100014",
      itemRemark: "",
      firstPageShow: !0,
      memberShowContentList: [{
        memberType: 3,
        merge: !1,
        content: ["▸ Lite 任务：每秒消耗0.02个RH币", "▸ Standard 任务：每秒消耗0.2个RH币", "▸ Plus 任务：每秒消耗0.4个RH币"],
        shipUrl: ""
      }, {
        memberType: 1,
        merge: !1,
        content: ["▸ Lite 机器运行：¥0.4/小时，按秒计费", "▸ Standard 机器运行：¥4/小时，按秒计费", "▸ Plus 机器运行：¥6/小时，按秒计费"],
        shipUrl: ""
      }, {
        memberType: 2,
        merge: !1,
        content: ["▸ 租期内免费"],
        shipUrl: ""
      }],
      sort: "7"
    }, {
      itemName: "并存关系",
      itemNo: "100004",
      itemRemark: "",
      firstPageShow: !0,
      memberShowContentList: [{
        memberType: 3,
        merge: !1,
        content: ["可同时开通企业级-共享"],
        shipUrl: ""
      }, {
        memberType: 1,
        merge: !1,
        content: ["可同时开通消费级-会员或企业级-独占"],
        shipUrl: ""
      }, {
        memberType: 2,
        merge: !1,
        content: ["可同时开通企业级-共享"],
        shipUrl: ""
      }],
      sort: "8"
    }]
  },
  ge = {
    rows: [{
      itemName: "Benefit Items",
      itemNo: null,
      itemRemark: null,
      firstPageShow: !0,
      memberShowContentList: [{
        memberType: 3,
        merge: !1,
        content: ["Consumer-Member"],
        shipUrl: null
      }, {
        memberType: 1,
        merge: !1,
        content: ["Enterprise-Shared"],
        shipUrl: null
      }, {
        memberType: 2,
        merge: !1,
        content: ["Enterprise-Dedicated"],
        shipUrl: null
      }],
      sort: null
    }, {
      itemName: "Use Case",
      itemNo: "100001",
      itemRemark: "",
      firstPageShow: !1,
      memberShowContentList: [{
        memberType: 3,
        merge: !1,
        content: ["Internal use for individuals or teams"],
        shipUrl: ""
      }, {
        memberType: 1,
        merge: !1,
        content: ["Business with peak and trough periods, adapts to elastic high concurrency, billed by usage"],
        shipUrl: ""
      }, {
        memberType: 2,
        merge: !1,
        content: ["Stable business without peak and trough periods, performance-sensitive scenarios, fast calls without queuing, exclusive concurrency configured on demand"],
        shipUrl: ""
      }],
      sort: "1"
    }, {
      itemName: "API Call Eligibility",
      itemNo: "100009",
      itemRemark: "",
      firstPageShow: !1,
      memberShowContentList: [{
        memberType: 3,
        merge: !1,
        content: ["None"],
        shipUrl: ""
      }, {
        memberType: 1,
        merge: !1,
        content: ["None"],
        shipUrl: ""
      }, {
        memberType: 2,
        merge: !1,
        content: ["None"],
        shipUrl: ""
      }],
      sort: "2"
    }, {
      itemName: "Call Instructions",
      itemNo: "100010",
      itemRemark: "",
      firstPageShow: !1,
      memberShowContentList: [{
        memberType: 3,
        merge: !1,
        content: ["Runtime fee deducted from RH coins, Model API invocation fees (incurred only when Model APIs are called by nodes within the task) deducted from wallet (corresponding account recharge required)"],
        shipUrl: ""
      }, {
        memberType: 1,
        merge: !1,
        content: ["Callable with wallet recharge"],
        shipUrl: ""
      }, {
        memberType: 2,
        merge: !1,
        content: ["Requires Dedicated GPU machine activation + wallet recharge (incurred only when Model APIs are called by nodes within the task. only deducts Model API call fees)"],
        shipUrl: ""
      }],
      sort: "3"
    }, {
      itemName: "Callable API Types",
      itemNo: "100002",
      itemRemark: "",
      firstPageShow: !1,
      memberShowContentList: [{
        memberType: 3,
        merge: !1,
        content: ["AI Application API, ComfyUI Workflow API (Not callable: Model API)"],
        shipUrl: ""
      }, {
        memberType: 1,
        merge: !1,
        content: ["Model API, AI Application API, ComfyUI Workflow API"],
        shipUrl: ""
      }, {
        memberType: 2,
        merge: !1,
        content: ["AI Application API, ComfyUI Workflow API (Not callable: Model API)"],
        shipUrl: ""
      }],
      sort: "4"
    }, {
      itemName: "Concurrency Quota for Each API",
      itemNo: "100013",
      itemRemark: "",
      firstPageShow: !0,
      memberShowContentList: [{
        memberType: 3,
        merge: !1,
        content: ["▸ AI Application API + ComfyUI Workflow API: Shared quota (by membership level):", "· Free / Lite Plus / Personal: 1", "· Personal Plus: 3", "· Pro: 3", "· Pro Plus / Max: 5", "▸ Model API: Not callable"],
        shipUrl: ""
      }, {
        memberType: 1,
        merge: !1,
        content: ["{count1}"],
        shipUrl: ""
      }, {
        memberType: 2,
        merge: !1,
        content: ["▸ AI Application API + ComfyUI Workflow API: Shared quota (concurrency = number of actually purchased GPUs)", "▸ Model API: Not callable"],
        shipUrl: ""
      }],
      sort: "5"
    }, {
      itemName: "Fee Description for Each API",
      itemNo: "100012",
      itemRemark: "",
      firstPageShow: !0,
      memberShowContentList: [{
        memberType: 3,
        merge: !1,
        content: ["▸ Model API: Not callable", "▸ AI Application/ComfyUI:", "① Runtime fee: Deducted from RH coins", "② Model API invocation fees (incurred only when Model APIs are called by nodes within the task): Deducted from wallet"],
        shipUrl: ""
      }, {
        memberType: 1,
        merge: !1,
        content: ["▸ Model API: Deducts from the wallet", "▸ AI Application/ComfyUI: Deducts from the wallet, including task running duration fees + Model API invocation fees (incurred only when Model APIs are called by nodes within the task)"],
        shipUrl: ""
      }, {
        memberType: 2,
        merge: !1,
        content: ["▸ Model API: Not callable", "▸ AI Application/ComfyUI:", "① Runtime fee: Free during the rental period", "② Model API invocation fees (incurred only when Model APIs are called by nodes within the task): Deducted from wallet"],
        shipUrl: ""
      }],
      sort: "6"
    }, {
      itemName: "Running Duration Billing Instructions",
      itemNo: "100014",
      itemRemark: "",
      firstPageShow: !0,
      memberShowContentList: [{
        memberType: 3,
        merge: !1,
        content: ["▸ Lite：billed at 0.02 RH coins per second", "▸ Standard：billed at 0.2 RH coins per second", "▸ Plus：billed at 0.4 RH coins per second"],
        shipUrl: ""
      }, {
        memberType: 1,
        merge: !1,
        content: ["▸ Lite: $ 0.07/hour, billed by the second", "▸ Standard：$ 0.7/hour, billed by the second", "▸ Plus：$ 0.9/hour, billed by the second"],
        shipUrl: ""
      }, {
        memberType: 2,
        merge: !1,
        content: ["▸ Free during rental"],
        shipUrl: ""
      }],
      sort: "7"
    }, {
      itemName: "Coexistence Relationship",
      itemNo: "100004",
      itemRemark: "",
      firstPageShow: !0,
      memberShowContentList: [{
        memberType: 3,
        merge: !1,
        content: ["Can activate Enterprise-Shared simultaneously"],
        shipUrl: ""
      }, {
        memberType: 1,
        merge: !1,
        content: ["Can activate Consumer-Member / Enterprise-Dedicated simultaneously"],
        shipUrl: ""
      }, {
        memberType: 2,
        merge: !1,
        content: ["Can activate Enterprise-Shared simultaneously"],
        shipUrl: ""
      }],
      sort: "8"
    }]
  },
  Ie = "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' fill='none' version='1.1' width='90' height='90' viewBox='0 0 90 90'%3e%3cdefs%3e%3clinearGradient x1='0.5' y1='0' x2='0.5' y2='1' id='master_svg0_119_07914'%3e%3cstop offset='0%25' stop-color='%233A3F47' stop-opacity='1'/%3e%3cstop offset='100%25' stop-color='%232A2D33' stop-opacity='0.7200000286102295'/%3e%3c/linearGradient%3e%3clinearGradient x1='0.5' y1='0' x2='0.5' y2='1' id='master_svg1_119_07914'%3e%3cstop offset='0%25' stop-color='%233A3F47' stop-opacity='1'/%3e%3cstop offset='100%25' stop-color='%232A2D33' stop-opacity='0.7200000286102295'/%3e%3c/linearGradient%3e%3clinearGradient x1='0.5' y1='0' x2='0.5' y2='0.8721142411231995' id='master_svg2_109_09795'%3e%3cstop offset='0%25' stop-color='%23BEC4CA' stop-opacity='1'/%3e%3cstop offset='100%25' stop-color='%23BEC4CA' stop-opacity='0'/%3e%3c/linearGradient%3e%3clinearGradient x1='1.2879638671875' y1='1' x2='-0.7765706181526184' y2='-1.4746907949447632' id='master_svg3_109_09789'%3e%3cstop offset='0%25' stop-color='%23BEC4CA' stop-opacity='1'/%3e%3cstop offset='100%25' stop-color='%23BEC4CA' stop-opacity='0'/%3e%3c/linearGradient%3e%3clinearGradient x1='1.2879638671875' y1='1' x2='-0.906132728314976' y2='0.8792350285752661' id='master_svg4_109_09789'%3e%3cstop offset='0%25' stop-color='%23BEC4CA' stop-opacity='1'/%3e%3cstop offset='100%25' stop-color='%23BEC4CA' stop-opacity='0'/%3e%3c/linearGradient%3e%3clinearGradient x1='1.2879638671875' y1='1' x2='-0.8221793534387681' y2='0.9604787419907908' id='master_svg5_109_09789'%3e%3cstop offset='0%25' stop-color='%23BEC4CA' stop-opacity='1'/%3e%3cstop offset='100%25' stop-color='%23BEC4CA' stop-opacity='0'/%3e%3c/linearGradient%3e%3clinearGradient x1='1.2879638671875' y1='1' x2='-0.906132728314976' y2='0.8792350285752661' id='master_svg6_109_09789'%3e%3cstop offset='0%25' stop-color='%23BEC4CA' stop-opacity='1'/%3e%3cstop offset='100%25' stop-color='%23BEC4CA' stop-opacity='0'/%3e%3c/linearGradient%3e%3clinearGradient x1='1.2879638671875' y1='1' x2='-0.8221793534387681' y2='0.9604787419907908' id='master_svg7_109_09789'%3e%3cstop offset='0%25' stop-color='%23BEC4CA' stop-opacity='1'/%3e%3cstop offset='100%25' stop-color='%23BEC4CA' stop-opacity='0'/%3e%3c/linearGradient%3e%3clinearGradient x1='0.5' y1='0' x2='0.5' y2='1' id='master_svg8_109_09792'%3e%3cstop offset='0%25' stop-color='%233B3F45' stop-opacity='1'/%3e%3cstop offset='100%25' stop-color='%233B3F45' stop-opacity='0.27000001072883606'/%3e%3c/linearGradient%3e%3c/defs%3e%3cg%3e%3cg style='opacity:0%3b'%3e%3crect x='0' y='0' width='90' height='90' rx='0' fill='%23D8D8D8' fill-opacity='1'/%3e%3c/g%3e%3cg%3e%3cpath d='M78%2c57L88%2c57L78%2c42L78%2c57Z' fill='url(%23master_svg0_119_07914)' fill-opacity='1'/%3e%3c/g%3e%3cg transform='matrix(-1%2c0%2c0%2c1%2c22%2c0)'%3e%3cpath d='M11%2c57L21%2c57L11%2c42L11%2c57Z' fill='url(%23master_svg1_119_07914)' fill-opacity='1'/%3e%3c/g%3e%3cg style='opacity:0.30000001192092896%3b'%3e%3cpath d='M11%2c84C11%2c87.3137%2c13.68629%2c90%2c17%2c90L72%2c90C75.3137%2c90%2c78%2c87.3137%2c78%2c84L78%2c6C78%2c2.68629%2c75.3137%2c0%2c72%2c0L17%2c0C13.68629%2c0%2c11%2c2.68629%2c11%2c6L11%2c84Z' fill='url(%23master_svg2_109_09795)' fill-opacity='1'/%3e%3c/g%3e%3cg transform='matrix(1%2c0%2c0%2c-1%2c0%2c52)' style='opacity:0.30000001192092896%3b'%3e%3crect x='20' y='26' width='15' height='15' rx='2' fill='url(%23master_svg3_109_09789)' fill-opacity='1'/%3e%3c/g%3e%3cg transform='matrix(1%2c0%2c0%2c-1%2c0%2c34)' style='opacity:0.30000001192092896%3b'%3e%3crect x='40' y='17' width='28' height='6' rx='2' fill='url(%23master_svg4_109_09789)' fill-opacity='1'/%3e%3c/g%3e%3cg transform='matrix(1%2c0%2c0%2c-1%2c0%2c76)' style='opacity:0.10000000149011612%3b'%3e%3crect x='20' y='38' width='48' height='6' rx='2' fill='url(%23master_svg5_109_09789)' fill-opacity='1'/%3e%3c/g%3e%3cg transform='matrix(1%2c0%2c0%2c-1%2c0%2c52)' style='opacity:0.30000001192092896%3b'%3e%3crect x='40' y='26' width='28' height='6' rx='2' fill='url(%23master_svg6_109_09789)' fill-opacity='1'/%3e%3c/g%3e%3cg transform='matrix(1%2c0%2c0%2c-1%2c0%2c98)' style='opacity:0.05000000074505806%3b'%3e%3crect x='20' y='49' width='48' height='6' rx='2' fill='url(%23master_svg7_109_09789)' fill-opacity='1'/%3e%3c/g%3e%3cg%3e%3cpath d='M1%2c84C1%2c87.3137%2c3.68629%2c90%2c7%2c90L82%2c90C85.3137%2c90%2c88%2c87.3137%2c88%2c84L88%2c57L73.768%2c57C71.0928%2c57%2c68.7408%2c58.77109%2c68.0016%2c61.342150000000004L67.6234%2c62.657849999999996C66.8842%2c65.22891%2c64.5322%2c67%2c61.857%2c67L44.5%2c67L27.143%2c67C24.4678%2c67%2c22.1158%2c65.22891%2c21.3766%2c62.65784L20.9984%2c61.342150000000004C20.2592%2c58.77109%2c17.9072%2c57%2c15.232%2c57L1%2c57L1%2c84Z' fill='url(%23master_svg8_109_09792)' fill-opacity='1'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e",
  Ce = {
    class: "api-container-wrap"
  },
  be = {
    class: "api-container max-w-[1760px] mx-auto"
  },
  we = {
    class: "top-container"
  },
  ke = {
    class: "top-container-left"
  },
  Ke = {
    class: "bottom-container"
  },
  xe = {
    key: 0,
    class: "animate__animated animate__fadeIn bottom-ordinary"
  },
  Se = ["innerHTML"],
  Pe = {
    class: "api-table-container"
  },
  Ue = {
    class: "table-container-header"
  },
  Te = {
    class: "table-container-header-title"
  },
  Me = {
    class: "api-table"
  },
  Ne = {
    class: "api-table-content"
  },
  _e = {
    class: "table-header"
  },
  $e = {
    class: "header-item api-key-col"
  },
  Ee = {
    class: "header-item machine-config-col"
  },
  Re = {
    class: "header-item action-col"
  },
  Le = {
    class: "table-body"
  },
  De = {
    class: "table-row"
  },
  je = {
    class: "row-item api-key-col"
  },
  He = {
    class: "api-key-wrapper"
  },
  Be = ["title"],
  Fe = {
    width: "20",
    height: "14",
    viewBox: "0 0 16 12",
    fill: "none"
  },
  Ve = {
    key: 0,
    d: "M1 6s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z",
    stroke: "currentColor",
    "stroke-width": "1",
    fill: "none"
  },
  Oe = {
    key: 1,
    cx: "8",
    cy: "6",
    r: "2",
    stroke: "currentColor",
    "stroke-width": "1",
    fill: "none"
  },
  qe = {
    key: 2
  },
  ze = {
    class: "row-item action-col"
  },
  Ge = {
    class: "action-buttons"
  },
  Xe = {
    key: 1,
    class: "animate__animated animate__fadeIn bottom-enterprise"
  },
  Ye = {
    class: "enterprise-key-top"
  },
  We = {
    class: "top top-3"
  },
  Qe = {
    class: "upgrade"
  },
  Ze = {
    class: "upgrade-left"
  },
  Je = ["innerHTML"],
  et = ["innerHTML"],
  tt = {
    class: "upgrade-actions"
  },
  at = {
    class: "api-table-container"
  },
  it = {
    class: "api-table-container-header"
  },
  lt = {
    class: "api-table-container-header-left"
  },
  rt = {
    class: "api-table-container-header-title"
  },
  st = {
    class: "api-table"
  },
  ot = {
    class: "api-table-content"
  },
  nt = {
    class: "table-header"
  },
  ct = {
    class: "header-item api-name-col"
  },
  pt = {
    class: "header-item api-key-col"
  },
  dt = {
    class: "header-item limit-col"
  },
  ut = {
    class: "header-item used-col"
  },
  mt = {
    class: "header-item expiry-col"
  },
  yt = {
    class: "header-item action-col"
  },
  vt = {
    class: "table-body"
  },
  ht = ["title"],
  ft = {
    class: "row-item api-key-col"
  },
  At = {
    class: "api-key-wrapper"
  },
  gt = ["title"],
  It = ["onClick"],
  Ct = {
    width: "20",
    height: "14",
    viewBox: "0 0 16 12",
    fill: "none"
  },
  bt = {
    key: 0,
    d: "M1 6s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z",
    stroke: "currentColor",
    "stroke-width": "1",
    fill: "none"
  },
  wt = {
    key: 1,
    cx: "8",
    cy: "6",
    r: "2",
    stroke: "currentColor",
    "stroke-width": "1",
    fill: "none"
  },
  kt = {
    key: 2
  },
  Kt = {
    class: "row-item limit-col"
  },
  xt = {
    class: "row-item used-col"
  },
  St = {
    class: "row-item expiry-col"
  },
  Pt = {
    key: 0,
    style: {
      color: "#ff4c4c"
    }
  },
  Ut = {
    key: 1
  },
  Tt = {
    class: "row-item action-col"
  },
  Mt = {
    class: "action-buttons"
  },
  Nt = {
    key: 0,
    class: "empty-row"
  },
  _t = {
    key: 2,
    class: "animate__animated animate__fadeIn bottom-enterprise"
  },
  $t = {
    class: "enterprise-key-top dedicated-api-top api-table-container"
  },
  Et = {
    class: "table-container-header"
  },
  Rt = {
    class: "api-table-title"
  },
  Lt = {
    class: "right-btn"
  },
  Dt = {
    class: "top top-1"
  },
  jt = {
    class: "api-table dedicated-api-table"
  },
  Ht = {
    class: "api-table-content"
  },
  Bt = {
    key: 0,
    class: "table-header"
  },
  Ft = {
    class: "header-item api-name-col"
  },
  Vt = {
    class: "header-item api-key-col"
  },
  Ot = {
    class: "header-item expiry-col"
  },
  qt = {
    class: "header-item action-col"
  },
  zt = {
    class: "table-body"
  },
  Gt = ["title"],
  Xt = {
    class: "row-item api-key-col"
  },
  Yt = {
    class: "api-key-wrapper"
  },
  Wt = ["title"],
  Qt = ["onClick"],
  Zt = {
    width: "20",
    height: "14",
    viewBox: "0 0 16 12",
    fill: "none"
  },
  Jt = {
    key: 0,
    d: "M1 6s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z",
    stroke: "currentColor",
    "stroke-width": "1",
    fill: "none"
  },
  ea = {
    key: 1,
    cx: "8",
    cy: "6",
    r: "2",
    stroke: "currentColor",
    "stroke-width": "1",
    fill: "none"
  },
  ta = {
    key: 2
  },
  aa = {
    class: "row-item expiry-col"
  },
  ia = {
    key: 0,
    style: {
      color: "#ff4c4c"
    }
  },
  la = {
    key: 1
  },
  ra = {
    class: "row-item action-col"
  },
  sa = {
    class: "action-buttons"
  },
  oa = {
    key: 0,
    class: "empty-row"
  },
  na = ["innerHTML"],
  ca = {
    class: "enterprise-api-list"
  },
  pa = {
    class: "exc-filter-bar"
  },
  da = {
    class: "exc-filter-toggle-label"
  },
  ua = {
    key: 0,
    class: "batch-action-bar"
  },
  ma = {
    class: "batch-selected-text"
  },
  ya = {
    class: "table-content"
  },
  va = {
    class: "title table-item table-item-two table-item-two-selectable"
  },
  ha = {
    class: "exc-checkbox-col"
  },
  fa = {
    class: "sort-icon"
  },
  Aa = {
    class: "sort-icon"
  },
  ga = {
    key: 0,
    class: "table-body-wrap"
  },
  Ia = {
    class: "exc-checkbox-col"
  },
  Ca = {
    key: 0
  },
  ba = {
    key: 1
  },
  wa = {
    key: 0
  },
  ka = {
    key: 0,
    class: "status-capsule status-idle"
  },
  Ka = {
    key: 1,
    class: "status-capsule status-busy"
  },
  xa = {
    key: 1
  },
  Sa = {
    class: "status-capsule status-offline"
  },
  Pa = {
    key: 2
  },
  Ua = {
    class: "config-btn-wrap"
  },
  Ta = ["onClick"],
  Ma = {
    class: "renew-btn-wrap"
  },
  Na = {
    key: 0
  },
  _a = ["onClick"],
  $a = {
    key: 2,
    class: "renew-time"
  },
  Ea = {
    key: 1,
    class: "empty-wrap"
  },
  Ra = {
    class: "cancel-title-wrap"
  },
  La = ["src"],
  Da = {
    class: "api-key-list"
  },
  ja = ["onClick"],
  Ha = {
    class: "checkbox-wrapper"
  },
  Ba = {
    key: 0,
    class: "checkmark"
  },
  Fa = {
    class: "api-key-text"
  },
  Va = {
    class: "batch-config-desc"
  },
  Oa = {
    class: "batch-api-key-list"
  },
  qa = ["onClick"],
  za = {
    class: "batch-api-key-info"
  },
  Ga = {
    class: "batch-api-key-name"
  },
  Xa = {
    class: "batch-api-key-value"
  },
  Ya = {
    key: 0,
    class: "batch-empty"
  },
  Wa = {
    class: "batch-config-footer"
  },
  Qa = {
    class: "batch-select-actions"
  },
  Za = {
    class: "batch-apply-actions"
  },
  Ja = {
    class: "reset-warning-header"
  },
  ei = {
    class: "warning-title"
  },
  ti = {
    class: "reset-warning-body"
  },
  ai = {
    class: "warning-actions"
  },
  ii = {
    class: "renew-content"
  },
  li = {
    class: "renew-left"
  },
  ri = {
    class: "machine-title"
  },
  si = {
    class: "machine-list"
  },
  oi = ["onClick"],
  ni = {
    class: "checkbox-wrapper"
  },
  ci = {
    key: 0,
    class: "checkmark"
  },
  pi = {
    class: "machine-text"
  },
  di = {
    class: "renew-right"
  },
  ui = {
    class: "duration-section"
  },
  mi = {
    class: "duration-label"
  },
  yi = {
    class: "duration-control"
  },
  vi = {
    class: "duration-controller"
  },
  hi = {
    class: "duration-display"
  },
  fi = {
    class: "duration-unit"
  },
  Ai = {
    class: "machines-section"
  },
  gi = {
    class: "machines-label"
  },
  Ii = {
    class: "machines-display"
  },
  Ci = {
    class: "pay-section"
  },
  bi = {
    class: "modify-form"
  },
  wi = {
    class: "form-row"
  },
  ki = {
    class: "form-label"
  },
  Ki = {
    class: "form-input"
  },
  xi = {
    class: "form-row"
  },
  Si = {
    class: "api-key-display"
  },
  Pi = {
    key: 0,
    class: "form-row"
  },
  Ui = {
    class: "form-label"
  },
  Ti = {
    class: "form-input quota-input"
  },
  Mi = {
    class: "quota-tip"
  },
  Ni = {
    class: "form-row"
  },
  _i = {
    class: "form-label"
  },
  $i = {
    class: "form-input"
  },
  Ei = {
    class: "form-row permanent-row"
  },
  Ri = {
    class: "permanent-valid"
  },
  Li = {
    class: "form-actions"
  },
  Di = e({
    __name: "index",
    setup(e) {
      const {
        openapiReset: J,
        getApiKey: ye,
        getApiKeyList: ve,
        createApiKey: he,
        deleteApiKey: Di,
        modifyApiKey: ji,
        getExclusiveDeviceList: Hi,
        bindApiKeyToDevice: Bi,
        getProductInfo: Fi
      } = m(), {
        expiredTimeApi: Vi,
        orderCreateRes: Oi,
        orderPayRes: qi,
        orderQueryRes: zi,
        reportEvent: Gi
      } = y();
      v();
      const Xi = h(),
        Yi = f(),
        Wi = A(),
        {
          proxy: Qi
        } = a(),
        {
          dataLoginUserInfo: Zi,
          onGetUserInfo: Ji,
          onShowLoginRegisterModal: el
        } = t("user"),
        tl = g((() => Xi.path.startsWith("/land-api"))),
        al = g((() => !!Wi.currentTeamId && "0" !== Wi.currentTeamId)),
        {
          t: il
        } = i(),
        ll = l();
      I({
        title: il("SeoOpt.DefaultSEOTitle"),
        ogTitle: il("SeoOpt.DefaultSEOTitle"),
        keywords: il("SeoOpt.DefaultSEOKeywords"),
        description: il("SeoOpt.DefaultSEODescription"),
        ogDescription: il("SeoOpt.DefaultSEODescription")
      });
      const rl = r(!1),
        sl = r(""),
        ol = r([]),
        nl = r({}),
        cl = r({}),
        pl = r([]),
        dl = g((() => JSON.parse(localStorage.getItem("userInfo"))?.id)),
        ul = g((() => "en_US" === Zi.userFlag || !Zi.userFlag));
      g((() => "1" === Zi?.type || "4" === Zi?.type ? "2" : "1")), g((() => Zi?.userConfig?.skuStandardModelTaskCountMax || 50));
      const ml = r("1"),
        yl = r([]),
        vl = r(!1),
        hl = r(""),
        fl = r("desc"),
        Al = e => {
          hl.value === e ? fl.value = "asc" === fl.value ? "desc" : "asc" : (hl.value = e, fl.value = "desc")
        },
        gl = g((() => {
          let e = yl.value;
          if (vl.value && (e = e.filter((e => 2 !== e.status && 12 !== e.status))), hl.value) {
            const t = hl.value,
              a = "asc" === fl.value ? 1 : -1;
            e = [...e].sort(((e, i) => ((Number(e[t]) || 0) - (Number(i[t]) || 0)) * a))
          }
          return e
        })),
        Il = g((() => {
          const e = sl.value.trim().toLowerCase();
          return ol.value.map(((e, t) => ({
            item: e,
            index: t
          }))).filter((({
            item: t
          }) => {
            if (!e) return !0;
            const a = String(t.apiKeyName || "").toLowerCase(),
              i = String(t.key || "").toLowerCase();
            return a.includes(e) || i.includes(e)
          }))
        })),
        Cl = r(1);
      r(0);
      const bl = r(null),
        wl = r(!1),
        kl = r(!1),
        Kl = r(!1);
      r(!1);
      let xl = null,
        Sl = null;
      const Pl = r(""),
        Ul = r(""),
        Tl = r(""),
        Ml = r({}),
        Nl = () => {
          Zi.userId ? wl.value = !0 : el()
        },
        _l = () => {
          const e = S();
          e && Ji(e)
        };
      C((() => Kl.value), ((e, t) => {
        e && El().catch((() => {
          Kl.value = !1
        }))
      }));
      const $l = () => {
          window.open("/vip-rights/5", "_blank")
        },
        El = () => new Promise(((e, t) => {
          0 === (Ml.value?.balanceInfo?.balance ?? 0) ? (console.log("balance", il), u.warning(il("ApiKey.PleaseRechargeFirst")), t()) : e()
        })),
        Rl = async e => {
          try {
            if (!dl.value) return void el();
            const t = await ve({
              type: e
            });
            console.log("data", t), "SHARED" === e && t ? ol.value = t : "EXCLUSIVE" === e && t && (pl.value = t)
          } catch (t) {}
        }, Ll = async e => {
          al.value && "3" === e && (e = "1"), ml.value = e, tl.value || window.history.replaceState({}, "", "/enterprise-api/" + ("3" === e ? "exclusiveApi" : "2" === e ? "sharedApi" : "consumerApi")), "2" === e ? (await Rl("SHARED"), ts.value && clearInterval(ts.value), cl.value = {}) : "3" === e && (await Rl("EXCLUSIVE"), jl())
        }, Dl = async e => {
          try {
            const t = await ye({
              userId: e || dl?.value
            });
            t && (Pl.value = t?.normalApiKey || "", Ul.value = t?.sharedApi?.apiKey || "", Tl.value = t?.exclusiveApi?.apiKey && t?.exclusiveApi?.apiKey.length ? t?.exclusiveApi?.apiKey[0] : "", Ml.value = t, es())
          } catch (t) {}
        }, jl = () => {
          if ("3" === ml.value) Vl()
        }, Hl = r(null), Bl = () => {
          Hl.value && (clearInterval(Hl.value), Hl.value = null)
        }, Fl = () => {
          document.hidden || "3" !== ml.value || Hi({}).then((e => {
            e && (yl.value = e)
          })).catch((() => {}))
        }, Vl = async () => {
          try {
            const e = await Hi({});
            yl.value = e, yl.value.forEach((e => {
              12 === e.status && parseInt(e.endInSeconds) > 0 && parseInt(e.endInSeconds) <= 1800 && (cl.value[e.recordId] = parseInt(e.endInSeconds))
            })), Object.keys(cl.value).length > 0 && as(), Bl(), "3" === ml.value && (Hl.value = x((() => {
              document.hidden || Hi({}).then((e => {
                e && (yl.value = e)
              })).catch((() => {}))
            }), 3e4)), document.addEventListener("visibilitychange", Fl)
          } catch (e) {
            console.error(e)
          }
        };
      b((() => {
        Bl(), document.removeEventListener("visibilitychange", Fl)
      }));
      C([() => Cl.value], (() => jl())), (() => {
        const e = String(Xi.query.teamId || "");
        e && "0" !== e && "null" !== e && localStorage.setItem("currentTeamId", e)
      })(), Dl(), al.value && Xi.params.currentType && "exclusiveApi" == Xi.params.currentType ? Ll("1") : Xi.params.currentType && "exclusiveApi" == Xi.params.currentType ? Ll("3") : Xi.params.currentType && "sharedApi" == Xi.params.currentType ? Ll("2") : Ll("1"), C((() => Wi.currentTeamId), (async () => {
        al.value && "3" === ml.value && Ll("1"), await Dl(), "2" === ml.value && await Rl("SHARED")
      }));
      const Ol = () => {
          window.open("/vip-rights/2", "_blank")
        },
        ql = async () => {
          await he({
            type: "SHARED"
          }), Rl("SHARED")
        }, zl = e => {
          Hr.value.isPermanentValid = !e
        }, Gl = e => {
          e && (Hr.value.expireAt = null)
        }, Xl = async () => {
          await he({
            type: "EXCLUSIVE"
          }), Rl("EXCLUSIVE")
        }, Yl = r(!1), Wl = r(null), Ql = async () => {
          if (Wl.value) try {
            const e = "dedicated" === Wl.value.type ? "独占" : "共享";
            u.success(`${e}API全部重置成功`), Yl.value = !1, Wl.value = null
          } catch (e) {
            u.error("全部重置失败")
          }
        }, Zl = async () => {
          if (Wl.value) try {
            await ji({
              apiKeyId: Wl.value.item.apiKeyId,
              reset: !0
            }), u.success(il("ApiKey.ModifySuccess")), await Rl("SHARED"), Yl.value = !1, Wl.value = null
          } catch (e) {}
        }, Jl = r(!1), er = r([]), tr = r(""), ar = e => ![-1, 0, 2, 12].includes(e), ir = r(new Set), lr = g((() => gl.value.filter((e => ar(e.status))))), rr = g((() => 0 !== lr.value.length && lr.value.every((e => ir.value.has(e.recordId))))), sr = g((() => 0 !== ir.value.size && !rr.value)), or = () => {
          rr.value ? ir.value = new Set : ir.value = new Set(lr.value.map((e => e.recordId)))
        }, nr = () => {
          ir.value = new Set
        }, cr = r(!1), pr = r(!1), dr = r(!1), ur = r(!1), mr = r([]), yr = g((() => mr.value.filter((e => e.selected)).map((e => e.apiKeyId)))), vr = async () => {
          if (0 !== ir.value.size) {
            pr.value = !0;
            try {
              mr.value = pl.value.map((e => ({
                key: e.key,
                apiKeyId: e.apiKeyId,
                apiKeyName: e.apiKeyName || "",
                selected: !1
              }))), cr.value = !0
            } finally {
              pr.value = !1
            }
          }
        }, hr = () => {
          mr.value.forEach((e => e.selected = !0))
        }, fr = () => {
          mr.value.forEach((e => e.selected = !1))
        }, Ar = () => (async () => {
          const e = new Set(yr.value.map(String)),
            t = Array.from(ir.value);
          if (0 === e.size || 0 === t.length) return;
          dr.value = !0;
          let a = 0,
            i = 0;
          try {
            for (const l of t) {
              let t;
              try {
                const e = await ve({
                  type: "EXCLUSIVE",
                  recordId: l
                }) || [];
                t = new Set(e.map((e => String(e.apiKeyId))))
              } catch {
                i++;
                continue
              }
              for (const r of t)
                if (!e.has(r)) try {
                  await Bi({
                    apiKeyId: r,
                    recordId: l,
                    bind: !1
                  }), a++
                } catch {
                  i++
                }
              for (const r of e)
                if (!t.has(r)) try {
                  await Bi({
                    apiKeyId: r,
                    recordId: l,
                    bind: !0
                  }), a++
                } catch {
                  i++
                }
            }
            0 === i ? u.success(il("ApiKey.BatchConfigSuccess", {
              count: t.length
            })) : u.warning(il("ApiKey.BatchConfigPartialFail", {
              success: a,
              fail: i
            })), cr.value = !1, nr(), await Vl()
          } catch {
            u.error(il("ApiKey.BatchConfigError"))
          } finally {
            dr.value = !1
          }
        })(), gr = () => (async () => {
          const e = yr.value,
            t = Array.from(ir.value);
          if (0 === e.length || 0 === t.length) return;
          ur.value = !0;
          let a = 0,
            i = 0;
          try {
            for (const l of t)
              for (const t of e) try {
                await Bi({
                  apiKeyId: t,
                  recordId: l,
                  bind: !1
                }), a++
              } catch {
                i++
              }
            0 === i ? u.success(il("ApiKey.BatchUnbindSuccess", {
              count: t.length
            })) : u.warning(il("ApiKey.BatchUnbindPartialFail", {
              success: a,
              fail: i
            })), cr.value = !1, nr(), await Vl()
          } catch {
            u.error(il("ApiKey.BatchConfigError"))
          } finally {
            ur.value = !1
          }
        })(), Ir = r(!1), Cr = r(1), br = r([]), wr = r(null), kr = () => {
          Cr.value < 36 && Cr.value++
        }, Kr = () => {
          Cr.value > 1 && Cr.value--
        }, xr = g((() => br.value.filter((e => e.selected)).map((e => e.machineNo)).join(", "))), Sr = w({
          payChannelArr: ["WX"],
          payType: "vip-renewal",
          payCurrent: {},
          payResultFlag: !1,
          payFlag: !1,
          orderInfo: {
            prepay_id: "",
            openid: "",
            orderNo: "",
            prePayId: "",
            qrCodeUrl: "",
            QRcodeStatus: "loading",
            countDownNum: 0,
            orderMoney: 0,
            offsetMoney: 0,
            producePrice: 0,
            paySucMessage: "",
            orderPayObj: null,
            displayCancelSub: !1,
            modalSubLoading: !1,
            loadingPayment: !1,
            h5PayUrl: ""
          },
          isPc: !0
        }), Pr = r([]), Ur = k((async () => {
          if (Pr.value = br.value.filter((e => e.selected)), 0 === Pr.value.length) return void u.warning(il("ApiKey.PleaseSelectMachine"));
          const e = Pr.value[0].productId;
          if (Pr.value.some((t => t.productId !== e))) return void u.warning(il("ApiKey.DifferentMachineTypes"));
          const t = await Fi({
            productId: e
          });
          console.log("----------------\x3e>>productInfo", t);
          let a = br.value?.filter?.((e => e.selected)),
            i = {
              corpExclApiOrderInfo: {
                productQuantity: a?.length,
                productDurationMonths: Cr.value,
                instanceIds: a?.map?.((e => e.recordId)),
                renew: !0
              }
            };
          var l;
          Sr.payCurrent = t, Sr.payCurrent.isExclusive = !0, Sr.payCurrent.exclusiveParams = i, l = t?.thirdProduct, Sr.isPc ? Sr.payChannelArr = l ? [l] : ["ALIPAY", "WX"] : Sr.payChannelArr = ["WX"], await Tr(t), Sr.payFlag = !0
        }), 300), Tr = async e => {
          Sr.orderInfo.QRcodeStatus = "loading", Sr.orderInfo.qrCodeUrl = "", Sr.orderInfo.orderPayObj = null;
          const t = await Vi({
            productId: e.id,
            orderType: 1,
            productDurationMonths: Cr.value
          });
          t && (Sr.orderInfo.orderPayObj = t), (!Qi.$isAI || Qi.$isAI && !ul.value) && Mr()
        }, Mr = async e => {
          try {
            let t;
            t = Sr.payCurrent?.currency ? "USD" === Sr.payCurrent?.currency ? "STRIPE" : Sr.payChannelArr[0] : Qi.$isAI && ul.value ? "STRIPE" : Sr.payChannelArr[0], e && (t = e), "WX" === t && Qi.$isAI && (t = "WXGLOBAL");
            const a = Sr.payCurrent?.isExclusive ? {
                productDurationMonths: Cr.value,
                renew: !0,
                instanceIds: Pr.value.map((e => e.recordId))
              } : void 0,
              i = await Oi({
                productId: Sr.payCurrent?.id,
                payChannel: t,
                ...a ? {
                  corpExclApiOrderInfo: a
                } : {}
              });
            Sr.orderInfo.orderNo = i.orderNo, Sr.orderInfo.prePayId = i.prePayId, await Nr(t)
          } catch (t) {
            console.warn(t)
          }
        }, Nr = async e => {
          try {
            const t = Sr.payCurrent?.isExclusive ? {
              productDurationMonths: Cr.value,
              renew: !0,
              instanceIds: Pr.value.map((e => e.recordId))
            } : void 0;
            let a = {
              orderNo: Sr.orderInfo.orderNo,
              prePayId: Sr.orderInfo.prePayId,
              payChannel: e,
              clientType: 0,
              openid: Sr.orderInfo.openid || null
            };
            t && (a.corpExclApiOrderInfo = t), Qi.$isAI && "WXGLOBAL" === e && delete a.prePayId, ll.value ? K(2, {
              code: "P-EN-1006",
              orderId: Sr.orderInfo.orderNo,
              productId: Sr.payCurrent?.id
            }) : K(3, {
              code: "P-RH-1005-1",
              orderId: Sr.orderInfo.orderNo,
              productId: Sr.payCurrent?.id
            }), K(4, {
              code: "P-RH-1007",
              orderId: Sr.orderInfo.orderNo,
              productId: Sr.payCurrent?.id
            });
            const i = await qi(a).catch((e => {
              K(1, {
                code: "P-RH-1008",
                orderId: Sr.orderInfo.orderNo,
                productId: Sr.payCurrent?.id,
                err: e
              })
            }));
            if (Sr.orderInfo.openid && localStorage.setItem("RH—WX-USED-CODE", Sr.orderInfo.openid), Sr.orderInfo.h5PayUrl = i.payUrl, Sr.orderInfo.qrCodeUrl = i.payUrl || i, Sr.orderInfo.QRcodeStatus = "active", Sr.orderInfo.countDownNum = i.expireSeconds || 180, Sr.orderInfo.orderMoney = i.orderMoney || 0, Sr.orderInfo.offsetMoney = i.offsetMoney || 0, Sr.orderInfo.producePrice = i.producePrice || 0, Sr.orderInfo.prepay_id = i.prepay_id || "", Gi({
                eventName: "CLICK_PAY_PRODUCT",
                eventBody: {
                  userId: Zi.userId,
                  orderNo: Sr.orderInfo.orderNo,
                  productCode: Sr.payCurrent?.productCode,
                  price: Sr.payCurrent?.price,
                  productId: Sr.payCurrent?.id,
                  genResult: i?.payUrl ? 0 : 1
                }
              }).catch((e => console.error(e))), $r(), Qi.$isAI && ul.value) {
              const e = new URL(Sr.orderInfo.qrCodeUrl);
              setTimeout((() => window.open(e, "_blank")))
            }
            await _r()
          } catch (t) {
            console.warn(t)
          }
        }, _r = async () => {
          try {
            Sl && clearInterval(Sl), Sl = x((async () => {
              const {
                orderStatus: e,
                productType: t,
                productName: a,
                orderType: i,
                productServiceValue: l
              } = await zi({
                orderNo: Sr.orderInfo.orderNo
              }).catch((e => {
                K(1, {
                  code: "P-RH-1010",
                  orderId: Sr.orderInfo.orderNo,
                  productId: Sr.payCurrent?.id,
                  err: e
                })
              }));
              "SUCCESS" !== e && "SUBSCRIBED" !== e || (Ji(S()), ul.value && ll.value ? Sr.orderInfo.paySucMessage = il("Pay.vipMsgTempforGoogle", {
                productName: a,
                type: 3 === Sr.payCurrent?.serviceUnit ? il("Pay.MonthlyMembership") : il("Pay.AnnualMembership")
              }) : Sr.orderInfo.paySucMessage = `${il("Pay.vipMsgTemp")}`.replace("$1", il("Pay.vipMsgRenewed")).replace("$2", a), Sr.orderInfo.paySucMessage && (P.success(Sr.orderInfo.paySucMessage), Sr.payResultFlag = !0, K(1, {
                code: "P-RH-1011",
                orderId: Sr.orderInfo.orderNo,
                productId: Sr.payCurrent?.id
              })), Sl && clearInterval(Sl), K(4, {
                code: "P-RH-1009",
                orderId: Sr.orderInfo.orderNo,
                productId: Sr.payCurrent?.id,
                orderAmount: Sr.orderInfo.orderMoney ?? Sr.payCurrent?.price ?? 0
              }), U({
                transaction_id: Sr.orderInfo.orderNo,
                value: Sr.orderInfo.orderMoney ?? Sr.payCurrent?.price ?? 0,
                currency: Yi.isAIForGoogle ? "USD" : "CNY",
                items: [{
                  item_id: String(Sr.payCurrent?.id ?? ""),
                  item_name: Sr.payCurrent?.productName ?? Sr.payCurrent?.serviceValue ?? "",
                  price: Sr.payCurrent?.price ?? Sr.orderInfo.orderMoney ?? 0,
                  quantity: 1
                }],
                isGoogleUser: Yi.isAIForGoogle
              }))
            }), 1e3)
          } catch (e) {
            console.warn(e)
          }
        }, $r = () => {
          xl && clearInterval(xl), xl = x((() => {
            0 === Sr.orderInfo.countDownNum ? (xl && clearInterval(xl), Sl && clearInterval(Sl)) : Sr.orderInfo.countDownNum -= 1
          }), 1e3)
        }, Er = () => {
          Mr()
        }, Rr = () => {
          Sr.payResultFlag = !1, Sr.payFlag = !1, Ir.value = !1, Vl()
        }, Lr = () => {
          Sr.orderInfo = {
            orderNo: "",
            prePayId: "",
            openid: "",
            qrCodeUrl: "",
            QRcodeStatus: "loading",
            countDownNum: 0,
            orderMoney: 0,
            offsetMoney: 0,
            producePrice: 0,
            paySucMessage: "",
            orderPayObj: null,
            displayCancelSub: !1,
            modalSubLoading: !1,
            loadingPayment: !1,
            h5PayUrl: "",
            prepay_id: ""
          }, xl && clearInterval(xl), Sl && clearInterval(Sl), Sr.payFlag = !1
        };
      C((() => Ir.value), (e => {
        e || (wr.value = null, Cr.value = 1, br.value = [])
      }));
      const Dr = r(!1),
        jr = r(null),
        Hr = r({}),
        Br = e => e && e < O().startOf("day"),
        Fr = () => {
          Dr.value = !1, jr.value = null, Hr.value = {
            apiKeyName: "",
            apiKeyId: "",
            quotaLimit: null,
            expireAt: null,
            key: "",
            isPermanentValid: !1
          }
        },
        Vr = async () => {
          try {
            if (!Hr.value.isPermanentValid && !Hr.value.expireAt) return void u.error(il("ApiKey.ExpireTip"));
            const e = {
              apiKeyName: Hr.value.apiKeyName,
              apiKeyId: Hr.value.apiKeyId,
              quotaLimit: Hr.value.quotaLimit,
              expireAt: Hr.value.isPermanentValid ? null : O(Hr.value.expireAt).endOf("day").unix()
            };
            await ji(e), u.success(il("ApiKey.ModifySuccess")), "SHARED" === jr.value?.type ? await Rl("SHARED") : await Rl("EXCLUSIVE"), Fr()
          } catch (e) {}
        }, Or = e => {
          "-" !== e.key && "." !== e.key && "e" !== e.key && "E" !== e.key || e.preventDefault()
        }, qr = e => {
          if (e <= 0) return il("ApiKey.Expired");
          const t = e % 60;
          return `${Math.floor(e/60).toString().padStart(2,"0")}:${t.toString().padStart(2,"0")}`
        }, zr = r({}), Gr = r({}), Xr = r(!1), Yr = () => {
          Xr.value = !0
        }, Wr = e => {
          const t = e[0];
          let a = t.memberShowContentList.map(((e, t) => ({
            title: e.content.join("\r\n"),
            dataIndex: t + 1,
            key: t + 1
          })));
          return a.unshift({
            title: t.itemName,
            dataIndex: 0,
            key: 0
          }), a = Zr(a), a
        }, Qr = (e, t) => {
          if (!e || 0 === e.length) return [];
          const a = e.slice(1).map((e => {
            let t = {};
            return e.memberShowContentList.forEach(((e, a) => {
              t[a + 1] = {
                content: e.content.join("\r\n")
              }
            })), t[0] = {
              content: e.itemName,
              remark: e.itemRemark
            }, t
          }));
          return a
        }, Zr = e => {
          let t = {};
          Gr.value.rows.forEach(((e, a) => {
            const i = e.memberShowContentList.map((e => e.merge)),
              l = Jr(i);
            let r = {};
            e.memberShowContentList.forEach(((e, t) => {
              e.merge && (r[t + 1] = {
                index: t,
                colSpan: l[t]
              })
            })), Object.keys(r).length > 0 && (t[a - 1] = r)
          }));
          const a = Object.keys(t).map((e => Number(e)));
          let i = e.map(((e, i) => 0 === i ? {
            ...e
          } : {
            ...e,
            customCell: (i, l) => ({
              colSpan: a.includes(l) ? t[l][e.dataIndex]?.colSpan : 1
            })
          }));
          return i
        }, Jr = e => {
          const t = [];
          let a = 0;
          for (; a < e.length;)
            if (e[a]) {
              let i = 0,
                l = a;
              for (; l < e.length && e[l];) i++, l++;
              t.push(i);
              for (let e = 1; e < i; e++) t.push(0);
              a = l
            } else t.push(1), a++;
          return t
        }, es = () => {
          let e = ll.value ? ge : Ae;
          const t = e?.rows?.find((e => "100013" === e?.itemNo));
          if (t && t.memberShowContentList?.[1]?.content) {
            let e = t.memberShowContentList[1].content;
            e = e.map(((e, t) => {
              if (0 === t) return e.replaceAll("{count1}", Ml.value?.sharedApi?.concurrentLimit || "100")
            })), t.memberShowContentList[1].content = e
          }
          Gr.value = W(e), zr.value = {
            ...e,
            columns: Wr(e.rows),
            showRows: Qr(e.rows),
            rows: Qr(e.rows)
          }
        };
      T((() => {})), b((() => {
        Qi.$emitter.off("userInfo-event"), xl && clearInterval(xl), Sl && clearInterval(Sl), Object.values(nl.value).forEach((e => {
          clearInterval(e)
        })), ts.value && clearInterval(ts.value)
      }));
      const ts = r(null),
        as = () => {
          ts.value = x((() => {
            for (const e in cl.value) cl.value[e] > 0 && cl.value[e]--
          }), 1e3)
        },
        is = e => cl.value[e.recordId] || -11;
      return (e, t) => {
        const a = R,
          i = L,
          l = q,
          r = B,
          m = ue,
          y = V,
          v = ne,
          h = ce,
          f = d,
          A = me,
          g = de;
        return o(), M("div", Ce, [c("div", be, [N(ee, {
          open: Xr.value,
          onCancel: t[0] || (t[0] = e => Xr.value = !1),
          rightsData: zr.value,
          serverRightsData: Gr.value
        }, null, 8, ["open", "rightsData", "serverRightsData"]), c("div", we, [c("div", ke, [c("span", {
          onClick: t[1] || (t[1] = e => Ll("1")),
          class: $("" + ("1" === ml.value ? "active" : ""))
        }, p(e.$t("ApiKey.RegularAPIKEY")), 3), c("span", {
          onClick: t[2] || (t[2] = e => Ll("2")),
          class: $("" + ("2" === ml.value ? "active" : ""))
        }, p(e.$t("ApiKey.EnterpriseAPIKEY-share")), 3), al.value ? _("", !0) : (o(), M("span", {
          key: 0,
          onClick: t[3] || (t[3] = e => Ll("3")),
          class: $("" + ("3" === ml.value ? "active" : ""))
        }, p(e.$t("ApiKey.EnterpriseAPIKEY-dedicated")), 3))]), c("span", {
          class: "link-text",
          onClick: Yr
        }, p(e.$t("ApiKey.APIKeyCallRightsComparison")), 1)]), c("div", Ke, ["1" === ml.value ? (o(), M("div", xe, [c("div", {
          class: "consumer-api-tips",
          innerHTML: e.$t("ApiKey.UsingTheRegularNew")
        }, null, 8, Se), c("div", Pe, [c("div", Ue, [c("div", Te, [c("span", null, p(e.$t("ApiKey.APIKey")), 1)])]), c("div", Me, [c("div", Ne, [c("div", _e, [c("div", $e, p(e.$t("ApiKey.APIKey")), 1), c("div", Ee, p(e.$t("ApiKey.MachineConfig")), 1), c("div", Re, p(e.$t("ApiKey.Operation")), 1)]), c("div", Le, [c("div", De, [c("div", je, [c("div", He, [c("span", {
          class: "api-key-text",
          title: Pl.value
        }, p(kl.value ? Pl.value || "-" : Pl.value ? "••••••••••••••••••••••••••••••••" : "-"), 9, Be), c("span", {
          class: "api-key-toggle",
          onClick: t[4] || (t[4] = e => kl.value = !kl.value)
        }, [(o(), M("svg", Fe, [kl.value ? (o(), M("path", Ve)) : _("", !0), kl.value ? (o(), M("circle", Oe)) : _("", !0), kl.value ? _("", !0) : (o(), M("g", qe, t[32] || (t[32] = [c("path", {
          d: "M1 6s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z",
          stroke: "currentColor",
          "stroke-width": "1",
          fill: "none"
        }, null, -1), c("circle", {
          cx: "8",
          cy: "6",
          r: "2",
          stroke: "currentColor",
          "stroke-width": "1",
          fill: "none"
        }, null, -1), c("path", {
          d: "M1 1l14 10",
          stroke: "currentColor",
          "stroke-width": "1.5"
        }, null, -1)])))]))])])]), t[33] || (t[33] = c("div", {
          class: "row-item machine-config-col"
        }, " default ", -1)), c("div", ze, [c("div", Ge, [N(a, {
          size: "small",
          type: "text",
          class: "action-btn",
          onClick: t[5] || (t[5] = () => (async e => {
            let t = "";
            switch (e) {
              case 1:
                t = Pl.value;
                break;
              case 2:
                await El(), t = Ul.value;
                break;
              case 3:
                t = Tl.value
            }
            try {
              if (!t) throw new Error(il("ApiKeyTipFail"));
              await navigator.clipboard.writeText(t), u.success(il("ApiKeyTipSuc"))
            } catch (a) {
              u.error(il("ApiKeyTipFail"))
            }
          })(1))
        }, {
          default: n((() => [E(p(e.$t("Copy")), 1)])),
          _: 1
        }), N(a, {
          size: "small",
          type: "text",
          class: "action-btn",
          onClick: t[6] || (t[6] = () => (async e => {
            if (await Y.info({
                title: il("ApiCall1220.ResetTitle"),
                content: il("ApiCall1220.ResetContent")
              }), 1 === e) try {
              const e = await J({});
              Pl.value = e
            } catch (t) {}
          })(1))
        }, {
          default: n((() => [E(p(e.$t("Reset")), 1)])),
          _: 1
        })])])])])])])])])) : _("", !0), "2" === ml.value ? (o(), M("div", Xe, [c("div", Ye, [c("div", We, [c("div", Qe, [c("div", Ze, [c("p", null, "1. " + p(e.$t("ApiKey.UpgradeLeftP4", {
          sharedCount: Ml.value?.sharedApi?.concurrentLimit || 100
        })), 1), c("p", {
          innerHTML: e.$t("ApiKey.UpgradeLeftP3"),
          class: "upgrade-left-p3"
        }, null, 8, Je), c("div", {
          innerHTML: e.$t("ApiKey.RuntimeBillingDescriptionHtml", {
            index: 3
          }),
          class: "upgrade-left-p4"
        }, null, 8, et)]), c("div", tt, [c("div", {
          class: "upgrade-btn",
          onClick: t[7] || (t[7] = () => {
            bl.value.setShowModal(!0)
          })
        }, p(e.$t("ApiKey.UpgradeConcurrency")), 1), c("div", {
          class: "upgrade-btn",
          onClick: Nl
        }, p(e.$t("ApiKey.RechargeWallet")), 1)])])])]), c("div", at, [c("div", it, [c("div", lt, [c("p", rt, p(e.$t("ApiKey.APIKey")), 1), N(i, {
          value: sl.value,
          "onUpdate:value": t[8] || (t[8] = e => sl.value = e),
          placeholder: e.$t("ApiKey.SharedApiKeySearchPlaceholder"),
          class: "rh-input shared-api-search-input",
          "allow-clear": ""
        }, null, 8, ["value", "placeholder"])]), c("p", {
          class: "api-table-container-header-btn",
          onClick: ql
        }, " + " + p(e.$t("ApiKey.ShareTableColumn-Create")), 1)]), c("div", st, [c("div", ot, [c("div", nt, [c("div", ct, p(e.$t("ApiKey.ShareTableColumn-name")), 1), c("div", pt, p(e.$t("ApiKey.ShareTableColumn-api")), 1), c("div", dt, p(e.$t("ApiKey.ShareTableColumn-limit")) + "(" + p("CNY" === D(Zi)?.walletInfo?.currency ? "¥" : "$") + ")", 1), c("div", ut, p(e.$t("ApiKey.ShareTableColumn-usedLimit")) + "(" + p("CNY" === D(Zi)?.walletInfo?.currency ? "¥" : "$") + ") ", 1), c("div", mt, p(e.$t("ApiKey.ShareTableColumn-expiryDate")), 1), c("div", yt, p(e.$t("ApiKey.Operation")), 1)]), c("div", vt, [(o(!0), M(j, null, H(Il.value, (({
          item: i,
          index: r
        }) => (o(), M("div", {
          key: i.apiKeyId || r,
          class: $(["table-row", i.quotaLimit && i.quotaUsed > i.quotaLimit && "warning-row"])
        }, [c("div", {
          class: "row-item api-name-col",
          title: i.apiKeyName || "-"
        }, p(i.apiKeyName || "-"), 9, ht), c("div", ft, [c("div", At, [c("span", {
          class: "api-key-text",
          title: i.key
        }, p(i.visible ? i.key || "-" : i.key ? "••••••••••••••••••••••••••••••••" : "-"), 9, gt), c("span", {
          class: "api-key-toggle",
          onClick: e => (async e => {
            await ji({
              apiKeyId: e.apiKeyId,
              visible: !e.visible
            }), Rl("SHARED")
          })(i)
        }, [(o(), M("svg", Ct, [i.visible ? (o(), M("path", bt)) : _("", !0), i.visible ? (o(), M("circle", wt)) : _("", !0), i.visible ? _("", !0) : (o(), M("g", kt, t[34] || (t[34] = [c("path", {
          d: "M1 6s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z",
          stroke: "currentColor",
          "stroke-width": "1",
          fill: "none"
        }, null, -1), c("circle", {
          cx: "8",
          cy: "6",
          r: "2",
          stroke: "currentColor",
          "stroke-width": "1",
          fill: "none"
        }, null, -1), c("path", {
          d: "M1 1l14 10",
          stroke: "currentColor",
          "stroke-width": "1.5"
        }, null, -1)])))]))], 8, It)])]), c("div", Kt, p(i.quotaLimit ? i.quotaLimit : e.$t("ApiKey.Unlimited")), 1), c("div", xt, [i.quotaLimit && i.quotaUsed > i.quotaLimit ? (o(), s(l, {
          key: 0,
          placement: "top",
          title: e.$t("ApiKey.ApiKeyUsedOverLimit")
        }, {
          default: n((() => [N(D(Q), {
            style: {
              color: "#ff4c4c",
              "margin-right": "14px"
            }
          })])),
          _: 1
        }, 8, ["title"])) : _("", !0), c("span", {
          style: Z(i.quotaLimit && i.quotaUsed > i.quotaLimit ? "color: #FF4C4C;" : "")
        }, p(i.quotaUsed), 5)]), c("div", St, [i.expireInMinute <= 0 && null !== i.expireInMinute ? (o(), M("span", Pt, p(e.$t("Pay.Expired")), 1)) : (o(), M("span", Ut, [i.expireInMinute && i.expireInMinute <= 4320 ? (o(), s(l, {
          key: 0,
          placement: "top",
          title: e.$t("ApiKey.ApiKeyExpiryWarning", {
            expireInMinute: i.expireInMinute
          })
        }, {
          default: n((() => [N(D(z), {
            style: {
              color: "#faad14",
              "margin-right": "14px"
            }
          })])),
          _: 2
        }, 1032, ["title"])) : _("", !0), E(" " + p(i.expireAt ? D(O)(1e3 * Number(i.expireAt)).format("YYYY-MM-DD 23:59:59") : e.$t("ApiKey.ForeverValid")), 1)]))]), c("div", Tt, [c("div", Mt, [N(a, {
          size: "small",
          type: "text",
          class: "action-btn",
          onClick: e => (async e => {
            try {
              await navigator.clipboard.writeText(e.key), u.success(il("ApiKey.ApiKeyCopied"))
            } catch (t) {
              u.error(il("ApiKey.CopiedFailed"))
            }
          })(i)
        }, {
          default: n((() => [E(p(e.$t("Copy")), 1)])),
          _: 2
        }, 1032, ["onClick"]), N(a, {
          size: "small",
          type: "text",
          class: "action-btn",
          onClick: e => (async e => {
            await Y.confirm({
              title: il("ApiKey.ResetTitle"),
              content: il("ApiKey.ResetContent")
            }), await ji({
              apiKeyId: e.apiKeyId,
              reset: !0
            }), u.success(il("ApiKey.ModifySuccess")), Rl("SHARED")
          })(i)
        }, {
          default: n((() => [E(p(e.$t("Reset")), 1)])),
          _: 2
        }, 1032, ["onClick"]), N(a, {
          size: "small",
          type: "text",
          class: "action-btn",
          onClick: e => ((e, t) => {
            jr.value = {
              item: e,
              index: t,
              type: "SHARED"
            }, Hr.value = {
              apiKeyName: e.apiKeyName || "",
              apiKeyId: e.apiKeyId,
              quotaLimit: e.quotaLimit,
              expireAt: e.expireAt ? O(1e3 * Number(e.expireAt)) : null,
              key: e.key,
              isPermanentValid: !e.expireAt
            }, Dr.value = !0
          })(i, r)
        }, {
          default: n((() => [E(p(e.$t("Modify")), 1)])),
          _: 2
        }, 1032, ["onClick"]), N(a, {
          size: "small",
          type: "text",
          class: "action-btn",
          onClick: e => (async e => {
            await ji({
              apiKeyId: e.apiKeyId,
              disabled: 1 === e.status
            });
            const t = 1 !== e.status ? il("ApiKey.Enable") : il("ApiKey.Disable");
            u.success(`${t}${il("Success")}`), Rl("SHARED")
          })(i)
        }, {
          default: n((() => [E(p(1 !== i.status ? e.$t("ApiKey.Enable") : e.$t("ApiKey.Disable")), 1)])),
          _: 2
        }, 1032, ["onClick"]), N(l, {
          title: ol.value.length <= 1 ? e.$t("ApiKey.DeleteApiTip") : "",
          placement: "top"
        }, {
          default: n((() => [N(a, {
            size: "small",
            type: "text",
            class: "action-btn action-delete",
            disabled: ol.value.length <= 1,
            onClick: e => (async e => {
              if (ol.value.length <= 1) u.warning(il("ApiKey.DeleteApiTip"));
              else try {
                await Y.confirm({
                  title: il("Delete"),
                  content: il("ApiKey.DeleteApiContent")
                }), await Di({
                  apiKeyId: e.apiKeyId
                }), u.success(il("ApiKey.DeleteSuccess")), Rl("SHARED")
              } catch (t) {}
            })(i)
          }, {
            default: n((() => [E(p(e.$t("Delete")), 1)])),
            _: 2
          }, 1032, ["disabled", "onClick"])])),
          _: 2
        }, 1032, ["title"])])])], 2)))), 128)), 0 === Il.value.length ? (o(), M("div", Nt, [N(r, {
          image: D(Ie)
        }, null, 8, ["image"])])) : _("", !0)])])])])])) : _("", !0), "3" !== ml.value || al.value ? _("", !0) : (o(), M("div", _t, [c("div", $t, [c("div", Et, [c("div", Rt, [c("span", null, p(e.$t("ApiKey.APIKey")), 1)]), c("div", Lt, [N(a, {
          type: "primary",
          onClick: $l
        }, {
          default: n((() => [E(p(e.$t("ApiKey.GetExclusiveMachine")), 1)])),
          _: 1
        }), D(Yi).isExclusive ? (o(), s(a, {
          key: 0,
          type: "primary",
          onClick: Xl
        }, {
          default: n((() => [N(D(re)), E(" " + p(e.$t("ApiKey.ShareTableColumn-Create")), 1)])),
          _: 1
        })) : _("", !0)])]), c("div", Dt, [c("div", jt, [c("div", Ht, [pl.value.length > 0 ? (o(), M("div", Bt, [c("div", Ft, p(e.$t("ApiKey.ShareTableColumn-name")), 1), c("div", Vt, p(e.$t("ApiKey.ShareTableColumn-api")), 1), c("div", Ot, p(e.$t("ApiKey.ShareTableColumn-expiryDate")), 1), c("div", qt, p(e.$t("ApiKey.Operation")), 1)])) : _("", !0), c("div", zt, [(o(!0), M(j, null, H(pl.value, ((i, r) => (o(), M("div", {
          key: i.apiKeyId || r,
          class: "table-row"
        }, [c("div", {
          class: "row-item api-name-col",
          title: i.apiKeyName || "-"
        }, p(i.apiKeyName || "-"), 9, Gt), c("div", Xt, [c("div", Yt, [c("span", {
          class: "api-key-text",
          title: i.key
        }, p(i.visible ? i.key || "-" : i.key ? "••••••••••••••••••••••••••••••••" : "-"), 9, Wt), c("span", {
          class: "api-key-toggle",
          onClick: e => (async e => {
            await ji({
              apiKeyId: e.apiKeyId,
              visible: !e.visible
            }), Rl("EXCLUSIVE")
          })(i)
        }, [(o(), M("svg", Zt, [i.visible ? (o(), M("path", Jt)) : _("", !0), i.visible ? (o(), M("circle", ea)) : _("", !0), i.visible ? _("", !0) : (o(), M("g", ta, t[35] || (t[35] = [c("path", {
          d: "M1 6s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z",
          stroke: "currentColor",
          "stroke-width": "1",
          fill: "none"
        }, null, -1), c("circle", {
          cx: "8",
          cy: "6",
          r: "2",
          stroke: "currentColor",
          "stroke-width": "1",
          fill: "none"
        }, null, -1), c("path", {
          d: "M1 1l14 10",
          stroke: "currentColor",
          "stroke-width": "1.5"
        }, null, -1)])))]))], 8, Qt)])]), c("div", aa, [i.expireInMinute <= 0 && null !== i.expireInMinute ? (o(), M("span", ia, p(e.$t("Pay.Expired")), 1)) : (o(), M("span", la, [i.expireInMinute && i.expireInMinute <= 4320 ? (o(), s(l, {
          key: 0,
          placement: "top",
          title: e.$t("ApiKey.ApiKeyExpiryWarning", {
            expireInMinute: i.expireInMinute
          })
        }, {
          default: n((() => [N(D(z), {
            style: {
              color: "#faad14",
              "margin-right": "14px"
            }
          })])),
          _: 2
        }, 1032, ["title"])) : _("", !0), E(" " + p(i.expireAt ? D(O)(1e3 * Number(i.expireAt)).format("YYYY-MM-DD 23:59:59") : e.$t("ApiKey.ForeverValid")), 1)]))]), c("div", ra, [c("div", sa, [N(a, {
          size: "small",
          type: "text",
          class: "action-btn",
          onClick: e => (async e => {
            try {
              await navigator.clipboard.writeText(e.key), u.success(il("ApiKey.ApiKeyCopied"))
            } catch (t) {
              u.error(il("ApiKey.CopiedFailed"))
            }
          })(i)
        }, {
          default: n((() => [E(p(e.$t("Copy")), 1)])),
          _: 2
        }, 1032, ["onClick"]), N(a, {
          size: "small",
          type: "text",
          class: "action-btn",
          onClick: e => ((e, t) => {
            jr.value = {
              item: e,
              index: t,
              type: "EXCLUSIVE"
            }, Hr.value = {
              apiKeyName: e.apiKeyName || "",
              apiKeyId: e.apiKeyId,
              expireAt: e.expireAt ? O(1e3 * Number(e.expireAt)) : null,
              quotaLimit: e.quotaLimit,
              key: e.key,
              isPermanentValid: !e.expireAt
            }, Dr.value = !0
          })(i, r)
        }, {
          default: n((() => [E(p(e.$t("Modify")), 1)])),
          _: 2
        }, 1032, ["onClick"]), N(a, {
          size: "small",
          type: "text",
          class: "action-btn",
          onClick: e => (async e => {
            await ji({
              apiKeyId: e.apiKeyId,
              disabled: 1 === e.status
            });
            const t = 1 !== e.status ? il("ApiKey.Enable") : il("ApiKey.Disable");
            u.success(`${t}${il("Success")}`), Rl("EXCLUSIVE")
          })(i)
        }, {
          default: n((() => [E(p(1 !== i.status ? e.$t("ApiKey.Enable") : e.$t("ApiKey.Disable")), 1)])),
          _: 2
        }, 1032, ["onClick"]), N(l, {
          title: pl.value.length <= 1 ? e.$t("ApiKey.DeleteApiTip") : "",
          placement: "top"
        }, {
          default: n((() => [N(a, {
            size: "small",
            type: "text",
            class: "action-btn action-delete",
            disabled: pl.value.length <= 1,
            onClick: e => (async e => {
              if (pl.value.length <= 1) u.warning(il("ApiKey.DeleteApiTip"));
              else try {
                await Y.confirm({
                  title: il("Delete"),
                  content: il("ApiKey.DeleteApiContent")
                }), await Di({
                  apiKeyId: e.apiKeyId
                }), u.success(il("ApiKey.DeleteSuccess")), Rl("EXCLUSIVE")
              } catch (t) {}
            })(i)
          }, {
            default: n((() => [E(p(e.$t("Delete")), 1)])),
            _: 2
          }, 1032, ["disabled", "onClick"])])),
          _: 2
        }, 1032, ["title"])])])])))), 128)), pl.value && 0 !== pl.value.length ? _("", !0) : (o(), M("div", oa, [N(r, {
          image: D(Ie)
        }, null, 8, ["image"])]))])])])]), c("div", {
          class: "dedicated-api-bottom",
          innerHTML: e.$t("ApiKey.DedicatedApiBottom")
        }, null, 8, na)]), c("div", ca, [N(h, null, {
          default: n((() => [(o(), s(v, {
            key: 2,
            tab: e.$t("ApiKey.DedicatedAPIDetails")
          }, {
            default: n((() => [c("div", pa, [c("div", {
              class: "exc-filter-toggle",
              onClick: t[11] || (t[11] = e => vl.value = !vl.value)
            }, [c("span", {
              class: "exc-filter-toggle-switch",
              onClick: t[10] || (t[10] = F((() => {}), ["stop"]))
            }, [N(m, {
              checked: vl.value,
              "onUpdate:checked": t[9] || (t[9] = e => vl.value = e),
              size: "small"
            }, null, 8, ["checked"])]), c("span", da, p(e.$t("ApiKey.HideExpired")), 1)]), ir.value.size > 0 ? (o(), M("div", ua, [c("span", ma, p(e.$t("ApiKey.SelectedCount", {
              count: ir.value.size
            })), 1), N(a, {
              type: "primary",
              size: "small",
              onClick: vr,
              loading: pr.value
            }, {
              default: n((() => [E(p(e.$t("ApiKey.BatchConfigApiKey")), 1)])),
              _: 1
            }, 8, ["loading"]), N(a, {
              size: "small",
              onClick: nr
            }, {
              default: n((() => [E(p(e.$t("ApiKey.CancelSelection")), 1)])),
              _: 1
            })])) : _("", !0)]), c("div", ya, [c("div", va, [c("div", ha, [N(y, {
              checked: rr.value,
              indeterminate: sr.value,
              onChange: or,
              disabled: 0 === lr.value.length
            }, null, 8, ["checked", "indeterminate", "disabled"])]), c("div", null, p(e.$t("ApiKey.OrderNumber")), 1), c("div", null, p(e.$t("ApiKey.MachineNo")), 1), c("div", null, p(e.$t("ApiKey.InstanceType")), 1), c("div", {
              class: "sortable-header",
              onClick: t[12] || (t[12] = e => Al("startTime"))
            }, [E(p(e.$t("ApiKey.ActivationTime")) + " ", 1), c("span", fa, [N(D(se), {
              class: $({
                active: "startTime" === hl.value && "asc" === fl.value
              })
            }, null, 8, ["class"]), N(D(oe), {
              class: $({
                active: "startTime" === hl.value && "desc" === fl.value
              })
            }, null, 8, ["class"])])]), c("div", {
              class: "sortable-header",
              onClick: t[13] || (t[13] = e => Al("expireTime"))
            }, [E(p(e.$t("ApiKey.TerminationTime")) + " ", 1), c("span", Aa, [N(D(se), {
              class: $({
                active: "expireTime" === hl.value && "asc" === fl.value
              })
            }, null, 8, ["class"]), N(D(oe), {
              class: $({
                active: "expireTime" === hl.value && "desc" === fl.value
              })
            }, null, 8, ["class"])])]), c("div", null, p(e.$t("ApiKey.Status")), 1), c("div", null, p(e.$t("ApiKey.ShareTableColumn-api")), 1), c("div", null, p(e.$t("ApiKey.tableColumn-renew")), 1)]), gl.value && gl.value.length > 0 ? (o(), M("div", ga, [(o(!0), M(j, null, H(gl.value, (a => (o(), M("div", {
              class: $(["table-item table-item-two table-item-two-selectable", {
                "row-selected": ir.value.has(a.recordId)
              }]),
              key: a.recordId ?? a.machineNo
            }, [c("div", Ia, [N(y, {
              checked: ir.value.has(a.recordId),
              onChange: e => (e => {
                if (!ar(e.status)) return;
                const t = new Set(ir.value);
                t.has(e.recordId) ? t.delete(e.recordId) : t.add(e.recordId), ir.value = t
              })(a),
              disabled: !ar(a.status)
            }, null, 8, ["checked", "onChange", "disabled"])]), c("div", null, p(a?.orderNo ?? "-"), 1), c("div", null, p(a?.machineNo ?? "-"), 1), c("div", null, p("default" === a?.instanceType ? "RTX4090-24G" : "plus" === a?.instanceType ? "RTX4090-48G" : "-"), 1), c("div", null, p(a?.startTime ? D(O)(1e3 * Number(a.startTime)).format("YYYY-MM-DD HH:mm:ss") : "-"), 1), c("div", null, p(a?.expireTime ? D(O)(1e3 * Number(a.expireTime)).format("YYYY-MM-DD HH:mm:ss") : "-"), 1), c("div", null, [0 === a.status ? (o(), M("span", Ca, [N(l, {
              placement: "top",
              title: e.$t("ApiKey.OpeningTips")
            }, {
              default: n((() => [N(D(z), {
                style: {
                  color: "#faad14",
                  "margin-right": "5px"
                }
              })])),
              _: 1
            }, 8, ["title"]), E(" " + p(e.$t("ApiKey.Opening")), 1)])) : 1 === a.status ? (o(), M("span", ba, [!0 === a.healthy ? (o(), M("span", wa, [a.queueCnt && 0 !== a.queueCnt ? (o(), M("span", Ka, [t[37] || (t[37] = c("span", {
              class: "status-dot"
            }, null, -1)), E(" " + p(e.$t("ApiKey.Busy")), 1)])) : (o(), M("span", ka, [t[36] || (t[36] = c("span", {
              class: "status-dot"
            }, null, -1)), E(" " + p(e.$t("ApiKey.Idle")), 1)]))])) : (o(), M("span", xa, [c("span", Sa, [t[38] || (t[38] = c("span", {
              class: "status-dot"
            }, null, -1)), E(" " + p(e.$t("ApiKey.Offline")), 1)])]))])) : (o(), M("span", Pa, p(2 === a?.status || 12 === a?.status ? e.$t("ApiKey.Expired") : -1 === a?.status ? e.$t("ApiKey.Failed") : -2 === a?.status ? e.$t("ApiKey.ReleaseFailed") : "-"), 1))]), c("div", Ua, [c("span", {
              class: $(["config-btn", {
                disabled: !ar(a.status)
              }]),
              onClick: t => ar(a.status) && (async e => {
                tr.value = e.recordId;
                const t = await ve({
                  type: "EXCLUSIVE",
                  recordId: e.recordId
                });
                er.value = pl.value.map((e => ({
                  key: e.key,
                  apiKeyId: e.apiKeyId,
                  selected: t.filter((t => e.apiKeyId === t.apiKeyId)).length > 0
                }))), Jl.value = !0
              })(a, e.index)
            }, p(e.$t("ApiKey.Config")), 11, Ta)]), c("div", Ma, [2 === a.status ? (o(), M("span", Na, p(e.$t("ApiKey.Expired")), 1)) : 2 !== a.status && 0 !== is(a) ? (o(), M("span", {
              key: 1,
              class: $(["renew-btn", {
                disabled: 0 === a.status || -1 === a.status
              }]),
              onClick: t => 0 !== a.status && -1 !== a.status && (async e => {
                wr.value = e;
                const t = await Hi({
                  status: [1, 12]
                });
                br.value = t.filter((t => t.productId === e.productId)).map((t => ({
                  machineNo: t.machineNo,
                  productId: t.productId,
                  recordId: t.recordId,
                  selected: t.recordId === e.recordId
                }))), Ir.value = !0
              })(a, e.index)
            }, p(e.$t("ApiKey.Renew")), 11, _a)) : _("", !0), 12 === a.status && Number(a.endInSeconds) > 0 && Number(a.endInSeconds) <= 1800 ? (o(), M("span", $a, p(qr(is(a))), 1)) : _("", !0)])], 2)))), 128))])) : (o(), M("div", Ea, [N(r, {
              image: D(Ie)
            }, null, 8, ["image"])]))])])),
            _: 1
          }, 8, ["tab"]))])),
          _: 1
        })])]))]), N(fe, {
          description: "xujing@haima.me",
          ref_key: "refApiCallModal",
          ref: bl
        }, null, 512), N(f, {
          open: rl.value,
          "onUpdate:open": t[15] || (t[15] = e => rl.value = e),
          onOk: t[16] || (t[16] = e => rl.value = !1),
          closable: !1,
          wrapClassName: "enterprise_tip_modal"
        }, {
          footer: n((() => [N(a, {
            class: "btn",
            onClick: t[14] || (t[14] = e => rl.value = !1),
            shape: "round"
          }, {
            default: n((() => [E(p(e.$t("Cancel")), 1)])),
            _: 1
          }), N(a, {
            key: "submit",
            type: "primary",
            class: "btn",
            onClick: Ol,
            shape: "round"
          }, {
            default: n((() => [E(p(e.$t("User.GoToActivate")), 1)])),
            _: 1
          })])),
          default: n((() => [c("p", Ra, [c("img", {
            src: D(te),
            alt: "",
            class: "cancel-logo"
          }, null, 8, La), E(" " + p(e.$t("ApiKey.enterpriseTipText")), 1)])])),
          _: 1
        }, 8, ["open"]), N(f, {
          open: Jl.value,
          "onUpdate:open": t[17] || (t[17] = e => Jl.value = e),
          title: e.$t("ApiKey.ConfigApiKey"),
          width: "510px",
          footer: null,
          wrapClassName: "config-api-modal"
        }, {
          default: n((() => [c("div", Da, [(o(!0), M(j, null, H(er.value, ((e, t) => (o(), M("div", {
            key: t,
            class: "api-key-item",
            onClick: a => (async (e, t) => {
              await Bi({
                apiKeyId: e.apiKeyId,
                recordId: tr.value,
                bind: !e.selected
              }), er.value[t].selected = !er.value[t].selected
            })(e, t)
          }, [c("div", Ha, [c("div", {
            class: $(["custom-checkbox", {
              checked: e.selected
            }])
          }, [e.selected ? (o(), M("div", Ba, "✓")) : _("", !0)], 2), c("span", Fa, p(e.key), 1)])], 8, ja)))), 128))])])),
          _: 1
        }, 8, ["open", "title"]), N(f, {
          open: cr.value,
          "onUpdate:open": t[19] || (t[19] = e => cr.value = e),
          title: e.$t("ApiKey.BatchConfigApiKey"),
          width: "560px",
          footer: null,
          wrapClassName: "batch-config-api-modal",
          maskClosable: !1
        }, {
          default: n((() => [c("div", Va, p(e.$t("ApiKey.BatchConfigDesc", {
            count: ir.value.size
          })), 1), c("div", Oa, [(o(!0), M(j, null, H(mr.value, ((e, t) => (o(), M("div", {
            key: t,
            class: "batch-api-key-item",
            onClick: e => (e => {
              mr.value[e].selected = !mr.value[e].selected
            })(t)
          }, [N(y, {
            checked: e.selected
          }, null, 8, ["checked"]), c("div", za, [c("span", Ga, p(e.apiKeyName || "-"), 1), c("span", Xa, p(e.key), 1)])], 8, qa)))), 128)), 0 === mr.value.length ? (o(), M("div", Ya, [N(r, {
            image: D(Ie),
            description: e.$t("ApiKey.NoApiKeyAvailable")
          }, null, 8, ["image", "description"])])) : _("", !0)]), c("div", Wa, [c("div", Qa, [N(a, {
            size: "small",
            type: "link",
            onClick: hr
          }, {
            default: n((() => [E(p(e.$t("SelectAll")), 1)])),
            _: 1
          }), N(a, {
            size: "small",
            type: "link",
            onClick: fr
          }, {
            default: n((() => [E(p(e.$t("ApiKey.DeselectAll")), 1)])),
            _: 1
          })]), c("div", Za, [N(a, {
            onClick: t[18] || (t[18] = e => cr.value = !1)
          }, {
            default: n((() => [E(p(e.$t("Cancel")), 1)])),
            _: 1
          }), N(a, {
            danger: "",
            loading: ur.value,
            disabled: 0 === yr.value.length,
            onClick: gr
          }, {
            default: n((() => [E(p(e.$t("ApiKey.UnbindFromSelected")), 1)])),
            _: 1
          }, 8, ["loading", "disabled"]), N(a, {
            type: "primary",
            loading: dr.value,
            disabled: 0 === yr.value.length,
            onClick: Ar
          }, {
            default: n((() => [E(p(e.$t("ApiKey.ApplyToSelected")), 1)])),
            _: 1
          }, 8, ["loading", "disabled"])])])])),
          _: 1
        }, 8, ["open", "title"]), N(f, {
          open: Yl.value,
          "onUpdate:open": t[20] || (t[20] = e => Yl.value = e),
          width: "480px",
          footer: null,
          closable: !0,
          wrapClassName: "reset-warning-modal",
          maskClosable: !1,
          centered: ""
        }, {
          title: n((() => [c("div", Ja, [t[39] || (t[39] = c("div", {
            class: "warning-icon"
          }, [c("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAOGSURBVGiB7ZlPaBRXHMc/v5npZqEl7KFi6M7KQBLxENGDioUIKUrx6EHBaIUIHjwoGlJQUciCh1A89KJeFLY02U0P7b2nUqFQxUJvCtZC0dQW9FCCSoyZ/fUQXXeT2dl5My9RMN/T7Mz7/fm+78z7vd9bWMPbhayEUy3j0V/aDQwifIRwnzm3Kkf/+s92LOsEtFrcisg0yKYlj56inJTDD7+xGc8qAZ0OAjS8DXzcPmL9gAz//b2tmI4tRwBoeI245AHqzjWtBAVbIa0R0Jq/F9jTcaBQIB+etxXXyiukZTw2ln4HBhKazBHqZjkycz9rbDsKbPRHSJ48QB6PCRuhMyuglaBAV3gX6EkRfpccevBLlvjZFciFY6RKHpD6pazhMymgU0Ufx/kDyKd3wrAcfvhdWvNsCrjORdolLy4MjMKOryC/Li6Di1oJUk9AagJaLW5FGWk7oLgbNo9C7zBsORvjiD5y4Ym0eaRXQJyvY59/0P3m+kO/k7fzWvskvgC2QSoCWivtA4bS2EZCKCDueBpTYwJaxkPIvHosd6zHddLvMzUzV6DfP45iHKgzxMMV44kxIqCVoIBIKqkTYp9O+kMmBmYKdC2codNuMysMVUhMQKeDAOS0cULm2KbV0kjSwckV0HCCLBXXBJK8uCUioFPFncDBTEmZwacrHEsyMJkCjmN/2ewE5UutBB03iR0J6FRxPzBoJSkTCAVyYccVL5aAlvFwHSuNRyqIHtNvS7GNUrwC/aXTK1O0kkI8vPiq35bAq5MDO833y9ks1nu1uqHtYUF7BbrCcYT0xx+PfoLHt+HZDNy5mtoNAFK/pGW8yEdRN3XS78PlLkik0VuBcjTqVC9aAY+Jdyp5AGEiqrgtI6C1DYOo7F+drIzQQ25hWWsXoYDGd1omWLcd/M8X+2MbEDmztLi1ENCa/wWwzUqwgVHY8wPsug6f1WyRyJMPW+rSEgXklI0oAPQ2bZ3WfwrdvXb8Kgeb++cGgVc37cw+wOyfb67nZ+H5v7Y851G3UReaVxq7jcqtscXjlFz3Yh3IVsxaIfXGd9BM4Im9CMDzf+BXe29kC9RpyNl4heTQoycIN1cmolXMMe/++PpH60e8oOdWPR1zXGn+s7CFgByZ+RnVk6ALq59XEugNXrgXmu9E74WmijtxnFMIQ2jKo3O7+A2kyr0Hl6XMOzq5a1jDGt5P/A8VvdoRUAFeewAAAABJRU5ErkJggg==",
            style: {
              width: "24px",
              height: "24px"
            }
          })], -1)), c("span", ei, p(e.$t("Reset")), 1)])])),
          default: n((() => [c("div", ti, [t[40] || (t[40] = c("div", {
            class: "warning-message"
          }, " 文案内容待补充，文案内容待补充，文案内容待补充，文案内容待补充。 ", -1)), c("div", ai, [N(a, {
            type: "primary",
            shape: "round",
            onClick: Ql
          }, {
            default: n((() => [E(p(e.$t("ApiKey.Reset-all")), 1)])),
            _: 1
          }), N(a, {
            shape: "round",
            type: "primary",
            onClick: Zl
          }, {
            default: n((() => [E(p(e.$t("ApiKey.Reset-api")), 1)])),
            _: 1
          })])])])),
          _: 1
        }, 8, ["open"]), N(f, {
          open: Ir.value,
          "onUpdate:open": t[24] || (t[24] = e => Ir.value = e),
          title: e.$t("ApiKey.RenewalTitle"),
          width: "600px",
          footer: null,
          wrapClassName: "renew-modal"
        }, {
          default: n((() => [c("div", ii, [c("div", li, [c("div", ri, p(e.$t("ApiKey.SelectMachine")), 1), c("div", si, [(o(!0), M(j, null, H(br.value, ((e, t) => (o(), M("div", {
            key: t,
            class: "machine-item",
            onClick: e => ((e, t) => {
              br.value[t].selected = !br.value[t].selected
            })(0, t)
          }, [c("div", ni, [c("div", {
            class: $(["custom-checkbox", {
              checked: e.selected
            }])
          }, [e.selected ? (o(), M("div", ci, "✓")) : _("", !0)], 2), c("span", pi, p(e.machineNo), 1)])], 8, oi)))), 128))])]), c("div", di, [c("div", ui, [c("div", mi, p(e.$t("Pay.Duration")), 1), c("div", yi, [c("div", vi, [c("button", {
            class: "duration-btn minus-btn",
            onClick: Kr
          }, [N(D(pe))]), c("div", hi, [G(c("input", {
            type: "number",
            "onUpdate:modelValue": t[21] || (t[21] = e => Cr.value = e),
            class: "selector-input",
            min: 1,
            onInput: t[22] || (t[22] = e => (e => {
              const t = e.target;
              let a = parseInt(t.value) || 0;
              a < 1 && (a = 1, t.value = "1"), a > 36 && (a = 36, t.value = "36"), Cr.value = a
            })(e)),
            onKeydown: Or
          }, null, 544), [
            [X, Cr.value]
          ])]), c("button", {
            class: "duration-btn plus-btn",
            onClick: kr
          }, [N(D(re))])]), c("span", fi, p(e.$t("Month")), 1)])]), c("div", Ai, [c("div", gi, p(e.$t("ApiKey.RenewMachine")), 1), c("div", Ii, p(xr.value), 1)]), c("div", Ci, [c("button", {
            class: "pay-button",
            onClick: t[23] || (t[23] = (...e) => D(Ur) && D(Ur)(...e))
          }, p(e.$t("Pay.pay")), 1)])])])])),
          _: 1
        }, 8, ["open", "title"]), N(f, {
          open: Dr.value,
          "onUpdate:open": t[29] || (t[29] = e => Dr.value = e),
          title: e.$t("Modify"),
          width: "510px",
          footer: null,
          closable: !0,
          wrapClassName: "modify-api-modal",
          maskClosable: !1,
          centered: "",
          onCancel: Fr
        }, {
          default: n((() => [c("div", bi, [c("div", wi, [c("label", ki, p(e.$t("ApiKey.ShareTableColumn-name")) + "：", 1), c("div", Ki, [N(i, {
            value: Hr.value.apiKeyName,
            "onUpdate:value": t[25] || (t[25] = e => Hr.value.apiKeyName = e),
            showCount: "",
            maxlength: 64,
            placeholder: e.$t("ApiKey.EnterApiKeyName"),
            class: "limit-input"
          }, null, 8, ["value", "placeholder"])])]), c("div", xi, [t[41] || (t[41] = c("label", {
            class: "form-label"
          }, "API Key：", -1)), c("div", Si, p(Hr.value.key), 1)]), "SHARED" === jr.value?.type ? (o(), M("div", Pi, [c("label", Ui, p(e.$t("ApiKey.ConfigureLimit")) + "：", 1), c("div", Ti, [N(A, {
            value: Hr.value.quotaLimit,
            "onUpdate:value": t[26] || (t[26] = e => Hr.value.quotaLimit = e),
            min: 0,
            max: 5e5,
            controls: !1,
            class: "limit-input"
          }, null, 8, ["value"]), c("div", Mi, "(" + p(e.$t("ApiKey.QuotaLimitTip")) + ")", 1)])])) : _("", !0), c("div", Ni, [c("label", _i, p(e.$t("ApiKey.ShareTableColumn-expiryDate")) + "：", 1), c("div", $i, [N(g, {
            value: Hr.value.expireAt,
            "onUpdate:value": t[27] || (t[27] = e => Hr.value.expireAt = e),
            format: "YYYY-MM-DD",
            class: "date-input",
            disabledDate: Br,
            onChange: zl,
            suffixIcon: ""
          }, {
            suffixIcon: n((() => t[42] || (t[42] = [c("svg", {
              width: "16",
              height: "16",
              viewBox: "0 0 16 16",
              fill: "none"
            }, [c("path", {
              d: "M12.6667 1.33334H12V0.666672C12 0.298669 11.7013 0 11.3333 0C10.9653 0 10.6667 0.298669 10.6667 0.666672V1.33334H5.33333V0.666672C5.33333 0.298669 5.03467 0 4.66667 0C4.29867 0 4 0.298669 4 0.666672V1.33334H3.33333C1.492 1.33334 0 2.82534 0 4.66667V12.6667C0 14.508 1.492 16 3.33333 16H12.6667C14.508 16 16 14.508 16 12.6667V4.66667C16 2.82534 14.508 1.33334 12.6667 1.33334ZM14.6667 12.6667C14.6667 13.7713 13.7713 14.6667 12.6667 14.6667H3.33333C2.22867 14.6667 1.33333 13.7713 1.33333 12.66667V4.66667C1.33333 3.562 2.22867 2.66667 3.33333 2.66667H4V3.33334C4 3.70134 4.29867 4 4.66667 4C5.03467 4 5.33333 3.70134 5.33333 3.33334V2.66667H10.6667V3.33334C10.6667 3.70134 10.9653 4 11.3333 4C11.7013 4 12 3.70134 12 3.33334V2.66667H12.6667C13.7713 2.66667 14.6667 3.562 14.6667 4.66667V12.6667Z",
              fill: "#9DA2A8"
            })], -1)]))),
            _: 1
          }, 8, ["value"])])]), c("div", Ei, [c("div", Ri, [N(y, {
            checked: Hr.value.isPermanentValid,
            "onUpdate:checked": t[28] || (t[28] = e => Hr.value.isPermanentValid = e),
            onChange: Gl
          }, {
            default: n((() => [E(p(e.$t("ApiKey.ForeverValid")), 1)])),
            _: 1
          }, 8, ["checked"])])]), c("div", Li, [N(a, {
            type: "primary",
            onClick: Vr,
            class: "confirm-btn"
          }, {
            default: n((() => [E(p(e.$t("Confirm")), 1)])),
            _: 1
          })])])])),
          _: 1
        }, 8, ["open", "title"]), Sr.payFlag ? (o(), s(ie, {
          key: 0,
          isPc: Sr.isPc,
          open: Sr.payFlag,
          onCloseModel: Lr,
          payCurrent: Sr.payCurrent,
          payType: Sr.payType,
          orderInfo: Sr.orderInfo,
          isAIForGoogle: ul.value,
          isExclusiveRenewal: !0,
          payChannel: Sr.payChannelArr,
          onStripePayClick: Er,
          onCreateOrderHandle: t[30] || (t[30] = e => Mr(e))
        }, null, 8, ["isPc", "open", "payCurrent", "payType", "orderInfo", "isAIForGoogle", "payChannel"])) : _("", !0), N(le, {
          open: wl.value,
          onClose: t[31] || (t[31] = e => wl.value = !1),
          onRecharge: _l
        }, null, 8, ["open"]), N(ae, {
          open: Sr.payResultFlag,
          isPc: Sr.isPc,
          onCloseModel: Rr,
          paySucMessage: Sr.orderInfo?.paySucMessage
        }, null, 8, ["open", "isPc", "paySucMessage"])])])
      }
    }
  }),
  ji = J(Di, [
    ["__scopeId", "data-v-c99110d4"]
  ]);
export {
  ji as
  default
};
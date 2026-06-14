import {
  a6 as e,
  cE as a,
  cB as s,
  p as l,
  Q as o,
  l as t,
  r as c,
  g as n,
  E as i,
  V as r,
  o as u,
  aE as p,
  h as d,
  cF as v,
  Z as m,
  K as g,
  Y as h,
  cG as y,
  e as w,
  an as f,
  a0 as I,
  aq as U,
  aK as M,
  cH as A,
  cI as $,
  cJ as b,
  cK as C,
  cL as L,
  cM as R,
  cN as S
} from "./DqA9KkXm.js";
import {
  U as k,
  _ as T
} from "./BYpRsLlY.js";
const G = {
    class: "textarea-with-count-warp"
  },
  K = {
    key: 0
  },
  _ = {
    class: "upload-img-tips-static"
  },
  x = {
    class: "upload-img-tips"
  },
  E = {
    key: 1
  },
  j = {
    class: "is-upload-img-tips"
  },
  B = {
    class: "upload-img-item"
  },
  Y = ["onClick"],
  D = ["src"],
  N = e({
    __name: "ApealModal",
    props: {
      open: Boolean,
      id: String,
      isUGC: {
        type: Boolean,
        define: !1
      }
    },
    emits: ["close"],
    setup(e, {
      emit: N
    }) {
      const {
        resourceAppealRes: P,
        resourceAnalysis: q
      } = a(), {
        storageGetCredentials: z
      } = s(), {
        proxy: F
      } = l(), {
        t: O
      } = o(), H = t(), J = e, Q = N, V = c(null);
      let W;
      const Z = c(""),
        X = c([]),
        ee = c(""),
        ae = c(!1),
        se = n({
          get: () => J.open,
          set: e => {
            e || (X.value = [], ee.value = "", Q("close"))
          }
        }),
        le = async () => {
          if (ae.value) return;
          if (!ee.value) return void M.error(O("Model.ApealReasonPlaceholder"));
          const e = {
            resourceId: J.isUGC ? "-1" : J.id,
            content: ee.value,
            objectNames: X.value.map((e => e.name))
          };
          try {
            await P(e), M.success(J.isUGC ? "已反馈" : `${O("Model.Apeal")}${H.value?" ":""}${O("Success")}`), Q("close")
          } catch (a) {
            console.error("提交申诉失败", a)
          }
        }, oe = e => "image/gif" !== e.type && e.size > 4194304 ? (M.error(O("ImageSizeLess")), T.LIST_IGNORE) : /(png|jpeg|jpg|gif|webp|bmp)$/gim.test(e.type) ? e : (M.error(O("ImageSupported")), T.LIST_IGNORE), te = e => {
          X.value = X.value.filter((a => a.uid !== e.uid))
        };
      return i((() => {
        (async () => {
          try {
            const e = await z({
              scene: "images"
            });
            e && (V.value = e, Z.value = e.bucket, W = new A({
              endpoint: $(e),
              credentials: {
                accessKeyId: e.accessKey,
                secretAccessKey: e.secretKey,
                sessionToken: e.sessionToken
              },
              forcePathStyle: "minio" === e.type,
              applyChecksum: !0,
              region: e.region,
              logger: window.console
            })), console.log("获取图片存储信息 success", e)
          } catch (e) {
            console.error("获取图片存储信息 failed", e)
          }
        })()
      })), (e, a) => {
        const s = y,
          l = k,
          o = p;
        return u(), r(o, {
          class: "apeal-upload-img-wrap",
          open: se.value,
          "onUpdate:open": a[2] || (a[2] = e => se.value = e),
          width: "552px",
          title: d(v)() ? "投诉内容" : e.$t("Model.ApealReason"),
          footer: null
        }, {
          default: m((() => [g("div", G, [h(s, {
            class: "textarea-with-count",
            value: ee.value,
            "onUpdate:value": a[0] || (a[0] = e => ee.value = e),
            placeholder: d(v)() ? "请输入投诉内容" : e.$t("Model.ApealReasonPlaceholder"),
            rows: 8,
            "show-count": "",
            maxlength: 500
          }, null, 8, ["value", "placeholder"])]), h(l, {
            disabled: X.value.length >= 3,
            fileList: X.value,
            "onUpdate:fileList": a[1] || (a[1] = e => X.value = e),
            name: "file",
            "list-type": "picture-card",
            accept: "image/*",
            customRequest: e => (async e => {
              const {
                file: a
              } = e, s = b(Date.now() + a.name + Math.random()), l = C(`${L("YYYY-MM-DD")}/${s}${R(a.name)}`);
              try {
                ae.value = !0;
                const e = new S({
                    client: W,
                    params: {
                      Bucket: Z.value,
                      Body: a,
                      Key: l,
                      ACL: "public-read",
                      Metadata: {
                        contentType: a.type,
                        contentLength: String(a.size)
                      }
                    }
                  }),
                  s = await e.done(),
                  t = X.value.filter((e => e.uid === a.uid));
                console.log("上传成功", s);
                let c = s.Location;
                c.includes("accelerate") && (c = c.replace("accelerate", V.value.region)), ae.value = !1;
                try {
                  const e = await q({
                    resourceUrl: c,
                    type: "IMAGE"
                  });
                  console.log("图片审核结果 success", e);
                  const a = new Image;
                  a.src = c, a.onload = () => {
                    t[0].name = l, t[0].percent = 100, t[0].status = "done", t[0].url = c, t[0].height = a.height, t[0].width = a.width
                  }, ae.value = !1
                } catch (o) {
                  ae.value = !1, te(a), console.error("图片审核结果 failed", o)
                }
              } catch (t) {
                ae.value = !1, te(a), M.error(O("UploadFailed")), console.error("上传失败,终止上传", t, Z.value)
              }
            })(e),
            beforeUpload: oe,
            showUploadList: {
              showPreviewIcon: !1,
              showRemoveIcon: !0,
              showDownloadIcon: !1
            },
            supportServerRender: !0
          }, {
            itemRender: m((({
              file: e,
              actions: a
            }) => [g("div", B, [g("span", {
              class: "removeIcon",
              onClick: a.remove
            }, null, 8, Y), g("img", {
              src: e.thumbUrl,
              alt: ""
            }, null, 8, D)])])),
            default: m((() => [0 === X.value.length ? (u(), w("div", K, [g("div", _, [f(I(e.$t("Model.ApealUploadImgTipsStatic")) + " ", 1), g("span", null, I(e.$t("Model.ApealUploadImgTipsUpload")), 1)]), g("div", x, I(e.$t("Model.ApealUploadImgTips")), 1)])) : (u(), w("div", E, [g("div", j, I(e.$t("Model.ApealUploadImgTipsText", {
              uploadCount: X.value.length,
              canUploadCount: 3 - X.value.length
            })), 1)]))])),
            _: 1
          }, 8, ["disabled", "fileList", "customRequest"]), g("div", {
            class: U((ae.value ? "loading" : "") + " apeal-submit-btn"),
            onClick: le
          }, I(e.$t("Submit")), 3)])),
          _: 1
        }, 8, ["open", "title"])
      }
    }
  });
export {
  N as _
};
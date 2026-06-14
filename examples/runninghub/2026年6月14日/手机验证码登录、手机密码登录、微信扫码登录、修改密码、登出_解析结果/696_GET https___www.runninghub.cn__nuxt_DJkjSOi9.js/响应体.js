import {
  a6 as e,
  b4 as a,
  au as l,
  T as t,
  r as s,
  g as r,
  Q as o,
  l as i,
  b5 as u,
  j as n,
  E as c,
  e as d,
  o as p,
  K as v,
  Y as m,
  V as f,
  h,
  Z as y,
  $ as I,
  X as g,
  a0 as A,
  a1 as D,
  an as O,
  c_ as E,
  aF as M,
  a3 as C,
  c3 as w,
  ao as k,
  aE as U,
  aK as L,
  cJ as b,
  cK as j,
  cL as _,
  cM as V,
  M as S,
  dh as R,
  O as $
} from "./DqA9KkXm.js";
import {
  I as x
} from "./BtDhUzmO.js";
import "./D6GBjViu.js";
import "./C1fV7jLR.js"; /* empty css        */ /* empty css        */
import {
  u as G
} from "./BLFelhJw.js";
import {
  P as N
} from "./Bfvjvy4P.js";
import {
  _ as W
} from "./D6uxq2d4.js";
import {
  U as P,
  _ as T
} from "./BYpRsLlY.js";
import "./D_9qqm-R.js";
import "./7bobmYlj.js";
import "./APaPEUw_.js";
import "./WjHo6wh-.js";
import "./DgKzc9IL.js";
import "./CwWrsgyK.js";
import "./BNM_APa3.js";
const z = "" + new URL("ai-icon-video.D6UZTmqq.png", import.meta.url).href,
  F = "" + new URL("ai-icon-sound.B-6nHjbD.png", import.meta.url).href,
  J = {
    class: "upload-cover-wrap-container"
  },
  Y = {
    key: 0,
    class: "upload-progress-container"
  },
  q = {
    class: "upload-content-container"
  },
  K = {
    key: 0,
    class: "d-flex align-items-center justify-content-center h-100"
  },
  B = {
    class: "upload-content"
  },
  Q = {
    class: "plus-icon"
  },
  X = ["src"],
  Z = {
    class: "main-text"
  },
  H = {
    class: "desc-text"
  },
  ee = {
    key: 0,
    class: "item-upload"
  },
  ae = {
    class: "animate__animated animate__fadeIn animate__faster tool-container"
  },
  le = ["onClick"],
  te = ["onClick"],
  se = {
    class: "item-upload-img"
  },
  re = {
    key: 0,
    class: "image-loading"
  },
  oe = ["src"],
  ie = ["src"],
  ue = ["src"],
  ne = {
    class: "no-login"
  },
  ce = {
    key: 0,
    class: "item-upload-img"
  },
  de = {
    key: 0,
    class: "image-loading"
  },
  pe = ["src"],
  ve = ["src"],
  me = ["src"],
  fe = {
    key: 1,
    class: "upload-content"
  },
  he = {
    class: "plus-icon"
  },
  ye = ["src"],
  Ie = {
    class: "main-text"
  },
  ge = {
    class: "desc-text"
  },
  Ae = {
    class: "url-input-container"
  },
  De = ["src"],
  Oe = ["src"],
  Ee = ["src"],
  Me = $(e({
    name: "ApiUpload",
    __name: "ApiUpload",
    props: a({
      childItem: {
        default: () => ({})
      }
    }, {
      modelValue: {},
      modelModifiers: {}
    }),
    emits: a(["refreshList"], ["update:modelValue"]),
    setup(e, {
      emit: a
    }) {
      G();
      const {
        getImage: $,
        uploadFileProgressApi: Me
      } = l(), {
        dataLoginUserInfo: Ce,
        onShowLoginRegisterModal: we
      } = t("user");
      s(!1), s(null);
      const ke = s(!1),
        Ue = s(""),
        Le = s("IMAGE"),
        be = s(null),
        je = s({
          status: "init",
          percent: 0
        }),
        _e = s(!1),
        Ve = s(!1),
        Se = s(0),
        Re = r((() => _e.value && Ve.value)),
        $e = s(null),
        {
          t: xe
        } = o(),
        Ge = i(),
        Ne = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp", ".avif", ".heic", ".heif", ".tif", ".tiff"],
        We = [".mp4", ".webm", ".mov", ".avi", ".mkv", ".flv", ".wmv"],
        Pe = [".mp3", ".wav", ".ogg", ".m4a", ".aac", ".flac", ".wma"],
        Te = [...Ne, ...We, ...Pe],
        ze = e => e?.toUpperCase() || "",
        Fe = e => {
          if (!e) return "";
          const a = e.split("?")[1]?.split("#")[0] || "",
            l = a && new URLSearchParams(a).get("filename") || "" || e.split("?")[0]?.split("#")[0] || "",
            t = l.lastIndexOf(".");
          return t >= 0 ? l.substring(t).toLowerCase() : ""
        },
        Je = new Set([".heic", ".heif", ".tif", ".tiff"]),
        Ye = e => {
          if (!e) return "";
          if (!Je.has(Fe(e))) return e;
          if (!e.includes("/view") || e.includes("preview=")) return e;
          const a = e.includes("?") ? "&" : "?";
          return `${e}${a}preview=jpeg;90`
        },
        qe = e => {
          const a = ze(ta.childItem?.type);
          if ("VIDEO" === a || "AUDIO" === a || "IMAGE" === a) return a;
          const l = Fe(e);
          return We.includes(l) ? "VIDEO" : Pe.includes(l) ? "AUDIO" : "IMAGE"
        },
        Ke = () => {
          ke.value = !1, Ue.value = ""
        },
        Be = e => {
          if (!e) return "";
          const a = ze(e);
          if (Ge.value) return "COMMONMEDIA" === a ? "Media" : e.charAt(0).toUpperCase() + e.slice(1).toLowerCase();
          return {
            IMAGE: "图片",
            VIDEO: "视频",
            AUDIO: "音频",
            COMMONMEDIA: "媒体"
          } [a] || e
        };

      function Qe(e) {
        e.preventDefault();
        const a = e.dataTransfer;
        Ia(a)
      }
      const Xe = () => {
          _e.value = !0
        },
        Ze = () => {
          Ve.value = !0
        },
        He = () => {
          _e.value = !1, Ve.value = !1
        },
        ea = e => {
          ia.value ? Aa(ia.value) && (oa.value = ia.value) : oa.value = ""
        },
        aa = e => {
          let a = [];
          switch (ze(e)) {
            case "IMAGE":
            default:
              a = ["JPG", "PNG"];
              break;
            case "VIDEO":
              a = ["MP4", "WEBM", "MOV", "AVI", "MKV", "FLV", "WMV"];
              break;
            case "AUDIO":
              a = ["MP3", "WAV", "OGG", "M4A", "AAC", "FLAC", "WMA"];
              break;
            case "COMMONMEDIA":
              a = Te.map((e => e.replace(/^\./, "").toUpperCase()))
          }
          return JSON.stringify(a)
        },
        la = e => {
          if (!e) {
            e = aa(ta.childItem?.type)
          }
          try {
            let a = [];
            if ("string" == typeof e) try {
              const l = JSON.parse(e);
              a = Array.isArray(l) ? l : [e]
            } catch {
              a = e.split(",").map((e => e.trim()))
            } else Array.isArray(e) && (a = e);
            const l = a.map((e => `.${e.toLowerCase().replace(/^\./,"")}`)),
              t = l.some((e => ".jpg" === e)),
              s = l.some((e => ".jpeg" === e));
            t && !s ? l.push(".jpeg") : s && !t && l.push(".jpg");
            const r = l.some((e => ".tif" === e)),
              o = l.some((e => ".tiff" === e));
            return r && !o ? l.push(".tiff") : o && !r && l.push(".tif"), l
          } catch (a) {
            return console.error("获取允许的扩展名失败:", a), (e => {
              switch (ze(e)) {
                case "IMAGE":
                default:
                  return Ne;
                case "VIDEO":
                  return We;
                case "AUDIO":
                  return Pe;
                case "COMMONMEDIA":
                  return Te
              }
            })(ta.childItem?.type)
          }
        },
        ta = e,
        sa = r((() => "COMMONMEDIA" === ze(ta.childItem?.type))),
        ra = s(null);
      s(null);
      const oa = u(e, "modelValue"),
        ia = s(""),
        ua = e => !!e && (!e.startsWith("http://") && !e.startsWith("https://")),
        na = (e, a = !1) => e ? e.startsWith("http://") || e.startsWith("https://") ? e : (ta.childItem, $(e, a)) : "",
        ca = r((() => {
          const e = ta.childItem?.accept || aa(ta.childItem?.type);
          try {
            const a = JSON.parse(e);
            return Array.isArray(a) ? a.join("/") : e
          } catch {
            return e
          }
        })),
        da = () => ta.childItem?.maxSize || (ta.childItem, 10),
        pa = r((() => {
          const e = () => ua(oa.value) ? na(oa.value, !0) : oa.value;
          return oa.value ? [{
            uid: e(),
            name: oa.value,
            status: "done",
            url: e(),
            thumbUrl: e()
          }] : []
        })),
        va = e => {
          const a = la(ta.childItem?.accept),
            l = e.name.toLowerCase(),
            t = l.lastIndexOf("."),
            s = t > 0 ? l.substring(t) : "";
          if (a.length > 0 && !a.includes(s)) return L.error(xe("ImageSupported") || "不支持的文件类型"), T.LIST_IGNORE;
          const r = da(),
            o = 1024 * r * 1024;
          return e.size > o ? (L.error(xe("ImageSizeLessTip", {
            size: String(r)
          }) || `文件大小不能超过 ${r}MB`), T.LIST_IGNORE) : (Se.value = e.size / 1024 / 1024, e)
        },
        ma = () => {
          const e = ra.value?.querySelectorAll(".ant-upload-list-item-container");
          e.forEach(((e, a) => {
            e.setAttribute("draggable", "true"), e.setAttribute("data-index", String(a))
          }))
        },
        fa = () => {},
        ha = e => {
          e.stopPropagation(), $e.value && ($e.value.abort(), $e.value = null, je.value = {
            status: "init",
            percent: 0
          }, L.info(xe("UploadCancelled") || "上传已取消"))
        },
        ya = e => {
          ta.disabled || ("uploading" === je.value.status && $e.value && ($e.value.abort(), $e.value = null), He(), oa.value = "", ia.value = "", ma())
        },
        Ia = async e => {
          const {
            file: a,
            onSuccess: l,
            onError: t
          } = e;
          He();
          const s = b(Date.now() + a.name + Math.random());
          j(`${_("YYYY-MM-DD")}/${s}${V(a.name)}`);
          const r = new AbortController;
          $e.value = r;
          try {
            je.value.status = "uploading", je.value.percent = 0;
            const e = await Me(a, (e => {
              je.value.percent = 100 * e.progress
            }), r.signal);
            je.value.status = "done";
            const s = e.data;
            let i = "";
            i = s.subfolder ? s.subfolder + "/" + s.name : s.name, oa.value = na(i, !0), ga();
            try {
              l && l(s, a), S(1, {
                code: "MODEL_CREATE_ImageUpload",
                eventId: "MODEL_CREATE_ImageUpload",
                desc: "图片上传（图生图/图生视频）",
                FileCount: 1,
                FileSize: Se.value,
                type: R[ta?.typeCode]
              })
            } catch (o) {
              ya(), t && t(o)
            }
          } catch (i) {
            if ("AbortError" === i?.name || "CanceledError" === i?.name || "ERR_CANCELED" === i?.code) return void console.log("上传被取消");
            console.error("上传失败", i), ya(), je.value.status = "error", t && t(i)
          } finally {
            $e.value === r && ($e.value = null)
          }
        }, ga = () => {
          oa.value ? ia.value = oa.value : ia.value = ""
        }, Aa = e => {
          if (!e || "" === e.trim()) return !1;
          if (!e.startsWith("http://") && !e.startsWith("https://")) return !1;
          try {
            return new URL(e), !0
          } catch {
            return !1
          }
        };
      return n((() => oa.value), ((e, a) => {
        ga()
      }), {
        immediate: !1
      }), c((() => {
        oa.value && ua(oa.value) && (oa.value = na(oa.value, !0)), ga()
      })), (e, a) => {
        const l = W,
          t = P,
          s = k,
          r = U;
        return p(), d("div", J, [v("div", {
          class: "upload-cover-wrap",
          ref_key: "uploadCoverWrapDom",
          ref: ra,
          onClick: g(fa, ["stop"])
        }, [h(Ce).userId ? (p(), f(t, {
          key: 0,
          ref_key: "uploadDraggerRef",
          ref: be,
          fileList: pa.value,
          "onUpdate:fileList": a[0] || (a[0] = e => pa.value = e),
          "list-type": "picture-card",
          accept: (o = ta.childItem?.accept, la(o).join(",")),
          disabled: ta.childItem?.disabled,
          multiple: !1,
          maxCount: 1,
          customRequest: e => Ia(e),
          onMousedown: ma,
          onRemove: ya,
          beforeUpload: va,
          showUploadList: !!pa.value[0]?.url && {
            showPreviewIcon: !1,
            showRemoveIcon: !0,
            showDownloadIcon: !1
          },
          onDrop: Qe
        }, {
          itemRender: y((({
            file: e
          }) => [pa.value[0]?.url ? (p(), d("div", ee, [v("div", ae, [a[4] || (a[4] = v("div", {
            class: "tool-item upload-tool"
          }, null, -1)), a[5] || (a[5] = v("div", {
            class: "tool-line"
          }, null, -1)), v("div", {
            class: "tool-item preview-tool",
            onClick: g((() => {
              var a;
              (a = e.url) && (Ue.value = a, Le.value = qe(a), ke.value = !0)
            }), ["stop"])
          }, ["IMAGE" !== qe(e.url) ? (p(), f(h(N), {
            key: 0
          })) : (p(), f(h(E), {
            key: 1
          }))], 8, le), a[6] || (a[6] = v("div", {
            class: "tool-line"
          }, null, -1)), v("div", {
            onClick: g((() => ya()), ["stop"]),
            class: "tool-item"
          }, null, 8, te)]), v("div", se, [Re.value ? I("", !0) : (p(), d("div", re, a[7] || (a[7] = [v("div", {
            class: "loader"
          }, null, -1)]))), "VIDEO" !== qe(e.url) ? M((p(), d("img", {
            key: 1,
            class: "history-medium",
            src: "AUDIO" === qe(e.url) ? h(F) : Ye(e.url),
            alt: "",
            onLoad: Xe,
            style: C({
              opacity: Re.value ? 1 : 0
            })
          }, null, 44, oe)), [
            [w, Re.value]
          ]) : I("", !0), "VIDEO" === qe(e.url) ? M((p(), d("video", {
            key: 2,
            onLoadeddata: Xe,
            onCanplay: Xe,
            onCanplaythrough: Xe,
            class: "history-medium video",
            preload: "metadata"
          }, [v("source", {
            src: e.url,
            type: "video/mp4"
          }, null, 8, ie)], 544)), [
            [w, Re.value]
          ]) : I("", !0), M(v("img", {
            class: "history-medium-mask",
            src: "VIDEO" === qe(e.url) ? h(z) : "AUDIO" === qe(e.url) ? h(F) : Ye(e.url),
            alt: "",
            onLoad: Ze,
            style: C({
              opacity: Re.value ? 1 : 0
            })
          }, null, 44, ue), [
            [w, Re.value]
          ])])])) : I("", !0)])),
          default: y((() => ["uploading" === je.value.status ? (p(), d("div", Y, ["uploading" === je.value.status ? (p(), f(l, {
            key: 0,
            class: "rh-progress upload-progress",
            type: "circle",
            size: 60,
            percent: je.value.percent,
            format: e => `${e.toFixed(0)} %`
          }, null, 8, ["percent", "format"])) : I("", !0), v("div", {
            class: "cancel-upload-btn",
            onClick: g(ha, ["stop"])
          })])) : I("", !0), v("div", q, [(pa.value?.length ?? 0) < 1 && "uploading" !== je.value.status ? (p(), d("div", K, [v("div", B, [v("div", Q, [v("img", {
            src: h(x),
            alt: ""
          }, null, 8, X)]), v("div", Z, A(e.$t("ApiDetail.UploadType", {
            type: Be(ta.childItem?.type)
          })), 1), v("div", H, [sa.value ? (p(), d(D, {
            key: 0
          }, [O(A(e.$t("ApiDetail.UploadCommonMediaDesc")), 1)], 64)) : (p(), d(D, {
            key: 1
          }, [O(A(e.$t("ApiDetail.UploadFileDesc", {
            accept: ca.value,
            maxSize: da()
          })), 1)], 64))])])])) : I("", !0)])])),
          _: 1
        }, 8, ["fileList", "accept", "disabled", "customRequest", "showUploadList"])) : (p(), d("div", {
          key: 1,
          onClick: a[1] || (a[1] = g((() => h(we)()), ["stop"]))
        }, [v("div", ne, [pa.value[0]?.url ? (p(), d("div", ce, [Re.value ? I("", !0) : (p(), d("div", de, a[8] || (a[8] = [v("div", {
          class: "loader"
        }, null, -1)]))), "VIDEO" !== qe(pa.value[0]?.url) ? M((p(), d("img", {
          key: 1,
          class: "history-medium",
          src: "AUDIO" === qe(pa.value[0]?.url) ? h(F) : Ye(pa.value[0]?.url),
          alt: "",
          onLoad: Xe,
          style: C({
            opacity: Re.value ? 1 : 0
          })
        }, null, 44, pe)), [
          [w, Re.value]
        ]) : I("", !0), "VIDEO" === qe(pa.value[0]?.url) ? M((p(), d("video", {
          key: 2,
          onLoadeddata: Xe,
          onCanplay: Xe,
          onCanplaythrough: Xe,
          class: "history-medium video",
          preload: "metadata"
        }, [v("source", {
          src: pa.value[0]?.url,
          type: "video/mp4"
        }, null, 8, ve)], 544)), [
          [w, Re.value]
        ]) : I("", !0), M(v("img", {
          class: "history-medium-mask",
          src: "VIDEO" === qe(pa.value[0]?.url) ? h(z) : "AUDIO" === qe(pa.value[0]?.url) ? h(F) : Ye(pa.value[0]?.url),
          alt: "",
          onLoad: Ze,
          style: C({
            opacity: Re.value ? 1 : 0
          })
        }, null, 44, me), [
          [w, Re.value]
        ])])) : (p(), d("div", fe, [v("div", he, [v("img", {
          src: h(x),
          alt: ""
        }, null, 8, ye)]), v("div", Ie, A(e.$t("QuickCreate.UploadImage")), 1), v("div", ge, A(e.$t("QuickCreate.UploadImageDesc")), 1)]))])]))], 512), v("div", Ae, [m(s, {
          class: "url-input",
          value: ia.value,
          "onUpdate:value": a[2] || (a[2] = e => ia.value = e),
          placeholder: e.$t("ApiDetail.OrEnterUrl"),
          disabled: ta.childItem?.disabled,
          "allow-clear": "",
          onChange: ea
        }, null, 8, ["value", "placeholder", "disabled"])]), m(r, {
          open: ke.value,
          "onUpdate:open": a[3] || (a[3] = e => ke.value = e),
          footer: null,
          centered: "",
          width: 800,
          class: "upload-preview-modal",
          destroyOnClose: !0,
          afterClose: Ke
        }, {
          default: y((() => ["IMAGE" === Le.value && Ue.value ? (p(), d("img", {
            key: 0,
            class: "upload-preview-media",
            src: Ye(Ue.value),
            alt: ""
          }, null, 8, De)) : "VIDEO" === Le.value && Ue.value ? (p(), d("video", {
            key: 1,
            class: "upload-preview-media",
            src: Ue.value,
            controls: "",
            autoplay: ""
          }, null, 8, Oe)) : "AUDIO" === Le.value && Ue.value ? (p(), d("audio", {
            key: 2,
            class: "upload-preview-audio",
            src: Ue.value,
            controls: "",
            autoplay: ""
          }, null, 8, Ee)) : I("", !0)])),
          _: 1
        }, 8, ["open"])]);
        var o
      }
    }
  }), [
    ["__scopeId", "data-v-d2f6d23c"]
  ]);
export {
  Me as
  default
};
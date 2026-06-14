import {
  H as t,
  R as e
} from "./DqA9KkXm.js";
const o = t => {
    const e = document.createElement("textarea");
    e.value = t, e.style.position = "fixed", e.style.opacity = "0", document.body.appendChild(e), e.select();
    const o = document.execCommand("copy");
    return document.body.removeChild(e), o
  },
  r = async t => {
    if (navigator.clipboard?.writeText) try {
      return await navigator.clipboard.writeText(t), !0
    } catch {
      return o(t)
    }
    return o(t)
  }, a = async (t, o, a) => {
    const s = JSON.parse(localStorage.getItem("userInfo"))?.inviteCode || "",
      n = window.location.href + `/?inviteCode=${s}`;
    try {
      if (!(await r(o || n))) throw new Error("Failed to copy shared content");
      e.success(a || t("Workflow.ShareSuccess"))
    } catch (i) {
      console.error("复制到剪切板失败:", i)
    }
  }, s = t => void 0 === t ? "0" : t >= 1e4 ? (t / 1e4).toFixed(1) + "w" : t >= 1e3 ? (t / 1e3).toFixed(1) + "k" : t.toString(), n = t => {
    let e = "";
    const o = "abcdefghijklmnopqrstuvwxyz0123456789";
    for (let r = 0; r < t; r++) e += o.charAt(Math.floor(36 * Math.random()));
    return e
  }, i = () => -1 !== window.navigator.userAgent.toLowerCase().indexOf("micromessenger"), u = () => {
    const t = window.navigator.userAgent.toLowerCase();
    return /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(t)
  }, p = t => "glb" === t?.outputType?.toLowerCase() || "obj" === t?.outputType?.toLowerCase() || "gltf" === t?.outputType?.toLowerCase() || "stl" === t?.outputType?.toLowerCase(), c = t => {
    const e = t?.outputType?.toLowerCase();
    return "txt" === e || "text" === e
  }, l = t => "flac" === t?.outputType?.toLowerCase() || "mp3" === t?.outputType?.toLowerCase() || "opus" === t?.outputType?.toLowerCase() || "wav" === t?.outputType?.toLowerCase(), y = t => "mp4" === t?.outputType?.toLowerCase() || "webm" === t?.outputType?.toLowerCase() || "mov" === t?.outputType?.toLowerCase(), w = t => "png" === t?.outputType?.toLowerCase() || "jpg" === t?.outputType?.toLowerCase() || "jpeg" === t?.outputType?.toLowerCase() || "bmp" === t?.outputType?.toLowerCase() || "gif" === t?.outputType?.toLowerCase() || "webp" === t?.outputType?.toLowerCase(), g = e => m(e) === t.DEFAULT, d = t => {
    if (!t) return !1;
    const e = "FAILED" === t.taskStatus,
      o = "SUCCESS" !== t.taskStatus && "BUILD_ERROR" === t.errorType,
      r = "SUCCESS" !== t.taskStatus && "TIME_OUT" === t.errorType,
      a = "SUCCESS" === t.taskStatus && null === t.expireTime;
    return e || o || r || a
  }, m = e => (t => {
    const e = t?.outputType?.toLowerCase();
    return "glb" === e || "gltf" === e || "obj" === e || "spz" === e
  })(e) ? t.MODEL_3D : p(e) ? t.MODEL : c(e) ? t.TEXT : l(e) ? t.AUDIO : y(e) ? t.VIDEO : w(e) ? t.IMAGE : t.DEFAULT, f = t => {
    const e = new Date(t);
    return `${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`
  }, C = {
    getType: t => Object.prototype.toString.call(t).slice(8, -1).toLowerCase(),
    isObject(t) {
      return "object" === this.getType(t)
    },
    isArray: t => Array.isArray(t),
    isFunction: t => "function" == typeof t,
    isString: t => "string" == typeof t,
    isNumber: t => "number" == typeof t && !isNaN(t),
    isBoolean: t => "boolean" == typeof t,
    isNull: t => null === t,
    isUndefined: t => void 0 === t,
    isEmpty(t) {
      return this.isArray(t) ? 0 === t.length : this.isObject(t) ? 0 === Object.keys(t).length : !t
    }
  }, T = async (t, o) => {
    try {
      if (!(await r(t))) throw new Error("Failed to copy text");
      return o && e.success(o), !0
    } catch (a) {
      return console.error("复制到剪切板失败:", a), !1
    }
  }, L = t => {
    if (!t || "string" != typeof t) return null;
    const e = t.toLowerCase() || "";
    if (["jpg", "jpeg", "png", "webp", "gif", "bmp", "avif", "svg", "ico", "tiff", "tif"].includes(e)) return "image";
    if (["mp4", "webm", "mov", "avi", "mkv", "flv", "wmv", "m4v", "3gp", "ogv", "ts", "mpeg", "mpg"].includes(e)) return "video";
    return ["mp3", "wav", "ogg", "m4a", "aac", "flac", "wma", "opus", "amr", "aiff", "au"].includes(e) ? "audio" : null
  }, b = /^[a-zA-Z0-9]([a-zA-Z0-9._%+-]*[a-zA-Z0-9])?@[a-zA-Z0-9]([a-zA-Z0-9.-]*[a-zA-Z0-9])?(\.[a-zA-Z]{2,})+$/, v = t => {
    if (!t || "string" != typeof t) return !1;
    const e = t.trim();
    return !e.includes("..") && b.test(e)
  };
export {
  C as T, w as a, i as b, u as c, T as d, y as e, s as f, L as g, a as h, d as i, l as j, c as k, p as l, g as m, v as n, m as o, f as p, n as r
};
import "./DqA9KkXm.js";
import {
  i as e,
  a as i,
  b as a
} from "./BHR9MdH0.js";
const t = e => {
    const i = String(e ?? "").trim().toLowerCase();
    if (i) return "video" === i || "video_url" === i || "mp4" === i || "mov" === i || "webm" === i || "mkv" === i || "m4v" === i || "avi" === i || "video/mp4" === i || i.startsWith("video/") ? "video" : "audio" === i || "audio_url" === i || "mp3" === i || "wav" === i || "aac" === i || "m4a" === i || "ogg" === i || "flac" === i || "wma" === i || "audio/mpeg" === i || "audio/mp3" === i || i.startsWith("audio/") ? "audio" : "image" === i || "image_url" === i || "img" === i || "jpg" === i || "jpeg" === i || "png" === i || "gif" === i || "webp" === i || "image/jpeg" === i || "image/png" === i || i.startsWith("image/") ? "image" : void 0
  },
  m = t => e(t) ? "video" : i(t) ? "audio" : (a(t), "image"),
  o = (e, i) => {
    if (i) return i;
    const a = String(e || "").split(/[?#]/)[0].toLowerCase();
    return /\.(mp4|mov|webm|mkv|m4v|mpeg|mpg|avi|wmv|flv)$/i.test(a) ? "video" : /\.(mp3|wav|aac|m4a|ogg|flac|wma)$/i.test(a) ? "audio" : "image"
  },
  r = e => {
    if (!e || "object" != typeof e) return;
    const i = t(e.kind) ?? t(e.mediaType) ?? t(e.resultType) ?? t(e.outputType) ?? t(e.outputTypeRaw) ?? t(e.type) ?? t(e.fileType) ?? t(e.mimeType) ?? t(e.contentType) ?? t(e.assetType);
    if (i) return i;
    const a = String(e.url ?? e.fileUrl ?? "").trim();
    return a ? o(a) : void 0
  };
export {
  r as a, m as f, o as i
};
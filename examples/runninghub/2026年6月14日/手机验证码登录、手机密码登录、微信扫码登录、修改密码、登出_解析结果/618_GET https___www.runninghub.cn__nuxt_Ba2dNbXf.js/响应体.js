const a = (a, e) => Boolean(a && e),
  e = (a, e, o) => `${((a,e)=>"video"===a?e?"Video":"视频":"audio"===a?e?"Audio":"音频":e?"Image":"图片")(a,o)} ${e}`,
  o = (a, e) => e ? `Image ${a}` : `图片 ${a}`,
  $ = (a, e) => e ? `Image ${a}` : `图片${a}`,
  s = (a, e) => e ? `Ref ${a}` : `参考图${a}`;
export {
  s as a, e as b, $ as c, o as f, a as s
};
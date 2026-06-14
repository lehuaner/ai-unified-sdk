import {
  bQ as t,
  bR as e,
  ad as n,
  bU as r,
  Y as o,
  bP as i,
  cy as s,
  cx as l,
  a6 as a,
  g as u,
  s as c,
  w as h,
  j as d,
  af as g,
  a1 as f,
  bW as m,
  cr as A,
  a9 as C,
  fT as p,
  r as E,
  ap as M
} from "./DqA9KkXm.js";
import {
  S as w
} from "./D2thPz91.js";
const v = t("QRCode", (t => (t => {
  const {
    componentCls: e
  } = t;
  return {
    [e]: n(n({}, r(t)), {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: t.paddingSM,
      backgroundColor: t.colorWhite,
      borderRadius: t.borderRadiusLG,
      border: `${t.lineWidth}px ${t.lineType} ${t.colorSplit}`,
      position: "relative",
      width: "100%",
      height: "100%",
      overflow: "hidden",
      [`& > ${e}-mask`]: {
        position: "absolute",
        insetBlockStart: 0,
        insetInlineStart: 0,
        zIndex: 10,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        height: "100%",
        color: t.colorText,
        lineHeight: t.lineHeight,
        background: t.QRCodeMaskBackgroundColor,
        textAlign: "center",
        [`& > ${e}-expired , & > ${e}-scanned`]: {
          color: t.QRCodeTextColor
        }
      },
      "&-icon": {
        marginBlockEnd: t.marginXS,
        fontSize: t.controlHeight
      }
    }),
    [`${e}-borderless`]: {
      borderColor: "transparent"
    }
  }
})(e(t, {
  QRCodeTextColor: "rgba(0, 0, 0, 0.88)",
  QRCodeMaskBackgroundColor: "rgba(255, 255, 255, 0.96)"
}))));
var R = {
  icon: {
    tag: "svg",
    attrs: {
      viewBox: "64 64 896 896",
      focusable: "false"
    },
    children: [{
      tag: "path",
      attrs: {
        d: "M909.1 209.3l-56.4 44.1C775.8 155.1 656.2 92 521.9 92 290 92 102.3 279.5 102 511.5 101.7 743.7 289.8 932 521.9 932c181.3 0 335.8-115 394.6-276.1 1.5-4.2-.7-8.9-4.9-10.3l-56.7-19.5a8 8 0 00-10.1 4.8c-1.8 5-3.8 10-5.9 14.9-17.3 41-42.1 77.8-73.7 109.4A344.77 344.77 0 01655.9 829c-42.3 17.9-87.4 27-133.8 27-46.5 0-91.5-9.1-133.8-27A341.5 341.5 0 01279 755.2a342.16 342.16 0 01-73.7-109.4c-17.9-42.4-27-87.4-27-133.9s9.1-91.5 27-133.9c17.3-41 42.1-77.8 73.7-109.4 31.6-31.6 68.4-56.4 109.3-73.8 42.3-17.9 87.4-27 133.8-27 46.5 0 91.5 9.1 133.8 27a341.5 341.5 0 01109.3 73.8c9.9 9.9 19.2 20.4 27.8 31.4l-60.2 47a8 8 0 003 14.1l175.6 43c5 1.2 9.9-2.6 9.9-7.7l.8-180.9c-.1-6.6-7.8-10.3-13-6.2z"
      }
    }]
  },
  name: "reload",
  theme: "outlined"
};

function S(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = null != arguments[e] ? Object(arguments[e]) : {},
      r = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(n).filter((function(t) {
      return Object.getOwnPropertyDescriptor(n, t).enumerable
    })))), r.forEach((function(e) {
      N(t, e, n[e])
    }))
  }
  return t
}

function N(t, e, n) {
  return e in t ? Object.defineProperty(t, e, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = n, t
}
var x = function(t, e) {
  var n = S({}, t, e.attrs);
  return o(i, S({}, n, {
    icon: R
  }), null)
};
x.displayName = "ReloadOutlined", x.inheritAttrs = !1;
const I = () => ({
  size: {
    type: Number,
    default: 160
  },
  value: {
    type: String,
    required: !0
  },
  type: s("canvas"),
  color: String,
  bgColor: String,
  includeMargin: Boolean,
  imageSettings: l()
});
/**
 * @license QR Code generator library (TypeScript)
 * Copyright (c) Project Nayuki.
 * SPDX-License-Identifier: MIT
 */
var b;
! function(t) {
  class e {
    static encodeText(n, r) {
      const o = t.QrSegment.makeSegments(n);
      return e.encodeSegments(o, r)
    }
    static encodeBinary(n, r) {
      const o = t.QrSegment.makeBytes(n);
      return e.encodeSegments([o], r)
    }
    static encodeSegments(t, r) {
      let s, l, a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
        u = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
        c = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
        h = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
      if (!(e.MIN_VERSION <= a && a <= u && u <= e.MAX_VERSION) || c < -1 || c > 7) throw new RangeError("Invalid value");
      for (s = a;; s++) {
        const n = 8 * e.getNumDataCodewords(s, r),
          o = i.getTotalBits(t, s);
        if (o <= n) {
          l = o;
          break
        }
        if (s >= u) throw new RangeError("Data too long")
      }
      for (const n of [e.Ecc.MEDIUM, e.Ecc.QUARTILE, e.Ecc.HIGH]) h && l <= 8 * e.getNumDataCodewords(s, n) && (r = n);
      const d = [];
      for (const e of t) {
        n(e.mode.modeBits, 4, d), n(e.numChars, e.mode.numCharCountBits(s), d);
        for (const t of e.getData()) d.push(t)
      }
      o(d.length == l);
      const g = 8 * e.getNumDataCodewords(s, r);
      o(d.length <= g), n(0, Math.min(4, g - d.length), d), n(0, (8 - d.length % 8) % 8, d), o(d.length % 8 == 0);
      for (let e = 236; d.length < g; e ^= 253) n(e, 8, d);
      const f = [];
      for (; 8 * f.length < d.length;) f.push(0);
      return d.forEach(((t, e) => f[e >>> 3] |= t << 7 - (7 & e))), new e(s, r, f, c)
    }
    constructor(t, n, r, i) {
      if (this.version = t, this.errorCorrectionLevel = n, this.modules = [], this.isFunction = [], t < e.MIN_VERSION || t > e.MAX_VERSION) throw new RangeError("Version value out of range");
      if (i < -1 || i > 7) throw new RangeError("Mask value out of range");
      this.size = 4 * t + 17;
      const s = [];
      for (let e = 0; e < this.size; e++) s.push(!1);
      for (let e = 0; e < this.size; e++) this.modules.push(s.slice()), this.isFunction.push(s.slice());
      this.drawFunctionPatterns();
      const l = this.addEccAndInterleave(r);
      if (this.drawCodewords(l), -1 == i) {
        let t = 1e9;
        for (let e = 0; e < 8; e++) {
          this.applyMask(e), this.drawFormatBits(e);
          const n = this.getPenaltyScore();
          n < t && (i = e, t = n), this.applyMask(e)
        }
      }
      o(0 <= i && i <= 7), this.mask = i, this.applyMask(i), this.drawFormatBits(i), this.isFunction = []
    }
    getModule(t, e) {
      return 0 <= t && t < this.size && 0 <= e && e < this.size && this.modules[e][t]
    }
    getModules() {
      return this.modules
    }
    drawFunctionPatterns() {
      for (let n = 0; n < this.size; n++) this.setFunctionModule(6, n, n % 2 == 0), this.setFunctionModule(n, 6, n % 2 == 0);
      this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
      const t = this.getAlignmentPatternPositions(),
        e = t.length;
      for (let n = 0; n < e; n++)
        for (let r = 0; r < e; r++) 0 == n && 0 == r || 0 == n && r == e - 1 || n == e - 1 && 0 == r || this.drawAlignmentPattern(t[n], t[r]);
      this.drawFormatBits(0), this.drawVersion()
    }
    drawFormatBits(t) {
      const e = this.errorCorrectionLevel.formatBits << 3 | t;
      let n = e;
      for (let r = 0; r < 10; r++) n = n << 1 ^ 1335 * (n >>> 9);
      const i = 21522 ^ (e << 10 | n);
      o(i >>> 15 == 0);
      for (let o = 0; o <= 5; o++) this.setFunctionModule(8, o, r(i, o));
      this.setFunctionModule(8, 7, r(i, 6)), this.setFunctionModule(8, 8, r(i, 7)), this.setFunctionModule(7, 8, r(i, 8));
      for (let o = 9; o < 15; o++) this.setFunctionModule(14 - o, 8, r(i, o));
      for (let o = 0; o < 8; o++) this.setFunctionModule(this.size - 1 - o, 8, r(i, o));
      for (let o = 8; o < 15; o++) this.setFunctionModule(8, this.size - 15 + o, r(i, o));
      this.setFunctionModule(8, this.size - 8, !0)
    }
    drawVersion() {
      if (this.version < 7) return;
      let t = this.version;
      for (let n = 0; n < 12; n++) t = t << 1 ^ 7973 * (t >>> 11);
      const e = this.version << 12 | t;
      o(e >>> 18 == 0);
      for (let n = 0; n < 18; n++) {
        const t = r(e, n),
          o = this.size - 11 + n % 3,
          i = Math.floor(n / 3);
        this.setFunctionModule(o, i, t), this.setFunctionModule(i, o, t)
      }
    }
    drawFinderPattern(t, e) {
      for (let n = -4; n <= 4; n++)
        for (let r = -4; r <= 4; r++) {
          const o = Math.max(Math.abs(r), Math.abs(n)),
            i = t + r,
            s = e + n;
          0 <= i && i < this.size && 0 <= s && s < this.size && this.setFunctionModule(i, s, 2 != o && 4 != o)
        }
    }
    drawAlignmentPattern(t, e) {
      for (let n = -2; n <= 2; n++)
        for (let r = -2; r <= 2; r++) this.setFunctionModule(t + r, e + n, 1 != Math.max(Math.abs(r), Math.abs(n)))
    }
    setFunctionModule(t, e, n) {
      this.modules[e][t] = n, this.isFunction[e][t] = !0
    }
    addEccAndInterleave(t) {
      const n = this.version,
        r = this.errorCorrectionLevel;
      if (t.length != e.getNumDataCodewords(n, r)) throw new RangeError("Invalid argument");
      const i = e.NUM_ERROR_CORRECTION_BLOCKS[r.ordinal][n],
        s = e.ECC_CODEWORDS_PER_BLOCK[r.ordinal][n],
        l = Math.floor(e.getNumRawDataModules(n) / 8),
        a = i - l % i,
        u = Math.floor(l / i),
        c = [],
        h = e.reedSolomonComputeDivisor(s);
      for (let o = 0, g = 0; o < i; o++) {
        const n = t.slice(g, g + u - s + (o < a ? 0 : 1));
        g += n.length;
        const r = e.reedSolomonComputeRemainder(n, h);
        o < a && n.push(0), c.push(n.concat(r))
      }
      const d = [];
      for (let e = 0; e < c[0].length; e++) c.forEach(((t, n) => {
        (e != u - s || n >= a) && d.push(t[e])
      }));
      return o(d.length == l), d
    }
    drawCodewords(t) {
      if (t.length != Math.floor(e.getNumRawDataModules(this.version) / 8)) throw new RangeError("Invalid argument");
      let n = 0;
      for (let e = this.size - 1; e >= 1; e -= 2) {
        6 == e && (e = 5);
        for (let o = 0; o < this.size; o++)
          for (let i = 0; i < 2; i++) {
            const s = e - i,
              l = !(e + 1 & 2) ? this.size - 1 - o : o;
            !this.isFunction[l][s] && n < 8 * t.length && (this.modules[l][s] = r(t[n >>> 3], 7 - (7 & n)), n++)
          }
      }
      o(n == 8 * t.length)
    }
    applyMask(t) {
      if (t < 0 || t > 7) throw new RangeError("Mask value out of range");
      for (let e = 0; e < this.size; e++)
        for (let n = 0; n < this.size; n++) {
          let r;
          switch (t) {
            case 0:
              r = (n + e) % 2 == 0;
              break;
            case 1:
              r = e % 2 == 0;
              break;
            case 2:
              r = n % 3 == 0;
              break;
            case 3:
              r = (n + e) % 3 == 0;
              break;
            case 4:
              r = (Math.floor(n / 3) + Math.floor(e / 2)) % 2 == 0;
              break;
            case 5:
              r = n * e % 2 + n * e % 3 == 0;
              break;
            case 6:
              r = (n * e % 2 + n * e % 3) % 2 == 0;
              break;
            case 7:
              r = ((n + e) % 2 + n * e % 3) % 2 == 0;
              break;
            default:
              throw new Error("Unreachable")
          }!this.isFunction[e][n] && r && (this.modules[e][n] = !this.modules[e][n])
        }
    }
    getPenaltyScore() {
      let t = 0;
      for (let o = 0; o < this.size; o++) {
        let n = !1,
          r = 0;
        const i = [0, 0, 0, 0, 0, 0, 0];
        for (let s = 0; s < this.size; s++) this.modules[o][s] == n ? (r++, 5 == r ? t += e.PENALTY_N1 : r > 5 && t++) : (this.finderPenaltyAddHistory(r, i), n || (t += this.finderPenaltyCountPatterns(i) * e.PENALTY_N3), n = this.modules[o][s], r = 1);
        t += this.finderPenaltyTerminateAndCount(n, r, i) * e.PENALTY_N3
      }
      for (let o = 0; o < this.size; o++) {
        let n = !1,
          r = 0;
        const i = [0, 0, 0, 0, 0, 0, 0];
        for (let s = 0; s < this.size; s++) this.modules[s][o] == n ? (r++, 5 == r ? t += e.PENALTY_N1 : r > 5 && t++) : (this.finderPenaltyAddHistory(r, i), n || (t += this.finderPenaltyCountPatterns(i) * e.PENALTY_N3), n = this.modules[s][o], r = 1);
        t += this.finderPenaltyTerminateAndCount(n, r, i) * e.PENALTY_N3
      }
      for (let o = 0; o < this.size - 1; o++)
        for (let n = 0; n < this.size - 1; n++) {
          const r = this.modules[o][n];
          r == this.modules[o][n + 1] && r == this.modules[o + 1][n] && r == this.modules[o + 1][n + 1] && (t += e.PENALTY_N2)
        }
      let n = 0;
      for (const e of this.modules) n = e.reduce(((t, e) => t + (e ? 1 : 0)), n);
      const r = this.size * this.size,
        i = Math.ceil(Math.abs(20 * n - 10 * r) / r) - 1;
      return o(0 <= i && i <= 9), t += i * e.PENALTY_N4, o(0 <= t && t <= 2568888), t
    }
    getAlignmentPatternPositions() {
      if (1 == this.version) return [];
      {
        const t = Math.floor(this.version / 7) + 2,
          e = 32 == this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * t - 2)),
          n = [6];
        for (let r = this.size - 7; n.length < t; r -= e) n.splice(1, 0, r);
        return n
      }
    }
    static getNumRawDataModules(t) {
      if (t < e.MIN_VERSION || t > e.MAX_VERSION) throw new RangeError("Version number out of range");
      let n = (16 * t + 128) * t + 64;
      if (t >= 2) {
        const e = Math.floor(t / 7) + 2;
        n -= (25 * e - 10) * e - 55, t >= 7 && (n -= 36)
      }
      return o(208 <= n && n <= 29648), n
    }
    static getNumDataCodewords(t, n) {
      return Math.floor(e.getNumRawDataModules(t) / 8) - e.ECC_CODEWORDS_PER_BLOCK[n.ordinal][t] * e.NUM_ERROR_CORRECTION_BLOCKS[n.ordinal][t]
    }
    static reedSolomonComputeDivisor(t) {
      if (t < 1 || t > 255) throw new RangeError("Degree out of range");
      const n = [];
      for (let e = 0; e < t - 1; e++) n.push(0);
      n.push(1);
      let r = 1;
      for (let o = 0; o < t; o++) {
        for (let t = 0; t < n.length; t++) n[t] = e.reedSolomonMultiply(n[t], r), t + 1 < n.length && (n[t] ^= n[t + 1]);
        r = e.reedSolomonMultiply(r, 2)
      }
      return n
    }
    static reedSolomonComputeRemainder(t, n) {
      const r = n.map((t => 0));
      for (const o of t) {
        const t = o ^ r.shift();
        r.push(0), n.forEach(((n, o) => r[o] ^= e.reedSolomonMultiply(n, t)))
      }
      return r
    }
    static reedSolomonMultiply(t, e) {
      if (t >>> 8 != 0 || e >>> 8 != 0) throw new RangeError("Byte out of range");
      let n = 0;
      for (let r = 7; r >= 0; r--) n = n << 1 ^ 285 * (n >>> 7), n ^= (e >>> r & 1) * t;
      return o(n >>> 8 == 0), n
    }
    finderPenaltyCountPatterns(t) {
      const e = t[1];
      o(e <= 3 * this.size);
      const n = e > 0 && t[2] == e && t[3] == 3 * e && t[4] == e && t[5] == e;
      return (n && t[0] >= 4 * e && t[6] >= e ? 1 : 0) + (n && t[6] >= 4 * e && t[0] >= e ? 1 : 0)
    }
    finderPenaltyTerminateAndCount(t, e, n) {
      return t && (this.finderPenaltyAddHistory(e, n), e = 0), e += this.size, this.finderPenaltyAddHistory(e, n), this.finderPenaltyCountPatterns(n)
    }
    finderPenaltyAddHistory(t, e) {
      0 == e[0] && (t += this.size), e.pop(), e.unshift(t)
    }
  }

  function n(t, e, n) {
    if (e < 0 || e > 31 || t >>> e != 0) throw new RangeError("Value out of range");
    for (let r = e - 1; r >= 0; r--) n.push(t >>> r & 1)
  }

  function r(t, e) {
    return !!(t >>> e & 1)
  }

  function o(t) {
    if (!t) throw new Error("Assertion error")
  }
  e.MIN_VERSION = 1, e.MAX_VERSION = 40, e.PENALTY_N1 = 3, e.PENALTY_N2 = 3, e.PENALTY_N3 = 40, e.PENALTY_N4 = 10, e.ECC_CODEWORDS_PER_BLOCK = [
    [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
    [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
    [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
    [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
  ], e.NUM_ERROR_CORRECTION_BLOCKS = [
    [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
    [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
    [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
    [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
  ], t.QrCode = e;
  class i {
    static makeBytes(t) {
      const e = [];
      for (const r of t) n(r, 8, e);
      return new i(i.Mode.BYTE, t.length, e)
    }
    static makeNumeric(t) {
      if (!i.isNumeric(t)) throw new RangeError("String contains non-numeric characters");
      const e = [];
      for (let r = 0; r < t.length;) {
        const o = Math.min(t.length - r, 3);
        n(parseInt(t.substring(r, r + o), 10), 3 * o + 1, e), r += o
      }
      return new i(i.Mode.NUMERIC, t.length, e)
    }
    static makeAlphanumeric(t) {
      if (!i.isAlphanumeric(t)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const e = [];
      let r;
      for (r = 0; r + 2 <= t.length; r += 2) {
        let o = 45 * i.ALPHANUMERIC_CHARSET.indexOf(t.charAt(r));
        o += i.ALPHANUMERIC_CHARSET.indexOf(t.charAt(r + 1)), n(o, 11, e)
      }
      return r < t.length && n(i.ALPHANUMERIC_CHARSET.indexOf(t.charAt(r)), 6, e), new i(i.Mode.ALPHANUMERIC, t.length, e)
    }
    static makeSegments(t) {
      return "" == t ? [] : i.isNumeric(t) ? [i.makeNumeric(t)] : i.isAlphanumeric(t) ? [i.makeAlphanumeric(t)] : [i.makeBytes(i.toUtf8ByteArray(t))]
    }
    static makeEci(t) {
      const e = [];
      if (t < 0) throw new RangeError("ECI assignment value out of range");
      if (t < 128) n(t, 8, e);
      else if (t < 16384) n(2, 2, e), n(t, 14, e);
      else {
        if (!(t < 1e6)) throw new RangeError("ECI assignment value out of range");
        n(6, 3, e), n(t, 21, e)
      }
      return new i(i.Mode.ECI, 0, e)
    }
    static isNumeric(t) {
      return i.NUMERIC_REGEX.test(t)
    }
    static isAlphanumeric(t) {
      return i.ALPHANUMERIC_REGEX.test(t)
    }
    constructor(t, e, n) {
      if (this.mode = t, this.numChars = e, this.bitData = n, e < 0) throw new RangeError("Invalid argument");
      this.bitData = n.slice()
    }
    getData() {
      return this.bitData.slice()
    }
    static getTotalBits(t, e) {
      let n = 0;
      for (const r of t) {
        const t = r.mode.numCharCountBits(e);
        if (r.numChars >= 1 << t) return 1 / 0;
        n += 4 + t + r.bitData.length
      }
      return n
    }
    static toUtf8ByteArray(t) {
      t = encodeURI(t);
      const e = [];
      for (let n = 0; n < t.length; n++) "%" != t.charAt(n) ? e.push(t.charCodeAt(n)) : (e.push(parseInt(t.substring(n + 1, n + 3), 16)), n += 2);
      return e
    }
  }
  i.NUMERIC_REGEX = /^[0-9]*$/, i.ALPHANUMERIC_REGEX = /^[A-Z0-9 $%*+.\/:-]*$/, i.ALPHANUMERIC_CHARSET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:", t.QrSegment = i
}(b || (b = {})),
function(t) {
  ! function(t) {
    class e {
      constructor(t, e) {
        this.ordinal = t, this.formatBits = e
      }
    }
    e.LOW = new e(0, 1), e.MEDIUM = new e(1, 0), e.QUARTILE = new e(2, 3), e.HIGH = new e(3, 2), t.Ecc = e
  }(t.QrCode || (t.QrCode = {}))
}(b || (b = {})),
function(t) {
  ! function(t) {
    class e {
      constructor(t, e) {
        this.modeBits = t, this.numBitsCharCount = e
      }
      numCharCountBits(t) {
        return this.numBitsCharCount[Math.floor((t + 7) / 17)]
      }
    }
    e.NUMERIC = new e(1, [10, 12, 14]), e.ALPHANUMERIC = new e(2, [9, 11, 13]), e.BYTE = new e(4, [8, 16, 16]), e.KANJI = new e(8, [8, 10, 12]), e.ECI = new e(7, [0, 0, 0]), t.Mode = e
  }(t.QrSegment || (t.QrSegment = {}))
}(b || (b = {}));
const y = {
    L: b.QrCode.Ecc.LOW,
    M: b.QrCode.Ecc.MEDIUM,
    Q: b.QrCode.Ecc.QUARTILE,
    H: b.QrCode.Ecc.HIGH
  },
  P = 128,
  z = "L",
  B = "#FFFFFF",
  D = "#000000",
  O = !1;

function F(t) {
  let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
  const n = [];
  return t.forEach((function(t, r) {
    let o = null;
    t.forEach((function(i, s) {
      if (!i && null !== o) return n.push(`M${o+e} ${r+e}h${s-o}v1H${o+e}z`), void(o = null);
      if (s !== t.length - 1) i && null === o && (o = s);
      else {
        if (!i) return;
        null === o ? n.push(`M${s+e},${r+e} h1v1H${s+e}z`) : n.push(`M${o+e},${r+e} h${s+1-o}v1H${o+e}z`)
      }
    }))
  })), n.join("")
}

function L(t, e) {
  return t.slice().map(((t, n) => n < e.y || n >= e.y + e.h ? t : t.map(((t, n) => (n < e.x || n >= e.x + e.w) && t))))
}

function k(t, e, n, r) {
  if (null == r) return null;
  const o = t.length + 2 * n,
    i = Math.floor(.1 * e),
    s = o / e,
    l = (r.width || i) * s,
    a = (r.height || i) * s,
    u = null == r.x ? t.length / 2 - l / 2 : r.x * s,
    c = null == r.y ? t.length / 2 - a / 2 : r.y * s;
  let h = null;
  if (r.excavate) {
    const t = Math.floor(u),
      e = Math.floor(c);
    h = {
      x: t,
      y: e,
      w: Math.ceil(l + u - t),
      h: Math.ceil(a + c - e)
    }
  }
  return {
    x: u,
    y: c,
    h: a,
    w: l,
    excavation: h
  }
}

function H(t, e) {
  return null != e ? Math.floor(e) : t ? 4 : 0
}
const Q = function() {
    try {
      (new Path2D).addPath(new Path2D)
    } catch (t) {
      return !1
    }
    return !0
  }(),
  T = a({
    name: "QRCodeCanvas",
    inheritAttrs: !1,
    props: n(n({}, I()), {
      level: String,
      bgColor: String,
      fgColor: String,
      marginSize: Number
    }),
    setup(t, e) {
      let {
        attrs: n,
        expose: r
      } = e;
      const i = u((() => {
          var e;
          return null === (e = t.imageSettings) || void 0 === e ? void 0 : e.src
        })),
        s = c(null),
        l = c(null),
        a = c(!1);
      return r({
        toDataURL: (t, e) => {
          var n;
          return null === (n = s.value) || void 0 === n ? void 0 : n.toDataURL(t, e)
        }
      }), h((() => {
        const {
          value: e,
          size: n = P,
          level: r = z,
          bgColor: o = B,
          fgColor: i = D,
          includeMargin: u = O,
          marginSize: c,
          imageSettings: h
        } = t;
        if (null != s.value) {
          const t = s.value,
            d = t.getContext("2d");
          if (!d) return;
          let g = b.QrCode.encodeText(e, y[r]).getModules();
          const f = H(u, c),
            m = g.length + 2 * f,
            A = k(g, n, f, h),
            C = l.value,
            p = a.value && null != A && null !== C && C.complete && 0 !== C.naturalHeight && 0 !== C.naturalWidth;
          p && null != A.excavation && (g = L(g, A.excavation));
          const E = window.devicePixelRatio || 1;
          t.height = t.width = n * E;
          const M = n / m * E;
          d.scale(M, M), d.fillStyle = o, d.fillRect(0, 0, m, m), d.fillStyle = i, Q ? d.fill(new Path2D(F(g, f))) : g.forEach((function(t, e) {
            t.forEach((function(t, n) {
              t && d.fillRect(n + f, e + f, 1, 1)
            }))
          })), p && d.drawImage(C, A.x + f, A.y + f, A.w, A.h)
        }
      }), {
        flush: "post"
      }), d(i, (() => {
        a.value = !1
      })), () => {
        var e;
        const r = null !== (e = t.size) && void 0 !== e ? e : P,
          u = {
            height: `${r}px`,
            width: `${r}px`
          };
        let c = null;
        return null != i.value && (c = o("img", {
          src: i.value,
          key: i.value,
          style: {
            display: "none"
          },
          onLoad: () => {
            a.value = !0
          },
          ref: l
        }, null)), o(f, null, [o("canvas", g(g({}, n), {}, {
          style: [u, n.style],
          ref: s
        }), null), c])
      }
    }
  }),
  U = a({
    name: "QRCodeSVG",
    inheritAttrs: !1,
    props: n(n({}, I()), {
      color: String,
      level: String,
      bgColor: String,
      fgColor: String,
      marginSize: Number,
      title: String
    }),
    setup(t) {
      let e = null,
        n = null,
        r = null,
        i = null,
        s = null,
        l = null;
      return h((() => {
        const {
          value: a,
          size: u = P,
          level: c = z,
          includeMargin: h = O,
          marginSize: d,
          imageSettings: g
        } = t;
        e = b.QrCode.encodeText(a, y[c]).getModules(), n = H(h, d), r = e.length + 2 * n, i = k(e, u, n, g), null != g && null != i && (null != i.excavation && (e = L(e, i.excavation)), l = o("image", {
          "xlink:href": g.src,
          height: i.h,
          width: i.w,
          x: i.x + n,
          y: i.y + n,
          preserveAspectRatio: "none"
        }, null)), s = F(e, n)
      })), () => {
        const e = t.bgColor && B,
          n = t.fgColor && D;
        return o("svg", {
          height: t.size,
          width: t.size,
          viewBox: `0 0 ${r} ${r}`
        }, [!!t.title && o("title", null, [t.title]), o("path", {
          fill: e,
          d: `M0,0 h${r}v${r}H0z`,
          "shape-rendering": "crispEdges"
        }, null), o("path", {
          fill: n,
          d: s,
          "shape-rendering": "crispEdges"
        }, null), l])
      }
    }
  }),
  G = m(a({
    name: "AQrcode",
    inheritAttrs: !1,
    props: n(n({}, I()), {
      errorLevel: s("M"),
      icon: String,
      iconSize: {
        type: Number,
        default: 40
      },
      status: s("active"),
      bordered: {
        type: Boolean,
        default: !0
      }
    }),
    emits: ["refresh"],
    setup(t, e) {
      let {
        emit: n,
        attrs: r,
        expose: i
      } = e;
      const [s] = A("QRCode"), {
        prefixCls: l
      } = C("qrcode", t), [a, c] = v(l), [, h] = p(), d = E();
      i({
        toDataURL: (t, e) => {
          var n;
          return null === (n = d.value) || void 0 === n ? void 0 : n.toDataURL(t, e)
        }
      });
      const m = u((() => {
        const {
          value: e,
          icon: n = "",
          size: r = 160,
          iconSize: o = 40,
          color: i = h.value.colorText,
          bgColor: s = "transparent",
          errorLevel: l = "M"
        } = t, a = {
          src: n,
          x: void 0,
          y: void 0,
          height: o,
          width: o,
          excavate: !0
        };
        return {
          value: e,
          size: r - 2 * (h.value.paddingSM + h.value.lineWidth),
          level: l,
          bgColor: s,
          fgColor: i,
          imageSettings: n ? a : void 0
        }
      }));
      return () => {
        const e = l.value;
        return a(o("div", g(g({}, r), {}, {
          style: [r.style, {
            width: `${t.size}px`,
            height: `${t.size}px`,
            backgroundColor: m.value.bgColor
          }],
          class: [c.value, e, {
            [`${e}-borderless`]: !t.bordered
          }]
        }), ["active" !== t.status && o("div", {
          class: `${e}-mask`
        }, ["loading" === t.status && o(w, null, null), "expired" === t.status && o(f, null, [o("p", {
          class: `${e}-expired`
        }, [s.value.expired]), o(M, {
          type: "link",
          onClick: t => n("refresh", t)
        }, {
          default: () => [s.value.refresh],
          icon: () => o(x, null, null)
        })]), "scanned" === t.status && o("p", {
          class: `${e}-scanned`
        }, [s.value.scanned])]), "canvas" === t.type ? o(T, g({
          ref: d
        }, m.value), null) : o(U, m.value, null)]))
      }
    }
  })),
  Y = "data:image/png;base64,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";
export {
  G as _, Y as p
};
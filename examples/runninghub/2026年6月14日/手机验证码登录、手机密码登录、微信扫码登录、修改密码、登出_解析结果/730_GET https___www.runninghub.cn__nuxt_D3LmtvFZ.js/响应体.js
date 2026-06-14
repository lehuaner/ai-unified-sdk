import {
  EMPTY_SELECT_VALUE as e
} from "./DH04CEsK.js";
import "./DqA9KkXm.js";
const l = (l, r = !1) => {
    const t = l.type?.toUpperCase();
    if ("STRING" === t) {
      const e = l["defaultValue" + (r ? "En" : "")];
      return void 0 !== e ? e : l.defaultValue ?? ""
    }
    return "LIST" === t || "MACHINE_CONFIG" === t ? l.required ? l.defaultValue ?? "" : l.defaultValue ?? e : "INT" === t || "FLOAT" === t || "NUMBER" === t ? void 0 !== l.defaultValue ? l.defaultValue : null : "BOOLEAN" === t ? void 0 !== l.defaultValue && l.defaultValue : void 0 !== l.defaultValue ? l.defaultValue : ""
  },
  r = e => {
    const l = e.type?.toUpperCase();
    return "LIST" === l || "MACHINE_CONFIG" === l
  },
  t = l => Array.isArray(l) ? l.filter((l => l !== e)) : l,
  u = (l, u) => {
    if (!r(l) || l.required) return !1;
    const n = t(u);
    return Array.isArray(n) ? 0 === n.length : n === e
  },
  n = (l, r) => {
    const u = l.type?.toUpperCase();
    if ("STRING" === u) return null != r && "" !== String(r).trim();
    if (["INT", "FLOAT", "NUMBER"].includes(u)) return null != r && "" !== r && !isNaN(Number(r));
    if (["LIST", "MACHINE_CONFIG"].includes(u)) {
      const l = t(r);
      return Array.isArray(l) ? l.length > 0 : null != l && "" !== l && l !== e
    }
    return null != r && "" !== r
  },
  i = (e, l) => (Array.isArray(l) ? l : null == l ? [] : [l]).filter((l => n(e, l))),
  a = (e, l) => e.multipleInputs ? i(e, l) : l,
  s = (e, l) => {
    if (null == l || "" === l) return null;
    if ("FLOAT" === e || "NUMBER" === e) {
      const e = parseFloat(String(l));
      return isNaN(e) ? null : e
    }
    if ("INT" === e) {
      const e = parseInt(String(l), 10);
      return isNaN(e) ? null : e
    }
    return l
  },
  f = (l, r) => {
    const u = l.type?.toUpperCase();
    if ("LIST" === u || "MACHINE_CONFIG" === u) {
      const l = t(r);
      return Array.isArray(l) ? l.length > 0 ? l : void 0 : null != l && "" !== l && l !== e ? l : void 0
    }
    const n = s(u, r);
    return null === n ? void 0 : n
  },
  o = (l, r) => {
    if (l.multipleInputs) {
      return (Array.isArray(r) ? r : null == r ? [] : [r]).some((e => o({
        ...l,
        multipleInputs: !1
      }, e)))
    }
    const u = l.type?.toUpperCase();
    if ("STRING" === u) return null != r && "" !== String(r).trim();
    if ("LIST" === u || "MACHINE_CONFIG" === u) {
      const l = t(r);
      return Array.isArray(l) ? l.length > 0 : null != l && "" !== l && l !== e
    }
    return "BOOLEAN" === u ? !0 === r : null != r && "" !== r
  },
  d = e => {
    const l = e.type?.toUpperCase();
    if ("COMPLEX" === l) {
      if (null === e.fieldValue || void 0 === e.fieldValue) return e.fieldValue;
      const l = Array.isArray(e.fieldValue),
        r = l ? e.fieldValue : [e.fieldValue],
        t = e.fields || [],
        u = r.map((e => {
          if (!e || "object" != typeof e) return e;
          const l = {};
          return t.forEach((r => {
            const t = e[r.fieldKey];
            if (r.multipleInputs) {
              const e = i(r, t).map((e => f(r, e))).filter((e => void 0 !== e));
              e.length > 0 && (l[r.fieldKey] = e)
            } else {
              const e = f(r, t);
              void 0 !== e && (l[r.fieldKey] = e)
            }
          })), Object.keys(l).length > 0 ? l : null
        })).filter((e => e && "object" == typeof e));
      return l ? u : u[0]
    }
    if (e.multipleInputs) {
      const r = [];
      if (void 0 !== e.fieldValue && null !== e.fieldValue && "" !== e.fieldValue) {
        const t = s(l, e.fieldValue);
        null !== t && r.push(t)
      }
      return e.inputsChildList && e.inputsChildList.length > 0 && e.inputsChildList.forEach((e => {
        if (void 0 !== e.fieldValue && null !== e.fieldValue && "" !== e.fieldValue) {
          const t = s(l, e.fieldValue);
          null !== t && r.push(t)
        }
      })), r
    }
    return s(l, e.fieldValue)
  },
  p = e => {
    if ("COMPLEX" === e.type?.toUpperCase()) {
      const l = d(e);
      if (null == l || Array.isArray(l) && 0 === l.length) return;
      return l
    }
    const l = d(e),
      n = r(e) ? t(l) : l;
    if (!u(e, n)) return n
  };
export {
  l as getComplexFieldSingleDefault, p as getRequestFieldValue, o as hasComplexFieldContent, n as isComplexFieldValueValid, u as isOptionalEmptySelectValue, r as isSelectType, a as normalizeComplexFieldValue, i as normalizeComplexMultiValue, t as normalizeSelectValue, d as processFieldValue
};
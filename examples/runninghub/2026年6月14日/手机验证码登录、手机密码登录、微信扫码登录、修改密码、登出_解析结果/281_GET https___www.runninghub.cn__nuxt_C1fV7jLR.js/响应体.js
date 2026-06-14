const I = {
    ALL: 1,
    IMAGE: 2,
    VIDEO: 3,
    ACTION: 4,
    DIGITAL_HUMAN: 5
  },
  A = {
    0: I.IMAGE,
    1: I.VIDEO,
    2: I.DIGITAL_HUMAN,
    3: I.ACTION
  },
  T = {
    ALL: I.ALL,
    IMAGE: I.IMAGE,
    VIDEO: I.VIDEO,
    MOTION_IMITATE: I.ACTION,
    ACTION: I.ACTION,
    ACTION_MIMIC: I.ACTION,
    DIGITAL_HUMAN: I.DIGITAL_HUMAN
  },
  N = {
    image: I.IMAGE,
    video: I.VIDEO,
    digitalHuman: I.DIGITAL_HUMAN,
    action: I.ACTION
  },
  O = {
    IMAGE: I.IMAGE,
    VIDEO: I.VIDEO,
    DIGITAL_HUMAN: I.DIGITAL_HUMAN,
    MOTION_IMITATE: I.ACTION,
    ACTION: I.ACTION,
    ACTION_MIMIC: I.ACTION
  },
  M = (M, e = I.IMAGE) => {
    if (null == M) return e;
    if ("number" == typeof M && Number.isFinite(M)) {
      return Object.values(I).includes(M) ? M : null != A[M] ? A[M] : e
    }
    const r = String(M).trim();
    if (!r) return e;
    if (null != A[Number(r)]) return A[Number(r)];
    const t = r.toUpperCase();
    return T[t] ?? O[t] ?? N[r] ?? N[t.toLowerCase()] ?? e
  };
export {
  I as QC_BURY_TYPE, O as QC_CATEGORY_TO_BURY_TYPE, T as QC_FILTER_TO_BURY_TYPE, A as QC_TAB_TO_BURY_TYPE, N as QC_UI_TYPE_TO_BURY_TYPE, M as resolveQcBuryType
};
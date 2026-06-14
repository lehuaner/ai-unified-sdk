import {
  l as e
} from "./DqA9KkXm.js";
const o = (o, n) => {
  const t = n || e();
  return {
    formatCost: e => `${o.value?"$":"¥"}${o.value?e.baseMoneyAmountUsd:e.baseMoneyAmountCny}${t.value?e.deductionTypeEn:e.deductionTypeCn}`
  }
};
export {
  o as u
};
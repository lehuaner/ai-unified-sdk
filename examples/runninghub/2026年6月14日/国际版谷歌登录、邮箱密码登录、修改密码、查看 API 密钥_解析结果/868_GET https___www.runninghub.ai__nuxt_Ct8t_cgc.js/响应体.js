import {
  a6 as a,
  g as e,
  aY as t,
  V as s,
  o as l,
  Z as n,
  K as o,
  Y as r,
  $ as c,
  a0 as i,
  ar as p,
  as as m,
  e as d,
  aE as u
} from "./DqA9KkXm.js";
import {
  _ as h
} from "./D7vlImjL.js";
const g = {
    class: "api-pricing-modal-content no-scrollbar"
  },
  v = {
    class: "api-rights-content"
  },
  f = {
    class: "api-rights-content-table"
  },
  b = ["innerHTML"],
  y = a({
    __name: "ApiPricingModal",
    props: {
      rightsData: {
        default: () => ({})
      },
      open: {
        type: Boolean,
        default: !1
      },
      serverRightsData: {
        default: () => ({})
      }
    },
    emits: ["cancel"],
    setup(a, {
      emit: y
    }) {
      const x = y,
        k = a,
        C = e((() => k.open)),
        _ = e((() => k.rightsData)),
        w = e((() => _.value.rows)),
        I = e((() => S(_.value.columns)));
      t();
      const S = a => {
          let e = {};
          k.serverRightsData.rows.forEach(((a, t) => {
            const s = (a => {
              const e = [];
              let t = 0;
              for (; t < a.length;)
                if (a[t]) {
                  let s = 0,
                    l = t;
                  for (; l < a.length && a[l];) s++, l++;
                  e.push(s);
                  for (let a = 1; a < s; a++) e.push(0);
                  t = l
                } else e.push(1), t++;
              return e
            })(a.memberShowContentList.map((a => a.merge)));
            let l = {};
            a.memberShowContentList.forEach(((a, e) => {
              a.merge && (l[e + 1] = {
                index: e,
                colSpan: s[e]
              })
            })), Object.keys(l).length > 0 && (e[t - 1] = l)
          }));
          const t = Object.keys(e).map((a => Number(a)));
          return a.map(((a, s) => 0 === s ? {
            ...a,
            width: 186
          } : {
            ...a,
            customCell: (s, l) => ({
              colSpan: t.includes(l) ? e[l][a.dataIndex]?.colSpan : 1
            })
          }))
        },
        j = () => {
          x("cancel")
        };
      return (a, e) => {
        const t = m,
          y = p,
          x = h,
          k = u;
        return l(), s(k, {
          open: C.value,
          "onUpdate:open": e[0] || (e[0] = a => C.value = a),
          title: a.$t("ApiKey.APIKeyCallRightsComparison"),
          width: "60%",
          style: {
            top: "10vh"
          },
          footer: null,
          class: "api-pricing-modal",
          onCancel: j
        }, {
          default: n((() => [o("div", g, [o("div", v, [o("div", f, [r(x, {
            pagination: !1,
            class: "rh-table rights-table",
            columns: I.value,
            "data-source": w.value,
            scroll: {
              y: "calc(100% - 56px)"
            }
          }, {
            bodyCell: n((({
              column: a,
              record: e,
              index: p
            }) => [o("span", null, i(e[a.dataIndex].content), 1), e[a.dataIndex].remark ? (l(), s(y, {
              key: 0,
              placement: "top",
              overlayClassName: "rh-tooltip-overlay"
            }, {
              title: n((() => [e[a.dataIndex].remark ? (l(), d("div", {
                key: 0,
                class: "table-remark mt-2",
                innerHTML: e[a.dataIndex].remark
              }, null, 8, b)) : c("", !0)])),
              default: n((() => [r(t, {
                class: "ms-2"
              })])),
              _: 2
            }, 1024)) : c("", !0)])),
            _: 1
          }, 8, ["columns", "data-source"])])])])])),
          _: 1
        }, 8, ["open", "title"])
      }
    }
  });
export {
  y as _
};
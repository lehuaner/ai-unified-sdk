import {
  a6 as A,
  L as a,
  al as s,
  T as e,
  r as l,
  g as i,
  A as n,
  E as o,
  e as r,
  o as g,
  V as c,
  $ as u,
  K as p,
  h as d,
  a0 as t,
  Y as D,
  ap as v,
  Z as k
} from "./DqA9KkXm.js";
import {
  h as J
} from "./CR8L9wKw.js";
import {
  _ as m
} from "./ClU5L6og.js"; /* empty css        */
import {
  W as B
} from "./BnbqxOZn.js";
const C = {
    class: "call-detail-api-header"
  },
  R = {
    class: "balance-icon"
  },
  S = ["src"],
  U = {
    class: "balance-value"
  },
  b = {
    class: "balance-icon"
  },
  E = ["src"],
  f = {
    class: "balance-value"
  },
  I = {
    key: 3,
    class: "balance-item cursor-pointer"
  },
  Q = ["src"],
  j = {
    key: 0,
    class: "renew-btn"
  },
  q = A({
    __name: "CallDetailApiHeader",
    setup(A) {
      const q = a(),
        w = s(),
        {
          dataLoginUserInfo: H,
          onShowLoginRegisterModal: X
        } = e("user"),
        K = l(!1),
        M = l(!1),
        Z = i((() => {
          const A = w.name,
            a = w.query.apiType || n.STANDARD_SKU,
            s = w.params.categoryType;
          return "apiDetail" === A && a === n.STANDARD_SKU || ("standardApi" === A || ("searchApi" === A && "standard-model" === s || "searchCategory" === A && "standard-model" === s))
        })),
        y = i((() => !q.isExclusive && !Z.value)),
        h = i((() => !Z.value)),
        L = i((() => H?.totalCoin || "0")),
        O = i((() => H?.walletInfo.balance || "0")),
        V = () => {
          H?.userId ? window.open("/vip-rights/2", "_blank") : X()
        };
      return o((() => {
        console.log(q.userInfo)
      })), (A, a) => {
        const s = v;
        return g(), r("div", C, [K.value ? (g(), c(m, {
          key: 0,
          open: K.value,
          onClose: a[0] || (a[0] = A => K.value = !1)
        }, null, 8, ["open"])) : u("", !0), M.value ? (g(), c(B, {
          key: 1,
          open: M.value,
          onClose: a[1] || (a[1] = A => M.value = !1)
        }, null, 8, ["open"])) : u("", !0), y.value ? (g(), r("div", {
          key: 2,
          class: "balance-item cursor-pointer",
          onClick: a[2] || (a[2] = A => K.value = !0)
        }, [p("span", R, [p("img", {
          src: d("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAL/SURBVEiJjVU9q9RQED1zN8liF3+B+QW6NoLVxl7RJwg+G3cLBVHwvdJCdhcs7FYREat9CqJYmGdtkRURK1ErS/cfuFZiknuPRb5usll4A5fcj8nMmZkz98r59FPokrEHg3xolPN+a90+92DgiV73wZUHs/Rg3p9zbyxhiQDA5X8fp65wciSD0PCkue5b5y7MsudwfFZurQBAAcC7/nAq5AxHFRYD1rdCzLCXMv7GZ0HlAADe9M9NRXh4FPsixSjmm+cMJNMLAHAaB44aS8oBgKALngArJbLK51LuAUDY1hcw/Jk+CTf830w/zB2avbzIrfy7cnxfdta2fsRF4GT8ZderrEkPZqbaDmh4SXIEzX1g2TYOAMxkUWpIHREAQomcaDgYMfYhElQJsQ2JbJDgTfJyD0AoVspqESi7yACARIcNzLUs77k7DX4vuPAhmNRqLToV66YD1Ru2UeaqfNHec7U3B+BvALdEG/xwmlscdKBZGxcN+i4Y+Sb7u6bhjCCgMKyZVP8vrj6s/I8Y+0zN7/YV4VDPHvQvTrehjNJF6ILxRkcLD046d8ZVirIMg5o9LHGsHc882mb8bfJqQCAqGWQFsNJpOkOjBqYM0VIVdTAtqDln5Ns2XvN1QOhIIL5tnOBaAzunj+3XdxEAUDC08wcAimY0Sd7/fpBETFNGdg10qmMIArDWp8iBZHL6jHf7e7lnF3nQkQW/jEkXfbBg5DP7G1OK66SGvw6dm+O2AQUAV9M4ZGGsS2j1QZIlExKDqlR1AP7H9PkGGRQAkL1BCcYeVvqqLjbG/GkrWvp3vxTXdNOBmKGUWNvYIcv7Vhff6u9OhViBOePE+kVAXzQmHRFIiC0iHXeQKOxX70C7k8nR1+TpqHJwKfk8yIvZjX7qXli2DjB2rh0KcdAM2n4LMPnGuZ9HYPQG+jKnlO3PqHJ7s2YEdSgiDJxM7eUOlDrVbUK+P+xAX8qu7K4EsAA03wMFTH5yHijQhF3sMeDjbcZLueJenwqxarOulJ6W+D/fo2Xrpyb02gAAAABJRU5ErkJggg=="),
          alt: "dollar"
        }, null, 8, S)]), p("span", U, t(L.value), 1)])) : u("", !0), p("div", {
          class: "balance-item cursor-pointer",
          onClick: a[3] || (a[3] = A => M.value = !0)
        }, [p("span", b, [p("img", {
          src: d(q).isAIForGoogle ? d("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAYAAAByDd+UAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAOASURBVEiJtVa/b9tGFP4eRR6poCiU/4DeMnSwkClTKXQoijZwhGQIkMCVMiUo0FpAhg4FrEwt2iEyOngqJHfqJhlB4SEIpNR/gNmpo/gfRJkc6Xj3OkikTiQFWS76gBNOx3f3vZ/fHWFL+ZH7vi312IWCsHTvqf2wuc1+a1vAROiam2mTwlM+8z2JQJDe81jtCijfg4ILDY/0xIUOHai3HuJR3WmO/hPgk+nrtiA+dKGQgLhQi6Hh0XI+1+GRa0+bNXoWrTtzbVQezYZdJjpcbxUDjMVgEAOADhBb43N5HGwF+GD21wEDjSwYzUdEyfpiQrRUJAAOuH/Bx/6VARlseMbJb4scdZMc1FIDiHoWo0XABODUOAYqHKvulQDvyfOAgMpqGKn3s/iq06b6JKv/WDzuWEytgkgE//DLnJd5D5n91M5EtP47q2YC3Bf7PQJlKzTUspTLpZ0HxMTMBwEgi777/vJs8FP5iygLZlhwBKawBH3q2uWwSs1cNIoBtROiNMscyj6V1EV7enqkpR4k3ps6d+3mAMCgCMSUXEgH5TuRxXixNDw9uALCoQW+SNcYlS53K5tATFnb+PvTN21B+jDb7EsSWPwnNSmTGgjmk49shLU1oVzrYSK/u5+1QagR0YjMfJrWEkBAhRkNAg/jWI3fyuP2tTw05bk8C4SOA89SnwrWQZbq8hSnQ8emerWA4q4EaMovsh84HA9dKLikJx5UJQm5Z4afOPq4JKs71FoJ8dY3jG0jtZqIBmU7vmkBnZwia/9DjIPc/qJDGzysIMaugN5zEfu/Op/XszpJaOrzImn9KX97DyClxPl9SXsAVnKap7bZ+fBS0jvNesisD8B877k8W2GMojzcsK2OyacLvd2sXg7QIkyQqUhiLiTiLHCWTwHkWqSIS0+XGxM+Zf+H6SsjNMlFqNOVS6kbyTcDONxkJADg4Ww0do2nRFqFpEeC1YkH1Z03vR64UEdlUl8LVo1suzisWrdEq7MZ8HLoeyU9dKH89DkBBZEp/XROS530G+voE/HtzuaQAvijXIugrBoBK7dDLkfJjZ9jIIqko2ookLV92CvXIs9xqmC8YLCRfCNHzMa1yQAjAqN52/5mp0qtwofUlZmmzX3fkQg8jv3kJedCRx7HJwI6FIToS9HMFcm1ARN5yX3flnLsQsGzdG/ffvT/v7yzOdtG/gUKiYDi61ecogAAAABJRU5ErkJggg==") : d("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKzSURBVEiJnZW9btNQFMd/58Z2Eokhb9DwBlQsdEBKBoYOSO3YLZkQXyJ9giRigK1mQmIJCKEygFIJJMZ0Ye8j+BHSCRrb9zDYTn0d0xZOcpXc4/Pxv+f+z7E8XP2ceaSDAEu20vzXRu2U/uv2bsQ18j2ZzTwtYqQ081g+GppGaqZABCDu6lpPX1wXfB7Peqo6KPsCIBJdeOnUnLR3oobIUOq8VUeTXz+6VyVQZFynt6rDbTlcGoAv/v1TVKd1hnEjrQ0AcBx/7Cn0qvpU5XDbf34KYArl52Z/InmpHHzYwSSebwTJHusMde0VOb0XPAkLjSk/llT6zj5fRmVWjf0h/jRB6OLUVpaNRIdljZPgfbsfGWWaBb6EJtB9tfo6KPYznXcgJ8DaTMHqcKf92KmCkwDgXfPBBDjDhYZBxkc67wLY5GIM0hFApLA0Yb/56KQabyMBgJ/afdClq9UuSTJ4q8ddqzpCNUOfrSjwTC1JahOE7d1I0MOqXpSxJOZIJENeXFKM7PdluKyLJQB7uujcSrjjAS0SPBJagEc69tX2mpfd7Xa7WHzsSYC+yfwy/5ba5Xbw9AzAA2hBJ1UWHpYU8DD5v6K+lTYUKSPcE3RPAYMFwGZ0v71O4B5Jy9SAur1W9qJVCGtZJyg3WY1xaVxI8QUlEgRRoZxCRK6K5cok/tbzNFmU619MS89v3D6Qgyun7UaJ6qQyZW8Ay/VloIvOasUoQ5g4jGmKbgX17wsCsWFAeu4yLCFQXd4NnoXrE/yGjhHGGUL3Q86MTVgAjDZPKMV9hpQbLfPRSqS/7HNiCYponf2lsuiD5UrtVHE/2ayRLWDgIM1ZpEioynk2NSxqCk/WXX3tdb2M5z2jLMrsKe6i4XvXsqh2Frniue9aSse4gdyApsmmSqm5n/9OUCP/0Ad/AEVZJzKTL954AAAAAElFTkSuQmCC"),
          alt: "rh"
        }, null, 8, E)]), p("span", f, t(O.value), 1)]), h.value ? (g(), r("div", I, [D(s, {
          onClick: V,
          shape: "round",
          class: "vip-btn rh-button align-sub mr-18 w-136 h-40 no-hover-bg",
          type: "primary",
          ghost: ""
        }, {
          icon: k((() => [p("img", {
            class: "h-20 me-2 align-sub",
            src: d(J),
            alt: ""
          }, null, 8, Q)])),
          default: k((() => [d(q).isVip ? u("", !0) : (g(), r("div", j, t(A.$t("User.OpenVip")), 1))])),
          _: 1
        })])) : u("", !0), u("", !0)])
      }
    }
  });
export {
  q as _
};
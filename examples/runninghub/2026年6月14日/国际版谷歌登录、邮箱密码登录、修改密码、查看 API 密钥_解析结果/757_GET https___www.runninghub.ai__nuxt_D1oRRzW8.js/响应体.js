import {
  a6 as e,
  p as a,
  bA as t,
  l as o,
  Q as s,
  C as l,
  r as i,
  S as n,
  bp as r,
  g as c,
  bi as A,
  j as p,
  E as d,
  v as u,
  e as g,
  o as m,
  K as h,
  Y as v,
  V as x,
  $ as f,
  h as b,
  a3 as w,
  a0 as y,
  X as k,
  aF as C,
  aG as U,
  aM as K,
  bn as B,
  a1 as D,
  a2 as H,
  aq as M,
  D as W,
  O as S
} from "./DqA9KkXm.js"; /* empty css        */
import I from "./Cn7ksvUn.js";
import {
  o as Q,
  b as T,
  B as Y
} from "./DoTwy80r.js";
import j from "./CVC4zTwK.js";
import {
  convertCategoryTypeToApiType as Z
} from "./DsArxQDg.js";
import {
  S as E
} from "./D2thPz91.js";
import "./ZFEOZDfe.js";
import "./y99myTsR.js";
import "./DMX_hBxB.js";
import "./C_jZYPmh.js";
const R = {
    class: "api-home min-h-screen bg-[#050505] text-white overflow-x-hidden"
  },
  J = {
    class: "hero-title text-[80px] font-medium tracking-[-4.8px] leading-[1.02] mb-[50px]"
  },
  O = {
    class: "hero-actions flex items-start gap-[40px] justify-center mb-[64px]"
  },
  F = {
    class: "max-w-[1024px] mx-auto"
  },
  N = {
    class: "hero-search-bar flex items-center gap-[16px] bg-[rgba(255,255,255,0.05)] backdrop-blur-[20px] border border-[rgba(255,255,255,0.1)] p-[9px] h-[90px]"
  },
  G = ["placeholder"],
  L = {
    key: 0,
    class: "search-dropdown-loading"
  },
  V = {
    key: 1,
    class: "search-dropdown-empty"
  },
  P = {
    key: 2,
    class: "search-dropdown-results"
  },
  q = {
    class: "search-dropdown-tabs"
  },
  X = {
    class: "tabs-wrapper"
  },
  z = ["onClick"],
  $ = {
    class: "tab-count"
  },
  _ = {
    class: "tab-count-badge"
  },
  ee = {
    key: 0,
    class: "search-dropdown-empty-in-tab"
  },
  ae = ["onClick"],
  te = ["innerHTML"],
  oe = ["innerHTML"],
  se = {
    class: "hero-tags flex items-center justify-center gap-[25px] mt-[20px]"
  },
  le = {
    class: "text-[#555] text-[14px]"
  },
  ie = ["onClick"],
  ne = {
    class: "caps-section py-[120px]"
  },
  re = {
    class: "section-inner max-w-[1280px] mx-auto px-[80px]"
  },
  ce = {
    class: "border-b border-[rgba(255,255,255,0.1)] pb-[48px] mb-[48px]"
  },
  Ae = {
    class: "caps-title font-light text-[72px] tracking-[-3.6px] leading-[1] text-white m-0"
  },
  pe = {
    class: "capabilities-grid"
  },
  de = {
    class: "capability-num"
  },
  ue = {
    class: "text-[#9ca3af] text-[14px] leading-[22.75px] mt-[24px] pr-[40px] pb-[40px]"
  },
  ge = {
    class: "featured-section pb-[120px] relative"
  },
  me = {
    class: "section-inner max-w-[1280px] mx-auto px-[80px] relative"
  },
  he = {
    class: "featured-header flex items-center justify-between mb-[48px]"
  },
  ve = {
    class: "featured-title text-[60px] leading-[1] mt-0 mb-0"
  },
  xe = {
    class: "font-black italic text-white"
  },
  fe = {
    class: "font-black italic text-[rgba(255,255,255,0.2)]"
  },
  be = {
    href: "/call-api/llm/models",
    class: "btn-outline-white"
  },
  we = {
    class: "featured-model-grid"
  },
  ye = ["onClick"],
  ke = {
    class: "flex items-start justify-between"
  },
  Ce = ["src"],
  Ue = {
    class: "text-right"
  },
  Ke = {
    key: 0,
    class: "block text-[#22d3ee] text-[16px] font-bold"
  },
  Be = {
    class: "block text-[#6b7280] text-[10px]"
  },
  De = {
    class: "text-white text-[30px] font-black leading-[36px] mt-[40px] mb-0 whitespace-nowrap"
  },
  He = {
    class: "text-[#6b7280] text-[12px] tracking-[1.2px] uppercase mt-[8px] mb-[32px]"
  },
  Me = {
    class: "flex items-start justify-between border-t border-[rgba(255,255,255,0.05)] pt-[25px]"
  },
  We = {
    class: "text-[#6b7280] text-[14px] uppercase"
  },
  Se = e({
    __name: "index",
    setup(e) {
      const {
        proxy: S
      } = a(), Se = t(), Ie = o(), {
        t: Qe
      } = s(), {
        skuList: Te,
        skuSearchWords: Ye
      } = l(), je = i(null), Ze = i(null), Ee = i(1), Re = i(!1), Je = () => {
        if (Re.value = window.innerWidth < 768, Re.value) return void(Ee.value = 1);
        const e = window.innerWidth / 1920;
        Ee.value = Math.min(1, Math.max(.55, e))
      }, Oe = i(""), Fe = i([]), Ne = i(!1), Ge = i(!1), Le = i(null), Ve = i([]), Pe = i(n.STANDARD_MODEL), qe = r([{
        code: n.STANDARD_MODEL,
        name: Ie.value ? "models" : "模型"
      }, {
        code: n.WEBAPP,
        name: Ie.value ? "AI apps" : "ai应用"
      }, {
        code: n.WORKFLOW,
        name: Ie.value ? "workflows" : "工作流"
      }]), Xe = c((() => {
        const e = {
          [n.STANDARD_MODEL]: [],
          [n.WEBAPP]: [],
          [n.WORKFLOW]: []
        };
        return Fe.value.forEach((a => {
          const t = a.categoryType || n.STANDARD_MODEL;
          e[t] && e[t].push(a)
        })), e
      })), ze = c((() => Xe.value[Pe.value] || [])), $e = i([]), _e = i([]), ea = i({
        left: "0px",
        width: "0px"
      }), aa = i(!1), ta = (e, a, t) => {
        "item" === t ? $e.value[a] = e : _e.value[a] = e
      }, oa = () => {
        W((() => {
          setTimeout((() => {
            const e = qe.findIndex((e => e.code === Pe.value)),
              a = _e.value?.[e],
              t = $e.value?.[e];
            if (!a || !t) return;
            const o = a.offsetWidth,
              s = t.offsetLeft + a.offsetLeft;
            o > 0 && s >= 0 ? (ea.value = {
              left: `${s}px`,
              width: `${o}px`
            }, aa.value = !0) : setTimeout((() => oa()), 150)
          }), 0)
        }))
      }, sa = (e, a) => {
        if (!e) return "";
        const t = String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
        if (!a?.trim()) return t;
        const o = a.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return t.replace(new RegExp(`(${o})`, "gi"), '<span style="color: #ccff00;">$1</span>')
      }, la = A((async e => {
        if (!e.trim()) return Fe.value = [], void(Ne.value = !1);
        Ne.value = !0;
        try {
          const a = await Te({
            categoryType: "",
            tagIds: [],
            search: e.trim(),
            categoryTagIds: [],
            owners: [],
            isCollected: !1,
            region: "",
            isWhitelist: !1,
            pageNum: 1,
            pageSize: 50
          });
          if (a) {
            Fe.value = a.page.records;
            const e = qe.find((e => (Xe.value[e.code]?.length || 0) > 0));
            Pe.value = e?.code ?? qe[0].code
          } else Fe.value = []
        } catch {
          Fe.value = []
        } finally {
          Ne.value = !1
        }
      }), 300), ia = () => {
        Oe.value.trim() ? la(Oe.value) : (Fe.value = [], Ne.value = !1)
      }, na = () => {
        Ge.value = !0, Oe.value.trim() && 0 === Fe.value.length && !Ne.value && la(Oe.value)
      }, ra = () => {
        setTimeout((() => {
          Ge.value = !1
        }), 200)
      }, ca = () => {
        if (Oe.value.trim()) {
          Ge.value = !1;
          const e = encodeURIComponent(Oe.value.trim());
          Se.push(`/call-api/search-api/standard-model?search=${e}`)
        }
      }, Aa = e => {
        Le.value && !Le.value.contains(e.target) && (Ge.value = !1)
      };
      p([() => Fe.value.length, () => Pe.value], (() => {
        Oe.value && Fe.value.length > 0 && oa()
      })), d((() => {
        document.addEventListener("click", Aa), Je(), window.addEventListener("resize", Je), (async () => {
          try {
            const e = await Ye({
              categoryType: n.STANDARD_MODEL
            });
            Ve.value = e || []
          } catch {
            Ve.value = []
          }
        })()
      })), u((() => {
        document.removeEventListener("click", Aa), window.removeEventListener("resize", Je), la.cancel()
      }));
      const pa = c((() => [{
          num: "01",
          title: Qe("ApiKey.Home.CapAllModalTitle"),
          desc: Qe("ApiKey.Home.CapAllModalDesc"),
          highlight: !1
        }, {
          num: "02",
          title: Qe("ApiKey.Home.CapWorkflowTitle"),
          desc: Qe("ApiKey.Home.CapWorkflowDesc"),
          highlight: !0
        }, {
          num: "03",
          title: Qe("ApiKey.Home.CapPricingTitle"),
          desc: Qe("ApiKey.Home.CapPricingDesc"),
          highlight: !1
        }, {
          num: "04",
          title: Qe("ApiKey.Home.CapSecurityTitle"),
          desc: Qe("ApiKey.Home.CapSecurityDesc"),
          highlight: !1
        }])),
        da = S.$isAI ? [{
          model: "anthropic/claude-opus-4.8",
          name: "claude-opus-4.8",
          provider: "anthropic",
          trend: "34%",
          tokens: "Tokens / 1.3K",
          badge: Qe("ApiKey.Home.BadgeStable"),
          logoClass: "logo-cyan",
          logoIcon: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADYAAAA2CAYAAACMRWrdAAAACXBIWXMAABYlAAAWJQFJUiTwAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAABKBJREFUeAHNWo112jAQPrJA2aDqBPUGdTegE4ROEDbAnSB0gtAJoBPYnYBkAtMJSCe4+tA5EeIkS7YMfO/pEVunO32608/JAegBRFRNKZtyaMquKUvoAdIDtwQmZWMeqWPJ7UjXFK4NIoAy6gE6niAx7iAertGl8MwhDPfW8wyuDeo8ulEG6rBRwS2AFw0X8o62SmizgsToE4qEH566e/BDCe/2vga0uNA8NAZiAWMB5ZWxxdTTLo/xMpPaWfIUMQrGQKM48xArPO2kVVV55HcOG1tf//qGIkwmk+fm56ej+sHjNWU9vza69pIg6m0gAxkH8ODOoXDDI1Wif+MtqGPCeyIVOg9eQO4DnWbmnna/IQaNwkfB7UuP/MIRKgfJa827tSW3EmSW6EfwYcBUWjqUkQeVo41rHhQB+mdWfdZBqt/CgecjejJSZFhok3s6Me0YhMyoU2zDhzn0ASs/dChfCu1Kh2xhyZ0Qt+pqv1n3ahtDrsvIExohgfKJ4th5ZK+h3pNMVEb7R7+5hMcuGqEOY7VFbuWQK7jenj8rfr/ACDupyM2w23tLliWPSGF8nPB4PhfnGBb6GYwBNr7uML5hOZeX6f1MIFajHwWMjYCOUB15RfLADt1JqgsVXAoY5j0XygjZGgfMqwn0BOr9hOaWgnHwvTlDrsHfB1ptMy6qKR9BH7W2vYmxYgX6vNiVg8Vi35D6JNgiAjloAi0ZCdUgYobROaT13jfQh2vq/BfQZGJustaQCgPnXkoct5YJ6j2oAJ2ev1rlL/fbrGufQcqjUKftpPNSd4XUJ5pXlB9u2z4RMUoBFPTHKyslvPBzGz6pQbr/gB7Yiuy6klQilje/QddmVwBFTNUWFwkJx8UD9ZFFcWlDSPHvFE7DShl/f4C0IUce+QXvRF6hJ5Ksii1Q7ytU6K4ih/7Yw/uV3F6o/wd6EPZgrAl8D5MeqFfGDV4PNfJVXqp9jLz0APoCZ0hoVqBXuFlTPg/Q9RWGAnUu5Uo7SozH0tCds/4tdqc2Jg5DCOXoPunTST4kj+skZ9mkRJUyhHWH7i3EggmVDoU0qgXL2XMtdu51fiVFPadpAClzf25KheGfst6UUHbsu5cgpYpll0JdbC4WRG4QGgP36I5xer8wZG0CNZ6fI1coh9JGsJP8a2frJV8IvXmJ5aXbrRnXlca7Ocoe3Dl00Ps0BwH0Lw4nXjLa2PKFUWd6IhfIvrVxkKNnBUOA/mvmjWQAz+dfbdTZ94mZMXgSMm6zTkrOYZBGfOaQX/g6IOibGnXSXeTOqC98umOJUSi0d+x7Vj71yNqY+4hbdVOUQ77oIDfOXaNByu7USpDbmp0S6p0hachklq0DjniRWtoj6ZAzv7BUDhlvSLKMdMhOm6nj+SYsfrdCz4cIQa4WyBWCrBmaOSQkNRc6sHDI2mH25NHbGZKG7PHcCAlJKTw/HRQe+UWoLMtLIZn+9CEYLiM7ug3xrCEvhWQFYyOGFMvbnZwFtLEPCDsYGxxaz4GkpD0uhwCgnscV9klFxgaefw8jKLgAev9nTiCU8K73ldrNAM8/3cb/48mtgufZM6+OCi6E/355zQzIarjnAAAAAElFTkSuQmCC"
        }, {
          model: "openai/gpt-5.5",
          name: "gpt-5.5",
          provider: "openai",
          trend: "2.4%",
          tokens: "Tokens / 2.1K",
          badge: Qe("ApiKey.Home.BadgeStable"),
          logoClass: "logo-border",
          logoIcon: Q
        }, {
          model: "google/gemini-3.5-flash",
          name: "gemini-3.5-flash",
          provider: "google",
          trend: "11.5%",
          tokens: "Tokens / 13K",
          badge: Qe("ApiKey.Home.BadgeStable"),
          logoClass: "logo-glow",
          logoIcon: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAACXBIWXMAABYlAAAWJQFJUiTwAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAatJREFUeAHt2o9tgkAUBvCPTtAR2KAd4TpBu0E7ghvoJuoG3UCcQDe4Ub4+cpIiEQGF+/9LLjFqCF/e3QFPgSzLsixLG8lDPZACCfrOf++w7AX2qdbrL8ROqnpqVTjuad2Zzg0Fi2xP6dWN974RI6lkyX4lYiOhdncCbxGTgeo6WcuLkjB6ROA4dmwJsuZ4K4SMty9DQ6zffc2CZt1qTqcZ2q79RNh26FeEoD5RXt8+Pqo+Rgmf8fnKdmlvQ8uJKc4bth3ar41MTmjF5a3hGk1VD7RH08UUp1mrO7qzpY3gNBV1GbRry4nruxj6wuWAnzCtGQU/nWXsZVRFUZzvffFuYJobeoWw1KE/+j500cRzauyUVjJ+ZLzBT0cZlYzfoSk9Cc3Tj2+blsLSmMplqSe4pj0VfWgFyUlsuDy/uiE061tzfpq+dkGY0uNh4xJ6rgZAUF0PzcdpJtTX0sGFbTClNm2D07ohG8SA47oiGrHguKldIiZM6efSGs2lKo3qNnqqHF91GzRNwK6wL0NDeL1jn2CZi57WsfV6j9jR8V8PnbhM6wpZlmVZlrY/lf95f2SNYMAAAAAASUVORK5CYII="
        }] : [{
          model: "qwen/qwen3.7-max",
          name: "qwen3.7-max",
          provider: "Alibaba",
          trend: "6.7%",
          tokens: "Tokens / 20.2K",
          badge: Qe("ApiKey.Home.BadgeStable"),
          logoClass: "logo-cyan",
          logoIcon: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADoAAAA6CAYAAADhu0ooAAAACXBIWXMAABYlAAAWJQFJUiTwAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAA5JJREFUeAHtm+1x2zAMhuG7/K9HYDfICOwE9QjqBHUnsDJBkgniDZJOYGeCphPQG7QbvAXPdKQ6/AApUbFzfu54SiyCIEUKAEGb6MLHYkYVANDwRXluzbl84vLM5Wk2m/2lc4UHqSHjls4ZHoBx5U4wWE3niF2ybgD2OufyJzHQDZ0b3GnlZvJX77MWH21W7TvnOq6OPjeJgRqagFGsrhuc7fCaLem3o3uaL6kl+sTlN+WzY31rmgoezNq9jypwf4N6aJoCVrRwCttInVvUY5Kl/+pOIvetkUpZ36G0VHmQr+4kUmeN+tgHOacawONOAnWmok6khW6mVKSOwbQoyoWFlq6jsffrISLfYHqCbmwW6KSivV+0u4ufFKZlP7YLtNGSfwdTi69c5twfeWyA/w2IphMHnS14KhFKLodTAQJ74RMynrWv6UTpTcxdjlDIgBjU8lMDQbf/VblCIVo6MSAIWGJCIepFH4UgEX72uer9fZ2oawe54vKD4sqvBW2leGEv8SKot7O67ASIE22QB9860Y4khRLDQPi+oUvEtZQDZKmPpLsRthNiSRlw/UdE9sIhIelsaEE7Bvlk7y3RrcTHXEFJjGqQMEzoNuQ5NFQAuhWkc+SkqY92pHYObKkQdCsxL4qDLNuedDeQZ+0tStCv75F7+T7VCT4KOvcgaEeSsZe0s3J1daTOBrn+HtO5G4PEbKLLZlg2kXon7W5agfwawoeLyu5mIWjHeOSS7gT+vJMk6/hu7sZnmBqB/k1A5zIi88bdiNIO2Gf6UvHrDcebbaIdu8y1+/eZ6+tE/YYvIUNlY9v7wD370K2FvmcdskiLlV1DRq67UQLdBsPQJCVTmdTd5LiTUpI6+sok7+cxOtGmNUwqUafvTkpRJAHlgfngZBqGH2Nk5Y9WKGdBhWD4MYaBZzavIjpT1spmAELJ7SEpF/m75ecmlFT3gvTyUTQyGH6MsaVcEI91W6oAZDZh6fpmy7zXV0WlwB+jVjlhhswm1Dndht/yNjQykLuTYiMn6cRigtmUuJNBRkoa6x5iVBtbSvKtx2wjx4uK9keUKT5nWdMSkJcS8WEQiIMhyyvJA4AA4kNT19GSDLyivW98s7tBfHdyYMflS/XZHAMEcjmQGaCGzgV0Yd1D77OVYJDTfFlqTNDb9eMU3Ekt0EsyYwJ38q5gH75JUTQiVX48EAN746IjVWwuyP6wYEsXLgT5ByrKRZPCeskoAAAAAElFTkSuQmCC"
        }, {
          model: "deepseek/deepseek-v4-pro",
          name: "deepseek-v4-pro",
          provider: "Deepseek",
          trend: "5%",
          tokens: "Tokens / 1.7K",
          badge: Qe("ApiKey.Home.BadgeStable"),
          logoClass: "logo-border",
          logoIcon: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAABYlAAAWJQFJUiTwAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAzZJREFUeAHtmYtx2zAMhuFeB8gI6gbaoMoE9QZVN/AG9gZxJ7A3cDeQO4GzgbyBs8Ff4kjVskSKpEhJSY7fHS6xxBdAAOKDKJFIJBKJRCKRSCTeMQAK+iwIZZ6ErIWUSjJLeS6DD20EVlLIVsgFfXaWupUqt6f3BM+IUuokpBZyayl1U8qeWgro2Dj041VeU/+JYqJc8oJwbg59ZZp6bNSCHBDlcsjJCPce1VgMxf8bAJbZMRigYTtQj/PMBnevPFCg8j/x6OKx4NnMLIoMUahyHI4V+qHYsKOxQCo/JTUGXFq8uw7UrYQcYKcYo3vj9nOxNYxhhzBqGgNk/NWYl61hHCHhV9IYRMUXLIPOCBuMI2j2l0RnBN9QqGFZZQ4Z4IjlCfGEPUIWQJg/9k3ojKBbi3COOEN6Seaq58qgfC7+XFqP/gp5FfKmfrNlucx3moerkOfVanVVyuni+hu/J0++Gp7nrf/fRMOFoVyzTS2F/CBpmCnIhNSiryPdJ2E6IOOnwSmLQq7YeI9Qw59StcFrjrG5J57xu4PwrMuG8M3WbLii1YbvJ+9CMUF/FjLyBH6LqJsqW7Xql3DnD43ki2O5gjxRCemZZPK08UvI73Y/ov5RPXPhTDHBYw5ggvbScI/rulPvCW5elFNM0I/BccvJxzZPDor0zgdgzwdBYzOFwLXzm+O5oDDYzW3hwMpX8Ms5Z4oN9IcQwUdK8NvVVVjC/VuDrTodWY+vHNv1ye42zjQV0H/LXygCcMsHLhQ0FTCfxQW7HNyz+xBhh5yOA9V9vngnFiMUCoynxth9vucgTUnLKRRgv/LaYxxrmguY1/VbS711a7ZKQxkOBd97hh3NzcAghy4mui5eQeMR8Nsz7GgJLIM0XmxA/yndGNq3rQ/i7vh8wf2OTUcNjZvjHgZdDugveXPYPYE9kdcRGS2BwyAryLV7oZQfiu+6qwj8wuGwiCEQ/7LkAGmsXLXPibFyrUtLoIxwxHRwqJWqj1fD+zOWCoWWIcaeAQ6hVQzS6NniSuuIZAhWvKCPDGTyM7mtDi63X1LxFU0E5Geu2ThlrVdXJXzfMP0ZfyKRSCQSiUQikUho+Aexo9y3YF81TgAAAABJRU5ErkJggg=="
        }, {
          model: "bytedance/doubao-seed-2.0-pro",
          name: "doubao-seed-2.0-pro",
          provider: "bytedance",
          trend: "13.6%",
          tokens: "Tokens / 1.9K",
          badge: Qe("ApiKey.Home.BadgeStable"),
          logoClass: "logo-glow",
          logoIcon: T
        }],
        ua = () => {
          Se.push("/enterprise-api/consumerApi")
        },
        ga = () => {
          Se.push("/call-api/search-api/standard-model?search=")
        };
      return (e, a) => {
        const t = E;
        return m(), g("div", R, [h("section", {
          ref_key: "heroSectionRef",
          ref: je,
          class: "relative min-h-screen flex items-start justify-center api-home-page",
          onPointerdown: a[6] || (a[6] = e => b(Ze)?.onPointerDown(e)),
          onPointermove: a[7] || (a[7] = e => b(Ze)?.onPointerMove(e)),
          onPointerup: a[8] || (a[8] = e => b(Ze)?.onPointerUp(e))
        }, [a[11] || (a[11] = h("div", {
          class: "absolute inset-0 hero-bg"
        }, null, -1)), b(Re) ? f("", !0) : (m(), x(I, {
          key: 0,
          ref_key: "cosmosRef",
          ref: Ze
        }, null, 512)), h("div", {
          class: "hero-content-layer absolute left-1/2 top-[40%] text-center w-full max-w-[1200px]",
          style: w({
            zIndex: 3,
            transform: `translate(-50%, -50%) scale(${b(Ee)})`,
            transformOrigin: "center center"
          })
        }, [a[10] || (a[10] = h("p", {
          class: "hero-eyebrow text-[11px] font-black tracking-[9.9px] uppercase text-white opacity-30 mb-[40px]"
        }, "RunningHub API", -1)), h("h1", J, y(e.$t("ApiKey.Home.HeroTitle")), 1), h("div", O, [h("button", {
          class: "btn-primary",
          onClick: ua
        }, y(e.$t("ApiKey.Home.HeroGetApiKey")), 1), h("button", {
          class: "btn-outline",
          onClick: ga
        }, y(e.$t("ApiKey.Home.HeroExploreModels")) + " ↗", 1)]), h("div", F, [h("div", {
          class: "search-container",
          ref_key: "searchContainerRef",
          ref: Le,
          onClick: a[2] || (a[2] = k((() => {}), ["stop"])),
          onPointerdown: a[3] || (a[3] = k((() => {}), ["stop"])),
          onPointermove: a[4] || (a[4] = k((() => {}), ["stop"])),
          onPointerup: a[5] || (a[5] = k((() => {}), ["stop"]))
        }, [h("div", N, [a[9] || (a[9] = h("span", {
          class: "flex items-center justify-center pl-[40px]"
        }, [h("svg", {
          width: "24",
          height: "24",
          viewBox: "0 0 24 24",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [h("path", {
          d: "M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z",
          stroke: "#374151",
          "stroke-width": "2"
        }), h("path", {
          d: "M20.9999 21L16.6499 16.65",
          stroke: "#374151",
          "stroke-width": "2"
        })])], -1)), C(h("input", {
          "onUpdate:modelValue": a[0] || (a[0] = e => B(Oe) ? Oe.value = e : null),
          type: "text",
          class: "search-input",
          placeholder: e.$t("ApiKey.Home.HeroSearchPlaceholder"),
          onInput: ia,
          onFocus: na,
          onBlur: ra,
          onKeydown: K(ca, ["enter"])
        }, null, 40, G), [
          [U, b(Oe)]
        ]), h("button", {
          class: "search-btn",
          onClick: ca
        }, y(e.$t("ApiKey.Home.HeroSearchBtn")), 1)]), b(Ge) && (b(Fe).length > 0 || b(Ne) || b(Oe) && !b(Ne)) ? (m(), g("div", {
          key: 0,
          class: "search-dropdown",
          onMousedown: a[1] || (a[1] = k((() => {}), ["prevent"]))
        }, [b(Ne) ? (m(), g("div", L, [v(t, {
          size: "small"
        }), h("span", null, y(e.$t("Common.Loading")), 1)])) : 0 === b(Fe).length && b(Oe) ? (m(), g("div", V, y(e.$t("NoData")), 1)) : (m(), g("div", P, [h("div", q, [h("div", X, [(m(!0), g(D, null, H(b(qe), ((e, a) => (m(), g("div", {
          key: e.code,
          class: M(["tab-item", {
            active: e.code === b(Pe)
          }]),
          ref_for: !0,
          ref: e => ta(e, a, "item"),
          onClick: a => Pe.value = e.code
        }, [h("div", $, [h("span", {
          class: "tab-count-text",
          ref_for: !0,
          ref: e => ta(e, a, "text")
        }, y(e.name), 513), h("span", _, y((b(Xe)[e.code] || []).length), 1)])], 10, z)))), 128)), h("div", {
          class: M(["tab-slider", {
            visible: b(aa)
          }]),
          style: w(b(ea))
        }, null, 6)])]), 0 === b(ze).length ? (m(), g("div", ee, y(e.$t("NoData")), 1)) : (m(!0), g(D, {
          key: 1
        }, H(b(ze), (e => (m(), g("div", {
          key: e.id,
          class: "search-dropdown-item",
          onClick: a => (e => {
            Se.push({
              name: "apiDetail",
              params: {
                id: e.id
              },
              query: Z(e.categoryType)
            }), Oe.value = "", Fe.value = [], Ge.value = !1
          })(e)
        }, [h("div", {
          class: "search-dropdown-item-name",
          innerHTML: sa(e.name, b(Oe))
        }, null, 8, te), h("div", {
          class: "search-dropdown-item-desc",
          innerHTML: sa(e.description || "", b(Oe))
        }, null, 8, oe)], 8, ae)))), 128))]))], 32)) : f("", !0)], 544), h("div", se, [h("span", le, y(e.$t("ApiKey.Home.HeroHotLabel")), 1), (m(!0), g(D, null, H(b(Ve), (e => (m(), g("span", {
          key: e,
          class: "text-[#888] text-[14px] cursor-pointer hover:text-white transition-colors",
          onClick: a => (e => {
            const a = encodeURIComponent(e);
            Se.push(`/call-api/search-api/standard-model?search=${a}`)
          })(e)
        }, y(e), 9, ie)))), 128))])])], 4)], 544), v(Y), h("section", ne, [h("div", re, [h("div", ce, [h("h2", Ae, y(e.$t("ApiKey.Home.CapabilitiesTitle")), 1)]), h("div", pe, [(m(!0), g(D, null, H(b(pa), (e => (m(), g("div", {
          key: e.num,
          class: "capability-card"
        }, [h("span", de, y(e.num), 1), h("h3", {
          class: M(["capability-title", {
            "text-[#22d3ee]": e.highlight
          }])
        }, y(e.title), 3), h("p", ue, y(e.desc), 1)])))), 128))])])]), v(j), h("section", ge, [h("div", me, [a[12] || (a[12] = h("div", {
          class: "featured-glow"
        }, null, -1)), h("div", he, [h("div", null, [h("h2", ve, [h("em", xe, y(e.$t("ApiKey.Home.FeaturedTitleLead")), 1), h("span", fe, y(e.$t("ApiKey.Home.FeaturedTitleTrail")), 1)])]), h("a", be, y(e.$t("ApiKey.Home.FeaturedViewAll")) + " ↗", 1)]), h("div", we, [(m(!0), g(D, null, H(b(da), (a => (m(), g("div", {
          key: a.name,
          class: "model-card",
          onClick: e => (e => {
            Se.push(`/call-api/llm/playground?model=${e.model}`)
          })(a)
        }, [h("div", ke, [h("div", {
          class: M(["model-logo", a.logoClass])
        }, [h("img", {
          src: a.logoIcon,
          alt: "logo",
          class: "w-[40px] h-[40px]"
        }, null, 8, Ce)], 2), h("div", Ue, [a.trend ? (m(), g("span", Ke, y(a.trend), 1)) : f("", !0), h("span", Be, y(e.$t("ApiKey.Home.Weekly")), 1)])]), h("h4", De, y(a.name), 1), h("p", He, y(a.provider), 1), h("div", Me, [h("span", We, y(a.tokens), 1), h("span", {
          class: M(["font-bold text-[14px]", a.badgeHighlight ? "text-[#22d3ee]" : "text-white"])
        }, y(a.badge), 3)])], 8, ye)))), 128))])])])])
      }
    }
  }),
  Ie = S(Se, [
    ["__scopeId", "data-v-88ebe487"]
  ]);
export {
  Ie as
  default
};
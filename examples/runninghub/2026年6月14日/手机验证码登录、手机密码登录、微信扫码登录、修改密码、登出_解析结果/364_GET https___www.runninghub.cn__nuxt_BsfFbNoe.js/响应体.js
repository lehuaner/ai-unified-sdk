import {
  a6 as e,
  bp as a,
  r as l,
  g as t,
  V as s,
  o,
  aE as u,
  aq as r,
  Z as i,
  K as n,
  e as c,
  $ as d,
  Y as p,
  h as v,
  ci as m,
  a0 as h,
  a1 as g,
  a2 as f,
  ap as k,
  an as y,
  t as w,
  X as b,
  O as I,
  b4 as S,
  eB as T,
  aY as A,
  al as C,
  fQ as W,
  b5 as x,
  p as P,
  Q as q,
  l as _,
  q as U,
  eo as R,
  a5 as E,
  a3 as B,
  aK as $,
  cA as V,
  aN as j,
  j as L,
  E as M,
  cd as N,
  ce as D,
  cG as Q,
  dW as O,
  fr as F
} from "./DqA9KkXm.js";
import {
  D as Y
} from "./D6GBjViu.js";
import {
  u as z
} from "./Bb1gWbEh.js";
import {
  a as H
} from "./CeukYlQO.js";
import {
  reportQcPublishClick as K,
  reportQcPublishFail as G
} from "./YSNgqltX.js";
import {
  QC_BURY_TYPE as J,
  resolveQcBuryType as X
} from "./C1fV7jLR.js";
import {
  P as Z
} from "./Cjx5bttP.js";
import {
  S as ee,
  b as ae
} from "./DFXaFtBm.js";
const le = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHbSURBVFiF7Vi9SgNhEJzVgBYGhARM4QNYBPQRLCxSWApWQjqfx8I6L+A7aCHYWChYCApGULBIoRhJCmEt8m1yHud+u/ed2mSaPY6Zufn2fvbugDl0kIfMzKsANp3HuCaiV6fGBma+YD8uPMcwd4iZawBGAGoAzoyybQBjAHUi+vQEswRqhxXfOTQPQdO2ahYcmTZCvXFornLaKDyBtkK9dWiEa+7QNzDzLjO/l7hwy2LEzJ1sBk+H/h/M3Asr6Vbg1Q1ePY1n7VAtNVDGQ739Y4EeQ11PjjPzeNZIsUCymsXkOMBSzrMQsUBPoVbRoVbOsxDWDi0nx5l5jDWStUMtlWWDeLxopFggWU0VHVrJeRYiFkhWU0WHmjnPQlg7tKKybBCPYZKLDJ3UNFYfy5N6GAxLd4knr75Tr9RAg1CbKkuHBBqoLDg6lDEtA9FGX/Y9HfqTQJYpLibTQMy8B+Awoj8mopOwLaf7dwIB2AewE9H1AUgguSEqDdTI7DsAcBTRX2a2RRu9qC2B3kKtyw4iGgM4N2gFov2IET0XdUNl6VjLef0Iz22fMj5kOEcfjJZTJqvqMPNpyUDyoagOVmug+1BbSJ/6/RjB9LOBJ9/mKaMDAAZE5PkMn6MQXxfnPBd47veQAAAAAElFTkSuQmCC",
  te = {
    class: "modal-title"
  },
  se = {
    class: "tilte-item"
  },
  oe = {
    class: "title-text"
  },
  ue = {
    class: "count-text"
  },
  re = ["onClick"],
  ie = {
    class: "work-image"
  },
  ne = ["controls"],
  ce = ["src"],
  de = ["src"],
  pe = {
    class: "work-overlay"
  },
  ve = ["onClick"],
  me = {
    key: 0,
    class: "count-text"
  },
  he = I(e({
    __name: "MyWorks",
    props: {
      from: {
        default: "pc"
      },
      onSelectImages: {
        type: Function,
        default: () => {}
      },
      workItem: {
        default: () => ({})
      },
      source: {
        default: "userCenter"
      }
    },
    setup(e, {
      expose: I
    }) {
      const S = e,
        {
          getOutputs: T
        } = z(),
        A = a({
          current: 1,
          size: 10,
          total: 0
        }),
        C = l(!1),
        W = l(!1),
        x = l([]),
        P = l([]),
        q = e => {
          const a = x.value[e];
          !a.selected && R.value >= 8 || (a.selected = !a.selected)
        },
        _ = () => {
          C.value = !1, P.value = [], A.current = 1, A.total = 0, x.value = []
        },
        U = () => {
          const e = w(x.value).filter((e => e.selected));
          S.onSelectImages(e), _()
        },
        R = t((() => x.value.filter((e => e.selected)).length)),
        E = async (e = S.workItem) => {
          if (W.value) return;
          W.value = !0;
          let a = {
            size: A.size,
            current: A.current,
            outputIds: P.value
          };
          "workflow" === S.source ? a = {
            ...a,
            workflowId: e?.workflowId
          } : "webapp" === S.source && (a = {
            ...a,
            webappId: e?.webappId
          });
          const {
            records: l,
            total: t
          } = await T(a);
          l.forEach((e => {
            P.value.includes(e.id) ? e.selected = !0 : e.selected = !1
          })), x.value = [...x.value, ...l], A.total = t, W.value = !1
        }, B = e => {
          const {
            scrollTop: a,
            scrollHeight: l,
            clientHeight: t
          } = e.target;
          l - a - t < 50 && !W.value && x.value.length < A.total && (A.current += 1, E())
        };
      return I({
        show: async e => {
          let a = w(e).map((e => e.id));
          P.value = a, await E(), C.value = !0
        }
      }), (e, a) => {
        const l = k,
          t = u;
        return o(), s(t, {
          open: C.value,
          "onUpdate:open": a[0] || (a[0] = e => C.value = e),
          title: null,
          footer: null,
          width: 966,
          onCancel: _,
          class: r("pc" === S.from ? "my-works-modal" : "my-works-modal-mobile")
        }, {
          default: i((() => [n("div", te, ["h5" === S.from ? (o(), c("div", {
            key: 0,
            class: "return-item",
            onClick: _
          }, [p(v(m))])) : d("", !0), n("div", se, [n("span", oe, h(e.$t("WorksSquare.MyWorks")), 1), n("span", ue, "(" + h(R.value) + "/8)", 1)]), "h5" === S.from ? (o(), c("div", {
            key: 1,
            class: "cacel-item",
            onClick: _
          }, h(e.$t("Cancel")), 1)) : d("", !0)]), n("div", {
            class: r(["works-container", {
              "h5-container": "h5" === S.from
            }]),
            onScroll: B
          }, [n("div", {
            class: r(["works-grid", {
              "h5-grid": "h5" === S.from
            }])
          }, [(o(!0), c(g, null, f(x.value, ((e, l) => {
            return o(), c("div", {
              key: l,
              class: r(["work-item", {
                selected: e.selected,
                disabled: !e.selected && R.value >= 8,
                "h5-item": "h5" === S.from
              }]),
              onClick: e => q(l)
            }, [n("div", ie, ["mp4" === e?.outputType ? (o(), c("video", {
              key: 0,
              class: "video-item",
              width: "100%",
              height: "auto",
              "webkit-playsinline": "",
              playsInline: "",
              "x5-playsinline": "",
              "t7-video-player-type": "inline",
              "x5-video-player-type": "h5-page",
              "x-webkit-airplay": "allow",
              disablePictureInPicture: "",
              controls: "h5" !== S.from,
              preload: "metadata"
            }, [n("source", {
              src: e?.fileUrl,
              type: "video/mp4"
            }, null, 8, ce)], 8, ne)) : d("", !0), (t = e, "png" === t.outputType || "jpg" === t.outputType || "jpeg" === t.outputType || "bmp" === t.outputType || "gif" === t.outputType || "webp" === t.outputType ? (o(), c("img", {
              key: 1,
              src: e?.fileUrl,
              alt: "work"
            }, null, 8, de)) : d("", !0)), n("div", pe, [n("div", {
              class: r(["select-dot", {
                active: e.selected
              }]),
              onClick: b((e => q(l)), ["stop"])
            }, a[1] || (a[1] = [n("div", {
              class: "check-icon"
            }, null, -1)]), 10, ve)])])], 10, re);
            var t
          })), 128))], 2)], 34), n("div", {
            class: r(["action-buttons", {
              "h5-buttons": "h5" === S.from
            }])
          }, ["h5" === S.from ? (o(), c("span", me, h(R.value) + "/8", 1)) : d("", !0), "h5" !== S.from ? (o(), s(l, {
            key: 1,
            class: "cancel-btn",
            onClick: _
          }, {
            default: i((() => [y(h(e.$t("Cancel")), 1)])),
            _: 1
          })) : d("", !0), p(l, {
            type: "primary",
            class: "confirm-btn",
            onClick: U
          }, {
            default: i((() => [y(h(e.$t("Confirm")), 1)])),
            _: 1
          })], 2)])),
          _: 1
        }, 8, ["open", "class"])
      }
    }
  }), [
    ["__scopeId", "data-v-3cd1c6b4"]
  ]),
  ge = {
    class: "rh-select-tag"
  },
  fe = {
    class: "item-name"
  },
  ke = ["onClick"],
  ye = {
    class: "title"
  },
  we = {
    class: "r-box"
  },
  be = ["onClick"],
  Ie = I(e({
    name: "RhSelectTag",
    __name: "RhSelectTag",
    props: S({
      maxSelectCount: {
        default: 3
      },
      rang: {
        default: "MODEL"
      },
      source: {
        default: ""
      }
    }, {
      modelValue: {
        default: () => []
      },
      modelModifiers: {}
    }),
    emits: ["update:modelValue"],
    setup(e) {
      const {
        apiTagTree: a
      } = T();
      A();
      const u = C(),
        i = l(null),
        {
          top: p,
          left: m,
          width: k
        } = W(i),
        y = t((() => ({
          position: "absolute",
          top: `${p.value+40}px`,
          left: `${m.value}px`,
          width: `${k.value}px`
        }))),
        w = x(e, "modelValue");
      t((() => {
        let e = [];
        S.value.map((a => {
          e.push(...a.childTags)
        }));
        let a = w.value.map((a => e.find((e => e.id === a))));
        return a.length ? a : []
      }));
      const {
        proxy: b
      } = P(), {
        t: I
      } = q();
      _(), U((() => {
        let e = u.query.id || "";
        e && (e = e.split(","), w.value = e)
      }));
      const S = l([]),
        V = l(null),
        j = l(!1);
      l(""), l(), t((() => (S.value.unshift({
        id: "all",
        name: I("All"),
        childTags: []
      }), S.value))), R(V, (e => {
        j.value = !1
      }));
      return (async () => {
        S.value = await a({
          rang: e.rang,
          source: e.source
        })
      })(), (a, l) => (o(), c("div", ge, [n("div", {
        class: "input",
        onClick: l[0] || (l[0] = e => j.value = !0),
        ref_key: "myElement",
        ref: i
      }, [(o(!0), c(g, null, f(w.value, (e => (o(), c("div", {
        class: "item-selected",
        key: e?.id
      }, [n("div", fe, h(e?.name), 1), n("div", {
        class: "item-close",
        onClick: a => {
          return l = e, console.log("model.value", w.value), console.log("typeof", typeof w.value), void(w.value?.length ? w.value = w.value.filter((e => e.id !== l.id)) : w.value = [l]);
          var l
        }
      }, null, 8, ke)])))), 128))], 512), (o(), s(E, {
        to: "body"
      }, [v(j) ? (o(), c("div", {
        key: 0,
        class: "list-tag-select-drop",
        ref_key: "target",
        ref: V,
        style: B(v(y))
      }, [(o(!0), c(g, null, f(v(S), (a => (o(), c("div", {
        class: "category",
        key: a.id
      }, [n("div", ye, h(a.name), 1), n("div", we, [(o(!0), c(g, null, f(a?.childTags ?? [], (a => (o(), c("div", {
        class: r(["item", {
          "item-active": w.value?.some?.((e => e.id === a.id))
        }]),
        onClick: l => (a => {
          if (w.value?.length)
            if (w.value.some((e => e.id === a.id))) w.value = w.value.filter((e => e.id !== a.id));
            else {
              if (w.value?.length >= e.maxSelectCount) return $.error(I("TagSelectMaxCount")?.replace?.("$", e.maxSelectCount));
              w.value = [...w.value, a]
            }
          else w.value = [a]
        })(a),
        key: a.id
      }, h(a.name), 11, be)))), 128))])])))), 128))], 4)) : d("", !0)]))]))
    }
  }), [
    ["__scopeId", "data-v-610578e9"]
  ]),
  Se = "" + new URL("video-play.CdBItOlV.png", import.meta.url).href,
  Te = {
    class: "section"
  },
  Ae = {
    class: "required-label"
  },
  Ce = {
    class: "upload-hint"
  },
  We = {
    class: "image-upload-area"
  },
  xe = {
    class: "image-item"
  },
  Pe = ["src"],
  qe = ["src"],
  _e = {
    class: "delete-btn"
  },
  Ue = ["onClick"],
  Re = ["src"],
  Ee = {
    key: 3,
    class: "red-overlay"
  },
  Be = {
    class: "image-item"
  },
  $e = {
    key: 0,
    class: "video-item",
    width: "100%",
    height: "auto",
    "webkit-playsinline": "",
    playsInline: "",
    "x5-playsinline": "",
    "t7-video-player-type": "inline",
    "x5-video-player-type": "h5-page",
    "x-webkit-airplay": "allow",
    disablePictureInPicture: "",
    controls: !1,
    preload: "metadata"
  },
  Ve = ["src"],
  je = ["src"],
  Le = {
    class: "delete-btn"
  },
  Me = ["onClick"],
  Ne = ["src"],
  De = {
    key: 3,
    class: "red-overlay"
  },
  Qe = {
    class: "upload-hint upload-hint-bottom"
  },
  Oe = {
    class: "section"
  },
  Fe = {
    class: "required-label section-title"
  },
  Ye = {
    class: "section"
  },
  ze = {
    class: "required-label"
  },
  He = {
    class: "section"
  },
  Ke = {
    class: "required-label"
  },
  Ge = {
    key: 0,
    class: "team-select-wrap",
    style: {
      "margin-top": "12px"
    }
  },
  Je = {
    class: "required-label",
    style: {
      "margin-bottom": "8px"
    }
  },
  Xe = {
    key: 0,
    class: "team-select-wrap",
    style: {
      "margin-top": "12px"
    }
  },
  Ze = {
    class: "section-label",
    style: {
      "margin-bottom": "8px"
    }
  },
  ea = {
    class: "folder-hint"
  },
  aa = {
    class: "publish-btn"
  },
  la = I(e({
    __name: "index",
    props: {
      from: {
        default: "pc"
      },
      source: {
        default: "userCenter"
      }
    },
    emits: ["refresh", "close"],
    setup(e, {
      expose: m,
      emit: I
    }) {
      const {
        proxy: S
      } = P(), {
        t: A
      } = q();
      T();
      const {
        publish: W,
        getWorksDetailById: x,
        creationImageTag: _
      } = z(), {
        publishToSpace: U,
        getFolderList: R,
        getContentTeams: E
      } = V(), B = j(), te = C(), se = t((() => {
        const e = te.query.teamId;
        return "string" == typeof e && e ? e : ""
      })), oe = e, ue = I, re = l(), ie = l(!1), ne = l(!1), ce = l(void 0), de = l(void 0), pe = l(), ve = l(), me = l(""), ge = l(""), fe = l(null), ke = a({
        outputs: [],
        intro: "",
        state: 1,
        creationId: "",
        publishScope: "community",
        selectedTeamIds: []
      }), ye = t((() => "team" === ke.publishScope || "both" === ke.publishScope)), we = e => document.body || e.parentElement || e, be = t((() => B.teams.map((e => ({
        label: e.teamName || e.name,
        value: String(e.teamId),
        roleLabel: "ADMIN" === e.role ? A("Team.RoleAdmin") : A("Team.RoleMember")
      }))))), la = t({
        get: () => ke.selectedTeamIds[0],
        set: e => {
          ke.selectedTeamIds = e ? [String(e)] : []
        }
      }), ta = l(void 0), sa = l(void 0), oa = l([]), ua = l(!1), ra = t((() => ye.value && 1 === ke.selectedTeamIds.length));
      L((() => ke.selectedTeamIds), (e => {
        ta.value = void 0, oa.value = [], 1 === e.length && (async e => {
          ua.value = !0;
          try {
            const a = await R({
              teamId: e,
              contentType: "CREATION",
              pageSize: 100
            });
            oa.value = a?.records || []
          } catch (a) {
            console.error("fetchFolders error", a), oa.value = []
          } finally {
            ua.value = !1
          }
        })(e[0])
      }), {
        deep: !0
      }), L(oa, (e => {
        if (!sa.value || 0 === e.length) return;
        e.some((e => String(e.id) === sa.value)) && (ta.value = sa.value), sa.value = void 0
      }));
      const ia = t((() => {
        const e = [{
          label: A("WorksSquare.PublishToCommunity"),
          value: "community"
        }, {
          label: A("WorksSquare.Private"),
          value: "private"
        }];
        return B.hasAnyTeam && e.push({
          label: A("WorksSquare.PublishToTeam"),
          value: "team"
        }, {
          label: A("WorksSquare.PublishToBoth"),
          value: "both"
        }), e
      }));
      L((() => ke.publishScope), (e => {
        ke.state = "community" === e || "both" === e ? 1 : 0
      }), {
        immediate: !0
      }), M((async () => {
        0 === B.teams.length && await B.fetchTeams()
      }));
      const na = {},
        ca = e => {
          if (!e) return !1;
          return "mp4" === String(e.outputType ?? "").trim().toLowerCase() || H(e)
        },
        da = ["png", "jpg", "jpeg", "bmp", "gif", "webp"],
        pa = e => {
          if (!e) return !1;
          if (ca(e)) return !1;
          const a = String(e.outputType ?? "").trim().toLowerCase();
          if (a.startsWith("image/")) return !0;
          if (da.includes(a)) return !0;
          const l = String(e.fileUrl || e.url || "").split("?")[0].toLowerCase().split(".").pop() || "";
          return da.includes(l)
        },
        va = e => {
          if (!e) return "";
          const a = e.includes("?") ? "&" : "?";
          return `${e}${a}ci-process=snapshot&time=0&format=jpg`
        },
        ma = (e = []) => e.map(((e, a) => ((e, a = 0) => {
          const l = e?.id ?? e?.outputId,
            t = e?.outputId ?? e?.id,
            s = e?.fileUrl ?? e?.url ?? "",
            o = e?._publishRowKey ?? `${a}:${String(t??l??"")}:${String(s)}`;
          return {
            ...e,
            id: null != l ? String(l) : void 0,
            outputId: null != t ? String(t) : void 0,
            _publishRowKey: o
          }
        })(e, a))),
        ha = e => {
          if (!fe.value) return !1;
          const a = String(fe.value ?? ""),
            l = String(e?.id ?? ""),
            t = String(e?.outputId ?? ""),
            s = !(!a || l !== a && t !== a);
          return s && console.debug("[PublishWorks][isHighlighted] match", {
            target: a,
            item: e
          }), s
        },
        ga = () => {
          ke.publishScope = "community", ke.selectedTeamIds = [], ta.value = void 0, sa.value = void 0, oa.value = []
        },
        fa = () => {
          ce.value = void 0, de.value = void 0, ne.value = !1, fe.value = null, ga(), ue("close")
        };
      const ka = e => {
          ke.outputs = ma(e)
        },
        ya = () => {
          ke.outputs.length >= 8 ? $.warning(A("WorksSquare.MaxWorksLimit")) : re.value?.show(ke.outputs || [])
        },
        wa = e => {
          ke.outputs.splice(e, 1)
        },
        ba = async () => {
          try {
            if (ye.value && 0 === ke.selectedTeamIds.length) return void $.warning(A("WorksSquare.SelectTeamRequired"));
            ie.value = !0, await pe.value.validate(), ve.value && ve.value.taskType === F.FAST_WEBAPP && K({
              TaskID: String(ve.value.taskId ?? ve.value.id ?? ""),
              Type: Ia(ve.value),
              Channel: ke.publishScope
            });
            let a = JSON.parse(JSON.stringify(w(ke)));
            a.outputs = ke.outputs.map(((e, a) => ({
              outputId: e.outputId || e.id,
              seq: a
            }))), ge.value && ("webapp" === ge.value ? a.webappId = me.value : a.workflowId = me.value);
            const l = await W(a);
            if (l && (915 == l.code || l?.data?.outputId || l?.outputId)) {
              const e = l?.msg,
                a = l?.data?.outputId || l?.outputId;
              return e && $.warning(e), fe.value = a ? String(a) : null, Sa(l?.code, e), void(ie.value = !1)
            }
            const t = l?.id || l?.creationId || l;
            if (t) {
              const a = "team" === ke.publishScope || "both" === ke.publishScope;
              try {
                await U({
                  teamIds: a ? ke.selectedTeamIds : [],
                  contentType: "CREATION",
                  contentId: String(t),
                  alsoToCommunity: "both" === ke.publishScope,
                  folderId: a && ta.value ? ta.value : void 0
                })
              } catch (e) {
                return console.error("作品同步团队空间状态失败", e), $.warning(A("Ai.TeamSpacePublishFailed")), void(ie.value = !1)
              }
            }
            $.success(A("WorksSquare.PublishSuccess")), ue("refresh"), fa(), ie.value = !1
          } catch (a) {
            const e = a && (a.response?.data || a.data) || a,
              l = e?.code;
            if (915 == l || e?.data?.outputId || e?.outputId) {
              const a = e?.msg,
                l = e?.data?.outputId || e?.outputId;
              a && $.warning(a), fe.value = l ? String(l) : null
            }
            Sa(l, e?.msg ?? a?.message), ie.value = !1
          }
        }, Ia = e => e ? X(e.bindingCategoryId ?? e.type, J.IMAGE) : J.IMAGE, Sa = (e, a) => {
          try {
            const l = ve.value;
            if (!l || l.taskType !== F.FAST_WEBAPP) return;
            G({
              TaskID: String(l.taskId ?? l.id ?? ""),
              Type: Ia(l),
              Channel: ke.publishScope,
              ErrorCode: e,
              ErrorMsg: "string" == typeof a ? a : void 0
            })
          } catch (l) {
            console.warn("[PublishWorks] reportQcPublishFailureSafe error:", l)
          }
        };
      M((() => {}));
      const Ta = async (e, a, l) => {
        let t = {};
        switch (e) {
          case "workflow":
            t = {
              workflowId: a
            };
            break;
          case "webapp":
            t = {
              webappId: a
            };
            break;
          case "output":
            t = {
              outputId: a
            }
        }
        const s = await _(t);
        s && (ke.tags = s)
      }, Aa = async e => {
        try {
          const l = await x({
            creationId: e
          });
          ke.outputs = l.creationShowreelInfo.map((e => ({
            outputType: e.fileType,
            fileUrl: e.fileUrl,
            id: e.outputId,
            outputId: e.outputId
          }))) || [], ke.intro = l.intro || "", ke.tags = l.tags, ke.state = l.state, ke.creationId = e, me.value = l.webappId || l.workflowId, ge.value = l.webappId ? "webapp" : l.workflowId ? "workflow" : "", ke.publishScope = 0 === l.state ? "private" : "community";
          try {
            const a = await E({
                contentId: e,
                contentType: "CREATION",
                ...se.value ? {
                  contextTeamId: se.value
                } : {}
              }),
              l = a?.teamIds || [],
              t = !!a?.alsoToCommunity;
            l.length > 0 && (ke.publishScope = t ? "both" : "team", ke.selectedTeamIds = [l[0]], a?.folderId && (sa.value = String(a.folderId)))
          } catch (a) {
            console.error("获取作品团队发布状态失败", a)
          }
          return l
        } catch (l) {
          console.warn(l)
        }
      };
      return m({
        show: async (e, a = "add", l = !1) => {
          if (ce.value = void 0, de.value = void 0, fe.value = null, ga(), e.taskType === F.FAST_WEBAPP || l) return ke.outputs = ma(e.outputList || [e]), Ta("output", e.id), ne.value = !0, void(ve.value = e);
          "edit" === a ? await Aa(e.id) : e.id ? (ke.outputs = ma([e]), Ta("output", e.id)) : e.id || !e.webappId && !e.workflowId || (e.webappId ? (me.value = e.webappId, ge.value = "webapp", Ta("webapp", e.webappId)) : e.workflowId && (me.value = e.workflowId, ge.value = "workflow", Ta("workflow", e.workflowId))), ne.value = !0, ve.value = e, console.log("[PublishWorks][show]", {
            params: e,
            outputs: w(ke.outputs)
          })
        },
        close: fa,
        forceClose: function() {
          ce.value = "", de.value = "", ne.value = !1, fe.value = null, ga(), ue("close")
        }
      }), (e, a) => {
        const l = D,
          t = Q,
          m = ee,
          w = ae,
          I = k,
          S = N,
          T = u;
        return o(), s(T, {
          open: ne.value,
          "onUpdate:open": a[7] || (a[7] = e => ne.value = e),
          title: e.$t("WorksSquare.PublishWork"),
          footer: null,
          width: "pc" === oe.from ? "744px" : "100%",
          "transition-name": ce.value,
          "mask-transition-name": de.value,
          onCancel: fa,
          maskStyle: {
            backgroundColor: "rgba(0, 0, 0, 0.8)"
          },
          "z-index": "pc" === oe.from ? 1e3 : 1200,
          class: r("pc" === oe.from ? "publish-works-modal" : "publish-works-h5-modal")
        }, {
          default: i((() => [p(S, {
            ref_key: "formRef",
            ref: pe,
            model: ke,
            rules: na,
            class: "publish-content"
          }, {
            default: i((() => [n("div", Te, [n("div", Ae, h(e.$t("WorksSquare.SelectWorks")) + " (" + h(ke.outputs.length) + "/8) ", 1), n("div", Ce, h(e.$t("WorksSquare.WarningText")), 1), p(l, {
              name: "images"
            }, {
              default: i((() => [n("div", We, ["pc" === oe.from ? (o(), c(g, {
                key: 0
              }, [p(v(Y), {
                modelValue: ke.outputs,
                "onUpdate:modelValue": a[0] || (a[0] = e => ke.outputs = e),
                animation: 150,
                "item-key": "_publishRowKey",
                class: "draggable-container"
              }, {
                item: i((({
                  element: e,
                  index: a
                }) => [n("div", xe, [ca(e) ? (o(), c("img", {
                  key: 0,
                  src: va(e?.fileUrl),
                  class: "video-item",
                  alt: ""
                }, null, 8, Pe)) : d("", !0), pa(e) ? (o(), c("img", {
                  key: 1,
                  src: e.fileUrl,
                  alt: "selected work"
                }, null, 8, qe)) : d("", !0), n("div", _e, [n("img", {
                  class: "del-icon",
                  src: le,
                  alt: "selected work",
                  onClick: b((() => wa(a)), ["stop"])
                }, null, 8, Ue)]), ca(e) ? (o(), c("img", {
                  key: 2,
                  src: v(Se),
                  class: "video-icon"
                }, null, 8, Re)) : d("", !0), ha(e) ? (o(), c("div", Ee)) : d("", !0)])])),
                _: 1
              }, 8, ["modelValue"]), ke.outputs.length < 8 ? (o(), c("div", {
                key: 0,
                class: "upload-btn",
                onClick: ya
              }, [p(v(Z))])) : d("", !0)], 64)) : (o(), c(g, {
                key: 1
              }, [p(v(Y), {
                modelValue: ke.outputs,
                "onUpdate:modelValue": a[1] || (a[1] = e => ke.outputs = e),
                animation: 150,
                "item-key": "_publishRowKey",
                class: "draggable-container",
                delay: 180,
                "delay-on-touch-only": !0,
                "touch-start-threshold": 6
              }, {
                item: i((({
                  element: e,
                  index: a
                }) => [n("div", Be, [ca(e) ? (o(), c("video", $e, [n("source", {
                  src: e?.fileUrl,
                  type: "video/mp4"
                }, null, 8, Ve)])) : d("", !0), pa(e) ? (o(), c("img", {
                  key: 1,
                  src: e?.fileUrl,
                  alt: "selected work"
                }, null, 8, je)) : d("", !0), n("div", Le, [n("img", {
                  class: "del-icon",
                  src: le,
                  alt: "selected work",
                  onClick: b((() => wa(a)), ["stop"])
                }, null, 8, Me)]), ca(e) ? (o(), c("img", {
                  key: 2,
                  src: v(Se),
                  class: "video-icon"
                }, null, 8, Ne)) : d("", !0), ha(e) ? (o(), c("div", De)) : d("", !0)])])),
                _: 1
              }, 8, ["modelValue"]), ke.outputs.length < 8 ? (o(), c("div", {
                key: 0,
                class: "upload-btn",
                onClick: ya
              }, [p(v(Z))])) : d("", !0)], 64))])])),
              _: 1
            }), n("div", Qe, h(e.$t("WorksSquare.DragWorks")), 1)]), n("div", Oe, [n("div", Fe, h(e.$t("WorksSquare.WorkOverview")), 1), p(l, {
              name: "intro",
              rules: [{
                required: !0,
                message: e.$t("WorksSquare.WorkOverviewPlaceholder")
              }]
            }, {
              default: i((() => [p(t, {
                value: ke.intro,
                "onUpdate:value": a[2] || (a[2] = e => ke.intro = e),
                maxLength: 200,
                placeholder: e.$t("WorksSquare.WorkOverviewPlaceholder"),
                rows: 5
              }, null, 8, ["value", "placeholder"])])),
              _: 1
            }, 8, ["rules"])]), n("div", Ye, [n("div", ze, h(e.$t("WorksSquare.Work Tags")), 1), p(l, {
              name: "tags"
            }, {
              default: i((() => [p(Ie, {
                modelValue: ke.tags,
                "onUpdate:modelValue": a[3] || (a[3] = e => ke.tags = e),
                rang: "CREATION",
                source: "creationPublish",
                componentType: "form"
              }, null, 8, ["modelValue"])])),
              _: 1
            })]), n("div", He, [n("div", Ke, h(e.$t("WorksSquare.PublishScope")), 1), p(l, {
              name: "state"
            }, {
              default: i((() => [p(m, {
                value: ke.publishScope,
                "onUpdate:value": a[4] || (a[4] = e => ke.publishScope = e),
                class: "rh-select",
                options: ia.value,
                style: {
                  width: "260px"
                },
                popupClassName: "publish-works-select-dropdown",
                getPopupContainer: we
              }, {
                suffixIcon: i((() => [p(v(O), {
                  class: "rh-select-arrow"
                })])),
                _: 1
              }, 8, ["value", "options"]), ye.value ? (o(), c("div", Ge, [n("div", Je, h(e.$t("WorksSquare.SelectTeam")), 1), p(m, {
                value: la.value,
                "onUpdate:value": a[5] || (a[5] = e => la.value = e),
                class: "rh-select",
                style: {
                  width: "260px"
                },
                placeholder: e.$t("WorksSquare.SelectTeam"),
                popupClassName: "publish-works-select-dropdown",
                getPopupContainer: we,
                allowClear: ""
              }, {
                suffixIcon: i((() => [p(v(O), {
                  class: "rh-select-arrow"
                })])),
                default: i((() => [(o(!0), c(g, null, f(be.value, (e => (o(), s(w, {
                  key: e.value,
                  value: e.value
                }, {
                  default: i((() => [y(h(e.label) + " (" + h(e.roleLabel) + ") ", 1)])),
                  _: 2
                }, 1032, ["value"])))), 128))])),
                _: 1
              }, 8, ["value", "placeholder"]), ra.value ? (o(), c("div", Xe, [n("div", Ze, h(e.$t("Ai.SelectFolder")), 1), p(m, {
                value: ta.value,
                "onUpdate:value": a[6] || (a[6] = e => ta.value = e),
                class: "rh-select",
                style: {
                  width: "260px"
                },
                placeholder: e.$t("Ai.SelectFolderPlaceholder"),
                popupClassName: "publish-works-select-dropdown",
                getPopupContainer: we,
                loading: ua.value,
                allowClear: ""
              }, {
                suffixIcon: i((() => [p(v(O), {
                  class: "rh-select-arrow"
                })])),
                default: i((() => [(o(!0), c(g, null, f(oa.value, (e => (o(), s(w, {
                  key: e.id,
                  value: String(e.id)
                }, {
                  default: i((() => [y(h(e.name), 1)])),
                  _: 2
                }, 1032, ["value"])))), 128))])),
                _: 1
              }, 8, ["value", "placeholder", "loading"]), n("div", ea, h(e.$t("Ai.SelectFolderHint")), 1)])) : d("", !0)])) : d("", !0)])),
              _: 1
            })]), n("div", aa, [p(I, {
              disabled: !ke.outputs.length,
              type: "primary",
              loading: ie.value,
              class: "custom-publish-btn",
              onClick: ba
            }, {
              default: i((() => [y(h(e.$t("WorksSquare.Publish")), 1)])),
              _: 1
            }, 8, ["disabled", "loading"])])])),
            _: 1
          }, 8, ["model"]), p(he, {
            ref_key: "myWorksRef",
            ref: re,
            onSelectImages: ka,
            from: e.from,
            workItem: ve.value,
            source: e.source
          }, null, 8, ["from", "workItem", "source"])])),
          _: 1
        }, 8, ["open", "title", "width", "transition-name", "mask-transition-name", "z-index", "class"])
      }
    }
  }), [
    ["__scopeId", "data-v-5f226c01"]
  ]);
export {
  la as P, Ie as R
};
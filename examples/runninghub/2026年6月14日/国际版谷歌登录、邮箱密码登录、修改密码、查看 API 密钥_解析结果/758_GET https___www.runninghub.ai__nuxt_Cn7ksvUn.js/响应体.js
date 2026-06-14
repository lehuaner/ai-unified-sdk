import {
  a6 as t,
  bA as a,
  C as e,
  r as o,
  E as n,
  D as s,
  v as i,
  e as r,
  o as c,
  K as l,
  Y as h,
  Z as d,
  $ as M,
  h as p,
  X as m,
  a0 as f,
  a3 as u,
  a4 as y,
  S as g,
  O as b
} from "./DqA9KkXm.js";
import {
  Vector3 as w,
  Raycaster as v,
  Scene as I,
  FogExp2 as x,
  PerspectiveCamera as A,
  WebGLRenderer as S,
  Mesh as T,
  PlaneGeometry as E,
  MeshBasicMaterial as R,
  BufferGeometry as P,
  BufferAttribute as N,
  PointsMaterial as C,
  AdditiveBlending as k,
  Points as _,
  SphereGeometry as D,
  Vector2 as z,
  CanvasTexture as j
} from "./ZFEOZDfe.js";
import {
  OrbitControls as F
} from "./y99myTsR.js";
import {
  convertCategoryTypeToApiType as O
} from "./DsArxQDg.js";
const $ = {
    class: "cosmos-root"
  },
  G = {
    class: "cosmos-panel__type"
  },
  L = ["title"],
  U = ["title"],
  W = .08,
  q = .72,
  H = 25e3,
  V = b(t({
    __name: "CosmosBackground",
    setup(t, {
      expose: b
    }) {
      const V = new w(0, 600, 1800),
        B = new w(0, 0, 0),
        X = a(),
        {
          skuList: Y
        } = e();
      let K = [];
      const Z = o(null),
        Q = o(null),
        J = o(!1),
        tt = o(null);

      function at() {
        const t = tt.value;
        t?.skuId ? X.push({
          name: "apiDetail",
          params: {
            id: t.skuId
          },
          query: O(t.categoryType)
        }) : et()
      }

      function et() {
        if (J.value = !1, "DETAIL" === dt) {
          dt = "TRANSITIONING", Mt = null, it.enabled = !1, it.autoRotate = !1, wt.copy(V), vt.copy(B);
          for (const a of lt) a.points.visible = !1;
          const t = Q.value;
          t && (t.style.display = "block")
        }
      }
      let ot = null,
        nt = null,
        st = null,
        it = null,
        rt = null,
        ct = null,
        lt = [],
        ht = [],
        dt = "UNIVERSE",
        Mt = null,
        pt = !0,
        mt = 0;
      const ft = new z(-999, -999),
        ut = new w(-9999, -9999, -9999),
        yt = new v;
      let gt = !1;
      const bt = new z,
        wt = (new w).copy(V),
        vt = (new w).copy(B);

      function It(t, a, e, o, n, s) {
        a[3 * e] = o, a[3 * e + 1] = n, a[3 * e + 2] = s, t[3 * e] = Math.random() - .5, t[3 * e + 1] = Math.random() - .5, t[3 * e + 2] = Math.random() - .5
      }
      const xt = {
        galaxy(t, a, e) {
          const o = Math.floor(.15 * e);
          for (let n = 0; n < e; n++) {
            let e, s, i;
            if (n < o) {
              const t = Math.random() * Math.PI * 2,
                a = Math.acos(2 * Math.random() - 1),
                o = 25 * Math.cbrt(Math.random());
              e = o * Math.sin(a) * Math.cos(t), s = o * Math.sin(a) * Math.sin(t) * .3, i = o * Math.cos(a)
            } else {
              const t = 2 * Math.PI / 4 * (n % 4),
                a = 15 + 150 * Math.random(),
                o = t + .025 * a,
                r = 70 / (.1 * a + 1);
              e = a * Math.cos(o) + (Math.random() - .5) * r, s = (Math.random() - .5) * r * .2, i = a * Math.sin(o) + (Math.random() - .5) * r
            }
            It(t, a, n, e, s, i)
          }
        },
        blackhole(t, a, e) {
          const o = Math.floor(.15 * e);
          for (let n = 0; n < e; n++) {
            let e, s, i;
            if (n < o) {
              const t = Math.random() * Math.PI * 2,
                a = Math.acos(2 * Math.random() - 1),
                o = 25 + 2 * Math.random();
              e = o * Math.sin(a) * Math.cos(t), s = o * Math.sin(a) * Math.sin(t), i = o * Math.cos(a)
            } else {
              const t = 28 + 135 * Math.pow(Math.random(), 2.5),
                a = Math.random() * Math.PI * 2;
              e = t * Math.cos(a), s = (Math.random() - .5) * (t - 25) * .06, i = t * Math.sin(a);
              const o = .35,
                n = s * Math.cos(o) - i * Math.sin(o),
                r = s * Math.sin(o) + i * Math.cos(o);
              s = n, i = r
            }
            It(t, a, n, e, s, i)
          }
        },
        nebula(t, a, e) {
          const o = Array.from({
            length: 7
          }, (() => ({
            x: 160 * (Math.random() - .5),
            y: 120 * (Math.random() - .5),
            z: 160 * (Math.random() - .5),
            size: 40 + 60 * Math.random()
          })));
          for (let n = 0; n < e; n++) {
            const e = o[Math.floor(Math.random() * o.length)],
              s = Math.random() * Math.PI * 2,
              i = Math.acos(2 * Math.random() - 1),
              r = Math.pow(Math.random(), 1.5) * e.size;
            It(t, a, n, e.x + r * Math.sin(i) * Math.cos(s), e.y + r * Math.sin(i) * Math.sin(s), e.z + r * Math.cos(i))
          }
        },
        quasar(t, a, e) {
          const o = Math.floor(.3 * e);
          for (let n = 0; n < e; n++) {
            let e, s, i;
            if (n < o) {
              const t = 35 * Math.pow(Math.random(), 2),
                a = Math.random() * Math.PI * 2;
              e = t * Math.cos(a), s = 4 * (Math.random() - .5), i = t * Math.sin(a)
            } else {
              const t = Math.random() > .5;
              s = 220 * Math.pow(Math.random(), 1.5) * (t ? 1 : -1);
              const a = Math.random() * (2 + .12 * Math.abs(s)),
                o = Math.random() * Math.PI * 2;
              e = a * Math.cos(o), i = a * Math.sin(o)
            }
            It(t, a, n, e, s, i)
          }
        },
        wormhole(t, a, e) {
          for (let o = 0; o < e; o++) {
            const e = 300 * (Math.random() - .5),
              n = 18 + .2 * Math.pow(Math.abs(e), 1.2),
              s = Math.random() * Math.PI * 2 + .025 * e,
              i = 4 + .02 * Math.abs(e);
            It(t, a, o, n * Math.cos(s) + (Math.random() - .5) * i, n * Math.sin(s) + (Math.random() - .5) * i, e)
          }
        },
        globularCluster(t, a, e) {
          for (let o = 0; o < e; o++) {
            const e = 30 * Math.sqrt(-2 * Math.log(1 - Math.random())),
              n = Math.random() * Math.PI * 2,
              s = Math.acos(2 * Math.random() - 1);
            It(t, a, o, e * Math.sin(s) * Math.cos(n), e * Math.sin(s) * Math.sin(n), e * Math.cos(s))
          }
        },
        supernova(t, a, e) {
          for (let o = 0; o < e; o++) {
            const e = 70 + 50 * Math.random(),
              n = 2 * Math.random() * Math.PI,
              s = Math.acos(2 * Math.random() - 1),
              i = e + Math.sin(6 * n) * Math.cos(5 * s) * 20;
            It(t, a, o, i * Math.sin(s) * Math.cos(n), i * Math.sin(s) * Math.sin(n), i * Math.cos(s))
          }
        },
        binary(t, a, e) {
          for (let o = 0; o < e; o++) {
            let e, n, s;
            const i = Math.random();
            if (i < .35) {
              const t = 25 * Math.cbrt(Math.random()),
                a = Math.random() * Math.PI * 2,
                o = Math.acos(2 * Math.random() - 1);
              e = 60 + t * Math.sin(o) * Math.cos(a), n = t * Math.sin(o) * Math.sin(a), s = t * Math.cos(o)
            } else if (i < .7) {
              const t = 20 * Math.cbrt(Math.random()),
                a = Math.random() * Math.PI * 2,
                o = Math.acos(2 * Math.random() - 1);
              e = t * Math.sin(o) * Math.cos(a) - 60, n = t * Math.sin(o) * Math.sin(a), s = t * Math.cos(o)
            } else {
              const t = Math.random() * Math.PI * 2;
              e = 60 * Math.cos(t), n = 15 * (Math.random() - .5), s = 30 * Math.sin(2 * t) + 15 * (Math.random() - .5)
            }
            It(t, a, o, e, n, s)
          }
        }
      };

      function At() {
        const t = Z.value,
          a = Q.value;
        if (!t || !a) return;
        const e = t.offsetWidth,
          o = t.offsetHeight;
        nt = new I, nt.fog = new x(131587, 3e-4), st = new A(50, e / o, .1, 1e4), st.position.copy(V), ot = new S({
          antialias: !0,
          alpha: !0,
          powerPreference: "high-performance"
        }), ot.setSize(e, o), ot.setPixelRatio(Math.min(window.devicePixelRatio, 2)), ot.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;", t.appendChild(ot.domElement), it = new F(st, ot.domElement), it.enableDamping = !0, it.dampingFactor = .05, it.enableZoom = !1, it.maxDistance = 5e3, it.minDistance = 100, it.target.copy(B), it.saveState(), ct = new T(new E(2e4, 2e4), new R({
          visible: !1
        })), nt.add(ct);
        const n = function() {
            const t = document.createElement("canvas");
            t.width = 32, t.height = 32;
            const a = t.getContext("2d"),
              e = a.createRadialGradient(16, 16, 0, 16, 16, 16);
            return e.addColorStop(0, "rgba(255,255,255,1)"), e.addColorStop(.15, "rgba(255,255,255,0.8)"), e.addColorStop(1, "rgba(255,255,255,0)"), a.fillStyle = e, a.fillRect(0, 0, 32, 32), new j(t)
          }(),
          s = [{
            type: "Spiral Galaxy",
            generate: xt.galaxy,
            desc: "A massive rotating spiral disk."
          }, {
            type: "Supermassive Black Hole",
            generate: xt.blackhole,
            desc: "A dense region with an accretion disk and photon ring."
          }, {
            type: "Nebula",
            generate: xt.nebula,
            desc: "A vast, chaotic cloud of star-forming gas and cosmic dust."
          }, {
            type: "Quasar",
            generate: xt.quasar,
            desc: "An active galactic nucleus firing powerful relativistic jets."
          }, {
            type: "Wormhole",
            generate: xt.wormhole,
            desc: "A theoretical spacetime bridge connecting distant points."
          }, {
            type: "Globular Cluster",
            generate: xt.globularCluster,
            desc: "A highly concentrated, spherical collection of ancient stars."
          }, {
            type: "Supernova Remnant",
            generate: xt.supernova,
            desc: "The expanding, glowing debris of an exploded star."
          }, {
            type: "Binary System",
            generate: xt.binary,
            desc: "Two celestial bodies orbiting a common barycenter."
          }],
          i = [6619098, 16733986, 14857215, 9055202, 16758706, 16771899, 58879, 16717636, 7798531, 16056407],
          r = K.slice(0, 40),
          c = [];
        r.forEach(((t, a) => {
          let e, o = 0;
          do {
            const t = 600 + 2900 * Math.random(),
              a = Math.random() * Math.PI * 2,
              o = Math.acos(2 * Math.random() - 1);
            e = new w(t * Math.sin(o) * Math.cos(a), t * Math.sin(o) * Math.sin(a) * .3, t * Math.cos(o));
            let n = !1;
            for (const s of c)
              if (e.distanceTo(s.pos) < 300) {
                n = !0;
                break
              } if (!n) break
          } while (++o < 50);
          const n = s[a % s.length];
          c.push({
            id: t.id ?? `sys_${a}`,
            skuId: t.id,
            categoryType: t.categoryType ?? g.STANDARD_MODEL,
            name: t.name || `Galaxy-${a+1}`,
            typeTitle: t.categoryName || n.type,
            desc: t.description || n.desc,
            pos: e,
            color: i[a % i.length],
            count: 6e3 + Math.floor(4e3 * Math.random()),
            generate: n.generate
          })
        })), lt = [], ht = [], c.forEach((t => {
          const e = new Float32Array(3 * t.count),
            o = new Float32Array(3 * t.count),
            s = new Float32Array(3 * t.count),
            i = new Float32Array(t.count);
          for (let a = 0; a < t.count; a++) i[a] = Math.random();
          t.generate(e, o, t.count);
          const r = new P;
          r.setAttribute("position", new N(e, 3));
          const c = new C({
              size: 1.2,
              color: t.color,
              map: n,
              transparent: !0,
              opacity: .8,
              blending: k,
              depthWrite: !1
            }),
            l = new _(r, c);
          l.position.copy(t.pos), l.visible = !1, nt.add(l);
          const h = new T(new D(80, 16, 16), new R({
            visible: !1
          }));
          h.position.copy(t.pos), h.userData = {
            id: t.id,
            def: t
          }, nt.add(h), ht.push(h);
          const d = "#" + t.color.toString(16).padStart(6, "0"),
            M = document.createElement("div");
          M.style.cssText = "position:absolute;transform:translate(-50%,-50%);pointer-events:none;transition:opacity .3s,transform .2s;opacity:0.5;", M.innerHTML = `\n      <div style="width:6px;height:6px;border-radius:50%;margin:0 auto 4px;background:${d};box-shadow:0 0 12px ${d},0 0 4px ${d};transition:transform .3s;"></div>\n      <div style="font-size:11px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:${d};text-shadow:0 0 6px rgba(0,0,0,.9);white-space:nowrap;">${t.name}</div>\n    `, a.appendChild(M), lt.push({
            def: t,
            points: l,
            geometry: r,
            targets: o,
            velocities: s,
            randoms: i,
            label: M
          })
        }));
        const l = new P,
          h = new Float32Array(75e3),
          d = new Float32Array(75e3);
        for (let M = 0; M < H; M++) {
          const t = 800 + 3500 * Math.random(),
            a = Math.random() * Math.PI * 2,
            e = Math.acos(2 * Math.random() - 1);
          h[3 * M] = t * Math.sin(e) * Math.cos(a), h[3 * M + 1] = t * Math.sin(e) * Math.sin(a), h[3 * M + 2] = t * Math.cos(e);
          const o = .5 + .5 * Math.random();
          d[3 * M] = o, d[3 * M + 1] = o, d[3 * M + 2] = 1.2 * o
        }
        l.setAttribute("position", new N(h, 3)), l.setAttribute("color", new N(d, 3)), nt.add(new _(l, new C({
          size: .9,
          vertexColors: !0,
          transparent: !0,
          opacity: .6,
          depthWrite: !1
        }))), it.autoRotate = pt, St()
      }

      function St() {
        if (rt = requestAnimationFrame(St), !(nt && st && it && ot && ct)) return;
        if (mt += .01, "TRANSITIONING" === dt) {
          if (st.position.lerp(wt, .09), it.target.lerp(vt, .09), st.position.distanceTo(wt) < 5)
            if (st.position.copy(wt), it.target.copy(vt), it.enabled = !0, Mt) {
              dt = "DETAIL", it.autoRotate = pt;
              const t = lt.find((t => t.def.id === Mt.id));
              if (t && !t.points.visible) {
                t.points.visible = !0;
                const a = t.geometry.attributes.position.array,
                  e = t.velocities;
                for (let o = 0; o < t.def.count; o++) {
                  a[3 * o] = 0, a[3 * o + 1] = 0, a[3 * o + 2] = 0;
                  const t = Math.random() * Math.PI * 2,
                    n = Math.acos(2 * Math.random() - 1),
                    s = 15 + 20 * Math.random();
                  e[3 * o] = s * Math.sin(n) * Math.cos(t), e[3 * o + 1] = s * Math.sin(n) * Math.sin(t), e[3 * o + 2] = s * Math.cos(n)
                }
                t.geometry.attributes.position.needsUpdate = !0
              }
            } else {
              dt = "UNIVERSE", it.autoRotate = pt;
              const t = Q.value;
              t && (t.style.display = "block")
            }
        } else it.autoRotate = pt, it.autoRotateSpeed = "UNIVERSE" === dt ? .3 : 1;
        it.update(), ct.lookAt(st.position), ct.position.copy(it.target), yt.setFromCamera(ft, st);
        const t = yt.intersectObject(ct);
        ut.copy(t.length > 0 ? t[0].point : new w(-9999, -9999, -9999));
        const a = Z.value;
        if (!a || "UNIVERSE" !== dt && "TRANSITIONING" !== dt)
          for (const e of lt) e.label.style.display = "none";
        else
          for (const e of lt) {
            const t = e.def.pos.clone().project(st);
            if (t.z < 1) {
              e.label.style.left = (.5 * t.x + .5) * a.offsetWidth + "px", e.label.style.top = (-.5 * t.y + .5) * a.offsetHeight + "px", e.label.style.display = "block";
              const o = st.position.distanceTo(e.def.pos);
              e.label.style.transform = `translate(-50%,-50%) scale(${Math.max(.2,1200/o)})`, e.label.dataset.hovered || (e.label.style.opacity = String(Math.max(.1, Math.min(.6, 2e3 / o))))
            } else e.label.style.display = "none"
          }
        for (const e of lt) {
          if (!e.points.visible) continue;
          const t = "DETAIL" === dt && Mt?.id === e.def.id;
          t || (e.points.position.y = e.def.pos.y + 10 * Math.sin(mt + e.def.pos.x), e.points.rotation.y = .1 * mt);
          const a = e.geometry.attributes.position.array,
            o = e.targets,
            n = e.velocities,
            s = t && true,
            i = ut.clone();
          s && e.points.worldToLocal(i);
          for (let r = 0; r < e.def.count; r++) {
            const t = 3 * r,
              c = e.randoms[r],
              l = o[t] + 1.5 * Math.sin(2 * mt + 100 * c),
              h = o[t + 1] + 1.5 * Math.cos(2 * mt + 100 * c),
              d = o[t + 2];
            let M = (l - a[t]) * W,
              p = (h - a[t + 1]) * W,
              m = (d - a[t + 2]) * W;
            if (s) {
              const e = a[t] - i.x,
                o = a[t + 1] - i.y,
                n = a[t + 2] - i.z,
                s = e * e + o * o + n * n;
              if (s < 3600) {
                const t = Math.sqrt(s),
                  a = Math.pow((60 - t) / 60, 2);
                M += e / t * a * 2.5, p += o / t * a * 2.5, m += n / t * a * 2.5
              }
            }
            n[t] = (n[t] + M) * q, a[t] += n[t], n[t + 1] = (n[t + 1] + p) * q, a[t + 1] += n[t + 1], n[t + 2] = (n[t + 2] + m) * q, a[t + 2] += n[t + 2]
          }
          e.geometry.attributes.position.needsUpdate = !0
        }
        ot.render(nt, st)
      }

      function Tt(t) {
        if ("TRANSITIONING" === dt) return;
        dt = "TRANSITIONING", Mt = t, it.enabled = !1, it.autoRotate = !1,
          function(t) {
            tt.value = t, J.value = !0
          }(t);
        const a = Q.value;
        a && (a.style.display = "none");
        const e = lt.find((a => a.def.id === t.id)),
          o = new w;
        e.points.getWorldPosition(o), vt.copy(o), wt.copy(o).add(new w(0, 20, 320))
      }

      function Et() {
        const t = Z.value;
        if (!t || !st || !ot) return;
        const a = t.offsetWidth,
          e = t.offsetHeight;
        st.aspect = a / e, st.updateProjectionMatrix(), ot.setSize(a, e)
      }
      return n((async () => {
        await async function() {
          try {
            const t = await Y({
              categoryType: g.STANDARD_MODEL,
              tagIds: [],
              search: "",
              categoryTagIds: [],
              owners: [],
              isCollected: !1,
              region: "",
              isWhitelist: !1,
              pageNum: 1,
              pageSize: 99
            });
            K = t?.page?.records || []
          } catch {
            K = []
          }
        }(), s((() => At())), window.addEventListener("resize", Et)
      })), i((() => {
        window.removeEventListener("resize", Et),
          function() {
            null !== rt && cancelAnimationFrame(rt), ot?.dispose();
            const t = Z.value;
            t && ot && t.removeChild(ot.domElement), nt = null, st = null, it = null, ot = null, rt = null, lt = [], ht = []
          }()
      })), b({
        onPointerDown: function(t) {
          gt = !1, bt.set(t.clientX, t.clientY)
        },
        onPointerMove: function(t) {
          const a = Z.value;
          if (!a) return;
          const e = a.getBoundingClientRect();
          if (ft.x = (t.clientX - e.left) / e.width * 2 - 1, ft.y = -(t.clientY - e.top) / e.height * 2 + 1, Math.hypot(t.clientX - bt.x, t.clientY - bt.y) > 5 && (gt = !0), "UNIVERSE" !== dt) return;
          yt.setFromCamera(ft, st);
          const o = yt.intersectObjects(ht);
          for (const n of lt) delete n.label.dataset.hovered;
          if (o.length > 0) {
            const t = lt.find((t => t.def.id === o[0].object.userData.def.id));
            t && (t.label.dataset.hovered = "1")
          }
        },
        onPointerUp: function() {
          if (!gt && "UNIVERSE" === dt) {
            yt.setFromCamera(ft, st);
            const t = yt.intersectObjects(ht);
            t.length > 0 ? Tt(t[0].object.userData.def) : et()
          }
          gt = !1
        }
      }), (t, a) => (c(), r("div", $, [l("div", {
        ref_key: "rendererContainerRef",
        ref: Z,
        class: "cosmos-canvas-wrap"
      }, null, 512), l("div", {
        ref_key: "labelsContainerRef",
        ref: Q,
        class: "cosmos-labels-wrap"
      }, null, 512), h(y, {
        name: "cosmos-panel"
      }, {
        default: d((() => [p(J) && p(tt) ? (c(), r("div", {
          key: 0,
          class: "cosmos-panel",
          onPointerdown: a[0] || (a[0] = m((() => {}), ["stop"])),
          onPointermove: a[1] || (a[1] = m((() => {}), ["stop"])),
          onPointerup: a[2] || (a[2] = m((() => {}), ["stop"]))
        }, [l("button", {
          class: "cosmos-panel__close",
          onClick: et
        }, "×"), l("p", G, f(p(tt).typeTitle), 1), l("h2", {
          class: "cosmos-panel__title",
          title: p(tt).name,
          style: u({
            color: "#" + p(tt).color.toString(16).padStart(6, "0")
          })
        }, f(p(tt).name), 13, L), l("p", {
          class: "cosmos-panel__desc",
          title: p(tt).desc
        }, f(p(tt).desc), 9, U), l("button", {
          class: "cosmos-panel__btn",
          onClick: at
        }, f(t.$t("ApiKey.Home.CosmosGoToModel")), 1)], 32)) : M("", !0)])),
        _: 1
      })]))
    }
  }), [
    ["__scopeId", "data-v-b3a3299b"]
  ]);
export {
  V as
  default
};
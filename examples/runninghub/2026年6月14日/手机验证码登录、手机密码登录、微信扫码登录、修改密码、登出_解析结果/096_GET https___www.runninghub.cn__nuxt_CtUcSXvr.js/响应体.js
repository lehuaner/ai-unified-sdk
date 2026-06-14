import {
  a6 as e,
  Q as a,
  cA as l,
  cB as t,
  r as o,
  bp as s,
  j as i,
  V as r,
  o as n,
  Z as c,
  K as d,
  a0 as m,
  aF as p,
  an as u,
  aG as g,
  e as f,
  aE as v,
  R as h,
  O as b
} from "./DqA9KkXm.js"; /* empty css        */
const T = {
    class: "create-team-modal"
  },
  w = {
    class: "modal-content"
  },
  y = {
    class: "modal-header"
  },
  C = {
    class: "modal-title"
  },
  $ = {
    class: "modal-subtitle"
  },
  F = {
    class: "modal-form"
  },
  x = {
    class: "form-field form-field--with-extra"
  },
  k = {
    class: "field-input-section"
  },
  P = {
    class: "field-label"
  },
  j = ["placeholder"],
  L = {
    class: "char-count"
  },
  R = {
    class: "form-field"
  },
  U = {
    class: "field-label"
  },
  _ = {
    class: "logo-row"
  },
  I = ["src"],
  N = {
    key: 1,
    class: "logo-placeholder"
  },
  S = {
    class: "form-field form-field--with-extra"
  },
  B = {
    class: "field-input-section"
  },
  O = {
    class: "field-label"
  },
  V = ["placeholder"],
  q = {
    class: "modal-footer"
  },
  z = ["disabled"],
  D = b(e({
    __name: "CreateTeamModal",
    props: {
      open: {
        type: Boolean
      }
    },
    emits: ["update:open", "success"],
    setup(e, {
      emit: b
    }) {
      const D = e,
        G = b,
        {
          t: A
        } = a(),
        {
          createTeam: E
        } = l(),
        {
          uploadImageToStorage: K
        } = t(),
        M = o(!1),
        Q = o(),
        W = o(null),
        Z = s({
          name: "",
          description: "",
          logo: "",
          logoPreview: ""
        });

      function H() {
        Z.logoPreview?.startsWith("blob:") && URL.revokeObjectURL(Z.logoPreview)
      }

      function J() {
        Q.value?.click()
      }

      function X(e) {
        const a = e.target.files?.[0];
        a && (/(png|jpeg|jpg|gif|webp|bmp)$/gim.test(a.type) ? a.size > 4194304 ? h.error(A("ImageSizeLess")) : (H(), W.value = a, Z.logoPreview = URL.createObjectURL(a), Q.value && (Q.value.value = "")) : h.error(A("ImageSupported")))
      }
      async function Y() {
        if (!Z.name.trim()) return void h.warning(A("Team.TeamNameRequired"));
        M.value = !0;
        let e = Z.logo?.trim() || void 0;
        try {
          if (W.value) try {
            e = await K(W.value)
          } catch (a) {
            return void((a?.response?.data?.msg ?? a?.msg) || h.error("string" == typeof a?.message ? a.message : A("Team.CreateTeamFailed")))
          }
          const l = await E({
            name: Z.name.trim(),
            description: Z.description?.trim() || void 0,
            logo: e
          });
          G("success", l)
        } catch {} finally {
          M.value = !1
        }
      }
      return i((() => D.open), (e => {
        e ? (H(), Z.name = "", Z.description = "", Z.logo = "", Z.logoPreview = "", W.value = null) : H()
      })), (e, a) => {
        const l = v;
        return n(), r(l, {
          open: e.open,
          footer: null,
          closable: !1,
          width: 600,
          mask: !1,
          centered: "",
          onCancel: a[3] || (a[3] = a => e.$emit("update:open", !1)),
          bodyStyle: {
            padding: 0
          },
          wrapClassName: "create-team-modal-wrap"
        }, {
          default: c((() => [d("div", T, [d("div", w, [d("div", y, [d("h2", C, m(e.$t("Team.CreateNewTeam")), 1), d("p", $, m(e.$t("Team.CreateSubtitle")), 1)]), d("div", F, [d("div", x, [d("div", k, [d("label", P, [u(m(e.$t("Team.TeamName")) + " ", 1), a[4] || (a[4] = d("span", {
            class: "required-star"
          }, "*", -1))]), p(d("input", {
            "onUpdate:modelValue": a[0] || (a[0] = e => Z.name = e),
            class: "field-input",
            placeholder: e.$t("Team.TeamNamePlaceholder"),
            maxlength: 60
          }, null, 8, j), [
            [g, Z.name]
          ])]), d("span", L, m(e.$t("Team.CharCount", {
            count: Z.name.length
          })), 1)]), d("div", R, [d("label", U, m(e.$t("Team.TeamLogo")), 1), d("div", _, [d("div", {
            class: "logo-box",
            onClick: J
          }, [Z.logoPreview || Z.logo ? (n(), f("img", {
            key: 0,
            src: Z.logoPreview || Z.logo,
            class: "logo-preview"
          }, null, 8, I)) : (n(), f("div", N, a[5] || (a[5] = [d("svg", {
            width: "16",
            height: "16",
            viewBox: "0 0 16 16",
            fill: "none"
          }, [d("rect", {
            x: "0",
            y: "7.111",
            width: "16",
            height: "1.778",
            rx: "0.889",
            fill: "#FFFFFF"
          }), d("rect", {
            x: "7.111",
            y: "16",
            width: "16",
            height: "1.778",
            rx: "0.889",
            transform: "rotate(-90 7.111 16)",
            fill: "#FFFFFF"
          })], -1)])))]), d("button", {
            class: "upload-btn",
            onClick: J
          }, m(e.$t("Team.UploadLogo")), 1), d("input", {
            ref_key: "fileInputRef",
            ref: Q,
            type: "file",
            accept: "image/*",
            style: {
              display: "none"
            },
            onChange: X
          }, null, 544)])]), d("div", S, [d("div", B, [d("label", O, m(e.$t("Team.TeamDesc")), 1), p(d("textarea", {
            "onUpdate:modelValue": a[1] || (a[1] = e => Z.description = e),
            class: "field-textarea",
            placeholder: e.$t("Team.TeamDescPlaceholder"),
            maxlength: 256
          }, null, 8, V), [
            [g, Z.description]
          ])])])])]), d("div", q, [d("button", {
            class: "btn-cancel",
            onClick: a[2] || (a[2] = a => e.$emit("update:open", !1))
          }, m(e.$t("Cancel")), 1), d("button", {
            class: "btn-create",
            disabled: M.value,
            onClick: Y
          }, m(M.value ? e.$t("Team.Creating") : e.$t("Team.CreateTeamBtn")), 9, z)])])])),
          _: 1
        }, 8, ["open"])
      }
    }
  }), [
    ["__scopeId", "data-v-ce6aaf97"]
  ]);
export {
  D as
  default
};
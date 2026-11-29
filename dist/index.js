import { useStorage as re, send as M, message as z, store as c, Schema as j, icons as H, router as T, pick as ue } from "@koishijs/client";
import { ref as k, defineComponent as y, onMounted as ce, nextTick as de, resolveComponent as w, openBlock as f, createElementBlock as _, createElementVNode as e, createVNode as r, unref as D, withCtx as g, withKeys as ve, withModifiers as fe, isRef as me, createTextVNode as S, Transition as he, toDisplayString as b, createCommentVNode as L, normalizeClass as O, createBlock as R, computed as U, withDirectives as pe, TransitionGroup as ge, Fragment as _e, renderList as ke, vShow as we, watch as N } from "vue";
const v = re("auth", 3, () => ({})), A = k("");
function Ce() {
  const s = document.createElement("canvas"), i = s.getContext("2d");
  let t = "";
  return i && (i.textBaseline = "top", i.font = "14px Arial", i.fillText("auth-fingerprint", 2, 2), t = s.toDataURL()), [
    navigator.userAgent,
    navigator.language,
    (screen == null ? void 0 : screen.width) ?? 0,
    (screen == null ? void 0 : screen.height) ?? 0,
    (screen == null ? void 0 : screen.colorDepth) ?? 0,
    (/* @__PURE__ */ new Date()).getTimezoneOffset(),
    t
  ].join("||");
}
const be = { class: "login-form" }, ye = { class: "form-item" }, xe = { class: "form-item" }, ze = { class: "options" }, $e = { class: "control" }, Ve = ["disabled"], Me = { class: "btn-text" }, He = /* @__PURE__ */ y({
  __name: "login-form",
  setup(s) {
    const i = k(), t = k(!1), u = k(!1), a = k(!0), d = k();
    async function $() {
      if (u.value) return;
      const m = v.value.name, o = A.value;
      if (!m || !o) {
        i.value = "请输入用户名和密码";
        return;
      }
      u.value = !0, i.value = void 0;
      try {
        const p = Ce();
        await M("login/password", m, o, a.value, p), v.value.name = m, a.value || (v.value.refreshToken = void 0), z.success(`欢迎回来，${m}！`);
      } catch (p) {
        i.value = (p == null ? void 0 : p.message) || "登录失败，请检查用户名和密码";
      } finally {
        u.value = !1;
      }
    }
    return ce(() => {
      de(() => {
        var m;
        (m = d.value) == null || m.focus();
      });
    }), (m, o) => {
      const p = w("k-icon"), C = w("el-input"), B = w("el-checkbox");
      return f(), _("div", be, [
        e("div", ye, [
          o[6] || (o[6] = e("label", null, "用户名", -1)),
          r(C, {
            ref_key: "nameInputRef",
            ref: d,
            placeholder: "请输入用户名",
            modelValue: D(v).name,
            "onUpdate:modelValue": o[0] || (o[0] = (x) => D(v).name = x),
            onInput: o[1] || (o[1] = (x) => i.value = void 0)
          }, {
            prefix: g(() => [
              r(p, { name: "user" })
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        e("div", xe, [
          o[7] || (o[7] = e("label", null, "密码", -1)),
          r(C, {
            placeholder: "请输入密码",
            modelValue: D(A),
            "onUpdate:modelValue": o[3] || (o[3] = (x) => me(A) ? A.value = x : null),
            type: t.value ? "text" : "password",
            onKeyup: ve(fe($, ["stop"]), ["enter"]),
            onInput: o[4] || (o[4] = (x) => i.value = void 0)
          }, {
            prefix: g(() => [
              r(p, { name: "lock" })
            ]),
            suffix: g(() => [
              e("span", {
                class: "password-toggle",
                onClick: o[2] || (o[2] = (x) => t.value = !t.value)
              }, [
                r(p, {
                  name: t.value ? "eye" : "eye-slash"
                }, null, 8, ["name"])
              ])
            ]),
            _: 1
          }, 8, ["modelValue", "type", "onKeyup"])
        ]),
        e("div", ze, [
          r(B, {
            modelValue: a.value,
            "onUpdate:modelValue": o[5] || (o[5] = (x) => a.value = x)
          }, {
            default: g(() => [...o[8] || (o[8] = [
              S("记住我", -1)
            ])]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        r(he, { name: "error" }, {
          default: g(() => [
            i.value ? (f(), _("p", {
              class: "error",
              key: i.value
            }, b(i.value), 1)) : L("", !0)
          ]),
          _: 1
        }),
        e("div", $e, [
          e("button", {
            class: "btn btn-primary",
            disabled: u.value,
            onClick: $
          }, [
            e("span", {
              class: O(["btn-icon", { loading: u.value }])
            }, null, 2),
            e("span", Me, b(u.value ? "登录中…" : "登录"), 1)
          ], 8, Ve)
        ])
      ]);
    };
  }
}), E = (s, i) => {
  const t = s.__vccOpts || s;
  for (const [u, a] of i)
    t[u] = a;
  return t;
}, Se = /* @__PURE__ */ E(He, [["__scopeId", "data-v-47c901b3"]]), Te = { class: "login-page" }, Le = { class: "login-container" }, Ae = { class: "login-brand" }, Be = { class: "brand-icon" }, Ie = /* @__PURE__ */ y({
  __name: "login",
  setup(s) {
    return (i, t) => {
      const u = w("k-icon"), a = w("k-card"), d = w("k-layout");
      return f(), R(d, { main: "darker" }, {
        default: g(() => [
          e("div", Te, [
            t[3] || (t[3] = e("div", { class: "login-bg" }, [
              e("div", { class: "blob blob-1" }),
              e("div", { class: "blob blob-2" }),
              e("div", { class: "blob blob-3" })
            ], -1)),
            e("div", Le, [
              r(a, { class: "login-card" }, {
                default: g(() => [
                  e("div", Ae, [
                    e("div", Be, [
                      r(u, { name: "user-full" })
                    ]),
                    t[0] || (t[0] = e("h1", null, "欢迎回来", -1)),
                    t[1] || (t[1] = e("p", null, "登录 Koishi 控制台以继续", -1))
                  ]),
                  r(Se)
                ]),
                _: 1
              }),
              t[2] || (t[2] = e("p", { class: "login-footer" }, "Koishi Plugin Better Auth", -1))
            ])
          ])
        ]),
        _: 1
      });
    };
  }
}), Ue = /* @__PURE__ */ E(Ie, [["__scopeId", "data-v-54748e38"]]), De = { class: "user-header" }, Pe = { class: "user-avatar" }, je = { class: "user-info" }, Ne = { class: "section-card" }, Oe = { class: "section-title" }, Re = { class: "section-card" }, Ee = {
  key: 0,
  class: "count-badge"
}, Fe = {
  key: 0,
  class: "fold-summary"
}, Ke = { class: "token-check" }, qe = { class: "token-device" }, We = { class: "token-meta" }, Ge = { class: "token-top" }, Je = { class: "token-time" }, Qe = { class: "token-detail" }, Xe = { class: "detail-item" }, Ye = { class: "detail-item" }, Ze = { class: "detail-item detail-ua" }, et = { class: "token-actions" }, tt = {
  key: 1,
  class: "batch-actions"
}, st = /* @__PURE__ */ y({
  __name: "profile",
  setup(s) {
    const i = {
      password: "密码登录",
      token: "自动登录"
    }, t = k({}), u = k(!1), a = k(!1), d = k(null), $ = k(!1), m = k(!1), o = k([]), p = k(!1), C = U(() => {
      var n;
      return ((n = c.user) == null ? void 0 : n.tokens) ?? [];
    }), B = U(() => C.value.length > 0 && C.value.every((n) => o.value.includes(n.inc))), x = U(() => j.object({
      name: j.string().description("用户名").default(v.value.name),
      password: j.string().role("secret").description("密码").default(A.value)
    }).description("基本资料"));
    async function W() {
      const n = {};
      for (const l of Object.keys(t.value))
        t.value[l] !== void 0 && (n[l] = t.value[l]);
      if (!(!Object.keys(n).length || u.value)) {
        u.value = !0;
        try {
          await M("user/update", n), z.success("修改成功！"), n.name !== void 0 && (v.value.name = n.name, c.user && (c.user.name = n.name)), t.value = {};
        } catch (l) {
          z.error((l == null ? void 0 : l.message) || "修改失败");
        } finally {
          u.value = !1;
        }
      }
    }
    async function G() {
      if (!a.value) {
        a.value = !0;
        try {
          await M("user/logout"), c.user = null, v.value.id = void 0, v.value.token = void 0, v.value.expiredAt = void 0, v.value.refreshToken = void 0;
        } catch (n) {
          z.error((n == null ? void 0 : n.message) || "退出登录失败");
        } finally {
          a.value = !1;
        }
      }
    }
    async function J(n) {
      if (d.value === null) {
        d.value = n;
        try {
          await M("user/delete-token", n), z.success("会话已移除"), c.user && (c.user.tokens = c.user.tokens.filter((l) => l.inc !== n)), o.value = o.value.filter((l) => l !== n);
        } catch (l) {
          z.error((l == null ? void 0 : l.message) || "移除会话失败");
        } finally {
          d.value = null;
        }
      }
    }
    async function Q() {
      if (!(!o.value.length || $.value)) {
        $.value = !0;
        try {
          await M("user/delete-tokens", o.value), z.success("已批量移除会话"), c.user && (c.user.tokens = c.user.tokens.filter((n) => !o.value.includes(n.inc))), o.value = [];
        } catch (n) {
          z.error((n == null ? void 0 : n.message) || "批量移除失败");
        } finally {
          $.value = !1;
        }
      }
    }
    function X() {
      B.value ? o.value = [] : o.value = C.value.map((n) => n.inc);
    }
    function F(n) {
      const l = new Date(n);
      return Number.isNaN(l.getTime()) ? String(n) : l.toLocaleString();
    }
    function Y(n) {
      return /Mobile|Android|iPhone|iPad|iPod/i.test(n);
    }
    function Z(n) {
      if (!n) return "未知";
      if (n.includes(":")) {
        const V = n.split(":");
        return `${V.slice(0, Math.max(1, V.length - 2)).join(":")}:**`;
      }
      const l = n.split(".");
      return l.length === 4 ? `${l[0]}.${l[1]}.**.**` : n;
    }
    function ee(n) {
      return n ? n.replace(/^Mozilla\/5\.0 \(([^;]+); ([^;]+); ([^)]+)\).*$/, "$1 $2") : "未知";
    }
    const te = U(() => [{
      icon: "check",
      label: "应用更改",
      disabled: !Object.keys(t.value).length || u.value,
      action: W
    }, {
      type: "danger",
      icon: "sign-out",
      label: "退出登录",
      disabled: a.value,
      action: G
    }]);
    return (n, l) => {
      const V = w("k-icon"), se = w("k-form"), ne = w("el-checkbox"), le = w("el-checkbox-group"), I = w("el-button"), oe = w("el-empty"), ie = w("k-content"), ae = w("k-layout");
      return f(), R(ae, {
        main: "page-profile",
        menu: te.value
      }, {
        default: g(() => [
          r(ie, null, {
            default: g(() => {
              var K;
              return [
                e("div", De, [
                  e("div", Pe, [
                    r(V, { name: "user-full" })
                  ]),
                  e("div", je, [
                    e("h1", null, b(((K = D(c).user) == null ? void 0 : K.name) || "用户资料"), 1),
                    l[4] || (l[4] = e("p", null, "管理你的个人资料与登录会话", -1))
                  ]),
                  l[5] || (l[5] = e("div", { class: "user-status" }, [
                    e("span", { class: "status-dot" }),
                    e("span", null, "已登录")
                  ], -1))
                ]),
                e("div", Ne, [
                  e("div", Oe, [
                    r(V, { name: "edit" }),
                    l[6] || (l[6] = e("span", null, "基本资料", -1))
                  ]),
                  r(se, {
                    schema: x.value,
                    modelValue: t.value,
                    "onUpdate:modelValue": l[0] || (l[0] = (h) => t.value = h)
                  }, null, 8, ["schema", "modelValue"])
                ]),
                e("div", Re, [
                  e("div", {
                    class: "section-title foldable",
                    onClick: l[1] || (l[1] = (h) => p.value = !p.value)
                  }, [
                    r(V, { name: "clock" }),
                    l[7] || (l[7] = e("span", null, "登录历史", -1)),
                    C.value.length ? (f(), _("span", Ee, b(C.value.length), 1)) : L("", !0),
                    e("span", {
                      class: O(["fold-arrow", { expanded: p.value }])
                    }, null, 2)
                  ]),
                  !p.value && C.value.length ? (f(), _("div", Fe, " 共 " + b(C.value.length) + " 个登录会话，点击标题展开查看 ", 1)) : L("", !0),
                  pe(e("div", null, [
                    r(ge, {
                      name: "token",
                      tag: "div",
                      class: "token-list"
                    }, {
                      default: g(() => [
                        (f(!0), _(_e, null, ke(C.value, (h) => (f(), _("div", {
                          class: "token-item",
                          key: h.inc
                        }, [
                          e("div", Ke, [
                            r(le, {
                              modelValue: o.value,
                              "onUpdate:modelValue": l[2] || (l[2] = (P) => o.value = P)
                            }, {
                              default: g(() => [
                                r(ne, {
                                  value: h.inc
                                }, null, 8, ["value"])
                              ]),
                              _: 2
                            }, 1032, ["modelValue"])
                          ]),
                          e("div", qe, [
                            r(V, {
                              name: Y(h.userAgent) ? "mobile" : "desktop"
                            }, null, 8, ["name"])
                          ]),
                          e("div", We, [
                            e("div", Ge, [
                              e("span", {
                                class: O(["type-tag", h.type])
                              }, b(i[h.type] || h.type), 3),
                              e("span", Je, "登录于 " + b(F(h.createdAt)), 1)
                            ]),
                            e("div", Qe, [
                              e("span", Xe, [
                                r(V, { name: "clock" }),
                                S(" 最后访问 " + b(F(h.lastUsedAt)), 1)
                              ]),
                              e("span", Ye, [
                                l[8] || (l[8] = e("span", { class: "detail-label" }, "IP", -1)),
                                S(" " + b(m.value ? h.address : Z(h.address)) + " ", 1),
                                r(I, {
                                  class: "action-btn ip-btn",
                                  size: "small",
                                  text: "",
                                  onClick: l[3] || (l[3] = (P) => m.value = !m.value)
                                }, {
                                  default: g(() => [
                                    S(b(m.value ? "隐藏" : "显示"), 1)
                                  ]),
                                  _: 1
                                })
                              ]),
                              e("span", Ze, b(ee(h.userAgent)), 1)
                            ])
                          ]),
                          e("div", et, [
                            r(I, {
                              class: "action-btn remove-btn",
                              size: "small",
                              loading: d.value === h.inc,
                              onClick: (P) => J(h.inc)
                            }, {
                              default: g(() => [...l[9] || (l[9] = [
                                S("移除会话", -1)
                              ])]),
                              _: 1
                            }, 8, ["loading", "onClick"])
                          ])
                        ]))), 128))
                      ]),
                      _: 1
                    }),
                    C.value.length ? L("", !0) : (f(), R(oe, {
                      key: 0,
                      description: "暂无登录历史"
                    })),
                    C.value.length ? (f(), _("div", tt, [
                      r(I, {
                        class: "action-btn select-btn",
                        size: "small",
                        onClick: X
                      }, {
                        default: g(() => [
                          S(b(B.value ? "取消全选" : "全选"), 1)
                        ]),
                        _: 1
                      }),
                      r(I, {
                        class: "action-btn danger-btn",
                        size: "small",
                        loading: $.value,
                        disabled: !o.value.length,
                        onClick: Q
                      }, {
                        default: g(() => [
                          S("批量移除 (" + b(o.value.length) + ")", 1)
                        ]),
                        _: 1
                      }, 8, ["loading", "disabled"])
                    ])) : L("", !0)
                  ], 512), [
                    [we, p.value]
                  ])
                ])
              ];
            }),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["menu"]);
    };
  }
}), nt = /* @__PURE__ */ E(st, [["__scopeId", "data-v-12eadf4c"]]), lt = ["width", "height", "fill"], ot = /* @__PURE__ */ y({
  __name: "check",
  props: {
    size: { default: 24 },
    color: { default: "currentColor" }
  },
  setup(s) {
    return (i, t) => (f(), _("svg", {
      class: "k-icon check",
      width: s.size,
      height: s.size,
      fill: s.color,
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 448 512"
    }, [...t[0] || (t[0] = [
      e("path", { d: "M438.6 105.4C451.1 117.9 451.1 138.1 438.6 150.6L182.6 406.6C170.1 419.1 149.9 419.1 137.4 406.6L9.372 278.6C-3.124 266.1-3.124 245.9 9.372 233.4C21.87 220.9 42.13 220.9 54.63 233.4L159.1 338.7L393.4 105.4C405.9 92.88 426.1 92.88 438.6 105.4H438.6z" }, null, -1)
    ])], 8, lt));
  }
}), it = ["width", "height", "fill"], at = /* @__PURE__ */ y({
  __name: "clock",
  props: {
    size: { default: 24 },
    color: { default: "currentColor" }
  },
  setup(s) {
    return (i, t) => (f(), _("svg", {
      class: "k-icon k-icon-clock",
      width: s.size,
      height: s.size,
      fill: s.color,
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 512 512"
    }, [...t[0] || (t[0] = [
      e("path", { d: "M256 512C114.6 512 0 397.4 0 256C0 114.6 114.6 0 256 0C397.4 0 512 114.6 512 256C512 397.4 397.4 512 256 512zM232 256C232 264 236 271.5 242.3 275.1L330.3 339.1C338.2 345.3 348.5 343.3 354.8 335.4C361.1 327.4 359.1 317.2 351.2 310.9L264.1 247.1C264 247.4 264 246.8 264 246.8V128C264 113.1 254 104 240 104C226 104 216 113.1 216 128V256z" }, null, -1)
    ])], 8, it));
  }
}), rt = ["width", "height", "fill"], ut = /* @__PURE__ */ y({
  __name: "desktop",
  props: {
    size: { default: 24 },
    color: { default: "currentColor" }
  },
  setup(s) {
    return (i, t) => (f(), _("svg", {
      class: "k-icon k-icon-desktop",
      width: s.size,
      height: s.size,
      fill: s.color,
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 576 512"
    }, [...t[0] || (t[0] = [
      e("path", { d: "M528 0H48C21.5 0 0 21.5 0 48v320c0 26.5 21.5 48 48 48h192l-16 48h-72c-13.25 0-24 10.75-24 24s10.75 24 24 24h272c13.25 0 24-10.75 24-24s-10.75-24-24-24h-72l-16-48h192c26.5 0 48-21.5 48-48V48c0-26.5-21.5-48-48-48zm-16 352H64V64h448v288z" }, null, -1)
    ])], 8, rt));
  }
}), ct = ["width", "height", "fill"], dt = /* @__PURE__ */ y({
  __name: "lock",
  props: {
    size: { default: 24 },
    color: { default: "currentColor" }
  },
  setup(s) {
    return (i, t) => (f(), _("svg", {
      class: "k-icon k-icon-lock",
      width: s.size,
      height: s.size,
      fill: s.color,
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 448 512"
    }, [...t[0] || (t[0] = [
      e("path", { d: "M400 224h-24v-72C376 68.2 307.8 0 224 0S72 68.2 72 152v72H48c-26.5 0-48 21.5-48 48v192c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V272c0-26.5-21.5-48-48-48zm-104 0H152v-72c0-39.7 32.3-72 72-72s72 32.3 72 72v72z" }, null, -1)
    ])], 8, ct));
  }
}), vt = ["width", "height", "fill"], ft = /* @__PURE__ */ y({
  __name: "mobile",
  props: {
    size: { default: 24 },
    color: { default: "currentColor" }
  },
  setup(s) {
    return (i, t) => (f(), _("svg", {
      class: "k-icon k-icon-mobile",
      width: s.size,
      height: s.size,
      fill: s.color,
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 384 512"
    }, [...t[0] || (t[0] = [
      e("path", { d: "M16 64C16 28.65 44.65 0 80 0H304C339.3 0 368 28.65 368 64V448C368 483.3 339.3 512 304 512H80C44.65 512 16 483.3 16 448V64zM224 448C224 434.7 213.3 424 200 424C186.7 424 176 434.7 176 448C176 461.3 186.7 472 200 472C213.3 472 224 461.3 224 448zM112 64V96H272V64H112z" }, null, -1)
    ])], 8, vt));
  }
}), mt = ["width", "height", "fill"], ht = /* @__PURE__ */ y({
  __name: "sign-in",
  props: {
    size: { default: 24 },
    color: { default: "currentColor" }
  },
  setup(s) {
    return (i, t) => (f(), _("svg", {
      class: "k-icon k-icon-sign-in",
      width: s.size,
      height: s.size,
      fill: s.color,
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 512 512"
    }, [...t[0] || (t[0] = [
      e("path", { d: "M384 256c0-8.188-3.125-16.38-9.375-22.62l-128-128C237.5 96.22 223.7 93.47 211.8 98.44C199.8 103.4 192 115.1 192 128v64H48C21.49 192 0 213.5 0 240v32C0 298.5 21.49 320 48 320H192v64c0 12.94 7.797 24.62 19.75 29.56c11.97 4.969 25.72 2.219 34.88-6.938l128-128C380.9 272.4 384 264.2 384 256zM224 384V288H48C39.18 288 32 280.8 32 272v-32C32 231.2 39.18 224 48 224H224L223.1 128l128 128L224 384zM432 32h-96C327.2 32 320 39.16 320 48S327.2 64 336 64h96C458.5 64 480 85.53 480 112v288c0 26.47-21.53 48-48 48h-96c-8.844 0-16 7.156-16 16s7.156 16 16 16h96c44.13 0 80-35.88 80-80v-288C512 67.88 476.1 32 432 32z" }, null, -1)
    ])], 8, mt));
  }
}), pt = ["width", "height", "fill"], gt = /* @__PURE__ */ y({
  __name: "sign-out",
  props: {
    size: { default: 24 },
    color: { default: "currentColor" }
  },
  setup(s) {
    return (i, t) => (f(), _("svg", {
      class: "k-icon k-icon-sign-out",
      width: s.size,
      height: s.size,
      fill: s.color,
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 512 512"
    }, [...t[0] || (t[0] = [
      e("path", { d: "M176 448h-96C53.53 448 32 426.5 32 400v-288C32 85.53 53.53 64 80 64h96C184.8 64 192 56.84 192 48S184.8 32 176 32h-96C35.88 32 0 67.88 0 112v288C0 444.1 35.88 480 80 480h96C184.8 480 192 472.8 192 464S184.8 448 176 448zM502.6 233.4l-128-128c-9.156-9.156-22.91-11.91-34.88-6.938C327.8 103.4 320 115.1 320 128l.0918 63.1L176 192C149.5 192 128 213.5 128 240v32C128 298.5 149.5 320 176 320l144.1-.001L320 384c0 12.94 7.797 24.62 19.75 29.56c11.97 4.969 25.72 2.219 34.88-6.938l128-128C508.9 272.4 512 264.2 512 256S508.9 239.6 502.6 233.4zM352 384V288H176C167.2 288 160 280.8 160 272v-32C160 231.2 167.2 224 176 224H352l-.0039-96l128 128L352 384z" }, null, -1)
    ])], 8, pt));
  }
}), _t = ["width", "height", "fill"], kt = /* @__PURE__ */ y({
  __name: "user-full",
  props: {
    size: { default: 24 },
    color: { default: "currentColor" }
  },
  setup(s) {
    return (i, t) => (f(), _("svg", {
      class: "k-icon",
      width: s.size,
      height: s.size,
      fill: s.color,
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 512 512"
    }, [...t[0] || (t[0] = [
      e("path", { d: "M256 0C114.6 0 0 114.6 0 256s114.6 256 256 256s256-114.6 256-256S397.4 0 256 0zM256 480c-47.24 0-91.04-14.78-127.2-39.84C132.9 390.9 173.8 352 224 352h64c50.25 0 91.14 38.94 95.21 88.16C347 465.2 303.2 480 256 480zM411.7 416.7C397.6 361.3 347.7 320 288 320H224c-59.73 0-109.6 41.3-123.7 96.72C58.27 375.1 32 319 32 256c0-123.5 100.5-224 224-224s224 100.5 224 224C480 319 453.7 375.1 411.7 416.7zM256 128C211.8 128 176 163.8 176 208C176 252.2 211.8 288 256 288s80-35.82 80-80C336 163.8 300.2 128 256 128zM256 256C229.5 256 208 234.5 208 208S229.5 160 256 160s48 21.53 48 48S282.5 256 256 256z" }, null, -1)
    ])], 8, _t));
  }
});
H.register("check", ot);
H.register("clock", at);
H.register("desktop", ut);
H.register("lock", dt);
H.register("mobile", ft);
H.register("sign-in", ht);
H.register("sign-out", gt);
H.register("user-full", kt);
function q() {
  v.value.id = void 0, v.value.name = void 0, v.value.token = void 0, v.value.expiredAt = void 0, v.value.refreshToken = void 0;
}
async function wt() {
  const { id: s, token: i, expiredAt: t, refreshToken: u } = v.value;
  if (s && i && t && t > Date.now()) {
    try {
      await M("login/token", s, i);
    } catch {
      q();
    }
    return;
  }
  if (u)
    try {
      await M("login/refresh", u);
    } catch {
      q();
    }
}
const yt = (s) => {
  wt(), s.on("activity", (a) => a.authority > 0 && (!c.user || c.user.authority < a.authority)), s.scope.disposables.push(T.beforeEach((a) => {
    var m, o;
    const { activity: d } = a.meta;
    if (!d) return;
    if ((d.authority > 0 || ((m = d.fields) == null ? void 0 : m.includes("user"))) && !c.user)
      return a.path === "/login" ? void 0 : "/login";
    if (d.authority && d.authority > (((o = c.user) == null ? void 0 : o.authority) ?? 0))
      return z.error("权限不足。"), !1;
    if (c.user && a.path === "/login")
      return "/profile";
  })), s.page({
    path: "/login",
    name: "登录",
    icon: "sign-in",
    position: "bottom",
    order: 500,
    disabled: () => !!c.user,
    component: Ue
  }), s.page({
    path: "/profile",
    name: "用户资料",
    icon: "user-full",
    fields: ["user"],
    position: "bottom",
    order: 500,
    component: nt
  }), N(() => c.user, (a) => {
    if (!a)
      return T.push("/login");
    Object.assign(v.value, ue(a, ["id", "name", "token", "expiredAt"]));
    const d = T.currentRoute.value.redirectedFrom;
    d && !d.path.startsWith("/login") ? T.push(d) : T.push("/profile");
  }, { immediate: !0 }), N(() => c.refreshToken, (a) => {
    a && (v.value.refreshToken = a);
  });
  let i = null;
  function t() {
    i && clearInterval(i), i = setInterval(() => {
      if (c.user) {
        const a = M("user/heartbeat");
        a && a.catch(() => {
        });
      }
    }, 60 * 1e3);
  }
  function u() {
    i && (clearInterval(i), i = null);
  }
  N(() => c.user, (a) => {
    a ? t() : u();
  }, { immediate: !0 }), s.on("dispose", () => u());
};
export {
  yt as default
};

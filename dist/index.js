import { useStorage as xe, send as M, message as z, store as r, Schema as G, icons as B, router as N, pick as ze } from "@koishijs/client";
import { ref as p, defineComponent as $, onMounted as $e, nextTick as Ve, resolveComponent as C, openBlock as d, createElementBlock as f, createElementVNode as t, createVNode as u, unref as E, withCtx as h, withKeys as Me, withModifiers as Se, isRef as He, createTextVNode as x, Transition as Le, toDisplayString as m, createCommentVNode as T, normalizeClass as Q, createBlock as q, computed as O, Fragment as te, renderList as le, withDirectives as Te, TransitionGroup as Be, vShow as Ae, watch as J } from "vue";
const _ = xe("auth", 3, () => ({})), R = p("");
function Ue() {
  const n = document.createElement("canvas"), a = n.getContext("2d");
  let s = "";
  return a && (a.textBaseline = "top", a.font = "14px Arial", a.fillText("auth-fingerprint", 2, 2), s = n.toDataURL()), [
    navigator.userAgent,
    navigator.language,
    (screen == null ? void 0 : screen.width) ?? 0,
    (screen == null ? void 0 : screen.height) ?? 0,
    (screen == null ? void 0 : screen.colorDepth) ?? 0,
    (/* @__PURE__ */ new Date()).getTimezoneOffset(),
    s
  ].join("||");
}
const Ie = { class: "login-form" }, De = { class: "form-item" }, Pe = { class: "form-item" }, je = { class: "options" }, Ne = { class: "control" }, Oe = ["disabled"], Re = { class: "btn-text" }, Ee = /* @__PURE__ */ $({
  __name: "login-form",
  setup(n) {
    const a = p(), s = p(!1), v = p(!1), i = p(!0), g = p();
    async function H() {
      if (v.value) return;
      const b = _.value.name, o = R.value;
      if (!b || !o) {
        a.value = "请输入用户名和密码";
        return;
      }
      v.value = !0, a.value = void 0;
      try {
        const y = Ue();
        await M("login/password", b, o, i.value, y), _.value.name = b, i.value || (_.value.refreshToken = void 0), z.success(`欢迎回来，${b}！`);
      } catch (y) {
        a.value = (y == null ? void 0 : y.message) || "登录失败，请检查用户名和密码";
      } finally {
        v.value = !1;
      }
    }
    return $e(() => {
      Ve(() => {
        var b;
        (b = g.value) == null || b.focus();
      });
    }), (b, o) => {
      const y = C("k-icon"), U = C("el-input"), S = C("el-checkbox");
      return d(), f("div", Ie, [
        t("div", De, [
          o[6] || (o[6] = t("label", null, "用户名", -1)),
          u(U, {
            ref_key: "nameInputRef",
            ref: g,
            placeholder: "请输入用户名",
            modelValue: E(_).name,
            "onUpdate:modelValue": o[0] || (o[0] = (w) => E(_).name = w),
            onInput: o[1] || (o[1] = (w) => a.value = void 0)
          }, {
            prefix: h(() => [
              u(y, { name: "user" })
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        t("div", Pe, [
          o[7] || (o[7] = t("label", null, "密码", -1)),
          u(U, {
            placeholder: "请输入密码",
            modelValue: E(R),
            "onUpdate:modelValue": o[3] || (o[3] = (w) => He(R) ? R.value = w : null),
            type: s.value ? "text" : "password",
            onKeyup: Me(Se(H, ["stop"]), ["enter"]),
            onInput: o[4] || (o[4] = (w) => a.value = void 0)
          }, {
            prefix: h(() => [
              u(y, { name: "lock" })
            ]),
            suffix: h(() => [
              t("span", {
                class: "password-toggle",
                onClick: o[2] || (o[2] = (w) => s.value = !s.value)
              }, [
                u(y, {
                  name: s.value ? "eye" : "eye-slash"
                }, null, 8, ["name"])
              ])
            ]),
            _: 1
          }, 8, ["modelValue", "type", "onKeyup"])
        ]),
        t("div", je, [
          u(S, {
            modelValue: i.value,
            "onUpdate:modelValue": o[5] || (o[5] = (w) => i.value = w)
          }, {
            default: h(() => [...o[8] || (o[8] = [
              x("记住我", -1)
            ])]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        u(Le, { name: "error" }, {
          default: h(() => [
            a.value ? (d(), f("p", {
              class: "error",
              key: a.value
            }, m(a.value), 1)) : T("", !0)
          ]),
          _: 1
        }),
        t("div", Ne, [
          t("button", {
            class: "btn btn-primary",
            disabled: v.value,
            onClick: H
          }, [
            t("span", {
              class: Q(["btn-icon", { loading: v.value }])
            }, null, 2),
            t("span", Re, m(v.value ? "登录中…" : "登录"), 1)
          ], 8, Oe)
        ])
      ]);
    };
  }
}), X = (n, a) => {
  const s = n.__vccOpts || n;
  for (const [v, i] of a)
    s[v] = i;
  return s;
}, Fe = /* @__PURE__ */ X(Ee, [["__scopeId", "data-v-47c901b3"]]), Ke = { class: "login-page" }, qe = { class: "login-container" }, We = { class: "login-brand" }, Ge = { class: "brand-icon" }, Je = /* @__PURE__ */ $({
  __name: "login",
  setup(n) {
    return (a, s) => {
      const v = C("k-icon"), i = C("k-card"), g = C("k-layout");
      return d(), q(g, { main: "darker" }, {
        default: h(() => [
          t("div", Ke, [
            s[3] || (s[3] = t("div", { class: "login-bg" }, [
              t("div", { class: "blob blob-1" }),
              t("div", { class: "blob blob-2" }),
              t("div", { class: "blob blob-3" })
            ], -1)),
            t("div", qe, [
              u(i, { class: "login-card" }, {
                default: h(() => [
                  t("div", We, [
                    t("div", Ge, [
                      u(v, { name: "user-full" })
                    ]),
                    s[0] || (s[0] = t("h1", null, "欢迎回来", -1)),
                    s[1] || (s[1] = t("p", null, "登录 Koishi 控制台以继续", -1))
                  ]),
                  u(Fe)
                ]),
                _: 1
              }),
              s[2] || (s[2] = t("p", { class: "login-footer" }, "Koishi Plugin Better Auth", -1))
            ])
          ])
        ]),
        _: 1
      });
    };
  }
}), Qe = /* @__PURE__ */ X(Je, [["__scopeId", "data-v-54748e38"]]), Xe = { class: "user-header" }, Ye = { class: "user-avatar" }, Ze = { class: "user-info" }, et = { class: "section-card" }, tt = { class: "section-title" }, lt = { class: "section-card" }, st = { class: "section-title" }, nt = {
  key: 0,
  class: "count-badge"
}, ot = {
  key: 0,
  class: "binding-list"
}, at = { class: "binding-label" }, it = {
  key: 0,
  class: "binding-native"
}, ut = { class: "section-card" }, rt = {
  key: 0,
  class: "count-badge"
}, ct = {
  key: 0,
  class: "fold-summary"
}, dt = { class: "token-check" }, vt = { class: "token-device" }, ft = { class: "token-meta" }, mt = { class: "token-top" }, pt = { class: "token-time" }, gt = { class: "token-detail" }, ht = { class: "detail-item" }, _t = { class: "detail-item" }, kt = { class: "detail-item detail-ua" }, bt = { class: "token-actions" }, wt = {
  key: 1,
  class: "batch-actions"
}, Ct = { class: "bind-form" }, yt = {
  key: 0,
  class: "bind-code"
}, xt = { class: "bind-code-value" }, zt = { class: "bind-code-hint" }, $t = /* @__PURE__ */ $({
  __name: "profile",
  setup(n) {
    const a = {
      password: "密码登录",
      token: "自动登录"
    }, s = p({}), v = p(!1), i = p(!1), g = p(null), H = p(!1), b = p(!1), o = p([]), y = p(!1), U = p(!1), S = p(""), w = p(""), P = p(!1), j = p(null), F = p(null), V = O(() => {
      var l;
      return ((l = r.user) == null ? void 0 : l.tokens) ?? [];
    }), I = O(() => {
      var l;
      return ((l = r.user) == null ? void 0 : l.bindings) ?? [];
    });
    function ne(l) {
      var e;
      return l.bid !== ((e = r.user) == null ? void 0 : e.id) ? !0 : I.value.filter((k) => {
        var K;
        return k.bid === ((K = r.user) == null ? void 0 : K.id);
      }).length > 1;
    }
    const Y = O(() => V.value.length > 0 && V.value.every((l) => o.value.includes(l.inc))), oe = O(() => G.object({
      name: G.string().description("用户名").default(_.value.name),
      password: G.string().role("secret").description("密码").default(R.value)
    }).description("基本资料"));
    async function ae() {
      const l = {};
      for (const e of Object.keys(s.value))
        s.value[e] !== void 0 && (l[e] = s.value[e]);
      if (!(!Object.keys(l).length || v.value)) {
        v.value = !0;
        try {
          await M("user/update", l), z.success("修改成功！"), l.name !== void 0 && (_.value.name = l.name, r.user && (r.user.name = l.name)), s.value = {};
        } catch (e) {
          z.error((e == null ? void 0 : e.message) || "修改失败");
        } finally {
          v.value = !1;
        }
      }
    }
    async function ie() {
      if (!i.value) {
        i.value = !0;
        try {
          await M("user/logout"), r.user = null, _.value.id = void 0, _.value.token = void 0, _.value.expiredAt = void 0, _.value.refreshToken = void 0;
        } catch (l) {
          z.error((l == null ? void 0 : l.message) || "退出登录失败");
        } finally {
          i.value = !1;
        }
      }
    }
    function ue() {
      re(), U.value = !0;
    }
    function re() {
      S.value = "", w.value = "", j.value = null, P.value = !1;
    }
    async function ce() {
      if (!(P.value || !S.value || !w.value)) {
        P.value = !0;
        try {
          const l = await M("login/platform", S.value.trim(), w.value.trim());
          j.value = l;
        } catch (l) {
          z.error((l == null ? void 0 : l.message) || "获取验证码失败");
        } finally {
          P.value = !1;
        }
      }
    }
    async function de(l) {
      const e = l.platform + ":" + l.pid;
      if (!F.value) {
        F.value = e;
        try {
          await M("user/unbind", l.platform, l.pid), z.success("解绑成功"), r.user && (r.user.bindings = I.value.filter(
            (k) => !(k.platform === l.platform && k.pid === l.pid)
          ));
        } catch (k) {
          z.error((k == null ? void 0 : k.message) || "解绑失败");
        } finally {
          F.value = null;
        }
      }
    }
    async function ve(l) {
      if (g.value === null) {
        g.value = l;
        try {
          await M("user/delete-token", l), z.success("会话已移除"), r.user && (r.user.tokens = r.user.tokens.filter((e) => e.inc !== l)), o.value = o.value.filter((e) => e !== l);
        } catch (e) {
          z.error((e == null ? void 0 : e.message) || "移除会话失败");
        } finally {
          g.value = null;
        }
      }
    }
    async function fe() {
      if (!(!o.value.length || H.value)) {
        H.value = !0;
        try {
          await M("user/delete-tokens", o.value), z.success("已批量移除会话"), r.user && (r.user.tokens = r.user.tokens.filter((l) => !o.value.includes(l.inc))), o.value = [];
        } catch (l) {
          z.error((l == null ? void 0 : l.message) || "批量移除失败");
        } finally {
          H.value = !1;
        }
      }
    }
    function me() {
      Y.value ? o.value = [] : o.value = V.value.map((l) => l.inc);
    }
    function W(l) {
      const e = new Date(l);
      return Number.isNaN(e.getTime()) ? String(l) : e.toLocaleString();
    }
    function pe(l) {
      return /Mobile|Android|iPhone|iPad|iPod/i.test(l);
    }
    function ge(l) {
      if (!l) return "未知";
      if (l.includes(":")) {
        const k = l.split(":");
        return `${k.slice(0, Math.max(1, k.length - 2)).join(":")}:**`;
      }
      const e = l.split(".");
      return e.length === 4 ? `${e[0]}.${e[1]}.**.**` : l;
    }
    function he(l) {
      return l ? l.replace(/^Mozilla\/5\.0 \(([^;]+); ([^;]+); ([^)]+)\).*$/, "$1 $2") : "未知";
    }
    const _e = O(() => [{
      icon: "check",
      label: "应用更改",
      disabled: !Object.keys(s.value).length || v.value,
      action: ae
    }, {
      type: "danger",
      icon: "sign-out",
      label: "退出登录",
      disabled: i.value,
      action: ie
    }]);
    return (l, e) => {
      const k = C("k-icon"), K = C("k-form"), A = C("el-button"), Z = C("el-empty"), ke = C("el-checkbox"), be = C("el-checkbox-group"), we = C("k-content"), ee = C("el-input"), Ce = C("el-dialog"), ye = C("k-layout");
      return d(), q(ye, {
        main: "page-profile",
        menu: _e.value
      }, {
        default: h(() => [
          u(we, null, {
            default: h(() => {
              var L;
              return [
                t("div", Xe, [
                  t("div", Ye, [
                    u(k, { name: "user-full" })
                  ]),
                  t("div", Ze, [
                    t("h1", null, m(((L = E(r).user) == null ? void 0 : L.name) || "用户资料"), 1),
                    e[7] || (e[7] = t("p", null, "管理你的个人资料与登录会话", -1))
                  ]),
                  e[8] || (e[8] = t("div", { class: "user-status" }, [
                    t("span", { class: "status-dot" }),
                    t("span", null, "已登录")
                  ], -1))
                ]),
                t("div", et, [
                  t("div", tt, [
                    u(k, { name: "edit" }),
                    e[9] || (e[9] = t("span", null, "基本资料", -1))
                  ]),
                  u(K, {
                    schema: oe.value,
                    modelValue: s.value,
                    "onUpdate:modelValue": e[0] || (e[0] = (c) => s.value = c)
                  }, null, 8, ["schema", "modelValue"])
                ]),
                t("div", lt, [
                  t("div", st, [
                    u(k, { name: "user-full" }),
                    e[11] || (e[11] = t("span", null, "平台绑定", -1)),
                    I.value.length ? (d(), f("span", nt, m(I.value.length), 1)) : T("", !0),
                    u(A, {
                      class: "action-btn add-binding-btn",
                      size: "small",
                      onClick: ue
                    }, {
                      default: h(() => [...e[10] || (e[10] = [
                        x("添加", -1)
                      ])]),
                      _: 1
                    })
                  ]),
                  I.value.length ? (d(), f("div", ot, [
                    (d(!0), f(te, null, le(I.value, (c) => {
                      var D;
                      return d(), f("div", {
                        class: "binding-item",
                        key: c.platform + ":" + c.pid
                      }, [
                        t("span", at, m(c.platform) + ":" + m(c.pid), 1),
                        c.bid === ((D = E(r).user) == null ? void 0 : D.id) ? (d(), f("span", it, "原账号")) : T("", !0),
                        u(A, {
                          class: "action-btn remove-btn",
                          size: "small",
                          loading: F.value === c.platform + ":" + c.pid,
                          disabled: !ne(c),
                          onClick: (Kt) => de(c)
                        }, {
                          default: h(() => [...e[12] || (e[12] = [
                            x("解绑", -1)
                          ])]),
                          _: 1
                        }, 8, ["loading", "disabled", "onClick"])
                      ]);
                    }), 128))
                  ])) : (d(), q(Z, {
                    key: 1,
                    description: "暂未绑定任何平台账号",
                    "image-size": 60
                  }))
                ]),
                t("div", ut, [
                  t("div", {
                    class: "section-title foldable",
                    onClick: e[1] || (e[1] = (c) => y.value = !y.value)
                  }, [
                    u(k, { name: "clock" }),
                    e[13] || (e[13] = t("span", null, "登录历史", -1)),
                    V.value.length ? (d(), f("span", rt, m(V.value.length), 1)) : T("", !0),
                    t("span", {
                      class: Q(["fold-arrow", { expanded: y.value }])
                    }, null, 2)
                  ]),
                  !y.value && V.value.length ? (d(), f("div", ct, " 共 " + m(V.value.length) + " 个登录会话，点击标题展开查看 ", 1)) : T("", !0),
                  Te(t("div", null, [
                    u(Be, {
                      name: "token",
                      tag: "div",
                      class: "token-list"
                    }, {
                      default: h(() => [
                        (d(!0), f(te, null, le(V.value, (c) => (d(), f("div", {
                          class: "token-item",
                          key: c.inc
                        }, [
                          t("div", dt, [
                            u(be, {
                              modelValue: o.value,
                              "onUpdate:modelValue": e[2] || (e[2] = (D) => o.value = D)
                            }, {
                              default: h(() => [
                                u(ke, {
                                  value: c.inc
                                }, null, 8, ["value"])
                              ]),
                              _: 2
                            }, 1032, ["modelValue"])
                          ]),
                          t("div", vt, [
                            u(k, {
                              name: pe(c.userAgent) ? "mobile" : "desktop"
                            }, null, 8, ["name"])
                          ]),
                          t("div", ft, [
                            t("div", mt, [
                              t("span", {
                                class: Q(["type-tag", c.type])
                              }, m(a[c.type] || c.type), 3),
                              t("span", pt, "登录于 " + m(W(c.createdAt)), 1)
                            ]),
                            t("div", gt, [
                              t("span", ht, [
                                u(k, { name: "clock" }),
                                x(" 最后访问 " + m(W(c.lastUsedAt)), 1)
                              ]),
                              t("span", _t, [
                                e[14] || (e[14] = t("span", { class: "detail-label" }, "IP", -1)),
                                x(" " + m(b.value ? c.address : ge(c.address)) + " ", 1),
                                u(A, {
                                  class: "action-btn ip-btn",
                                  size: "small",
                                  text: "",
                                  onClick: e[3] || (e[3] = (D) => b.value = !b.value)
                                }, {
                                  default: h(() => [
                                    x(m(b.value ? "隐藏" : "显示"), 1)
                                  ]),
                                  _: 1
                                })
                              ]),
                              t("span", kt, m(he(c.userAgent)), 1)
                            ])
                          ]),
                          t("div", bt, [
                            u(A, {
                              class: "action-btn remove-btn",
                              size: "small",
                              loading: g.value === c.inc,
                              onClick: (D) => ve(c.inc)
                            }, {
                              default: h(() => [...e[15] || (e[15] = [
                                x("移除会话", -1)
                              ])]),
                              _: 1
                            }, 8, ["loading", "onClick"])
                          ])
                        ]))), 128))
                      ]),
                      _: 1
                    }),
                    V.value.length ? T("", !0) : (d(), q(Z, {
                      key: 0,
                      description: "暂无登录历史"
                    })),
                    V.value.length ? (d(), f("div", wt, [
                      u(A, {
                        class: "action-btn select-btn",
                        size: "small",
                        onClick: me
                      }, {
                        default: h(() => [
                          x(m(Y.value ? "取消全选" : "全选"), 1)
                        ]),
                        _: 1
                      }),
                      u(A, {
                        class: "action-btn danger-btn",
                        size: "small",
                        loading: H.value,
                        disabled: !o.value.length,
                        onClick: fe
                      }, {
                        default: h(() => [
                          x("批量移除 (" + m(o.value.length) + ")", 1)
                        ]),
                        _: 1
                      }, 8, ["loading", "disabled"])
                    ])) : T("", !0)
                  ], 512), [
                    [Ae, y.value]
                  ])
                ])
              ];
            }),
            _: 1
          }),
          u(Ce, {
            modelValue: U.value,
            "onUpdate:modelValue": e[6] || (e[6] = (L) => U.value = L),
            title: "平台账户绑定",
            width: "420px",
            "close-on-click-modal": !1
          }, {
            default: h(() => [
              t("div", Ct, [
                u(ee, {
                  modelValue: S.value,
                  "onUpdate:modelValue": e[4] || (e[4] = (L) => S.value = L),
                  placeholder: "@ 平台名"
                }, null, 8, ["modelValue"]),
                u(ee, {
                  modelValue: w.value,
                  "onUpdate:modelValue": e[5] || (e[5] = (L) => w.value = L),
                  placeholder: "账号"
                }, null, 8, ["modelValue"]),
                u(A, {
                  class: "action-btn",
                  loading: P.value,
                  disabled: !S.value || !w.value,
                  onClick: ce
                }, {
                  default: h(() => [...e[16] || (e[16] = [
                    x("获取验证码", -1)
                  ])]),
                  _: 1
                }, 8, ["loading", "disabled"])
              ]),
              j.value ? (d(), f("div", yt, [
                t("p", null, [
                  e[17] || (e[17] = x("请使用 ", -1)),
                  t("strong", null, m(S.value) + ":" + m(w.value), 1),
                  e[18] || (e[18] = x(" 将下面的验证码发送给任意正在运行的机器人：", -1))
                ]),
                t("div", xt, m(j.value.token), 1),
                t("p", zt, "验证码将在 " + m(W(j.value.expiredAt)) + " 前有效", 1)
              ])) : T("", !0)
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        _: 1
      }, 8, ["menu"]);
    };
  }
}), Vt = /* @__PURE__ */ X($t, [["__scopeId", "data-v-00654b57"]]), Mt = ["width", "height", "fill"], St = /* @__PURE__ */ $({
  __name: "check",
  props: {
    size: { default: 24 },
    color: { default: "currentColor" }
  },
  setup(n) {
    return (a, s) => (d(), f("svg", {
      class: "k-icon check",
      width: n.size,
      height: n.size,
      fill: n.color,
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 448 512"
    }, [...s[0] || (s[0] = [
      t("path", { d: "M438.6 105.4C451.1 117.9 451.1 138.1 438.6 150.6L182.6 406.6C170.1 419.1 149.9 419.1 137.4 406.6L9.372 278.6C-3.124 266.1-3.124 245.9 9.372 233.4C21.87 220.9 42.13 220.9 54.63 233.4L159.1 338.7L393.4 105.4C405.9 92.88 426.1 92.88 438.6 105.4H438.6z" }, null, -1)
    ])], 8, Mt));
  }
}), Ht = ["width", "height", "fill"], Lt = /* @__PURE__ */ $({
  __name: "clock",
  props: {
    size: { default: 24 },
    color: { default: "currentColor" }
  },
  setup(n) {
    return (a, s) => (d(), f("svg", {
      class: "k-icon k-icon-clock",
      width: n.size,
      height: n.size,
      fill: n.color,
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 512 512"
    }, [...s[0] || (s[0] = [
      t("path", { d: "M256 512C114.6 512 0 397.4 0 256C0 114.6 114.6 0 256 0C397.4 0 512 114.6 512 256C512 397.4 397.4 512 256 512zM232 256C232 264 236 271.5 242.3 275.1L330.3 339.1C338.2 345.3 348.5 343.3 354.8 335.4C361.1 327.4 359.1 317.2 351.2 310.9L264.1 247.1C264 247.4 264 246.8 264 246.8V128C264 113.1 254 104 240 104C226 104 216 113.1 216 128V256z" }, null, -1)
    ])], 8, Ht));
  }
}), Tt = ["width", "height", "fill"], Bt = /* @__PURE__ */ $({
  __name: "desktop",
  props: {
    size: { default: 24 },
    color: { default: "currentColor" }
  },
  setup(n) {
    return (a, s) => (d(), f("svg", {
      class: "k-icon k-icon-desktop",
      width: n.size,
      height: n.size,
      fill: n.color,
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 576 512"
    }, [...s[0] || (s[0] = [
      t("path", { d: "M528 0H48C21.5 0 0 21.5 0 48v320c0 26.5 21.5 48 48 48h192l-16 48h-72c-13.25 0-24 10.75-24 24s10.75 24 24 24h272c13.25 0 24-10.75 24-24s-10.75-24-24-24h-72l-16-48h192c26.5 0 48-21.5 48-48V48c0-26.5-21.5-48-48-48zm-16 352H64V64h448v288z" }, null, -1)
    ])], 8, Tt));
  }
}), At = ["width", "height", "fill"], Ut = /* @__PURE__ */ $({
  __name: "lock",
  props: {
    size: { default: 24 },
    color: { default: "currentColor" }
  },
  setup(n) {
    return (a, s) => (d(), f("svg", {
      class: "k-icon k-icon-lock",
      width: n.size,
      height: n.size,
      fill: n.color,
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 448 512"
    }, [...s[0] || (s[0] = [
      t("path", { d: "M400 224h-24v-72C376 68.2 307.8 0 224 0S72 68.2 72 152v72H48c-26.5 0-48 21.5-48 48v192c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V272c0-26.5-21.5-48-48-48zm-104 0H152v-72c0-39.7 32.3-72 72-72s72 32.3 72 72v72z" }, null, -1)
    ])], 8, At));
  }
}), It = ["width", "height", "fill"], Dt = /* @__PURE__ */ $({
  __name: "mobile",
  props: {
    size: { default: 24 },
    color: { default: "currentColor" }
  },
  setup(n) {
    return (a, s) => (d(), f("svg", {
      class: "k-icon k-icon-mobile",
      width: n.size,
      height: n.size,
      fill: n.color,
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 384 512"
    }, [...s[0] || (s[0] = [
      t("path", { d: "M16 64C16 28.65 44.65 0 80 0H304C339.3 0 368 28.65 368 64V448C368 483.3 339.3 512 304 512H80C44.65 512 16 483.3 16 448V64zM224 448C224 434.7 213.3 424 200 424C186.7 424 176 434.7 176 448C176 461.3 186.7 472 200 472C213.3 472 224 461.3 224 448zM112 64V96H272V64H112z" }, null, -1)
    ])], 8, It));
  }
}), Pt = ["width", "height", "fill"], jt = /* @__PURE__ */ $({
  __name: "sign-in",
  props: {
    size: { default: 24 },
    color: { default: "currentColor" }
  },
  setup(n) {
    return (a, s) => (d(), f("svg", {
      class: "k-icon k-icon-sign-in",
      width: n.size,
      height: n.size,
      fill: n.color,
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 512 512"
    }, [...s[0] || (s[0] = [
      t("path", { d: "M384 256c0-8.188-3.125-16.38-9.375-22.62l-128-128C237.5 96.22 223.7 93.47 211.8 98.44C199.8 103.4 192 115.1 192 128v64H48C21.49 192 0 213.5 0 240v32C0 298.5 21.49 320 48 320H192v64c0 12.94 7.797 24.62 19.75 29.56c11.97 4.969 25.72 2.219 34.88-6.938l128-128C380.9 272.4 384 264.2 384 256zM224 384V288H48C39.18 288 32 280.8 32 272v-32C32 231.2 39.18 224 48 224H224L223.1 128l128 128L224 384zM432 32h-96C327.2 32 320 39.16 320 48S327.2 64 336 64h96C458.5 64 480 85.53 480 112v288c0 26.47-21.53 48-48 48h-96c-8.844 0-16 7.156-16 16s7.156 16 16 16h96c44.13 0 80-35.88 80-80v-288C512 67.88 476.1 32 432 32z" }, null, -1)
    ])], 8, Pt));
  }
}), Nt = ["width", "height", "fill"], Ot = /* @__PURE__ */ $({
  __name: "sign-out",
  props: {
    size: { default: 24 },
    color: { default: "currentColor" }
  },
  setup(n) {
    return (a, s) => (d(), f("svg", {
      class: "k-icon k-icon-sign-out",
      width: n.size,
      height: n.size,
      fill: n.color,
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 512 512"
    }, [...s[0] || (s[0] = [
      t("path", { d: "M176 448h-96C53.53 448 32 426.5 32 400v-288C32 85.53 53.53 64 80 64h96C184.8 64 192 56.84 192 48S184.8 32 176 32h-96C35.88 32 0 67.88 0 112v288C0 444.1 35.88 480 80 480h96C184.8 480 192 472.8 192 464S184.8 448 176 448zM502.6 233.4l-128-128c-9.156-9.156-22.91-11.91-34.88-6.938C327.8 103.4 320 115.1 320 128l.0918 63.1L176 192C149.5 192 128 213.5 128 240v32C128 298.5 149.5 320 176 320l144.1-.001L320 384c0 12.94 7.797 24.62 19.75 29.56c11.97 4.969 25.72 2.219 34.88-6.938l128-128C508.9 272.4 512 264.2 512 256S508.9 239.6 502.6 233.4zM352 384V288H176C167.2 288 160 280.8 160 272v-32C160 231.2 167.2 224 176 224H352l-.0039-96l128 128L352 384z" }, null, -1)
    ])], 8, Nt));
  }
}), Rt = ["width", "height", "fill"], Et = /* @__PURE__ */ $({
  __name: "user-full",
  props: {
    size: { default: 24 },
    color: { default: "currentColor" }
  },
  setup(n) {
    return (a, s) => (d(), f("svg", {
      class: "k-icon",
      width: n.size,
      height: n.size,
      fill: n.color,
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 512 512"
    }, [...s[0] || (s[0] = [
      t("path", { d: "M256 0C114.6 0 0 114.6 0 256s114.6 256 256 256s256-114.6 256-256S397.4 0 256 0zM256 480c-47.24 0-91.04-14.78-127.2-39.84C132.9 390.9 173.8 352 224 352h64c50.25 0 91.14 38.94 95.21 88.16C347 465.2 303.2 480 256 480zM411.7 416.7C397.6 361.3 347.7 320 288 320H224c-59.73 0-109.6 41.3-123.7 96.72C58.27 375.1 32 319 32 256c0-123.5 100.5-224 224-224s224 100.5 224 224C480 319 453.7 375.1 411.7 416.7zM256 128C211.8 128 176 163.8 176 208C176 252.2 211.8 288 256 288s80-35.82 80-80C336 163.8 300.2 128 256 128zM256 256C229.5 256 208 234.5 208 208S229.5 160 256 160s48 21.53 48 48S282.5 256 256 256z" }, null, -1)
    ])], 8, Rt));
  }
});
B.register("check", St);
B.register("clock", Lt);
B.register("desktop", Bt);
B.register("lock", Ut);
B.register("mobile", Dt);
B.register("sign-in", jt);
B.register("sign-out", Ot);
B.register("user-full", Et);
function se() {
  _.value.id = void 0, _.value.name = void 0, _.value.token = void 0, _.value.expiredAt = void 0, _.value.refreshToken = void 0;
}
async function Ft() {
  const { id: n, token: a, expiredAt: s, refreshToken: v } = _.value;
  if (n && a && s && s > Date.now()) {
    try {
      await M("login/token", n, a);
    } catch {
      se();
    }
    return;
  }
  if (v)
    try {
      await M("login/refresh", v);
    } catch {
      se();
    }
}
const Gt = (n) => {
  Ft(), n.on("activity", (i) => i.authority > 0 && (!r.user || r.user.authority < i.authority)), n.scope.disposables.push(N.beforeEach((i) => {
    var b, o;
    const { activity: g } = i.meta;
    if (!g) return;
    if ((g.authority > 0 || ((b = g.fields) == null ? void 0 : b.includes("user"))) && !r.user)
      return i.path === "/login" ? void 0 : "/login";
    if (g.authority && g.authority > (((o = r.user) == null ? void 0 : o.authority) ?? 0))
      return z.error("权限不足。"), !1;
    if (r.user && i.path === "/login")
      return "/profile";
  })), n.page({
    path: "/login",
    name: "登录",
    icon: "sign-in",
    position: "bottom",
    order: 500,
    disabled: () => !!r.user,
    component: Qe
  }), n.page({
    path: "/profile",
    name: "用户资料",
    icon: "user-full",
    fields: ["user"],
    position: "bottom",
    order: 500,
    component: Vt
  }), J(() => r.user, (i) => {
    if (!i)
      return N.push("/login");
    Object.assign(_.value, ze(i, ["id", "name", "token", "expiredAt"]));
    const g = N.currentRoute.value.redirectedFrom;
    g && !g.path.startsWith("/login") ? N.push(g) : N.push("/profile");
  }, { immediate: !0 }), J(() => r.refreshToken, (i) => {
    i && (_.value.refreshToken = i);
  });
  let a = null;
  function s() {
    a && clearInterval(a), a = setInterval(() => {
      if (r.user) {
        const i = M("user/heartbeat");
        i && i.catch(() => {
        });
      }
    }, 60 * 1e3);
  }
  function v() {
    a && (clearInterval(a), a = null);
  }
  J(() => r.user, (i) => {
    i ? s() : v();
  }, { immediate: !0 }), n.on("dispose", () => v());
};
export {
  Gt as default
};

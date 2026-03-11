(function() {
  "use strict";
  var n, l, u$1, i, r, o, e, f$1, c, s, a, p = {}, v = [], y = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, d = Array.isArray;
  function w(n2, l2) {
    for (var u2 in l2) n2[u2] = l2[u2];
    return n2;
  }
  function g(n2) {
    n2 && n2.parentNode && n2.parentNode.removeChild(n2);
  }
  function _(l2, u2, t) {
    var i2, r2, o2, e2 = {};
    for (o2 in u2) "key" == o2 ? i2 = u2[o2] : "ref" == o2 ? r2 = u2[o2] : e2[o2] = u2[o2];
    if (arguments.length > 2 && (e2.children = arguments.length > 3 ? n.call(arguments, 2) : t), "function" == typeof l2 && null != l2.defaultProps) for (o2 in l2.defaultProps) void 0 === e2[o2] && (e2[o2] = l2.defaultProps[o2]);
    return m(l2, e2, i2, r2, null);
  }
  function m(n2, t, i2, r2, o2) {
    var e2 = { type: n2, props: t, key: i2, ref: r2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: null == o2 ? ++u$1 : o2, __i: -1, __u: 0 };
    return null == o2 && null != l.vnode && l.vnode(e2), e2;
  }
  function k(n2) {
    return n2.children;
  }
  function x(n2, l2) {
    this.props = n2, this.context = l2;
  }
  function S(n2, l2) {
    if (null == l2) return n2.__ ? S(n2.__, n2.__i + 1) : null;
    for (var u2; l2 < n2.__k.length; l2++) if (null != (u2 = n2.__k[l2]) && null != u2.__e) return u2.__e;
    return "function" == typeof n2.type ? S(n2) : null;
  }
  function C(n2) {
    if (n2.__P && n2.__d) {
      var u2 = n2.__v, t = u2.__e, i2 = [], r2 = [], o2 = w({}, u2);
      o2.__v = u2.__v + 1, l.vnode && l.vnode(o2), z(n2.__P, o2, u2, n2.__n, n2.__P.namespaceURI, 32 & u2.__u ? [t] : null, i2, null == t ? S(u2) : t, !!(32 & u2.__u), r2), o2.__v = u2.__v, o2.__.__k[o2.__i] = o2, V(i2, o2, r2), u2.__e = u2.__ = null, o2.__e != t && M(o2);
    }
  }
  function M(n2) {
    if (null != (n2 = n2.__) && null != n2.__c) return n2.__e = n2.__c.base = null, n2.__k.some(function(l2) {
      if (null != l2 && null != l2.__e) return n2.__e = n2.__c.base = l2.__e;
    }), M(n2);
  }
  function $(n2) {
    (!n2.__d && (n2.__d = true) && i.push(n2) && !I.__r++ || r != l.debounceRendering) && ((r = l.debounceRendering) || o)(I);
  }
  function I() {
    try {
      for (var n2, l2 = 1; i.length; ) i.length > l2 && i.sort(e), n2 = i.shift(), l2 = i.length, C(n2);
    } finally {
      i.length = I.__r = 0;
    }
  }
  function P(n2, l2, u2, t, i2, r2, o2, e2, f2, c2, s2) {
    var a2, h, y2, d2, w2, g2, _2, m2 = t && t.__k || v, b = l2.length;
    for (f2 = A(u2, l2, m2, f2, b), a2 = 0; a2 < b; a2++) null != (y2 = u2.__k[a2]) && (h = -1 != y2.__i && m2[y2.__i] || p, y2.__i = a2, g2 = z(n2, y2, h, i2, r2, o2, e2, f2, c2, s2), d2 = y2.__e, y2.ref && h.ref != y2.ref && (h.ref && D(h.ref, null, y2), s2.push(y2.ref, y2.__c || d2, y2)), null == w2 && null != d2 && (w2 = d2), (_2 = !!(4 & y2.__u)) || h.__k === y2.__k ? f2 = H(y2, f2, n2, _2) : "function" == typeof y2.type && void 0 !== g2 ? f2 = g2 : d2 && (f2 = d2.nextSibling), y2.__u &= -7);
    return u2.__e = w2, f2;
  }
  function A(n2, l2, u2, t, i2) {
    var r2, o2, e2, f2, c2, s2 = u2.length, a2 = s2, h = 0;
    for (n2.__k = new Array(i2), r2 = 0; r2 < i2; r2++) null != (o2 = l2[r2]) && "boolean" != typeof o2 && "function" != typeof o2 ? ("string" == typeof o2 || "number" == typeof o2 || "bigint" == typeof o2 || o2.constructor == String ? o2 = n2.__k[r2] = m(null, o2, null, null, null) : d(o2) ? o2 = n2.__k[r2] = m(k, { children: o2 }, null, null, null) : void 0 === o2.constructor && o2.__b > 0 ? o2 = n2.__k[r2] = m(o2.type, o2.props, o2.key, o2.ref ? o2.ref : null, o2.__v) : n2.__k[r2] = o2, f2 = r2 + h, o2.__ = n2, o2.__b = n2.__b + 1, e2 = null, -1 != (c2 = o2.__i = T(o2, u2, f2, a2)) && (a2--, (e2 = u2[c2]) && (e2.__u |= 2)), null == e2 || null == e2.__v ? (-1 == c2 && (i2 > s2 ? h-- : i2 < s2 && h++), "function" != typeof o2.type && (o2.__u |= 4)) : c2 != f2 && (c2 == f2 - 1 ? h-- : c2 == f2 + 1 ? h++ : (c2 > f2 ? h-- : h++, o2.__u |= 4))) : n2.__k[r2] = null;
    if (a2) for (r2 = 0; r2 < s2; r2++) null != (e2 = u2[r2]) && 0 == (2 & e2.__u) && (e2.__e == t && (t = S(e2)), E(e2, e2));
    return t;
  }
  function H(n2, l2, u2, t) {
    var i2, r2;
    if ("function" == typeof n2.type) {
      for (i2 = n2.__k, r2 = 0; i2 && r2 < i2.length; r2++) i2[r2] && (i2[r2].__ = n2, l2 = H(i2[r2], l2, u2, t));
      return l2;
    }
    n2.__e != l2 && (t && (l2 && n2.type && !l2.parentNode && (l2 = S(n2)), u2.insertBefore(n2.__e, l2 || null)), l2 = n2.__e);
    do {
      l2 = l2 && l2.nextSibling;
    } while (null != l2 && 8 == l2.nodeType);
    return l2;
  }
  function T(n2, l2, u2, t) {
    var i2, r2, o2, e2 = n2.key, f2 = n2.type, c2 = l2[u2], s2 = null != c2 && 0 == (2 & c2.__u);
    if (null === c2 && null == e2 || s2 && e2 == c2.key && f2 == c2.type) return u2;
    if (t > (s2 ? 1 : 0)) {
      for (i2 = u2 - 1, r2 = u2 + 1; i2 >= 0 || r2 < l2.length; ) if (null != (c2 = l2[o2 = i2 >= 0 ? i2-- : r2++]) && 0 == (2 & c2.__u) && e2 == c2.key && f2 == c2.type) return o2;
    }
    return -1;
  }
  function j(n2, l2, u2) {
    "-" == l2[0] ? n2.setProperty(l2, null == u2 ? "" : u2) : n2[l2] = null == u2 ? "" : "number" != typeof u2 || y.test(l2) ? u2 : u2 + "px";
  }
  function F(n2, l2, u2, t, i2) {
    var r2, o2;
    n: if ("style" == l2) if ("string" == typeof u2) n2.style.cssText = u2;
    else {
      if ("string" == typeof t && (n2.style.cssText = t = ""), t) for (l2 in t) u2 && l2 in u2 || j(n2.style, l2, "");
      if (u2) for (l2 in u2) t && u2[l2] == t[l2] || j(n2.style, l2, u2[l2]);
    }
    else if ("o" == l2[0] && "n" == l2[1]) r2 = l2 != (l2 = l2.replace(f$1, "$1")), o2 = l2.toLowerCase(), l2 = o2 in n2 || "onFocusOut" == l2 || "onFocusIn" == l2 ? o2.slice(2) : l2.slice(2), n2.l || (n2.l = {}), n2.l[l2 + r2] = u2, u2 ? t ? u2.u = t.u : (u2.u = c, n2.addEventListener(l2, r2 ? a : s, r2)) : n2.removeEventListener(l2, r2 ? a : s, r2);
    else {
      if ("http://www.w3.org/2000/svg" == i2) l2 = l2.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if ("width" != l2 && "height" != l2 && "href" != l2 && "list" != l2 && "form" != l2 && "tabIndex" != l2 && "download" != l2 && "rowSpan" != l2 && "colSpan" != l2 && "role" != l2 && "popover" != l2 && l2 in n2) try {
        n2[l2] = null == u2 ? "" : u2;
        break n;
      } catch (n3) {
      }
      "function" == typeof u2 || (null == u2 || false === u2 && "-" != l2[4] ? n2.removeAttribute(l2) : n2.setAttribute(l2, "popover" == l2 && 1 == u2 ? "" : u2));
    }
  }
  function O(n2) {
    return function(u2) {
      if (this.l) {
        var t = this.l[u2.type + n2];
        if (null == u2.t) u2.t = c++;
        else if (u2.t < t.u) return;
        return t(l.event ? l.event(u2) : u2);
      }
    };
  }
  function z(n2, u2, t, i2, r2, o2, e2, f2, c2, s2) {
    var a2, h, p2, y2, _2, m2, b, S2, C2, M2, $2, I2, A2, H2, L, T2 = u2.type;
    if (void 0 !== u2.constructor) return null;
    128 & t.__u && (c2 = !!(32 & t.__u), o2 = [f2 = u2.__e = t.__e]), (a2 = l.__b) && a2(u2);
    n: if ("function" == typeof T2) try {
      if (S2 = u2.props, C2 = T2.prototype && T2.prototype.render, M2 = (a2 = T2.contextType) && i2[a2.__c], $2 = a2 ? M2 ? M2.props.value : a2.__ : i2, t.__c ? b = (h = u2.__c = t.__c).__ = h.__E : (C2 ? u2.__c = h = new T2(S2, $2) : (u2.__c = h = new x(S2, $2), h.constructor = T2, h.render = G), M2 && M2.sub(h), h.state || (h.state = {}), h.__n = i2, p2 = h.__d = true, h.__h = [], h._sb = []), C2 && null == h.__s && (h.__s = h.state), C2 && null != T2.getDerivedStateFromProps && (h.__s == h.state && (h.__s = w({}, h.__s)), w(h.__s, T2.getDerivedStateFromProps(S2, h.__s))), y2 = h.props, _2 = h.state, h.__v = u2, p2) C2 && null == T2.getDerivedStateFromProps && null != h.componentWillMount && h.componentWillMount(), C2 && null != h.componentDidMount && h.__h.push(h.componentDidMount);
      else {
        if (C2 && null == T2.getDerivedStateFromProps && S2 !== y2 && null != h.componentWillReceiveProps && h.componentWillReceiveProps(S2, $2), u2.__v == t.__v || !h.__e && null != h.shouldComponentUpdate && false === h.shouldComponentUpdate(S2, h.__s, $2)) {
          u2.__v != t.__v && (h.props = S2, h.state = h.__s, h.__d = false), u2.__e = t.__e, u2.__k = t.__k, u2.__k.some(function(n3) {
            n3 && (n3.__ = u2);
          }), v.push.apply(h.__h, h._sb), h._sb = [], h.__h.length && e2.push(h);
          break n;
        }
        null != h.componentWillUpdate && h.componentWillUpdate(S2, h.__s, $2), C2 && null != h.componentDidUpdate && h.__h.push(function() {
          h.componentDidUpdate(y2, _2, m2);
        });
      }
      if (h.context = $2, h.props = S2, h.__P = n2, h.__e = false, I2 = l.__r, A2 = 0, C2) h.state = h.__s, h.__d = false, I2 && I2(u2), a2 = h.render(h.props, h.state, h.context), v.push.apply(h.__h, h._sb), h._sb = [];
      else do {
        h.__d = false, I2 && I2(u2), a2 = h.render(h.props, h.state, h.context), h.state = h.__s;
      } while (h.__d && ++A2 < 25);
      h.state = h.__s, null != h.getChildContext && (i2 = w(w({}, i2), h.getChildContext())), C2 && !p2 && null != h.getSnapshotBeforeUpdate && (m2 = h.getSnapshotBeforeUpdate(y2, _2)), H2 = null != a2 && a2.type === k && null == a2.key ? q(a2.props.children) : a2, f2 = P(n2, d(H2) ? H2 : [H2], u2, t, i2, r2, o2, e2, f2, c2, s2), h.base = u2.__e, u2.__u &= -161, h.__h.length && e2.push(h), b && (h.__E = h.__ = null);
    } catch (n3) {
      if (u2.__v = null, c2 || null != o2) if (n3.then) {
        for (u2.__u |= c2 ? 160 : 128; f2 && 8 == f2.nodeType && f2.nextSibling; ) f2 = f2.nextSibling;
        o2[o2.indexOf(f2)] = null, u2.__e = f2;
      } else {
        for (L = o2.length; L--; ) g(o2[L]);
        N(u2);
      }
      else u2.__e = t.__e, u2.__k = t.__k, n3.then || N(u2);
      l.__e(n3, u2, t);
    }
    else null == o2 && u2.__v == t.__v ? (u2.__k = t.__k, u2.__e = t.__e) : f2 = u2.__e = B(t.__e, u2, t, i2, r2, o2, e2, c2, s2);
    return (a2 = l.diffed) && a2(u2), 128 & u2.__u ? void 0 : f2;
  }
  function N(n2) {
    n2 && (n2.__c && (n2.__c.__e = true), n2.__k && n2.__k.some(N));
  }
  function V(n2, u2, t) {
    for (var i2 = 0; i2 < t.length; i2++) D(t[i2], t[++i2], t[++i2]);
    l.__c && l.__c(u2, n2), n2.some(function(u3) {
      try {
        n2 = u3.__h, u3.__h = [], n2.some(function(n3) {
          n3.call(u3);
        });
      } catch (n3) {
        l.__e(n3, u3.__v);
      }
    });
  }
  function q(n2) {
    return "object" != typeof n2 || null == n2 || n2.__b > 0 ? n2 : d(n2) ? n2.map(q) : w({}, n2);
  }
  function B(u2, t, i2, r2, o2, e2, f2, c2, s2) {
    var a2, h, v2, y2, w2, _2, m2, b = i2.props || p, k2 = t.props, x2 = t.type;
    if ("svg" == x2 ? o2 = "http://www.w3.org/2000/svg" : "math" == x2 ? o2 = "http://www.w3.org/1998/Math/MathML" : o2 || (o2 = "http://www.w3.org/1999/xhtml"), null != e2) {
      for (a2 = 0; a2 < e2.length; a2++) if ((w2 = e2[a2]) && "setAttribute" in w2 == !!x2 && (x2 ? w2.localName == x2 : 3 == w2.nodeType)) {
        u2 = w2, e2[a2] = null;
        break;
      }
    }
    if (null == u2) {
      if (null == x2) return document.createTextNode(k2);
      u2 = document.createElementNS(o2, x2, k2.is && k2), c2 && (l.__m && l.__m(t, e2), c2 = false), e2 = null;
    }
    if (null == x2) b === k2 || c2 && u2.data == k2 || (u2.data = k2);
    else {
      if (e2 = e2 && n.call(u2.childNodes), !c2 && null != e2) for (b = {}, a2 = 0; a2 < u2.attributes.length; a2++) b[(w2 = u2.attributes[a2]).name] = w2.value;
      for (a2 in b) w2 = b[a2], "dangerouslySetInnerHTML" == a2 ? v2 = w2 : "children" == a2 || a2 in k2 || "value" == a2 && "defaultValue" in k2 || "checked" == a2 && "defaultChecked" in k2 || F(u2, a2, null, w2, o2);
      for (a2 in k2) w2 = k2[a2], "children" == a2 ? y2 = w2 : "dangerouslySetInnerHTML" == a2 ? h = w2 : "value" == a2 ? _2 = w2 : "checked" == a2 ? m2 = w2 : c2 && "function" != typeof w2 || b[a2] === w2 || F(u2, a2, w2, b[a2], o2);
      if (h) c2 || v2 && (h.__html == v2.__html || h.__html == u2.innerHTML) || (u2.innerHTML = h.__html), t.__k = [];
      else if (v2 && (u2.innerHTML = ""), P("template" == t.type ? u2.content : u2, d(y2) ? y2 : [y2], t, i2, r2, "foreignObject" == x2 ? "http://www.w3.org/1999/xhtml" : o2, e2, f2, e2 ? e2[0] : i2.__k && S(i2, 0), c2, s2), null != e2) for (a2 = e2.length; a2--; ) g(e2[a2]);
      c2 || (a2 = "value", "progress" == x2 && null == _2 ? u2.removeAttribute("value") : null != _2 && (_2 !== u2[a2] || "progress" == x2 && !_2 || "option" == x2 && _2 != b[a2]) && F(u2, a2, _2, b[a2], o2), a2 = "checked", null != m2 && m2 != u2[a2] && F(u2, a2, m2, b[a2], o2));
    }
    return u2;
  }
  function D(n2, u2, t) {
    try {
      if ("function" == typeof n2) {
        var i2 = "function" == typeof n2.__u;
        i2 && n2.__u(), i2 && null == u2 || (n2.__u = n2(u2));
      } else n2.current = u2;
    } catch (n3) {
      l.__e(n3, t);
    }
  }
  function E(n2, u2, t) {
    var i2, r2;
    if (l.unmount && l.unmount(n2), (i2 = n2.ref) && (i2.current && i2.current != n2.__e || D(i2, null, u2)), null != (i2 = n2.__c)) {
      if (i2.componentWillUnmount) try {
        i2.componentWillUnmount();
      } catch (n3) {
        l.__e(n3, u2);
      }
      i2.base = i2.__P = null;
    }
    if (i2 = n2.__k) for (r2 = 0; r2 < i2.length; r2++) i2[r2] && E(i2[r2], u2, t || "function" != typeof n2.type);
    t || g(n2.__e), n2.__c = n2.__ = n2.__e = void 0;
  }
  function G(n2, l2, u2) {
    return this.constructor(n2, u2);
  }
  function J(u2, t, i2) {
    var r2, o2, e2, f2;
    t == document && (t = document.documentElement), l.__ && l.__(u2, t), o2 = (r2 = false) ? null : t.__k, e2 = [], f2 = [], z(t, u2 = t.__k = _(k, null, [u2]), o2 || p, p, t.namespaceURI, o2 ? null : t.firstChild ? n.call(t.childNodes) : null, e2, o2 ? o2.__e : t.firstChild, r2, f2), V(e2, u2, f2);
  }
  n = v.slice, l = { __e: function(n2, l2, u2, t) {
    for (var i2, r2, o2; l2 = l2.__; ) if ((i2 = l2.__c) && !i2.__) try {
      if ((r2 = i2.constructor) && null != r2.getDerivedStateFromError && (i2.setState(r2.getDerivedStateFromError(n2)), o2 = i2.__d), null != i2.componentDidCatch && (i2.componentDidCatch(n2, t || {}), o2 = i2.__d), o2) return i2.__E = i2;
    } catch (l3) {
      n2 = l3;
    }
    throw n2;
  } }, u$1 = 0, x.prototype.setState = function(n2, l2) {
    var u2;
    u2 = null != this.__s && this.__s != this.state ? this.__s : this.__s = w({}, this.state), "function" == typeof n2 && (n2 = n2(w({}, u2), this.props)), n2 && w(u2, n2), null != n2 && this.__v && (l2 && this._sb.push(l2), $(this));
  }, x.prototype.forceUpdate = function(n2) {
    this.__v && (this.__e = true, n2 && this.__h.push(n2), $(this));
  }, x.prototype.render = k, i = [], o = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, e = function(n2, l2) {
    return n2.__v.__b - l2.__v.__b;
  }, I.__r = 0, f$1 = /(PointerCapture)$|Capture$/i, c = 0, s = O(false), a = O(true);
  var f = 0;
  function u(e2, t, n2, o2, i2, u2) {
    t || (t = {});
    var a2, c2, p2 = t;
    if ("ref" in p2) for (c2 in p2 = {}, t) "ref" == c2 ? a2 = t[c2] : p2[c2] = t[c2];
    var l$1 = { type: e2, props: p2, key: n2, ref: a2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --f, __i: -1, __u: 0, __source: i2, __self: u2 };
    if ("function" == typeof e2 && (a2 = e2.defaultProps)) for (c2 in a2) void 0 === p2[c2] && (p2[c2] = a2[c2]);
    return l.vnode && l.vnode(l$1), l$1;
  }
  const conditionColors = {
    sunny: "text-amber-500",
    cloudy: "text-slate-400",
    rainy: "text-blue-400",
    snowy: "text-cyan-300",
    stormy: "text-purple-500",
    "partly-cloudy": "text-amber-400"
  };
  function DailyWidget({ data }) {
    const currentColor = conditionColors[data.condition];
    return /* @__PURE__ */ u("div", { class: "w-[420px] bg-card border border-border rounded-lg shadow-sm", children: [
      /* @__PURE__ */ u("div", { class: "border-b border-border/50 pb-3 px-4 pt-4", children: [
        /* @__PURE__ */ u("div", { class: "flex items-center justify-between", children: [
          /* @__PURE__ */ u("div", { class: "flex items-center gap-2 font-semibold", children: [
            /* @__PURE__ */ u("span", { class: `text-lg ${currentColor}`, children: "☀" }),
            /* @__PURE__ */ u("span", { class: "text-base", children: "Today's Weather" })
          ] }),
          /* @__PURE__ */ u("span", { class: "text-xs text-muted-foreground", children: data.date })
        ] }),
        /* @__PURE__ */ u("span", { class: "text-xs text-muted-foreground -mt-1 block", children: data.location })
      ] }),
      /* @__PURE__ */ u("div", { class: "pt-3 px-3 pb-3", children: [
        data.currentTemp !== void 0 && /* @__PURE__ */ u("div", { class: "flex items-center justify-center mb-4", children: /* @__PURE__ */ u("span", { class: "text-5xl font-light", children: [
          data.currentTemp,
          "°"
        ] }) }),
        /* @__PURE__ */ u("div", { class: "flex items-center justify-center gap-6 mb-4 pb-3 border-b border-border/50", children: [
          /* @__PURE__ */ u("div", { class: "flex items-center gap-2", children: [
            /* @__PURE__ */ u("span", { class: "text-base", children: "🌅" }),
            /* @__PURE__ */ u("div", { class: "text-center", children: [
              /* @__PURE__ */ u("p", { class: "text-[10px] text-muted-foreground", children: "Sunrise" }),
              /* @__PURE__ */ u("p", { class: "text-xs font-medium", children: data.sunrise })
            ] })
          ] }),
          /* @__PURE__ */ u("div", { class: "h-6 w-px bg-border" }),
          /* @__PURE__ */ u("div", { class: "flex items-center gap-2", children: [
            /* @__PURE__ */ u("span", { class: "text-base", children: "🌇" }),
            /* @__PURE__ */ u("div", { class: "text-center", children: [
              /* @__PURE__ */ u("p", { class: "text-[10px] text-muted-foreground", children: "Sunset" }),
              /* @__PURE__ */ u("p", { class: "text-xs font-medium", children: data.sunset })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u("div", { class: "flex gap-1 overflow-x-auto pb-1", children: data.hourly.map((hour) => {
          const color = conditionColors[hour.condition];
          const isCurrentHour = hour.hour === data.currentHour;
          return /* @__PURE__ */ u(
            "div",
            {
              class: `flex flex-col items-center gap-1.5 min-w-[40px] px-1.5 py-2 rounded-lg transition-colors ${isCurrentHour ? "bg-primary/10 ring-1 ring-primary/20" : ""}`,
              children: [
                /* @__PURE__ */ u(
                  "span",
                  {
                    class: `text-[10px] ${isCurrentHour ? "text-primary font-medium" : "text-muted-foreground"}`,
                    children: hour.hour
                  }
                ),
                /* @__PURE__ */ u("span", { class: `text-sm ${color}`, children: [
                  hour.condition === "sunny" && "☀",
                  hour.condition === "cloudy" && "☁",
                  hour.condition === "rainy" && "🌧",
                  hour.condition === "snowy" && "❄",
                  hour.condition === "stormy" && "⛈",
                  hour.condition === "partly-cloudy" && "⛅"
                ] }),
                /* @__PURE__ */ u(
                  "span",
                  {
                    class: `text-xs ${isCurrentHour ? "font-medium" : ""}`,
                    children: [
                      hour.temperature,
                      "°"
                    ]
                  }
                )
              ]
            }
          );
        }) })
      ] })
    ] });
  }
  function WeeklyWidget({ data }) {
    return /* @__PURE__ */ u("div", { class: "w-[420px] bg-card border border-border rounded-lg shadow-sm", children: [
      /* @__PURE__ */ u("div", { class: "border-b border-border/50 pb-3 px-4 pt-4", children: /* @__PURE__ */ u("div", { class: "flex items-center gap-2 font-semibold", children: [
        /* @__PURE__ */ u("span", { class: "text-base", children: "7-Day Forecast" }),
        /* @__PURE__ */ u("span", { class: "text-xs text-muted-foreground font-normal", children: data.location })
      ] }) }),
      /* @__PURE__ */ u("div", { class: "pt-3 px-2 pb-3", children: /* @__PURE__ */ u("div", { class: "space-y-1", children: data.days.map((day) => {
        const color = conditionColors[day.condition];
        return /* @__PURE__ */ u(
          "div",
          {
            class: "flex items-center gap-3 px-2 py-1.5 rounded-md hover:bg-muted/50 transition-colors",
            children: [
              /* @__PURE__ */ u("div", { class: "w-12 text-xs text-muted-foreground", children: day.day }),
              /* @__PURE__ */ u("div", { class: "w-14 text-[10px] text-muted-foreground/60", children: day.date }),
              /* @__PURE__ */ u("span", { class: `text-lg ${color}`, children: [
                day.condition === "sunny" && "☀",
                day.condition === "cloudy" && "☁",
                day.condition === "rainy" && "🌧",
                day.condition === "snowy" && "❄",
                day.condition === "stormy" && "⛈",
                day.condition === "partly-cloudy" && "⛅"
              ] }),
              /* @__PURE__ */ u("div", { class: "flex-1 flex items-center justify-end gap-2", children: [
                /* @__PURE__ */ u("div", { class: "flex items-center gap-1 w-12 justify-end", children: /* @__PURE__ */ u("span", { class: "text-xs text-muted-foreground", children: [
                  day.low,
                  "°"
                ] }) }),
                /* @__PURE__ */ u("div", { class: "w-16 h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ u(
                  "div",
                  {
                    class: "h-full bg-gradient-to-r from-blue-400 to-amber-400 rounded-full",
                    style: {
                      width: `${Math.min(
                        100,
                        Math.max(20, (day.high - day.low) / 20 * 100)
                      )}%`,
                      marginLeft: `${Math.max(0, Math.min(80, (day.low - 10) / 30 * 80))}%`
                    }
                  }
                ) }),
                /* @__PURE__ */ u("div", { class: "flex items-center gap-1 w-8 justify-end", children: /* @__PURE__ */ u("span", { class: "text-xs font-medium", children: [
                  day.high,
                  "°"
                ] }) })
              ] }),
              /* @__PURE__ */ u("div", { class: "w-10 text-[10px] text-blue-400 text-right", children: [
                day.precipitation,
                "%"
              ] })
            ]
          }
        );
      }) }) })
    ] });
  }
  const styleCache = /* @__PURE__ */ new Map();
  async function loadStyles(widgetType) {
    if (styleCache.has(widgetType)) {
      return styleCache.get(widgetType);
    }
    const response = await fetch(`/api/widgets/${widgetType}/bundle.css`);
    if (!response.ok) {
      console.warn(`Failed to load styles for ${widgetType}`);
      return "";
    }
    const css = await response.text();
    styleCache.set(widgetType, css);
    return css;
  }
  class HonamiWidgetElement extends HTMLElement {
    async connectedCallback() {
      const type = this.getAttribute("type");
      const payloadRaw = this.getAttribute("data-payload") || "{}";
      const payload = JSON.parse(payloadRaw);
      const shadow = this.attachShadow({ mode: "open" });
      const style = document.createElement("style");
      const css = await loadStyles(type || "");
      style.textContent = css;
      shadow.appendChild(style);
      const container = document.createElement("div");
      shadow.appendChild(container);
      if (type === "weather-daily") {
        J(/* @__PURE__ */ u(DailyWidget, { data: payload }), container);
      } else if (type === "weather-weekly") {
        J(/* @__PURE__ */ u(WeeklyWidget, { data: payload }), container);
      } else {
        container.innerHTML = `
                <div class="p-3 bg-red-100 border border-red-200 rounded-lg">
                    <p>Unknown widget type: <code>${type}</code></p>
                </div>
            `;
      }
    }
  }
  customElements.define("honami-widget", HonamiWidgetElement);
  console.log("[HonamiWeatherPlugin] Custom element registered");
})();

(function() {
  "use strict";
  var n, l$1, u$2, i$1, r$1, o, e$1, f$2, c$1, s$1, a$1, p = {}, v$1 = [], y = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, d = Array.isArray;
  function w$1(n2, l2) {
    for (var u2 in l2) n2[u2] = l2[u2];
    return n2;
  }
  function g$1(n2) {
    n2 && n2.parentNode && n2.parentNode.removeChild(n2);
  }
  function _(l2, u2, t) {
    var i2, r2, o2, e2 = {};
    for (o2 in u2) "key" == o2 ? i2 = u2[o2] : "ref" == o2 ? r2 = u2[o2] : e2[o2] = u2[o2];
    if (arguments.length > 2 && (e2.children = arguments.length > 3 ? n.call(arguments, 2) : t), "function" == typeof l2 && null != l2.defaultProps) for (o2 in l2.defaultProps) void 0 === e2[o2] && (e2[o2] = l2.defaultProps[o2]);
    return m$1(l2, e2, i2, r2, null);
  }
  function m$1(n2, t, i2, r2, o2) {
    var e2 = { type: n2, props: t, key: i2, ref: r2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: null == o2 ? ++u$2 : o2, __i: -1, __u: 0 };
    return null == o2 && null != l$1.vnode && l$1.vnode(e2), e2;
  }
  function k$1(n2) {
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
      var u2 = n2.__v, t = u2.__e, i2 = [], r2 = [], o2 = w$1({}, u2);
      o2.__v = u2.__v + 1, l$1.vnode && l$1.vnode(o2), z$1(n2.__P, o2, u2, n2.__n, n2.__P.namespaceURI, 32 & u2.__u ? [t] : null, i2, null == t ? S(u2) : t, !!(32 & u2.__u), r2), o2.__v = u2.__v, o2.__.__k[o2.__i] = o2, V$1(i2, o2, r2), u2.__e = u2.__ = null, o2.__e != t && M$1(o2);
    }
  }
  function M$1(n2) {
    if (null != (n2 = n2.__) && null != n2.__c) return n2.__e = n2.__c.base = null, n2.__k.some(function(l2) {
      if (null != l2 && null != l2.__e) return n2.__e = n2.__c.base = l2.__e;
    }), M$1(n2);
  }
  function $(n2) {
    (!n2.__d && (n2.__d = true) && i$1.push(n2) && !I.__r++ || r$1 != l$1.debounceRendering) && ((r$1 = l$1.debounceRendering) || o)(I);
  }
  function I() {
    try {
      for (var n2, l2 = 1; i$1.length; ) i$1.length > l2 && i$1.sort(e$1), n2 = i$1.shift(), l2 = i$1.length, C(n2);
    } finally {
      i$1.length = I.__r = 0;
    }
  }
  function P$1(n2, l2, u2, t, i2, r2, o2, e2, f2, c2, s2) {
    var a2, h, y2, d2, w2, g2, _2, m2 = t && t.__k || v$1, b = l2.length;
    for (f2 = A$1(u2, l2, m2, f2, b), a2 = 0; a2 < b; a2++) null != (y2 = u2.__k[a2]) && (h = -1 != y2.__i && m2[y2.__i] || p, y2.__i = a2, g2 = z$1(n2, y2, h, i2, r2, o2, e2, f2, c2, s2), d2 = y2.__e, y2.ref && h.ref != y2.ref && (h.ref && D$1(h.ref, null, y2), s2.push(y2.ref, y2.__c || d2, y2)), null == w2 && null != d2 && (w2 = d2), (_2 = !!(4 & y2.__u)) || h.__k === y2.__k ? f2 = H$1(y2, f2, n2, _2) : "function" == typeof y2.type && void 0 !== g2 ? f2 = g2 : d2 && (f2 = d2.nextSibling), y2.__u &= -7);
    return u2.__e = w2, f2;
  }
  function A$1(n2, l2, u2, t, i2) {
    var r2, o2, e2, f2, c2, s2 = u2.length, a2 = s2, h = 0;
    for (n2.__k = new Array(i2), r2 = 0; r2 < i2; r2++) null != (o2 = l2[r2]) && "boolean" != typeof o2 && "function" != typeof o2 ? ("string" == typeof o2 || "number" == typeof o2 || "bigint" == typeof o2 || o2.constructor == String ? o2 = n2.__k[r2] = m$1(null, o2, null, null, null) : d(o2) ? o2 = n2.__k[r2] = m$1(k$1, { children: o2 }, null, null, null) : void 0 === o2.constructor && o2.__b > 0 ? o2 = n2.__k[r2] = m$1(o2.type, o2.props, o2.key, o2.ref ? o2.ref : null, o2.__v) : n2.__k[r2] = o2, f2 = r2 + h, o2.__ = n2, o2.__b = n2.__b + 1, e2 = null, -1 != (c2 = o2.__i = T$1(o2, u2, f2, a2)) && (a2--, (e2 = u2[c2]) && (e2.__u |= 2)), null == e2 || null == e2.__v ? (-1 == c2 && (i2 > s2 ? h-- : i2 < s2 && h++), "function" != typeof o2.type && (o2.__u |= 4)) : c2 != f2 && (c2 == f2 - 1 ? h-- : c2 == f2 + 1 ? h++ : (c2 > f2 ? h-- : h++, o2.__u |= 4))) : n2.__k[r2] = null;
    if (a2) for (r2 = 0; r2 < s2; r2++) null != (e2 = u2[r2]) && 0 == (2 & e2.__u) && (e2.__e == t && (t = S(e2)), E$1(e2, e2));
    return t;
  }
  function H$1(n2, l2, u2, t) {
    var i2, r2;
    if ("function" == typeof n2.type) {
      for (i2 = n2.__k, r2 = 0; i2 && r2 < i2.length; r2++) i2[r2] && (i2[r2].__ = n2, l2 = H$1(i2[r2], l2, u2, t));
      return l2;
    }
    n2.__e != l2 && (t && (l2 && n2.type && !l2.parentNode && (l2 = S(n2)), u2.insertBefore(n2.__e, l2 || null)), l2 = n2.__e);
    do {
      l2 = l2 && l2.nextSibling;
    } while (null != l2 && 8 == l2.nodeType);
    return l2;
  }
  function L(n2, l2) {
    return l2 = l2 || [], null == n2 || "boolean" == typeof n2 || (d(n2) ? n2.some(function(n3) {
      L(n3, l2);
    }) : l2.push(n2)), l2;
  }
  function T$1(n2, l2, u2, t) {
    var i2, r2, o2, e2 = n2.key, f2 = n2.type, c2 = l2[u2], s2 = null != c2 && 0 == (2 & c2.__u);
    if (null === c2 && null == e2 || s2 && e2 == c2.key && f2 == c2.type) return u2;
    if (t > (s2 ? 1 : 0)) {
      for (i2 = u2 - 1, r2 = u2 + 1; i2 >= 0 || r2 < l2.length; ) if (null != (c2 = l2[o2 = i2 >= 0 ? i2-- : r2++]) && 0 == (2 & c2.__u) && e2 == c2.key && f2 == c2.type) return o2;
    }
    return -1;
  }
  function j$2(n2, l2, u2) {
    "-" == l2[0] ? n2.setProperty(l2, null == u2 ? "" : u2) : n2[l2] = null == u2 ? "" : "number" != typeof u2 || y.test(l2) ? u2 : u2 + "px";
  }
  function F(n2, l2, u2, t, i2) {
    var r2, o2;
    n: if ("style" == l2) if ("string" == typeof u2) n2.style.cssText = u2;
    else {
      if ("string" == typeof t && (n2.style.cssText = t = ""), t) for (l2 in t) u2 && l2 in u2 || j$2(n2.style, l2, "");
      if (u2) for (l2 in u2) t && u2[l2] == t[l2] || j$2(n2.style, l2, u2[l2]);
    }
    else if ("o" == l2[0] && "n" == l2[1]) r2 = l2 != (l2 = l2.replace(f$2, "$1")), o2 = l2.toLowerCase(), l2 = o2 in n2 || "onFocusOut" == l2 || "onFocusIn" == l2 ? o2.slice(2) : l2.slice(2), n2.l || (n2.l = {}), n2.l[l2 + r2] = u2, u2 ? t ? u2.u = t.u : (u2.u = c$1, n2.addEventListener(l2, r2 ? a$1 : s$1, r2)) : n2.removeEventListener(l2, r2 ? a$1 : s$1, r2);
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
  function O$1(n2) {
    return function(u2) {
      if (this.l) {
        var t = this.l[u2.type + n2];
        if (null == u2.t) u2.t = c$1++;
        else if (u2.t < t.u) return;
        return t(l$1.event ? l$1.event(u2) : u2);
      }
    };
  }
  function z$1(n2, u2, t, i2, r2, o2, e2, f2, c2, s2) {
    var a2, h, p2, y2, _2, m2, b, S2, C2, M2, $2, I2, A2, H2, L2, T2 = u2.type;
    if (void 0 !== u2.constructor) return null;
    128 & t.__u && (c2 = !!(32 & t.__u), o2 = [f2 = u2.__e = t.__e]), (a2 = l$1.__b) && a2(u2);
    n: if ("function" == typeof T2) try {
      if (S2 = u2.props, C2 = T2.prototype && T2.prototype.render, M2 = (a2 = T2.contextType) && i2[a2.__c], $2 = a2 ? M2 ? M2.props.value : a2.__ : i2, t.__c ? b = (h = u2.__c = t.__c).__ = h.__E : (C2 ? u2.__c = h = new T2(S2, $2) : (u2.__c = h = new x(S2, $2), h.constructor = T2, h.render = G$1), M2 && M2.sub(h), h.state || (h.state = {}), h.__n = i2, p2 = h.__d = true, h.__h = [], h._sb = []), C2 && null == h.__s && (h.__s = h.state), C2 && null != T2.getDerivedStateFromProps && (h.__s == h.state && (h.__s = w$1({}, h.__s)), w$1(h.__s, T2.getDerivedStateFromProps(S2, h.__s))), y2 = h.props, _2 = h.state, h.__v = u2, p2) C2 && null == T2.getDerivedStateFromProps && null != h.componentWillMount && h.componentWillMount(), C2 && null != h.componentDidMount && h.__h.push(h.componentDidMount);
      else {
        if (C2 && null == T2.getDerivedStateFromProps && S2 !== y2 && null != h.componentWillReceiveProps && h.componentWillReceiveProps(S2, $2), u2.__v == t.__v || !h.__e && null != h.shouldComponentUpdate && false === h.shouldComponentUpdate(S2, h.__s, $2)) {
          u2.__v != t.__v && (h.props = S2, h.state = h.__s, h.__d = false), u2.__e = t.__e, u2.__k = t.__k, u2.__k.some(function(n3) {
            n3 && (n3.__ = u2);
          }), v$1.push.apply(h.__h, h._sb), h._sb = [], h.__h.length && e2.push(h);
          break n;
        }
        null != h.componentWillUpdate && h.componentWillUpdate(S2, h.__s, $2), C2 && null != h.componentDidUpdate && h.__h.push(function() {
          h.componentDidUpdate(y2, _2, m2);
        });
      }
      if (h.context = $2, h.props = S2, h.__P = n2, h.__e = false, I2 = l$1.__r, A2 = 0, C2) h.state = h.__s, h.__d = false, I2 && I2(u2), a2 = h.render(h.props, h.state, h.context), v$1.push.apply(h.__h, h._sb), h._sb = [];
      else do {
        h.__d = false, I2 && I2(u2), a2 = h.render(h.props, h.state, h.context), h.state = h.__s;
      } while (h.__d && ++A2 < 25);
      h.state = h.__s, null != h.getChildContext && (i2 = w$1(w$1({}, i2), h.getChildContext())), C2 && !p2 && null != h.getSnapshotBeforeUpdate && (m2 = h.getSnapshotBeforeUpdate(y2, _2)), H2 = null != a2 && a2.type === k$1 && null == a2.key ? q$1(a2.props.children) : a2, f2 = P$1(n2, d(H2) ? H2 : [H2], u2, t, i2, r2, o2, e2, f2, c2, s2), h.base = u2.__e, u2.__u &= -161, h.__h.length && e2.push(h), b && (h.__E = h.__ = null);
    } catch (n3) {
      if (u2.__v = null, c2 || null != o2) if (n3.then) {
        for (u2.__u |= c2 ? 160 : 128; f2 && 8 == f2.nodeType && f2.nextSibling; ) f2 = f2.nextSibling;
        o2[o2.indexOf(f2)] = null, u2.__e = f2;
      } else {
        for (L2 = o2.length; L2--; ) g$1(o2[L2]);
        N(u2);
      }
      else u2.__e = t.__e, u2.__k = t.__k, n3.then || N(u2);
      l$1.__e(n3, u2, t);
    }
    else null == o2 && u2.__v == t.__v ? (u2.__k = t.__k, u2.__e = t.__e) : f2 = u2.__e = B$2(t.__e, u2, t, i2, r2, o2, e2, c2, s2);
    return (a2 = l$1.diffed) && a2(u2), 128 & u2.__u ? void 0 : f2;
  }
  function N(n2) {
    n2 && (n2.__c && (n2.__c.__e = true), n2.__k && n2.__k.some(N));
  }
  function V$1(n2, u2, t) {
    for (var i2 = 0; i2 < t.length; i2++) D$1(t[i2], t[++i2], t[++i2]);
    l$1.__c && l$1.__c(u2, n2), n2.some(function(u3) {
      try {
        n2 = u3.__h, u3.__h = [], n2.some(function(n3) {
          n3.call(u3);
        });
      } catch (n3) {
        l$1.__e(n3, u3.__v);
      }
    });
  }
  function q$1(n2) {
    return "object" != typeof n2 || null == n2 || n2.__b > 0 ? n2 : d(n2) ? n2.map(q$1) : w$1({}, n2);
  }
  function B$2(u2, t, i2, r2, o2, e2, f2, c2, s2) {
    var a2, h, v2, y2, w2, _2, m2, b = i2.props || p, k2 = t.props, x2 = t.type;
    if ("svg" == x2 ? o2 = "http://www.w3.org/2000/svg" : "math" == x2 ? o2 = "http://www.w3.org/1998/Math/MathML" : o2 || (o2 = "http://www.w3.org/1999/xhtml"), null != e2) {
      for (a2 = 0; a2 < e2.length; a2++) if ((w2 = e2[a2]) && "setAttribute" in w2 == !!x2 && (x2 ? w2.localName == x2 : 3 == w2.nodeType)) {
        u2 = w2, e2[a2] = null;
        break;
      }
    }
    if (null == u2) {
      if (null == x2) return document.createTextNode(k2);
      u2 = document.createElementNS(o2, x2, k2.is && k2), c2 && (l$1.__m && l$1.__m(t, e2), c2 = false), e2 = null;
    }
    if (null == x2) b === k2 || c2 && u2.data == k2 || (u2.data = k2);
    else {
      if (e2 = e2 && n.call(u2.childNodes), !c2 && null != e2) for (b = {}, a2 = 0; a2 < u2.attributes.length; a2++) b[(w2 = u2.attributes[a2]).name] = w2.value;
      for (a2 in b) w2 = b[a2], "dangerouslySetInnerHTML" == a2 ? v2 = w2 : "children" == a2 || a2 in k2 || "value" == a2 && "defaultValue" in k2 || "checked" == a2 && "defaultChecked" in k2 || F(u2, a2, null, w2, o2);
      for (a2 in k2) w2 = k2[a2], "children" == a2 ? y2 = w2 : "dangerouslySetInnerHTML" == a2 ? h = w2 : "value" == a2 ? _2 = w2 : "checked" == a2 ? m2 = w2 : c2 && "function" != typeof w2 || b[a2] === w2 || F(u2, a2, w2, b[a2], o2);
      if (h) c2 || v2 && (h.__html == v2.__html || h.__html == u2.innerHTML) || (u2.innerHTML = h.__html), t.__k = [];
      else if (v2 && (u2.innerHTML = ""), P$1("template" == t.type ? u2.content : u2, d(y2) ? y2 : [y2], t, i2, r2, "foreignObject" == x2 ? "http://www.w3.org/1999/xhtml" : o2, e2, f2, e2 ? e2[0] : i2.__k && S(i2, 0), c2, s2), null != e2) for (a2 = e2.length; a2--; ) g$1(e2[a2]);
      c2 || (a2 = "value", "progress" == x2 && null == _2 ? u2.removeAttribute("value") : null != _2 && (_2 !== u2[a2] || "progress" == x2 && !_2 || "option" == x2 && _2 != b[a2]) && F(u2, a2, _2, b[a2], o2), a2 = "checked", null != m2 && m2 != u2[a2] && F(u2, a2, m2, b[a2], o2));
    }
    return u2;
  }
  function D$1(n2, u2, t) {
    try {
      if ("function" == typeof n2) {
        var i2 = "function" == typeof n2.__u;
        i2 && n2.__u(), i2 && null == u2 || (n2.__u = n2(u2));
      } else n2.current = u2;
    } catch (n3) {
      l$1.__e(n3, t);
    }
  }
  function E$1(n2, u2, t) {
    var i2, r2;
    if (l$1.unmount && l$1.unmount(n2), (i2 = n2.ref) && (i2.current && i2.current != n2.__e || D$1(i2, null, u2)), null != (i2 = n2.__c)) {
      if (i2.componentWillUnmount) try {
        i2.componentWillUnmount();
      } catch (n3) {
        l$1.__e(n3, u2);
      }
      i2.base = i2.__P = null;
    }
    if (i2 = n2.__k) for (r2 = 0; r2 < i2.length; r2++) i2[r2] && E$1(i2[r2], u2, t || "function" != typeof n2.type);
    t || g$1(n2.__e), n2.__c = n2.__ = n2.__e = void 0;
  }
  function G$1(n2, l2, u2) {
    return this.constructor(n2, u2);
  }
  function J$1(u2, t, i2) {
    var r2, o2, e2, f2;
    t == document && (t = document.documentElement), l$1.__ && l$1.__(u2, t), o2 = (r2 = false) ? null : t.__k, e2 = [], f2 = [], z$1(t, u2 = t.__k = _(k$1, null, [u2]), o2 || p, p, t.namespaceURI, o2 ? null : t.firstChild ? n.call(t.childNodes) : null, e2, o2 ? o2.__e : t.firstChild, r2, f2), V$1(e2, u2, f2);
  }
  n = v$1.slice, l$1 = { __e: function(n2, l2, u2, t) {
    for (var i2, r2, o2; l2 = l2.__; ) if ((i2 = l2.__c) && !i2.__) try {
      if ((r2 = i2.constructor) && null != r2.getDerivedStateFromError && (i2.setState(r2.getDerivedStateFromError(n2)), o2 = i2.__d), null != i2.componentDidCatch && (i2.componentDidCatch(n2, t || {}), o2 = i2.__d), o2) return i2.__E = i2;
    } catch (l3) {
      n2 = l3;
    }
    throw n2;
  } }, u$2 = 0, x.prototype.setState = function(n2, l2) {
    var u2;
    u2 = null != this.__s && this.__s != this.state ? this.__s : this.__s = w$1({}, this.state), "function" == typeof n2 && (n2 = n2(w$1({}, u2), this.props)), n2 && w$1(u2, n2), null != n2 && this.__v && (l2 && this._sb.push(l2), $(this));
  }, x.prototype.forceUpdate = function(n2) {
    this.__v && (this.__e = true, n2 && this.__h.push(n2), $(this));
  }, x.prototype.render = k$1, i$1 = [], o = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, e$1 = function(n2, l2) {
    return n2.__v.__b - l2.__v.__b;
  }, I.__r = 0, f$2 = /(PointerCapture)$|Capture$/i, c$1 = 0, s$1 = O$1(false), a$1 = O$1(true);
  var f$1 = 0;
  function u$1(e2, t, n2, o2, i2, u2) {
    t || (t = {});
    var a2, c2, p2 = t;
    if ("ref" in p2) for (c2 in p2 = {}, t) "ref" == c2 ? a2 = t[c2] : p2[c2] = t[c2];
    var l2 = { type: e2, props: p2, key: n2, ref: a2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --f$1, __i: -1, __u: 0, __source: i2, __self: u2 };
    if ("function" == typeof e2 && (a2 = e2.defaultProps)) for (c2 in a2) void 0 === p2[c2] && (p2[c2] = a2[c2]);
    return l$1.vnode && l$1.vnode(l2), l2;
  }
  const $j = [["path", { d: "M7 17.5C4.23858 17.5 2 15.336 2 12.6667C2 10.1537 3.98398 8.0886 6.52042 7.85528M17.5 17.5C19.9853 17.5 22 15.5524 22 13.15C22 10.7476 19.9853 8.8 17.5 8.8C17.4925 8.8 17.485 8.80002 17.4776 8.80005M17.4776 8.80005C17.4924 8.64084 17.5 8.47961 17.5 8.31667C17.5 5.38035 15.0376 3 12 3C9.12324 3 6.76233 5.135 6.52042 7.85528M17.4776 8.80005C17.3753 9.89668 16.9286 10.8973 16.2428 11.7M6.52042 7.85528C6.67826 7.84076 6.83823 7.83333 7 7.83333C8.12582 7.83333 9.16474 8.19302 10.0005 8.8", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }], ["path", { d: "M12.5784 14L10.8043 16.6838C10.5668 17.0431 10.4481 17.2227 10.5217 17.3614C10.5952 17.5 10.8093 17.5 11.2375 17.5H12.7625C13.1907 17.5 13.4048 17.5 13.4783 17.6386C13.5519 17.7773 13.4332 17.9569 13.1957 18.3162L11.4216 21", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]], hH = [["path", { d: "M17.4776 10.0001C17.485 10 17.4925 10 17.5 10C19.9853 10 22 12.0147 22 14.5C22 16.9853 19.9853 19 17.5 19H7C4.23858 19 2 16.7614 2 14C2 11.4003 3.98398 9.26407 6.52042 9.0227M17.4776 10.0001C17.4924 9.83536 17.5 9.66856 17.5 9.5C17.5 6.46243 15.0376 4 12 4C9.12324 4 6.76233 6.20862 6.52042 9.0227M17.4776 10.0001C17.3753 11.1345 16.9286 12.1696 16.2428 13M6.52042 9.0227C6.67826 9.00768 6.83823 9 7 9C8.12582 9 9.16474 9.37209 10.0005 10", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]], xor = [["path", { d: "M3 7.67122C3 5.99755 4.47444 4.34363 5.50935 3.38889C6.0714 2.87037 6.9286 2.87037 7.49065 3.38889C8.52556 4.34363 10 5.99755 10 7.67122C10 9.31217 8.67462 11 6.5 11C4.32538 11 3 9.31217 3 7.67122Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }], ["path", { d: "M8.5 17.6712C8.5 15.9975 9.97444 14.3436 11.0093 13.3889C11.5714 12.8704 12.4286 12.8704 12.9907 13.3889C14.0256 14.3436 15.5 15.9975 15.5 17.6712C15.5 19.3122 14.1746 21 12 21C9.82538 21 8.5 19.3122 8.5 17.6712Z", stroke: "currentColor", strokeWidth: "1.5", key: "1" }], ["path", { d: "M14 7.67122C14 5.99755 15.4744 4.34363 16.5093 3.38889C17.0714 2.87037 17.9286 2.87037 18.4907 3.38889C19.5256 4.34363 21 5.99755 21 7.67122C21 9.31217 19.6746 11 17.5 11C15.3254 11 14 9.31217 14 7.67122Z", stroke: "currentColor", strokeWidth: "1.5", key: "2" }]], xur = [["path", { d: "M21 14.25L20.1689 13.591C19.223 12.841 18.75 12.466 18.75 12C18.75 11.534 19.223 11.159 20.1689 10.409L21 9.75M3 9.75L3.83115 10.409C4.77705 11.159 5.25 11.534 5.25 12C5.25 12.466 4.77705 12.841 3.83115 13.591L3 14.25", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }], ["path", { d: "M14.5718 21L14.7282 19.9412C14.9062 18.7362 14.9951 18.1337 15.4019 17.8986C15.8087 17.6635 16.3744 17.8876 17.5058 18.3358L18.5 18.7296M9.4282 3L9.27182 4.0588C9.09384 5.26379 9.00486 5.86629 8.59808 6.10139C8.1913 6.3365 7.62558 6.1124 6.49416 5.6642L5.5 5.27038", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }], ["path", { d: "M5 18.7317L6.07032 18.3375C7.2884 17.8889 7.89747 17.6645 8.33521 17.8994C8.77295 18.1343 8.86844 18.7367 9.05941 19.9414L9.22722 21M19 5.26825L17.9297 5.66249C16.7116 6.11115 16.1025 6.33548 15.6648 6.1006C15.2271 5.86571 15.1316 5.26333 14.9406 4.05859L14.7728 3", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }], ["path", { d: "M19 12.0003H5M15.5 17.9998L8.5 6M15.5 6.00025L8.5 18", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]], tpr = [["path", { d: "M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }], ["path", { d: "M11.9955 3H12.0045M11.9961 21H12.0051M18.3588 5.63599H18.3678M5.63409 18.364H5.64307M5.63409 5.63647H5.64307M18.3582 18.3645H18.3672M20.991 12.0006H21M3 12.0006H3.00898", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", key: "1" }]], spr = [["path", { d: "M17.4776 12.0001C17.485 12 17.4925 12 17.5 12C19.9853 12 22 14.0147 22 16.5C22 18.9853 19.9853 21 17.5 21H7C4.23858 21 2 18.7614 2 16C2 13.4003 3.98398 11.2641 6.52042 11.0227M17.4776 12.0001C17.4924 11.8354 17.5 11.6686 17.5 11.5C17.5 8.46243 15.0376 6 12 6C9.12324 6 6.76233 8.20862 6.52042 11.0227M17.4776 12.0001C17.3753 13.1345 16.9286 14.1696 16.2428 15M6.52042 11.0227C6.67826 11.0077 6.83823 11 7 11C8.12582 11 9.16474 11.3721 10.0005 12", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }], ["path", { d: "M2.95939 10.1937C2.21865 7.47179 3.85922 4.67397 6.6237 3.94463M2.95939 10.1937L2 10.4468M2.95939 10.1937C3.14359 10.8706 3.4577 11.479 3.86823 12M6.6237 3.94463L6.36663 3M6.6237 3.94463C8.66673 3.40563 10.7518 4.14719 12 5.66961M3.4765 6.32297L2.4644 5.74628M11.1407 3.45725L10.557 4.45494", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }]], xpr = [["path", { d: "M9.5 6.5C9.99153 5.9943 11.2998 4 12 4M14.5 6.5C14.0085 5.9943 12.7002 4 12 4M12 4V10", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }], ["path", { d: "M18.3633 10.6357L16.9491 12.05", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }], ["path", { d: "M3 17H5", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "2" }], ["path", { d: "M5.63657 10.6356L7.05078 12.0498", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "3" }], ["path", { d: "M21 17H19", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "4" }], ["path", { d: "M21 20H3", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "5" }], ["path", { d: "M16 17C16 14.7909 14.2091 13 12 13C9.79086 13 8 14.7909 8 17", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "6" }]], Ppr = [["path", { d: "M9.5 7.5C9.99153 8.0057 11.2998 10 12 10M14.5 7.5C14.0085 8.0057 12.7002 10 12 10M12 10V4", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }], ["path", { d: "M18.3633 10.6357L16.9491 12.05", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }], ["path", { d: "M3 17H5", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "2" }], ["path", { d: "M5.63657 10.6356L7.05078 12.0498", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "3" }], ["path", { d: "M21 17H19", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "4" }], ["path", { d: "M21 20H3", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "5" }], ["path", { d: "M16 17C16 14.7909 14.2091 13 12 13C9.79086 13 8 14.7909 8 17", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "6" }]];
  const conditionIcons = {
    sunny: tpr,
    cloudy: hH,
    rainy: xor,
    snowy: xur,
    stormy: $j,
    "partly-cloudy": spr
  };
  const conditionColors = {
    sunny: "text-amber-500",
    cloudy: "text-slate-400",
    rainy: "text-blue-400",
    snowy: "text-cyan-300",
    stormy: "text-purple-500",
    "partly-cloudy": "text-amber-400"
  };
  function getConditionIcon(condition) {
    return conditionIcons[condition];
  }
  var r, u, i, f = [], c = l$1, e = c.__b, a = c.__r, v = c.diffed, l = c.__c, m = c.unmount, s = c.__;
  function j$1() {
    for (var n2; n2 = f.shift(); ) {
      var t = n2.__H;
      if (n2.__P && t) try {
        t.__h.some(z), t.__h.some(B$1), t.__h = [];
      } catch (r2) {
        t.__h = [], c.__e(r2, n2.__v);
      }
    }
  }
  c.__b = function(n2) {
    r = null, e && e(n2);
  }, c.__ = function(n2, t) {
    n2 && t.__k && t.__k.__m && (n2.__m = t.__k.__m), s && s(n2, t);
  }, c.__r = function(n2) {
    a && a(n2);
    var i2 = (r = n2.__c).__H;
    i2 && (u === r ? (i2.__h = [], r.__h = [], i2.__.some(function(n3) {
      n3.__N && (n3.__ = n3.__N), n3.u = n3.__N = void 0;
    })) : (i2.__h.some(z), i2.__h.some(B$1), i2.__h = [], 0)), u = r;
  }, c.diffed = function(n2) {
    v && v(n2);
    var t = n2.__c;
    t && t.__H && (t.__H.__h.length && (1 !== f.push(t) && i === c.requestAnimationFrame || ((i = c.requestAnimationFrame) || w)(j$1)), t.__H.__.some(function(n3) {
      n3.u && (n3.__H = n3.u), n3.u = void 0;
    })), u = r = null;
  }, c.__c = function(n2, t) {
    t.some(function(n3) {
      try {
        n3.__h.some(z), n3.__h = n3.__h.filter(function(n4) {
          return !n4.__ || B$1(n4);
        });
      } catch (r2) {
        t.some(function(n4) {
          n4.__h && (n4.__h = []);
        }), t = [], c.__e(r2, n3.__v);
      }
    }), l && l(n2, t);
  }, c.unmount = function(n2) {
    m && m(n2);
    var t, r2 = n2.__c;
    r2 && r2.__H && (r2.__H.__.some(function(n3) {
      try {
        z(n3);
      } catch (n4) {
        t = n4;
      }
    }), r2.__H = void 0, t && c.__e(t, r2.__v));
  };
  var k = "function" == typeof requestAnimationFrame;
  function w(n2) {
    var t, r2 = function() {
      clearTimeout(u2), k && cancelAnimationFrame(t), setTimeout(n2);
    }, u2 = setTimeout(r2, 35);
    k && (t = requestAnimationFrame(r2));
  }
  function z(n2) {
    var t = r, u2 = n2.__c;
    "function" == typeof u2 && (n2.__c = void 0, u2()), r = t;
  }
  function B$1(n2) {
    var t = r;
    n2.__c = n2.__(), r = t;
  }
  function g(n2, t) {
    for (var e2 in t) n2[e2] = t[e2];
    return n2;
  }
  function E(n2, t) {
    for (var e2 in n2) if ("__source" !== e2 && !(e2 in t)) return true;
    for (var r2 in t) if ("__source" !== r2 && n2[r2] !== t[r2]) return true;
    return false;
  }
  function M(n2, t) {
    this.props = n2, this.context = t;
  }
  (M.prototype = new x()).isPureReactComponent = true, M.prototype.shouldComponentUpdate = function(n2, t) {
    return E(this.props, n2) || E(this.state, t);
  };
  var T = l$1.__b;
  l$1.__b = function(n2) {
    n2.type && n2.type.__f && n2.ref && (n2.props.ref = n2.ref, n2.ref = null), T && T(n2);
  };
  var A = "undefined" != typeof Symbol && Symbol.for && /* @__PURE__ */ Symbol.for("react.forward_ref") || 3911;
  function D(n2) {
    function t(t2) {
      var e2 = g({}, t2);
      return delete e2.ref, n2(e2, t2.ref || null);
    }
    return t.$$typeof = A, t.render = n2, t.prototype.isReactComponent = t.__f = true, t.displayName = "ForwardRef(" + (n2.displayName || n2.name) + ")", t;
  }
  var O = l$1.__e;
  l$1.__e = function(n2, t, e2, r2) {
    if (n2.then) {
      for (var u2, o2 = t; o2 = o2.__; ) if ((u2 = o2.__c) && u2.__c) return null == t.__e && (t.__e = e2.__e, t.__k = e2.__k), u2.__c(n2, t);
    }
    O(n2, t, e2, r2);
  };
  var U = l$1.unmount;
  function V(n2, t, e2) {
    return n2 && (n2.__c && n2.__c.__H && (n2.__c.__H.__.forEach(function(n3) {
      "function" == typeof n3.__c && n3.__c();
    }), n2.__c.__H = null), null != (n2 = g({}, n2)).__c && (n2.__c.__P === e2 && (n2.__c.__P = t), n2.__c.__e = true, n2.__c = null), n2.__k = n2.__k && n2.__k.map(function(n3) {
      return V(n3, t, e2);
    })), n2;
  }
  function W(n2, t, e2) {
    return n2 && e2 && (n2.__v = null, n2.__k = n2.__k && n2.__k.map(function(n3) {
      return W(n3, t, e2);
    }), n2.__c && n2.__c.__P === t && (n2.__e && e2.appendChild(n2.__e), n2.__c.__e = true, n2.__c.__P = e2)), n2;
  }
  function P() {
    this.__u = 0, this.o = null, this.__b = null;
  }
  function j(n2) {
    var t = n2.__ && n2.__.__c;
    return t && t.__a && t.__a(n2);
  }
  function B() {
    this.i = null, this.l = null;
  }
  l$1.unmount = function(n2) {
    var t = n2.__c;
    t && (t.__z = true), t && t.__R && t.__R(), t && 32 & n2.__u && (n2.type = null), U && U(n2);
  }, (P.prototype = new x()).__c = function(n2, t) {
    var e2 = t.__c, r2 = this;
    null == r2.o && (r2.o = []), r2.o.push(e2);
    var u2 = j(r2.__v), o2 = false, i2 = function() {
      o2 || r2.__z || (o2 = true, e2.__R = null, u2 ? u2(c2) : c2());
    };
    e2.__R = i2;
    var l2 = e2.__P;
    e2.__P = null;
    var c2 = function() {
      if (!--r2.__u) {
        if (r2.state.__a) {
          var n3 = r2.state.__a;
          r2.__v.__k[0] = W(n3, n3.__c.__P, n3.__c.__O);
        }
        var t2;
        for (r2.setState({ __a: r2.__b = null }); t2 = r2.o.pop(); ) t2.__P = l2, t2.forceUpdate();
      }
    };
    r2.__u++ || 32 & t.__u || r2.setState({ __a: r2.__b = r2.__v.__k[0] }), n2.then(i2, i2);
  }, P.prototype.componentWillUnmount = function() {
    this.o = [];
  }, P.prototype.render = function(n2, e2) {
    if (this.__b) {
      if (this.__v.__k) {
        var r2 = document.createElement("div"), o2 = this.__v.__k[0].__c;
        this.__v.__k[0] = V(this.__b, r2, o2.__O = o2.__P);
      }
      this.__b = null;
    }
    var i2 = e2.__a && _(k$1, null, n2.fallback);
    return i2 && (i2.__u &= -33), [_(k$1, null, e2.__a ? null : n2.children), i2];
  };
  var H = function(n2, t, e2) {
    if (++e2[1] === e2[0] && n2.l.delete(t), n2.props.revealOrder && ("t" !== n2.props.revealOrder[0] || !n2.l.size)) for (e2 = n2.i; e2; ) {
      for (; e2.length > 3; ) e2.pop()();
      if (e2[1] < e2[0]) break;
      n2.i = e2 = e2[2];
    }
  };
  (B.prototype = new x()).__a = function(n2) {
    var t = this, e2 = j(t.__v), r2 = t.l.get(n2);
    return r2[0]++, function(u2) {
      var o2 = function() {
        t.props.revealOrder ? (r2.push(u2), H(t, n2, r2)) : u2();
      };
      e2 ? e2(o2) : o2();
    };
  }, B.prototype.render = function(n2) {
    this.i = null, this.l = /* @__PURE__ */ new Map();
    var t = L(n2.children);
    n2.revealOrder && "b" === n2.revealOrder[0] && t.reverse();
    for (var e2 = t.length; e2--; ) this.l.set(t[e2], this.i = [1, 0, this.i]);
    return n2.children;
  }, B.prototype.componentDidUpdate = B.prototype.componentDidMount = function() {
    var n2 = this;
    this.l.forEach(function(t, e2) {
      H(n2, e2, t);
    });
  };
  var q = "undefined" != typeof Symbol && Symbol.for && /* @__PURE__ */ Symbol.for("react.element") || 60103, G = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, J = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, K = /[A-Z0-9]/g, Q = "undefined" != typeof document, X = function(n2) {
    return ("undefined" != typeof Symbol && "symbol" == typeof /* @__PURE__ */ Symbol() ? /fil|che|rad/ : /fil|che|ra/).test(n2);
  };
  x.prototype.isReactComponent = true, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(t) {
    Object.defineProperty(x.prototype, t, { configurable: true, get: function() {
      return this["UNSAFE_" + t];
    }, set: function(n2) {
      Object.defineProperty(this, t, { configurable: true, writable: true, value: n2 });
    } });
  });
  var en = l$1.event;
  l$1.event = function(n2) {
    return en && (n2 = en(n2)), n2.persist = function() {
    }, n2.isPropagationStopped = function() {
      return this.cancelBubble;
    }, n2.isDefaultPrevented = function() {
      return this.defaultPrevented;
    }, n2.nativeEvent = n2;
  };
  var un = { configurable: true, get: function() {
    return this.class;
  } }, on = l$1.vnode;
  l$1.vnode = function(n2) {
    "string" == typeof n2.type && (function(n3) {
      var t = n3.props, e2 = n3.type, u2 = {}, o2 = -1 == e2.indexOf("-");
      for (var i2 in t) {
        var l2 = t[i2];
        if (!("value" === i2 && "defaultValue" in t && null == l2 || Q && "children" === i2 && "noscript" === e2 || "class" === i2 || "className" === i2)) {
          var c2 = i2.toLowerCase();
          "defaultValue" === i2 && "value" in t && null == t.value ? i2 = "value" : "download" === i2 && true === l2 ? l2 = "" : "translate" === c2 && "no" === l2 ? l2 = false : "o" === c2[0] && "n" === c2[1] ? "ondoubleclick" === c2 ? i2 = "ondblclick" : "onchange" !== c2 || "input" !== e2 && "textarea" !== e2 || X(t.type) ? "onfocus" === c2 ? i2 = "onfocusin" : "onblur" === c2 ? i2 = "onfocusout" : J.test(i2) && (i2 = c2) : c2 = i2 = "oninput" : o2 && G.test(i2) ? i2 = i2.replace(K, "-$&").toLowerCase() : null === l2 && (l2 = void 0), "oninput" === c2 && u2[i2 = c2] && (i2 = "oninputCapture"), u2[i2] = l2;
        }
      }
      "select" == e2 && (u2.multiple && Array.isArray(u2.value) && (u2.value = L(t.children).forEach(function(n4) {
        n4.props.selected = -1 != u2.value.indexOf(n4.props.value);
      })), null != u2.defaultValue && (u2.value = L(t.children).forEach(function(n4) {
        n4.props.selected = u2.multiple ? -1 != u2.defaultValue.indexOf(n4.props.value) : u2.defaultValue == n4.props.value;
      }))), t.class && !t.className ? (u2.class = t.class, Object.defineProperty(u2, "className", un)) : t.className && (u2.class = u2.className = t.className), n3.props = u2;
    })(n2), n2.$$typeof = q, on && on(n2);
  };
  var ln = l$1.__r;
  l$1.__r = function(n2) {
    ln && ln(n2), n2.__c;
  };
  var cn = l$1.diffed;
  l$1.diffed = function(n2) {
    cn && cn(n2);
    var t = n2.props, e2 = n2.__e;
    null != e2 && "textarea" === n2.type && "value" in t && t.value !== e2.value && (e2.value = null == t.value ? "" : t.value);
  };
  const defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none"
  };
  const HugeiconsIcon = D(({ color = "currentColor", size = 24, strokeWidth, absoluteStrokeWidth = false, className = "", altIcon, showAlt = false, icon, primaryColor, secondaryColor, disableSecondaryOpacity = false, ...rest }, ref) => {
    const calculatedStrokeWidth = strokeWidth !== void 0 ? absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth : void 0;
    const strokeProps = calculatedStrokeWidth !== void 0 ? {
      strokeWidth: calculatedStrokeWidth,
      stroke: "currentColor"
    } : {};
    const elementProps = {
      ref,
      ...defaultAttributes,
      width: size,
      height: size,
      color: primaryColor || color,
      className,
      ...strokeProps,
      ...rest
    };
    const currentIcon = showAlt && altIcon ? altIcon : icon;
    const svgChildren = [...currentIcon].sort(([, a2], [, b]) => {
      const hasOpacityA = a2.opacity !== void 0;
      const hasOpacityB = b.opacity !== void 0;
      return hasOpacityB ? 1 : hasOpacityA ? -1 : 0;
    }).map(([tag, attrs]) => {
      const isSecondaryPath = attrs.opacity !== void 0;
      const pathOpacity = isSecondaryPath && !disableSecondaryOpacity ? attrs.opacity : void 0;
      const fillProps = secondaryColor ? {
        ...attrs.stroke !== void 0 ? {
          stroke: isSecondaryPath ? secondaryColor : primaryColor || color
        } : {
          fill: isSecondaryPath ? secondaryColor : primaryColor || color
        }
      } : {};
      return _(tag, {
        ...attrs,
        ...strokeProps,
        ...fillProps,
        opacity: pathOpacity,
        key: attrs.key
      });
    });
    return _("svg", elementProps, svgChildren);
  });
  HugeiconsIcon.displayName = "HugeiconsIcon";
  function DailyWidget({ data }) {
    const currentColor = conditionColors[data.condition];
    const CurrentIcon = getConditionIcon(data.condition);
    return /* @__PURE__ */ u$1("div", { class: "w-[420px] bg-card border border-border rounded-lg shadow-sm", children: [
      /* @__PURE__ */ u$1("div", { class: "border-b border-border/50 pb-3 px-4 pt-4", children: [
        /* @__PURE__ */ u$1("div", { class: "flex items-center justify-between", children: [
          /* @__PURE__ */ u$1("div", { class: "flex items-center gap-2 font-semibold", children: [
            /* @__PURE__ */ u$1(HugeiconsIcon, { icon: CurrentIcon, className: `text-lg ${currentColor}`, size: 18 }),
            /* @__PURE__ */ u$1("span", { class: "text-base", children: "Today's Weather" })
          ] }),
          /* @__PURE__ */ u$1("span", { class: "text-xs text-muted-foreground", children: data.date })
        ] }),
        /* @__PURE__ */ u$1("span", { class: "text-xs text-muted-foreground -mt-1 block", children: data.location })
      ] }),
      /* @__PURE__ */ u$1("div", { class: "pt-3 px-3 pb-3", children: [
        data.currentTemp !== void 0 && /* @__PURE__ */ u$1("div", { class: "flex items-center justify-center mb-4", children: /* @__PURE__ */ u$1("span", { class: "text-5xl font-light", children: [
          data.currentTemp,
          "°"
        ] }) }),
        /* @__PURE__ */ u$1("div", { class: "flex items-center justify-center gap-6 mb-4 pb-3 border-b border-border/50", children: [
          /* @__PURE__ */ u$1("div", { class: "flex items-center gap-2", children: [
            /* @__PURE__ */ u$1(HugeiconsIcon, { icon: xpr, className: "text-amber-400", size: 18 }),
            /* @__PURE__ */ u$1("div", { class: "text-center", children: [
              /* @__PURE__ */ u$1("p", { class: "text-[10px] text-muted-foreground", children: "Sunrise" }),
              /* @__PURE__ */ u$1("p", { class: "text-xs font-medium", children: data.sunrise })
            ] })
          ] }),
          /* @__PURE__ */ u$1("div", { class: "h-6 w-px bg-border" }),
          /* @__PURE__ */ u$1("div", { class: "flex items-center gap-2", children: [
            /* @__PURE__ */ u$1(HugeiconsIcon, { icon: Ppr, className: "text-orange-400", size: 18 }),
            /* @__PURE__ */ u$1("div", { class: "text-center", children: [
              /* @__PURE__ */ u$1("p", { class: "text-[10px] text-muted-foreground", children: "Sunset" }),
              /* @__PURE__ */ u$1("p", { class: "text-xs font-medium", children: data.sunset })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u$1("div", { class: "flex gap-1 overflow-x-auto pb-1", children: data.hourly.map((hour) => {
          const color = conditionColors[hour.condition];
          const icon = getConditionIcon(hour.condition);
          const isCurrentHour = hour.hour === data.currentHour;
          return /* @__PURE__ */ u$1(
            "div",
            {
              class: `flex flex-col items-center gap-1.5 min-w-[40px] px-1.5 py-2 rounded-lg transition-colors ${isCurrentHour ? "bg-primary/10 ring-1 ring-primary/20" : ""}`,
              children: [
                /* @__PURE__ */ u$1(
                  "span",
                  {
                    class: `text-[10px] ${isCurrentHour ? "text-primary font-medium" : "text-muted-foreground"}`,
                    children: hour.hour
                  }
                ),
                /* @__PURE__ */ u$1(HugeiconsIcon, { icon, className: `text-sm ${color}`, size: 16 }),
                /* @__PURE__ */ u$1(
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
    return /* @__PURE__ */ u$1("div", { class: "w-[420px] bg-card border border-border rounded-lg shadow-sm", children: [
      /* @__PURE__ */ u$1("div", { class: "border-b border-border/50 pb-3 px-4 pt-4", children: /* @__PURE__ */ u$1("div", { class: "flex items-center gap-2 font-semibold", children: [
        /* @__PURE__ */ u$1("span", { class: "text-base", children: "7-Day Forecast" }),
        /* @__PURE__ */ u$1("span", { class: "text-xs text-muted-foreground font-normal", children: data.location })
      ] }) }),
      /* @__PURE__ */ u$1("div", { class: "pt-3 px-2 pb-3", children: /* @__PURE__ */ u$1("div", { class: "space-y-1", children: data.days.map((day) => {
        const color = conditionColors[day.condition];
        const icon = getConditionIcon(day.condition);
        return /* @__PURE__ */ u$1(
          "div",
          {
            class: "flex items-center gap-3 px-2 py-1.5 rounded-md hover:bg-muted/50 transition-colors",
            children: [
              /* @__PURE__ */ u$1("div", { class: "w-12 text-xs text-muted-foreground", children: day.day }),
              /* @__PURE__ */ u$1("div", { class: "w-14 text-[10px] text-muted-foreground/60", children: day.date }),
              /* @__PURE__ */ u$1(HugeiconsIcon, { icon, className: `text-lg ${color}`, size: 20 }),
              /* @__PURE__ */ u$1("div", { class: "flex-1 flex items-center justify-end gap-2", children: [
                /* @__PURE__ */ u$1("div", { class: "flex items-center gap-1 w-12 justify-end", children: /* @__PURE__ */ u$1("span", { class: "text-xs text-muted-foreground", children: [
                  day.low,
                  "°"
                ] }) }),
                /* @__PURE__ */ u$1("div", { class: "w-16 h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ u$1(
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
                /* @__PURE__ */ u$1("div", { class: "flex items-center gap-1 w-8 justify-end", children: /* @__PURE__ */ u$1("span", { class: "text-xs font-medium", children: [
                  day.high,
                  "°"
                ] }) })
              ] }),
              /* @__PURE__ */ u$1("div", { class: "w-10 text-[10px] text-blue-400 text-right", children: [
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
        J$1(/* @__PURE__ */ u$1(DailyWidget, { data: payload }), container);
      } else if (type === "weather-weekly") {
        J$1(/* @__PURE__ */ u$1(WeeklyWidget, { data: payload }), container);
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

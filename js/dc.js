/*
 * Tiny runtime for the site's pages.
 *
 * Each page keeps its markup in <template id="dc-tpl"> and its logic in
 * <script type="text/x-dc">, which defines `class Component extends DCLogic`.
 * Markup supports {{path}} holes in text and attributes, <sc-for list as>,
 * and <sc-if value>. Rendering and DOM diffing are done by Preact.
 */
(function () {
  var h = preact.h, render = preact.render, Fragment = preact.Fragment;

  function DCLogic(props) {
    this.props = props || {};
    this.state = {};
    this._queued = false;
  }
  DCLogic.prototype.setState = function (patch, cb) {
    var next = typeof patch === 'function' ? patch(this.state, this.props) : patch;
    if (next) this.state = Object.assign({}, this.state, next);
    var self = this;
    if (cb) (self._cbs || (self._cbs = [])).push(cb);
    if (!self._queued) {
      self._queued = true;
      Promise.resolve().then(function () {
        self._queued = false;
        self._render();
        var cbs = self._cbs; self._cbs = null;
        if (cbs) cbs.forEach(function (f) { f(); });
      });
    }
  };
  DCLogic.prototype.forceUpdate = function () { this.setState(null); };
  DCLogic.prototype.renderVals = function () { return {}; };
  window.DCLogic = DCLogic;

  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var ONLY = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;

  function lookup(scope, expr) {
    expr = expr.trim();
    if (expr === 'true') return true;
    if (expr === 'false') return false;
    if (expr === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return parseFloat(expr);
    if (/^(['"]).*\1$/.test(expr)) return expr.slice(1, -1);
    var parts = expr.split('.'), v = scope[parts[0]];
    for (var i = 1; i < parts.length && v != null; i++) v = v[parts[i]];
    return v;
  }
  function str(v) { return v == null || v === false ? '' : String(v); }
  function interp(text, scope) {
    var m = ONLY.exec(text);
    if (m) return lookup(scope, m[1]);
    return text.replace(HOLE, function (_, e) { return str(lookup(scope, e)); });
  }

  // Compile a DOM node into a function (scope) => vnode | array | string
  function compile(node) {
    if (node.nodeType === 3) {
      var t = node.nodeValue;
      if (t.indexOf('{{') < 0) return function () { return t; };
      return function (s) { var v = interp(t, s); return v == null || v === false || v === true ? '' : v; };
    }
    if (node.nodeType !== 1) return null;
    var tag = node.localName, kids = compileKids(node);
    if (tag === 'sc-for') {
      var listE = node.getAttribute('list'), as = node.getAttribute('as');
      return function (s) {
        var list = interp(listE, s) || [];
        return Array.prototype.map.call(list, function (item, i) {
          var sc = Object.create(s); sc[as] = item; sc[as + 'Index'] = i;
          return h(Fragment, { key: i }, kids(sc));
        });
      };
    }
    if (tag === 'sc-if') {
      var valE = node.getAttribute('value');
      return function (s) { return interp(valE, s) ? h(Fragment, null, kids(s)) : null; };
    }
    var attrs = [];
    for (var i = 0; i < node.attributes.length; i++) {
      var a = node.attributes[i];
      if (a.name.indexOf('hint-') === 0) continue;
      attrs.push([a.name, a.value, a.value.indexOf('{{') >= 0]);
    }
    var type = node.namespaceURI === 'http://www.w3.org/2000/svg' ? node.tagName : tag;
    return function (s) {
      var p = {};
      for (var j = 0; j < attrs.length; j++) {
        var at = attrs[j], v = at[2] ? interp(at[1], s) : at[1];
        if (at[0].indexOf('on') === 0) { if (typeof v === 'function') p[at[0]] = v; continue; }
        if (v === false || v == null) continue;
        p[at[0]] = v === true ? '' : v;
      }
      return h(type, p, kids(s));
    };
  }
  function compileKids(node) {
    var root = node.content || node, fns = [];
    for (var c = root.firstChild; c; c = c.nextSibling) { var f = compile(c); if (f) fns.push(f); }
    return function (s) { return fns.map(function (f) { return f(s); }); };
  }

  function boot() {
    var tpl = document.getElementById('dc-tpl');
    var frag = tpl.content;
    var helmet = frag.querySelector('helmet');
    if (helmet) {
      while (helmet.firstChild) document.head.appendChild(helmet.firstChild);
      helmet.remove();
    }
    var view = compileKids(tpl);
    var code = document.querySelector('script[type="text/x-dc"]').textContent;
    var Component = new Function('DCLogic', code + '\n;return Component;')(DCLogic);
    var mount = document.getElementById('app');
    var c = new Component({});
    c._render = function () { render(h(Fragment, null, view(c.renderVals() || {})), mount); };
    c._render();
    if (c.componentDidMount) c.componentDidMount();
    window.addEventListener('pagehide', function () { if (c.componentWillUnmount) c.componentWillUnmount(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

/* Nevada Driver Trainer - core helpers and content registry.
   Content files are plain <script> files that call DT.lesson({...}) or DT.bank([...]).
   The site works from file://, any static server, or GitHub Pages, with no build step. */
(function () {
  'use strict';
  const DT = (window.DT = window.DT || {});

  DT.lessons = {};
  DT.bankItems = [];
  DT.widgets = {};
  DT.questions = {}; // every question by id

  function registerQ(q, id, topic, src) {
    q.id = q.id || id;
    q.topic = q.topic || topic;
    q.src = src;
    DT.questions[q.id] = q;
  }

  // A lesson: {id, track, title, min, summary, goals[], sections[{title, html}], checks[], quiz[]}
  // Question IDs are positional (lesson-q0, lesson-c0). Append new items to keep saved progress valid.
  DT.lesson = function (l) {
    (l.quiz || []).forEach(function (q, i) { registerQ(q, l.id + '-q' + i, l.id, 'quiz'); });
    (l.checks || []).forEach(function (q, i) { registerQ(q, l.id + '-c' + i, l.id, 'check'); });
    DT.lessons[l.id] = l;
  };

  // Extra test-bank questions. Each needs an explicit id and a topic (a lesson id).
  DT.bank = function (items) {
    items.forEach(function (q) { registerQ(q, q.id, q.topic, 'bank'); DT.bankItems.push(q); });
  };

  // Interactive widgets: DT.widget('name', function (el, opts) {...}). Lessons embed them with {{widget:name}}.
  DT.widget = function (name, fn) { DT.widgets[name] = fn; };

  // Tiny DOM builder: h('div.card#id', {onclick: fn, html: '...'}, child, 'text', [children])
  DT.h = function (tag, attrs) {
    const parts = tag.split(/(?=[.#])/);
    const el = document.createElement(parts[0] || 'div');
    for (let i = 1; i < parts.length; i++) {
      const p = parts[i];
      if (p[0] === '.') el.classList.add(p.slice(1));
      else if (p[0] === '#') el.id = p.slice(1);
    }
    let start = 1;
    if (attrs && typeof attrs === 'object' && !(attrs instanceof Node) && !Array.isArray(attrs)) {
      start = 2;
      for (const k in attrs) {
        const v = attrs[k];
        if (v == null || v === false) continue;
        if (k === 'html') el.innerHTML = v;
        else if (k === 'text') el.textContent = v;
        else if (k === 'class') el.className += (el.className ? ' ' : '') + v;
        else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (v === true) el.setAttribute(k, '');
        else el.setAttribute(k, v);
      }
    }
    for (let i = start; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  };
  function append(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { append(el, x); });
    else el.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
  }

  DT.shuffle = function (a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };
  DT.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  DT.pct = function (a, b) { return b ? Math.round((100 * a) / b) : 0; };
  DT.uid = (function () { let n = 0; return function (p) { n += 1; return (p || 'u') + n; }; })();

  // Resolve a figure spec: 'sign:stop', 'sign:speed-45', a function, or raw SVG/HTML.
  DT.figure = function (spec) {
    if (!spec) return '';
    if (typeof spec === 'function') return spec();
    if (typeof spec === 'string' && spec.indexOf('sign:') === 0) return DT.signs.svg(spec.slice(5), 150);
    return spec;
  };

  DT.toast = function (msg) {
    const t = DT.h('div.toast', { role: 'status', text: msg });
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add('show'); }, 10);
    setTimeout(function () { t.classList.remove('show'); setTimeout(function () { t.remove(); }, 300); }, 2600);
  };
})();

/* Multiple-choice question rendering and grading.
   Question: {q: stem, c: [choices], a: correct index, why: explanation, fig?: figure spec, img?: true when choices are figure specs}
   Modes: 'instant' shows feedback right away; 'test' only records the pick. */
(function () {
  'use strict';
  const DT = window.DT;
  const h = DT.h;
  const KEYS = 'ABCDEF';
  const FIXED = /all of the above|none of the above|both of the above|^both |^neither |a and b|b and c/i;

  // Stable display order per question per session, so re-rendering keeps the same order.
  const orders = {};
  function orderFor(q, shuffle) {
    if (!shuffle || q.c.some(function (c) { return FIXED.test(c); })) return q.c.map(function (_, i) { return i; });
    if (!orders[q.id]) orders[q.id] = DT.shuffle(q.c.map(function (_, i) { return i; }));
    return orders[q.id];
  }
  DT.resetOrder = function (id) { delete orders[id]; };

  DT.renderQuestion = function (q, opts) {
    opts = opts || {};
    const mode = opts.mode || 'instant';
    const order = orderFor(q, opts.shuffle !== false);
    const box = h('div.q' + (opts.check ? '.check' : ''));
    if (opts.label) box.appendChild(h('div.qlabel', { text: opts.label }));
    box.appendChild(h('div.stem', { html: q.q }));
    if (q.fig) box.appendChild(h('div.qfig', { html: DT.figure(q.fig) }));
    const list = h('div.choices' + (q.img ? '.imgchoices' : ''), { role: 'group', 'aria-label': 'Answer choices' });
    const fb = h('div', { 'aria-live': 'polite' });
    const buttons = [];
    order.forEach(function (ci, pos) {
      const label = q.img ? DT.figure(q.c[ci]) + (q.cl ? '<span>' + q.cl[ci] + '</span>' : '') : q.c[ci];
      const b = h('button.choice', { type: 'button', 'data-ci': ci },
        h('span.key', { text: KEYS[pos] }), h('span', { html: label }));
      b.addEventListener('click', function () { pick(ci); });
      buttons.push(b);
      list.appendChild(b);
    });
    box.appendChild(list);
    box.appendChild(fb);

    function showFeedback(ci) {
      const right = ci === q.a;
      buttons.forEach(function (b) {
        const bi = +b.dataset.ci;
        b.disabled = true;
        if (bi === q.a) b.classList.add('right');
        else if (bi === ci) b.classList.add('wrong');
      });
      fb.className = 'feedback ' + (right ? 'ok' : 'no');
      fb.innerHTML = '<b>' + (right ? 'Correct!' : 'Not quite.') + '</b>' + (q.why || '');
    }
    function pick(ci) {
      if (mode === 'instant') {
        showFeedback(ci);
        if (!opts.noRecord) DT.store.answer(q.id, ci === q.a);
        if (opts.onAnswer) opts.onAnswer(ci === q.a, ci);
      } else {
        buttons.forEach(function (b) { b.classList.toggle('picked', +b.dataset.ci === ci); });
        if (opts.onAnswer) opts.onAnswer(ci === q.a, ci);
      }
    }
    if (opts.review != null) showFeedback(opts.review);
    else if (opts.picked != null) buttons.forEach(function (b) { b.classList.toggle('picked', +b.dataset.ci === opts.picked); });

    // Keyboard: A-D pick an answer while this question is focused.
    box.tabIndex = -1;
    box.addEventListener('keydown', function (e) {
      const i = KEYS.indexOf(e.key.toUpperCase());
      if (i >= 0 && i < buttons.length && !buttons[i].disabled && !e.ctrlKey && !e.metaKey && !e.altKey) buttons[i].click();
    });
    return box;
  };
})();

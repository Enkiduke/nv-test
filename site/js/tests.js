/* Practice tests (exam mode) and the progress page. */
(function () {
  'use strict';
  const DT = window.DT;
  const h = DT.h;
  const S = DT.store;
  const V = DT.views;

  const KINDS = {
    full: { title: 'Nevada Practice Test', n: 25, pass: 80, desc: '25 questions drawn from every Nevada topic, like the DMV knowledge test. 80% (20 correct) to pass.' },
    signs: { title: 'Road Sign Test', n: 20, pass: 80, desc: '20 signs: shapes, colors and meanings.' },
    marathon: { title: 'Marathon', n: 50, pass: 80, desc: '50 questions for a deep check before test day.' }
  };

  // Nevada test pool: lesson quizzes and bank items from the NV track, plus sign questions.
  DT.testPool = function () {
    return Object.keys(DT.questions).map(function (k) { return DT.questions[k]; }).filter(function (q) {
      return q.topic && q.topic.indexOf('nv-') === 0 && (q.src === 'quiz' || q.src === 'bank' || q.src === 'sign');
    });
  };
  // Spread a test across topics: one per topic first, then extra weight on heavily tested topics.
  const WEIGHT = ['nv-signs', 'nv-signs', 'nv-row', 'nv-signals', 'nv-markings', 'nv-speed', 'nv-parking', 'nv-dui', 'nv-sharing', 'nv-turns', 'nv-conditions', 'nv-passing', 'nv-special', 'nv-freeway', 'nv-emergencies', 'nv-record'];
  function buildFull(n) {
    const pool = DT.testPool();
    const by = {};
    pool.forEach(function (q) { (by[q.topic] = by[q.topic] || []).push(q); });
    Object.keys(by).forEach(function (t) { by[t] = DT.pickFresh(by[t], by[t].length); });
    const out = [], used = {};
    function take(t) {
      const list = by[t];
      while (list && list.length) {
        const q = list.shift();
        if (!used[q.id]) { used[q.id] = 1; out.push(q); return true; }
      }
      return false;
    }
    DT.shuffle(Object.keys(by)).forEach(function (t) { if (out.length < n) take(t); });
    let guard = 0;
    while (out.length < n && guard++ < 500) take(WEIGHT[guard % WEIGHT.length]) || take(Object.keys(by)[guard % Object.keys(by).length]);
    return DT.shuffle(out).slice(0, n);
  }
  function build(kind) {
    if (kind === 'signs') return DT.pickFresh(DT.signQuestions(), KINDS.signs.n);
    return buildFull(KINDS[kind].n);
  }

  V.tests = function (main) {
    main.appendChild(h('h1', { text: 'Practice tests' }));
    main.appendChild(h('p.muted', { html: 'Exam mode: no feedback until you submit, just like the DMV. Prefer to learn as you go? Turn on <b>study mode</b> for instant explanations.' }));
    const grid = h('div.grid.g3');
    Object.keys(KINDS).forEach(function (k) {
      const K = KINDS[k];
      const past = S.state.tests.filter(function (t) { return t.kind === k; });
      const best = past.reduce(function (m, t) { return Math.max(m, DT.pct(t.score, t.total)); }, 0);
      grid.appendChild(h('div.card', h('h2', { text: K.title }), h('p.muted', { text: K.desc }),
        h('p.small', { text: past.length ? past.length + ' taken · best ' + best + '%' : 'Not taken yet' }),
        h('div.row', h('a.btn', { href: '#/test/' + k, text: 'Start' }), h('a.btn.ghost', { href: '#/test/' + k + '?study=1', text: 'Study mode' }))));
    });
    main.appendChild(grid);
    main.appendChild(history());
  };

  function history() {
    const tests = S.state.tests.slice().reverse();
    const box = h('div.card', h('h2', { text: 'Your test history' }));
    if (!tests.length) { box.appendChild(h('p.muted', { text: 'Your scores will appear here.' })); return box; }
    box.appendChild(h('div', { html: chart(S.state.tests.filter(function (t) { return t.kind === 'full'; })) }));
    const tb = h('table.data', h('thead', h('tr', ['Date', 'Test', 'Score', 'Result'].map(function (x) { return h('th', { text: x }); }))));
    const body = h('tbody');
    tests.slice(0, 15).forEach(function (t) {
      const p = DT.pct(t.score, t.total);
      body.appendChild(h('tr', h('td', { text: new Date(t.date).toLocaleDateString() }), h('td', { text: (KINDS[t.kind] || {}).title + (t.study ? ' (study)' : '') }),
        h('td', { text: t.score + '/' + t.total + ' (' + p + '%)' }), h('td', h('span.chip.' + (p >= 80 ? 'ok' : 'bad'), { text: p >= 80 ? 'Pass' : 'Not yet' }))));
    });
    tb.appendChild(body);
    box.appendChild(tb);
    return box;
  }
  function chart(list) {
    if (list.length < 2) return '';
    const W = 640, H = 180, pad = 30;
    const pts = list.slice(-12).map(function (t, i, a) {
      return [pad + (i * (W - pad * 2)) / Math.max(1, a.length - 1), H - pad - (DT.pct(t.score, t.total) / 100) * (H - pad * 2)];
    });
    const y80 = H - pad - 0.8 * (H - pad * 2);
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Practice test scores over time" style="width:100%;max-width:680px">' +
      '<line x1="' + pad + '" x2="' + (W - pad) + '" y1="' + y80 + '" y2="' + y80 + '" stroke="#16a34a" stroke-dasharray="6 5"/><text x="' + (W - pad) + '" y="' + (y80 - 6) + '" text-anchor="end" font-size="12" fill="#16a34a">80% pass line</text>' +
      '<polyline fill="none" stroke="#2563eb" stroke-width="3" points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '"/>' +
      pts.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#2563eb"/>'; }).join('') +
      '<text x="' + pad + '" y="' + (H - 8) + '" font-size="12" fill="currentColor" opacity=".6">Last ' + pts.length + ' full practice tests</text></svg>';
  }

  V.test = function (main, kind) {
    const K = KINDS[kind];
    if (!K) return V.notFound(main);
    const study = /study=1/.test(location.hash);
    const qs = build(kind);
    const picks = {};
    const flags = {};
    let i = 0;
    const start = Date.now();
    let timerId;
    const head = h('div.runner-head', h('h1', { text: K.title + (study ? ' (study mode)' : ''), style: { margin: 0 } }), h('span.timer', { text: '0:00' }));
    const dots = h('div.progress-dots');
    const holder = h('div');
    const nav = h('div.spread');
    main.appendChild(head);
    main.appendChild(dots);
    main.appendChild(holder);
    main.appendChild(nav);
    timerId = setInterval(function () {
      const s = Math.floor((Date.now() - start) / 1000);
      head.querySelector('.timer').textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    }, 1000);
    DT.onLeave(function () { clearInterval(timerId); });

    function drawDots() {
      dots.innerHTML = '';
      qs.forEach(function (q, k) {
        const d = h('i' + (k === i ? '.cur' : '') + (picks[k] != null ? (study ? (picks[k] === q.a ? '.ok' : '.no') : '.ans') : ''), { title: 'Question ' + (k + 1) + (flags[k] ? ' (flagged)' : ''), style: { cursor: 'pointer', outline: flags[k] ? '2px solid #f59e0b' : null } });
        d.addEventListener('click', function () { i = k; show(); });
        dots.appendChild(d);
      });
    }
    function show() {
      drawDots();
      holder.innerHTML = '';
      const q = qs[i];
      const answered = picks[i] != null;
      holder.appendChild(DT.renderQuestion(q, {
        mode: study ? 'instant' : 'test',
        label: 'Question ' + (i + 1) + ' of ' + qs.length,
        picked: !study ? picks[i] : null,
        review: study && answered ? picks[i] : null,
        noRecord: false,
        onAnswer: function (ok, ci) { picks[i] = ci; drawDots(); }
      }));
      nav.innerHTML = '';
      const answeredCount = Object.keys(picks).length;
      nav.appendChild(h('div.row',
        h('button.btn.ghost', { type: 'button', text: '← Back', disabled: i === 0, onclick: function () { i -= 1; show(); } }),
        h('button.btn', { type: 'button', text: i < qs.length - 1 ? 'Next →' : 'Review & submit', onclick: function () { if (i < qs.length - 1) { i += 1; show(); } else submitPrompt(); } }),
        h('button.btn.ghost.small', { type: 'button', text: flags[i] ? '★ Flagged' : '☆ Flag for review', onclick: function () { flags[i] = !flags[i]; show(); } })));
      nav.appendChild(h('div.row', h('span.small.muted', { text: answeredCount + ' of ' + qs.length + ' answered' }), h('button.btn.go', { type: 'button', text: 'Submit test', onclick: submitPrompt })));
    }
    function submitPrompt() {
      const left = qs.length - Object.keys(picks).length;
      if (left && !confirm(left + ' question' + (left > 1 ? 's are' : ' is') + ' unanswered and will be marked wrong. Submit anyway?')) return;
      finish();
    }
    function finish() {
      clearInterval(timerId);
      let score = 0;
      const byTopic = {}, missed = [];
      qs.forEach(function (q, k) {
        const ok = picks[k] === q.a;
        if (ok) score += 1; else missed.push(q.id);
        const bt = (byTopic[q.topic] = byTopic[q.topic] || [0, 0]);
        bt[1] += 1; if (ok) bt[0] += 1;
        if (!study) DT.store.answer(q.id, ok);
      });
      const rec = { kind: kind, date: Date.now(), score: score, total: qs.length, byTopic: byTopic, missed: missed, secs: Math.round((Date.now() - start) / 1000), study: study };
      S.addTest(rec);
      results(main, qs, picks, rec, K);
    }
    show();
  };

  function results(main, qs, picks, rec, K) {
    main.innerHTML = '';
    const p = DT.pct(rec.score, rec.total);
    const pass = p >= K.pass;
    main.appendChild(h('div.result-hero.' + (pass ? 'pass' : 'fail'),
      h('div.score', { text: p + '%' }),
      h('h2', { text: pass ? 'You passed this practice test!' : 'Not passing yet.' }),
      h('p', { text: rec.score + ' of ' + rec.total + ' correct in ' + Math.floor(rec.secs / 60) + ' min ' + (rec.secs % 60) + ' s. ' + (pass ? 'Keep it up: aim to pass several in a row before test day.' : 'You need ' + Math.ceil(rec.total * 0.8) + ' correct. Review the explanations below, then try again.') }),
      h('div.row', { style: { justifyContent: 'center' } }, h('a.btn', { href: '#/test/' + rec.kind, text: 'New test' }), h('a.btn.ghost', { href: '#/practice/review', text: 'Review deck' }), h('a.btn.ghost', { href: '#/tests', text: 'All tests' }))));
    const topics = Object.keys(rec.byTopic).sort(function (a, b) { return DT.pct(rec.byTopic[a][0], rec.byTopic[a][1]) - DT.pct(rec.byTopic[b][0], rec.byTopic[b][1]); });
    const tb = h('div.card', h('h2', { text: 'Results by topic' }));
    topics.forEach(function (t) {
      const m = DT.curriculum.meta(t) || { title: t };
      const v = rec.byTopic[t];
      const pp = DT.pct(v[0], v[1]);
      tb.appendChild(h('div', { style: { margin: '8px 0' } }, h('div.spread', h('a', { href: '#/lesson/' + t, text: m.title }), h('span.small', { text: v[0] + '/' + v[1] })),
        h('div.bar', { style: { '--tc': pp >= 80 ? '#16a34a' : pp >= 50 ? '#f59e0b' : '#dc2626' } }, h('i', { style: { width: pp + '%' } }))));
    });
    main.appendChild(tb);
    main.appendChild(h('h2', { text: 'Review every question' }));
    qs.forEach(function (q, k) {
      DT.resetOrder(q.id);
      const el = DT.renderQuestion(q, { label: 'Question ' + (k + 1) + (picks[k] == null ? ' · not answered' : ''), review: picks[k] == null ? -1 : picks[k], noRecord: true });
      main.appendChild(el);
    });
    window.scrollTo(0, 0);
  }

  // ---------- Progress ----------
  V.progress = function (main) {
    const st = S.state;
    main.appendChild(h('h1', { text: 'Your progress' }));
    const rd = S.readiness();
    const answered = Object.keys(st.answers).length;
    const rightNow = Object.keys(st.answers).filter(function (k) { return st.answers[k].ok; }).length;
    main.appendChild(h('div.grid.g4',
      h('div.stat', h('b', { text: rd.score + '%' }), 'Test readiness'),
      h('div.stat', h('b', { text: Object.keys(st.lessons).filter(function (k) { return st.lessons[k].done; }).length }), 'Lessons complete'),
      h('div.stat', h('b', { text: answered }), 'Different questions answered'),
      h('div.stat', h('b', { text: S.streakDays() }), 'Day study streak')));
    // Topic mastery
    const mastery = h('div.card', h('h2', { text: 'Topic mastery' }), h('p.small.muted', { text: 'Share of questions in each topic whose most recent answer was right. Unanswered questions count as not yet mastered.' }));
    DT.tracks.forEach(function (t) {
      mastery.appendChild(h('h3', { text: t.name, style: { marginTop: '12px' } }));
      DT.curriculum.trackLessons(t.id).forEach(function (l) {
        const pool = DT.topicPool(l.id);
        const ok = pool.filter(function (q) { return st.answers[q.id] && st.answers[q.id].ok; }).length;
        const pp = DT.pct(ok, pool.length);
        const rec = S.lesson(l.id);
        mastery.appendChild(h('div', { style: { margin: '7px 0' } },
          h('div.spread', h('a', { href: '#/lesson/' + l.id, text: l.title }), h('span.small.muted', { text: (rec.done ? '✓ lesson done · ' : '') + ok + '/' + pool.length })),
          h('div.bar', { style: { '--tc': t.color } }, h('i', { style: { width: pp + '%' } }))));
      });
    });
    main.appendChild(h('div.grid.g2', { style: { alignItems: 'start' } }, mastery, h('div', history(), backupCard())));
    void rightNow;
  };

  function backupCard() {
    const nameIn = h('input', { type: 'text', value: S.state.name || '', placeholder: 'Your first name (optional)', style: { padding: '8px 10px', borderRadius: '8px', border: '1px solid var(--line)', background: 'var(--card)', color: 'var(--ink)', flex: 1 } });
    const file = h('input', { type: 'file', accept: '.json,application/json', style: { display: 'none' } });
    file.addEventListener('change', function () {
      const f = file.files[0];
      if (!f) return;
      f.text().then(function (txt) {
        try { S.importJSON(txt); DT.toast('Backup restored.'); DT.route(true); } catch (e) { alert(e.message); }
      });
    });
    return h('div.card', h('h2', { text: 'Name & backup' }),
      h('div.row', nameIn, h('button.btn.small', { type: 'button', text: 'Save name', onclick: function () { S.setName(nameIn.value.trim()); DT.toast('Saved.'); } })),
      h('p.small.muted', { text: 'Progress is saved only in this browser. Download a backup to move it to another device or browser.', style: { marginTop: '12px' } }),
      h('div.row',
        h('button.btn.ghost.small', { type: 'button', text: 'Download backup', onclick: function () {
          const blob = new Blob([S.exportJSON()], { type: 'application/json' });
          const a = h('a', { href: URL.createObjectURL(blob), download: 'nevada-driver-trainer-backup.json' });
          document.body.appendChild(a); a.click(); a.remove();
        } }),
        h('button.btn.ghost.small', { type: 'button', text: 'Restore backup', onclick: function () { file.click(); } }), file,
        h('button.btn.ghost.small', { type: 'button', text: 'Reset everything', onclick: function () {
          if (confirm('Erase all progress in this browser? This cannot be undone unless you have a backup.')) { S.reset(); DT.route(true); }
        } })));
  }
})();

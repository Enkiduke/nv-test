/* Page views. Each view renders into <main>. */
(function () {
  'use strict';
  const DT = window.DT;
  const h = DT.h;
  const S = DT.store;
  const V = (DT.views = {});

  function setTrack(el, trackId) {
    const t = DT.curriculum.track(trackId);
    if (t) el.style.setProperty('--tc', t.color);
  }
  function ring(pct, size, color, label) {
    const r = size / 2 - 8, c = 2 * Math.PI * r;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' + (label || pct + ' percent') + '">' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="rgba(148,163,184,.3)" stroke-width="11"/>' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="11" stroke-linecap="round" stroke-dasharray="' + (c * pct / 100) + ' ' + c + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/>' +
      '<text x="50%" y="50%" dy=".35em" text-anchor="middle" font-size="' + size / 4.2 + '" font-weight="800" fill="currentColor">' + pct + '%</text></svg>';
  }
  V.ring = ring;

  function trackProgress(t) {
    const ls = DT.curriculum.trackLessons(t.id);
    const done = ls.filter(function (l) { return S.lesson(l.id).done; }).length;
    return { done: done, total: ls.length, pct: DT.pct(done, ls.length) };
  }
  function nextLesson() {
    const all = DT.curriculum.all().filter(function (l) { return DT.lessons[l.id]; });
    return all.find(function (l) { return !S.lesson(l.id).done; });
  }

  // ---------- Home ----------
  V.home = function (main) {
    const st = S.state;
    const rd = S.readiness();
    const nx = nextLesson();
    const streak = S.streakDays();
    const heroArt = '<svg viewBox="0 0 360 230" aria-hidden="true"><defs><linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f59e0b"/><stop offset="1" stop-color="#fcd34d"/></linearGradient></defs>' +
      '<rect width="360" height="230" rx="16" fill="url(#sky)"/><circle cx="270" cy="70" r="30" fill="#fff7d6"/>' +
      '<path d="M0 140 L60 90 L110 125 L170 70 L240 130 L300 95 L360 135 V230 H0 Z" fill="#b45309" opacity=".55"/>' +
      '<path d="M0 160 L80 120 L150 150 L220 115 L300 150 L360 130 V230 H0 Z" fill="#92400e" opacity=".7"/>' +
      '<path d="M150 230 L176 150 H184 L210 230 Z" fill="#374151"/><path d="M179 158 v8 M179.5 176 v12 M180 200 v16" stroke="#facc15" stroke-width="2.5"/>' +
      '<path d="M0 230 V196 Q60 186 150 192 L140 230 Z M360 230 V196 Q300 186 220 192 L230 230 Z" fill="#a16207" opacity=".6"/>' +
      DT.art.car(180, 205, 0, '#2563eb', null, { scale: 0.9 }) +
      '<g transform="translate(240 150) scale(.36)">' + DT.signs.svg('speed-65', 100).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') + '</g>' +
      '<rect x="257" y="186" width="3" height="40" fill="#475569"/>' +
      '<g transform="translate(76 156) scale(.32)">' + DT.signs.svg('cattle', 100).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') + '</g><rect x="91" y="188" width="3" height="38" fill="#475569"/></svg>';

    main.appendChild(h('section.hero',
      h('div',
        h('h1', { text: (st.name ? 'Welcome back, ' + st.name + '!' : 'Get your Nevada driver license, and drive like a pro.') }),
        h('p', { html: 'Interactive lessons built on the <b>Nevada Driver Handbook</b>, hands-on simulators, a sign drill and full-length practice tests for the DMV knowledge exam. Then go further with real-world driving skills.' }),
        h('div.row',
          nx ? h('a.btn.warn.big', { href: '#/lesson/' + nx.id, text: (Object.keys(st.lessons).length ? 'Continue: ' : 'Start: ') + nx.title }) : h('a.btn.warn.big', { href: '#/test/full', text: 'Take a practice test' }),
          h('a.btn.ghost', { href: '#/test/full', text: 'Practice test' }),
          h('a.btn.ghost', { href: '#/practice/signs', text: 'Sign drill' }))),
      h('div.hero-art', { html: heroArt })));

    const ready = h('div.card',
      h('div.gauge', { html: ring(rd.score, 130, rd.score >= 80 ? '#16a34a' : rd.score >= 50 ? '#f59e0b' : '#3b82f6', 'Test readiness ' + rd.score + ' percent') },
        h('div',
          h('h2', { text: 'Test readiness' }),
          h('p.muted', { html: rd.tests ? 'Based on ' + rd.done + ' of ' + rd.total + ' Nevada lessons and your last ' + rd.tests + ' practice test' + (rd.tests > 1 ? 's' : '') + ' (average ' + rd.avg + '%).' : 'Finish Nevada lessons and take practice tests to build this score. Aim for 85%+ on several practice tests before your DMV visit.' }),
          h('div.row', h('span.chip.brand', { text: streak + '-day study streak' }), h('span.chip', { text: S.reviewIds().length + ' questions to review' })))));
    const tracks = h('div.grid.g2');
    DT.tracks.forEach(function (t) {
      const p = trackProgress(t);
      const c = h('a.card.lesson-card', { href: '#/track/' + t.id, style: { display: 'block' } },
        h('div.spread', h('h2', { text: t.name, style: { margin: 0 } }), h('span.chip', { text: p.done + '/' + p.total + ' lessons' })),
        h('p.muted', { text: t.blurb, style: { margin: '8px 0 12px' } }),
        h('div.bar', h('i', { style: { width: p.pct + '%' } })));
      setTrack(c, t.id);
      tracks.appendChild(c);
    });
    main.appendChild(h('div.grid.g2', ready, h('div.card', { html:
      '<h2>The Nevada knowledge test at a glance</h2><ul class="prose" style="padding-left:20px;margin:0">' +
      '<li><b>Multiple choice</b> on signs, traffic laws and safe driving, taken at a DMV office on a computer or paper. Oral and Spanish versions are available.</li>' +
      '<li>Typically <b>25 questions</b>; you need about <b>80%</b> to pass. Check <a href="https://dmv.nv.gov" target="_blank" rel="noopener">dmv.nv.gov</a> for current details.</li>' +
      '<li>Permit at <b>15½</b> with a vision test and the knowledge test. <b>$25</b> for initial tests, <b>$10</b> per retest.</li></ul>' })));
    main.appendChild(h('h2', { text: 'Your courses', style: { marginTop: '10px' } }));
    main.appendChild(tracks);

    const tiles = [
      ['#/practice/signs', 'stop', 'Sign drill', 'Name every Nevada road sign'],
      ['#/practice/row', 'crossroad', 'Right-of-way trainer', 'Who goes first? Real scenarios'],
      ['#/practice/hazards', 'ped-xing', 'Hazard spotting', 'Find the dangers in a scene'],
      ['#/practice/numbers', 'speed-25', 'Nevada by the numbers', 'Flashcards for every number on the test']
    ];
    main.appendChild(h('h2', { text: 'Quick practice', style: { marginTop: '22px' } }));
    main.appendChild(h('div.grid.g4', tiles.map(function (x) {
      return h('a.lesson-card', { href: x[0] }, h('span', { html: DT.signs.svg(x[1], 54) }), h('div', h('h3', { text: x[2] }), h('div.small.muted', { text: x[3] })));
    })));
  };

  // ---------- Lessons ----------
  V.lessons = function (main) {
    main.appendChild(h('h1', { text: 'Lessons' }));
    main.appendChild(h('p.muted', { text: 'Two courses. Start with the Nevada Written Test track to earn your permit, then build real-world skill with Driving Skills & Know-How. Score 80% on a lesson quiz to complete it.' }));
    DT.tracks.forEach(function (t) { main.appendChild(trackBlock(t)); });
  };
  V.track = function (main, id) {
    const t = DT.curriculum.track(id);
    if (!t) return V.notFound(main);
    main.appendChild(h('p', h('a', { href: '#/lessons', text: '← All lessons' })));
    main.appendChild(trackBlock(t, true));
  };
  function trackBlock(t, full) {
    const wrap = h('section', { style: { marginBottom: '30px' } });
    setTrack(wrap, t.id);
    const p = trackProgress(t);
    wrap.appendChild(h('div.track-head', h('span.dot'), h('div', { style: { flex: 1 } },
      h('h2', { text: t.name, style: { margin: 0 } }), h('div.small.muted', { text: p.done + ' of ' + p.total + ' complete' })),
      h('div', { style: { width: '160px' } }, h('div.bar', h('i', { style: { width: p.pct + '%' } })))));
    if (full) wrap.appendChild(h('p.muted', { text: t.blurb }));
    const grid = h('div.grid.g3');
    t.lessons.forEach(function (l, i) {
      const rec = S.lesson(l.id);
      const avail = !!DT.lessons[l.id];
      grid.appendChild(h('a.lesson-card' + (rec.done ? '.done' : ''), { href: avail ? '#/lesson/' + l.id : null, 'aria-disabled': avail ? null : 'true', style: avail ? null : { opacity: .5 } },
        h('span', { html: DT.signs.svg(l.icon, 54) }),
        h('div', h('div.num', { text: 'Lesson ' + (i + 1) + ' · ' + l.min + ' min' }), h('h3', { text: l.title }),
          h('div.small.muted', { text: !avail ? 'Coming soon' : rec.done ? 'Complete · best quiz ' + rec.best + '%' : rec.attempts ? 'Best quiz ' + rec.best + '% · keep going' : 'Not started' }))));
    });
    wrap.appendChild(grid);
    return wrap;
  }

  // Replace lesson tokens with placeholders. {{widget:name}} {{widget:name:arg}} {{check:N}} {{sign:id}} {{signs:id,id}}
  function expand(html) {
    return html
      .replace(/\{\{widget:([\w-]+)(?::([^}]*))?\}\}/g, function (_, n, a) { return '<div data-widget="' + n + '" data-arg="' + DT.esc(a || '') + '"></div>'; })
      .replace(/\{\{check:(\d+)\}\}/g, '<div data-check="$1"></div>')
      .replace(/\{\{signs:([^}]+)\}\}/g, function (_, ids) {
        return '<div class="figrow">' + ids.split(',').map(function (id) {
          id = id.trim();
          const base = DT.signs.get(id.replace(/-\d+$/, '')) || DT.signs.get(id);
          return '<div>' + DT.signs.svg(id, 92) + '<div>' + (base ? base.name : '') + '</div></div>';
        }).join('') + '</div>';
      })
      .replace(/\{\{sign:([\w-]+)\}\}/g, function (_, id) { return DT.signs.svg(id, 64); });
  }
  DT.expand = expand;
  DT.mount = function (root, lesson) {
    root.querySelectorAll('[data-widget]').forEach(function (el) {
      const fn = DT.widgets[el.dataset.widget];
      el.className = 'widget';
      if (!fn) { el.textContent = 'Missing widget: ' + el.dataset.widget; return; }
      try { fn(el, el.dataset.arg); } catch (e) { console.error(e); el.textContent = 'This activity could not load.'; }
    });
    if (lesson) root.querySelectorAll('[data-check]').forEach(function (el) {
      const q = lesson.checks && lesson.checks[+el.dataset.check];
      if (q) el.replaceWith(DT.renderQuestion(q, { check: true, label: 'Quick check' }));
    });
  };

  V.lesson = function (main, id) {
    const L = DT.lessons[id];
    const meta = DT.curriculum.meta(id);
    if (!L || !meta) return V.notFound(main);
    setTrack(main, meta.track);
    const t = DT.curriculum.track(meta.track);
    const idx = t.lessons.findIndex(function (l) { return l.id === id; });
    const rec = S.lesson(id);
    const toc = h('nav.toc', { 'aria-label': 'Lesson sections' }, h('div.small.muted', { text: t.short + ' · Lesson ' + (idx + 1), style: { fontWeight: 700, marginBottom: '6px' } }));
    const body = h('div');
    body.appendChild(h('div.lesson-title', h('span', { html: DT.signs.svg(meta.icon, 76) }),
      h('div', h('div.small.muted', { text: t.name + ' · Lesson ' + (idx + 1) + ' of ' + t.lessons.length + ' · about ' + meta.min + ' minutes' }), h('h1', { text: L.title || meta.title, style: { margin: 0 } }))));
    if (L.summary) body.appendChild(h('p', { html: L.summary, style: { fontSize: '1.08rem' } }));
    if (L.goals) body.appendChild(h('div.goals', h('b', { text: 'In this lesson you will:' }), h('ul', L.goals.map(function (g) { return h('li', { html: g }); }))));
    const links = [];
    L.sections.forEach(function (sec, i) {
      const sid = 'sec-' + i;
      const a = h('a' + ((rec.sections || {})[i] ? '.seen' : ''), { href: '#/lesson/' + id + '?s=' + i, text: sec.title });
      a.addEventListener('click', function (e) { e.preventDefault(); document.getElementById(sid).scrollIntoView(); });
      links.push(a);
      toc.appendChild(a);
      const card = h('section.card.section.prose#' + sid, h('h2', h('span.n', { text: String(i + 1) }), sec.title));
      const inner = h('div', { html: expand(sec.html) });
      card.appendChild(inner);
      body.appendChild(card);
    });
    const quizBtn = h('a.btn.go.big', { href: '#/lesson/' + id + '/quiz', text: rec.done ? 'Retake the lesson quiz' : 'Take the lesson quiz (' + L.quiz.length + ' questions)' });
    toc.appendChild(h('div', { style: { marginTop: '10px' } }, h('a.btn.small.go', { href: '#/lesson/' + id + '/quiz', text: 'Lesson quiz →' })));
    body.appendChild(h('div.card.center', h('h2', { text: 'Ready to check your learning?' }),
      h('p.muted', { text: 'Score 80% or better to complete this lesson. Every question explains the answer.' }), quizBtn,
      rec.attempts ? h('p.small.muted', { text: 'Best score so far: ' + rec.best + '%', style: { marginTop: '8px' } }) : null));
    const prev = DT.curriculum.prev(id), next = DT.curriculum.next(id);
    body.appendChild(h('div.lesson-nav', prev ? h('a.btn.ghost', { href: '#/lesson/' + prev.id, text: '← ' + prev.title }) : h('span'),
      next ? h('a.btn.ghost', { href: '#/lesson/' + next.id, text: next.title + ' →' }) : h('span')));
    main.appendChild(h('div.lesson-layout', toc, body));
    DT.mount(body, L);

    // Mark sections as seen when they scroll into view.
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          const i = +en.target.id.slice(4);
          S.markSection(id, i);
          links[i].classList.add('seen');
          io.unobserve(en.target);
        });
      }, { threshold: 0.35 });
      body.querySelectorAll('.section').forEach(function (s) { io.observe(s); });
      DT.onLeave(function () { io.disconnect(); });
    }
    const m = /[?&]s=(\d+)/.exec(location.hash);
    if (m && document.getElementById('sec-' + m[1])) setTimeout(function () { document.getElementById('sec-' + m[1]).scrollIntoView(); }, 30);
  };

  V.lessonQuiz = function (main, id) {
    const L = DT.lessons[id];
    const meta = DT.curriculum.meta(id);
    if (!L) return V.notFound(main);
    setTrack(main, meta.track);
    main.appendChild(h('p', h('a', { href: '#/lesson/' + id, text: '← Back to lesson: ' + meta.title })));
    main.appendChild(h('h1', { text: 'Lesson quiz: ' + meta.title }));
    const holder = h('div');
    main.appendChild(holder);
    DT.session(holder, L.quiz, {
      onDone: function (right, total) {
        const rec = S.finishQuiz(id, right, total);
        const p = DT.pct(right, total);
        const next = DT.curriculum.next(id);
        return h('div',
          h('div.result-hero.' + (p >= 80 ? 'pass' : 'fail'),
            h('div.score', { text: p + '%' }),
            h('h2', { text: p >= 80 ? 'Lesson complete!' : 'Almost there. Review and try again.' }),
            h('p', { text: right + ' of ' + total + ' correct. ' + (p >= 80 ? 'Nice work.' : 'You need 80% to complete the lesson. Missed questions were added to your review deck.') }),
            h('div.row', { style: { justifyContent: 'center' } },
              p >= 80 && next ? h('a.btn.go', { href: '#/lesson/' + next.id, text: 'Next lesson: ' + next.title }) : null,
              h('a.btn.ghost', { href: '#/lesson/' + id, text: 'Back to lesson' }),
              h('button.btn.ghost', { type: 'button', text: 'Retake quiz', onclick: function () { DT.route(true); } }))),
          rec.done ? null : null);
      }
    });
  };

  // Generic practice session: one question at a time, instant feedback.
  DT.session = function (holder, questions, opts) {
    opts = opts || {};
    let i = 0, right = 0;
    const results = [];
    function show() {
      holder.innerHTML = '';
      if (i >= questions.length) {
        if (opts.onDone) holder.appendChild(opts.onDone(right, questions.length, results));
        window.scrollTo(0, 0);
        return;
      }
      const q = questions[i];
      const dots = h('div.progress-dots', questions.map(function (_, k) {
        return h('i' + (k === i ? '.cur' : results[k] === true ? '.ok' : results[k] === false ? '.no' : ''));
      }));
      const nextBtn = h('button.btn', { type: 'button', text: i === questions.length - 1 ? 'See results' : 'Next question →', disabled: true });
      const qel = DT.renderQuestion(q, {
        shuffle: opts.shuffle !== false,
        label: 'Question ' + (i + 1) + ' of ' + questions.length,
        onAnswer: function (ok) {
          results[i] = ok;
          if (ok) right += 1;
          nextBtn.disabled = false;
          nextBtn.focus();
          dots.children[i].className = ok ? 'ok' : 'no';
        }
      });
      nextBtn.addEventListener('click', function () { i += 1; show(); });
      holder.appendChild(h('div.runner-head', h('b', { text: opts.title || '' }), h('span.muted', { text: right + ' correct so far' })));
      holder.appendChild(dots);
      holder.appendChild(qel);
      holder.appendChild(h('div.row', nextBtn, h('span.small.muted', { text: 'Tip: press A–D to answer.' })));
      qel.focus({ preventScroll: true });
    }
    show();
  };

  V.notFound = function (main) {
    main.appendChild(h('div.card.center', h('h1', { text: 'Page not found' }), h('p', h('a', { href: '#/', text: 'Go home' }))));
  };
})();

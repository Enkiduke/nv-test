/* Practice hub: topic practice, review deck, sign drill, sign gallery, flashcards and standalone trainers. */
(function () {
  'use strict';
  const DT = window.DT;
  const h = DT.h;
  const S = DT.store;
  const V = DT.views;

  // Build one "what does this sign mean?" question per sign so drills, tests and review share IDs.
  DT.buildSignQuestions = function () {
    const signs = DT.signs.list;
    signs.forEach(function (s) {
      const same = signs.filter(function (o) { return o.id !== s.id && o.cat === s.cat; });
      const other = signs.filter(function (o) { return o.id !== s.id && o.cat !== s.cat; });
      const pool = DT.shuffle(same).slice(0, 2).concat(DT.shuffle(other).slice(0, 3));
      const opts = DT.shuffle(pool).slice(0, 3).map(function (o) { return o.name; });
      const sample = s.id === 'speed' ? 'speed-45' : s.id === 'advisory' ? 'advisory-30' : s.id === 'interstate' ? 'interstate-80' : s.id === 'us-route' ? 'us-route-95' : s.id === 'exit' ? 'exit-42' : s.id;
      const q = { id: 'sg-' + s.id, topic: 'nv-signs', q: 'What does this sign mean?', fig: 'sign:' + sample, c: [s.name].concat(opts), a: 0, why: '<b>' + s.name + '.</b> ' + s.means, sign: true };
      q.src = 'sign';
      DT.questions[q.id] = q;
    });
  };
  DT.signQuestions = function () { return DT.signs.list.map(function (s) { return DT.questions['sg-' + s.id]; }); };

  V.practice = function (main) {
    main.appendChild(h('h1', { text: 'Practice' }));
    main.appendChild(h('p.muted', { text: 'Short, focused practice with instant feedback. Every answer is saved; anything you miss lands in your review deck.' }));
    const rev = S.reviewIds().length;
    const tools = [
      ['#/practice/review', 'warning-ex', 'Review deck', rev ? rev + ' question' + (rev > 1 ? 's' : '') + ' you missed' : 'Nothing to review yet'],
      ['#/practice/signs', 'stop', 'Sign drill', 'Rapid-fire: name the sign'],
      ['#/practice/gallery', 'yield', 'Sign gallery', 'Flip cards for every sign'],
      ['#/practice/numbers', 'speed-25', 'Nevada by the numbers', 'Flashcards: distances, ages, limits'],
      ['#/practice/row', 'crossroad', 'Right-of-way trainer', 'Intersection scenarios'],
      ['#/practice/hazards', 'ped-xing', 'Hazard spotting', 'Click every danger in the scene'],
      ['#/practice/stopping', 'slippery', 'Stopping-distance lab', 'Speed, surface and reaction time'],
      ['#/practice/mixed', 'nv-plate', 'Mixed 10', '10 random Nevada test questions']
    ];
    main.appendChild(h('div.grid.g4', tools.map(function (x) {
      return h('a.lesson-card', { href: x[0] }, h('span', { html: DT.signs.svg(x[1], 54) }), h('div', h('h3', { text: x[2] }), h('div.small.muted', { text: x[3] })));
    })));
    main.appendChild(h('h2', { text: 'Practice by topic', style: { marginTop: '26px' } }));
    DT.tracks.forEach(function (t) {
      const g = h('div.grid.g3', { style: { marginBottom: '18px' } });
      g.style.setProperty('--tc', t.color);
      DT.curriculum.trackLessons(t.id).forEach(function (l) {
        const qs = topicPool(l.id);
        const seen = qs.filter(function (q) { return S.state.answers[q.id]; });
        const right = seen.filter(function (q) { return S.state.answers[q.id].ok; }).length;
        g.appendChild(h('a.lesson-card', { href: '#/practice/topic/' + l.id }, h('span', { html: DT.signs.svg(l.icon, 44) }),
          h('div', { style: { flex: 1 } }, h('h3', { text: l.title }), h('div.small.muted', { text: qs.length + ' questions · ' + (seen.length ? DT.pct(right, seen.length) + '% right lately' : 'not started') }))));
      });
      main.appendChild(h('h3', { text: t.name }));
      main.appendChild(g);
    });
  };

  function topicPool(topic) {
    return Object.keys(DT.questions).map(function (k) { return DT.questions[k]; }).filter(function (q) { return q.topic === topic && q.src !== 'check'; });
  }
  DT.topicPool = topicPool;
  // Prefer questions seen least and missed most.
  function pickFresh(pool, n) {
    return DT.shuffle(pool).sort(function (a, b) {
      const A = S.state.answers[a.id] || { r: 0, w: 0 }, B = S.state.answers[b.id] || { r: 0, w: 0 };
      return (A.r + A.w - A.w * 2) - (B.r + B.w - B.w * 2);
    }).slice(0, n);
  }
  DT.pickFresh = pickFresh;

  function doneScreen(title, back) {
    return function (right, total) {
      const p = DT.pct(right, total);
      return h('div.result-hero.' + (p >= 80 ? 'pass' : 'fail'), h('div.score', { text: right + ' / ' + total }), h('h2', { text: title(p) }),
        h('div.row', { style: { justifyContent: 'center' } }, h('button.btn', { type: 'button', text: 'Another round', onclick: function () { DT.route(true); } }), h('a.btn.ghost', { href: back || '#/practice', text: 'Practice hub' })));
    };
  }

  V.topicPractice = function (main, topic) {
    const meta = DT.curriculum.meta(topic);
    if (!meta) return V.notFound(main);
    main.style.setProperty('--tc', DT.curriculum.track(meta.track).color);
    main.appendChild(h('p', h('a', { href: '#/practice', text: '← Practice' })));
    main.appendChild(h('h1', { text: 'Practice: ' + meta.title }));
    const qs = pickFresh(topicPool(topic), 10);
    const holder = h('div');
    main.appendChild(holder);
    DT.session(holder, qs, { title: meta.title, onDone: doneScreen(function (p) { return p >= 80 ? 'Strong work on ' + meta.title + '.' : 'Keep at it. Revisit the lesson for a refresher.'; }) });
  };

  V.mixed = function (main) {
    main.appendChild(h('p', h('a', { href: '#/practice', text: '← Practice' })));
    main.appendChild(h('h1', { text: 'Mixed 10' }));
    const pool = DT.testPool();
    const holder = h('div');
    main.appendChild(holder);
    DT.session(holder, pickFresh(pool, 10), { title: 'Nevada test questions', onDone: doneScreen(function (p) { return p >= 80 ? 'Passing pace!' : 'Below the 80% pass mark. Keep practicing.'; }) });
  };

  V.review = function (main) {
    main.appendChild(h('p', h('a', { href: '#/practice', text: '← Practice' })));
    main.appendChild(h('h1', { text: 'Review deck' }));
    const ids = S.reviewIds();
    if (!ids.length) {
      main.appendChild(h('div.card.center', h('h2', { text: 'Your review deck is empty' }), h('p.muted', { text: 'Questions you miss in lessons, practice and tests show up here until you answer them right twice in a row.' }), h('a.btn', { href: '#/practice/mixed', text: 'Try a Mixed 10' })));
      return;
    }
    main.appendChild(h('p.muted', { text: ids.length + ' question' + (ids.length > 1 ? 's' : '') + ' to review. Answer each one right twice in a row to clear it.' }));
    const holder = h('div');
    main.appendChild(holder);
    DT.session(holder, DT.shuffle(ids).slice(0, 15).map(function (id) { return DT.questions[id]; }), { title: 'Review', onDone: doneScreen(function () { return S.reviewIds().length ? S.reviewIds().length + ' left in your deck.' : 'Deck cleared!'; }) });
  };

  // ----- Sign drill: endless, with a streak -----
  V.signDrill = function (main) {
    main.appendChild(h('p', h('a', { href: '#/practice', text: '← Practice' })));
    main.appendChild(h('h1', { text: 'Sign drill' }));
    main.appendChild(h('p.muted', { text: 'Name each sign. Some rounds flip it around: read the meaning and pick the sign. Build a streak!' }));
    const best = S.drill('signStreak') || 0;
    const stat = h('div.row', h('span.chip.brand#streak', { text: 'Streak: 0' }), h('span.chip#best', { text: 'Best: ' + best }), h('span.chip#seen', { text: 'Answered: 0' }));
    const holder = h('div');
    main.appendChild(stat);
    main.appendChild(holder);
    let streak = 0, count = 0, bestNow = best;
    let deck = DT.shuffle(DT.signs.list);
    function next() {
      if (!deck.length) deck = DT.shuffle(DT.signs.list);
      const s = deck.pop();
      holder.innerHTML = '';
      let q;
      if (Math.random() < 0.3) {
        const others = DT.shuffle(DT.signs.list.filter(function (o) { return o.id !== s.id; })).slice(0, 3);
        const ids = [s].concat(others).map(function (o) { return 'sign:' + (o.id === 'speed' ? 'speed-55' : o.id === 'advisory' ? 'advisory-25' : o.id); });
        q = { id: 'sg-' + s.id, q: 'Which sign means: <i>' + s.means + '</i>', c: ids, a: 0, img: true, why: 'That is the <b>' + s.name + '</b> sign.' };
      } else {
        q = DT.questions['sg-' + s.id];
        DT.resetOrder(q.id);
      }
      const btn = h('button.btn', { type: 'button', text: 'Next sign →', disabled: true, onclick: next });
      holder.appendChild(DT.renderQuestion(q, {
        onAnswer: function (ok) {
          count += 1;
          streak = ok ? streak + 1 : 0;
          if (streak > bestNow) { bestNow = streak; S.drill('signStreak', bestNow); }
          stat.querySelector('#streak').textContent = 'Streak: ' + streak;
          stat.querySelector('#best').textContent = 'Best: ' + bestNow;
          stat.querySelector('#seen').textContent = 'Answered: ' + count;
          btn.disabled = false;
          btn.focus();
        }
      }));
      holder.appendChild(btn);
    }
    next();
  };

  V.gallery = function (main) {
    main.appendChild(h('p', h('a', { href: '#/practice', text: '← Practice' })));
    main.appendChild(h('h1', { text: 'Sign gallery' }));
    main.appendChild(h('div', { 'data-widget': 'signGallery' }));
    DT.mount(main);
  };

  V.numbers = function (main) {
    main.appendChild(h('p', h('a', { href: '#/practice', text: '← Practice' })));
    main.appendChild(h('h1', { text: 'Nevada by the numbers' }));
    main.appendChild(h('p.muted', { text: 'The written test loves numbers: distances, ages, times and limits. Tap a card to flip it. Mark the ones you know.' }));
    const cards = DT.numberCards || [];
    let deck = DT.shuffle(cards.map(function (_, i) { return i; }));
    const known = S.drill('numbersKnown') || {};
    deck = deck.filter(function (i) { return !known[i]; }).concat(deck.filter(function (i) { return known[i]; }));
    let pos = 0, flipped = false;
    const card = h('button.flash', { type: 'button' });
    const count = h('div.small.muted.center');
    const knownBtn = h('button.btn.go', { type: 'button', text: 'I knew it ✓' });
    const againBtn = h('button.btn.ghost', { type: 'button', text: 'Show me again' });
    function draw() {
      const c = cards[deck[pos]];
      card.className = 'flash' + (flipped ? ' back' : '');
      card.innerHTML = flipped ? '<div><span class="big">' + c.a + '</span><div>' + (c.more || '') + '</div></div>' : '<div><div class="small muted">' + (c.cat || '') + '</div>' + c.q + '<div class="small muted" style="margin-top:10px">Tap to reveal</div></div>';
      const k = Object.keys(known).length;
      count.textContent = 'Card ' + (pos + 1) + ' of ' + deck.length + ' · ' + k + ' marked as known';
    }
    card.addEventListener('click', function () { flipped = !flipped; draw(); });
    knownBtn.addEventListener('click', function () { known[deck[pos]] = 1; S.drill('numbersKnown', known); adv(); });
    againBtn.addEventListener('click', function () { delete known[deck[pos]]; S.drill('numbersKnown', known); adv(); });
    function adv() { pos = (pos + 1) % deck.length; flipped = false; draw(); }
    main.appendChild(h('div.card', { style: { maxWidth: '640px', margin: '0 auto' } }, card, h('div.row', { style: { justifyContent: 'center', marginTop: '14px' } }, againBtn, knownBtn), count,
      h('p.center', { style: { marginTop: '10px' } }, h('button.btn.small.ghost', { type: 'button', text: 'Reset known cards', onclick: function () { S.drill('numbersKnown', {}); DT.route(true); } }))));
    if (cards.length) draw();
  };

  function trainer(title, widget, intro) {
    return function (main) {
      main.appendChild(h('p', h('a', { href: '#/practice', text: '← Practice' })));
      main.appendChild(h('h1', { text: title }));
      if (intro) main.appendChild(h('p.muted', { text: intro }));
      const parts = widget.split(':');
      main.appendChild(h('div', { 'data-widget': parts[0], 'data-arg': parts.slice(1).join(':') }));
      DT.mount(main);
    };
  }
  V.rowTrainer = trainer('Right-of-way trainer', 'rightOfWay', 'Look at each intersection and decide who should go first. Nevada law only says who must yield; even with the right-of-way, avoid a crash.');
  V.hazards = trainer('Hazard spotting', 'hazardScene:all', 'Expert drivers spot trouble early. Click everything in each scene that could become a hazard.');
  V.stopping = trainer('Stopping-distance lab', 'stoppingDistance', null);
})();

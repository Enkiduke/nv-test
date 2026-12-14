/* Progress saved in this browser (localStorage). One learner per browser; backups move it elsewhere. */
(function () {
  'use strict';
  const DT = window.DT;
  const KEY = 'nvdt.progress.v1';

  function blank() {
    return { v: 1, name: '', created: Date.now(), lessons: {}, answers: {}, tests: [], drills: {}, days: [], seen: {} };
  }
  let state;
  try { state = JSON.parse(localStorage.getItem(KEY)) || blank(); } catch (e) { state = blank(); }
  ['lessons', 'answers', 'drills', 'seen'].forEach(function (k) { state[k] = state[k] || {}; });
  ['tests', 'days'].forEach(function (k) { state[k] = state[k] || []; });

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* Private mode: keep in memory. */ }
  }
  function today() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function markDay() {
    const t = today();
    if (state.days[state.days.length - 1] !== t) state.days.push(t);
  }

  const S = (DT.store = {
    get state() { return state; },
    save: save,
    lesson: function (id) { return state.lessons[id] || { best: 0, done: false, attempts: 0, sections: {} }; },
    markSection: function (id, idx) {
      const l = (state.lessons[id] = state.lessons[id] || { best: 0, done: false, attempts: 0, sections: {} });
      l.sections = l.sections || {};
      l.sections[idx] = 1;
      l.last = Date.now();
      save();
    },
    finishQuiz: function (id, right, total) {
      const l = (state.lessons[id] = state.lessons[id] || { best: 0, done: false, attempts: 0, sections: {} });
      const p = DT.pct(right, total);
      l.attempts = (l.attempts || 0) + 1;
      l.best = Math.max(l.best || 0, p);
      l.lastScore = p;
      l.last = Date.now();
      if (p >= 80) l.done = true;
      markDay();
      save();
      return l;
    },
    // Record one answer. Tracks right/wrong counts and whether the most recent try was right.
    answer: function (qid, right) {
      const a = (state.answers[qid] = state.answers[qid] || { r: 0, w: 0 });
      if (right) { a.r += 1; a.streak = (a.streak || 0) + 1; } else { a.w += 1; a.streak = 0; }
      a.ok = !!right;
      a.t = Date.now();
      markDay();
      save();
    },
    // Questions needing review: last answer wrong, or not yet answered right twice in a row after a miss.
    reviewIds: function () {
      return Object.keys(state.answers).filter(function (id) {
        const a = state.answers[id];
        return DT.questions[id] && a.w > 0 && (!a.ok || (a.streak || 0) < 2);
      });
    },
    addTest: function (rec) { state.tests.push(rec); markDay(); save(); },
    drill: function (key, val) {
      if (val === undefined) return state.drills[key];
      state.drills[key] = val; markDay(); save(); return val;
    },
    setName: function (n) { state.name = String(n || '').slice(0, 40); save(); },
    // Readiness: blend of NV lessons completed and recent practice test scores.
    readiness: function () {
      const nv = DT.curriculum.trackLessons('nv');
      const done = nv.filter(function (l) { return S.lesson(l.id).done; }).length;
      const tests = state.tests.filter(function (t) { return t.kind === 'full'; }).slice(-3);
      const lessonPart = nv.length ? done / nv.length : 0;
      if (!tests.length) return { score: Math.round(lessonPart * 60), done: done, total: nv.length, tests: 0 };
      const avg = tests.reduce(function (s, t) { return s + t.score / t.total; }, 0) / tests.length;
      return { score: Math.round(lessonPart * 40 + avg * 60), done: done, total: nv.length, tests: tests.length, avg: Math.round(avg * 100) };
    },
    streakDays: function () {
      // Consecutive study days ending today or yesterday.
      const set = {};
      state.days.forEach(function (d) { set[d] = 1; });
      let n = 0;
      const d = new Date();
      if (!set[today()]) d.setDate(d.getDate() - 1);
      for (;;) {
        const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        if (!set[k]) break;
        n += 1;
        d.setDate(d.getDate() - 1);
      }
      return n;
    },
    exportJSON: function () { return JSON.stringify(state, null, 1); },
    importJSON: function (text) {
      const s = JSON.parse(text);
      if (!s || s.v !== 1 || typeof s.lessons !== 'object') throw new Error('This file is not a Nevada Driver Trainer backup.');
      state = s;
      ['lessons', 'answers', 'drills', 'seen'].forEach(function (k) { state[k] = state[k] || {}; });
      ['tests', 'days'].forEach(function (k) { state[k] = state[k] || []; });
      save();
    },
    reset: function () { state = blank(); save(); }
  });
})();

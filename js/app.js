/* Hash router. Routes: #/  #/lessons  #/track/:id  #/lesson/:id  #/lesson/:id/quiz  #/practice/...  #/tests  #/test/:kind  #/progress */
(function () {
  'use strict';
  const DT = window.DT;
  const V = DT.views;
  let leaveHooks = [];
  DT.onLeave = function (fn) { leaveHooks.push(fn); };

  const routes = [
    [/^\/?$/, V.home, 'home'],
    [/^\/lessons$/, V.lessons, 'lessons'],
    [/^\/track\/([\w-]+)$/, V.track, 'lessons'],
    [/^\/lesson\/([\w-]+)$/, V.lesson, 'lessons'],
    [/^\/lesson\/([\w-]+)\/quiz$/, V.lessonQuiz, 'lessons'],
    [/^\/practice$/, V.practice, 'practice'],
    [/^\/practice\/topic\/([\w-]+)$/, V.topicPractice, 'practice'],
    [/^\/practice\/review$/, V.review, 'practice'],
    [/^\/practice\/mixed$/, V.mixed, 'practice'],
    [/^\/practice\/signs$/, V.signDrill, 'practice'],
    [/^\/practice\/gallery$/, V.gallery, 'practice'],
    [/^\/practice\/numbers$/, V.numbers, 'practice'],
    [/^\/practice\/row$/, V.rowTrainer, 'practice'],
    [/^\/practice\/hazards$/, V.hazards, 'practice'],
    [/^\/practice\/stopping$/, V.stopping, 'practice'],
    [/^\/tests$/, V.tests, 'tests'],
    [/^\/test\/(\w+)$/, V.test, 'tests'],
    [/^\/progress$/, V.progress, 'progress']
  ];
  let lastPath = null;

  DT.route = function (force) {
    const full = location.hash.replace(/^#/, '') || '/';
    const path = full.split('?')[0];
    if (!force && path === lastPath && /\?s=/.test(full)) return; // in-page section links
    lastPath = path;
    leaveHooks.forEach(function (fn) { try { fn(); } catch (e) { /* ignore */ } });
    leaveHooks = [];
    const main = document.getElementById('main');
    main.innerHTML = '';
    main.removeAttribute('style');
    const wrap = DT.h('div.wrap');
    main.appendChild(wrap);
    let matched = false;
    for (const [re, view, nav] of routes) {
      const m = re.exec(path);
      if (m) {
        matched = true;
        document.querySelectorAll('.mainnav a').forEach(function (a) { a.classList.toggle('active', a.dataset.nav === nav); });
        view(wrap, m[1]);
        break;
      }
    }
    if (!matched) V.notFound(wrap);
    const h1 = wrap.querySelector('h1');
    document.title = (h1 && path !== '/' ? h1.textContent + ' · ' : '') + 'Nevada Driver Trainer';
    if (!/\?s=/.test(full)) window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  };

  window.addEventListener('hashchange', function () { DT.route(); });
  document.addEventListener('DOMContentLoaded', function () {
    DT.buildSignQuestions();
    const brand = document.getElementById('brandSign');
    if (brand) brand.innerHTML = DT.signs.svg('nv-plate', 34);
    DT.route(true);
  });
})();

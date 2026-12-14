/* The course map: two tracks of lessons. Lesson bodies live in content/nv/*.js and content/skills/*.js.
   `icon` is a sign id from js/signs.js shown on the lesson card. */
(function () {
  'use strict';
  const DT = window.DT;

  DT.tracks = [
    {
      id: 'nv', name: 'Nevada Written Test', short: 'NV Test', color: '#1d4ed8',
      blurb: 'Everything on the Nevada DMV knowledge test, from the official Nevada Driver Handbook: signs, signals, right-of-way, speed, parking, DUI law and more.',
      lessons: [
        { id: 'nv-license', title: 'Getting Your Nevada License', min: 12, icon: 'nv-plate' },
        { id: 'nv-belts', title: 'Seat Belts & Child Safety', min: 8, icon: 'seatbelt' },
        { id: 'nv-signs', title: 'Road Signs: Shapes & Colors', min: 20, icon: 'yield' },
        { id: 'nv-signals', title: 'Traffic Signals', min: 12, icon: 'signal-ahead' },
        { id: 'nv-markings', title: 'Pavement Markings', min: 12, icon: 'pass-lines' },
        { id: 'nv-row', title: 'Right-of-Way', min: 15, icon: 'crossroad' },
        { id: 'nv-speed', title: 'Speed & Stopping Distance', min: 15, icon: 'speed-25' },
        { id: 'nv-turns', title: 'Turns, Signals & U-Turns', min: 15, icon: 'no-u-turn' },
        { id: 'nv-passing', title: 'Passing & Lane Use', min: 10, icon: 'no-passing' },
        { id: 'nv-special', title: 'Roundabouts, Schools & Railroads', min: 15, icon: 'roundabout' },
        { id: 'nv-freeway', title: 'Freeway Driving', min: 12, icon: 'interstate' },
        { id: 'nv-parking', title: 'Parking Rules', min: 15, icon: 'parking' },
        { id: 'nv-conditions', title: 'Night, Weather & Work Zones', min: 15, icon: 'slippery' },
        { id: 'nv-emergencies', title: 'Emergencies & Crashes', min: 12, icon: 'warning-ex' },
        { id: 'nv-sharing', title: 'Sharing the Road', min: 15, icon: 'bike-xing' },
        { id: 'nv-dui', title: 'Alcohol, Drugs & DUI', min: 12, icon: 'no-alcohol' },
        { id: 'nv-record', title: 'Insurance, Points & Your Record', min: 12, icon: 'clipboard' },
        { id: 'nv-tech', title: 'Phones, Distractions & Car Tech', min: 8, icon: 'radar' }
      ]
    },
    {
      id: 'skills', name: 'Driving Skills & Know-How', short: 'Skills', color: '#047857',
      blurb: 'The habits and techniques that keep you safe once you have the license: car control, scanning, hazard spotting, skids, desert driving, car care and the road test.',
      lessons: [
        { id: 'sk-car', title: 'Know Your Car', min: 12, icon: 'dash' },
        { id: 'sk-control', title: 'Steering, Braking & Smooth Control', min: 12, icon: 'wheel' },
        { id: 'sk-seeing', title: 'Seeing & Thinking Ahead', min: 12, icon: 'eye' },
        { id: 'sk-hazards', title: 'Hazard Perception Lab', min: 15, icon: 'ped-xing' },
        { id: 'sk-space', title: 'Managing Space Around You', min: 10, icon: 'space' },
        { id: 'sk-maneuvers', title: 'Parking & Turnabouts', min: 15, icon: 'parking' },
        { id: 'sk-traction', title: 'Traction, Skids & Wet Roads', min: 12, icon: 'slippery' },
        { id: 'sk-mind', title: 'Distraction, Fatigue & Emotions', min: 10, icon: 'phone' },
        { id: 'sk-desert', title: 'Nevada Roads: Desert, Mountains & Wildlife', min: 12, icon: 'cattle' },
        { id: 'sk-care', title: 'Car Care & Breakdowns', min: 12, icon: 'wrench' },
        { id: 'sk-roadtest', title: 'Passing Your Road Test', min: 10, icon: 'clipboard' }
      ]
    }
  ];

  DT.curriculum = {
    track: function (id) { return DT.tracks.find(function (t) { return t.id === id; }); },
    trackLessons: function (id) {
      const t = DT.curriculum.track(id);
      return t ? t.lessons.filter(function (l) { return DT.lessons[l.id]; }) : [];
    },
    all: function () {
      return DT.tracks.reduce(function (a, t) {
        return a.concat(t.lessons.map(function (l) { return Object.assign({ track: t.id }, l); }));
      }, []);
    },
    meta: function (id) { return DT.curriculum.all().find(function (l) { return l.id === id; }); },
    next: function (id) {
      const all = DT.curriculum.all().filter(function (l) { return DT.lessons[l.id]; });
      const i = all.findIndex(function (l) { return l.id === id; });
      return i >= 0 ? all[i + 1] : null;
    },
    prev: function (id) {
      const all = DT.curriculum.all().filter(function (l) { return DT.lessons[l.id]; });
      const i = all.findIndex(function (l) { return l.id === id; });
      return i > 0 ? all[i - 1] : null;
    }
  };
})();

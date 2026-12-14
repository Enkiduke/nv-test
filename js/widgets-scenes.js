/* Interactive widgets, part 2: scenario sets, hazard spotting, and animated simulations. */
(function () {
  'use strict';
  const DT = window.DT;
  const h = DT.h;
  const A = DT.art;
  const C = A.COLORS;
  const head = DT.whead;
  const seg = DT.wseg;

  // ---------- Roundabout drawing ----------
  function roundaboutBase(extra) {
    let s = '<rect width="400" height="400" fill="var(--grass)"/>' +
      '<rect x="160" y="0" width="80" height="400" fill="var(--road)"/><rect x="0" y="160" width="400" height="80" fill="var(--road)"/>' +
      '<circle cx="200" cy="200" r="122" fill="var(--road)"/><circle cx="200" cy="200" r="62" fill="#a8a29e"/><circle cx="200" cy="200" r="52" fill="var(--grass)"/>' +
      '<circle cx="200" cy="200" r="92" fill="none" stroke="#f8fafc" stroke-width="2" stroke-dasharray="10 9"/>';
    // splitter islands
    s += '<path d="M196 330 L200 322 L204 330 V400 H196 Z M196 70 L200 78 L204 70 V0 H196 Z M330 196 L322 200 L330 204 H400 V196 Z M70 196 L78 200 L70 204 H0 V196 Z" fill="#facc15" opacity=".8"/>';
    // yield lines
    s += '<path d="M204 318 H240 M160 82 H196 M318 160 V196 M82 204 V240" stroke="#f8fafc" stroke-width="3" stroke-dasharray="5 4"/>';
    return '<svg class="scene" viewBox="0 0 400 400" role="img" aria-label="Roundabout">' + s + (extra || '') + '</svg>';
  }
  DT.roundaboutBase = roundaboutBase;

  // ---------- Scenario sets (picture + question) ----------
  const I = A.intersection;
  DT.scenarioSets = {
    row: [
      { svg: function () { return I({ control: 'stop4', cars: [{ from: 'S', label: 'A', color: C.you, turn: 'straight' }, { from: 'W', at: 'far', label: 'B', color: C.red, turn: 'straight' }], label: 'Four-way stop. Car A is stopped at the line; car B is still approaching.' }); },
        q: 'Four-way stop. Car A has already stopped at the line. Car B is still approaching. Who goes first?', c: ['Car A', 'Car B', 'Whoever is faster'], a: 0, why: 'At a four-way stop, the driver who <b>reaches the intersection first goes first</b>, after a complete stop. B must stop and wait its turn.' },
      { svg: function () { return I({ control: 'stop4', cars: [{ from: 'S', label: 'A', color: C.you, turn: 'straight' }, { from: 'E', label: 'B', color: C.red, turn: 'straight' }], label: 'Four-way stop. A and B stopped at the same time. B is on A\'s right.' }); },
        q: 'Cars A and B stop at a four-way stop at the same moment. Who should go first?', c: ['Car A', 'Car B', 'Both may go'], a: 1, why: 'When drivers arrive at the same time, <b>yield to the vehicle on your right</b>. B is on A\'s right, so B goes first.' },
      { svg: function () { return I({ control: 'none', crosswalks: false, cars: [{ from: 'S', label: 'A', color: C.you, turn: 'straight' }, { from: 'W', label: 'B', color: C.red, turn: 'straight' }], label: 'Uncontrolled intersection. A and B arrive together. A is on B\'s right.' }); },
        q: 'No signs or signals. A and B arrive at the same time. Who has the right-of-way?', c: ['Car A', 'Car B', 'The bigger vehicle'], a: 0, why: 'At an uncontrolled intersection, the vehicle <b>on the right usually goes first</b>. For B (heading east), A is on the right.' },
      { svg: function () { return I({ control: 'signal', ns: 'green', ew: 'red', cars: [{ from: 'S', label: 'A', color: C.you, turn: 'left', at: 'in' }, { from: 'N', label: 'B', color: C.red, turn: 'straight' }], label: 'Green light. A is waiting to turn left. B is coming straight from the opposite direction.' }); },
        q: 'Solid green light (no arrow). You (A) want to turn left; B is coming straight toward you. What should you do?', c: ['Turn now; green means go', 'Yield to B, then turn when there is a safe gap', 'Back up out of the intersection'], a: 1, why: 'A driver turning left must <b>yield to oncoming traffic going straight</b> (and to pedestrians). Wait in the intersection with your wheels pointed straight, then turn.' },
      { svg: function () { return I({ control: 'signal', ns: 'green', ew: 'red', cars: [{ from: 'S', label: 'A', color: C.you, turn: 'straight', at: 'far' }, { from: 'E', label: '', color: '#f8fafc', siren: true, at: 'far' }], label: 'An ambulance with siren and lights approaches from the right while you have a green light.' }); },
        q: 'You have a green light. An ambulance with siren and flashing lights is approaching. What do you do?', c: ['Continue; you have a green light', 'Pull to the right edge of the road, clear of the intersection, and stop', 'Stop right where you are, even in the intersection', 'Speed up to get out of its way'], a: 1, why: 'Yield to emergency vehicles using a siren and lights from any direction: <b>drive to the right edge, stop, and wait until they pass</b>. Never stop inside an intersection.' },
      { svg: function () { return I({ control: 'signal', ns: 'green', ew: 'red', cars: [{ from: 'S', label: 'A', color: C.you, turn: 'right' }], after: [A.person(275, 235, '#f97316'), A.arrowPath('M275 250 V300', '#f97316', { w: 3 })], label: 'You are turning right on green. A pedestrian is crossing the street you are turning onto.' }); },
        q: 'You are turning right on a green light. A pedestrian is in the crosswalk of the street you\'re turning onto. Who goes first?', c: ['You, because you have a green light', 'The pedestrian', 'Whoever honks first'], a: 1, why: '<b>Pedestrians have the right-of-way over drivers making a turn.</b> Wait until they have crossed your path.' },
      { svg: function () {
        return '<svg class="scene" viewBox="0 0 400 300" role="img" aria-label="Car leaving a driveway onto a main road with traffic"><rect width="400" height="300" fill="var(--grass)"/><rect y="70" width="400" height="90" fill="var(--road)"/><path d="M0 115 H400" stroke="#facc15" stroke-width="2.5" stroke-dasharray="14 10"/><rect x="170" y="160" width="60" height="140" fill="#a8a29e"/><rect x="0" y="160" width="400" height="16" fill="var(--sidewalk)"/>' +
          A.car(200, 220, 0, C.you, 'A', { blinkR: true }) + A.car(80, 137, 90, C.red, 'B') + A.person(270, 168, '#a855f7') + '</svg>';
      }, q: 'Car A is pulling out of a driveway onto a main road. Who must yield?', c: ['Car B must slow down for A', 'Car A must yield to B and to the pedestrian on the sidewalk', 'The pedestrian must wait for A'], a: 1, why: 'Vehicles entering a main road from a <b>driveway, alley or private road must yield to all traffic on the main road and to pedestrians</b>.' },
      { svg: function () { return I({ control: 'none', crosswalks: false, cars: [{ from: 'W', label: 'B', color: C.red, turn: 'straight', at: 'in' }, { from: 'S', label: 'A', color: C.you, turn: 'straight' }], label: 'Car B is already in the intersection. Car A has just arrived.' }); },
        q: 'Car B is already crossing the intersection when car A arrives. Who has the right-of-way?', c: ['Car A, on B\'s right', 'Car B, already in the intersection', 'Neither'], a: 1, why: 'A vehicle <b>already in the intersection</b> has the right-of-way over one just arriving. Let B clear first.' },
      { svg: function () { return I({ control: 'stop4', cars: [{ from: 'S', label: 'A', color: C.you, turn: 'straight' }, { from: 'N', label: 'B', color: C.red, turn: 'left' }], label: 'Four-way stop. A goes straight, B turns left, and they stopped at the same time facing each other.' }); },
        q: 'At a four-way stop, A (going straight) and B (turning left) stop at the same time, facing each other. Who goes first?', c: ['Car A', 'Car B', 'Whoever signals'], a: 0, why: 'When facing each other, the driver <b>going straight goes before the one turning left</b>.' },
      { svg: function () { return I({ control: 'signal', ns: 'green', ew: 'red', cars: [{ from: 'S', label: 'A', color: C.you, turn: 'right' }], after: [A.person(275, 290, '#f8fafc', { cane: true })], label: 'A pedestrian with a white cane is waiting to cross where you want to turn right.' }); },
        q: 'A person carrying a white cane is at the corner where you are turning right. What does Nevada law require?', c: ['Honk so they know you\'re there', 'Yield the right-of-way and stop if necessary', 'Tell them when it\'s safe to cross', 'Go first, then let them cross'], a: 1, why: 'A pedestrian who is blind or visually impaired, using a <b>white cane or guide dog, has the right-of-way at all times</b>. Stop if needed, don\'t honk, and don\'t shout directions.' },
      { svg: function () { return roundaboutBase(A.car(230, 345, 0, C.you, 'A') + A.car(298, 210, 0, C.red, 'B')); },
        q: 'Car A is about to enter the roundabout. Car B is already circling. Who has the right-of-way?', c: ['Car A, entering', 'Car B, already in the roundabout', 'Whoever is on the right'], a: 1, why: 'Entering traffic <b>yields to traffic already circulating</b> in a roundabout. Wait for a gap, then enter counterclockwise.' }
    ],
    schoolbus: [
      { svg: function () { return busRoad('two', 'behind'); }, q: 'Two-lane road. A school bus ahead of you has stopped with red lights flashing. What must you do?', c: ['Stop and stay stopped until the red lights turn off', 'Pass carefully on the left', 'Slow to 15 mph and pass'], a: 0, why: 'Stop for any school bus showing <b>flashing red lights</b>, and don\'t move until they are turned off.' },
      { svg: function () { return busRoad('two', 'oncoming'); }, q: 'Two-lane road. You\'re coming the other way toward a stopped school bus with flashing red lights. What must you do?', c: ['Keep going; it\'s on the other side', 'Stop until the lights stop flashing', 'Honk and slow down'], a: 1, why: 'On an undivided road, traffic in <b>both directions</b> must stop.' },
      { svg: function () { return busRoad('four', 'oncoming'); }, q: 'Four-lane road with no median. You\'re driving the opposite direction from a school bus with flashing red lights. What must you do?', c: ['Stop', 'Continue with caution', 'Change lanes, then continue'], a: 0, why: 'Painted lane lines don\'t make a road "divided." On any undivided road, <b>both directions stop</b>.' },
      { svg: function () { return busRoad('divided', 'oncoming'); }, q: 'Divided highway with a raised median. You\'re traveling the opposite direction from a stopped school bus with flashing red lights. What must you do?', c: ['Stop', 'You are not required to stop, but proceed with caution', 'Make a U-turn'], a: 1, why: 'The one exception: on a <b>divided highway</b>, only traffic traveling in the <b>same direction</b> as the bus must stop. Still watch for children.' },
      { svg: function () { return busRoad('divided', 'behind'); }, q: 'Divided highway. You\'re behind a school bus that stops with red lights flashing. What must you do?', c: ['Stop', 'Pass on the left', 'Pass on the right'], a: 0, why: 'You are traveling in the same direction as the bus, so you <b>must stop</b>.' }
    ]
  };
  function busRoad(kind, you) {
    const W = 600;
    let s = '<rect width="' + W + '" height="300" fill="var(--grass)"/>';
    let yBus, yYou, yOpp;
    if (kind === 'two') {
      s += '<rect y="100" width="' + W + '" height="100" fill="var(--road)"/><path d="M0 150 H' + W + '" stroke="#facc15" stroke-width="3" stroke-dasharray="16 12"/>';
      yBus = 175; yYou = 175; yOpp = 125;
    } else if (kind === 'four') {
      s += '<rect y="60" width="' + W + '" height="180" fill="var(--road)"/><path d="M0 147 H' + W + ' M0 153 H' + W + '" stroke="#facc15" stroke-width="3"/><path d="M0 105 H' + W + ' M0 195 H' + W + '" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/>';
      yBus = 220; yYou = 220; yOpp = 128;
    } else {
      s += '<rect y="40" width="' + W + '" height="90" fill="var(--road)"/><rect y="170" width="' + W + '" height="90" fill="var(--road)"/><rect y="130" width="' + W + '" height="40" fill="#65a30d"/><rect y="128" width="' + W + '" height="4" fill="#cbd5e1"/><rect y="168" width="' + W + '" height="4" fill="#cbd5e1"/>' +
        '<path d="M0 85 H' + W + ' M0 215 H' + W + '" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/><text x="300" y="155" text-anchor="middle" font-size="13" font-family="Arial" fill="#fff" font-weight="700">MEDIAN</text>';
      yBus = 237; yYou = 237; yOpp = 62;
    }
    s += A.bus(330, yBus, 90, { flashing: true, arm: true });
    if (you === 'behind') s += A.car(200, yYou, 90, C.you, null, { brake: true }) + '<text x="200" y="' + (yYou + 32) + '" text-anchor="middle" font-size="13" font-family="Arial" font-weight="700" fill="#fff">YOU</text>';
    else s += A.car(470, yOpp, -90, C.you) + '<text x="470" y="' + (yOpp - 22) + '" text-anchor="middle" font-size="13" font-family="Arial" font-weight="700" fill="#fff">YOU</text>';
    s += A.person(300, kind === 'divided' ? 266 : yBus + 34, '#f97316', { scale: 0.8 });
    return '<svg class="scene" viewBox="0 0 ' + W + ' 300" role="img" aria-label="School bus stopped with flashing red lights">' + s + '</svg>';
  }

  DT.widget('scenarios', function (el, set) {
    const list = DT.scenarioSets[set];
    if (!list) return;
    head(el, set === 'row' ? 'Who goes first?' : set === 'schoolbus' ? 'School bus: stop or go?' : 'Scenarios', 'Study the picture, then choose. ' + list.length + ' scenarios.');
    let i = 0;
    const holder = h('div');
    const nav = h('div.spread');
    function show() {
      holder.innerHTML = '';
      const it = list[i];
      const q = { id: 'sc-' + set + '-' + i, q: it.q, c: it.c, a: it.a, why: it.why };
      holder.appendChild(h('div', { html: it.svg(), style: { maxWidth: set === 'schoolbus' ? '640px' : '460px', margin: '0 auto' } }));
      holder.appendChild(DT.renderQuestion(q, { noRecord: true, label: 'Scenario ' + (i + 1) + ' of ' + list.length }));
      nav.innerHTML = '';
      nav.appendChild(h('button.btn.ghost.small', { type: 'button', text: '← Previous', disabled: i === 0, onclick: function () { i -= 1; show(); } }));
      nav.appendChild(h('button.btn.small', { type: 'button', text: i < list.length - 1 ? 'Next scenario →' : 'Start over', onclick: function () { i = (i + 1) % list.length; list.forEach(function (_, k) { DT.resetOrder('sc-' + set + '-' + k); }); show(); } }));
    }
    el.appendChild(holder);
    el.appendChild(nav);
    show();
  });
  DT.widget('rightOfWay', function (el) { DT.widgets.scenarios(el, 'row'); });

  // ---------- Hazard spotting ----------
  function hz(id, label, body, why, cx, cy, r) {
    return { id: id, label: label, body: body, why: why, cx: cx, cy: cy, r: r || 34 };
  }
  const SCENES = {
    residential: {
      title: 'Residential street, 25 mph',
      base: function () {
        let s = '<rect width="640" height="380" fill="var(--grass)"/>' +
          '<rect y="80" width="640" height="18" fill="var(--sidewalk)"/><rect y="282" width="640" height="18" fill="var(--sidewalk)"/><rect y="98" width="640" height="184" fill="var(--road)"/>' +
          '<path d="M0 190 H640" stroke="#facc15" stroke-width="2.5" stroke-dasharray="16 12"/>' +
          '<rect x="420" y="300" width="50" height="80" fill="#a8a29e"/><rect x="60" y="0" width="90" height="70" fill="#fde68a" stroke="#a16207"/><rect x="250" y="0" width="90" height="70" fill="#bfdbfe" stroke="#1e40af"/><rect x="440" y="320" width="110" height="60" fill="#fecaca" stroke="#991b1b"/>' +
          '<circle cx="560" cy="40" r="26" fill="#15803d"/><circle cx="40" cy="330" r="24" fill="#15803d"/>';
        s += A.car(80, 250, 90, C.you) + '<text x="80" y="232" text-anchor="middle" font-size="12" font-family="Arial" font-weight="800" fill="#fff">YOU</text>';
        s += A.car(220, 120, -90, '#64748b') + A.car(330, 120, -90, '#a3a3a3');
        s += A.car(560, 140, -90, '#475569');
        return s;
      },
      hazards: [
        hz('ball', 'Ball rolling into the street', '<circle cx="262" cy="150" r="7" fill="#ef4444" stroke="#fff" stroke-width="2"/><path d="M250 146 l-8 -2 M250 152 l-9 1" stroke="#fff" stroke-width="1.5"/>' + A.person(272, 104, '#22c55e', { scale: 0.75 }),
          'A ball between parked cars means <b>a child may run out after it</b>. Cover the brake and slow down.', 262, 138, 32),
        hz('door', 'Driver in a parked car (door may open)', A.car(410, 120, -90, '#7c3aed') + '<path d="M402 130 L392 146" stroke="#7c3aed" stroke-width="5" stroke-linecap="round"/><circle cx="410" cy="116" r="5" fill="#fcd34d"/>',
          'Someone is sitting in this parked car and the door is opening. <b>Leave a door\'s width of space</b> or slow down.', 405, 128, 30),
        hz('backing', 'Car backing out of a driveway', A.car(445, 322, 180, '#0ea5e9', null, { backup: true }),
          'White <b>backup lights</b> are on: this driver may back into your path without seeing you. Be ready to stop or tap the horn.', 445, 320, 30),
        hz('bike', 'Cyclist ahead in your lane', A.bike(520, 262, 90),
          'A cyclist is ahead on the right. When passing, give <b>at least 3 feet</b>, or move fully into the other lane when it\'s clear.', 520, 262, 26),
        hz('dog', 'Dog off its leash near the curb', '<g transform="translate(600 292)"><ellipse rx="12" ry="6" fill="#92400e"/><circle cx="12" cy="-3" r="5" fill="#92400e"/><path d="M-12 -2 l-6 -4" stroke="#92400e" stroke-width="3"/></g>',
          'An unleashed dog can dart into the street, and a child or owner may chase it.', 600, 292, 24)
      ]
    },
    downtown: {
      title: 'City intersection, green light',
      base: function () {
        return I({ control: 'signal', ns: 'green', ew: 'red', crosswalks: true, label: '' }).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') +
          A.car(221, 340, 0, C.you) + '<text x="221" y="378" text-anchor="middle" font-size="12" font-family="Arial" font-weight="800" fill="#fff">YOU</text>';
      },
      view: '0 0 400 400',
      hazards: [
        hz('runner', 'Car on the cross street not slowing', A.car(70, 221, 90, C.red) + '<path d="M38 214 h-18 M38 228 h-22" stroke="#fff" stroke-width="2" opacity=".8"/>',
          'Cross traffic has a red light but this car is still moving fast. <b>Even on green, look left, right, then left again</b> before you enter.', 70, 221, 30),
        hz('turner', 'Oncoming car signaling a left turn', A.car(179, 112, 180, '#f59e0b', null, { blinkL: true }),
          'This oncoming driver is signaling to turn left, across your path. <b>They may misjudge your speed</b>. Be ready to brake.', 179, 112, 28),
        hz('jay', 'Pedestrian stepping off the curb', A.person(290, 300, '#a855f7') + A.arrowPath('M282 300 H256', '#a855f7', { w: 2.5 }),
          'A pedestrian is stepping into the street. People may cross outside crosswalks. Most pedestrian deaths in Nevada happen <b>mid-block</b>.', 288, 300, 24),
        hz('bus', 'Stopped bus with people nearby', A.bus(221, 40, 0) + A.person(256, 70, '#0ea5e9', { scale: 0.8 }),
          'A bus stopped in your lane ahead: people getting off may walk out in front of it, hidden from view, and you may need to change lanes.', 228, 45, 36),
        hz('bikeR', 'Cyclist coming up on your right', A.bike(250, 330, 0, '#16a34a'),
          'If you turn right, check for cyclists and pedestrians on your right. <b>Never cut across a bike\'s path</b>.', 250, 330, 22)
      ]
    },
    freeway: {
      title: 'Freeway, 65 mph',
      base: function () {
        let s = '<rect width="640" height="360" fill="#a3a38a"/><rect y="60" width="640" height="220" fill="var(--road)"/>' +
          '<path d="M0 62 H640 M0 278 H640" stroke="#f8fafc" stroke-width="3"/><path d="M0 130 H640 M0 205 H640" stroke="#f8fafc" stroke-width="3" stroke-dasharray="22 20"/>' +
          '<path d="M300 360 Q420 300 640 290" stroke="var(--road)" stroke-width="44" fill="none"/>';
        s += A.car(150, 168, 90, C.you) + '<text x="150" y="150" text-anchor="middle" font-size="12" font-family="Arial" font-weight="800" fill="#fff">YOU</text>';
        s += A.car(360, 240, 90, '#94a3b8') + A.car(560, 95, 90, '#64748b');
        return s;
      },
      hazards: [
        hz('truck', 'You\'re in a truck\'s blind spot', A.truck(185, 95, 90, '#e5e7eb', { len: 120 }),
          'You are beside the truck\'s trailer, in its <b>no-zone</b>. If the trucker changes lanes, they won\'t see you. Speed up or drop back.', 150, 95, 40),
        hz('brakes', 'Brake lights far ahead', A.car(500, 168, 90, '#0ea5e9', null, { brake: true }) + A.car(560, 168, 90, '#16a34a', null, { brake: true }),
          'Brake lights several cars ahead mean traffic is slowing. <b>Look 20–30 seconds ahead</b> on freeways so you can ease off early.', 530, 168, 44),
        hz('merge', 'Car merging from the on-ramp', A.car(470, 300, 75, '#e11d48', null, { blinkL: true }),
          'A car is merging from the ramp. Freeway drivers should adjust speed or move over (if safe) to let it in.', 470, 300, 28),
        hz('debris', 'Tire debris in the lane ahead', '<path d="M300 150 q10 -8 22 0 q10 6 20 -2" stroke="#111" stroke-width="7" fill="none" stroke-linecap="round"/>',
          'Debris in your lane. Spot it early, check mirrors, and change lanes smoothly; don\'t swerve at the last second.', 320, 150, 26),
        hz('weave', 'Car drifting across its lane', A.car(270, 246, 80, '#a16207') + '<path d="M230 252 q14 -12 26 0" stroke="#fde68a" stroke-width="2" fill="none"/>',
          'Weaving and drifting are clues to a <b>drowsy or impaired driver</b>. Keep your distance; report it by dialing *NHP (*647) when safe.', 270, 246, 28),
        hz('shoulder', 'Stopped vehicle with flashers on the shoulder', A.car(430, 36, 90, '#fff', null, { siren: true }),
          'Emergency or service vehicle on the shoulder: <b>slow below the limit</b> and move to a lane not next to it if you safely can.', 430, 36, 28)
      ]
    }
  };
  DT.widget('hazardScene', function (el, which) {
    const keys = !which || which === 'all' ? Object.keys(SCENES) : which.split(',');
    let k = 0;
    head(el, 'Spot the hazards', 'Click everything that could become a hazard. Find them all, or press <b>Show me</b>.');
    const tabs = seg(keys.map(function (x) { return SCENES[x].title; }), function (_, i) { k = i; draw(); }, null);
    if (keys.length > 1) el.appendChild(tabs);
    const pic = h('div', { style: { marginTop: '10px' } });
    const status = h('div.spread', { style: { marginTop: '8px' } });
    const panel = h('div.wpanel', { text: 'Click on the picture.' });
    el.appendChild(pic); el.appendChild(status); el.appendChild(panel);
    function draw() {
      if (tabs.select && keys.length > 1) tabs.querySelectorAll('button').forEach(function (b, i) { b.classList.toggle('on', i === k); });
      const sc = SCENES[keys[k]];
      let svg = '<svg class="scene" viewBox="' + (sc.view || '0 0 640 ' + (keys[k] === 'freeway' ? 360 : 380)) + '" role="group" aria-label="' + sc.title + ' scene"><g class="bg">' + sc.base() + '</g>';
      sc.hazards.forEach(function (z, i) {
        svg += '<g class="hot" tabindex="0" role="button" aria-label="Possible hazard ' + (i + 1) + '" data-i="' + i + '">' + z.body +
          '<circle class="hl" cx="' + z.cx + '" cy="' + z.cy + '" r="' + z.r + '" fill="transparent" stroke="transparent" stroke-width="3"/></g>';
      });
      svg += '</svg>';
      pic.innerHTML = svg;
      pic.style.maxWidth = sc.view ? '480px' : '';
      pic.style.margin = sc.view ? '10px auto 0' : '10px 0 0';
      let found = 0, misses = 0;
      const total = sc.hazards.length;
      function upd() {
        status.innerHTML = '';
        status.appendChild(h('span', { html: '<b>' + found + ' of ' + total + '</b> hazards found' + (misses ? ' · ' + misses + ' missed click' + (misses > 1 ? 's' : '') : '') }));
        status.appendChild(h('button.btn.small.ghost', { type: 'button', text: 'Show me', onclick: function () {
          pic.querySelectorAll('.hot').forEach(function (g) { if (!g.classList.contains('found')) mark(g, true); });
        } }));
      }
      function mark(g, auto) {
        if (g.classList.contains('found')) { panel.innerHTML = '<b>' + sc.hazards[+g.dataset.i].label + ':</b> ' + sc.hazards[+g.dataset.i].why; return; }
        g.classList.add('found');
        g.querySelector('.hl').setAttribute('stroke', '#22c55e');
        const z = sc.hazards[+g.dataset.i];
        if (!auto) found += 1;
        panel.className = 'wpanel ok';
        panel.innerHTML = '<b>' + z.label + ':</b> ' + z.why;
        upd();
        if (found === total) { panel.innerHTML += '<br><b>All ' + total + ' found. Sharp eyes!</b>'; DT.store.drill('hazard-' + keys[k], true); }
      }
      pic.querySelectorAll('.hot').forEach(function (g) {
        g.addEventListener('click', function (e) { e.stopPropagation(); mark(g); });
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mark(g); } });
      });
      pic.querySelector('.bg').addEventListener('click', function () { misses += 1; panel.className = 'wpanel'; panel.textContent = 'Nothing dangerous there. Keep scanning.'; upd(); });
      panel.className = 'wpanel'; panel.textContent = 'Click on the picture.';
      upd();
    }
    if (keys.length > 1) tabs.select(0); else draw();
  });

  // ---------- Stopping distance lab ----------
  DT.widget('stoppingDistance', function (el) {
    head(el, 'Stopping-distance lab', 'Total stopping distance = <b style="color:#ea580c">perception & reaction distance</b> + <b style="color:#dc2626">braking distance</b>. Change the speed, road and your reaction time.');
    const sp = h('input', { type: 'range', min: 15, max: 80, step: 5, value: 55, 'aria-label': 'Speed in mph' });
    const rt = h('input', { type: 'range', min: 0.75, max: 4, step: 0.25, value: 2.5, 'aria-label': 'Reaction time in seconds' });
    const so = h('output'), ro = h('output');
    let surf = { k: 1, label: 'Dry' };
    const pic = h('div');
    const nums = h('div.bignum');
    const note = h('div.wpanel');
    const surfaces = [{ label: 'Dry pavement', k: 1 }, { label: 'Wet', k: 2 }, { label: 'Packed snow', k: 3 }, { label: 'Ice', k: 5.3 }];
    function braking(v, k) { return 0.0556 * v * v * k; }
    function upd() {
      const v = +sp.value, r = +rt.value;
      so.textContent = v + ' mph'; ro.textContent = r + ' s';
      const react = v * 1.467 * r, brake = braking(v, surf.k), total = react + brake;
      const maxFt = Math.max(500, Math.ceil(total / 100) * 100);
      const W = 640, x0 = 40, sc = (W - 70) / maxFt;
      let svg = '<svg class="scene" viewBox="0 0 ' + W + ' 150" role="img" aria-label="Stopping distance ' + Math.round(total) + ' feet"><rect width="' + W + '" height="150" fill="var(--road)"/>' +
        '<path d="M0 30 H' + W + ' M0 120 H' + W + '" stroke="#f8fafc" stroke-width="2"/>';
      for (let f = 0; f <= maxFt; f += 100) svg += '<path d="M' + (x0 + f * sc) + ' 120 V128" stroke="#cbd5e1"/><text x="' + (x0 + f * sc) + '" y="142" text-anchor="middle" font-size="11" fill="#cbd5e1" font-family="Arial">' + f + ' ft</text>';
      svg += '<rect x="' + x0 + '" y="62" width="' + react * sc + '" height="26" fill="#ea580c"/><rect x="' + (x0 + react * sc) + '" y="62" width="' + brake * sc + '" height="26" fill="#dc2626"/>' +
        A.car(x0 - 4, 75, 90, C.you) + A.person(x0 + total * sc + 22, 75, '#facc15') +
        '<text x="' + (x0 + react * sc / 2) + '" y="56" text-anchor="middle" font-size="12" fill="#fed7aa" font-family="Arial" font-weight="700">reaction ' + Math.round(react) + ' ft</text>' +
        '<text x="' + (x0 + react * sc + brake * sc / 2) + '" y="106" text-anchor="middle" font-size="12" fill="#fecaca" font-family="Arial" font-weight="700">braking ' + Math.round(brake) + ' ft</text>' +
        '<path d="M' + (x0 + 300 * sc) + ' 34 V116" stroke="#86efac" stroke-dasharray="4 4"/><text x="' + (x0 + 300 * sc + 4) + '" y="46" font-size="11" fill="#86efac" font-family="Arial">football field (300 ft)</text></svg>';
      pic.innerHTML = svg;
      nums.innerHTML = '<div><b>' + Math.round(react) + ' ft</b><span>reaction distance</span></div><div><b>' + Math.round(brake) + ' ft</b><span>braking distance</span></div><div><b>' + Math.round(total) + ' ft</b><span>total to stop</span></div><div><b>' + (total / (v * 1.467)).toFixed(1) + ' s</b><span>approx. time to stop</span></div>';
      const b2 = braking(v * 2, surf.k);
      note.innerHTML = '<b>Double the speed, four times the braking distance.</b> At ' + v + ' mph on ' + surf.label.toLowerCase() + ', braking takes about ' + Math.round(brake) + ' ft; at ' + (v * 2) + ' mph it would take about ' + Math.round(b2) + ' ft (' + (b2 / brake).toFixed(0) + '×). The Nevada handbook uses a 2.5-second reaction time; real reaction time gets longer when you\'re tired, distracted or impaired.';
    }
    sp.addEventListener('input', upd); rt.addEventListener('input', upd);
    el.appendChild(seg(surfaces, function (s) { surf = s; if (pic.parentNode) upd(); }, 0));
    el.appendChild(pic);
    el.appendChild(h('div.slider-row', h('label', { text: 'Speed' }), sp, so));
    el.appendChild(h('div.slider-row', h('label', { text: 'Reaction time' }), rt, ro));
    el.appendChild(nums);
    el.appendChild(note);
    upd();
  });

  // ---------- Following distance simulator ----------
  DT.widget('followDistance', function (el) {
    head(el, 'The following-distance test', 'Choose a gap. Watch the count as both cars pass the sign. Then hit <b>Sudden stop!</b> to see if you can stop in time (your reaction time: 1.5 s).');
    const W = 680, H = 150, v = 70; // px per second
    let gap = 2, raf = null;
    const pic = h('div');
    const panel = h('div.wpanel', { text: 'Pick a gap and press Run.' });
    function frame(state) {
      const leadX = 560, youX = leadX - 40 - gap * v; // car centers; car length ~40
      let s = '<svg class="scene" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Following distance animation"><rect width="' + W + '" height="' + H + '" fill="var(--grass)"/><rect y="40" width="' + W + '" height="70" fill="var(--road)"/>';
      const off = (state.scroll || 0) % 60;
      for (let x = -off; x < W; x += 60) s += '<rect x="' + x + '" y="36" width="30" height="3" fill="#f8fafc"/>';
      if (state.postX != null) s += '<rect x="' + state.postX + '" y="12" width="5" height="34" fill="#475569"/><rect x="' + (state.postX - 10) + '" y="4" width="25" height="16" rx="3" fill="#16a34a"/>';
      s += A.car(state.leadX != null ? state.leadX : leadX, 78, 90, '#64748b', null, { brake: state.braking }) + A.car(state.youX != null ? state.youX : youX, 78, 90, C.you, null, { brake: state.youBrake });
      if (state.label) s += '<text x="' + W / 2 + '" y="134" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" font-family="Arial">' + state.label + '</text>';
      if (state.crash) s += '<g transform="translate(' + (state.youX + 22) + ' 78)"><path d="M0 -26 L6 -8 L22 -12 L10 2 L20 16 L2 10 L-4 26 L-6 8 L-22 12 L-10 -2 Z" fill="#facc15" stroke="#dc2626" stroke-width="3"/></g>';
      pic.innerHTML = s + '</svg>';
    }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = null; }
    function run() {
      stop();
      const leadX = 560, youX = leadX - 40 - gap * v;
      const leadRear = leadX - 20, youFront = youX + 20;
      let t0 = null, postX = W + 20;
      const passLead = null;
      void passLead;
      let tStart = null;
      function step(ts) {
        if (!t0) t0 = ts;
        const dt = (ts - t0) / 1000;
        postX = W + 20 - dt * v;
        let label = '';
        if (postX <= leadRear) { if (tStart == null) tStart = dt; label = 'One-thousand-' + ['one', 'two', 'three', 'four', 'five', 'six'][Math.min(5, Math.floor(dt - tStart))] + '…  ' + (dt - tStart).toFixed(1) + ' s'; }
        if (postX <= youFront) { frame({ postX: postX, scroll: dt * v, label: 'Your gap: ' + (dt - tStart).toFixed(1) + ' seconds' }); panel.innerHTML = gap >= 3 ? '<b>Good cushion.</b> Nevada\'s handbook calls 2 seconds the <i>minimum</i>; most instructors recommend 3–4 seconds, and more at night, in bad weather or behind trucks and motorcycles.' : gap === 2 ? '<b>2 seconds is the minimum</b> at 40 mph or less in good conditions. Add more at highway speeds or when it\'s slippery.' : '<b>Too close.</b> One second leaves almost no time to react. Back off!'; raf = null; return; }
        frame({ postX: postX, scroll: dt * v, label: label });
        raf = requestAnimationFrame(step);
      }
      raf = requestAnimationFrame(step);
    }
    function brakeTest() {
      stop();
      const leadX0 = 560, youX0 = leadX0 - 40 - gap * v, decel = 140; // px/s^2
      const react = 1.5;
      let t0 = null;
      function pos(t, start, delay) {
        if (t < delay) return { x: start + v * t, moving: true };
        const tb = t - delay, tStop = v / decel;
        if (tb >= tStop) return { x: start + v * delay + v * v / (2 * decel), moving: false };
        return { x: start + v * delay + v * tb - 0.5 * decel * tb * tb, moving: true };
      }
      // Keep the scene centered: subtract the lead car's travel.
      function step(ts) {
        if (!t0) t0 = ts;
        const t = (ts - t0) / 1000;
        const L = pos(t, leadX0, 0), Y = pos(t, youX0, react);
        const shift = L.x - leadX0;
        const crash = Y.x + 40 >= L.x;
        if (crash) {
          frame({ leadX: L.x - shift, youX: L.x - 40 - shift, braking: true, youBrake: true, crash: true, label: 'CRASH!' });
          panel.className = 'wpanel no';
          panel.innerHTML = '<b>Rear-end crash.</b> With a ' + gap + '-second gap, your ' + react + '-second reaction used up all your space. Rear-end crashes are the most common crash type in Nevada.';
          raf = null; return;
        }
        frame({ leadX: L.x - shift, youX: Y.x - shift, braking: true, youBrake: t >= react, label: t < react ? 'Reacting… ' + t.toFixed(1) + ' s' : 'Braking' });
        if (!L.moving && !Y.moving) {
          const room = Math.round(((L.x - 40 - Y.x) / v) * 88);
          panel.className = 'wpanel ok';
          panel.innerHTML = '<b>Stopped in time</b>, with about ' + room + ' feet to spare (at 60 mph scale). Bigger gaps also give you time to steer around trouble.';
          raf = null; return;
        }
        raf = requestAnimationFrame(step);
      }
      panel.className = 'wpanel'; panel.textContent = 'The car ahead slams on its brakes!';
      raf = requestAnimationFrame(step);
    }
    el.appendChild(seg(['1 second', '2 seconds', '3 seconds', '4 seconds'], function (_, i) { gap = i + 1; stop(); panel.className = 'wpanel'; panel.textContent = 'Press Run to count your gap, or Sudden stop!'; frame({ postX: null }); }, 1));
    el.appendChild(pic);
    el.appendChild(h('div.row', { style: { marginTop: '10px' } }, h('button.btn', { type: 'button', text: '▶ Run (count the gap)', onclick: run }), h('button.btn.warn', { type: 'button', text: '⚠ Sudden stop!', onclick: brakeTest })));
    el.appendChild(panel);
    DT.onLeave && DT.onLeave(stop);
  });

  // ---------- Roundabout guide ----------
  DT.widget('roundabout', function (el) {
    head(el, 'Driving a roundabout', 'Pick where you want to go to see the correct lane and path. Traffic always circles <b>counterclockwise</b>.');
    const moves = [
      { label: 'Turn right', lane: 'right', d: 'M232 395 V318 Q236 240 312 232 H395', text: 'Use the <b>right lane</b>. Yield to circulating traffic, enter, and exit at the first street. Signal right as you exit.' },
      { label: 'Go straight', lane: 'either', d: 'M232 395 V318 Q308 290 306 200 Q304 112 232 84 V5', text: 'Use <b>either lane</b> (unless signs say otherwise). Stay in your lane through the circle and signal right before you exit.' },
      { label: 'Turn left', lane: 'left', d: 'M212 395 V318 Q284 296 284 200 Q284 116 200 116 Q132 118 108 178 H5', text: 'Use the <b>left lane</b>. Circle three-quarters of the way around in the inside lane, then signal right and exit.' },
      { label: 'U-turn', lane: 'left', d: 'M212 395 V318 Q284 296 284 200 Q284 116 200 116 Q116 116 116 200 Q116 270 170 300 V395', text: 'Use the <b>left lane</b> and go all the way around. Large trucks may use the raised apron around the center island; cars should not.' }
    ];
    const pic = h('div', { style: { maxWidth: '420px', margin: '0 auto' } });
    const panel = h('div.wpanel');
    const circ = '<g><animateMotion dur="9s" repeatCount="indefinite" rotate="auto" path="M200,305 A105,105 0 1,0 200,95 A105,105 0 1,0 200,305"/><g transform="rotate(90)">' + A.car(0, 0, 0, '#f59e0b') + '</g></g>' +
      '<g><animateMotion dur="9s" begin="-4.5s" repeatCount="indefinite" rotate="auto" path="M200,305 A105,105 0 1,0 200,95 A105,105 0 1,0 200,305"/><g transform="rotate(90)">' + A.car(0, 0, 0, '#64748b') + '</g></g>';
    el.appendChild(seg(moves, function (m) {
      pic.innerHTML = roundaboutBase(circ + A.arrowPath(m.d, '#2563eb', { w: 5 }) + A.car(m.lane === 'right' || m.lane === 'either' ? 232 : 212, 370, 0, C.you));
      panel.innerHTML = '<b>' + m.label + ':</b> ' + m.text + ' Pedestrians cross only at the crosswalks on each street, never to the center island.';
    }, 0));
    el.appendChild(pic);
    el.appendChild(panel);
  });

  // ---------- Mirror and blind-spot simulator ----------
  DT.widget('mirrors', function (el) {
    head(el, 'Mirrors & blind spots', 'Slide the red car forward along the next lane. Watch which mirror can see it, and where it disappears.');
    let wide = false;
    const r = h('input', { type: 'range', min: 0, max: 100, value: 10, 'aria-label': 'Position of the other car' });
    const pic = h('div', { style: { maxWidth: '520px', margin: '0 auto' } });
    const panel = h('div.wpanel');
    function upd() {
      const p = +r.value;
      const y = 380 - p * 3.4; // other car y (top-down, moving up)
      const you = 200;
      const rel = y - you; // positive = behind you
      // side mirror (left) coverage, relative distance behind
      const sideMin = wide ? 12 : 55, sideMax = wide ? 150 : 175;
      let where;
      if (rel > 180) where = 'rear';
      else if (rel >= sideMin && rel <= sideMax) where = 'side';
      else if (rel > -30 && rel < sideMin) where = 'blind';
      else if (rel <= -30) where = 'ahead';
      else where = 'rear';
      const wedgeSide = wide ? 'M170 196 L96 240 L96 360 Z' : 'M170 196 L118 250 L148 380 Z';
      let s = '<svg class="scene" viewBox="0 0 400 400" role="img" aria-label="Mirror coverage diagram"><rect width="400" height="400" fill="var(--road)"/><path d="M80 0 V400 M320 0 V400" stroke="#f8fafc" stroke-width="3"/><path d="M160 0 V400 M240 0 V400" stroke="#f8fafc" stroke-width="3" stroke-dasharray="20 16"/>' +
        '<path d="' + wedgeSide + '" fill="#38bdf8" opacity=".25"/><path d="M' + (400 - 170) + ' 196 L' + (wide ? 304 : 282) + ' 250 L' + (wide ? 304 : 252) + ' 380 Z" fill="#38bdf8" opacity=".25"/>' +
        '<path d="M190 210 L170 400 H230 L210 210 Z" fill="#a78bfa" opacity=".25"/>' +
        '<path d="M88 ' + (you - 18) + ' H158 V' + (you + sideMin) + ' H88 Z" fill="#ef4444" opacity=".25"/><text x="122" y="' + (you + 6) + '" text-anchor="middle" font-size="11" fill="#fecaca" font-family="Arial" font-weight="700">BLIND</text>' +
        A.car(200, you, 0, C.you) + A.car(120, y, 0, '#dc2626') + '</svg>';
      pic.innerHTML = s;
      const msg = {
        rear: ['ok', 'Visible in your <b>rear-view mirror</b>.'],
        side: ['ok', 'Visible in your <b>left side mirror</b>.'],
        blind: ['no', '<b>Blind spot!</b> Neither mirror shows this car. Only a quick <b>look over your shoulder</b> will reveal it before you change lanes.'],
        ahead: ['ok', 'Now visible with your own eyes, through the side window and windshield.']
      }[where];
      panel.className = 'wpanel ' + msg[0];
      panel.innerHTML = msg[1];
    }
    el.appendChild(seg(['Typical mirror setting', 'Wide (blind-zone) setting'], function (_, i) { wide = i === 1; if (pic.innerHTML) upd(); }, 0));
    el.appendChild(pic);
    el.appendChild(h('div.slider-row', h('label', { text: 'Other car position' }), r, h('output', { text: '' })));
    el.appendChild(panel);
    el.appendChild(h('p.small.muted', { html: 'Wide setting: lean your head against the driver\'s window and set the left mirror so you just see the side of your car; lean to the center and do the same on the right. Mirrors then cover more of the next lanes. Even so, <b>always do a shoulder check</b> before changing lanes.' }));
    r.addEventListener('input', upd);
    upd();
  });

  // ---------- Maneuver stepper (parallel parking, 3-point turn, perpendicular parking) ----------
  const MANEUVERS = {
    parallel: {
      title: 'Parallel parking, step by step',
      base: '<rect width="560" height="300" fill="var(--road)"/><rect y="262" width="560" height="38" fill="var(--sidewalk)"/><rect y="258" width="560" height="5" fill="#94a3b8"/><path d="M0 130 H560" stroke="#facc15" stroke-width="2.5" stroke-dasharray="16 12"/>' +
        A.car(241, 235, 90, '#64748b') + A.car(330, 235, 90, '#64748b') + '<text x="241" y="214" text-anchor="middle" font-size="11" fill="#e2e8f0" font-family="Arial">car behind</text><text x="330" y="214" text-anchor="middle" font-size="11" fill="#e2e8f0" font-family="Arial">car ahead</text>',
      steps: [
        [330, 190, 90, 'Check traffic behind you and signal right. Stop beside the car ahead, about <b>2–3 feet</b> away, with your rear bumpers lined up. The space should be about 5 feet longer than your car.'],
        [326, 190, 90, 'Shift to reverse. Check your mirrors and <b>look over your right shoulder</b> for traffic, cyclists and pedestrians.'],
        [302, 201, 65, 'Back slowly, turning the steering wheel <b>all the way to the right</b>. The rear of your car swings toward the curb.'],
        [284, 217, 45, 'When the back of your front seat lines up with the other car\'s rear bumper, <b>straighten the wheels and turn smoothly to the left</b> as you keep backing slowly.'],
        [283, 234, 82, 'Keep backing, wheel to the left, until your front clears the car ahead. Stop before you touch the car behind.'],
        [286, 236, 90, 'Shift to drive and pull forward slowly to center the car. You should be within <b>18 inches</b> of the curb. Shift to park and set the parking brake.']
      ]
    },
    threepoint: {
      title: 'Three-point turn (turnabout)',
      base: '<rect width="560" height="300" fill="var(--grass)"/><rect y="100" width="560" height="15" fill="var(--sidewalk)"/><rect y="195" width="560" height="15" fill="var(--sidewalk)"/><rect y="115" width="560" height="80" fill="var(--road)"/><path d="M0 155 H560" stroke="#facc15" stroke-width="2.5" stroke-dasharray="16 12"/>',
      steps: [
        [200, 176, 90, 'Use this only on a quiet street when you can\'t go around the block or use a driveway. You need to see <b>200 feet in each direction</b>. Signal right and stop near the right edge.'],
        [292, 137, -20, 'Signal left. Check traffic both ways, turn the wheel <b>sharply left</b> and creep forward until you\'re close to the far curb. Stop before touching it.'],
        [322, 170, -70, 'Shift to reverse, turn the wheel <b>sharply right</b>, look behind you, and back slowly until you have room to drive forward.'],
        [222, 135, -90, 'Shift to drive, turn the wheel left, and pull forward into the correct lane. You\'re now heading the other way.']
      ]
    },
    perpendicular: {
      title: 'Parking in a lot (forward, 90°)',
      base: '<rect width="560" height="300" fill="var(--road)"/>' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<path d="M' + (120 + i * 60) + ' 170 V300" stroke="#f8fafc" stroke-width="3"/>'; }).join('') +
        A.car(150, 240, 180, '#64748b') + A.car(330, 240, 180, '#64748b') + A.car(390, 240, 180, '#a3a3a3') + '<text x="270" y="290" text-anchor="middle" font-size="12" fill="#e2e8f0" font-family="Arial">your space</text>',
      steps: [
        [80, 95, 90, 'Drive slowly down the aisle, staying 6–8 feet from the parked cars to give yourself room to turn. Signal.'],
        [205, 98, 90, 'When your <b>side mirror passes the first line</b> of your space (or your front bumper reaches the center of the space before it), turn the wheel sharply.'],
        [258, 160, 145, 'Creep forward, checking both front corners so you don\'t clip the cars beside you.'],
        [270, 238, 180, 'Straighten the wheels as you enter, center the car in the space, and stop before the end of the space. Shift to park.']
      ]
    }
  };
  DT.widget('maneuver', function (el, key) {
    const m = MANEUVERS[key];
    if (!m) return;
    head(el, m.title, 'Use the buttons to step through. Your car is blue.');
    let i = 0;
    const svg = '<svg class="scene" viewBox="0 0 560 300" role="img" aria-label="' + m.title + '">' + m.base + '<g class="trail"></g><g class="me" style="transition: transform .9s ease-in-out">' + A.car(0, 0, 0, C.you) + '</g></svg>';
    const pic = h('div', { html: svg });
    const panel = h('div.wpanel');
    const prev = h('button.btn.ghost.small', { type: 'button', text: '← Back' });
    const next = h('button.btn.small', { type: 'button', text: 'Next step →' });
    const counter = h('span.small.muted');
    function show() {
      const s = m.steps[i];
      pic.querySelector('.me').style.transform = 'translate(' + s[0] + 'px,' + s[1] + 'px) rotate(' + s[2] + 'deg)';
      let trail = '';
      for (let k = 0; k < i; k++) trail += '<g opacity=".22">' + A.car(m.steps[k][0], m.steps[k][1], m.steps[k][2], C.you) + '</g>';
      pic.querySelector('.trail').innerHTML = trail;
      panel.innerHTML = '<b>Step ' + (i + 1) + ':</b> ' + s[3];
      counter.textContent = 'Step ' + (i + 1) + ' of ' + m.steps.length;
      prev.disabled = i === 0;
      next.textContent = i === m.steps.length - 1 ? 'Start over' : 'Next step →';
    }
    prev.addEventListener('click', function () { i = Math.max(0, i - 1); show(); });
    next.addEventListener('click', function () { i = i === m.steps.length - 1 ? 0 : i + 1; show(); });
    el.appendChild(pic);
    el.appendChild(h('div.row', { style: { marginTop: '10px' } }, prev, next, counter));
    el.appendChild(panel);
    show();
  });

  // ---------- Skid recovery ----------
  DT.widget('skid', function (el) {
    head(el, 'Skid recovery challenge', 'Your rear wheels lose grip on an icy curve and the back of the car slides to the right. What do you do?');
    const choices = [
      { label: 'Slam on the brakes', ok: false, path: [[60, 220, 75], [150, 175, 100], [230, 150, 160], [300, 140, 250], [350, 150, 320]], text: 'Hard braking locks the wheels (or overwhelms the grip you have left), and the car spins. <b>Ease off instead.</b>' },
      { label: 'Steer hard to the left', ok: false, path: [[60, 220, 75], [150, 175, 100], [230, 140, 40], [300, 150, 130], [360, 175, 200]], text: 'Overcorrecting makes the car fishtail the other way, often into a worse slide. <b>Smooth, small steering corrections</b> are the key.' },
      { label: 'Ease off the gas, look and steer where you want to go', ok: true, path: [[60, 220, 75], [150, 175, 100], [230, 145, 80], [320, 120, 72], [420, 100, 70]], text: '<b>Correct.</b> Take your foot off the gas, look where you want to go, and steer smoothly that way. Be ready to straighten the wheel as the car recovers. If you must brake and have ABS, press firmly and hold.' },
      { label: 'Accelerate hard', ok: false, path: [[60, 220, 75], [150, 175, 105], [220, 160, 170], [270, 170, 260], [320, 190, 330]], text: 'Hard acceleration spins the drive wheels and breaks traction even more.' }
    ];
    const svg0 = '<svg class="scene" viewBox="0 0 480 280" role="img" aria-label="Car skidding on an icy curve"><rect width="480" height="280" fill="#e0f2fe"/><path d="M0 300 Q160 170 480 90" stroke="#94a3b8" stroke-width="90" fill="none"/><path d="M0 300 Q160 170 480 90" stroke="#f8fafc" stroke-width="2" stroke-dasharray="14 12" fill="none"/>' +
      '<g class="skidcar">' + A.car(0, 0, 0, C.you) + '</g></svg>';
    const pic = h('div', { html: svg0 });
    const panel = h('div.wpanel', { text: 'Choose a response.' });
    let raf;
    function play(c) {
      cancelAnimationFrame(raf);
      const g = pic.querySelector('.skidcar');
      const P = c.path, dur = 2200;
      let t0 = null;
      function step(ts) {
        if (!t0) t0 = ts;
        const t = Math.min(1, (ts - t0) / dur) * (P.length - 1);
        const k = Math.min(P.length - 2, Math.floor(t)), f = t - k;
        const a = P[k], b = P[k + 1];
        g.setAttribute('transform', 'translate(' + (a[0] + (b[0] - a[0]) * f) + ' ' + (a[1] + (b[1] - a[1]) * f) + ') rotate(' + (a[2] + (b[2] - a[2]) * f) + ')');
        if (t < P.length - 1) raf = requestAnimationFrame(step);
        else { panel.className = 'wpanel ' + (c.ok ? 'ok' : 'no'); panel.innerHTML = c.text; }
      }
      panel.className = 'wpanel'; panel.textContent = '…';
      raf = requestAnimationFrame(step);
    }
    pic.querySelector('.skidcar').setAttribute('transform', 'translate(60 220) rotate(75)');
    const btns = h('div.grid.g2', { style: { gap: '8px', marginTop: '10px' } });
    choices.forEach(function (c) { btns.appendChild(h('button.choice', { type: 'button', text: c.label, onclick: function () { play(c); } })); });
    el.appendChild(pic); el.appendChild(btns); el.appendChild(panel);
  });

  // ---------- SIPDE / IPDE process ----------
  DT.widget('sipde', function (el) {
    head(el, 'The SIPDE process', 'Good drivers run this loop constantly. Step through a real example: a ball bounces into the street ahead.');
    const steps = [
      ['Search', '#2563eb', 'Scan 12–15 seconds ahead, to the sides and in your mirrors. <i>You notice something red moving between parked cars a block ahead.</i>'],
      ['Identify', '#7c3aed', 'Pick out what matters. <i>It\'s a ball, and where there\'s a ball, there may be a child chasing it.</i>'],
      ['Predict', '#db2777', 'Ask "what could happen?" <i>A child could run into the street right in front of you.</i>'],
      ['Decide', '#ea580c', 'Choose a plan: change speed, change position, or communicate. <i>Cover the brake, slow down, check your mirror, and move left in your lane if it\'s clear.</i>'],
      ['Execute', '#16a34a', 'Carry out the plan smoothly, then start searching again. <i>You slow to 15 mph. A child darts out; you stop easily.</i>']
    ];
    let i = 0;
    const pic = h('div', { style: { maxWidth: '420px', margin: '0 auto' } });
    const panel = h('div.wpanel');
    function draw() {
      let s = '<svg viewBox="0 0 400 260" role="img" aria-label="SIPDE cycle">';
      steps.forEach(function (st, k) {
        const ang = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
        const x = 200 + 150 * Math.cos(ang), y = 130 + 95 * Math.sin(ang);
        s += '<g style="cursor:pointer" data-k="' + k + '"><circle cx="' + x + '" cy="' + y + '" r="' + (k === i ? 36 : 30) + '" fill="' + st[1] + '" opacity="' + (k === i ? 1 : 0.45) + '"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="Arial">' + st[0] + '</text></g>';
      });
      s += '<text x="200" y="128" text-anchor="middle" font-size="26" font-weight="900" fill="currentColor" font-family="Arial">SIPDE</text><text x="200" y="150" text-anchor="middle" font-size="12" fill="currentColor" opacity=".7" font-family="Arial">repeat, every few seconds</text></svg>';
      pic.innerHTML = s;
      pic.querySelectorAll('[data-k]').forEach(function (g) { g.addEventListener('click', function () { i = +g.dataset.k; draw(); }); });
      panel.innerHTML = '<b style="color:' + steps[i][1] + '">' + (i + 1) + '. ' + steps[i][0] + ':</b> ' + steps[i][2];
    }
    el.appendChild(pic);
    el.appendChild(panel);
    el.appendChild(h('div.row', { style: { marginTop: '8px' } }, h('button.btn.small', { type: 'button', text: 'Next step →', onclick: function () { i = (i + 1) % 5; draw(); } })));
    draw();
  });

  // ---------- Hand position on the wheel ----------
  DT.widget('handPosition', function (el) {
    head(el, 'Where do your hands go?', 'Pick a hand position to see why it matters.');
    const opts = [
      { label: '9 and 3', l: 180, r: 0, ok: true, text: '<b>Recommended.</b> Balanced control, and your arms stay out of the airbag\'s path. Keep a slight bend in your elbows.' },
      { label: '8 and 4', l: 210, r: -30, ok: true, text: '<b>Also good.</b> A bit more relaxed for long drives, still clear of the airbag.' },
      { label: '10 and 2', l: 150, r: 30, ok: false, text: '<b>Old advice.</b> With modern airbags, hands high on the wheel can be thrown into your face when the bag deploys.' },
      { label: 'One hand at 12', l: null, r: 90, ok: false, text: '<b>Unsafe.</b> Poor control in an emergency, and an airbag would smash your arm into your face.' }
    ];
    const pic = h('div', { style: { width: '200px', margin: '0 auto' } });
    const panel = h('div.wpanel');
    el.appendChild(seg(opts, function (o) {
      function hand(deg) { const a = (deg * Math.PI) / 180; return '<circle cx="' + (100 + 78 * Math.cos(a)) + '" cy="' + (100 - 78 * Math.sin(a)) + '" r="13" fill="#fcd9b6" stroke="#7c4a2d" stroke-width="2"/>'; }
      pic.innerHTML = '<svg viewBox="0 0 200 200" width="200" role="img" aria-label="Hands at ' + o.label + '"><circle cx="100" cy="100" r="78" fill="none" stroke="#334155" stroke-width="14"/><circle cx="100" cy="100" r="22" fill="#334155"/><path d="M22 100 H78 M122 100 H178 M100 122 V178" stroke="#334155" stroke-width="10"/>' +
        (o.l != null ? hand(o.l) : '') + hand(o.r) + '</svg>';
      panel.className = 'wpanel ' + (o.ok ? 'ok' : 'no');
      panel.innerHTML = o.text;
    }, 0));
    el.appendChild(pic);
    el.appendChild(panel);
  });

  DT.widget('desertTemp', function (el) {
    head(el, 'How hot does a parked car get?', 'Outside temperature vs. inside a closed car in the sun. Slide the time.');
    const r = h('input', { type: 'range', min: 0, max: 60, step: 5, value: 0, 'aria-label': 'Minutes parked' });
    const out = h('output');
    const panel = h('div.wpanel');
    const outside = 105;
    function upd() {
      const m = +r.value;
      // Typical rise: about 19°F in 10 min, 29°F in 20 min, 34 in 30, 43 in 60 (approximate published studies)
      const rise = m === 0 ? 0 : m <= 10 ? 1.9 * m : m <= 20 ? 19 + (m - 10) : m <= 30 ? 29 + (m - 20) * 0.5 : 34 + (m - 30) * 0.3;
      const inside = Math.round(outside + rise);
      out.textContent = m + ' min';
      panel.className = 'wpanel ' + (m ? 'no' : '');
      panel.innerHTML = '<div class="bignum"><div><b>' + outside + '°F</b><span>outside (Las Vegas summer)</span></div><div><b>' + inside + '°F</b><span>inside the car after ' + m + ' min</span></div></div>' +
        'Never leave a child or pet in a parked car. Nevada law forbids leaving a child 7 or younger unattended when conditions are risky (unless supervised by someone at least 12), and leaving a dog or cat in a car in extreme heat or cold.';
    }
    r.addEventListener('input', upd);
    el.appendChild(h('div.slider-row', h('label', { text: 'Time parked' }), r, out));
    el.appendChild(panel);
    upd();
  });
})();

/* Interactive widgets, part 1: signs, signals, markings, parking, sharing the road, records.
   Lessons embed them with {{widget:name}} or {{widget:name:arg}}. */
(function () {
  'use strict';
  const DT = window.DT;
  const h = DT.h;
  const A = DT.art;

  function head(el, title, help) {
    el.appendChild(h('div.wtitle', { text: title }));
    if (help) el.appendChild(h('div.whelp', { html: help }));
  }
  function seg(options, onPick, start) {
    const box = h('div.seg', { role: 'group' });
    const btns = options.map(function (o, i) {
      const b = h('button', { type: 'button', text: o.label || o, 'aria-pressed': 'false' });
      b.addEventListener('click', function () { select(i); });
      box.appendChild(b);
      return b;
    });
    function select(i) {
      btns.forEach(function (b, k) { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', String(k === i)); });
      onPick(options[i], i);
    }
    if (start != null) select(start);
    box.select = select;
    return box;
  }
  DT.wseg = seg;
  DT.whead = head;
  function inner(svg) { return svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''); }

  // ---------- Sign gallery with category filter and flip cards ----------
  DT.widget('signGallery', function (el, arg) {
    head(el, 'Sign gallery', 'Tap a sign to flip it and read what it means.');
    const cats = ['All'].concat(DT.signs.list.map(function (s) { return s.cat; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
    const grid = h('div.flip-grid', { style: { marginTop: '12px' } });
    function draw(cat) {
      grid.innerHTML = '';
      DT.signs.list.filter(function (s) { return (arg ? arg.split(',').indexOf(s.cat) >= 0 : true) && (cat === 'All' || s.cat === cat); }).forEach(function (s) {
        const sample = s.id === 'speed' ? 'speed-45' : s.id === 'advisory' ? 'advisory-30' : s.id;
        const card = h('button.flip', { type: 'button', 'aria-label': s.name + ': flip for meaning' },
          h('div.inner', h('div.face', { html: DT.signs.svg(sample, 104) + '<b>' + s.name + '</b>' }), h('div.face.back', { html: '<b>' + s.name + '</b><span class="small muted">' + s.cat + '</span>' + s.means })));
        card.addEventListener('click', function () { card.classList.toggle('on'); });
        grid.appendChild(card);
      });
    }
    if (!arg) el.appendChild(seg(cats, function (c) { draw(c); }, 0));
    else draw('All');
    el.appendChild(grid);
  });

  // ---------- Shapes and colors explorer ----------
  DT.widget('signShapes', function (el) {
    head(el, 'Shape & color decoder', 'Before you can read a sign, its <b>shape</b> and <b>color</b> already tell you a lot. Pick one to see what it means.');
    const shapes = [
      { label: 'Octagon', id: 'stop', text: '<b>8 sides = STOP.</b> Only stop signs use this shape, so you can recognize one from behind or covered in snow.' },
      { label: 'Inverted triangle', id: 'yield', text: '<b>Point-down triangle = YIELD.</b> Slow down and give the right-of-way.' },
      { label: 'Diamond', id: 'warning-ex', text: '<b>Diamond = warning.</b> A hazard or change in the road ahead.' },
      { label: 'Pentagon', id: 'school', text: '<b>5 sides = school zone or school crossing.</b>' },
      { label: 'Circle', id: 'rr-advance', text: '<b>Round = railroad crossing ahead.</b> It is the advance warning before the tracks.' },
      { label: 'Crossbuck (X)', id: 'crossbuck', text: '<b>X-shape = the railroad crossing itself.</b> Yield to trains.' },
      { label: 'Pennant', id: 'no-passing', text: '<b>Sideways triangle = no passing zone.</b> Posted on the left side of the road.' },
      { label: 'Rectangle', id: 'speed-35', text: '<b>Vertical rectangle = regulatory</b> (laws you must obey). Horizontal rectangles often give directions or information.' },
      { label: 'Shield', id: 'interstate-80', text: '<b>Shield = route marker</b> for Interstate, U.S. and state highways.' }
    ];
    const colors = [
      ['Red', '#c8102e', 'Stop, no, or do not (STOP, YIELD, DO NOT ENTER, WRONG WAY).', 'stop'],
      ['Yellow', '#ffc72c', 'General warning.', 'curve-right'],
      ['Yellow-green', '#c5e000', 'School, pedestrian and bicycle warnings.', 'school'],
      ['White', '#ffffff', 'Regulatory: a law, rule or requirement.', 'speed-55'],
      ['Orange', '#f47b20', 'Road construction and maintenance warnings.', 'road-work'],
      ['Green', '#00704a', 'Direction and guidance (exits, distances).', 'exit'],
      ['Blue', '#1f4e9c', 'Motorist services: gas, food, lodging, hospitals.', 'hospital'],
      ['Brown', '#6b3e1e', 'Recreation and scenic areas.', 'camping']
    ];
    const pic = h('div', { style: { width: '130px', flex: 'none' } });
    const txt = h('div', { style: { flex: 1 } });
    const panel = h('div.wpanel.row', pic, txt);
    el.appendChild(h('b', { text: 'Shapes' }));
    el.appendChild(seg(shapes, function (s) { pic.innerHTML = DT.signs.svg(s.id, 120); txt.innerHTML = s.text; }, 0));
    el.appendChild(h('b', { text: 'Colors', style: { display: 'block', marginTop: '12px' } }));
    const sw = h('div.row', { style: { marginTop: '6px' } });
    colors.forEach(function (c) {
      const b = h('button', { type: 'button', title: c[0], 'aria-label': c[0], style: { width: '44px', height: '44px', borderRadius: '10px', border: '2px solid var(--line)', background: c[1], cursor: 'pointer' } });
      b.addEventListener('click', function () { pic.innerHTML = DT.signs.svg(c[3], 120); txt.innerHTML = '<b>' + c[0] + ':</b> ' + c[2]; });
      sw.appendChild(b);
    });
    el.appendChild(sw);
    el.appendChild(panel);
  });

  // ---------- Traffic signal simulator ----------
  DT.widget('signalSim', function (el) {
    head(el, 'Traffic signal simulator', 'Choose a signal to see it lit and learn exactly what Nevada law requires.');
    const states = [
      { label: 'Solid red', lamp: 'red', text: '<b>Stop</b> before the stop line or crosswalk and stay stopped. Unless a sign forbids it, you may <b>turn right after a full stop</b> once pedestrians and traffic are clear.' },
      { label: 'Solid yellow', lamp: 'yellow', text: '<b>The light is about to turn red.</b> Stop if you have not entered the intersection and can stop safely. If you are already in it, continue through. Never speed up to "beat the light."' },
      { label: 'Solid green', lamp: 'green', text: '<b>Go if the way is clear.</b> You may go straight or turn unless a sign forbids it, but you must still yield to pedestrians and vehicles already in the intersection. Left turns yield to oncoming traffic.' },
      { label: 'Flashing red', lamp: 'red', flash: true, text: '<b>Same as a stop sign.</b> Come to a full stop, then go when it is safe and your turn.' },
      { label: 'Flashing yellow', lamp: 'yellow', flash: true, text: '<b>Proceed with caution.</b> Slow down and watch for cross traffic and pedestrians.' },
      { label: 'Green arrow', lamp: 'green', arrow: true, text: '<b>Protected turn.</b> You may turn in the direction of the arrow; oncoming traffic is stopped. Still yield to pedestrians and anyone already in the intersection.' },
      { label: 'Yellow arrow', lamp: 'yellow', arrow: true, text: '<b>The protected turn is ending.</b> Stop if you can do so safely; otherwise complete the turn.' },
      { label: 'Flashing yellow arrow', lamp: 'yellow', arrow: true, flash: true, text: '<b>Turns are allowed but NOT protected.</b> Yield to oncoming traffic and pedestrians, then turn when there is a safe gap.' },
      { label: 'Red arrow', lamp: 'red', arrow: true, text: '<b>You may not make the movement shown by the arrow.</b> Wait for a green arrow or green light.' },
      { label: 'Signal is dark (out)', lamp: 'off', text: '<b>Treat it like an all-way stop.</b> Come to a full stop, yield to pedestrians and vehicles already stopped or in the intersection, then proceed with caution.' }
    ];
    const lightBox = h('div', { style: { width: '120px', flex: 'none' } });
    const txt = h('div', { style: { flex: 1, minWidth: '220px' } });
    function draw(s) {
      const col = { red: '#ef4444', yellow: '#facc15', green: '#22c55e' };
      let svg = '<svg viewBox="0 0 100 250" width="100" role="img" aria-label="' + s.label + ' signal"><rect x="20" y="5" width="60" height="240" rx="12" fill="#1f2937" stroke="#64748b" stroke-width="2"/>';
      ['red', 'yellow', 'green'].forEach(function (c, i) {
        const on = s.lamp === c;
        const cy = 50 + i * 75;
        svg += '<circle cx="50" cy="' + cy + '" r="27" fill="' + (on ? (s.arrow ? '#111827' : col[c]) : '#374151') + '"' + (on && s.flash ? ' class="blink"' : '') + '/>';
        if (on && s.arrow) svg += '<path d="M66 ' + cy + ' H40 M48 ' + (cy - 10) + ' L36 ' + cy + ' L48 ' + (cy + 10) + '" stroke="' + col[c] + '" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (s.flash ? ' class="blink"' : '') + '/>';
        if (on && !s.arrow) svg += '<circle cx="42" cy="' + (cy - 9) + '" r="7" fill="#fff" opacity=".35"' + (s.flash ? ' class="blink"' : '') + '/>';
      });
      lightBox.innerHTML = svg + '</svg>';
      txt.innerHTML = '<h4 style="margin:0 0 6px">' + s.label + '</h4>' + s.text;
    }
    el.appendChild(seg(states, draw, 0));
    el.appendChild(h('div.wpanel.row', { style: { alignItems: 'flex-start' } }, lightBox, txt));
  });

  DT.widget('pedSignal', function (el) {
    head(el, 'Pedestrian signals', 'What a person on foot sees, and what it means for you as a driver.');
    const states = [
      { label: 'WALK (walking person)', draw: '<path d="M50 30 a8 8 0 1 0 .1 0 M48 44 L44 70 L34 92 M44 70 L56 88 M46 50 L34 62 M48 50 L62 60" stroke="#f8fafc" stroke-width="7" fill="none" stroke-linecap="round"/>', text: 'Pedestrians may cross. <b>Drivers must yield</b> to them, including when turning.' },
      { label: 'Flashing hand + countdown', flash: true, count: true, draw: '<path d="M36 90 V54 Q36 48 42 48 V34 Q42 28 48 30 V46 V26 Q48 20 54 22 V46 V28 Q54 22 60 24 V50 V38 Q60 32 66 34 V70 Q66 90 50 90 Z" fill="#f97316"/>', text: 'Pedestrians may start crossing only if they can <b>finish before the countdown hits zero</b>. Anyone already crossing should keep going.' },
      { label: 'Flashing hand (no countdown)', flash: true, draw: '<path d="M36 90 V54 Q36 48 42 48 V34 Q42 28 48 30 V46 V26 Q48 20 54 22 V46 V28 Q54 22 60 24 V50 V38 Q60 32 66 34 V70 Q66 90 50 90 Z" fill="#f97316"/>', text: 'Do not start crossing. People already in the street should continue to a curb or safety zone.' },
      { label: 'Steady hand', draw: '<path d="M36 90 V54 Q36 48 42 48 V34 Q42 28 48 30 V46 V26 Q48 20 54 22 V46 V28 Q54 22 60 24 V50 V38 Q60 32 66 34 V70 Q66 90 50 90 Z" fill="#f97316"/>', text: 'Do not cross. Drivers: watch for anyone still finishing their crossing; they keep the right-of-way.' }
    ];
    const box = h('div', { style: { width: '120px' } });
    const txt = h('div', { style: { flex: 1 } });
    el.appendChild(seg(states, function (s) {
      box.innerHTML = '<svg viewBox="0 0 100 120" width="110" role="img" aria-label="' + s.label + '"><rect x="5" y="5" width="90" height="110" rx="10" fill="#111827"/><g' + (s.flash ? ' class="blink"' : '') + '>' + s.draw + '</g>' +
        (s.count ? '<text x="50" y="112" text-anchor="middle" font-size="16" font-family="Arial" font-weight="700" fill="#f97316">12</text>' : '') + '</svg>';
      txt.innerHTML = s.text;
    }, 0));
    el.appendChild(h('div.wpanel.row', box, txt));
  });

  // ---------- Lane marking explorer ----------
  DT.widget('laneLines', function (el) {
    head(el, 'Lane line explorer', 'Pick a marking. The blue car is you, driving up the page. Can you cross the line to pass or change lanes?');
    const items = [
      { label: 'Broken white', seps: ['edge', 'dash-white', 'edge'], dir: 'same', ok: true, text: 'Separates lanes going the <b>same direction</b>. You may change lanes or pass when it is safe. Stay inside your lane; do not straddle the line.' },
      { label: 'Solid white', seps: ['edge', 'solid-white', 'edge'], dir: 'same', ok: false, text: 'Same-direction lanes where <b>lane changes are discouraged or not allowed</b> (near intersections, ramps, tunnels). Solid white also marks the right edge of the road.' },
      { label: 'Double white', seps: ['edge', 'double-white', 'edge'], dir: 'same', ok: false, text: '<b>Do not cross.</b> Used to separate HOV (carpool) lanes; enter and exit them only where the line is broken.' },
      { label: 'Broken yellow', seps: ['edge', 'dash-yellow', 'edge'], dir: 'opp', ok: true, text: 'Separates traffic going in <b>opposite directions</b>. You may pass on the left when the way ahead is clear and it is safe.' },
      { label: 'Solid + broken yellow', seps: ['edge', 'dash-solid', 'edge'], dir: 'opp', ok: true, text: '<b>The line closest to you decides.</b> The broken line is on your side, so you may pass when safe. Drivers on the other side (solid line) may not.' },
      { label: 'Broken + solid yellow', seps: ['edge', 'solid-dash', 'edge'], dir: 'opp', ok: false, text: '<b>The solid line is on your side: no passing.</b> Oncoming drivers, with the broken line on their side, may pass.' },
      { label: 'Double solid yellow', seps: ['edge', 'double-yellow', 'edge'], dir: 'opp', ok: false, text: '<b>No passing in either direction.</b> You may cross only to turn left into or out of a driveway or road, where allowed.' },
      { label: 'Center turn lane', seps: ['edge', 'solid-dash', 'dash-solid', 'edge'], dir: 'turn', ok: null, text: 'A shared <b>two-way left-turn lane</b>, marked with solid and broken yellow lines on each side. Use it only to turn left into or out of the road. In Nevada, do not drive in it more than <b>200 feet</b> before your turn, or more than <b>50 feet</b> after turning onto the road before merging. Never use it to pass.' }
    ];
    const pic = h('div', { style: { flex: '0 1 240px' } });
    const txt = h('div', { style: { flex: '1 1 240px' } });
    el.appendChild(seg(items, function (it) {
      let extra = '';
      const n = it.seps.length - 1;
      const W = n * 60 + 40;
      if (it.dir === 'turn') {
        extra = A.car(50, 190, 0, A.COLORS.you) + A.car(W - 50, 70, 180, A.COLORS.gray) + A.car(110, 110, -30, A.COLORS.red, null, { blinkL: true }) + A.arrowPath('M110 92 Q118 60 150 40', '#ef4444');
      } else {
        extra = A.car(50, 200, 0, A.COLORS.you) + A.car(50, 80, it.dir === 'same' ? 0 : 0, A.COLORS.gray) + A.car(110, 60, it.dir === 'same' ? 0 : 180, A.COLORS.green);
        extra += A.arrowPath('M50 178 Q50 150 104 130', it.ok ? '#16a34a' : '#dc2626');
        if (!it.ok) extra += '<g transform="translate(80 150)"><circle r="13" fill="#dc2626"/><path d="M-6 -6 L6 6 M6 -6 L-6 6" stroke="#fff" stroke-width="3.5"/></g>';
        else extra += '<g transform="translate(80 150)"><circle r="13" fill="#16a34a"/><path d="M-6 0 L-2 5 L7 -5" stroke="#fff" stroke-width="3.5" fill="none"/></g>';
      }
      pic.innerHTML = A.road(it.seps, { extra: extra, maxw: 240, label: it.label + ' lane markings' });
      txt.innerHTML = '<h4 style="margin:0 0 6px">' + it.label + '</h4>' + it.text + (it.ok === true ? '<p class="chip ok" style="margin-top:8px">Passing allowed when safe</p>' : it.ok === false ? '<p class="chip bad" style="margin-top:8px">Do not cross to pass</p>' : '');
    }, 0));
    el.appendChild(h('div.wpanel.row', { style: { alignItems: 'flex-start' } }, pic, txt));
  });

  // ---------- Curb colors ----------
  DT.widget('curbColors', function (el) {
    head(el, 'Curb color code', 'Click each painted curb to see what it means.');
    const cs = [
      ['Red', '#dc2626', '<b>No stopping, standing or parking.</b> (Local laws apply.)'],
      ['Yellow', '#facc15', '<b>Loading zone.</b> Rules depend on local laws; usually commercial loading only.'],
      ['White', '#f8fafc', '<b>Very short stops only</b> to pick up or drop off passengers or mail.'],
      ['Green', '#16a34a', '<b>Limited-time parking.</b> A sign or stencil usually shows the time limit.'],
      ['Blue', '#2563eb', '<b>Disabled parking only</b>, for vehicles with a valid placard or plate.']
    ];
    const panel = h('div.wpanel', { text: 'Pick a curb color.' });
    let svg = '<svg class="scene" viewBox="0 0 600 120" role="group" aria-label="Painted curbs"><rect width="600" height="120" fill="var(--road)"/><rect y="0" width="600" height="40" fill="var(--sidewalk)"/>';
    cs.forEach(function (c, i) {
      svg += '<g class="hot" tabindex="0" data-i="' + i + '" role="button" aria-label="' + c[0] + ' curb"><rect class="hl" x="' + (i * 120 + 4) + '" y="36" width="112" height="14" fill="' + c[1] + '" stroke="#334155" stroke-width="1.5"/>' +
        '<text x="' + (i * 120 + 60) + '" y="85" text-anchor="middle" font-size="15" fill="#fff" font-family="Arial">' + c[0] + '</text></g>';
    });
    svg += '</svg>';
    const box = h('div', { html: svg });
    box.querySelectorAll('.hot').forEach(function (g) {
      const fn = function () { const c = cs[+g.dataset.i]; panel.innerHTML = '<b style="color:' + (c[0] === 'White' ? 'inherit' : c[1]) + '">' + c[0] + ' curb:</b> ' + c[2]; };
      g.addEventListener('click', fn);
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } });
    });
    el.appendChild(box);
    el.appendChild(panel);
  });

  // ---------- No-parking distances ----------
  DT.widget('parkDistances', function (el) {
    head(el, 'How close can you park?', 'Drag the slider to guess the minimum legal distance, then check. These numbers show up on the test.');
    const items = [
      { label: 'Fire hydrant (parallel parking)', ans: 15, max: 60, icon: '<rect x="-6" y="-14" width="12" height="20" rx="3" fill="#dc2626"/><rect x="-9" y="-6" width="18" height="5" fill="#dc2626"/>', note: '15 feet from a hydrant where parallel parking is allowed (20 feet if angle parking).' },
      { label: 'Crosswalk', ans: 20, max: 60, icon: '<rect x="-10" y="-12" width="4" height="24" fill="#fff"/><rect x="-2" y="-12" width="4" height="24" fill="#fff"/><rect x="6" y="-12" width="4" height="24" fill="#fff"/>', note: 'Not on a crosswalk, and not within 20 feet of one.' },
      { label: 'Traffic signal at the side of the road', ans: 30, max: 60, icon: '<rect x="-5" y="-14" width="10" height="24" rx="2" fill="#111"/><circle cy="-8" r="3" fill="#ef4444"/><circle cy="0" r="3" fill="#facc15"/><circle cy="7" r="3" fill="#22c55e"/>', note: 'Not within 30 feet of a traffic signal at the side of a highway.' },
      { label: 'Nearest rail of a railroad', ans: 50, max: 100, icon: '<path d="M-12 -10 V10 M12 -10 V10 M-14 -6 H14 M-14 0 H14 M-14 6 H14" stroke="#78716c" stroke-width="2.5"/>', note: 'Never within 50 feet of the nearest rail.' },
      { label: 'Fire station driveway (same side)', ans: 20, max: 100, icon: '<rect x="-12" y="-10" width="24" height="18" fill="#b91c1c"/><path d="M-12 -10 L0 -18 L12 -10" fill="#7f1d1d"/>', note: '20 feet from a fire station driveway on the same side; 75 feet on the opposite side of the road.' },
      { label: 'Distance from the curb when parallel parked', ans: 1.5, max: 6, step: 0.5, unit: 'ft', icon: '<rect x="-14" y="-4" width="28" height="8" fill="#cbd5e1"/>', note: 'Front and rear wheels within 18 inches (1½ feet) of the curb.' }
    ];
    const panel = h('div.wpanel');
    const pic = h('div');
    const out = h('output');
    const range = h('input', { type: 'range', min: 0, max: 60, step: 5, value: 0, 'aria-label': 'Your guess in feet' });
    const check = h('button.btn.small', { type: 'button', text: 'Check' });
    let cur;
    function drawPic(dist) {
      const scale = 360 / cur.max;
      const x0 = 120;
      pic.innerHTML = '<svg class="scene" viewBox="0 0 560 120" role="img" aria-label="Parking distance diagram"><rect width="560" height="120" fill="var(--road)"/><rect width="560" height="36" fill="var(--sidewalk)"/><rect y="34" width="560" height="5" fill="#94a3b8"/>' +
        '<g transform="translate(' + x0 + ' 22)">' + cur.icon + '</g>' +
        '<path d="M' + x0 + ' 70 H' + (x0 + dist * scale) + '" stroke="#facc15" stroke-width="3" stroke-dasharray="6 4"/>' +
        A.car(x0 + dist * scale + 40, 60, 90, A.COLORS.you) +
        '<text x="' + (x0 + dist * scale / 2) + '" y="100" text-anchor="middle" font-size="16" fill="#fff" font-family="Arial" font-weight="700">' + dist + ' ' + (cur.unit || 'ft') + '</text></svg>';
    }
    function pick(it) {
      cur = it;
      range.max = it.max; range.step = it.step || 5; range.value = 0;
      out.textContent = '0 ' + (it.unit || 'ft');
      panel.className = 'wpanel'; panel.textContent = 'Set your guess, then press Check.';
      drawPic(0);
    }
    range.addEventListener('input', function () { out.textContent = range.value + ' ' + (cur.unit || 'ft'); drawPic(+range.value); });
    check.addEventListener('click', function () {
      const g = +range.value;
      const ok = g === cur.ans;
      panel.className = 'wpanel ' + (ok ? 'ok' : 'no');
      panel.innerHTML = (ok ? '<b>Exactly right.</b> ' : '<b>The answer is ' + cur.ans + ' ' + (cur.unit || 'feet') + '.</b> ') + cur.note;
      range.value = cur.ans; out.textContent = cur.ans + ' ' + (cur.unit || 'ft'); drawPic(cur.ans);
    });
    el.appendChild(seg(items, pick, 0));
    el.appendChild(pic);
    el.appendChild(h('div.slider-row', h('label', { text: 'Your guess' }), range, out));
    el.appendChild(check);
    el.appendChild(panel);
  });

  // ---------- Hill parking ----------
  DT.widget('hillParking', function (el) {
    head(el, 'Parking on a hill', 'Turn the front wheels so that if the brakes fail, the car rolls <b>into the curb or off the road</b>, never into traffic. Pick a direction for each case.');
    const cases = [
      { label: 'Downhill, with curb', down: true, curb: true, ans: 'right', why: 'Downhill: turn the wheels <b>toward the curb</b> (right). If the car rolls forward, the front tire stops against the curb.' },
      { label: 'Uphill, with curb', down: false, curb: true, ans: 'left', why: 'Uphill with a curb: turn the wheels <b>away from the curb</b> (left). If the car rolls backward, the back of the front tire catches the curb.' },
      { label: 'Uphill, no curb', down: false, curb: false, ans: 'right', why: 'No curb: always turn toward the <b>shoulder</b> (right), so a rolling car goes off the road, not into traffic.' },
      { label: 'Downhill, no curb', down: true, curb: false, ans: 'right', why: 'No curb: turn toward the <b>shoulder</b> (right). Without a curb, the rule is the same uphill or downhill.' }
    ];
    let cur;
    const pic = h('div', { style: { flex: '1 1 320px' } });
    const top = h('div', { style: { flex: '0 0 170px', textAlign: 'center' } });
    const panel = h('div.wpanel', { text: 'Choose how to turn your front wheels.' });
    let angle = 0;
    function draw(roll) {
      const slope = cur.down ? 14 : -14;
      // side view: car faces right. downhill: road slopes down to the right.
      const rollX = roll === 'traffic' ? 80 : roll === 'curb' ? 18 : 0;
      pic.innerHTML = '<svg class="scene" viewBox="0 0 360 200" role="img" aria-label="Car parked on a hill, side view"><rect width="360" height="200" fill="#bae6fd"/>' +
        '<g transform="rotate(' + slope + ' 180 130)"><rect x="-40" y="130" width="440" height="120" fill="#6b7280"/>' + (cur.curb ? '<rect x="-40" y="124" width="440" height="8" fill="#e5e7eb"/>' : '<rect x="-40" y="126" width="440" height="6" fill="#a3a38a"/>') +
        '<g style="transition:transform 1.2s ease-in" transform="translate(' + (cur.down ? rollX : -rollX) + ' 0)"><path d="M120 120 L130 96 Q134 88 146 88 H210 Q222 88 228 96 L246 106 Q256 108 256 118 V122 H120 Z" fill="#2563eb"/><rect x="146" y="93" width="28" height="12" fill="#dbeafe"/><rect x="180" y="93" width="30" height="12" fill="#dbeafe"/>' +
        '<circle cx="146" cy="124" r="10" fill="#111"/><circle cx="230" cy="124" r="10" fill="#111"/></g></g>' +
        '<text x="12" y="22" font-size="14" font-family="Arial" font-weight="700" fill="#0f172a">' + (cur.down ? 'Facing DOWNHILL' : 'Facing UPHILL') + (cur.curb ? ', curb on the right' : ', no curb') + '</text>' +
        (roll === 'traffic' ? '<text x="180" y="190" text-anchor="middle" font-size="15" fill="#b91c1c" font-weight="700" font-family="Arial">Rolled into traffic!</text>' : roll === 'curb' ? '<text x="180" y="190" text-anchor="middle" font-size="15" fill="#166534" font-weight="700" font-family="Arial">Stopped safely by the ' + (cur.curb ? 'curb' : 'shoulder') + '</text>' : '') + '</svg>';
      top.innerHTML = '<svg viewBox="0 0 120 150" width="150" role="img" aria-label="Front wheels seen from above"><rect width="120" height="150" fill="var(--road)"/>' + (cur.curb ? '<rect x="104" width="16" height="150" fill="#e5e7eb"/>' : '<rect x="104" width="16" height="150" fill="#a3a38a"/>') +
        '<rect x="30" y="20" width="60" height="110" rx="12" fill="#2563eb"/><g transform="rotate(' + angle + ' 30 45)"><rect x="22" y="32" width="14" height="28" rx="3" fill="#111"/></g><g transform="rotate(' + angle + ' 90 45)"><rect x="84" y="32" width="14" height="28" rx="3" fill="#111"/></g>' +
        '<text x="60" y="145" text-anchor="middle" font-size="11" fill="#fff" font-family="Arial">top view, front up</text></svg>';
    }
    const left = h('button.btn.ghost', { type: 'button', text: '⟲ Wheels left (away from curb)' });
    const right = h('button.btn.ghost', { type: 'button', text: 'Wheels right (toward curb) ⟳' });
    function choose(dir) {
      angle = dir === 'left' ? -28 : 28;
      const ok = dir === cur.ans;
      draw();
      setTimeout(function () { draw(ok ? 'curb' : 'traffic'); }, 60);
      panel.className = 'wpanel ' + (ok ? 'ok' : 'no');
      panel.innerHTML = (ok ? '<b>Correct.</b> ' : '<b>Unsafe.</b> ') + cur.why + ' Always set the parking brake too.';
    }
    left.addEventListener('click', function () { choose('left'); });
    right.addEventListener('click', function () { choose('right'); });
    el.appendChild(seg(cases, function (c) { cur = c; angle = 0; panel.className = 'wpanel'; panel.textContent = 'Choose how to turn your front wheels.'; draw(); }, 0));
    el.appendChild(h('div.row', { style: { alignItems: 'flex-start', marginTop: '10px' } }, pic, top));
    el.appendChild(h('div.row', { style: { marginTop: '8px' } }, left, right));
    el.appendChild(panel);
  });

  // ---------- Truck no-zones ----------
  DT.widget('noZones', function (el) {
    head(el, 'Truck "No-Zones"', 'Large trucks have big blind spots on all four sides. Click each shaded zone.');
    const zones = [
      { id: 'front', label: 'Front', d: 'M150 0 H226 V82 H150 Z', text: '<b>Front no-zone.</b> Don\'t cut in front of a truck and then slow down. Trucks need nearly twice the distance to stop. Before moving back in after passing, wait until you can see the <b>whole front of the truck</b> in your rear-view mirror.' },
      { id: 'left', label: 'Left side', d: 'M98 120 H150 V250 H98 Z', text: '<b>Driver-side no-zone.</b> Smaller than the right side, but still large. Pass quickly; don\'t linger beside the trailer.' },
      { id: 'right', label: 'Right side', d: 'M226 120 H330 V330 H226 Z', text: '<b>Right-side no-zone: the most dangerous.</b> It is huge, and trucks swing wide to make right turns. Never squeeze between a turning truck and the curb.' },
      { id: 'rear', label: 'Rear', d: 'M150 345 H226 V445 H150 Z', text: '<b>Rear no-zone.</b> The driver can\'t see you, and you can\'t see the traffic ahead. Back off. Never pass behind a truck that is backing up.' }
    ];
    let svg = '<svg class="scene" viewBox="0 0 380 450" role="group" aria-label="Truck blind spots"><rect width="380" height="450" fill="var(--road)"/><path d="M94 0 V450 M282 0 V450" stroke="#f8fafc" stroke-width="3" stroke-dasharray="20 18"/>';
    zones.forEach(function (z, i) {
      svg += '<g class="hot" tabindex="0" role="button" aria-label="' + z.label + ' no-zone" data-i="' + i + '"><path class="hl" d="' + z.d + '" fill="#ef4444" fill-opacity=".35" stroke="#ef4444" stroke-width="2"/>' +
        '<text x="' + (z.id === 'left' ? 124 : z.id === 'right' ? 278 : 188) + '" y="' + (z.id === 'front' ? 44 : z.id === 'rear' ? 400 : 190) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" font-family="Arial">' + z.label + '</text></g>';
    });
    svg += A.truck(188, 140, 0, '#e5e7eb', { len: 200 }) + A.car(124, 330, 0, A.COLORS.you) + A.car(250, 70, 0, A.COLORS.green) + '</svg>';
    const box = h('div', { html: svg, style: { maxWidth: '380px', margin: '0 auto' } });
    const panel = h('div.wpanel', { html: 'Rule of thumb: <b>if you can\'t see the truck driver\'s face in their side mirror, they can\'t see you.</b>' });
    box.querySelectorAll('.hot').forEach(function (g) {
      const fn = function () { panel.innerHTML = zones[+g.dataset.i].text; };
      g.addEventListener('click', fn);
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } });
    });
    el.appendChild(box);
    el.appendChild(panel);
  });

  // ---------- Hand signals ----------
  function handFig(kind, size) {
    const arm = { left: 'M62 58 L104 58', right: 'M62 58 L86 58 L86 28', stop: 'M62 58 L86 58 L86 88' }[kind];
    const hand = { left: [108, 58], right: [86, 22], stop: [86, 94] }[kind];
    return '<svg viewBox="0 0 120 130" width="' + (size || 120) + '" role="img" aria-label="Hand signal: ' + kind + '">' +
      '<rect x="4" y="30" width="62" height="96" rx="10" fill="#94a3b8"/><rect x="58" y="30" width="8" height="96" fill="#64748b"/>' +
      '<circle cx="34" cy="48" r="14" fill="#fcd9b6" stroke="#7c4a2d" stroke-width="1.5"/><path d="M20 44 Q34 26 48 44" fill="#5b3a1e"/><path d="M14 120 V82 Q14 66 34 66 Q54 66 54 82 V120" fill="#2563eb"/>' +
      '<path d="' + arm + '" stroke="#2563eb" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="' + hand[0] + '" cy="' + hand[1] + '" r="6" fill="#fcd9b6" stroke="#7c4a2d"/></svg>';
  }
  DT.handFig = handFig;
  DT.widget('handSignals', function (el) {
    head(el, 'Hand signals', 'If your turn signals or brake lights fail, signal with your <b>left arm</b> out the driver\'s window. Test yourself:');
    el.appendChild(h('div.figrow', { html:
      '<div>' + handFig('left') + '<b>Left turn</b><br>Arm straight out</div>' +
      '<div>' + handFig('right') + '<b>Right turn</b><br>Arm bent up</div>' +
      '<div>' + handFig('stop') + '<b>Slow or stop</b><br>Arm bent down, palm back</div>' }));
    const holder = h('div');
    const opts = ['left', 'right', 'stop'];
    const names = { left: 'Left turn', right: 'Right turn', stop: 'Slowing or stopping' };
    function next() {
      holder.innerHTML = '';
      const k = opts[Math.floor(Math.random() * 3)];
      const q = { id: 'hs-' + k + DT.uid(), q: 'What is this driver signaling?', fig: handFig(k, 150), c: opts.map(function (o) { return names[o]; }), a: opts.indexOf(k), why: names[k] + '. Bicyclists may also signal a right turn by pointing with the right arm.' };
      holder.appendChild(DT.renderQuestion(q, { noRecord: true, shuffle: false }));
      holder.appendChild(h('button.btn.small.ghost', { type: 'button', text: 'Another one', onclick: next }));
    }
    next();
    el.appendChild(holder);
  });

  // ---------- Demerit calculator ----------
  DT.widget('demerits', function (el) {
    head(el, 'Demerit point calculator', 'Pick violations from the last 12 months and see what happens to the license.');
    const v = [['Speeding 1–10 mph over', 1], ['Speeding 11–20 mph over', 2], ['Speeding 21–30 mph over', 3], ['Speeding 31–40 mph over', 4], ['Speeding 41+ mph over', 5],
      ['Too fast for conditions', 2], ['Impeding traffic / too slow', 2], ['Failure to dim headlights', 2], ['Following too closely', 4], ['Failure to yield right-of-way', 4],
      ['Failure to yield to a pedestrian', 4], ['Running a red light or stop sign', 4], ['Careless driving', 6], ['Failure to give information or render aid at a crash', 6], ['Reckless driving', 8]];
    const list = h('div.check-list.grid.g2', { style: { gap: '2px' } });
    const out = h('div.wpanel');
    const bar = h('div.bar', { style: { height: '16px', margin: '10px 0' } }, h('i'));
    v.forEach(function (x, i) {
      const cb = h('input', { type: 'checkbox', 'data-p': x[1], id: 'dm' + i });
      cb.addEventListener('change', calc);
      list.appendChild(h('label', { for: 'dm' + i }, cb, h('span', { html: x[0] + ' <b>(' + x[1] + ')</b>' })));
    });
    function calc() {
      let total = 0;
      list.querySelectorAll('input:checked').forEach(function (c) { total += +c.dataset.p; });
      bar.firstChild.style.width = Math.min(100, (total / 12) * 100) + '%';
      bar.style.setProperty('--tc', total >= 12 ? '#dc2626' : total >= 3 ? '#f59e0b' : '#16a34a');
      out.className = 'wpanel ' + (total >= 12 ? 'no' : total ? '' : 'ok');
      out.innerHTML = '<b>' + total + ' point' + (total === 1 ? '' : 's') + '.</b> ' + (total >= 12 ? 'License <b>suspended</b>: 12 or more points in 12 months.' :
        total >= 3 ? 'Eligible to remove <b>3 points</b> by completing a DMV-approved traffic safety school (once every 12 months). The conviction still stays on the record.' :
          total ? 'Points stay countable for 12 months. Drive carefully.' : 'A clean record. Keep it that way!') +
        ' <span class="small muted">Note: DUI and other major offenses carry no points because they bring revocation instead.</span>';
    }
    el.appendChild(list);
    el.appendChild(bar);
    el.appendChild(out);
    calc();
  });

  // ---------- DUI limits ----------
  DT.widget('bacLimits', function (el) {
    head(el, 'Nevada alcohol limits', 'Pick a driver to see the legal limit and the administrative penalty for a first offense.');
    const drivers = [
      { label: 'Adult (21+)', lim: 0.08, text: '<b>0.08%</b> or more, or any detectable amount of a controlled substance: license <b>revoked for 185 days</b> on the spot (administrative), plus criminal penalties. You can still be arrested below 0.08% if impaired.' },
      { label: 'Under 21', lim: 0.02, text: '<b>0.02%</b> to under 0.08%: driving privilege <b>revoked 185 days</b>. At 0.08% or more, the full adult DUI applies.' },
      { label: 'Commercial (CDL)', lim: 0.04, text: '<b>0.04%</b> or more while driving a commercial vehicle. Any detectable alcohol can affect a CDL, and DUI can mean lifetime disqualification.' }
    ];
    const pic = h('div');
    const txt = h('div.wpanel');
    el.appendChild(seg(drivers, function (d) {
      let svg = '<svg class="scene" viewBox="0 0 600 110" role="img" aria-label="Blood alcohol scale with ' + d.label + ' limit"><rect width="600" height="110" fill="var(--card)"/>' +
        '<defs><linearGradient id="bacg" x1="0" x2="1"><stop offset="0" stop-color="#16a34a"/><stop offset=".45" stop-color="#f59e0b"/><stop offset="1" stop-color="#dc2626"/></linearGradient></defs>' +
        '<rect x="30" y="40" width="540" height="22" rx="11" fill="url(#bacg)"/>';
      [0, 0.02, 0.04, 0.06, 0.08, 0.10, 0.12, 0.15].forEach(function (b) {
        const x = 30 + (b / 0.15) * 540;
        svg += '<path d="M' + x + ' 64 V72" stroke="currentColor"/><text x="' + x + '" y="88" text-anchor="middle" font-size="12" fill="currentColor" font-family="Arial">' + b.toFixed(2) + '</text>';
      });
      const lx = 30 + (d.lim / 0.15) * 540;
      svg += '<path d="M' + lx + ' 22 V66" stroke="#111" stroke-width="3"/><rect x="' + (lx - 46) + '" y="4" width="92" height="20" rx="6" fill="#111"/><text x="' + lx + '" y="18" text-anchor="middle" font-size="13" fill="#fff" font-weight="700" font-family="Arial">Limit ' + d.lim.toFixed(2) + '%</text></svg>';
      pic.innerHTML = svg;
      txt.innerHTML = d.text;
    }, 0));
    el.appendChild(pic);
    el.appendChild(txt);
  });

  // ---------- Put steps in order ----------
  DT.orderSets = {
    crash: { title: 'After a crash: what comes first?', steps: ['Stop your vehicle', 'Get medical help for anyone injured', 'Warn other traffic (flashers, flares)', 'Notify law enforcement', 'If no one is hurt and cars can move, move them out of traffic', 'Exchange names, license numbers, registration and insurance'] },
    merge: { title: 'Entering a freeway', steps: ['Check traffic on the freeway as you go up the ramp', 'Signal', 'Speed up in the acceleration lane to match freeway speed', 'Find a gap and check your blind spot', 'Merge smoothly into the gap', 'Turn off your signal and adjust your following distance'] },
    lane: { title: 'Changing lanes', steps: ['Check your mirrors', 'Signal (100 ft city, 300 ft highway)', 'Look over your shoulder at the blind spot', 'Move smoothly into the new lane', 'Cancel your signal'] },
    parallel: { title: 'Parallel parking (space on the right)', steps: ['Signal and stop beside the car ahead of the space, about 2–3 ft away, bumpers lined up', 'Shift to reverse, check mirrors and look over your shoulder', 'Back slowly, turning the wheel all the way right', 'When your front seat lines up with the other car\'s rear bumper, turn the wheel left', 'Back slowly until close to (not touching) the car behind', 'Shift to drive, straighten and center in the space, within 18 inches of the curb', 'Shift to park and set the parking brake'] },
    prestart: { title: 'Before you drive', steps: ['Walk around the car: tires, lights, anything behind it', 'Adjust your seat', 'Adjust the mirrors', 'Buckle your seat belt (and check passengers)', 'Start the engine and check gauges and warning lights', 'Look and listen for traffic, cyclists and pedestrians, then move'] },
    tire: { title: 'Changing a flat tire', steps: ['Pull well off the road on level ground, flashers on, parking brake set', 'Get out the spare, jack and lug wrench', 'Loosen the lug nuts slightly while the tire is on the ground', 'Jack the car up at the jacking point', 'Remove the lug nuts and the flat tire', 'Mount the spare and hand-tighten the nuts in a star pattern', 'Lower the car and fully tighten the nuts', 'Check the spare\'s pressure and get the flat repaired soon'] }
  };
  DT.widget('order', function (el, key) {
    const set = DT.orderSets[key];
    if (!set) return;
    head(el, 'Put it in order: ' + set.title, 'Click the steps in the order you would do them.');
    const list = h('ol.order-list');
    const done = h('ol', { style: { paddingLeft: '22px', margin: '0 0 10px' } });
    const panel = h('div.wpanel', { text: 'Pick step 1.' });
    let n = 0, misses = 0;
    DT.shuffle(set.steps.map(function (s, i) { return i; })).forEach(function (i) {
      const b = h('button', { type: 'button', text: set.steps[i] });
      b.addEventListener('click', function () {
        if (i === n) {
          b.disabled = true; b.classList.add('placed');
          done.appendChild(h('li', { text: set.steps[i] }));
          b.parentNode.remove();
          n += 1;
          panel.className = 'wpanel ' + (n === set.steps.length ? 'ok' : '');
          panel.textContent = n === set.steps.length ? 'All in order! ' + (misses ? misses + ' wrong tr' + (misses > 1 ? 'ies' : 'y') + ' along the way.' : 'Perfect, no mistakes.') : 'Good. Now step ' + (n + 1) + '.';
        } else {
          misses += 1;
          b.classList.remove('miss'); void b.offsetWidth; b.classList.add('miss');
          panel.className = 'wpanel no';
          panel.textContent = 'Not yet. That comes later. Which step is number ' + (n + 1) + '?';
        }
      });
      list.appendChild(h('li', b));
    });
    el.appendChild(done);
    el.appendChild(list);
    el.appendChild(panel);
  });

  // ---------- Interactive checklist ----------
  DT.checklists = {
    roadtest: { title: 'Vehicle check the examiner will do', items: ['Registration and license plates', 'Proof of insurance card', 'Headlights, taillights, brake lights and turn signals work', 'Horn works', 'Seat belts work', 'Tires are safe', 'Windshield wipers work', 'Brakes, speedometer and muffler work', 'Clean, safe passenger seat for the examiner', 'No passengers or pets will ride along'] },
    kit: { title: 'Nevada emergency kit', items: ['At least 1 gallon of water per person (more in summer)', 'Phone charger / power bank', 'Flashlight with spare batteries', 'First aid kit', 'Warning triangles or flares', 'Jumper cables', 'Blanket and warm layers (desert nights get cold)', 'Sun protection: hat, sunscreen', 'Non-perishable snacks', 'Tire inflator, spare tire, jack and lug wrench', 'Tire chains if driving mountain passes in winter', 'Small shovel and traction mats or kitty litter'] },
    walkaround: { title: 'Two-minute walk-around', items: ['Tires look properly inflated; no bulges or cuts', 'Nothing under or behind the car (kids, pets, toys)', 'No fresh leaks under the engine', 'Lights and lenses clean and unbroken', 'Windows and mirrors clean', 'Nothing loose on the roof or in the bed'] }
  };
  DT.widget('checklist', function (el, key) {
    const set = DT.checklists[key];
    if (!set) return;
    head(el, set.title, 'Check items off as you go. (This list does not save.)');
    const box = h('div.check-list');
    const prog = h('div.small.muted');
    set.items.forEach(function (it, i) {
      const cb = h('input', { type: 'checkbox', id: key + i });
      cb.addEventListener('change', upd);
      box.appendChild(h('label', { for: key + i }, cb, h('span', { text: it })));
    });
    function upd() {
      const n = box.querySelectorAll('input:checked').length;
      prog.textContent = n + ' of ' + set.items.length + ' checked' + (n === set.items.length ? ' ✓ All set!' : '');
    }
    el.appendChild(box);
    el.appendChild(prog);
    upd();
  });

  // ---------- Child seat timeline ----------
  DT.widget('childSeats', function (el) {
    head(el, 'Car seat stages', 'Hover or tap each stage. Bars show typical ages; always follow the seat\'s height and weight limits.');
    const stages = [
      ['Rear-facing seat', 0, 3, '#7c3aed', 'Required in Nevada for children <b>under 2</b>, in the <b>back seat</b>. Keep kids rear-facing as long as the seat allows: it protects the head, neck and spine.'],
      ['Forward-facing seat', 2, 7, '#2563eb', 'A harnessed seat once a child outgrows rear-facing.'],
      ['Booster seat', 4, 12, '#0d9488', 'Raises the child so the adult belt fits. Nevada requires a child restraint for children <b>under 6 and under 57 inches tall</b>.'],
      ['Seat belt', 8, 13, '#16a34a', 'When the lap belt fits low on the hips and the shoulder belt crosses the chest (not the neck). Everyone <b>6 and older</b> must buckle up. Kids are safest in the back seat until 13.']
    ];
    const panel = h('div.wpanel', { html: 'Never put a rear-facing seat in front of an active airbag: it inflates at about 200 mph.' });
    let svg = '<svg class="scene" viewBox="0 0 620 200" role="group" aria-label="Car seat stages by age"><rect width="620" height="200" fill="var(--card)"/>';
    for (let a = 0; a <= 13; a++) svg += '<text x="' + (40 + a * 42) + '" y="190" text-anchor="middle" font-size="12" fill="currentColor" font-family="Arial">' + a + (a === 13 ? '+' : '') + '</text><path d="M' + (40 + a * 42) + ' 172 V178" stroke="currentColor"/>';
    stages.forEach(function (s, i) {
      svg += '<g class="hot" tabindex="0" role="button" data-i="' + i + '" aria-label="' + s[0] + '"><rect class="hl" x="' + (40 + s[1] * 42) + '" y="' + (16 + i * 38) + '" width="' + ((s[2] - s[1]) * 42) + '" height="30" rx="8" fill="' + s[3] + '" stroke="transparent" stroke-width="3"/>' +
        '<text x="' + (48 + s[1] * 42) + '" y="' + (36 + i * 38) + '" font-size="14" fill="#fff" font-weight="700" font-family="Arial">' + s[0] + '</text></g>';
    });
    svg += '<text x="310" y="168" text-anchor="middle" font-size="12" fill="currentColor" font-family="Arial" opacity=".7">Age (years)</text></svg>';
    const box = h('div', { html: svg });
    box.querySelectorAll('.hot').forEach(function (g) {
      const fn = function () { const s = stages[+g.dataset.i]; panel.innerHTML = '<b>' + s[0] + ':</b> ' + s[4]; };
      g.addEventListener('click', fn); g.addEventListener('mouseenter', fn); g.addEventListener('focus', fn);
    });
    el.appendChild(box);
    el.appendChild(panel);
  });

  // ---------- Speeding: is it worth it? ----------
  DT.widget('speedTime', function (el) {
    head(el, 'Does speeding really save time?', 'Set a trip length and compare speeds.');
    const dist = h('input', { type: 'range', min: 1, max: 60, value: 15, 'aria-label': 'Trip distance in miles' });
    const dOut = h('output');
    const slow = h('input', { type: 'range', min: 25, max: 70, step: 5, value: 55, 'aria-label': 'Legal speed' });
    const sOut = h('output');
    const fast = h('input', { type: 'range', min: 30, max: 90, step: 5, value: 70, 'aria-label': 'Faster speed' });
    const fOut = h('output');
    const panel = h('div.wpanel');
    function fmt(min) { const m = Math.floor(min), s = Math.round((min - m) * 60); return m + ' min ' + s + ' s'; }
    function upd() {
      const d = +dist.value, a = +slow.value, b = Math.max(+fast.value, a);
      dOut.textContent = d + ' mi'; sOut.textContent = a + ' mph'; fOut.textContent = b + ' mph';
      const ta = (d / a) * 60, tb = (d / b) * 60;
      panel.innerHTML = 'At <b>' + a + ' mph</b>: ' + fmt(ta) + '. At <b>' + b + ' mph</b>: ' + fmt(tb) + '.<br>Time saved: <b>' + fmt(ta - tb) + '</b>. But braking distance grows with the <i>square</i> of speed: about <b>' + Math.round(Math.pow(b / a, 2) * 100 - 100) + '% longer</b> at the higher speed, and a ticket for ' + (b - a) + ' mph over costs time, money and up to ' + (b - a <= 10 ? 1 : b - a <= 20 ? 2 : b - a <= 30 ? 3 : b - a <= 40 ? 4 : 5) + ' demerit points.';
    }
    [dist, slow, fast].forEach(function (r) { r.addEventListener('input', upd); });
    el.appendChild(h('div.slider-row', h('label', { text: 'Trip length' }), dist, dOut));
    el.appendChild(h('div.slider-row', h('label', { text: 'Legal speed' }), slow, sOut));
    el.appendChild(h('div.slider-row', h('label', { text: 'Speeding' }), fast, fOut));
    el.appendChild(panel);
    upd();
  });

  // ---------- Headlight dimming ----------
  DT.widget('headlights', function (el) {
    head(el, 'When to dim your high beams', 'Drag the oncoming car closer. When must you switch to low beams?');
    const r = h('input', { type: 'range', min: 100, max: 1200, step: 50, value: 1200, 'aria-label': 'Distance to the other car in feet' });
    const out = h('output');
    const pic = h('div');
    const panel = h('div.wpanel');
    let mode = { querySelector: function () { return null; } };
    mode = DT.wseg(['Oncoming car', 'Car ahead (same direction)'], function () { if (mode.select) upd(); }, 0);
    function upd() {
      const d = +r.value;
      const ahead = mode.querySelector('.on') && mode.querySelector('.on').textContent.indexOf('ahead') > 0;
      const limit = ahead ? 300 : 500;
      const dim = d <= limit;
      out.textContent = d + ' ft';
      const x = 60 + (d / 1200) * 500;
      pic.innerHTML = '<svg class="scene" viewBox="0 0 620 120" role="img" aria-label="Headlight distance diagram"><rect width="620" height="120" fill="#0b1020"/><rect y="30" width="620" height="60" fill="#1f2937"/><path d="M0 60 H620" stroke="#facc15" stroke-width="2" stroke-dasharray="14 10"/>' +
        '<path d="M70 ' + (ahead ? 76 : 76) + ' L' + (dim ? 220 : 600) + ' ' + (dim ? 66 : 50) + ' L' + (dim ? 220 : 600) + ' ' + (dim ? 92 : 100) + ' Z" fill="#fef9c3" opacity="' + (dim ? 0.35 : 0.5) + '"/>' +
        A.car(50, 75, 90, A.COLORS.you) + (ahead ? A.car(x, 75, 90, A.COLORS.gray) : A.car(x, 45, -90, A.COLORS.gray)) +
        '<path d="M60 108 H' + x + '" stroke="#94a3b8" stroke-dasharray="4 4"/><text x="' + ((60 + x) / 2) + '" y="104" text-anchor="middle" fill="#e2e8f0" font-size="12" font-family="Arial">' + d + ' ft</text></svg>';
      panel.className = 'wpanel ' + (dim ? 'no' : 'ok');
      panel.innerHTML = dim ? '<b>Low beams now.</b> You must dim within <b>' + limit + ' feet</b> of ' + (ahead ? 'a vehicle you are following' : 'an oncoming vehicle') + '.' : '<b>High beams OK</b> on an open road at night. Dim at ' + limit + ' feet' + (ahead ? ' behind a car you follow.' : ' from oncoming traffic.');
    }
    r.addEventListener('input', upd);
    el.appendChild(mode);
    el.appendChild(pic);
    el.appendChild(h('div.slider-row', h('label', { text: 'Distance' }), r, out));
    el.appendChild(panel);
    upd();
  });

  // ---------- Flood depth ----------
  DT.widget('floodDepth', function (el) {
    head(el, 'Turn around, don\'t drown', 'Raise the water level and see why you should never drive into a flooded road.');
    const r = h('input', { type: 'range', min: 0, max: 30, value: 0, 'aria-label': 'Water depth in inches' });
    const out = h('output');
    const pic = h('div');
    const panel = h('div.wpanel');
    function upd() {
      const d = +r.value;
      out.textContent = d + ' in';
      const px = d * 4; // 4 px per inch
      const lift = d >= 24 ? (d - 22) * 3 : 0;
      const drift = d >= 24 ? (d - 22) * 8 : d >= 6 ? (d - 5) * 1.5 : 0;
      pic.innerHTML = '<svg class="scene" viewBox="0 0 520 200" role="img" aria-label="Car in ' + d + ' inches of water"><rect width="520" height="200" fill="#bae6fd"/><rect y="170" width="520" height="30" fill="#6b7280"/>' +
        '<g transform="translate(' + drift + ' ' + (-lift) + ')"><path d="M150 160 L162 128 Q166 118 180 118 H290 Q304 118 312 128 L344 140 Q356 144 356 156 V164 H150 Z" fill="#dc2626"/><rect x="180" y="124" width="48" height="16" fill="#dbeafe"/><rect x="236" y="124" width="54" height="16" fill="#dbeafe"/><circle cx="190" cy="166" r="16" fill="#111"/><circle cx="318" cy="166" r="16" fill="#111"/></g>' +
        '<rect y="' + (170 - px) + '" width="520" height="' + (px + 30) + '" fill="#92400e" opacity=".55"/>' +
        '<path d="M0 ' + (170 - px) + ' q20 -5 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#78350f" stroke-width="2" fill="none"/></svg>';
      panel.className = 'wpanel ' + (d === 0 ? 'ok' : 'no');
      panel.innerHTML = d === 0 ? 'Dry road.' : d < 6 ? '<b>Even shallow water is dangerous.</b> The Nevada handbook warns that less than an inch can make you lose control, and you can\'t tell if the road underneath has washed away.' :
        d < 24 ? '<b>About 6 inches can push a fast-moving car off the road</b> and reach the bottom of many cars, causing stalling and loss of control.' :
          '<b>Two feet of water floats most vehicles.</b> Once floating, cars are swept toward deeper, faster water. If you stall in rising water and can safely get out, abandon the car and get to higher ground.';
    }
    r.addEventListener('input', upd);
    el.appendChild(pic);
    el.appendChild(h('div.slider-row', h('label', { text: 'Water depth' }), r, out));
    el.appendChild(panel);
    upd();
  });

  // ---------- Freeway lane-use signals ----------
  DT.widget('laneSignals', function (el) {
    head(el, 'Overhead lane-use signals', 'Nevada freeways (like I-15 and I-80 in the cities) use signals above each lane. Click a signal to see what it means.');
    const sig = [
      ['OPEN', '#16a34a', 'arrow', 'Green arrow, OPEN: the lane is open. Drive the posted speed.'],
      ['CAUTION', '#facc15', 'x', 'Yellow X, CAUTION: you may use the lane, but there may be slow traffic or debris ahead.'],
      ['MERGE', '#facc15', 'x', 'Yellow X, MERGE: this lane is ending. Prepare to merge safely into an open lane.'],
      ['CLOSED', '#dc2626', 'x', 'Red X, CLOSED: do not drive in this lane. Merge into an open lane.'],
      ['SPEED 45', '#fff', 'speed', 'A variable speed limit shown overhead is the legal limit right now (for example, slowed because of a crash ahead).']
    ];
    let svg = '<svg class="scene" viewBox="0 0 600 170" role="group" aria-label="Overhead lane signals"><rect width="600" height="170" fill="#0f172a"/><rect x="10" y="20" width="580" height="12" fill="#475569"/>';
    sig.forEach(function (s, i) {
      const x = 20 + i * 116;
      svg += '<g class="hot" tabindex="0" role="button" data-i="' + i + '" aria-label="' + s[0] + '"><rect class="hl" x="' + x + '" y="34" width="100" height="100" rx="8" fill="#111" stroke="#334155" stroke-width="2"/>';
      if (s[2] === 'arrow') svg += '<path d="M' + (x + 50) + ' 50 V100 M' + (x + 34) + ' 86 L' + (x + 50) + ' 104 L' + (x + 66) + ' 86" stroke="' + s[1] + '" stroke-width="9" fill="none" stroke-linecap="round"/>';
      if (s[2] === 'x') svg += '<path d="M' + (x + 28) + ' 52 L' + (x + 72) + ' 100 M' + (x + 72) + ' 52 L' + (x + 28) + ' 100" stroke="' + s[1] + '" stroke-width="9" stroke-linecap="round"/>';
      if (s[2] === 'speed') svg += '<rect x="' + (x + 20) + '" y="44" width="60" height="80" fill="#fff"/><text x="' + (x + 50) + '" y="64" text-anchor="middle" font-size="11" font-family="Arial" font-weight="700">SPEED</text><text x="' + (x + 50) + '" y="76" text-anchor="middle" font-size="11" font-family="Arial" font-weight="700">LIMIT</text><text x="' + (x + 50) + '" y="112" text-anchor="middle" font-size="28" font-family="Arial" font-weight="700">45</text>';
      svg += '<text x="' + (x + 50) + '" y="155" text-anchor="middle" font-size="13" fill="#e2e8f0" font-family="Arial" font-weight="700">' + s[0] + '</text></g>';
    });
    svg += '</svg>';
    const box = h('div', { html: svg });
    const panel = h('div.wpanel', { text: 'Pick a signal.' });
    box.querySelectorAll('.hot').forEach(function (g) {
      const fn = function () { panel.innerHTML = sig[+g.dataset.i][3]; };
      g.addEventListener('click', fn);
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } });
    });
    el.appendChild(box);
    el.appendChild(panel);
  });

  // ---------- Penny tread test ----------
  DT.widget('pennyTest', function (el) {
    head(el, 'The penny test', 'Slide to change the tread depth. Put Lincoln\'s head down into the groove: if part of his head is covered, the tread is OK.');
    const r = h('input', { type: 'range', min: 1, max: 11, value: 8, 'aria-label': 'Tread depth in 32nds of an inch' });
    const out = h('output');
    const pic = h('div', { style: { maxWidth: '420px', margin: '0 auto' } });
    const panel = h('div.wpanel');
    function upd() {
      const d = +r.value;
      out.textContent = d + '/32"';
      const top = 150 - d * 9;
      pic.innerHTML = '<svg class="scene" viewBox="0 0 300 180" role="img" aria-label="Penny in tire tread"><rect width="300" height="180" fill="var(--card)"/>' +
        '<circle cx="150" cy="110" r="62" fill="#b45309"/><circle cx="150" cy="110" r="56" fill="none" stroke="#92400e" stroke-width="2"/>' +
        '<path d="M138 68 Q150 58 162 68 Q170 80 164 96 Q160 104 162 112 L170 124 H130 L138 112 Q140 104 136 96 Q130 80 138 68 Z" fill="#78350f"/>' +
        '<rect x="0" y="' + top + '" width="105" height="' + (180 - top) + '" fill="#1f2937"/><rect x="195" y="' + top + '" width="105" height="' + (180 - top) + '" fill="#1f2937"/>' +
        '<rect x="88" y="150" width="124" height="30" fill="#111827"/><text x="150" y="172" text-anchor="middle" font-size="12" fill="#e5e7eb" font-family="Arial">groove bottom</text></svg>';
      const ok = d > 2;
      panel.className = 'wpanel ' + (ok ? 'ok' : 'no');
      panel.innerHTML = ok ? (d <= 4 ? '<b>Legal, but getting low.</b> Wet-road grip drops sharply below about 4/32". Plan for new tires.' : '<b>Good tread.</b> Part of Lincoln\'s head is hidden, so the tires can channel water away.') : '<b>Replace these tires.</b> You can see all of Lincoln\'s head: tread is at or below 2/32", and the car will hydroplane and skid easily.';
    }
    r.addEventListener('input', upd);
    el.appendChild(pic);
    el.appendChild(h('div.slider-row', h('label', { text: 'Tread depth' }), r, out));
    el.appendChild(panel);
    upd();
  });

  // ---------- Dashboard warning lights ----------
  const LIGHTS = [
    { id: 'engine', name: 'Check engine', color: '#f59e0b', act: 'Get the car checked soon. If it flashes, a serious misfire is happening: reduce speed and get service right away.', svg: '<path d="M14 30 V22 H20 V18 H34 V22 H42 L46 26 H50 V36 H46 L42 40 H22 L18 36 H14 Z M8 26 V34" fill="none" stroke="C" stroke-width="3" stroke-linejoin="round"/>' },
    { id: 'oil', name: 'Low oil pressure', color: '#ef4444', act: 'Pull over safely and turn off the engine now. Driving on can destroy the engine. Check the oil level.', svg: '<path d="M8 30 H16 L22 24 H40 L52 18 L46 32 Q44 36 40 36 H16 Z M52 26 q2 4 0 6" fill="none" stroke="C" stroke-width="3" stroke-linejoin="round"/>' },
    { id: 'temp', name: 'Engine overheating', color: '#ef4444', act: 'Pull over and turn off the engine. Never open a hot radiator cap. In Nevada summers, watch the gauge on long climbs.', svg: '<path d="M30 8 V32 M30 14 H36 M30 20 H36 M30 26 H36" stroke="C" stroke-width="3"/><circle cx="30" cy="38" r="6" fill="C"/><path d="M12 46 q6 -4 12 0 t12 0 t12 0" fill="none" stroke="C" stroke-width="3"/>' },
    { id: 'battery', name: 'Charging system / battery', color: '#ef4444', act: 'The alternator may not be charging. Turn off extra electrical loads and get to a shop before the battery dies.', svg: '<rect x="10" y="16" width="40" height="26" rx="3" fill="none" stroke="C" stroke-width="3"/><path d="M16 16 V11 H22 V16 M38 16 V11 H44 V16 M17 29 H25 M35 29 H43 M39 25 V33" stroke="C" stroke-width="3"/>' },
    { id: 'brake', name: 'Brake system', color: '#ef4444', act: 'First check that the parking brake is fully released. If it stays on, brake fluid may be low: have the brakes checked before driving further.', svg: '<circle cx="30" cy="28" r="13" fill="none" stroke="C" stroke-width="3"/><path d="M12 14 Q6 28 12 42 M48 14 Q54 28 48 42" fill="none" stroke="C" stroke-width="3"/><path d="M30 20 V30" stroke="C" stroke-width="3.5"/><circle cx="30" cy="35" r="2" fill="C"/>' },
    { id: 'abs', name: 'ABS fault', color: '#f59e0b', act: 'Normal brakes still work, but anti-lock won\'t. Brake gently on slick roads and get it serviced.', svg: '<circle cx="30" cy="28" r="13" fill="none" stroke="C" stroke-width="3"/><path d="M12 14 Q6 28 12 42 M48 14 Q54 28 48 42" fill="none" stroke="C" stroke-width="3"/><text x="30" y="33" text-anchor="middle" font-size="11" font-family="Arial" font-weight="700" fill="C">ABS</text>' },
    { id: 'tpms', name: 'Low tire pressure', color: '#f59e0b', act: 'One or more tires are low. Check pressures with a gauge and inflate to the number on the driver\'s door jamb.', svg: '<path d="M14 18 Q10 30 16 42 H44 Q50 30 46 18" fill="none" stroke="C" stroke-width="3"/><path d="M16 46 H44" stroke="C" stroke-width="3"/><path d="M30 20 V32" stroke="C" stroke-width="3.5"/><circle cx="30" cy="37" r="2" fill="C"/>' },
    { id: 'airbag', name: 'Airbag fault', color: '#ef4444', act: 'The airbags may not deploy in a crash. Get it fixed promptly.', svg: '<circle cx="22" cy="14" r="4" fill="C"/><path d="M20 20 L18 34 H28 L32 44 M18 24 L28 30" fill="none" stroke="C" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="26" r="9" fill="C"/>' },
    { id: 'seatbelt', name: 'Seat belt reminder', color: '#ef4444', act: 'Someone is not buckled. Everyone 6 and older must wear a belt in Nevada.', svg: '<circle cx="30" cy="12" r="5" fill="C"/><path d="M20 46 V28 Q20 20 30 20 Q40 20 40 28 V46" fill="none" stroke="C" stroke-width="3"/><path d="M22 22 L40 42" stroke="C" stroke-width="3"/>' },
    { id: 'fuel', name: 'Low fuel', color: '#f59e0b', act: 'Refuel soon. In rural Nevada, gas stations can be 100+ miles apart. Fill up whenever you get to half a tank.', svg: '<rect x="14" y="12" width="20" height="34" rx="2" fill="none" stroke="C" stroke-width="3"/><rect x="18" y="16" width="12" height="8" fill="C"/><path d="M34 22 H40 Q44 22 44 26 V40 Q44 44 40 42" fill="none" stroke="C" stroke-width="3"/>' },
    { id: 'highbeam', name: 'High beams on', color: '#3b82f6', act: 'Information only. Remember to dim within 500 ft of oncoming cars and 300 ft of cars you follow.', svg: '<path d="M30 14 Q46 14 46 28 Q46 42 30 42 Z" fill="none" stroke="C" stroke-width="3"/><path d="M8 16 H24 M8 24 H24 M8 32 H24 M8 40 H24" stroke="C" stroke-width="3"/>' },
    { id: 'cruise', name: 'Cruise control on', color: '#16a34a', act: 'Information only. Don\'t use cruise control on wet, icy or snowy roads.', svg: '<path d="M14 38 A16 16 0 1 1 46 38" fill="none" stroke="C" stroke-width="3"/><path d="M30 36 L40 22" stroke="C" stroke-width="3"/><circle cx="30" cy="36" r="3" fill="C"/>' }
  ];
  function lightSvg(l, size) { return '<svg viewBox="0 0 60 56" width="' + (size || 60) + '" role="img" aria-label="' + l.name + ' light"><rect width="60" height="56" rx="8" fill="#0f172a"/>' + l.svg.replace(/C/g, l.color) + '</svg>'; }
  DT.widget('dashLights', function (el) {
    head(el, 'Dashboard warning lights', 'Colors work like traffic lights: <b style="color:#ef4444">red</b> = stop or act now, <b style="color:#f59e0b">yellow/amber</b> = check soon, <b style="color:#16a34a">green</b>/<b style="color:#3b82f6">blue</b> = a system is on. Click a light.');
    const grid = h('div.grid.g4', { style: { gap: '8px' } });
    const panel = h('div.wpanel', { text: 'Pick a light.' });
    LIGHTS.forEach(function (l) {
      const b = h('button.choice', { type: 'button', html: lightSvg(l, 54) + '<span>' + l.name + '</span>', style: { alignItems: 'center' } });
      b.addEventListener('click', function () { panel.innerHTML = '<b style="color:' + l.color + '">' + l.name + ':</b> ' + l.act; });
      grid.appendChild(b);
    });
    el.appendChild(grid);
    el.appendChild(panel);
    const quiz = h('div');
    const go = h('button.btn.small', { type: 'button', text: 'Quiz me on the lights' });
    go.addEventListener('click', function next() {
      quiz.innerHTML = '';
      const l = LIGHTS[Math.floor(Math.random() * LIGHTS.length)];
      const others = DT.shuffle(LIGHTS.filter(function (o) { return o !== l; })).slice(0, 3);
      quiz.appendChild(DT.renderQuestion({ id: 'dl-' + l.id, q: 'What does this light mean?', fig: lightSvg(l, 110), c: [l.name].concat(others.map(function (o) { return o.name; })), a: 0, why: l.act }, { noRecord: true }));
      quiz.appendChild(h('button.btn.small.ghost', { type: 'button', text: 'Next light', onclick: next }));
    });
    el.appendChild(h('div', { style: { marginTop: '12px' } }, go));
    el.appendChild(quiz);
  });
  DT.dashLight = function (id, size) { return lightSvg(LIGHTS.find(function (l) { return l.id === id; }), size); };

  // ---------- Eyes off the road ----------
  DT.widget('blindDistance', function (el) {
    head(el, 'How far do you drive blind?', 'Pick a speed and how long you look away (at a phone, the radio, a passenger).');
    const sp = h('input', { type: 'range', min: 15, max: 80, step: 5, value: 55, 'aria-label': 'Speed' });
    const se = h('input', { type: 'range', min: 1, max: 6, step: 0.5, value: 5, 'aria-label': 'Seconds looking away' });
    const so = h('output'), eo = h('output');
    const pic = h('div');
    const panel = h('div.wpanel');
    function upd() {
      const v = +sp.value, s = +se.value;
      const ft = Math.round(v * 1.467 * s);
      so.textContent = v + ' mph'; eo.textContent = s + ' s';
      const fields = ft / 360;
      const W = 600, px = Math.min(560, (ft / 600) * 560);
      pic.innerHTML = '<svg class="scene" viewBox="0 0 ' + W + ' 110" role="img" aria-label="Distance traveled without looking"><rect width="' + W + '" height="110" fill="#15803d"/>' +
        Array.from({ length: 7 }, function (_, i) { return '<path d="M' + (20 + i * 96) + ' 10 V100" stroke="#fff" stroke-width="2" opacity=".6"/>'; }).join('') +
        '<text x="320" y="104" text-anchor="middle" fill="#fff" font-size="11" font-family="Arial" opacity=".85">football field = 360 ft (with end zones)</text>' +
        '<rect x="20" y="44" width="' + px + '" height="22" fill="#0f172a" opacity=".55" rx="4"/>' + A.car(20, 55, 90, A.COLORS.you, null, { scale: 0.9 }) + A.car(20 + px, 55, 90, '#94a3b8', null, { scale: 0.9 }) +
        '<text x="' + (20 + px / 2) + '" y="38" text-anchor="middle" fill="#fff" font-size="15" font-weight="700" font-family="Arial">' + ft + ' ft with eyes off the road</text></svg>';
      panel.innerHTML = 'At ' + v + ' mph you cover about <b>' + Math.round(v * 1.467) + ' feet every second</b>. Looking away for ' + s + ' seconds means ' + ft + ' feet, about <b>' + fields.toFixed(1) + ' football fields</b>, without seeing the road.';
    }
    sp.addEventListener('input', upd); se.addEventListener('input', upd);
    el.appendChild(pic);
    el.appendChild(h('div.slider-row', h('label', { text: 'Speed' }), sp, so));
    el.appendChild(h('div.slider-row', h('label', { text: 'Eyes off road' }), se, eo));
    el.appendChild(panel);
    upd();
  });

  void inner;
})();

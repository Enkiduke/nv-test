/* Drawing helpers for top-down road scenes and diagrams. All return SVG markup strings.
   Cars point "up" at rotation 0; rotate 90 to face east, 180 south, -90 west. */
(function () {
  'use strict';
  const DT = window.DT;
  const A = (DT.art = {});

  A.COLORS = { you: '#2563eb', red: '#dc2626', green: '#16a34a', orange: '#ea580c', purple: '#7c3aed', gray: '#64748b', teal: '#0d9488', yellow: '#eab308', black: '#1f2937' };

  A.car = function (x, y, rot, color, label, opt) {
    opt = opt || {};
    const s = opt.scale || 1;
    let g = '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + s + ')"' + (opt.cls ? ' class="' + opt.cls + '"' : '') + '>' +
      '<rect x="-10" y="-19" width="20" height="38" rx="6" fill="' + (color || A.COLORS.you) + '" stroke="rgba(0,0,0,.45)" stroke-width="1.2"/>' +
      '<rect x="-8" y="-10" width="16" height="8" rx="2" fill="#dbeafe" opacity=".95"/>' +
      '<rect x="-8" y="9" width="16" height="5" rx="2" fill="#dbeafe" opacity=".85"/>' +
      '<rect x="-8.5" y="-19" width="5" height="2.4" rx="1" fill="#fef08a"/><rect x="3.5" y="-19" width="5" height="2.4" rx="1" fill="#fef08a"/>' +
      '<rect x="-8.5" y="16.8" width="5" height="2.2" rx="1" fill="' + (opt.brake ? '#ff2d2d' : '#7f1d1d') + '"/><rect x="3.5" y="16.8" width="5" height="2.2" rx="1" fill="' + (opt.brake ? '#ff2d2d' : '#7f1d1d') + '"/>';
    if (opt.blinkL) g += '<circle cx="-9" cy="-17" r="3" fill="#f59e0b" class="blink"/><circle cx="-9" cy="17" r="3" fill="#f59e0b" class="blink"/>';
    if (opt.blinkR) g += '<circle cx="9" cy="-17" r="3" fill="#f59e0b" class="blink"/><circle cx="9" cy="17" r="3" fill="#f59e0b" class="blink"/>';
    if (opt.backup) g += '<rect x="-3" y="17" width="6" height="2" fill="#fff"/><path d="M-6 22 L0 30 L6 22" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7"/>';
    if (opt.siren) g += '<rect x="-7" y="-2" width="6" height="3" fill="#ef4444" class="blink"/><rect x="1" y="-2" width="6" height="3" fill="#3b82f6"/>';
    g += '</g>';
    if (label) g += '<g transform="translate(' + x + ' ' + y + ')"><circle r="9" fill="#fff" stroke="#111" stroke-width="1.5"/><text y="4.5" text-anchor="middle" font-size="12" font-weight="800" font-family="Arial" fill="#111">' + label + '</text></g>';
    return g;
  };

  A.truck = function (x, y, rot, color, opt) {
    opt = opt || {};
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ')">' +
      '<rect x="-13" y="-6" width="26" height="' + (opt.len || 92) + '" rx="2" fill="' + (color || '#e5e7eb') + '" stroke="#475569" stroke-width="1.5"/>' +
      '<rect x="-12" y="-30" width="24" height="22" rx="5" fill="' + (opt.cab || '#dc2626') + '" stroke="#475569" stroke-width="1.5"/>' +
      '<rect x="-10" y="-25" width="20" height="6" rx="2" fill="#dbeafe"/>' +
      '<rect x="-16" y="-20" width="3" height="5" fill="#334155"/><rect x="13" y="-20" width="3" height="5" fill="#334155"/></g>';
  };

  A.bus = function (x, y, rot, opt) {
    opt = opt || {};
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ')">' +
      '<rect x="-13" y="-40" width="26" height="80" rx="5" fill="#facc15" stroke="#854d0e" stroke-width="1.5"/>' +
      '<rect x="-10" y="-36" width="20" height="7" rx="2" fill="#1f2937"/>' +
      (opt.flashing ? '<circle cx="-9" cy="-41" r="3.2" fill="#ef4444" class="blink"/><circle cx="9" cy="-41" r="3.2" fill="#ef4444" class="blink"/><circle cx="-9" cy="41" r="3.2" fill="#ef4444" class="blink"/><circle cx="9" cy="41" r="3.2" fill="#ef4444" class="blink"/>' : '') +
      (opt.arm ? '<g transform="translate(-13 -28)"><rect x="-14" y="-4" width="14" height="8" fill="#dc2626"/><text x="-7" y="2.5" font-size="5" fill="#fff" text-anchor="middle" font-family="Arial" font-weight="700">STOP</text></g>' : '') +
      '</g>';
  };

  A.person = function (x, y, color, opt) {
    opt = opt || {};
    const s = opt.scale || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><circle r="7" fill="' + (color || '#f97316') + '" stroke="#111" stroke-width="1.2"/><circle r="3.4" fill="#7c2d12"/>' +
      (opt.cane ? '<path d="M5 2 L16 12" stroke="#fff" stroke-width="2.2"/><path d="M14 10 L16 12" stroke="#dc2626" stroke-width="2.4"/>' : '') + '</g>';
  };

  A.bike = function (x, y, rot, color) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ')"><rect x="-1.5" y="-14" width="3" height="28" rx="1.5" fill="#111"/><path d="M-7 -8 H7" stroke="#111" stroke-width="2"/>' +
      '<circle r="6" fill="' + (color || '#16a34a') + '" stroke="#111" stroke-width="1.2"/></g>';
  };

  A.arrowPath = function (d, color, opt) {
    opt = opt || {};
    const id = DT.uid('ah');
    return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="' + color + '"/></marker></defs>' +
      '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + (opt.w || 4) + '" stroke-linecap="round" ' + (opt.dash === false ? '' : 'stroke-dasharray="8 6"') + ' marker-end="url(#' + id + ')" opacity=".9"/>';
  };

  A.stopSign = function (x, y, s) {
    return '<g transform="translate(' + (x - 12 * (s || 1)) + ' ' + (y - 12 * (s || 1)) + ') scale(' + 0.24 * (s || 1) + ')">' + DT.signs.svg('stop', 100).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') + '</g>';
  };
  A.yieldSign = function (x, y, s) {
    return '<g transform="translate(' + (x - 12 * (s || 1)) + ' ' + (y - 12 * (s || 1)) + ') scale(' + 0.24 * (s || 1) + ')">' + DT.signs.svg('yield', 100).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') + '</g>';
  };
  A.signAt = function (id, x, y, size) {
    const k = (size || 24) / 100;
    return '<g transform="translate(' + (x - (size || 24) / 2) + ' ' + (y - (size || 24) / 2) + ') scale(' + k + ')">' + DT.signs.svg(id, 100).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') + '</g>';
  };
  A.light = function (x, y, state, rot) {
    // state: red | yellow | green | off ; small top-down signal head
    const col = { red: '#ef4444', yellow: '#facc15', green: '#22c55e' };
    let g = '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ')"><rect x="-6" y="-16" width="12" height="32" rx="3" fill="#111"/>';
    ['red', 'yellow', 'green'].forEach(function (c, i) {
      g += '<circle cy="' + (-10 + i * 10) + '" r="4" fill="' + (state === c ? col[c] : '#374151') + '"/>';
    });
    return g + '</g>';
  };

  // Four-way intersection on a 400x400 canvas. opts: {control: 'none'|'stop4'|'stop2'|'signal'|'yield2', center:'dash'|'double', crosswalks:true, extra:'', cars:[...], lanes:1}
  A.intersection = function (opts) {
    opts = opts || {};
    const R = 'var(--road)';
    let s = '<rect width="400" height="400" fill="var(--grass)"/>' +
      '<rect x="0" y="150" width="400" height="100" fill="#cbd5e1" opacity=".5"/><rect x="150" y="0" width="100" height="400" fill="#cbd5e1" opacity=".5"/>' +
      '<rect x="0" y="158" width="400" height="84" fill="' + R + '"/><rect x="158" y="0" width="84" height="400" fill="' + R + '"/>';
    // center lines
    const yl = '#facc15';
    if (opts.center === 'double') {
      s += '<path d="M0 198 H150 M0 202 H150 M250 198 H400 M250 202 H400 M198 0 V150 M202 0 V150 M198 250 V400 M202 250 V400" stroke="' + yl + '" stroke-width="2"/>';
    } else {
      s += '<path d="M0 200 H150 M250 200 H400 M200 0 V150 M200 250 V400" stroke="' + yl + '" stroke-width="2.5" stroke-dasharray="14 10"/>';
    }
    if (opts.crosswalks !== false) {
      const cw = function (x, y, w, hgt, horiz) {
        let r = '';
        for (let i = 0; i < 7; i++) r += horiz ? '<rect x="' + (x + i * 12) + '" y="' + y + '" width="7" height="' + hgt + '" fill="#f8fafc" opacity=".85"/>' : '<rect x="' + x + '" y="' + (y + i * 12) + '" width="' + w + '" height="7" fill="#f8fafc" opacity=".85"/>';
        return r;
      };
      s += cw(160, 136, 0, 14, true) + cw(160, 250, 0, 14, true) + cw(136, 160, 14, 0, false) + cw(250, 160, 14, 0, false);
      // stop lines
      s += '<path d="M202 268 H240 M160 132 H198 M268 160 V198 M132 202 V240" stroke="#f8fafc" stroke-width="4"/>';
    }
    const c = opts.control || 'none';
    if (c === 'stop4' || c === 'stop2') {
      s += A.stopSign(252, 280) + A.stopSign(148, 120);
      if (c === 'stop4') s += A.stopSign(280, 148) + A.stopSign(120, 252);
    }
    if (c === 'yield2') s += A.yieldSign(252, 280) + A.yieldSign(148, 120);
    if (c === 'signal') {
      const ns = opts.ns || 'green', ew = opts.ew || 'red';
      s += A.light(250, 270, ns) + A.light(150, 130, ns, 180) + A.light(270, 150, ew, -90) + A.light(130, 250, ew, 90);
    }
    s += opts.extra || '';
    (opts.cars || []).forEach(function (car) { s += A.placeCar(car); });
    (opts.after || []).forEach(function (x) { s += x; });
    return '<svg class="scene" viewBox="0 0 400 400" role="img" aria-label="' + DT.esc(opts.label || 'Intersection diagram') + '">' + s + '</svg>';
  };

  // Place a car by approach: from 'S' (heading north), 'N', 'E', 'W'. at: 'wait' (at stop line) | 'far' | 'in' (inside intersection)
  A.placeCar = function (car) {
    const pos = {
      S: { wait: [221, 290, 0], far: [221, 360, 0], in: [221, 215, 0] },
      N: { wait: [179, 110, 180], far: [179, 40, 180], in: [179, 185, 180] },
      E: { wait: [290, 179, -90], far: [360, 179, -90], in: [215, 179, -90] },
      W: { wait: [110, 221, 90], far: [40, 221, 90], in: [185, 221, 90] }
    }[car.from][car.at || 'wait'];
    let s = '';
    if (car.turn) {
      const paths = {
        S: { straight: 'M221 262 V120', left: 'M221 262 V215 Q221 179 180 179 H120', right: 'M221 262 Q221 221 262 221 H300' },
        N: { straight: 'M179 138 V280', left: 'M179 138 V185 Q179 221 220 221 H280', right: 'M179 138 Q179 179 138 179 H100' },
        E: { straight: 'M262 179 H120', left: 'M262 179 H215 Q179 179 179 220 V280', right: 'M262 179 Q221 179 221 138 V100' },
        W: { straight: 'M138 221 H280', left: 'M138 221 H185 Q221 221 221 180 V120', right: 'M138 221 Q179 221 179 262 V300' }
      };
      s += A.arrowPath(paths[car.from][car.turn], car.color || A.COLORS.you);
    }
    s += A.car(pos[0], pos[1], pos[2], car.color, car.label, { blinkL: car.turn === 'left', blinkR: car.turn === 'right', siren: car.siren });
    return s;
  };

  // Straight road segment (vertical) for lane-marking diagrams. lanes: array of separators between lanes
  // e.g. ['edge','dash-white','double-yellow','dash-white','edge'] for 4 lanes. Width per lane 60.
  A.road = function (seps, opts) {
    opts = opts || {};
    const H = opts.h || 260, W = (seps.length - 1) * 60 + 40;
    let s = '<rect width="' + W + '" height="' + H + '" fill="var(--grass)"/><rect x="20" width="' + (W - 40) + '" height="' + H + '" fill="var(--road)"/>';
    seps.forEach(function (k, i) {
      const x = 20 + i * 60;
      const L = function (dx, col, dash) { return '<path d="M' + (x + dx) + ' 0 V' + H + '" stroke="' + col + '" stroke-width="3" ' + (dash ? 'stroke-dasharray="' + dash + '"' : '') + '/>'; };
      if (k === 'edge') s += L(i === 0 ? 3 : -3, '#f8fafc');
      if (k === 'edge-yellow') s += L(3, '#facc15');
      if (k === 'dash-white') s += L(0, '#f8fafc', '18 16');
      if (k === 'solid-white') s += L(0, '#f8fafc');
      if (k === 'double-white') s += L(-3, '#f8fafc') + L(3, '#f8fafc');
      if (k === 'dash-yellow') s += L(0, '#facc15', '18 16');
      if (k === 'solid-yellow') s += L(0, '#facc15');
      if (k === 'double-yellow') s += L(-3, '#facc15') + L(3, '#facc15');
      if (k === 'solid-dash') s += L(-3, '#facc15') + L(3, '#facc15', '18 16'); // solid on left side
      if (k === 'dash-solid') s += L(-3, '#facc15', '18 16') + L(3, '#facc15');
    });
    s += opts.extra || '';
    return '<svg class="scene" viewBox="0 0 ' + W + ' ' + H + '" style="max-width:' + (opts.maxw || W * 1.3) + 'px" role="img" aria-label="' + DT.esc(opts.label || 'Road markings') + '">' + s + '</svg>';
  };

  // Simple figure wrapper with caption
  A.fig = function (svg, caption) {
    return '<figure class="fig">' + svg + (caption ? '<figcaption>' + caption + '</figcaption>' : '') + '</figure>';
  };
})();

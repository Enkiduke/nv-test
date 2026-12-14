/* Road sign library: original SVG drawings on a 100x100 canvas.
   DT.signs.svg(id, size) returns markup. DT.signs.list holds names, categories and meanings for drills.
   Speed limits accept any number: 'speed-45'. Advisory plaques: 'advisory-35'. */
(function () {
  'use strict';
  const DT = window.DT;

  const C = {
    red: '#c8102e', yellow: '#ffc72c', black: '#111', white: '#fff', green: '#00704a', blue: '#1f4e9c',
    brown: '#6b3e1e', orange: '#f47b20', school: '#c5e000'
  };
  const FONT = 'font-family="Arial, Helvetica, sans-serif" font-weight="700" text-anchor="middle"';

  function t(x, y, size, str, fill, extra) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + (fill || C.black) + '" ' + FONT + ' ' + (extra || '') + '>' + str + '</text>';
  }
  const shapes = {
    diamond: function (fill, edge) {
      return '<polygon points="50,1.5 98.5,50 50,98.5 1.5,50" fill="' + fill + '" stroke="#555" stroke-width="1"/>' +
        '<polygon points="50,6.5 93.5,50 50,93.5 6.5,50" fill="none" stroke="' + (edge || C.black) + '" stroke-width="2.6"/>';
    },
    octagon: function () {
      return '<polygon points="29.3,2 70.7,2 98,29.3 98,70.7 70.7,98 29.3,98 2,70.7 2,29.3" fill="' + C.red + '" stroke="#7a0a1c" stroke-width="1"/>' +
        '<polygon points="31.2,6.5 68.8,6.5 93.5,31.2 93.5,68.8 68.8,93.5 31.2,93.5 6.5,68.8 6.5,31.2" fill="none" stroke="#fff" stroke-width="2.6"/>';
    },
    rect: function (x, y, w, hh, fill, edge, r) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="' + (r == null ? 4 : r) + '" fill="' + fill + '" stroke="#555" stroke-width="1"/>' +
        '<rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="' + (w - 6) + '" height="' + (hh - 6) + '" rx="' + Math.max(0, (r == null ? 4 : r) - 1.5) + '" fill="none" stroke="' + (edge || C.black) + '" stroke-width="2"/>';
    },
    pentagon: function (fill) {
      return '<polygon points="50,2 97,38 97,98 3,98 3,38" fill="' + fill + '" stroke="#555" stroke-width="1"/>' +
        '<polygon points="50,7.5 92.5,40 92.5,93.5 7.5,93.5 7.5,40" fill="none" stroke="' + C.black + '" stroke-width="2.4"/>';
    }
  };

  // Pictograms
  const P = {
    arrowUp: function (tx) {
      return '<g transform="' + (tx || '') + '"><path d="M50 18 L68 40 H57 V82 H43 V40 H32 Z" fill="' + C.black + '"/></g>';
    },
    ped: function (x, y, s, fill) {
      s = s || 1; fill = fill || C.black;
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + fill + '" stroke="' + fill + '" stroke-linecap="round" stroke-linejoin="round">' +
        '<circle cx="2" cy="-22" r="5" stroke="none"/>' +
        '<path d="M1 -15 L-2 3" stroke-width="7" fill="none"/>' +
        '<path d="M-1 -12 L-10 -3 M1 -12 L9 -5 L13 1" stroke-width="4" fill="none"/>' +
        '<path d="M-2 2 L-9 20 M-2 2 L6 10 L8 21" stroke-width="5" fill="none"/></g>';
    },
    bike: function (x, y, s, fill) {
      s = s || 1; fill = fill || C.black;
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke="' + fill + '" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
        '<circle cx="-14" cy="10" r="9" stroke-width="3.5"/><circle cx="16" cy="10" r="9" stroke-width="3.5"/>' +
        '<path d="M-14 10 L-3 -6 L11 -6 L16 10 M-3 -6 L2 10 L11 -6 M-6 -10 H0 M11 -6 L9 -13 H14" stroke-width="3.5"/>' +
        '<circle cx="2" cy="-26" r="4.5" fill="' + fill + '" stroke="none"/>' +
        '<path d="M0 -20 L-3 -7 L4 2 M0 -18 L9 -11" stroke-width="4"/></g>';
    },
    car: function (x, y, s, fill, rot) {
      fill = fill || C.black;
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + (s || 1) + ')" fill="' + fill + '">' +
        '<path d="M-16 4 L-13 -5 Q-12 -8 -8 -8 H8 Q12 -8 13 -5 L16 4 Q18 5 18 8 V12 H-18 V8 Q-18 5 -16 4 Z"/>' +
        '<rect x="-15" y="11" width="7" height="6" rx="2"/><rect x="8" y="11" width="7" height="6" rx="2"/>' +
        '<path d="M-10 3 L-8 -4 H8 L10 3 Z" fill="' + C.yellow + '" opacity=".9"/></g>';
    },
    deer: function () {
      return '<g fill="' + C.black + '"><path d="M27 52 Q30 44 40 42 L60 41 Q66 40 69 35 L72 30 L75 31 L73 38 Q72 43 70 46 L69 52 L66 52 L66 47 Q62 50 60 52 L61 66 L57 66 L56 54 L44 54 L41 66 L37 66 L38 54 Q32 55 30 60 L28 66 L24 66 L27 56 Z"/>' +
        '<path d="M72 30 L69 21 M72 30 L76 22 M69 25 L65 22 M75 25 L79 23" stroke="' + C.black + '" stroke-width="2.4" stroke-linecap="round" fill="none"/>' +
        '<path d="M75 33 L81 35 L76 37 Z"/></g>';
    },
    cow: function () {
      return '<g fill="' + C.black + '"><path d="M24 44 Q24 38 31 38 H62 L66 34 H72 L78 40 L77 46 L72 47 L70 52 L66 54 V67 H62 V56 H38 V67 H34 V56 Q28 55 26 52 L24 50 Z"/>' +
        '<path d="M24 44 Q19 47 20 56" stroke="' + C.black + '" stroke-width="2.4" fill="none"/>' +
        '<path d="M66 34 L63 29 M72 34 L75 29" stroke="' + C.black + '" stroke-width="2.4" stroke-linecap="round"/></g>';
    },
    children: function (fill) {
      return P.ped(40, 58, 1.05, fill) + P.ped(60, 62, 0.85, fill);
    },
    trafficLight: function () {
      return '<rect x="40" y="22" width="20" height="56" rx="5" fill="' + C.black + '"/>' +
        '<circle cx="50" cy="33" r="6" fill="' + C.red + '"/><circle cx="50" cy="50" r="6" fill="' + C.yellow + '"/><circle cx="50" cy="67" r="6" fill="#16a34a"/>';
    },
    wheelchair: function (x, y, s, fill) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="none" stroke="' + fill + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' +
        '<circle cx="-4" cy="-30" r="5" fill="' + fill + '" stroke="none"/><path d="M-6 -20 V2 H12 L18 18 H24"/><path d="M-6 -10 H8"/>' +
        '<path d="M-14 -6 A16 16 0 1 0 10 14"/></g>';
    }
  };

  const slash = '<circle cx="50" cy="50" r="33" fill="none" stroke="' + C.red + '" stroke-width="7"/><path d="M27 27 L73 73" stroke="' + C.red + '" stroke-width="7"/>';
  function regPanel(inner) { return shapes.rect(6, 6, 88, 88, C.white, C.black) + inner; }
  function textRect(lines, fill, color, edge, h) {
    const H = h || 70;
    const y0 = 50 - H / 2;
    let s = shapes.rect(4, y0, 92, H, fill, edge || color);
    const lh = H / (lines.length + 0.6);
    lines.forEach(function (ln, i) {
      const size = ln.length > 9 ? 12 : ln.length > 6 ? 14 : 17;
      s += t(50, y0 + lh * (i + 1) + size * 0.25, size, ln, color);
    });
    return s;
  }

  const list = [
    // ----- Regulatory -----
    { id: 'stop', name: 'Stop', cat: 'Regulatory', means: 'Come to a complete stop at the stop line, before the crosswalk, or before the intersection. Go only when it is safe and you have yielded to pedestrians and cross traffic.',
      draw: function () { return shapes.octagon() + t(50, 60, 27, 'STOP', '#fff', 'letter-spacing="0.5"'); } },
    { id: 'yield', name: 'Yield', cat: 'Regulatory', means: 'Slow down and be ready to stop. Let pedestrians and traffic on the cross road go first. You do not have to stop if the way is clear.',
      draw: function () {
        return '<polygon points="3,8 97,8 50,94" fill="' + C.red + '" stroke="#7a0a1c" stroke-width="1"/><polygon points="21,18 79,18 50,72" fill="#fff"/>' + t(50, 37, 13.5, 'YIELD', C.red);
      } },
    { id: 'do-not-enter', name: 'Do Not Enter', cat: 'Regulatory', means: 'You may not enter this road or ramp. You are about to go the wrong way into one-way traffic.',
      draw: function () {
        return shapes.rect(4, 4, 92, 92, '#fff', '#fff', 6) + '<circle cx="50" cy="50" r="42" fill="' + C.red + '"/><rect x="18" y="44" width="64" height="12" fill="#fff"/>' +
          t(50, 33, 11, 'DO NOT', '#fff') + t(50, 75, 11, 'ENTER', '#fff');
      } },
    { id: 'wrong-way', name: 'Wrong Way', cat: 'Regulatory', means: 'You are driving against traffic. Stop, pull to the side safely, and turn around or back out.',
      draw: function () { return textRect(['WRONG', 'WAY'], C.red, '#fff', '#fff', 60); } },
    { id: 'speed', name: 'Speed Limit', cat: 'Regulatory', means: 'The maximum legal speed in ideal conditions. Nevada\'s Basic Rule still requires a slower speed when traffic, weather or the road make it unsafe.',
      draw: function (n) {
        return shapes.rect(15, 2, 70, 96, '#fff', C.black) + t(50, 22, 12.5, 'SPEED') + t(50, 37, 12.5, 'LIMIT') + t(50, 81, 38, n || '25');
      } },
    { id: 'no-u-turn', name: 'No U-Turn', cat: 'Regulatory', means: 'U-turns are not allowed here.',
      draw: function () {
        return regPanel('<path d="M38 78 V42 Q38 26 52 26 Q66 26 66 42 V54" fill="none" stroke="#111" stroke-width="8"/><path d="M56 52 H76 L66 66 Z" fill="#111"/>' + slash);
      } },
    { id: 'no-left', name: 'No Left Turn', cat: 'Regulatory', means: 'Left turns are not allowed here.',
      draw: function () {
        return regPanel('<path d="M58 80 V48 Q58 40 50 40 H36" fill="none" stroke="#111" stroke-width="8"/><path d="M38 28 V52 L24 40 Z" fill="#111"/>' + slash);
      } },
    { id: 'no-right', name: 'No Right Turn', cat: 'Regulatory', means: 'Right turns are not allowed here.',
      draw: function () {
        return regPanel('<path d="M42 80 V48 Q42 40 50 40 H64" fill="none" stroke="#111" stroke-width="8"/><path d="M62 28 V52 L76 40 Z" fill="#111"/>' + slash);
      } },
    { id: 'no-turn-red', name: 'No Turn on Red', cat: 'Regulatory', means: 'You may not turn right (or left from a one-way to a one-way) while the light is red. Wait for green.',
      draw: function () { return shapes.rect(12, 4, 76, 92, '#fff', C.black) + t(50, 30, 15, 'NO TURN') + t(50, 52, 15, 'ON') + '<circle cx="50" cy="73" r="13" fill="' + C.red + '"/>'; } },
    { id: 'one-way', name: 'One Way', cat: 'Regulatory', means: 'Traffic on this street moves only in the direction of the arrow.',
      draw: function () {
        return '<rect x="2" y="28" width="96" height="44" rx="3" fill="#111"/><path d="M8 50 H70 V40 L92 50 L70 60 V50" fill="#fff"/><rect x="8" y="42" width="62" height="16" fill="#fff"/>' + t(42, 55, 13, 'ONE WAY', '#111');
      } },
    { id: 'keep-right', name: 'Keep Right', cat: 'Regulatory', means: 'Stay to the right of the island, median or obstruction ahead.',
      draw: function () {
        return shapes.rect(12, 4, 76, 92, '#fff', C.black) + '<rect x="30" y="34" width="18" height="50" rx="9" fill="#111"/>' +
          '<path d="M44 26 Q66 30 64 52 V70" fill="none" stroke="#111" stroke-width="7"/><path d="M54 66 H74 L64 82 Z" fill="#111"/>';
      } },
    { id: 'do-not-pass', name: 'Do Not Pass', cat: 'Regulatory', means: 'Passing other vehicles is not allowed on this stretch of road.',
      draw: function () { return textRect(['DO NOT', 'PASS'], '#fff', C.black, C.black, 78); } },
    { id: 'pass-with-care', name: 'Pass With Care', cat: 'Regulatory', means: 'The no-passing zone has ended. You may pass if it is safe and legal.',
      draw: function () { return textRect(['PASS', 'WITH', 'CARE'], '#fff', C.black, C.black, 86); } },
    { id: 'slower-traffic', name: 'Slower Traffic Keep Right', cat: 'Regulatory', means: 'If you are driving slower than other traffic, use the right lane so others can pass on the left.',
      draw: function () { return textRect(['SLOWER', 'TRAFFIC', 'KEEP RIGHT'], '#fff', C.black, C.black, 86); } },
    { id: 'left-lane-turn', name: 'Left Lane Must Turn Left', cat: 'Regulatory', means: 'Drivers in the left lane must turn left at the next intersection. Do not go straight from this lane.',
      draw: function () { return textRect(['LEFT LANE', 'MUST', 'TURN LEFT'], '#fff', C.black, C.black, 86); } },
    { id: 'no-parking', name: 'No Parking', cat: 'Regulatory', means: 'You may not park in the area shown by the sign.',
      draw: function () { return regPanel(t(50, 66, 44, 'P') + slash); } },
    { id: 'hov', name: 'HOV Lane 2+ Only', cat: 'Regulatory', means: 'This carpool lane is only for vehicles carrying 2 or more people (and motorcycles) during the posted hours.',
      draw: function () {
        return shapes.rect(10, 4, 80, 92, '#fff', C.black) + '<polygon points="50,14 64,32 50,50 36,32" fill="none" stroke="#111" stroke-width="3.5"/>' +
          t(50, 70, 17, '2+') + t(50, 88, 13, 'ONLY');
      } },
    { id: 'road-closed', name: 'Road Closed', cat: 'Regulatory', means: 'The road is closed to through traffic. Never drive around road-closed barricades.',
      draw: function () { return textRect(['ROAD', 'CLOSED'], '#fff', C.black, C.black, 62); } },
    { id: 'handicap', name: 'Disabled Parking', cat: 'Regulatory', means: 'Reserved for vehicles with a valid disabled placard or plate, with the qualifying person in the vehicle. The minimum fine for misuse in Nevada is $250.',
      draw: function () { return shapes.rect(6, 6, 88, 88, C.blue, '#fff') + P.wheelchair(48, 58, 1.15, '#fff'); } },

    // ----- Warning -----
    { id: 'curve-right', name: 'Curve Ahead', cat: 'Warning', means: 'The road curves ahead in the direction shown. Slow down before you reach the curve.',
      draw: function () { return shapes.diamond(C.yellow) + '<path d="M40 82 V58 Q40 40 58 33" fill="none" stroke="#111" stroke-width="8"/><path d="M52 22 L72 30 L58 44 Z" fill="#111"/>'; } },
    { id: 'sharp-turn', name: 'Sharp Turn', cat: 'Warning', means: 'A sharp (90-degree) turn is ahead. Slow down to the advisory speed if one is posted.',
      draw: function () { return shapes.diamond(C.yellow) + '<path d="M42 80 V44 H62" fill="none" stroke="#111" stroke-width="8"/><path d="M60 32 L76 44 L60 56 Z" fill="#111"/>'; } },
    { id: 'winding', name: 'Winding Road', cat: 'Warning', means: 'A series of curves is ahead. Slow down and stay in your lane.',
      draw: function () { return shapes.diamond(C.yellow) + '<path d="M44 84 Q34 74 44 64 Q56 54 46 44 Q38 36 50 28" fill="none" stroke="#111" stroke-width="7"/><path d="M42 26 L58 18 L58 36 Z" fill="#111"/>'; } },
    { id: 'merge', name: 'Merge', cat: 'Warning', means: 'Traffic from another lane will join your road. Be ready to adjust speed and let vehicles merge smoothly.',
      draw: function () { return shapes.diamond(C.yellow) + P.arrowUp('translate(4 2)') + '<path d="M32 76 Q36 58 52 52" fill="none" stroke="#111" stroke-width="7"/>'; } },
    { id: 'lane-ends', name: 'Lane Ends', cat: 'Warning', means: 'The right lane ends ahead. Drivers in that lane must merge left when it is safe.',
      draw: function () { return shapes.diamond(C.yellow) + '<path d="M38 82 V22" stroke="#111" stroke-width="7"/><path d="M62 82 V54 Q62 44 52 36 V22" fill="none" stroke="#111" stroke-width="7"/><path d="M50 82 V74 M50 66 V58" stroke="#111" stroke-width="3"/>'; } },
    { id: 'two-way', name: 'Two-Way Traffic', cat: 'Warning', means: 'You are leaving a one-way road. Traffic ahead travels in both directions.',
      draw: function () { return shapes.diamond(C.yellow) + '<path d="M38 80 V36 M30 40 L38 24 L46 40 Z M62 20 V64 M54 60 L62 76 L70 60 Z" stroke="#111" stroke-width="7" fill="#111" stroke-linejoin="round"/>'; } },
    { id: 'divided', name: 'Divided Highway Begins', cat: 'Warning', means: 'A median will separate the two directions of traffic ahead. Keep right.',
      draw: function () { return shapes.diamond(C.yellow) + '<path d="M44 84 V62 Q44 52 34 46 V22 M56 84 V62 Q56 52 66 46 V22" fill="none" stroke="#111" stroke-width="7"/><rect x="46" y="22" width="8" height="24" rx="4" fill="#111"/>'; } },
    { id: 'signal-ahead', name: 'Signal Ahead', cat: 'Warning', means: 'A traffic signal is ahead, often just past a curve or hill. Be prepared to stop.',
      draw: function () { return shapes.diamond(C.yellow) + P.trafficLight(); } },
    { id: 'stop-ahead', name: 'Stop Ahead', cat: 'Warning', means: 'A stop sign is ahead. Begin slowing down.',
      draw: function () {
        return shapes.diamond(C.yellow) + '<g transform="translate(50 60) scale(.34) translate(-50 -50)">' + shapes.octagon() + '</g>' + '<path d="M50 20 L60 34 H40 Z" fill="#111"/><rect x="46" y="32" width="8" height="12" fill="#111"/>';
      } },
    { id: 'yield-ahead', name: 'Yield Ahead', cat: 'Warning', means: 'A yield sign is ahead. Be ready to slow down or stop.',
      draw: function () {
        return shapes.diamond(C.yellow) + '<polygon points="32,50 68,50 50,80" fill="' + C.red + '"/><polygon points="40,54 60,54 50,72" fill="#fff"/><path d="M50 20 L60 34 H40 Z" fill="#111"/><rect x="46" y="32" width="8" height="12" fill="#111"/>';
      } },
    { id: 'slippery', name: 'Slippery When Wet', cat: 'Warning', means: 'The road surface becomes slippery when wet. Slow down, increase following distance and avoid sudden moves.',
      draw: function () { return shapes.diamond(C.yellow) + P.car(50, 38, 1, '#111', -14) + '<path d="M34 76 Q38 66 32 58 M50 80 Q54 70 48 62 M66 76 Q70 66 64 58" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round"/>'; } },
    { id: 'deer', name: 'Deer Crossing', cat: 'Warning', means: 'Deer often cross here, especially at dawn and dusk. Slow down and scan the roadsides.',
      draw: function () { return shapes.diamond(C.yellow) + P.deer(); } },
    { id: 'cattle', name: 'Cattle Crossing / Open Range', cat: 'Warning', means: 'Livestock may be on or near the road. Much of rural Nevada is open range, where cattle can wander onto the highway.',
      draw: function () { return shapes.diamond(C.yellow) + P.cow(); } },
    { id: 'ped-xing', name: 'Pedestrian Crossing', cat: 'Warning', means: 'Watch for people crossing. Be ready to yield.',
      draw: function () { return shapes.diamond(C.yellow) + P.ped(50, 54, 1.25); } },
    { id: 'bike-xing', name: 'Bicycle Crossing', cat: 'Warning', means: 'Bicycles often cross or share the road here. Give at least 3 feet when passing.',
      draw: function () { return shapes.diamond(C.yellow) + P.bike(50, 56, 1.05); } },
    { id: 'hill', name: 'Steep Hill / Downgrade', cat: 'Warning', means: 'A steep downhill grade is ahead. Check your brakes, slow down, and use a lower gear.',
      draw: function () {
        return shapes.diamond(C.yellow) + '<path d="M18 70 L82 50 V70 Z" fill="#111"/>' + '<g transform="translate(46 47) rotate(-17)"><rect x="-14" y="-14" width="20" height="12" fill="#111"/><rect x="6" y="-10" width="9" height="8" fill="#111"/><circle cx="-9" cy="0" r="3.5" fill="#111"/><circle cx="10" cy="0" r="3.5" fill="#111"/></g>';
      } },
    { id: 'low-clearance', name: 'Low Clearance', cat: 'Warning', means: 'An overpass or structure ahead has limited height. Tall vehicles must find another route.',
      draw: function () {
        return shapes.diamond(C.yellow) + t(50, 58, 17, '12\'6"') + '<path d="M50 20 L58 32 H42 Z M50 80 L58 68 H42 Z" fill="#111"/>';
      } },
    { id: 'narrows', name: 'Road Narrows', cat: 'Warning', means: 'The road becomes narrower ahead. Slow down and watch for oncoming vehicles.',
      draw: function () { return shapes.diamond(C.yellow) + '<path d="M34 84 V64 Q34 56 42 48 V18 M66 84 V64 Q66 56 58 48 V18" fill="none" stroke="#111" stroke-width="7"/>'; } },
    { id: 'crossroad', name: 'Crossroad Ahead', cat: 'Warning', means: 'Another road crosses yours ahead. Watch for vehicles entering from either side.',
      draw: function () { return shapes.diamond(C.yellow) + '<path d="M50 18 V82 M22 50 H78" stroke="#111" stroke-width="9"/>'; } },
    { id: 'side-road', name: 'Side Road', cat: 'Warning', means: 'A side road enters from the direction shown. Watch for vehicles entering or turning.',
      draw: function () { return shapes.diamond(C.yellow) + '<path d="M46 18 V82 M46 46 L76 34" stroke="#111" stroke-width="9"/>'; } },
    { id: 't-junction', name: 'T-Intersection', cat: 'Warning', means: 'The road ends ahead. You must turn left or right.',
      draw: function () { return shapes.diamond(C.yellow) + '<path d="M50 80 V36 M22 36 H78" stroke="#111" stroke-width="9"/>'; } },
    { id: 'roundabout', name: 'Roundabout Ahead', cat: 'Warning', means: 'A roundabout is ahead. Slow down, yield to traffic already circling, and travel counterclockwise.',
      draw: function () {
        return shapes.diamond(C.yellow) +
          '<g fill="none" stroke="#111" stroke-width="6"><path d="M66 46 A17 17 0 0 0 42 34"/><path d="M38 40 A17 17 0 0 0 46 66"/><path d="M54 67 A17 17 0 0 0 67 53"/></g>' +
          '<g fill="#111"><path d="M46 26 L36 34 L48 40 Z"/><path d="M38 64 L48 74 L52 62 Z"/><path d="M74 54 L68 42 L60 52 Z"/></g>';
      } },
    { id: 'advisory', name: 'Advisory Speed', cat: 'Warning', means: 'A recommended safe speed for a curve or exit. It is posted under a warning sign and is not the legal limit, but going faster is risky.',
      draw: function (n) { return shapes.rect(12, 12, 76, 76, C.yellow, C.black) + t(50, 54, 28, n || '35') + t(50, 76, 13, 'MPH'); } },
    { id: 'chevron', name: 'Chevron Alignment', cat: 'Warning', means: 'Marks a sharp curve. The chevrons point in the direction the road turns.',
      draw: function () { return shapes.rect(18, 4, 64, 92, C.yellow, C.yellow) + '<path d="M36 20 L60 50 L36 80 H50 L74 50 L50 20 Z" fill="#111"/>'; } },
    { id: 'warning-ex', name: 'General Warning', cat: 'Warning', means: 'A yellow diamond warns of a hazard or change ahead. Slow down and look for the reason.',
      draw: function () { return shapes.diamond(C.yellow) + '<rect x="45" y="24" width="10" height="36" rx="3" fill="#111"/><circle cx="50" cy="71" r="6" fill="#111"/>'; } },
    { id: 'no-passing', name: 'No Passing Zone', cat: 'Warning', means: 'Pennant-shaped: marks the start of a no-passing zone. It is placed on the left side of the road.',
      draw: function () {
        return '<polygon points="2,20 98,50 2,80" fill="' + C.yellow + '" stroke="#555"/><polygon points="7,26 84,50 7,74" fill="none" stroke="#111" stroke-width="2.4"/>' +
          t(30, 44, 8.5, 'NO') + t(32, 54, 8.5, 'PASSING') + t(30, 64, 8.5, 'ZONE');
      } },

    // ----- School -----
    { id: 'school', name: 'School Zone / School Crossing', cat: 'School', means: 'Five-sided (pentagon) signs mark school zones and crossings. Slow down; the school speed limit is 15 or 25 mph when in effect.',
      draw: function () { return shapes.pentagon(C.school) + P.children(); } },
    { id: 'school-speed', name: 'School Speed Limit', cat: 'School', means: 'The lower speed applies during the posted times or while lights flash, usually from a half hour before school starts to a half hour after it ends.',
      draw: function () {
        return shapes.rect(14, 2, 72, 96, '#fff', C.black) + '<rect x="17" y="5" width="66" height="18" fill="' + C.school + '"/>' + t(50, 19, 12, 'SCHOOL') + t(50, 39, 11, 'SPEED') + t(50, 52, 11, 'LIMIT') + t(50, 82, 30, '15');
      } },

    // ----- Railroad -----
    { id: 'rr-advance', name: 'Railroad Crossing Ahead', cat: 'Railroad', means: 'Round yellow sign: a railroad crossing is ahead. Slow down, look and listen, and be ready to stop.',
      draw: function () {
        return '<circle cx="50" cy="50" r="47" fill="' + C.yellow + '" stroke="#555"/><circle cx="50" cy="50" r="42.5" fill="none" stroke="#111" stroke-width="2.4"/>' +
          '<path d="M22 22 L78 78 M78 22 L22 78" stroke="#111" stroke-width="7"/>' + t(28, 58, 18, 'R') + t(72, 58, 18, 'R');
      } },
    { id: 'crossbuck', name: 'Railroad Crossbuck', cat: 'Railroad', means: 'Marks the tracks themselves. Treat it like a yield sign: yield to any train, and stop if one is coming.',
      draw: function () {
        return '<g transform="rotate(35 50 50)"><rect x="2" y="41" width="96" height="18" fill="#fff" stroke="#111" stroke-width="2"/>' + t(23, 54, 10, 'RAIL') + t(77, 54, 10, 'ROAD') + '</g>' +
          '<g transform="rotate(-35 50 50)"><rect x="2" y="41" width="96" height="18" fill="#fff" stroke="#111" stroke-width="2"/>' + t(23, 54, 10, 'CROSS') + t(77, 54, 10, 'ING') + '</g>' +
          '<rect x="41" y="41" width="18" height="18" fill="#fff" transform="rotate(35 50 50)" opacity="0"/>';
      } },

    // ----- Work zone -----
    { id: 'road-work', name: 'Road Work Ahead', cat: 'Work Zone', means: 'Orange signs mark work zones. Slow down, watch for workers and equipment, and follow flaggers. Fines double in work zones.',
      draw: function () { return shapes.diamond(C.orange) + t(50, 40, 12, 'ROAD') + t(50, 55, 12, 'WORK') + t(50, 70, 12, 'AHEAD'); } },
    { id: 'flagger', name: 'Flagger Ahead', cat: 'Work Zone', means: 'A person is directing traffic ahead. Be ready to stop and obey their STOP/SLOW paddle.',
      draw: function () {
        return shapes.diamond(C.orange) + P.ped(46, 60, 1.05) + '<path d="M58 50 L64 30" stroke="#111" stroke-width="3"/><rect x="60" y="20" width="14" height="14" fill="#111"/>';
      } },
    { id: 'workers', name: 'Workers Ahead', cat: 'Work Zone', means: 'People are working on or near the road. Slow down and give them room.',
      draw: function () { return shapes.diamond(C.orange) + P.ped(44, 56, 1.1) + '<path d="M54 54 L70 70 M62 52 L72 56" stroke="#111" stroke-width="4" stroke-linecap="round"/><path d="M28 74 Q40 66 52 74 Z" fill="#111"/>'; } },
    { id: 'detour', name: 'Detour', cat: 'Work Zone', means: 'The normal route is closed. Follow the detour signs to get around the closure.',
      draw: function () { return '<rect x="2" y="30" width="96" height="40" rx="3" fill="' + C.orange + '" stroke="#555"/><rect x="5" y="33" width="90" height="34" rx="2" fill="none" stroke="#111" stroke-width="2"/>' + t(42, 57, 17, 'DETOUR') + '<path d="M78 42 L90 50 L78 58 Z" fill="#111"/>'; } },

    // ----- Guide & services -----
    { id: 'interstate', name: 'Interstate Route Marker', cat: 'Guide', means: 'Shield-shaped signs mark route numbers. This blue and red shield marks an Interstate highway.',
      draw: function (n) {
        return '<path d="M10 18 Q30 22 50 10 Q70 22 90 18 Q96 56 50 94 Q4 56 10 18 Z" fill="' + C.blue + '" stroke="#fff" stroke-width="3"/>' +
          '<path d="M10 18 Q30 22 50 10 Q70 22 90 18 L91 32 H9 Z" fill="' + C.red + '"/>' + t(50, 28, 9, 'INTERSTATE', '#fff') + t(50, 70, 30, n || '80', '#fff');
      } },
    { id: 'us-route', name: 'U.S. Route Marker', cat: 'Guide', means: 'Marks a U.S. highway route. US 95 runs the length of Nevada.',
      draw: function (n) {
        return '<rect x="6" y="6" width="88" height="88" fill="#111" rx="4"/><path d="M18 14 H82 Q80 26 86 36 Q78 70 50 88 Q22 70 14 36 Q20 26 18 14 Z" fill="#fff"/>' + t(50, 62, 30, n || '95');
      } },
    { id: 'exit', name: 'Exit / Guide Sign', cat: 'Guide', means: 'Green signs give directions: exits, destinations and distances.',
      draw: function (n) {
        return '<rect x="2" y="18" width="96" height="64" rx="5" fill="' + C.green + '" stroke="#fff" stroke-width="2.5"/><rect x="58" y="10" width="38" height="16" rx="3" fill="' + C.green + '" stroke="#fff" stroke-width="2"/>' +
          t(77, 22, 9, 'EXIT ' + (n || '42'), '#fff') + t(50, 48, 13, 'Carson City', '#fff') + '<path d="M70 58 L84 70 H76 V78 H64 V70 H56 Z" fill="#fff" transform="rotate(45 70 68)"/>';
      } },
    { id: 'hospital', name: 'Hospital', cat: 'Services', means: 'Blue signs show driver services such as hospitals, gas, food and lodging.',
      draw: function () { return shapes.rect(6, 6, 88, 88, C.blue, '#fff') + t(50, 70, 56, 'H', '#fff'); } },
    { id: 'gas', name: 'Gas Station', cat: 'Services', means: 'Blue service sign: fuel is available at the next exit.',
      draw: function () {
        return shapes.rect(6, 6, 88, 88, C.blue, '#fff') + '<rect x="30" y="24" width="28" height="54" rx="3" fill="#fff"/><rect x="35" y="30" width="18" height="14" fill="' + C.blue + '"/>' +
          '<path d="M58 34 H66 Q70 34 70 40 V66 Q70 70 66 70" fill="none" stroke="#fff" stroke-width="4"/><rect x="26" y="76" width="36" height="6" fill="#fff"/>';
      } },
    { id: 'camping', name: 'Camping / Recreation', cat: 'Recreation', means: 'Brown signs point to parks, campgrounds and scenic or recreation areas.',
      draw: function () { return shapes.rect(6, 6, 88, 88, C.brown, '#fff') + '<path d="M50 22 L80 76 H20 Z" fill="#fff"/><path d="M50 50 L60 76 H40 Z" fill="' + C.brown + '"/>'; } },

    // ----- Icons used for lesson cards (not part of drills) -----
    { id: 'nv-plate', icon: true, draw: function () {
      return '<rect x="4" y="22" width="92" height="56" rx="7" fill="#fff" stroke="#1f4e9c" stroke-width="3"/><path d="M4 66 Q30 52 50 62 Q70 72 96 58 V71 Q96 78 89 78 H11 Q4 78 4 71 Z" fill="#f2b134"/>' +
        t(50, 38, 11, 'NEVADA', '#1f4e9c') + t(50, 60, 17, 'DRIVE', '#111');
    } },
    { id: 'seatbelt', icon: true, draw: function () {
      return '<circle cx="50" cy="50" r="46" fill="#1f4e9c"/><circle cx="50" cy="26" r="9" fill="#fff"/><path d="M30 84 V52 Q30 40 42 40 H58 Q70 40 70 52 V84 Z" fill="#fff"/><path d="M36 40 L66 80" stroke="' + C.red + '" stroke-width="7"/>';
    } },
    { id: 'clipboard', icon: true, draw: function () {
      return '<rect x="18" y="12" width="64" height="82" rx="6" fill="#a16207"/><rect x="24" y="20" width="52" height="68" fill="#fff"/><rect x="36" y="6" width="28" height="14" rx="4" fill="#475569"/>' +
        '<path d="M32 38 l5 5 9-9 M32 56 l5 5 9-9 M32 74 l5 5 9-9" fill="none" stroke="#16a34a" stroke-width="4"/><path d="M52 40 H68 M52 58 H68 M52 76 H68" stroke="#94a3b8" stroke-width="4"/>';
    } },
    { id: 'radar', icon: true, draw: function () {
      return '<circle cx="50" cy="50" r="46" fill="#0f172a"/>' + P.car(50, 66, 1.3, '#38bdf8') + '<path d="M26 40 Q50 14 74 40 M34 46 Q50 28 66 46" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>';
    } },
    { id: 'dash', icon: true, draw: function () {
      return '<circle cx="50" cy="56" r="42" fill="#0f172a"/><path d="M18 64 A34 34 0 0 1 82 64" fill="none" stroke="#475569" stroke-width="6"/><path d="M18 64 A34 34 0 0 1 62 28" fill="none" stroke="#22c55e" stroke-width="6"/>' +
        '<path d="M50 60 L70 34" stroke="#f97316" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="60" r="5" fill="#fff"/>' + t(50, 86, 12, '65', '#fff');
    } },
    { id: 'wheel', icon: true, draw: function () {
      return '<circle cx="50" cy="50" r="42" fill="none" stroke="#334155" stroke-width="10"/><circle cx="50" cy="50" r="10" fill="#334155"/><path d="M10 50 H40 M60 50 H90 M50 60 V90" stroke="#334155" stroke-width="8"/>' +
        '<circle cx="12" cy="44" r="6" fill="#f59e0b"/><circle cx="88" cy="44" r="6" fill="#f59e0b"/>';
    } },
    { id: 'eye', icon: true, draw: function () {
      return '<path d="M4 50 Q50 0 96 50 Q50 100 4 50 Z" fill="#fff" stroke="#0f172a" stroke-width="4"/><circle cx="50" cy="50" r="18" fill="#2563eb"/><circle cx="50" cy="50" r="8" fill="#0f172a"/><circle cx="44" cy="44" r="4" fill="#fff"/>';
    } },
    { id: 'space', icon: true, draw: function () {
      return '<rect x="18" y="4" width="64" height="92" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="3" stroke-dasharray="7 5"/>' +
        '<rect x="34" y="24" width="32" height="52" rx="8" fill="#2563eb"/><rect x="38" y="34" width="24" height="10" rx="2" fill="#bfdbfe"/><rect x="38" y="60" width="24" height="7" rx="2" fill="#bfdbfe"/>';
    } },
    { id: 'phone', icon: true, draw: function () {
      return '<rect x="30" y="8" width="40" height="84" rx="7" fill="#0f172a"/><rect x="34" y="16" width="32" height="62" fill="#38bdf8"/>' + slash;
    } },
    { id: 'wrench', icon: true, draw: function () {
      return '<circle cx="50" cy="50" r="46" fill="#334155"/><g transform="rotate(45 50 50)" fill="#f8fafc"><rect x="44" y="34" width="12" height="52" rx="5"/><path d="M36 14 A16 16 0 1 0 64 14 V28 H56 V12 H44 V28 H36 Z"/></g>';
    } },
    { id: 'pass-lines', icon: true, draw: function () {
      return '<rect x="8" y="2" width="84" height="96" rx="6" fill="#475569"/><path d="M45 6 V94" stroke="#facc15" stroke-width="4"/><path d="M55 6 V94" stroke="#facc15" stroke-width="4" stroke-dasharray="12 10"/><path d="M14 6 V94 M86 6 V94" stroke="#fff" stroke-width="3"/>';
    } },
    { id: 'no-alcohol', icon: true, draw: function () {
      return '<circle cx="50" cy="50" r="44" fill="#fff"/><path d="M44 22 H56 V36 Q64 42 64 52 V78 H36 V52 Q36 42 44 36 Z" fill="#7c2d12"/>' + P.car(50, 70, 0.9, '#111') + slash;
    } },
    { id: 'parking', icon: true, draw: function () { return shapes.rect(10, 6, 80, 88, C.blue, '#fff') + t(50, 72, 64, 'P', '#fff'); } }
  ];

  const byId = {};
  list.forEach(function (s) { byId[s.id] = s; });

  function svg(id, size, label) {
    let base = id, arg;
    const m = /^(speed|advisory|interstate|us-route|exit)-(\w+)$/.exec(id);
    if (m) { base = m[1]; arg = m[2]; }
    const s = byId[base];
    if (!s) return '<span class="muted">[sign ' + DT.esc(id) + ']</span>';
    const name = label || (s.icon ? '' : s.name + (arg ? ' ' + arg : ''));
    return '<svg class="sign" viewBox="0 0 100 100" width="' + (size || 120) + '" height="' + (size || 120) + '"' +
      (name ? ' role="img" aria-label="' + DT.esc(name + ' sign') + '"' : ' aria-hidden="true"') + '>' + s.draw(arg) + '</svg>';
  }

  DT.signs = {
    svg: svg,
    get: function (id) { return byId[id]; },
    list: list.filter(function (s) { return !s.icon; }),
    colors: C
  };
})();

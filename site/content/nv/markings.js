/* NV Track: Pavement markings */
DT.lesson({
  id: 'nv-markings', track: 'nv', title: 'Pavement Markings',
  summary: 'Lines on the road are a language: <b>yellow</b> separates traffic going in <b>opposite</b> directions, <b>white</b> separates traffic going the <b>same</b> direction. Whether a line is <b>broken</b> or <b>solid</b> tells you if you may cross it.',
  goals: ['Read yellow and white lines and know when you may cross them', 'Use a center two-way left turn lane correctly', 'Recognize stop lines, crosswalks, arrows and other markings'],
  sections: [
    { title: 'Yellow vs. white, broken vs. solid', html: `
<div class="grid g2">
  <div class="card" style="margin:0"><h3>Color</h3><p style="margin:0"><b style="color:#ca8a04">Yellow</b>: traffic on the other side goes the <b>opposite</b> way.<br><b>White</b>: traffic on both sides goes the <b>same</b> way.</p></div>
  <div class="card" style="margin:0"><h3>Pattern</h3><p style="margin:0"><b>Broken</b>: you may cross when safe.<br><b>Solid</b>: crossing is discouraged or prohibited.<br><b>Double solid</b>: do not cross.</p></div>
</div>
<p style="margin-top:14px">Pick a line type to see it from above and learn the rule:</p>
{{widget:laneLines}}
{{check:0}}
` },
    { title: 'Center lines and passing', html: `
<ul>
  <li><b>Broken yellow center line:</b> passing is allowed when the way is clear.</li>
  <li><b>Solid yellow + broken yellow:</b> you may pass only if the <b>broken</b> line is on <b>your</b> side.</li>
  <li><b>Double solid yellow:</b> no passing from either direction. You may cross it only to turn left into a driveway, alley or road.</li>
  <li><b>Yellow edge line on the left:</b> marks the left edge of a divided road or one-way street. If it's on your right, you're going the wrong way!</li>
</ul>
<div class="figrow"><div>{{sign:pass-lines}}<br>Lines on the right side of the road</div><div>{{sign:no-passing}}<br>No-passing zone pennant</div></div>
` },
    { title: 'Center two-way left turn lanes', html: `
<p>Many Nevada roads have a center lane marked on each side by a <b>solid yellow line with a broken yellow line inside</b>, often with alternating left-turn arrows. Drivers going <b>both</b> ways use it to make left turns.</p>
${(function(){var s='<svg viewBox="0 0 400 180" width="100%" style="max-width:520px" role="img" aria-label="Two-way left turn lane diagram">'+
'<rect x="0" y="0" width="400" height="180" fill="#6b7280"/>'+
'<line x1="0" y1="2" x2="400" y2="2" stroke="#fff" stroke-width="3"/><line x1="0" y1="178" x2="400" y2="178" stroke="#fff" stroke-width="3"/>'+
'<line x1="0" y1="70" x2="400" y2="70" stroke="#facc15" stroke-width="3"/><line x1="0" y1="76" x2="400" y2="76" stroke="#facc15" stroke-width="3" stroke-dasharray="14 12"/>'+
'<line x1="0" y1="110" x2="400" y2="110" stroke="#facc15" stroke-width="3"/><line x1="0" y1="104" x2="400" y2="104" stroke="#facc15" stroke-width="3" stroke-dasharray="14 12"/>'+
'<path d="M120 84 h-18 v-6 l-12 12 l12 12 v-6 h18z" fill="#fff"/><path d="M280 96 h18 v-6 l12 12 l-12 12 v-6 h-18z" fill="#fff" transform="translate(0,-12)"/>'+
'<text x="200" y="96" text-anchor="middle" fill="#fff" font-size="11" font-family="Arial">shared left-turn lane</text>'+
'</svg>'; return s;})()}
<div class="law">Enter the center turn lane no more than <b>200 feet</b> before your turn. When turning left <b>onto</b> the road from a side street, you may use it to wait for a gap, but merge into traffic within <b>50 feet</b>. Never use it for passing or as a travel lane.</div>
{{check:1}}
` },
    { title: 'Other markings', html: `
<ul>
  <li><b>Stop line:</b> a wide white line across your lane at a stop sign or signal. Stop behind it.</li>
  <li><b>Crosswalks:</b> pairs of white lines or wide "ladder" stripes. Remember: an intersection has a crosswalk on every corner <b>even when none is painted</b>.</li>
  <li><b>Dotted white lines:</b> extensions of lane lines through an intersection, or lines marking a lane that will end or exit ahead.</li>
  <li><b>Lane-use arrows:</b> a lane with a turn arrow means you <b>must</b> turn that way from that lane.</li>
  <li><b>Diamond symbol:</b> an HOV (carpool) or other reserved lane.</li>
  <li><b>Yield line ("shark teeth"):</b> a row of white triangles pointing at you. Yield here.</li>
  <li><b>Bike lanes:</b> marked with a solid white line and a bicycle symbol. Don't drive in them.</li>
</ul>
<div class="figrow"><div>{{sign:hov}}<br>HOV lane sign</div><div>{{sign:left-lane-turn}}<br>Lane-use control</div></div>
{{check:2}}
` }
  ],
  checks: [
    { q: 'A white line separates two lanes. What does that tell you?', c: ['Both lanes carry traffic in the same direction', 'The lanes carry traffic in opposite directions', 'One lane is for buses only', 'The road is ending'], a: 0, why: '<b>White</b> lines separate traffic moving the <b>same</b> direction.' },
    { q: 'How far before your turn may you enter a center two-way left turn lane?', c: ['No more than 200 feet', 'No more than 500 feet', 'Any distance', '50 feet'], a: 0, why: 'Use it only within <b>200 feet</b> of your turn.' },
    { q: 'A lane has a white left-turn arrow painted in it. If you are in this lane, you:', c: ['Must turn left', 'May go straight or turn left', 'May turn left only on green', 'Must yield to the right'], a: 0, why: 'Lane-use arrows are mandatory: from that lane you <b>must</b> turn that way.' }
  ],
  quiz: [
    { q: 'Yellow lines separate:', c: ['Traffic moving in opposite directions', 'Traffic moving in the same direction', 'Parking from travel lanes', 'Bike lanes from travel lanes'], a: 0, why: 'Yellow = <b>opposite</b> directions.' },
    { q: 'A solid yellow line next to a broken yellow line means:', c: ['Passing is allowed from the side with the broken line', 'No passing from either side', 'Passing is allowed from either side', 'The lane ends ahead'], a: 0, why: 'You may pass only when the <b>broken</b> line is on <b>your</b> side.' },
    { q: 'You may cross a double solid yellow line:', c: ['Only to turn left into a driveway, alley or road', 'To pass a slow vehicle', 'Never, for any reason', 'When no one is coming'], a: 0, why: 'You may cross it to <b>turn left</b>, but never to pass.' },
    { q: 'A center lane with solid yellow outer lines and broken yellow inner lines is a:', c: ['Two-way left turn lane', 'Passing lane', 'Bus lane', 'Reversible express lane'], a: 0, why: 'This is the <b>center two-way left turn lane</b>, used by both directions to turn left.' },
    { q: 'After turning left from a side street into a center turn lane, you must merge into traffic within:', c: ['50 feet', '200 feet', '500 feet', '1 block'], a: 0, why: 'Merge within <b>50 feet</b>.' },
    { q: 'Broken white lines between lanes mean:', c: ['You may change lanes when it is safe', 'Lane changes are prohibited', 'Traffic moves in opposite directions', 'The lane is for turning only'], a: 0, why: 'Broken white lines may be crossed when safe.' },
    { q: 'At an intersection with no painted crosswalk:', c: ['A crosswalk still legally exists at each corner', 'Pedestrians may not cross', 'Pedestrians must yield to all cars', 'Drivers never have to yield'], a: 0, why: 'An unmarked crosswalk exists at every intersection.' },
    { q: 'A yellow line on your RIGHT side while driving on a divided highway means:', c: ['You are going the wrong way', 'You are in the passing lane', 'The road narrows', 'You are in a turn lane'], a: 0, why: 'On a divided road the yellow edge line belongs on your <b>left</b>. On your right means you\'re facing the wrong way.' }
  ]
});

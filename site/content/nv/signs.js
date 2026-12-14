/* NV Track: Road signs */
DT.lesson({
  id: 'nv-signs', track: 'nv', title: 'Road Signs: Shapes & Colors',
  summary: 'Road signs talk to you in three ways at once: <b>shape</b>, <b>color</b> and <b>symbol or words</b>. Learn the code and you can understand most signs before you can read them. Sign questions make up a big share of the Nevada knowledge test.',
  goals: ['Name the meaning of each sign shape and color', 'Tell regulatory, warning and guide signs apart', 'Recognize the signs most often on the test, including school, railroad and work-zone signs'],
  sections: [
    { title: 'Signs regulate, warn and guide', html: `
<p>Every sign does one of three jobs:</p>
<div class="figrow">
  <div>{{sign:speed-45}}<br><b>Regulate</b><br>Laws you must obey</div>
  <div>{{sign:curve-right}}<br><b>Warn</b><br>Hazards or changes ahead</div>
  <div>{{sign:exit-12}}<br><b>Guide</b><br>Directions, services, places</div>
</div>
<p>The trick is that each job has its own <b>shapes and colors</b>. A driver approaching from far away, at night, or in snow can often tell what a sign means from its outline alone.</p>
{{widget:signShapes}}
<div class="nvnote">Expect questions like "What does a pentagon-shaped sign mean?" or "What color are construction signs?" Learn the shape and color lists cold.</div>
{{check:0}}
` },
    { title: 'Stop, yield and other red signs', html: `
<p><b>Red means stop, no, or do not.</b> These are the signs with the most serious consequences if ignored.</p>
{{signs:stop,yield,do-not-enter,wrong-way}}
<ul>
  <li><b>STOP (octagon):</b> come to a <b>complete stop</b> at the stop line. If there's no line, stop before the crosswalk; if there's no crosswalk, stop where you can see cross traffic without entering the intersection. If your view is blocked, stop first, then creep forward to look.</li>
  <li><b>YIELD (inverted triangle):</b> slow down and be ready to stop. Let pedestrians and cross traffic go first. You only have to stop if someone is coming.</li>
  <li><b>DO NOT ENTER / WRONG WAY:</b> you are about to drive against one-way traffic, often on a freeway off-ramp. If you see WRONG WAY, pull over safely and turn around.</li>
</ul>
<div class="tip">A "rolling stop" is not a stop. Your wheels must stop turning completely. Examiners watch for this on the road test.</div>
{{check:1}}
` },
    { title: 'Regulatory signs (white rectangles)', html: `
<p>White rectangles with black or red lettering tell you the law: speed limits, turn rules, lane use and parking. You <b>must</b> obey them.</p>
{{signs:speed-65,no-u-turn,no-left,no-turn-red,one-way,keep-right,do-not-pass,slower-traffic,left-lane-turn,hov,no-parking,handicap}}
<p>A red circle with a slash always means <b>"no"</b>: no U-turn, no left turn, no parking.</p>
{{check:2}}
` },
    { title: 'Warning signs (yellow diamonds)', html: `
<p>Yellow diamonds warn you about conditions ahead: curves, intersections, merging traffic, slippery roads, animals. When you see one, <b>slow down and look for the reason</b>.</p>
{{signs:curve-right,sharp-turn,winding,merge,lane-ends,two-way,divided,signal-ahead,stop-ahead,slippery,crossroad,t-junction,deer,cattle,hill,low-clearance}}
<p>A square yellow <b>advisory speed</b> plaque under a curve sign gives a safe speed for the curve. It isn't the legal limit, but it is designed for good conditions, so going faster is risky.</p>
<div class="figrow"><div>{{sign:curve-right}}<br>{{sign:advisory-35}}<br>Curve with advisory speed</div><div>{{sign:chevron}}<br>Chevrons mark sharp curves</div><div>{{sign:no-passing}}<br>No passing zone (pennant)</div></div>
<div class="nvnote">In rural Nevada, <b>open range</b> means cattle and horses can be on the highway, especially at night. Take the cattle-crossing sign seriously.</div>
{{check:3}}
` },
    { title: 'School, railroad and work-zone signs', html: `
<div class="figrow"><div>{{sign:school}}<br><b>School zone/crossing</b><br>Pentagon, yellow-green</div><div>{{sign:school-speed}}<br><b>School speed limit</b><br>15 or 25 mph</div><div>{{sign:ped-xing}}<br><b>Pedestrian crossing</b></div><div>{{sign:bike-xing}}<br><b>Bicycle crossing</b></div></div>
<p><b>Railroad:</b> the round yellow sign is the <i>advance warning</i>; the white X (crossbuck) marks the tracks themselves. More in the Railroads lesson.</p>
{{signs:rr-advance,crossbuck}}
<p><b>Work zones:</b> orange signs mean construction or maintenance ahead. Slow down, watch for flaggers and workers, and know that <b>fines double in work zones</b>.</p>
{{signs:road-work,flagger,workers,detour,road-closed}}
{{check:4}}
` },
    { title: 'Guide, service and route signs', html: `
<div class="figrow"><div>{{sign:interstate-80}}<br>Interstate shield</div><div>{{sign:us-route-95}}<br>U.S. route shield</div><div>{{sign:exit-42}}<br>Green: directions</div><div>{{sign:hospital}}<br>Blue: services</div><div>{{sign:gas}}<br>Blue: services</div><div>{{sign:camping}}<br>Brown: recreation</div></div>
<p>Interstates with <b>even numbers</b> run east–west (I-80 across northern Nevada); <b>odd numbers</b> run north–south (I-15 through Las Vegas).</p>
{{widget:signGallery}}
<p>Ready to drill? Try the <a href="#/practice/signs">Sign drill</a> for rapid-fire practice with every sign.</p>
` }
  ],
  checks: [
    { q: 'You see a five-sided (pentagon) sign ahead. What does it warn about?', c: ['A school zone or school crossing', 'A railroad crossing', 'A no-passing zone', 'A construction zone'], a: 0, why: 'Pentagon-shaped signs are used only for <b>school zones and school crossings</b>.' },
    { q: 'At a stop sign with no stop line or crosswalk, where should you stop?', c: ['At the point nearest the intersection where you can see approaching traffic, without entering it', 'In the middle of the intersection', 'Ten feet past the sign', 'Anywhere, as long as you slow down'], a: 0, why: 'With no markings, stop where you can see approaching cross traffic, before you enter the intersection.' },
    { q: 'A red circle with a diagonal slash over a symbol means:', c: ['The action shown is not allowed', 'The action is allowed with caution', 'The road ahead is closed', 'Watch for the symbol ahead'], a: 0, why: 'The red circle and slash means <b>no</b>: the action shown is prohibited.' },
    { q: 'What color are general warning signs?', c: ['Yellow with black symbols', 'White with black letters', 'Green with white letters', 'Blue with white symbols'], a: 0, why: 'General warning signs are <b>yellow</b> (usually diamonds) with black symbols or letters.' },
    { q: 'Orange signs tell you about:', c: ['Road construction and maintenance', 'Recreation areas', 'Motorist services', 'School zones'], a: 0, why: 'Orange is the color of <b>work zones</b>. Slow down: fines double there.' }
  ],
  quiz: [
    { q: 'What does this sign mean?', fig: 'sign:yield', c: ['Slow down and give the right-of-way to traffic and pedestrians; stop if needed', 'Come to a complete stop every time', 'Merge without slowing', 'Do not enter'], a: 0, why: 'A <b>yield</b> sign means slow down and let others go first. You must stop only if traffic or pedestrians are in the way.' },
    { q: 'An eight-sided (octagon) sign always means:', c: ['Stop', 'Yield', 'Railroad crossing', 'Warning'], a: 0, why: 'The octagon is reserved for the <b>STOP</b> sign.' },
    { q: 'What does a diamond-shaped sign mean?', c: ['A warning of a hazard or change ahead', 'A regulation you must obey', 'A school zone', 'A route marker'], a: 0, why: 'Diamonds are <b>warning</b> signs.' },
    { q: 'What does this sign mean?', fig: 'sign:rr-advance', c: ['A railroad crossing is ahead', 'You are at the tracks', 'Road narrows', 'Radar enforced'], a: 0, why: 'The round yellow sign is the <b>advance warning</b> for a railroad crossing. The crossbuck marks the tracks themselves.' },
    { q: 'Blue signs show:', c: ['Motorist services such as gas, food, lodging and hospitals', 'Recreation and scenic areas', 'Directions and distances', 'Construction ahead'], a: 0, why: '<b>Blue</b> = services. Brown = recreation; green = directions.' },
    { q: 'A pennant-shaped yellow sign on the left side of the road means:', c: ['No passing zone', 'Narrow bridge', 'Merge left', 'Lane ends'], a: 0, why: 'The pennant marks the beginning of a <b>no passing zone</b>.' },
    { q: 'What does this sign mean?', fig: 'sign:lane-ends', c: ['The right lane ends ahead; merge left', 'Divided highway begins', 'Two-way traffic', 'Road narrows on both sides'], a: 0, why: 'The <b>lane ends</b> sign warns that a lane is ending and traffic must merge.' },
    { q: 'White rectangular signs with black letters are:', c: ['Regulatory signs', 'Warning signs', 'Service signs', 'Recreation signs'], a: 0, why: 'White rectangles state <b>laws and rules</b>, like speed limits.' },
    { q: 'A yellow square sign below a curve sign shows "35 MPH." This is:', c: ['An advisory (recommended) safe speed for the curve', 'The minimum speed', 'The new speed limit for the rest of the road', 'The speed for trucks only'], a: 0, why: 'Yellow speed plaques are <b>advisory</b>: a safe speed for the curve in good conditions.' },
    { q: 'What does this sign mean?', fig: 'sign:do-not-enter', c: ['You may not enter; you would be going the wrong way', 'Stop, then enter', 'Road closed ahead in 1 mile', 'One-way traffic ahead, enter carefully'], a: 0, why: 'DO NOT ENTER marks a road or ramp you may not go into, usually because traffic comes toward you.' }
  ]
});

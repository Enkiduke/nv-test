/* NV Track: Roundabouts, school buses, school zones, railroads */
DT.lesson({
  id: 'nv-special', track: 'nv', title: 'Roundabouts, Schools & Railroads',
  summary: 'Some places have their own rules: <b>roundabouts</b>, <b>school zones</b>, stopped <b>school buses</b> and <b>railroad crossings</b>. These are heavily tested because mistakes here hurt children and cause deadly crashes.',
  goals: ['Enter, drive through and exit a roundabout correctly', 'Know when to stop for a school bus and how to drive in school zones', 'Cross railroad tracks safely and know what to do if you stall'],
  sections: [
    { title: 'Roundabouts', html: `
{{signs:roundabout,yield}}
<p>A modern roundabout is a circular intersection where traffic flows <b>counterclockwise</b> around a center island. They are safer than signals because crashes happen at low speeds and glancing angles.</p>
{{widget:roundabout}}
<ol>
  <li><b>Slow down</b> as you approach. Watch for pedestrians in the crosswalk before the entry.</li>
  <li><b>Yield</b> to traffic already in the circle (coming from your left). Enter when there's a safe gap.</li>
  <li>Never stop inside the roundabout unless to avoid a crash. Don't change lanes in it.</li>
  <li><b>Signal right</b> before your exit, and watch for pedestrians as you leave.</li>
</ol>
<p><b>Two-lane roundabouts:</b> choose your lane before entering. Use the <b>left lane</b> to turn left, make a U-turn, or go straight; the <b>right lane</b> to turn right or go straight. Follow the lane arrows.</p>
<div class="tip">Big trucks may need both lanes and can drive over the raised "truck apron" around the island. Don't drive beside a truck in a roundabout. Pedestrians never cross to the center island.</div>
{{check:0}}
` },
    { title: 'School buses', html: `
<div class="law">When a school bus has its <b>red lights flashing</b> (and often a stop arm out), you must <b>stop</b>, whether you are behind it or coming toward it. Stay stopped until the lights stop flashing.</div>
<p>The one exception: on a <b>divided highway</b> (a physical median or barrier), traffic going the <b>opposite</b> direction doesn't need to stop. A painted center turn lane does <b>not</b> count as a divider.</p>
{{widget:scenarios:schoolbus}}
<p><b>Flashing yellow</b> lights on a bus mean it's about to stop: slow down and get ready to stop.</p>
{{check:1}}
` },
    { title: 'School zones', html: `
{{signs:school,school-speed}}
<ul>
  <li>School zone speed limits are <b>15 or 25 mph</b> as posted. They apply when signs say so, typically <b>from ½ hour before school starts until ½ hour after it ends</b>, or when lights are flashing.</li>
  <li>Obey <b>crossing guards</b>. You must stay stopped until the guard and all children have <b>completely left</b> the crosswalk. Ignoring a crossing guard is a misdemeanor.</li>
  <li>Don't pass other vehicles in a school zone or crossing, and watch for children darting out between parked cars.</li>
  <li>Penalties for speeding in school zones are higher.</li>
</ul>
{{check:2}}
` },
    { title: 'Railroad crossings', html: `
{{signs:rr-advance,crossbuck}}
<p>A train can't stop quickly: a freight train at 50 mph may need a mile or more. The round yellow sign warns of a crossing ahead; the white <b>crossbuck</b> marks the crossing itself (treat it like a yield sign).</p>
<ul>
  <li>When lights flash, gates come down, or a train is approaching, stop at least <b>15 feet</b> from the nearest rail. If the lights are flashing you must stop; go only when no train is coming and it's safe.</li>
  <li>Never drive around lowered gates. After a train passes, check for a <b>second train</b> on another track.</li>
  <li>Don't stop on the tracks. Only cross when there's room for your whole vehicle on the other side.</li>
  <li><b>Don't shift gears</b> while crossing.</li>
  <li>School buses, and vehicles carrying hazardous materials, must stop at every crossing; be ready to stop behind them.</li>
  <li>Do not park within <b>50 feet</b> of a railroad crossing.</li>
</ul>
<div class="warnbox"><b>Stuck on the tracks?</b> Get everyone out immediately and move away from the tracks, walking <b>toward</b> the train at an angle (so debris flies away from you). Call the number on the blue <b>Emergency Notification System</b> sign posted at the crossing, or 911.</div>
{{check:3}}
` }
  ],
  checks: [
    { q: 'When entering a roundabout, you yield to:', c: ['Traffic already in the roundabout', 'Traffic waiting to enter on your right', 'No one; entering traffic has the right-of-way', 'Only trucks'], a: 0, why: 'Yield to vehicles <b>already circulating</b>.' },
    { q: 'You are driving on a two-lane road (no median). A school bus coming toward you stops with red lights flashing. You must:', c: ['Stop until the lights stop flashing', 'Slow to 15 mph and pass carefully', 'Continue; only traffic behind the bus must stop', 'Honk and proceed'], a: 0, why: 'On an undivided road, traffic in <b>both directions</b> stops.' },
    { q: 'At a school crosswalk, you may proceed when:', c: ['The crossing guard and all children have completely left the crosswalk', 'The children reach the center line', 'The guard lowers the sign, even if kids are still crossing', 'You see a gap'], a: 0, why: 'Wait until the crosswalk is <b>completely</b> clear.' },
    { q: 'When a train is approaching, stop at least how far from the nearest rail?', c: ['15 feet', '5 feet', '50 feet', '100 feet'], a: 0, why: 'Stop at least <b>15 feet</b> away.' }
  ],
  quiz: [
    { q: 'Traffic in a roundabout travels:', c: ['Counterclockwise', 'Clockwise', 'Either direction', 'Whichever way is shortest'], a: 0, why: 'In the U.S., roundabouts flow <b>counterclockwise</b>.' },
    { q: 'In a two-lane roundabout, which lane should you use to make a left turn?', c: ['The left lane', 'The right lane', 'Either lane', 'The truck apron'], a: 0, why: 'Use the <b>left</b> lane for left turns and U-turns.' },
    { q: 'When should you signal in a roundabout?', c: ['Signal right before you exit', 'Signal left as you enter', 'Never', 'Signal left the whole time'], a: 0, why: 'Signal <b>right</b> before your exit.' },
    { q: 'On a divided highway with a raised median, a school bus going the opposite way stops with red lights flashing. You:', c: ['Do not need to stop, but should watch for children', 'Must stop', 'Must stop only if children are visible', 'Must pull onto the shoulder'], a: 0, why: 'On a <b>divided</b> highway, opposite-direction traffic need not stop.' },
    { q: 'Flashing yellow lights on a school bus mean:', c: ['The bus is preparing to stop; slow down and be ready to stop', 'You may pass quickly', 'The bus is broken down', 'The bus is leaving'], a: 0, why: 'Yellow = <b>about to stop</b>. Red = stopped.' },
    { q: 'School zone speed limits usually apply:', c: ['From ½ hour before school starts until ½ hour after it ends, or when posted lights flash', 'All day, every day', 'Only when children are visible', 'Only during lunch'], a: 0, why: 'Typically ½ hour before to ½ hour after school, or as posted.' },
    { q: 'Which vehicles must always stop at railroad crossings?', c: ['School buses and vehicles carrying hazardous materials', 'All passenger cars', 'Motorcycles', 'Only trains'], a: 0, why: 'Be ready to stop behind <b>buses and hazmat trucks</b>.' },
    { q: 'Your car stalls on the railroad tracks and a train is coming. You should:', c: ['Get everyone out and move away from the tracks, toward the train at an angle', 'Try to restart the engine', 'Stay in the car and honk', 'Push the car off the tracks'], a: 0, why: 'Get out at once. Move away toward the train at an angle, then call the number on the blue ENS sign.' },
    { q: 'You may not park within how many feet of a railroad crossing?', c: ['50 feet', '15 feet', '20 feet', '100 feet'], a: 0, why: 'No parking within <b>50 feet</b>.' },
    { q: 'While crossing railroad tracks in a manual-transmission vehicle, you should:', c: ['Not shift gears', 'Shift to a higher gear', 'Shift to neutral and coast', 'Stop on the tracks to look'], a: 0, why: 'Shifting can stall you. <b>Don\'t shift</b> on the tracks.' }
  ]
});

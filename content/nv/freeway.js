/* NV Track: Freeway driving */
DT.lesson({
  id: 'nv-freeway', track: 'nv', title: 'Freeway Driving',
  summary: 'Freeways are statistically the safest roads per mile, but their high speeds make every mistake bigger. The key skills: <b>merge at speed</b>, <b>look far ahead</b>, keep a <b>big space cushion</b>, and <b>plan exits early</b>.',
  goals: ['Enter and merge onto a freeway smoothly', 'Use ramp meters, HOV lanes and lane-use signals', 'Exit safely and handle a missed exit'],
  sections: [
    { title: 'Entering the freeway', html: `
{{signs:interstate-15,us-route-95,merge}}
<p>A freeway entrance has three parts: the <b>ramp</b>, the <b>acceleration lane</b>, and the <b>merge</b>. Put the merge steps in order:</p>
{{widget:order:merge}}
<ul>
  <li>Use the acceleration lane to get up to the speed of freeway traffic. Merging too slowly is dangerous.</li>
  <li>Freeway traffic has the right-of-way. Find a gap; don't expect others to move over (though it's courteous if they can).</li>
  <li>Never stop in the acceleration lane unless traffic is at a standstill.</li>
</ul>
{{check:0}}
` },
    { title: 'Ramp meters and HOV lanes', html: `
<p><b>Ramp meters</b> are signals on entrance ramps that let cars onto the freeway one at a time. Usually <b>one vehicle per green</b>. An HOV bypass lane on the ramp lets carpools skip the line.</p>
<div class="figrow"><div>{{sign:hov}}</div></div>
<p><b>HOV (carpool) lanes</b> are marked with a white diamond. In Nevada:</p>
<ul>
  <li>You need <b>2 or more people</b> in the vehicle (the driver counts; pets don't).</li>
  <li><b>Motorcycles</b> may use HOV lanes. Vehicles with more than 2 axles (like trucks or cars towing trailers) may not.</li>
  <li>Enter and exit only where the lane line is broken. Don't cross a <b>double solid white</b> line.</li>
</ul>
{{check:1}}
` },
    { title: 'Lane-use signals', html: `
<p>Some freeway lanes have overhead signals that open or close lanes:</p>
{{widget:laneSignals}}
` },
    { title: 'On the freeway', html: `
<ul>
  <li>Look <b>20–30 seconds</b> ahead; at 65 mph that's about a quarter mile.</li>
  <li>Keep at least <b>3–4 seconds</b> following distance. Stay out of other drivers' blind spots, especially trucks'.</li>
  <li>Keep right except to pass. Don't weave between lanes.</li>
  <li>Watch for "highway hypnosis" on long, straight desert drives: keep your eyes moving and take breaks every two hours.</li>
  <li>Don't drive on the <b>shoulder</b>. Where signs authorize it, some paved shoulders may be used by emergency vehicles, tow trucks and transit buses. Never stop on a shoulder marked for emergency use.</li>
</ul>
` },
    { title: 'Exiting', html: `
{{signs:exit-42}}
<ul>
  <li>Know your exit in advance. Move into the exit lane <b>about a mile</b> before the exit, and signal.</li>
  <li>Slow down only after you're in the <b>deceleration lane</b>, not on the freeway itself.</li>
  <li>Check your speedometer: after miles at 70 mph, 40 can feel like crawling. Watch the ramp's advisory speed.</li>
  <li><b>Missed your exit?</b> Never stop, back up or cross the gore (the striped area). Go on to the <b>next exit</b> and come back.</li>
</ul>
{{check:2}}
` }
  ],
  checks: [
    { q: 'When merging onto a freeway, you should:', c: ['Speed up in the acceleration lane to match freeway traffic, then merge into a gap', 'Stop at the end of the ramp and wait for a big gap', 'Merge slowly and let others adjust', 'Use the shoulder to wait'], a: 0, why: 'Match the speed of traffic and merge into a gap.' },
    { q: 'Which vehicle may legally use a Nevada HOV lane?', c: ['A motorcycle with one rider', 'A car with one driver and a dog', 'A pickup towing a trailer with two people', 'A car with only the driver'], a: 0, why: '<b>Motorcycles</b> may use HOV lanes; pets don\'t count; vehicles over 2 axles can\'t.' },
    { q: 'You missed your freeway exit. You should:', c: ['Continue to the next exit', 'Back up on the shoulder', 'Cut across the striped gore area', 'Stop and wait for a gap to reverse'], a: 0, why: 'Go on to the <b>next exit</b>.' }
  ],
  quiz: [
    { q: 'How many vehicles may usually enter a freeway on each green of a ramp meter?', c: ['One', 'Two', 'As many as fit', 'Three'], a: 0, why: 'Usually <b>one vehicle per green</b>.' },
    { q: 'How many people must be in a vehicle to use an HOV lane in Nevada?', c: ['2 or more', '3 or more', '4 or more', 'Any number'], a: 0, why: '<b>2 or more</b>, including the driver.' },
    { q: 'A double solid white line next to an HOV lane means:', c: ['Do not cross it', 'Cross only to pass', 'Cross when the HOV lane is empty', 'The HOV lane is ending'], a: 0, why: 'Never cross a <b>double solid white</b> line.' },
    { q: 'When should you begin moving into the exit lane on a freeway?', c: ['About a mile before the exit', 'At the gore point', 'Right after passing the exit sign', 'When you see the off-ramp'], a: 0, why: 'Get in the exit lane about <b>a mile</b> early.' },
    { q: 'How far ahead should you look while driving on the freeway?', c: ['20 to 30 seconds', '2 to 3 seconds', '5 seconds', 'Just at the car ahead'], a: 0, why: 'Look <b>20–30 seconds</b> ahead on freeways.' },
    { q: 'A red X over a freeway lane means:', c: ['The lane is closed; don\'t drive in it', 'Prepare to merge out of the lane', 'The lane is for turning only', 'Use caution in the lane'], a: 0, why: 'Red X = <b>closed</b>. A yellow X means move out of that lane safely.' },
    { q: 'Where should you slow down to exit a freeway?', c: ['In the deceleration (exit) lane', 'In the left lane', 'Before signaling', 'On the freeway before the exit lane begins'], a: 0, why: 'Slow down in the <b>deceleration lane</b>, not in traffic.' },
    { q: 'Freeway traffic is moving at 65 mph as you approach the end of the on-ramp. Who has the right-of-way?', c: ['The freeway traffic', 'You, the merging driver', 'Whoever is bigger', 'The driver on the left'], a: 0, why: 'Traffic already on the freeway has the right-of-way.' }
  ]
});

/* NV Track: Traffic signals */
DT.lesson({
  id: 'nv-signals', track: 'nv', title: 'Traffic Signals',
  summary: 'Traffic lights look simple, but the test loves the details: flashing lights, arrows, turning on red, and what to do when the signal is dark. Pedestrian signals matter too: you must read them as a driver.',
  goals: ['Know what every signal color, arrow and flashing light means', 'Know when you may turn on red', 'Read pedestrian signals and respond correctly'],
  sections: [
    { title: 'Steady lights', html: `
<p>Try the simulator. Click a light to see what it means and what the law requires of you.</p>
{{widget:signalSim}}
<ul>
  <li><b>Steady red:</b> stop at the stop line (or before the crosswalk) and stay stopped until green, unless you are making a legal turn on red.</li>
  <li><b>Steady yellow:</b> the light is about to turn red. Stop if you safely can. If you are already in the intersection or too close to stop safely, go through carefully. Never speed up to "beat the light."</li>
  <li><b>Steady green:</b> go, but only after yielding to vehicles and pedestrians still in the intersection. A green light doesn't mean the way is clear.</li>
</ul>
<div class="tip">Watch for a "stale green", a green that has been on for a while. It may change soon, so be ready to stop.</div>
{{check:0}}
` },
    { title: 'Arrows', html: `
<ul>
  <li><b>Green arrow:</b> you may go in the direction of the arrow. Oncoming traffic is stopped (a "protected" turn), but still yield to anyone already in the intersection.</li>
  <li><b>Yellow arrow:</b> the protected turn is ending. Stop if you can.</li>
  <li><b>Red arrow:</b> do not turn in that direction until the arrow turns green.</li>
  <li><b>Flashing yellow arrow:</b> you may turn, but you must <b>yield</b> to oncoming traffic and pedestrians. The turn is not protected.</li>
</ul>
` },
    { title: 'Flashing lights and dark signals', html: `
<div class="grid g3">
  <div class="card" style="margin:0"><h3 style="color:#dc2626">Flashing red</h3><p style="margin:0">Treat it exactly like a <b>STOP sign</b>: full stop, then go when safe.</p></div>
  <div class="card" style="margin:0"><h3 style="color:#ca8a04">Flashing yellow</h3><p style="margin:0"><b>Slow down</b> and proceed with caution. You don't have to stop.</p></div>
  <div class="card" style="margin:0"><h3>Signal out (dark)</h3><p style="margin:0">Make a <b>full stop</b> and treat the intersection as an <b>all-way stop</b>.</p></div>
</div>
<div class="nvnote" style="margin-top:14px">A very common question: "A traffic signal is not working. What do you do?" Answer: stop and treat it like a four-way stop.</div>
{{check:1}}
` },
    { title: 'Turning on red', html: `
<p>Nevada allows two turns on a red light, <b>after a complete stop</b> and after yielding to pedestrians and cross traffic:</p>
<ol>
  <li><b>Right on red:</b> from the right lane, unless a <b>NO TURN ON RED</b> sign is posted.</li>
  <li><b>Left on red:</b> only from a <b>one-way street onto another one-way street</b> going left, again unless a sign prohibits it.</li>
</ol>
<div class="figrow"><div>{{sign:no-turn-red}}<br>No turn on red</div></div>
{{check:2}}
` },
    { title: 'Pedestrian signals', html: `
<p>Pedestrian signals tell walkers what to do, but drivers should read them too: a flashing hand with a countdown tells you your own green is about to end.</p>
{{widget:pedSignal}}
<p>Most pedestrian deaths happen <b>away from intersections</b>, in the middle of the block. Expect people to cross where they shouldn't, especially near bus stops, schools and parked cars.</p>
` }
  ],
  checks: [
    { q: 'Your light turns yellow just as your front bumper reaches the stop line at 35 mph. What should you do?', c: ['Continue through carefully, since you can\'t stop safely', 'Slam on the brakes', 'Speed up to clear it before red', 'Stop in the middle of the intersection'], a: 0, why: 'If you are too close to stop safely, proceed with caution. Don\'t speed up, and never stop inside the intersection.' },
    { q: 'You approach an intersection where the traffic lights are completely dark (power outage). What do you do?', c: ['Stop and treat it as an all-way stop', 'Slow down and go if no one is coming', 'Go; the main road has the right-of-way', 'Honk and proceed'], a: 0, why: 'A dark signal is treated as an <b>all-way stop</b>.' },
    { q: 'When may you turn left on a red light in Nevada?', c: ['From a one-way street onto a one-way street, after stopping, if no sign forbids it', 'Never', 'At any intersection after stopping', 'Only with a green arrow'], a: 0, why: 'Left on red is allowed only <b>one-way to one-way</b>, after a full stop.' }
  ],
  quiz: [
    { q: 'A flashing red light means:', c: ['Come to a full stop, then proceed when safe', 'Slow down and proceed with caution', 'The light is about to turn green', 'Stop only if traffic is coming'], a: 0, why: 'Flashing red = <b>STOP sign</b>.' },
    { q: 'A flashing yellow light means:', c: ['Slow down and proceed with caution', 'Stop and wait for green', 'The signal is broken; treat it as a 4-way stop', 'Speed up to clear the intersection'], a: 0, why: 'Flashing yellow = <b>caution</b>; you need not stop.' },
    { q: 'A flashing yellow arrow means:', c: ['You may turn, but must yield to oncoming traffic and pedestrians', 'Your turn is protected', 'You must stop and wait', 'The road ahead is closed'], a: 0, why: 'Flashing yellow arrow = <b>unprotected turn</b>. Yield first.' },
    { q: 'You have a steady green light, but cars from the cross street are still in the intersection. You should:', c: ['Wait for them to clear before going', 'Go; you have the green', 'Honk to warn them', 'Go around them'], a: 0, why: 'Green means go <b>only after</b> yielding to vehicles and pedestrians already in the intersection.' },
    { q: 'Before turning right on a red light, you must:', c: ['Come to a complete stop and yield to pedestrians and traffic', 'Slow down to 5 mph', 'Wait for the light to turn green', 'Honk your horn'], a: 0, why: 'Stop completely, yield, then turn if no sign forbids it.' },
    { q: 'A steady red arrow pointing left means:', c: ['You may not turn left until the arrow turns green', 'You may turn left after stopping', 'Left turns are permanently prohibited', 'You may turn left if no one is coming'], a: 0, why: 'A red arrow prohibits the turn until it changes.' },
    { q: 'A steady yellow light means:', c: ['The light is about to turn red; stop if you can do so safely', 'Speed up to get through', 'Proceed with caution; it will stay yellow', 'Yield to oncoming traffic'], a: 0, why: 'Yellow warns that red is coming. Stop if it\'s safe.' },
    { q: 'A pedestrian signal shows a flashing hand with a countdown. As a driver waiting to go straight, this tells you:', c: ['Your green light will likely end soon', 'You must stop immediately', 'Pedestrians have finished crossing', 'You may turn right on red'], a: 0, why: 'The countdown is timed with the light. When it ends, your signal usually changes too.' },
    { q: 'Where do most pedestrian deaths occur?', c: ['Away from intersections, mid-block', 'In marked crosswalks at signals', 'In parking lots', 'On freeways'], a: 0, why: 'Most pedestrian deaths happen <b>mid-block</b>, away from intersections.' }
  ]
});

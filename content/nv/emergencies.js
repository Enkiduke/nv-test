/* NV Track: Emergencies and crashes */
DT.lesson({
  id: 'nv-emergencies', track: 'nv', title: 'Emergencies & Crashes',
  summary: 'When something goes wrong at speed, you have seconds to act, so you need to know the right move <b>before</b> it happens. This lesson covers vehicle failures, skids, and exactly what to do (and report) after a crash.',
  goals: ['Respond to brake failure, a stuck accelerator, a blowout and other emergencies', 'Use ABS correctly and recover from running off the pavement', 'Know the steps and reporting rules after a crash'],
  sections: [
    { title: 'Braking in an emergency', html: `
<p>Most cars have an <b>anti-lock braking system (ABS)</b> that keeps the wheels from locking so you can still steer while braking hard.</p>
<div class="grid g2">
  <div class="card" style="margin:0"><h3>With ABS</h3><p style="margin:0"><b>Press hard, hold, and steer.</b> You'll feel pulsing and hear grinding; that's normal. Don't pump: pumping turns ABS off.</p></div>
  <div class="card" style="margin:0"><h3>Without ABS</h3><p style="margin:0">Use <b>threshold braking</b>: press firmly just short of locking the wheels. If they lock, ease off slightly, then reapply.</p></div>
</div>
<p style="margin-top:12px">Some light trucks have <b>rear-wheel-only ABS</b>: the front wheels can still lock, and you lose steering if they do.</p>
{{widget:skid}}
{{check:0}}
` },
    { title: 'Vehicle failures', html: `
<table>
<tr><th>Problem</th><th>What to do</th></tr>
<tr><td><b>Brakes fail</b></td><td>Pump the brake pedal quickly to build pressure. If that fails, apply the parking brake slowly (hold the release so you can let off if the car skids). Shift to a lower gear. Look for a safe place to slow down. Never shift to Park while moving.</td></tr>
<tr><td><b>Wet brakes</b></td><td>After driving through deep water, test your brakes. Drive slowly while pressing the brake lightly until they work normally.</td></tr>
<tr><td><b>Accelerator sticks</b></td><td>Shift to <b>neutral</b>, brake, steer to a safe place, then turn off the engine. Don't turn the key to "lock" (steering will lock). Don't shift to Park.</td></tr>
<tr><td><b>Tire blowout</b></td><td>Hold the wheel <b>firmly</b> and keep the car straight. Ease off the gas slowly. <b>Don't brake hard.</b> Pull off when you've slowed.</td></tr>
<tr><td><b>Headlights fail</b></td><td>Try the dimmer switch, parking lights and turn signals. Pull off the road as soon as possible.</td></tr>
<tr><td><b>Wipers fail</b></td><td>Slow down, put your head out the window if needed, and pull off.</td></tr>
<tr><td><b>Steering fails</b></td><td>Ease off the gas, turn on flashers, brake gently and come to a stop.</td></tr>
<tr><td><b>Fire</b></td><td>Pull off, turn off the engine, get everyone out and at least <b>100 feet</b> away. Don't use water on a gas or electrical fire. Call 911.</td></tr>
</table>
{{check:1}}
` },
    { title: 'Off the road or about to crash', html: `
<ul>
  <li><b>Wheels drop off the pavement:</b> don't jerk the wheel. Grip firmly, ease off the gas, and brake gently. When you've slowed and the way is clear, turn back onto the pavement gradually.</li>
  <li><b>Car coming at you in your lane:</b> slow down, sound your horn, flash your lights, and steer <b>right</b>. Never swerve left into the other lane: the other driver may swerve back the same way.</li>
  <li><b>Can't avoid a collision?</b> Steer away from a head-on crash; a glancing blow is better. Hitting something that "gives" (bushes, a fence) beats hitting something solid.</li>
  <li><b>Car breaks down:</b> get completely off the road, turn on hazard lights, raise the hood, and use flares or triangles. If on a freeway, stay buckled in the car if it's not safe to get out, or move away from traffic.</li>
</ul>
` },
    { title: 'After a crash', html: `
<p>Put the steps in the right order:</p>
{{widget:order:crash}}
<ul>
  <li><b>Stop.</b> Leaving the scene of a crash with injury is a serious crime.</li>
  <li><b>Help the injured</b> and call 911. Don't move an injured person unless there's danger such as fire.</li>
  <li><b>Warn traffic</b> with hazard lights or flares.</li>
  <li>If no one is hurt, <b>move vehicles out of travel lanes</b> when possible.</li>
  <li><b>Exchange information:</b> names, addresses, license, registration and insurance.</li>
  <li><b>Hit an unattended vehicle or property?</b> Find the owner, or leave a note with your name and address, and report it to police.</li>
</ul>
<div class="law">If the crash causes <b>injury, death, or more than $750 in damage</b> and police did not investigate it, file a <b>Report of Traffic Crash (SR-1)</b> with the DMV within <b>10 days</b>.</div>
{{check:2}}
` }
  ],
  checks: [
    { q: 'In a car with anti-lock brakes, how do you stop in an emergency?', c: ['Press hard and hold the pedal while steering', 'Pump the brakes rapidly', 'Press lightly, then hard', 'Use the parking brake'], a: 0, why: 'With ABS: <b>press hard, hold, steer</b>. Pumping defeats ABS.' },
    { q: 'Your accelerator sticks. What should you do first?', c: ['Shift to neutral', 'Turn the ignition to lock', 'Shift to Park', 'Pump the accelerator'], a: 0, why: 'Shift to <b>neutral</b>, brake, and steer to safety.' },
    { q: 'You must file an SR-1 crash report with the DMV within 10 days if police did not investigate and the damage was more than:', c: ['$750', '$250', '$1,000', '$2,500'], a: 0, why: 'File within 10 days if there was injury, death or more than <b>$750</b> damage.' }
  ],
  quiz: [
    { q: 'A front tire blows out. You should:', c: ['Hold the wheel firmly and ease off the gas', 'Brake hard immediately', 'Steer sharply to the shoulder', 'Speed up to keep control'], a: 0, why: 'Grip firmly, keep straight, slow gradually. <b>Don\'t brake hard.</b>' },
    { q: 'Your right wheels drop off the pavement. You should:', c: ['Ease off the gas, brake gently, then return to the pavement when safe', 'Jerk the wheel to get back on the road', 'Brake hard', 'Speed up'], a: 0, why: 'Slow down first, then steer back gently.' },
    { q: 'An oncoming car is heading straight at you in your lane. You should:', c: ['Slow down, honk, flash lights and steer right', 'Swerve into the left lane', 'Speed up', 'Stop in your lane'], a: 0, why: 'Steer <b>right</b>, never left into the other lane.' },
    { q: 'If your brakes suddenly fail, first:', c: ['Pump the brake pedal quickly', 'Shift into Park', 'Turn off the engine', 'Jump out'], a: 0, why: 'Pumping may restore pressure. Then use the parking brake and downshift.' },
    { q: 'If your vehicle catches fire, get everyone at least how far away?', c: ['100 feet', '10 feet', '25 feet', '500 feet'], a: 0, why: 'At least <b>100 feet</b> away.' },
    { q: 'After driving through deep water, you should:', c: ['Test your brakes by pressing lightly while driving slowly', 'Speed up to dry the brakes', 'Pump the brakes hard', 'Stop and wait an hour'], a: 0, why: 'Ride the brakes lightly at low speed until they dry and work normally.' },
    { q: 'You hit a parked car and can\'t find the owner. You must:', c: ['Leave a note with your name and address and report it to police', 'Leave, since no one saw', 'Wait at least 24 hours', 'Call your insurance company only'], a: 0, why: 'Leave a note and notify police.' },
    { q: 'After a minor crash with no injuries, you should:', c: ['Move the vehicles out of traffic lanes if possible', 'Leave the cars where they are until police arrive', 'Leave the scene', 'Argue about who\'s at fault'], a: 0, why: 'If no one is hurt, clear travel lanes to prevent another crash.' },
    { q: 'Pumping the brakes in a car with ABS:', c: ['Turns the anti-lock system off and lengthens stops', 'Is required for ABS to work', 'Shortens stopping distance', 'Has no effect'], a: 0, why: 'Pumping disengages ABS. Press and hold.' }
  ]
});

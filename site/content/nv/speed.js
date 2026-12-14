/* NV Track: Speed and following distance */
DT.lesson({
  id: 'nv-speed', track: 'nv', title: 'Speed & Stopping Distance',
  summary: 'Speed decides how much time you have to react and how hard you hit. Nevada\'s <b>basic speed rule</b> says you must never drive faster than is safe for conditions, even below the posted limit. Here you\'ll see why.',
  goals: ['Apply the basic speed rule and know common Nevada speed limits', 'Understand reaction, braking and total stopping distance', 'Use the 2-second rule (or more) for following distance'],
  sections: [
    { title: 'The basic speed rule', html: `
<div class="law">You may never drive faster than is <b>reasonable and safe</b> for traffic, weather, visibility and road conditions, no matter what the posted limit is. You can get a ticket for driving 45 in a 65 zone during a dust storm.</div>
{{signs:speed-25,speed-45,speed-65,advisory-35}}
<table><tr><th>Where</th><th>Typical limit</th></tr>
<tr><td>School zone (when in effect)</td><td>15 or 25 mph (as posted)</td></tr>
<tr><td>Residential and business districts</td><td>25 mph</td></tr>
<tr><td>Urban streets and highways</td><td>35 to 45 mph</td></tr>
<tr><td>Rural highways</td><td>55 to 65 mph</td></tr>
<tr><td>Interstate freeways</td><td>65 to 80 mph (as posted)</td></tr></table>
<p>Driving too slowly can also be dangerous and illegal: don't block normal traffic. Slower traffic keeps <b>right</b>.</p>
{{check:0}}
` },
    { title: 'Speeding saves less time than you think', html: `
{{widget:speedTime}}
<p>On a 10-mile trip, going 75 instead of 65 saves you barely a minute, while raising your stopping distance and the force of any crash.</p>
` },
    { title: 'Stopping distance', html: `
<p>Total stopping distance = <b>reaction distance</b> (the distance you travel while your brain notices and your foot moves) + <b>braking distance</b>. An alert driver typically needs about <b>2 to 2½ seconds</b> to see a problem and get a foot on the brake; Nevada's chart uses 2½ seconds.</p>
<div class="bignum"><div><b>127 ft</b><span>at 25 mph</span></div><div><b>196 ft</b><span>at 35 mph</span></div><div><b>278 ft</b><span>at 45 mph</span></div><div><b>370 ft</b><span>at 55 mph</span></div><div><b>494 ft</b><span>at 65 mph</span></div></div>
<p>Try the stopping-distance simulator. Change the speed, road surface and reaction time:</p>
{{widget:stoppingDistance}}
<div class="warnbox"><b>Double your speed and your braking distance roughly quadruples.</b> On wet roads braking distance can more than double; on ice at 30 mph it can stretch past 370 feet.</div>
{{check:1}}
` },
    { title: 'Following distance', html: `
<p>Rear-end crashes are the <b>most common crash in Nevada</b>, and almost always caused by following too closely. Use the <b>2-second rule</b>: when the car ahead passes a fixed point (a sign, a shadow), count "one-thousand-one, one-thousand-two." If you reach the point before you finish, you're too close.</p>
{{widget:followDistance}}
<ul>
  <li>2 seconds is the <b>minimum</b> at lower speeds. 3–4 seconds is better, especially at highway speed.</li>
  <li>Add time for rain, snow, darkness, heavy traffic, motorcycles ahead, and when you are being tailgated.</li>
  <li>Large trucks and buses need <b>5 seconds or more</b>.</li>
</ul>
{{check:2}}
` }
  ],
  checks: [
    { q: 'The posted limit is 65 mph, but heavy rain cuts visibility to a few hundred feet. Under the basic speed rule you should:', c: ['Drive slower than 65 at a speed safe for conditions', 'Drive 65, since that\'s the legal limit', 'Drive 70 to get out of the storm faster', 'Stop in the travel lane'], a: 0, why: 'The basic speed rule requires a speed that is <b>safe for conditions</b>, even if that\'s well under the limit.' },
    { q: 'If you double your speed from 30 to 60 mph, your braking distance becomes about:', c: ['Four times as long', 'Twice as long', 'The same', 'Three times as long'], a: 0, why: 'Braking distance grows with the <b>square</b> of speed: 2× speed ≈ 4× distance.' },
    { q: 'What is the minimum following distance for a car in good conditions?', c: ['2 seconds', '1 second', '1 car length', '10 feet'], a: 0, why: 'Use at least <b>2 seconds</b>; more at higher speeds or in bad conditions.' }
  ],
  quiz: [
    { q: 'Nevada\'s basic speed rule means:', c: ['Never drive faster than is safe for current conditions', 'Always drive the posted limit', 'You may exceed the limit by 5 mph', 'Speed limits are suggestions'], a: 0, why: 'You must drive at a speed that is <b>safe for conditions</b>.' },
    { q: 'Unless posted otherwise, the speed limit in a residential district is usually:', c: ['25 mph', '35 mph', '15 mph', '45 mph'], a: 0, why: 'Residential and business districts are typically <b>25 mph</b>.' },
    { q: 'What is the most common type of crash in Nevada?', c: ['Rear-end', 'Head-on', 'Single-vehicle rollover', 'Sideswipe'], a: 0, why: '<b>Rear-end</b> crashes. Keep a safe following distance.' },
    { q: 'At 55 mph, about how far does it take to stop on dry pavement (including reaction)?', c: ['About 370 feet', 'About 100 feet', 'About 200 feet', 'About 600 feet'], a: 0, why: 'About <b>370 ft</b>: 202 ft reacting + 168 ft braking.' },
    { q: 'How should you check your following distance?', c: ['Count seconds after the car ahead passes a fixed object', 'Count car lengths', 'Stay close enough to read its license plate', 'Watch your speedometer'], a: 0, why: 'Use the <b>2-second rule</b> with a fixed object.' },
    { q: 'Large trucks and buses should keep a following distance of at least:', c: ['5 seconds', '2 seconds', '1 second', '3 seconds'], a: 0, why: 'Heavier vehicles need <b>5+ seconds</b>.' },
    { q: 'A yellow sign under a curve warning says "35 MPH." This is:', c: ['An advisory speed: the safe speed for the curve in good conditions', 'The legal minimum', 'The legal maximum for the whole road', 'Only for trucks'], a: 0, why: 'Square yellow plaques give <b>advisory</b> speeds for curves and ramps.' },
    { q: 'On wet pavement, your stopping distance can be:', c: ['More than twice as long as on dry pavement', 'About the same', 'Shorter, due to cooler tires', 'Only 10% longer'], a: 0, why: 'Wet roads can <b>more than double</b> stopping distance.' },
    { q: 'You notice you\'re being tailgated. What should you do with your own following distance?', c: ['Increase it, to give yourself and the tailgater more room to stop', 'Decrease it to hurry along', 'Brake-check the tailgater', 'Keep it exactly the same'], a: 0, why: 'More space ahead means you can brake gently, giving the tailgater time to react too.' }
  ]
});

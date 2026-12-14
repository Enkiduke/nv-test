/* Skills Track: Car care and breakdowns */
DT.lesson({
  id: 'sk-care', track: 'skills', title: 'Car Care & Breakdowns',
  summary: 'A well-maintained car is a safer car. Most breakdowns give warning signs first. Learn the quick checks, what the warning lights mean, and what to do when you\'re stuck at the side of the road.',
  goals: ['Do simple monthly checks: tires, fluids, lights', 'Know what to do when a warning light comes on', 'Change a flat tire and handle a breakdown safely'],
  sections: [
    { title: 'Monthly checks', html: `
<table>
<tr><th>Check</th><th>How</th></tr>
<tr><td><b>Tire pressure</b></td><td>Use a gauge when tires are cold. The correct pressure is on a sticker in the driver's door jamb, not on the tire.</td></tr>
<tr><td><b>Tread</b></td><td>Penny test: Lincoln's head upside down in the groove. If you can see all of his head, replace the tire.</td></tr>
<tr><td><b>Oil</b></td><td>Engine off and cool, car level. Pull the dipstick, wipe, reinsert, read between the marks.</td></tr>
<tr><td><b>Coolant, washer fluid</b></td><td>Check the see-through reservoirs. <b>Never open a hot radiator cap.</b></td></tr>
<tr><td><b>Lights</b></td><td>Have a helper check headlights, brake lights, signals and reverse lights.</td></tr>
<tr><td><b>Wipers</b></td><td>Replace if they streak or chatter. Nevada sun cracks them fast.</td></tr>
</table>
{{widget:pennyTest}}
{{check:0}}
` },
    { title: 'Warning lights', html: `
{{widget:dashLights}}
<p>Listen and feel, too: squealing when braking (worn pads), grinding, a pull to one side, vibration, steam, or a burning smell are all reasons to get the car checked soon.</p>
` },
    { title: 'Flat tires and breakdowns', html: `
<p>Put the steps of changing a flat tire in order:</p>
{{widget:order:tire}}
<ul>
  <li>Never change a tire on the traffic side of a busy freeway. Drive slowly on the flat to a safer spot (you may ruin the wheel, but that's better than being hit), or call for roadside help.</li>
  <li>Most compact spare tires ("donuts") are for short distances at limited speeds, often 50 mph. Check the label.</li>
  <li>When stopped on the shoulder: hazards on, get as far right as possible, and if you get out, exit on the side <b>away from traffic</b>.</li>
</ul>
<p>A <b>dead battery</b>? Jump-starting: connect red (+) to the dead battery, red to the good battery, black (−) to the good battery, and black to bare metal on the dead car away from the battery. Start the good car, then the dead one. Remove cables in reverse order.</p>
{{check:1}}
` }
  ],
  checks: [
    { q: 'Where do you find the correct tire pressure for your car?', c: ['On a sticker in the driver\'s door jamb or the owner\'s manual', 'On the tire sidewall', 'At the gas pump', 'Any pressure is fine'], a: 0, why: 'The sidewall shows the tire\'s maximum, not your car\'s recommended pressure.' },
    { q: 'When changing a tire, when should you loosen the lug nuts?', c: ['Slightly, before jacking the car up', 'After the car is fully raised', 'After removing the hubcap and the tire', 'Never; just pull the tire'], a: 0, why: 'Loosen them while the tire is on the ground, so the wheel doesn\'t spin.' }
  ],
  quiz: [
    { q: 'Why should you never open a hot radiator cap?', c: ['Pressurized boiling coolant can spray and burn you', 'It will void your warranty', 'The engine will stall', 'It\'s illegal'], a: 0, why: 'Hot coolant is under pressure.' },
    { q: 'Tire pressure should be checked:', c: ['When tires are cold', 'Right after a long drive', 'Only once a year', 'Only when a tire looks flat'], a: 0, why: 'Driving warms tires and raises the reading.' },
    { q: 'If you must get out of your car on the freeway shoulder, exit:', c: ['On the side away from traffic', 'On the driver\'s side, always', 'Through the trunk', 'Whichever side is faster'], a: 0, why: 'Stay away from moving traffic.' },
    { q: 'Squealing when you brake usually means:', c: ['The brake pads may be worn', 'The tires need air', 'The oil is low', 'Everything is normal'], a: 0, why: 'Many pads have built-in squealers to warn of wear.' },
    { q: 'When jump-starting, the last cable connection should be:', c: ['Black clamp to bare metal on the dead car, away from the battery', 'Red clamp to the good battery', 'Black clamp to the dead battery\'s negative post', 'Red to red'], a: 0, why: 'This reduces sparks near the battery.' }
  ]
});

/* NV Track: Night, weather and road conditions */
DT.lesson({
  id: 'nv-conditions', track: 'nv', title: 'Night, Weather & Work Zones',
  summary: 'Nevada has it all: blinding desert sun, sudden flash floods, mountain snow at Lake Tahoe, dust storms, and constant road construction. Learn to see and be seen, and adjust for the road you\'re actually driving on.',
  goals: ['Use headlights correctly, including dimming for other drivers', 'Drive safely in rain, snow, ice, wind, dust and flash floods', 'Obey work-zone rules and the move-over law'],
  sections: [
    { title: 'Headlights and night driving', html: `
<div class="law">Headlights must be on from <b>½ hour after sunset to ½ hour before sunrise</b>, and any time you can't see people or vehicles <b>1,000 feet</b> ahead.</div>
{{widget:headlights}}
<ul>
  <li>Dim your high beams within <b>500 feet</b> of an oncoming vehicle and within <b>300 feet</b> when following one.</li>
  <li>If an oncoming driver's lights blind you, look toward the <b>right edge</b> of your lane until they pass. Don't "punish" them with your own high beams.</li>
  <li>Don't wear sunglasses at night. Keep your windshield clean inside and out.</li>
  <li>Don't "overdrive" your headlights: drive slowly enough to stop within the distance you can see.</li>
</ul>
{{check:0}}
` },
    { title: 'Rain, snow and ice', html: `
{{signs:slippery}}
<ul>
  <li>Roads are most slippery during the <b>first rain after a dry spell</b>, when oil and dust float to the surface.</li>
  <li>On slippery roads, stopping distances can be <b>2 to 10 times</b> longer. Slow down, increase following distance, and brake, steer and accelerate gently.</li>
  <li><b>Hydroplaning</b> can begin at speeds between 35 and 55 mph on wet roads, when tires ride up on a film of water. If it happens, ease off the gas and steer straight; don't brake hard.</li>
  <li><b>Bridges and overpasses freeze first</b>, along with shaded areas. Watch for "black ice" that looks like wet pavement.</li>
  <li>In mountain areas, carry tire chains when required. Studded tires are allowed in Nevada from <b>October 1 to April 30</b>.</li>
</ul>
{{check:1}}
` },
    { title: 'Flash floods', html: `
<p>Desert storms can send water across roads in minutes, often in dips and washes. It takes less water than you think to lose control:</p>
{{widget:floodDepth}}
<div class="warnbox"><b>Turn around, don't drown.</b> Never drive around barricades or into water when you can't see the road. If your car stalls in rising water, get out and move to higher ground.</div>
` },
    { title: 'Wind, dust and sun', html: `
<ul>
  <li><b>Wind:</b> grip the wheel firmly, slow down, and watch for gusts in open areas and when passing trucks. Tall vehicles and trailers are most affected.</li>
  <li><b>Dust storms / low visibility:</b> slow down and turn on your low beams. If you can't see, pull completely off the road, turn off your lights, set the parking brake and take your foot off the brake (so others don't follow your lights).</li>
  <li><b>Sun glare:</b> use your visor and sunglasses during the day, and leave extra space when driving toward a rising or setting sun.</li>
</ul>
` },
    { title: 'Work zones and the move-over law', html: `
{{signs:road-work,flagger,workers,detour}}
<ul>
  <li>Orange signs mean construction or maintenance. <b>Fines are doubled</b> in work zones when workers are present.</li>
  <li>Obey flaggers. Their instructions overrule signs and signals.</li>
  <li>Speed signs on orange backgrounds are advisory; black-on-white speed signs in work zones are <b>regulatory</b> (the law).</li>
  <li>Watch for lane shifts, uneven pavement, and workers close to traffic.</li>
</ul>
<div class="law"><b>Move-over law:</b> when you approach a stopped emergency, tow, utility or service vehicle with flashing lights (or someone fixing a vehicle), you must <b>slow to below the posted limit</b>, proceed with caution, be ready to stop, and move to a lane <b>not next to</b> it if you can do so safely.</div>
{{check:2}}
` }
  ],
  checks: [
    { q: 'When must you dim your high beams for an oncoming vehicle?', c: ['Within 500 feet', 'Within 1,000 feet', 'Within 100 feet', 'Only if they flash at you'], a: 0, why: 'Dim within <b>500 feet</b> of oncoming traffic (300 feet when following).' },
    { q: 'When are roads usually most slippery in the rain?', c: ['During the first rain after a dry spell', 'After it has rained for hours', 'When it stops raining', 'At noon'], a: 0, why: 'The first rain lifts oil and dust to the surface.' },
    { q: 'A tow truck is stopped on the shoulder with flashing lights. You should:', c: ['Slow below the posted limit and move to a lane not next to it if safe', 'Keep your speed and stay in your lane', 'Stop in your lane', 'Honk to warn the driver'], a: 0, why: 'This is the <b>move-over law</b>.' }
  ],
  quiz: [
    { q: 'Headlights must be on from:', c: ['½ hour after sunset to ½ hour before sunrise', 'Sunset to sunrise', '1 hour after sunset to 1 hour before sunrise', '8 p.m. to 6 a.m.'], a: 0, why: '<b>½ hour after sunset to ½ hour before sunrise</b>, and whenever visibility is under 1,000 feet.' },
    { q: 'You must turn on your headlights whenever you can\'t see at least how far ahead?', c: ['1,000 feet', '500 feet', '200 feet', '100 feet'], a: 0, why: '<b>1,000 feet</b>.' },
    { q: 'When following another vehicle at night, dim your high beams within:', c: ['300 feet', '500 feet', '100 feet', '1,000 feet'], a: 0, why: '<b>300 feet</b> when following.' },
    { q: 'If an oncoming car\'s headlights blind you, you should:', c: ['Look toward the right edge of your lane', 'Look directly at the headlights', 'Turn on your high beams', 'Close one eye'], a: 0, why: 'Look to the <b>right edge</b> and slow down if needed.' },
    { q: 'What happens to stopping distance on slippery roads?', c: ['It can be 2 to 10 times longer', 'It stays the same with good tires', 'It is shorter', 'It is about 10% longer'], a: 0, why: 'Slippery roads multiply stopping distance <b>2 to 10 times</b>.' },
    { q: 'Which part of the road freezes first?', c: ['Bridges and overpasses', 'Roads in direct sun', 'Freeway on-ramps', 'Asphalt in town'], a: 0, why: '<b>Bridges and overpasses</b> lose heat from above and below.' },
    { q: 'If your car begins to hydroplane, you should:', c: ['Ease off the gas and steer straight', 'Brake hard', 'Accelerate to regain traction', 'Turn the wheel sharply'], a: 0, why: 'Ease off and keep steering straight until the tires grip again.' },
    { q: 'How much moving water can carry away most cars?', c: ['About 2 feet', '6 feet', '6 inches', 'Only if water covers the roof'], a: 0, why: 'About <b>2 feet</b> of moving water floats most vehicles; even 6 inches can cause loss of control.' },
    { q: 'Fines for speeding in a work zone with workers present are:', c: ['Doubled', 'The same as anywhere else', 'Halved', 'Waived for first offenses'], a: 0, why: 'Work-zone fines are <b>doubled</b>.' },
    { q: 'In Nevada, studded tires are allowed:', c: ['October 1 through April 30', 'Year-round', 'November 1 through March 31', 'Never'], a: 0, why: '<b>October 1 to April 30</b>.' }
  ]
});

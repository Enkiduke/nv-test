/* NV Track: Parking */
DT.lesson({
  id: 'nv-parking', track: 'nv', title: 'Parking Rules',
  summary: 'Parking questions are mostly about <b>numbers</b> (how far from a hydrant, a crosswalk, a railroad) and <b>colors</b> (what each curb color means). You\'ll also learn to park on a hill so your car can\'t roll into traffic.',
  goals: ['Know what each curb color means', 'Know the no-parking distances and places', 'Park on hills and parallel park correctly'],
  sections: [
    { title: 'Curb colors', html: `
{{widget:curbColors}}
<p>Parking in a <b>blue</b> (disabled) space without a placard or plates is a costly mistake: the minimum fine is <b>$250</b>. Don't block the striped access aisle beside it either.</p>
{{check:0}}
` },
    { title: 'Where you may not park', html: `
{{widget:parkDistances}}
<p>Also never park:</p>
<ul>
  <li>On a sidewalk, in a crosswalk, in an intersection, or in a bike lane.</li>
  <li>On a bridge, overpass, or in a tunnel.</li>
  <li>Beside another parked car ("double parking").</li>
  <li>In front of a driveway, or where it would block traffic or construction work.</li>
  <li>On the freeway, except in an emergency.</li>
</ul>
{{signs:no-parking,handicap}}
{{check:1}}
` },
    { title: 'Parallel parking and curbside rules', html: `
{{widget:maneuver:parallel}}
<ul>
  <li>Look for a space about <b>5 feet longer</b> than your car. Pull up alongside the car in front, about <b>2–3 feet</b> away.</li>
  <li>When parked parallel, your wheels must be within <b>18 inches</b> of the curb.</li>
  <li>Park where your vehicle can be seen from <b>200 feet</b> in each direction if you must stop on a highway.</li>
  <li>Check behind you and for bikes before opening your door into traffic.</li>
</ul>
{{check:2}}
` },
    { title: 'Parking on hills', html: `
<p>On a hill, turn your wheels so that if the car rolls, the curb (or the side of the road) stops it:</p>
{{widget:hillParking}}
<div class="tip">Always set the parking brake and leave the car in Park (or in gear with a manual). Memory aid: <b>"Up, up and away"</b>: uphill with a curb, turn wheels <b>away</b> from the curb. Every other case, turn them <b>toward</b> the curb or edge.</div>
<p>Before leaving your car: shut off the engine, set the parking brake, take the key, and lock the doors. Never turn the ignition to "lock" while the car is moving; the steering will lock.</p>
` }
  ],
  checks: [
    { q: 'A red curb means:', c: ['No stopping, standing or parking', 'Loading zone', 'Passenger pickup only', 'Limited-time parking'], a: 0, why: '<b>Red</b> = no stopping, standing or parking.' },
    { q: 'How far must you park from a fire hydrant?', c: ['15 feet', '5 feet', '30 feet', '50 feet'], a: 0, why: 'Stay at least <b>15 feet</b> from a hydrant.' },
    { q: 'When parallel parked, your wheels must be within how far from the curb?', c: ['18 inches', '6 inches', '3 feet', '12 inches'], a: 0, why: 'Within <b>18 inches</b>.' }
  ],
  quiz: [
    { q: 'What does a yellow curb mean?', c: ['Loading zone: stop only to load or unload', 'Disabled parking', 'No stopping at any time', 'Unlimited parking'], a: 0, why: '<b>Yellow</b> = loading zone.' },
    { q: 'What does a white curb mean?', c: ['Stop only long enough to pick up or drop off passengers or mail', 'Disabled parking', 'Limited-time parking', 'No parking at any time'], a: 0, why: '<b>White</b> = passenger or mail pickup/drop-off.' },
    { q: 'What does a green curb mean?', c: ['Limited-time parking', 'Loading zone', 'Emergency vehicles only', 'No parking'], a: 0, why: '<b>Green</b> = limited time; read the posted sign.' },
    { q: 'You may not park within how many feet of a crosswalk at an intersection?', c: ['20 feet', '10 feet', '50 feet', '5 feet'], a: 0, why: 'At least <b>20 feet</b>.' },
    { q: 'You may not park within how many feet of a traffic signal, stop sign or flashing beacon?', c: ['30 feet', '15 feet', '20 feet', '50 feet'], a: 0, why: 'At least <b>30 feet</b>.' },
    { q: 'You are parking downhill next to a curb. Turn your front wheels:', c: ['Toward the curb', 'Away from the curb', 'Straight ahead', 'It doesn\'t matter if the brake is set'], a: 0, why: 'Downhill: wheels <b>toward</b> the curb.' },
    { q: 'You are parking uphill next to a curb. Turn your front wheels:', c: ['Away from the curb', 'Toward the curb', 'Straight ahead', 'Toward the center of the road and then back'], a: 0, why: 'Uphill with a curb: wheels <b>away</b>, so the tire rolls back against the curb.' },
    { q: 'You are parking uphill on a road with no curb. Turn your front wheels:', c: ['Toward the side of the road (right)', 'Toward the center of the road', 'Straight ahead', 'Left'], a: 0, why: 'With no curb, turn <b>toward the edge</b>, so the car rolls off the road, not into traffic.' },
    { q: 'What is the minimum fine for illegally parking in a disabled space in Nevada?', c: ['$250', '$50', '$100', '$1,000'], a: 0, why: 'At least <b>$250</b>.' },
    { q: 'Which place is legal for parking (if no signs prohibit it)?', c: ['25 feet from a fire hydrant', 'On a bridge', 'In a bike lane', 'Next to a car parked at the curb'], a: 0, why: '25 ft is more than the 15 ft hydrant minimum. The others are always illegal.' }
  ]
});

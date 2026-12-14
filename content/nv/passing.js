/* NV Track: Passing and lane use */
DT.lesson({
  id: 'nv-passing', track: 'nv', title: 'Passing & Lane Use',
  summary: 'Passing on a two-lane road is one of the riskiest things you can do: a head-on crash at highway speed combines both cars\' speeds. Know when passing is legal, how to do it safely, and which lane to drive in.',
  goals: ['Know where passing is prohibited', 'Pass safely and return to your lane at the right time', 'Use lanes correctly, including the left-lane rule and passing on the right'],
  sections: [
    { title: 'When you may not pass', html: `
{{signs:do-not-pass,no-passing,pass-with-care}}
<p>Do not pass:</p>
<ul>
  <li>Where a <b>solid yellow line</b> is on your side of the center line, or a <b>NO PASSING ZONE</b> sign is posted.</li>
  <li>Within <b>100 feet</b> of an intersection, railroad crossing, bridge, viaduct or tunnel.</li>
  <li>On a hill or curve where you can't see far enough ahead.</li>
  <li>When a <b>school bus</b> is stopped with red lights flashing.</li>
  <li>When a vehicle has stopped for a <b>pedestrian</b> in a crosswalk.</li>
  <li>By driving on the <b>shoulder</b> or off the pavement.</li>
</ul>
{{check:0}}
` },
    { title: 'How to pass safely', html: `
<ol>
  <li>Make sure the passing lane is clear far enough ahead to complete the pass. You will need a lot of room: at 55 mph it can take 10 seconds or more.</li>
  <li>Check mirrors and your blind spot. Signal left.</li>
  <li>Accelerate and move into the passing lane. Never exceed the speed limit to pass.</li>
  <li>Signal right. Return only when you can see the <b>entire front of the passed vehicle in your rearview mirror</b>.</li>
  <li>Cancel your signal and keep your speed up. Don't slow down in front of the car you passed.</li>
</ol>
<div class="tip">Being passed? Stay in your lane and <b>don't speed up</b>. Slow down a little if needed to let the other driver get back in.</div>
` },
    { title: 'Lane use and passing on the right', html: `
<ul>
  <li><b>Slower traffic keeps right.</b> On multi-lane highways, use the left lane to pass and then move back.</li>
  <li>On highways <b>outside cities</b>, Nevada prohibits driving continuously in the left lane when it impedes traffic behind you, except when passing, turning left, or when traffic or conditions require it.</li>
  <li>You may <b>pass on the right</b> only on a road with two or more lanes in your direction, or when the vehicle ahead is turning left and there's room. Never leave the pavement to pass.</li>
  <li>Be extra careful passing on the right: the other driver may not expect you there.</li>
</ul>
{{sign:slower-traffic}}
{{check:1}}
` },
    { title: 'Bicycles', html: `
<div class="law">When passing a bicycle, move into the <b>left lane</b> if there is one in your direction. If not, leave at least <b>3 feet</b> between your car and the cyclist.</div>
{{signs:bike-xing}}
` }
  ],
  checks: [
    { q: 'You may not pass within how many feet of an intersection or railroad crossing?', c: ['100 feet', '50 feet', '200 feet', '500 feet'], a: 0, why: 'No passing within <b>100 feet</b> of intersections, railroad crossings, bridges, viaducts and tunnels.' },
    { q: 'When passing a cyclist on a road with only one lane in your direction, leave at least:', c: ['3 feet', '1 foot', '6 feet', '10 feet'], a: 0, why: 'At least <b>3 feet</b>, or move fully into the left lane if one exists.' }
  ],
  quiz: [
    { q: 'After passing a vehicle, it is safe to return to your lane when:', c: ['You can see the entire front of the passed vehicle in your rearview mirror', 'You are one car length ahead', 'The other driver flashes their lights', 'You have passed its rear bumper'], a: 0, why: 'Wait until you see the passed vehicle\'s <b>whole front</b> in your rearview mirror.' },
    { q: 'You are being passed on a two-lane road. You should:', c: ['Stay in your lane and not speed up', 'Speed up to make the pass shorter', 'Move onto the shoulder', 'Brake hard'], a: 0, why: 'Don\'t speed up. Hold your lane and help the passer return safely.' },
    { q: 'Passing on the right is allowed:', c: ['On a road with two or more lanes going your way', 'On the shoulder if it is paved', 'Whenever the car ahead is slow', 'Never'], a: 0, why: 'Pass on the right only on multi-lane roads (or around a left-turner) and <b>never</b> off the pavement.' },
    { q: 'While passing, you may exceed the speed limit:', c: ['Never', 'By up to 10 mph', 'Only on rural highways', 'If the other car speeds up'], a: 0, why: 'You may <b>never</b> exceed the limit to pass.' },
    { q: 'On a multi-lane highway, slower traffic should:', c: ['Keep to the right', 'Keep to the left', 'Use the center lane', 'Use the shoulder'], a: 0, why: '<b>Slower traffic keeps right.</b>' },
    { q: 'A pennant-shaped yellow sign on the left side of the road means:', c: ['No passing zone', 'Pass with care', 'Road narrows', 'Merge left'], a: 0, why: 'The pennant marks the start of a <b>no passing zone</b>.', fig: 'sign:no-passing' },
    { q: 'Which is a place where passing is prohibited?', c: ['On a hill or curve where you can\'t see far enough ahead', 'On a straight road with a broken yellow center line', 'On a four-lane highway in the left lane', 'On a road with a broken white line'], a: 0, why: 'Never pass where you can\'t see oncoming traffic.' }
  ]
});

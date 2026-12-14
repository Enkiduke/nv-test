/* Skills Track: Seeing and thinking ahead */
DT.lesson({
  id: 'sk-seeing', track: 'skills', title: 'Seeing & Thinking Ahead',
  summary: 'Almost everything you do as a driver starts with your eyes. Expert drivers look <b>farther ahead</b>, <b>scan</b> constantly, and run a simple mental routine to spot trouble early and decide what to do before it reaches them.',
  goals: ['Use the 12-second visual lead and keep your eyes moving', 'Apply a search-identify-predict-decide-execute routine', 'Search intersections with left-right-left'],
  sections: [
    { title: 'Look far ahead', html: `
<div class="bignum"><div><b>12 sec</b><span>look ahead in town (about a block)</span></div><div><b>20–30 sec</b><span>look ahead on the freeway</span></div><div><b>4–8 sec</b><span>your "potential stopping zone"</span></div></div>
<p>New drivers tend to stare at the road just past the hood. Instead, look <b>12 seconds ahead</b>, the distance you'll travel in the next 12 seconds. That gives you time to slow down or change lanes calmly instead of slamming on the brakes.</p>
<ul>
  <li>Keep your eyes moving: far ahead, near, mirrors (every 5–8 seconds), gauges, back to the road.</li>
  <li>Don't stare at one thing, including the car directly ahead.</li>
  <li>Watch for clues: brake lights several cars ahead, exhaust from a parked car about to pull out, a ball in the street, a turned front wheel.</li>
</ul>
{{check:0}}
` },
    { title: 'A thinking routine', html: `
<p>Driving educators teach several versions of a "see-think-do" process. Here's one: <b>S-I-P-D-E</b>. Step through it:</p>
{{widget:sipde}}
` },
    { title: 'Intersections: left-right-left', html: `
<p>Before you enter an intersection, even with a green light:</p>
<ol>
  <li>Look <b>left</b> (traffic from the left reaches you first).</li>
  <li>Look <b>right</b>.</li>
  <li>Look <b>left again</b> (things may have changed).</li>
  <li>Glance ahead and check for pedestrians in the crosswalks, and for anyone running the red.</li>
</ol>
<p>At a stop sign with a blocked view, stop at the line, then <b>creep forward</b> slowly until you can see, and look again.</p>
{{check:1}}
` }
  ],
  checks: [
    { q: 'In city driving, how far ahead should you look?', c: ['About 12 seconds (roughly a block)', 'About 2 seconds', 'Just past the hood', 'A mile'], a: 0, why: 'A <b>12-second</b> visual lead gives you time to plan.' },
    { q: 'Your light just turned green. Before going, you should:', c: ['Look left, right, then left again', 'Go immediately; you have the green', 'Honk to warn others', 'Check your gauges'], a: 0, why: 'Someone may be running the red. Search first.' }
  ],
  quiz: [
    { q: 'How often should you check your mirrors?', c: ['Every 5 to 8 seconds', 'Only before changing lanes', 'Once a minute', 'Only when braking'], a: 0, why: 'Frequent mirror checks keep you aware of traffic behind and beside you.' },
    { q: 'You see exhaust coming from a parked car ahead with someone in the driver\'s seat. This suggests:', c: ['It may pull out into your path', 'It\'s safe to pass closely', 'The car is broken', 'Nothing'], a: 0, why: 'Exhaust and a driver = possible pull-out. Slow and give room.' },
    { q: 'In S-I-P-D-E, the "P" stands for:', c: ['Predict', 'Pass', 'Park', 'Pause'], a: 0, why: 'Search, Identify, <b>Predict</b>, Decide, Execute.' },
    { q: 'Why look left first at an intersection?', c: ['Traffic from the left is closest to your path', 'It\'s the law', 'The sun is usually on the left', 'Pedestrians come from the left'], a: 0, why: 'Cars from the left reach your lane first.' },
    { q: 'Your view at a stop sign is blocked by a hedge. You should:', c: ['Stop at the line, then creep forward until you can see', 'Go quickly to get through', 'Honk and go', 'Back up and find another route'], a: 0, why: 'Stop first, then edge forward to look.' },
    { q: 'Looking far ahead mostly helps you:', c: ['Spot problems early and avoid sudden stops', 'Drive faster', 'Ignore your mirrors', 'Save fuel only'], a: 0, why: 'Early detection = calm, early responses.' }
  ]
});

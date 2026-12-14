/* Skills Track: Managing space */
DT.lesson({
  id: 'sk-space', track: 'skills', title: 'Managing Space Around You',
  summary: 'Think of your car as sitting inside a bubble of space: ahead, behind and on both sides. Space is time, and time lets you fix other people\'s mistakes. Keep your bubble as big as you can.',
  goals: ['Keep a safe following distance and know when to add more', 'Manage space to the sides and behind', 'Choose a lane position that gives you an escape route'],
  sections: [
    { title: 'Space ahead', html: `
<p>Try the simulator. Set a following gap, then hit <b>Sudden stop</b> to see whether you'd have room:</p>
{{widget:followDistance}}
<ul>
  <li>Use at least <b>3 seconds</b> at normal speeds; more in rain, at night, behind motorcycles or large trucks, and when you're tired.</li>
  <li>The space ahead is the only space you fully control. Protect it.</li>
</ul>
{{check:0}}
` },
    { title: 'Space to the sides and behind', html: `
<ul>
  <li>Don't drive alongside other cars for long, especially in their blind spots. Either drop back or pass.</li>
  <li>Keep an <b>escape route</b>: an open lane or shoulder you could move into. On a multi-lane road, the center lane often gives you options both ways.</li>
  <li>Split the difference: if there are hazards on both sides (an oncoming car and a cyclist), slow down and let them pass one at a time, rather than squeezing between them.</li>
  <li><b>Tailgater behind you?</b> You can't control them, but you can increase space <b>ahead</b>, so you never need to brake suddenly. If possible, change lanes and let them by.</li>
  <li>When stopped, leave room ahead so you can pull around if a car behind you isn't stopping.</li>
</ul>
<div class="figrow"><div>{{sign:space}}<br>Keep your space cushion</div></div>
{{check:1}}
` }
  ],
  checks: [
    { q: 'You are following a motorcycle in the rain at night. Your following distance should be:', c: ['Well more than 3 seconds', 'Exactly 2 seconds', '1 second, so the rider sees you', 'The same as always'], a: 0, why: 'Each factor (motorcycle, rain, darkness) calls for more space.' },
    { q: 'An oncoming car and a cyclist on your side will meet you at the same spot. The best choice is to:', c: ['Slow down so you pass them one at a time', 'Speed up to squeeze between them', 'Honk at the cyclist', 'Drive over the center line'], a: 0, why: 'Handle one hazard at a time by adjusting speed.' }
  ],
  quiz: [
    { q: 'What is an escape route?', c: ['An open space you could move into to avoid a crash', 'A detour sign', 'The shoulder you drive on in traffic', 'A freeway exit'], a: 0, why: 'Always know where you could go.' },
    { q: 'Someone is tailgating you. The best thing to do is:', c: ['Increase your following distance ahead and let them pass when possible', 'Brake suddenly to warn them', 'Speed up', 'Stop in the lane'], a: 0, why: 'More space ahead lets you slow gently.' },
    { q: 'Driving for a long time beside another car on a multi-lane road is risky because:', c: ['You may be in their blind spot and have no escape route', 'It\'s illegal', 'It wastes fuel', 'It\'s not risky'], a: 0, why: 'Drop back or pass.' },
    { q: 'When stopped in traffic, leave space ahead so that:', c: ['You can pull around if needed', 'Other cars can cut in', 'You can see the car\'s license plate', 'You save fuel'], a: 0, why: 'Space ahead = options.' },
    { q: 'The space you have the MOST control over is:', c: ['The space ahead of you', 'The space behind you', 'The space to your left', 'The space to your right'], a: 0, why: 'You control your speed, so you control the gap ahead.' }
  ]
});

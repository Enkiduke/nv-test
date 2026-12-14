/* Skills Track: Passing the road test */
DT.lesson({
  id: 'sk-roadtest', track: 'skills', title: 'Passing Your Road Test',
  summary: 'The Nevada road (skills) test checks that you can drive safely in normal traffic. The examiner isn\'t looking for perfection. They want to see that you\'re <b>safe, legal and in control</b>. Here\'s how to prepare.',
  goals: ['Bring the right documents and a test-ready car', 'Know what the examiner watches for', 'Avoid the mistakes that cause automatic failure'],
  sections: [
    { title: 'Before test day', html: `
<ul>
  <li>Teen applicants: bring your <b>driver education certificate</b> and your completed <b>Beginning Driver Experience Log (DLD-130)</b> with your 50 hours, filled out in blue or black ink.</li>
  <li>Bring your permit and proof of identity, plus the car's current <b>registration</b> and <b>insurance</b> card.</li>
  <li>No passengers or animals may ride along during the test.</li>
</ul>
<p>The examiner inspects the car first. Make sure everything on this list works:</p>
{{widget:checklist:roadtest}}
{{check:0}}
` },
    { title: 'What the examiner watches', html: `
<div class="grid g2">
  <div class="card" style="margin:0"><h3>Observation</h3><p style="margin:0">Mirror checks, head checks before lane changes and pulling out, scanning intersections. Move your head so they can see you look.</p></div>
  <div class="card" style="margin:0"><h3>Speed control</h3><p style="margin:0">At or just under the limit, slower in school zones and for conditions. Too slow is a mistake too.</p></div>
  <div class="card" style="margin:0"><h3>Stops</h3><p style="margin:0">Full stop behind the stop line, no rolling. Smooth, not jerky.</p></div>
  <div class="card" style="margin:0"><h3>Lane position and turns</h3><p style="margin:0">Correct lane before and after turns, signal early, no wide or cut corners.</p></div>
  <div class="card" style="margin:0"><h3>Following distance</h3><p style="margin:0">At least 2–3 seconds, and space when stopped behind cars.</p></div>
  <div class="card" style="margin:0"><h3>Maneuvers</h3><p style="margin:0">Backing, parking and possibly a turnabout, done slowly and safely.</p></div>
</div>
` },
    { title: 'Mistakes that end a test', html: `
<p>Nevada's handbook says phone use is an automatic failure. Examiners also commonly end or fail a test for serious safety errors like these:</p>
<div class="warnbox">
<ul style="margin:0">
  <li>Using a <b>cell phone</b> during the test (automatic failure).</li>
  <li>Any dangerous action, or the examiner having to take action to prevent a crash.</li>
  <li>Breaking a traffic law: running a stop sign or red light, speeding, failing to yield to a pedestrian.</li>
  <li>Hitting a curb hard, another vehicle, or an object.</li>
</ul>
</div>
<p>You also may not use certain convenience features such as <b>cruise control or park assist</b> during the test.</p>
<div class="tip"><b>Nervous?</b> Practice the test routes' types of roads with your supervising driver. On test day, narrate in your head ("mirror, signal, head check"). If you make a small mistake, let it go and focus on the next block. One mistake rarely fails you; panicking afterward can.</div>
{{check:1}}
` }
  ],
  checks: [
    { q: 'Which of these is NOT allowed in the car during your Nevada road test?', c: ['A passenger or pet', 'Your registration', 'Your insurance card', 'The examiner'], a: 0, why: 'No passengers or animals may ride along.' },
    { q: 'During the road test, what happens if you use your cell phone?', c: ['You automatically fail', 'You lose a few points', 'The examiner gives a warning', 'Nothing if it\'s on speaker'], a: 0, why: 'Phone use = <b>automatic failure</b>.' }
  ],
  quiz: [
    { q: 'What is the fee for a road test retest in Nevada?', c: ['$10', '$25', '$50', 'Free'], a: 0, why: 'Retests are <b>$10</b>; the initial test fee is $25.' },
    { q: 'Which feature may NOT be used during the Nevada road test?', c: ['Cruise control', 'Turn signals', 'Mirrors', 'Headlights'], a: 0, why: 'Convenience features like cruise control and park assist aren\'t allowed.' },
    { q: 'At a stop sign during the road test, you should:', c: ['Stop completely behind the stop line', 'Slow to about 3 mph', 'Stop past the line to see better', 'Only stop if cars are coming'], a: 0, why: 'A rolling stop is a common reason for failing.' },
    { q: 'Teen applicants must bring which log to the road test?', c: ['The Beginning Driver Experience Log (DLD-130)', 'A fuel receipt log', 'A school attendance log only', 'No log is needed'], a: 0, why: 'The <b>DLD-130</b> log records your supervised hours.' },
    { q: 'Before changing lanes on the road test, the examiner expects you to:', c: ['Check mirrors, signal, and turn your head to check the blind spot', 'Signal only', 'Check the rearview mirror only', 'Change lanes quickly'], a: 0, why: 'Mirror, signal, <b>head check</b>.' }
  ]
});

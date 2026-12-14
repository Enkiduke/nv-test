/* Skills Track: Know your car */
DT.lesson({
  id: 'sk-car', track: 'skills', title: 'Know Your Car',
  summary: 'Before you can drive well, you need to know your tools: the controls, the dashboard, the mirrors, and a quick routine that catches problems before they become emergencies.',
  goals: ['Find and use the main controls', 'Read dashboard warning lights', 'Set up your seat and mirrors and do a pre-drive check'],
  sections: [
    { title: 'Controls you\'ll use every trip', html: `
<div class="grid g2">
  <div class="card" style="margin:0"><h3>Pedals</h3><p style="margin:0"><b>Accelerator</b> (right) and <b>brake</b> (left of it). Use your <b>right foot only</b> for both, heel on the floor, pivoting between them. A manual car adds a <b>clutch</b> on the far left for your left foot.</p></div>
  <div class="card" style="margin:0"><h3>Gear selector</h3><p style="margin:0"><b>P</b>ark, <b>R</b>everse, <b>N</b>eutral, <b>D</b>rive, and often a low gear (L, 2, or B) for steep hills. Keep your foot on the brake when shifting.</p></div>
  <div class="card" style="margin:0"><h3>Parking brake</h3><p style="margin:0">A lever, pedal or button. Set it every time you park, not just on hills.</p></div>
  <div class="card" style="margin:0"><h3>Stalks and switches</h3><p style="margin:0">Turn signals, headlights and high beams, wipers and washer, hazard flashers, horn, defrosters.</p></div>
</div>
<div class="tip" style="margin-top:12px">Sit in a new-to-you car and find every control <b>before</b> you start the engine. Hunting for the wiper switch in a sudden rainstorm is a distraction you don't need.</div>
` },
    { title: 'Dashboard warning lights', html: `
<p>Lights in <b style="color:#dc2626">red</b> usually mean stop soon and check; <b style="color:#ca8a04">yellow/amber</b> means service soon; <b style="color:#16a34a">green</b> or <b style="color:#2563eb">blue</b> means a system is on. Click each one:</p>
{{widget:dashLights}}
{{check:0}}
` },
    { title: 'Seat, mirrors and belt', html: `
<ul>
  <li><b>Seat:</b> close enough that your wrists rest on top of the wheel with arms extended, and you can press the brake fully with your knee slightly bent. Sit at least <b>10 inches</b> from the steering wheel airbag.</li>
  <li><b>Head restraint:</b> the middle of it level with the back of your head, not your neck.</li>
  <li><b>Mirrors:</b> set side mirrors so you can just barely see your own car's side; this reduces blind spots. Center the rearview mirror on the back window.</li>
  <li><b>Seat belt:</b> lap belt low on the hips, shoulder belt across chest and collarbone.</li>
</ul>
{{widget:mirrors}}
{{check:1}}
` },
    { title: 'A pre-drive routine', html: `
{{widget:checklist:walkaround}}
<p>Then, inside the car, put these steps in order:</p>
{{widget:order:prestart}}
` }
  ],
  checks: [
    { q: 'A red warning light shaped like an oil can comes on while driving. You should:', c: ['Pull over safely and turn off the engine as soon as possible', 'Ignore it until your next oil change', 'Speed up to get home faster', 'Turn on your hazards and keep driving for an hour'], a: 0, why: 'Red oil pressure means the engine may be losing lubrication. Stop soon to avoid serious damage.' },
    { q: 'Why set your side mirrors so you barely see your own car?', c: ['To reduce blind spots', 'To see your tires', 'So passengers can use them', 'It\'s required by law'], a: 0, why: 'Angling mirrors outward covers more of the lanes beside you.' }
  ],
  quiz: [
    { q: 'Which foot should you use to brake in an automatic car?', c: ['Your right foot', 'Your left foot', 'Either foot', 'Both feet'], a: 0, why: 'Use your <b>right foot</b> for both pedals to avoid pressing both at once.' },
    { q: 'How far should you sit from the steering wheel airbag?', c: ['At least 10 inches', 'At least 2 inches', 'At least 3 feet', 'As close as possible'], a: 0, why: 'At least <b>10 inches</b>.' },
    { q: 'A yellow/amber dashboard light usually means:', c: ['A system needs service soon', 'Stop immediately', 'Everything is normal', 'Your high beams are on'], a: 0, why: 'Amber = check or service soon. Red = urgent.' },
    { q: 'Before backing out of your driveway, the best habit is to:', c: ['Walk around the car to check for children, pets and objects', 'Rely on your backup camera only', 'Honk twice and back up quickly', 'Use only your rearview mirror'], a: 0, why: 'A quick walk-around catches what mirrors and cameras miss.' },
    { q: 'Your head restraint should be adjusted so that:', c: ['Its middle is level with the back of your head', 'It touches your neck', 'It is as low as it goes', 'It is removed for comfort'], a: 0, why: 'Proper height prevents whiplash in a rear-end crash.' },
    { q: 'You should set the parking brake:', c: ['Every time you park', 'Only on steep hills', 'Only in manual cars', 'Only in winter'], a: 0, why: 'Make it a habit every time.' }
  ]
});

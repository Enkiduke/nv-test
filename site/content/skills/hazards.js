/* Skills Track: Hazard perception lab */
DT.lesson({
  id: 'sk-hazards', track: 'skills', title: 'Hazard Perception Lab',
  summary: 'Crash research shows new drivers don\'t lack reflexes. They lack <b>hazard perception</b>: they don\'t notice danger as early as experienced drivers. The good news: it can be trained. Click everything that could become a problem in each scene.',
  goals: ['Spot hazards in residential, downtown and freeway scenes', 'Recognize "hidden" hazards: what might be behind or about to happen', 'Respond early: slow, cover the brake, make space'],
  sections: [
    { title: 'Residential streets', html: `
<p>Neighborhoods hide hazards: kids between parked cars, cars backing out of driveways, pets, cyclists. Find all the hazards:</p>
{{widget:hazardScene:residential}}
<div class="tip">A ball rolling into the street almost always has a child following it. Slow down and cover the brake.</div>
{{check:0}}
` },
    { title: 'Downtown', html: `
<p>Busy streets mean pedestrians, doors opening, buses pulling out, delivery vans and drivers hunting for parking. Find the hazards:</p>
{{widget:hazardScene:downtown}}
` },
    { title: 'Freeway', html: `
<p>At freeway speeds, hazards come fast: merging traffic, sudden slowdowns, debris, trucks with big blind spots. Find the hazards:</p>
{{widget:hazardScene:freeway}}
{{check:1}}
` },
    { title: 'Turning perception into action', html: `
<p>Seeing a hazard is only useful if you respond early. For every hazard you spot, choose one or more:</p>
<div class="grid g3">
  <div class="card" style="margin:0"><h3>Slow down</h3><p style="margin:0">Buys time and shortens your stopping distance.</p></div>
  <div class="card" style="margin:0"><h3>Make space</h3><p style="margin:0">Move away from the hazard within your lane, or change lanes.</p></div>
  <div class="card" style="margin:0"><h3>Communicate</h3><p style="margin:0">Tap the brakes, signal, use the horn or lights so others see you.</p></div>
</div>
<p style="margin-top:12px">Practice hazard spotting as a passenger too: call out what you see. It builds the habit fast.</p>
` }
  ],
  checks: [
    { q: 'You see a ball bounce into the street ahead. What\'s the best response?', c: ['Slow down and be ready to stop for a child', 'Swerve around the ball', 'Honk and continue', 'Speed up to pass quickly'], a: 0, why: 'Expect a child to follow the ball.' },
    { q: 'On the freeway, brake lights flash several cars ahead. You should:', c: ['Ease off the gas and get ready to brake', 'Change lanes immediately without looking', 'Wait until the car directly ahead brakes', 'Speed up to pass'], a: 0, why: 'Reacting to brake lights <b>ahead</b> of the car in front gives you extra time.' }
  ],
  quiz: [
    { q: 'Why are new drivers more likely to crash?', c: ['They notice hazards later than experienced drivers', 'They have slower reflexes', 'They drive newer cars', 'They drive too slowly'], a: 0, why: 'Hazard perception, not reflexes, is the main gap.' },
    { q: 'You\'re driving past a row of parked cars. A car door could open. You should:', c: ['Leave extra space, about a door\'s width, if you can', 'Drive as close as possible to the parked cars', 'Speed up', 'Honk continuously'], a: 0, why: 'Give a door-width of room when you can.' },
    { q: 'A bus is stopped at a bus stop ahead. Which is a hazard to expect?', c: ['Pedestrians walking out in front of the bus', 'The bus backing up', 'The bus turning left immediately', 'No hazard'], a: 0, why: 'Passengers often cross in front of the bus, hidden from your view.' },
    { q: 'You see a car\'s backup lights turn on in a driveway ahead. You should:', c: ['Slow down and be ready to stop or honk', 'Speed up to pass before it backs out', 'Ignore it', 'Flash your high beams'], a: 0, why: 'The driver may not see you. Prepare to stop.' },
    { q: 'Which is the best habit to build hazard perception?', c: ['Call out hazards you see while riding as a passenger', 'Drive only at night', 'Listen to loud music', 'Look only at the car ahead'], a: 0, why: 'Commentary driving trains your eyes.' }
  ]
});

/* Skills Track: Parking and turnabouts */
DT.lesson({
  id: 'sk-maneuvers', track: 'skills', title: 'Parking & Turnabouts',
  summary: 'Parking and turning around are slow-speed skills that need precision. Watch each maneuver step by step, then practice in an empty parking lot with cones or boxes before trying it on the street.',
  goals: ['Parallel park in steps', 'Park in a perpendicular (straight-in) space', 'Turn around with a three-point turn'],
  sections: [
    { title: 'Parallel parking', html: `
{{widget:maneuver:parallel}}
<p>Now put the steps in order:</p>
{{widget:order:parallel}}
<div class="tip">Go <b>slowly</b>: creep speed makes small corrections easy. If you're too far from the curb or crooked, pull out and try again. That's what good drivers do.</div>
{{check:0}}
` },
    { title: 'Perpendicular parking', html: `
{{widget:maneuver:perpendicular}}
<ul>
  <li>Stay 5–6 feet from the row of parked cars so you have room to swing in.</li>
  <li>Begin turning when your side mirror lines up with the first line of the space (or the space before it, in tight lots).</li>
  <li>Stop when your front is even with the cars beside you; don't hit the curb or the car ahead.</li>
  <li>Backing out: go very slowly and watch both ways. Pedestrians and cars appear quickly in lots. Backing in (or pulling through) lets you drive out forward, which is safer.</li>
</ul>
` },
    { title: 'Three-point turn', html: `
<p>Use a three-point turn (sometimes called a K-turn) to turn around on a narrow street when there's no driveway or intersection to use. Make sure it's legal and you can see well in both directions.</p>
{{widget:maneuver:threepoint}}
<ol>
  <li>Signal right, pull to the right edge and stop.</li>
  <li>Signal left. Check traffic. Turn the wheel sharply left and move slowly across the road, stopping before the far curb.</li>
  <li>Shift to reverse. Turn the wheel sharply right, look over your shoulder, and back up slowly, stopping before the curb.</li>
  <li>Shift to drive, turn left, and pull forward into your new lane.</li>
</ol>
{{check:1}}
` }
  ],
  checks: [
    { q: 'Before you begin backing into a parallel space, your car should be:', c: ['Beside the car ahead of the space, about 2–3 feet away', 'Directly behind the space', 'Touching the car ahead', 'Already halfway in the space'], a: 0, why: 'Line up beside the car ahead, about <b>2–3 feet</b> away.' },
    { q: 'During the first step of a three-point turn, you turn the wheel:', c: ['Sharply left and move slowly across the road', 'Sharply right and back up', 'Straight and back up', 'Left and accelerate quickly'], a: 0, why: 'Start with a sharp left across the road, stopping short of the far curb.' }
  ],
  quiz: [
    { q: 'After parallel parking, your wheels should be within how far of the curb?', c: ['18 inches', '3 feet', '6 inches', '24 inches'], a: 0, why: 'Within <b>18 inches</b>.' },
    { q: 'A parallel parking space should be about how much longer than your car?', c: ['About 5 feet', 'About 1 foot', 'Twice as long', 'Exactly the same length'], a: 0, why: 'Look for a space about <b>5 feet</b> longer.' },
    { q: 'When backing out of a parking space, you should:', c: ['Back slowly while watching both directions for cars and pedestrians', 'Back out quickly before cars come', 'Rely on the camera only', 'Honk the whole time'], a: 0, why: 'Slow, and look both ways.' },
    { q: 'When is a three-point turn appropriate?', c: ['On a narrow street with good visibility where turning around is legal', 'On a busy freeway', 'On a hill crest', 'In an intersection with heavy traffic'], a: 0, why: 'Only where it\'s legal and you can see well.' },
    { q: 'What speed is best for parking maneuvers?', c: ['A slow creep', 'About 15 mph', 'As fast as possible', 'It doesn\'t matter'], a: 0, why: 'Slow speed makes precise corrections possible.' }
  ]
});

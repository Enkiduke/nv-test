/* Skills Track: Steering, braking, smooth control */
DT.lesson({
  id: 'sk-control', track: 'skills', title: 'Steering, Braking & Smooth Control',
  summary: 'Good drivers are <b>smooth</b>. Smooth steering, braking and acceleration keep your tires gripping, keep passengers comfortable, and show the examiner you\'re in control.',
  goals: ['Hold and turn the steering wheel correctly', 'Brake and accelerate smoothly', 'Back up safely and control speed on hills'],
  sections: [
    { title: 'Hand position and steering', html: `
{{widget:handPosition}}
<ul>
  <li><b>Hand-to-hand (push-pull):</b> one hand pushes the wheel up while the other slides to receive it and pulls down. Your hands never cross, and they stay clear of the airbag. Good for most turns.</li>
  <li><b>Hand-over-hand:</b> for sharp, low-speed turns like parking. Crossing over the airbag is less of a concern at those speeds.</li>
  <li>After a turn, let the wheel slide back through loosely-held hands, while controlling it. Don't let go of it.</li>
  <li><b>Look where you want to go.</b> Your hands follow your eyes. Look through the turn to where you'll end up.</li>
</ul>
{{check:0}}
` },
    { title: 'Smooth braking and acceleration', html: `
<ul>
  <li>Accelerate gently from a stop. Hard starts waste fuel and can spin tires on slick roads.</li>
  <li><b>Brake early and gradually.</b> Begin with light pressure, increase as needed, then ease off just before you stop so the car doesn't jerk. Professional drivers call this "squeeze and release."</li>
  <li>Stop where you can see the <b>tires of the car ahead touching the road</b>. That leaves room to go around it if it stalls.</li>
  <li>Cover the brake (foot hovering over it) when approaching hazards such as a ball rolling into the street or a stale green light.</li>
</ul>
` },
    { title: 'Hills and backing', html: `
<ul>
  <li><b>Going up:</b> press the gas more to hold speed. Near the crest, slow down and stay right; you can't see what's over the top.</li>
  <li><b>Going down:</b> shift to a lower gear (L, 2 or B) on long, steep grades so the engine helps hold you back. Riding the brakes all the way down can overheat them, and they can fade.</li>
  <li><b>Backing up:</b> check behind the car first. Turn your body and look over your right shoulder through the rear window (use mirrors and camera as extra help). Back <b>slowly</b>, and turn the wheel in the direction you want the <b>rear</b> of the car to go.</li>
</ul>
{{check:1}}
` }
  ],
  checks: [
    { q: 'The steering method where hands don\'t cross and stay clear of the airbag is called:', c: ['Hand-to-hand (push-pull)', 'Hand-over-hand', 'One-hand palming', 'Shuffle-and-cross'], a: 0, why: '<b>Push-pull</b> keeps arms out of the airbag\'s path.' },
    { q: 'When backing up, which way should you turn the wheel to move the rear of the car to the right?', c: ['To the right', 'To the left', 'It doesn\'t matter', 'Keep it straight and use the brakes'], a: 0, why: 'Turn the wheel the way you want the <b>rear</b> to go.' }
  ],
  quiz: [
    { q: 'When stopped behind another car, leave enough room to see:', c: ['Its rear tires touching the pavement', 'Its license plate only', 'Its roof', 'Nothing; pull up close'], a: 0, why: 'That gap lets you steer around it if needed.' },
    { q: 'On a long, steep downhill grade you should:', c: ['Shift to a lower gear', 'Shift to neutral and coast', 'Ride the brake the whole way', 'Turn off the engine'], a: 0, why: 'A lower gear lets the engine help slow you and saves your brakes.' },
    { q: 'The best way to stop smoothly is to:', c: ['Brake early and gradually, easing off just before stopping', 'Brake hard at the last moment', 'Shift to neutral', 'Pump the brakes'], a: 0, why: 'Gradual pressure, then ease off.' },
    { q: 'When steering through a turn, you should look:', c: ['Through the turn to where you want to go', 'At the hood of your car', 'At the curb next to you', 'In the rearview mirror'], a: 0, why: 'Your hands follow your eyes.' },
    { q: 'Riding the brakes down a long hill can cause:', c: ['Brake fade from overheating', 'Better fuel economy', 'Stronger braking', 'Nothing'], a: 0, why: 'Overheated brakes lose power ("fade").' },
    { q: 'When backing up, the best way to see is to:', c: ['Turn and look over your shoulder through the rear window, using mirrors and camera as extra help', 'Use only the backup camera', 'Use only the side mirrors', 'Open the door and lean out'], a: 0, why: 'Look directly behind; cameras and mirrors have blind spots.' }
  ]
});

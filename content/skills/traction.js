/* Skills Track: Traction, skids, wet roads */
DT.lesson({
  id: 'sk-traction', track: 'skills', title: 'Traction, Skids & Wet Roads',
  summary: 'Your car touches the road through four patches of rubber, each about the size of your hand. Everything you do (steer, brake, accelerate) uses up some of that grip. Ask for too much at once and you skid.',
  goals: ['Understand what reduces traction', 'Prevent skids with smooth inputs and the right speed', 'Recover from a skid'],
  sections: [
    { title: 'The traction budget', html: `
<p>Tires have a limited amount of grip. Braking hard <b>and</b> turning hard at the same time can use more than you have. That's why you should do most of your braking <b>before</b> a curve, in a straight line, then ease through the turn.</p>
<p>Traction drops with:</p>
<ul>
  <li><b>Water, snow, ice, sand and gravel</b>. Desert roads collect sand at the edges and after wind.</li>
  <li><b>Worn tires</b> (check tread with the penny test) and <b>under-inflated</b> tires.</li>
  <li><b>Higher speed</b>, which reduces how well tires clear water, causing hydroplaning.</li>
  <li><b>Oil</b>, especially in the first rain after a long dry spell, and in the center of lanes at intersections.</li>
</ul>
{{widget:pennyTest}}
{{check:0}}
` },
    { title: 'Skids and recovery', html: `
{{widget:skid}}
<ul>
  <li><b>Rear-wheel skid</b> (the back slides out): ease off the gas and brake, and <b>look and steer where you want the front of the car to go</b>. Be ready to correct back the other way as the car straightens; don't overcorrect.</li>
  <li><b>Front-wheel skid</b> (the car plows straight even though you're turning): ease off the gas, straighten the wheel slightly so the tires can grip, then steer gently once they do.</li>
  <li><b>Braking skid</b> (wheels locked): with ABS, keep firm pressure and steer. Without ABS, ease off the brake until the wheels roll, then reapply more gently.</li>
</ul>
{{check:1}}
` },
    { title: 'Stopping on slippery roads', html: `
<p>Compare stopping distances on different surfaces:</p>
{{widget:stoppingDistance}}
<div class="warnbox">On ice at just 30 mph, stopping can take more than <b>370 feet</b>, longer than a football field. Slow down long before you think you need to.</div>
` }
  ],
  checks: [
    { q: 'Where should you do most of your braking for a curve?', c: ['Before the curve, while going straight', 'In the middle of the curve', 'At the exit of the curve', 'It doesn\'t matter'], a: 0, why: 'Braking and turning hard together can exceed your tires\' grip.' },
    { q: 'The rear of your car begins sliding to the right. You should:', c: ['Ease off the pedals and steer where you want the front to go', 'Slam on the brakes', 'Accelerate hard', 'Let go of the wheel'], a: 0, why: 'Look and steer where you want to go, gently.' }
  ],
  quiz: [
    { q: 'The penny test checks:', c: ['Tire tread depth', 'Tire pressure', 'Brake pad thickness', 'Oil level'], a: 0, why: 'If you can see all of Lincoln\'s head, the tread is too worn.' },
    { q: 'Hydroplaning is more likely when:', c: ['Speed is high and tires are worn', 'Driving slowly with new tires', 'Roads are dry', 'It\'s cold and sunny'], a: 0, why: 'Speed and worn tread both reduce water clearing.' },
    { q: 'In a front-wheel skid (car keeps going straight while you steer), you should:', c: ['Ease off the gas and straighten the wheel slightly until the tires grip', 'Turn the wheel even more', 'Brake hard', 'Accelerate'], a: 0, why: 'Let the tires regain grip, then steer gently.' },
    { q: 'Which uses the MOST traction at once?', c: ['Hard braking while turning sharply', 'Gentle braking in a straight line', 'Cruising at a steady speed', 'Light steering at low speed'], a: 0, why: 'Combining hard inputs uses up the traction budget.' },
    { q: 'Under-inflated tires:', c: ['Reduce grip and handling', 'Improve grip in the rain', 'Have no effect', 'Improve fuel economy'], a: 0, why: 'Check pressure monthly when the tires are cold.' }
  ]
});

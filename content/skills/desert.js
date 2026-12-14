/* Skills Track: Nevada roads */
DT.lesson({
  id: 'sk-desert', track: 'skills', title: 'Nevada Roads: Desert, Mountains & Wildlife',
  summary: 'Nevada has some of the emptiest highways in the country, along with 100°+ summers, mountain passes, open range cattle and herds of wild horses. A little preparation turns a breakdown in the desert from an emergency into an inconvenience.',
  goals: ['Prepare your car and yourself for long desert drives', 'Handle open range, wildlife and wild horses', 'Drive mountain roads and winter passes safely'],
  sections: [
    { title: 'Heat and long distances', html: `
{{widget:desertTemp}}
<ul>
  <li>Some Nevada highways have <b>100 miles or more</b> between gas stations. Fill up when you're at half a tank, and check signs like "NEXT SERVICES 80 MILES."</li>
  <li>Heat is hard on <b>tires</b> (check pressure), <b>batteries</b> and <b>cooling systems</b>. Watch your temperature gauge.</li>
  <li>Cell coverage disappears on many rural routes. Tell someone your route and when you'll arrive.</li>
  <li>If you break down: stay with your car (it's easier to spot than a person, and it gives shade). Raise the hood, turn on hazards, and drink water.</li>
</ul>
{{widget:checklist:kit}}
{{check:0}}
` },
    { title: 'Open range and wildlife', html: `
{{signs:cattle,deer}}
<p>Much of rural Nevada is <b>open range</b>: cattle can legally roam onto the highway with no fence. Wild horses and burros, deer and pronghorn cross roads too, especially at <b>dawn and dusk</b>.</p>
<ul>
  <li>Slow down where you see open range or animal crossing signs, and scan the road edges. At night, look for eyeshine.</li>
  <li>Where one animal crosses, more usually follow.</li>
  <li>If a crash with a large animal is unavoidable, brake firmly and stay in your lane. Swerving into oncoming traffic or off the road is often worse than hitting the animal.</li>
  <li>Black cattle on a dark road are nearly invisible. Use high beams when no one is coming, and slow down.</li>
</ul>
{{check:1}}
` },
    { title: 'Mountains and winter', html: `
<ul>
  <li>Passes around Lake Tahoe, Mount Rose and in northern Nevada can get heavy snow. Check road conditions before you go (NDOT 511), carry chains, and obey chain controls.</li>
  <li>On steep downgrades, use a lower gear. Look for runaway truck ramps and never park in them.</li>
  <li>On narrow mountain roads, the vehicle going <b>uphill</b> generally has the right-of-way, since it's harder to back up a hill.</li>
  <li>Shaded corners stay icy long after the sun has melted the rest of the road.</li>
</ul>
` }
  ],
  checks: [
    { q: 'Your car breaks down on a remote desert highway in summer. Generally, you should:', c: ['Stay with your car, signal for help, and drink water', 'Walk to the nearest town in the heat', 'Leave the car and hitchhike', 'Sit in the car with the windows closed'], a: 0, why: 'Your car provides shade and is easier for rescuers to spot.' },
    { q: 'A sign shows a cow. This means:', c: ['Livestock may be on the road (open range)', 'A dairy farm is nearby', 'A rest stop is ahead', 'No animals allowed'], a: 0, why: 'Slow down and watch for livestock.', fig: 'sign:cattle' }
  ],
  quiz: [
    { q: 'When are deer and other wildlife most active near roads?', c: ['Dawn and dusk', 'Midday', 'Only in winter', 'Only during storms'], a: 0, why: 'Dawn and dusk.' },
    { q: 'A deer crosses the road ahead of you. You should expect:', c: ['More deer may follow', 'It will be the only one', 'It will stop and wait', 'It will run away from the road'], a: 0, why: 'Deer often travel in groups.' },
    { q: 'If hitting a large animal is unavoidable, it\'s usually best to:', c: ['Brake firmly and stay in your lane', 'Swerve into the oncoming lane', 'Swerve off the road', 'Speed up'], a: 0, why: 'Swerving often causes a worse crash.' },
    { q: 'On a narrow mountain road where two cars can\'t pass, which vehicle generally has the right-of-way?', c: ['The vehicle going uphill', 'The vehicle going downhill', 'The larger vehicle', 'The faster vehicle'], a: 0, why: 'Backing up a hill is harder, so the uphill driver usually goes first.' },
    { q: 'On a long rural Nevada trip, a good rule for fuel is to:', c: ['Fill up when you reach about half a tank', 'Wait until the warning light comes on', 'Only buy gas in big cities', 'Carry no extra water'], a: 0, why: 'Stations can be 100+ miles apart.' }
  ]
});

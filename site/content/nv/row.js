/* NV Track: Right-of-way */
DT.lesson({
  id: 'nv-row', track: 'nv', title: 'Right-of-Way',
  summary: '<b>Failure to yield</b> is the leading cause of crashes in Nevada. The law never actually <i>gives</i> anyone the right-of-way; it only says who must <b>yield</b>. When in doubt, let the other driver go.',
  goals: ['Apply the yield rules at uncontrolled, stop-sign and signal intersections', 'Know who goes first at a four-way stop', 'Know when to yield to pedestrians, emergency vehicles and others'],
  sections: [
    { title: 'Yield is a duty, not a prize', html: `
<p>Right-of-way rules exist so drivers can predict each other. They tell you who should wait, but they never let you force your way through. If another driver makes a mistake, <b>give up the right-of-way</b> to avoid a crash. Being "right" doesn't help in a hospital.</p>
<div class="nvnote">Failure to yield is the <b>leading cause of crashes in Nevada</b>, and costs 4 demerit points.</div>
` },
    { title: 'Intersections', html: `
<ul>
  <li><b>Already there:</b> yield to any vehicle or pedestrian already in the intersection.</li>
  <li><b>Arrive at the same time (no signs or all-way stop):</b> the driver on the <b>left yields to the driver on the right</b>.</li>
  <li><b>Four-way stop:</b> first to stop is first to go. If two arrive together, the vehicle on the right goes first.</li>
  <li><b>Turning left:</b> yield to oncoming traffic going straight or turning right, and to pedestrians.</li>
  <li><b>Stop or yield sign:</b> yield to traffic on the through road.</li>
  <li><b>T-intersection:</b> traffic on the road that ends yields to traffic on the through road.</li>
  <li><b>Leaving a driveway, alley, parking lot or private road:</b> yield to all traffic and pedestrians on the road.</li>
</ul>
<p>Work through these scenarios. Pick the car that should go first.</p>
{{widget:scenarios:row}}
{{check:0}}
` },
    { title: 'Test yourself: who goes first?', html: `
{{widget:rightOfWay}}
` },
    { title: 'Pedestrians', html: `
<ul>
  <li>Yield to pedestrians in <b>any crosswalk, marked or unmarked</b>, when they are on your half of the road or approaching so closely that they are in danger.</li>
  <li>Never pass a vehicle that has stopped or is slowing at a crosswalk. Someone may be crossing in front of it whom you can't see.</li>
  <li>A pedestrian using a <b>white cane</b> or <b>guide dog</b> always has the right-of-way. Don't honk, don't stop more than 5 feet from the crosswalk, and wait for them to finish crossing.</li>
  <li>When turning, look for pedestrians crossing the street you are turning into.</li>
  <li>Hitting a pedestrian or bicyclist through carelessness can bring a <b>reckless driving</b> charge and license suspension.</li>
</ul>
{{signs:ped-xing,school}}
{{check:1}}
` },
    { title: 'Emergency vehicles and funerals', html: `
<div class="law">When an emergency vehicle approaches using a <b>siren and flashing lights</b>, pull to the <b>right edge</b> of the road and <b>stop</b>, clear of intersections. Stay there until it passes. If you are in an intersection, drive through it first, then pull over.</div>
<ul>
  <li>Yield to <b>funeral processions</b>. Don't cut through or join them.</li>
  <li>Freeway entry: traffic already on the freeway has the right-of-way. You must merge into a gap.</li>
  <li>Bike lanes: when turning across a bike lane, yield to bicyclists in it.</li>
</ul>
{{check:2}}
` }
  ],
  checks: [
    { q: 'Two cars arrive at an uncontrolled intersection at the same time. Who must yield?', c: ['The driver on the left', 'The driver on the right', 'The larger vehicle', 'Whoever is going faster'], a: 0, why: 'The driver on the <b>left</b> yields to the driver on the <b>right</b>.' },
    { q: 'A car in the lane next to you has stopped at a crosswalk. What should you do?', c: ['Stop too; a pedestrian may be crossing', 'Pass it carefully', 'Honk and go around', 'Change lanes and speed up'], a: 0, why: 'Never pass a vehicle stopped at a crosswalk. It may be hiding a pedestrian.' },
    { q: 'An ambulance with siren and lights approaches from behind. You should:', c: ['Pull to the right edge and stop', 'Speed up to stay ahead', 'Stop right where you are, even in an intersection', 'Pull to the left lane'], a: 0, why: 'Pull <b>right</b> and <b>stop</b>, but never stop inside an intersection.' }
  ],
  quiz: [
    { q: 'What is the leading cause of crashes in Nevada?', c: ['Failure to yield the right-of-way', 'Speeding on freeways', 'Driving at night', 'Mechanical failure'], a: 0, why: '<b>Failure to yield</b> is the leading cause.' },
    { q: 'At a four-way stop, you and a car on your right stop at the same time. Who goes first?', c: ['The car on your right', 'You', 'Whoever honks first', 'The car going straight, always'], a: 0, why: 'When stopping together, the vehicle on the <b>right</b> goes first.' },
    { q: 'You are turning left at a green light. An oncoming car is going straight. Who has to yield?', c: ['You', 'The oncoming car', 'Neither', 'Whoever arrived first'], a: 0, why: 'Left-turning drivers yield to oncoming traffic.' },
    { q: 'You are pulling out of a parking lot onto a street. You must:', c: ['Yield to traffic and pedestrians on the street', 'Go first, since you were waiting', 'Honk to warn others', 'Yield only to pedestrians'], a: 0, why: 'Vehicles leaving driveways, alleys and private roads yield to everyone.' },
    { q: 'A pedestrian with a white cane is about to cross. You must:', c: ['Stop and let them cross; they always have the right-of-way', 'Honk to let them know you\'re there', 'Drive slowly around them', 'Yield only if they are in a crosswalk'], a: 0, why: 'Blind pedestrians with a white cane or guide dog <b>always</b> have the right-of-way. Don\'t honk.' },
    { q: 'When entering a freeway, who has the right-of-way?', c: ['Traffic already on the freeway', 'You, the merging driver', 'Whoever is faster', 'Trucks only'], a: 0, why: 'Freeway traffic has the right-of-way; merge into a safe gap.' },
    { q: 'You are inside an intersection when you hear a siren behind you. You should:', c: ['Continue through the intersection, then pull right and stop', 'Stop immediately where you are', 'Back up out of the intersection', 'Turn left to get out of the way'], a: 0, why: 'Never stop in an intersection. Clear it, then pull over.' },
    { q: 'At a T-intersection with no signs, who must yield?', c: ['Drivers on the road that ends', 'Drivers on the through road', 'Whoever is on the left', 'No one'], a: 0, why: 'The <b>ending road</b> yields to the through road.' },
    { q: 'The law says right-of-way is:', c: ['Something you yield; it is never "given" to anyone', 'Owned by the driver on the main road', 'Owned by the bigger vehicle', 'Decided by who arrives fastest'], a: 0, why: 'The law only says who must <b>yield</b>. Never insist on the right-of-way.' }
  ]
});

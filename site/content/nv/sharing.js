/* NV Track: Sharing the road */
DT.lesson({
  id: 'nv-sharing', track: 'nv', title: 'Sharing the Road',
  summary: 'You share the road with trucks that can\'t see you, motorcycles that are hard to see, and pedestrians and cyclists who have no protection at all. Most crashes between cars and trucks are caused by the <b>car</b> driver.',
  goals: ['Stay out of a truck\'s no-zones and pass trucks safely', 'Share the lane safely with motorcycles, mopeds and bicycles', 'Protect pedestrians, including those who are blind'],
  sections: [
    { title: 'Large trucks and buses', html: `
<p>There are over <b>200,000 crashes</b> between cars and commercial vehicles each year. Truck drivers sit high and see far, but have huge blind spots, the <b>no-zones</b>. Click each zone:</p>
{{widget:noZones}}
<ul>
  <li><b>If you can't see the driver in the truck's mirror, the driver can't see you.</b></li>
  <li>Pass on the <b>left</b> and don't linger beside the trailer. The right side is the most dangerous blind spot.</li>
  <li>After passing, don't cut in until you can see the <b>whole front</b> of the truck in your rearview mirror.</li>
  <li>Trucks need about <b>twice</b> the distance to stop. Never cut in front and slow down.</li>
  <li>Trucks make <b>wide right turns</b>, often swinging left first. Never squeeze between a turning truck and the curb.</li>
  <li>Never pass behind a truck that is <b>backing up</b>; the driver can't see you.</li>
</ul>
{{check:0}}
` },
    { title: 'Motorcycles and mopeds', html: `
<ul>
  <li>A motorcycle is entitled to the <b>full width of a lane</b>. Never share a lane with one. Two motorcycles may ride side by side in one lane if both agree.</li>
  <li>Motorcycles are small and hard to see, and it's hard to judge their speed. Look twice before turning left or changing lanes.</li>
  <li>Allow <b>more following distance</b> behind a motorcycle: it can stop faster than you, and riders may slow by downshifting without a brake light.</li>
  <li>Many motorcycle turn signals don't cancel themselves. Don't assume a rider is turning until they do.</li>
  <li><b>Mopeds</b> (2 brake horsepower or less, top speed 30 mph) must stay in the right lane, be registered, and their riders must wear helmets.</li>
</ul>
` },
    { title: 'Bicycles', html: `
{{signs:bike-xing}}
<p>Bicyclists have the same rights and duties as drivers. As a driver:</p>
<ul>
  <li>Pass with at least <b>3 feet</b> of space, or move to the left lane if there is one.</li>
  <li>Don't drive in a bike lane, except to turn or park where allowed; then yield to cyclists in it.</li>
  <li>Check for bikes before opening your door and before right turns.</li>
</ul>
<p>Cyclists must ride with traffic, as far right as practical (they may take the lane when it's too narrow to share or when turning left), obey signals and signs, and use a white front light and red rear reflector at night.</p>
` },
    { title: 'Pedestrians', html: `
<ul>
  <li>Yield to pedestrians in crosswalks, marked or unmarked. Be ready for people crossing mid-block.</li>
  <li>Be especially careful near schools, parks, bus stops, and in parking lots. Back up slowly.</li>
  <li><b>Blind pedestrians</b> (white cane or guide dog) have the right-of-way. Stop no more than 5 feet from the crosswalk, don't honk, and don't rev your engine. Electric and hybrid cars are nearly silent, so be extra patient.</li>
</ul>
{{check:1}}
` },
    { title: 'Seeing what you can\'t see: blind spots', html: `
{{widget:mirrors}}
` }
  ],
  checks: [
    { q: 'You are driving behind a large truck. You can\'t see its side mirrors. This means:', c: ['The driver probably can\'t see you', 'You are at a safe distance', 'The truck is about to turn', 'The driver is watching you'], a: 0, why: 'If you can\'t see the driver\'s mirrors, they can\'t see you.' },
    { q: 'You are waiting to turn left. An oncoming motorcycle approaches. You should:', c: ['Wait; motorcycles are harder to see and their speed is hard to judge', 'Turn quickly in front of it', 'Flash your lights so it stops', 'Turn if it\'s more than 100 feet away'], a: 0, why: 'Many motorcycle crashes involve a car turning left in front of the rider.' }
  ],
  quiz: [
    { q: 'Where is a truck\'s largest blind spot?', c: ['Along the right side', 'Directly in front', 'Along the left side', 'Above the cab'], a: 0, why: 'The <b>right side</b> no-zone is the most dangerous.' },
    { q: 'After passing a truck, you may move back in front of it when:', c: ['You can see the whole front of the truck in your rearview mirror', 'You are one car length ahead', 'The truck flashes its lights', 'Immediately after passing the cab'], a: 0, why: 'Wait until you see the <b>whole front</b> of the truck.' },
    { q: 'A truck ahead is signaling a right turn and has swung left. You should:', c: ['Stay back and let it complete the turn', 'Pass it on the right', 'Honk and pass on the left', 'Squeeze between it and the curb'], a: 0, why: 'Trucks make <b>wide right turns</b>. Never squeeze in on the right.' },
    { q: 'A motorcycle is entitled to:', c: ['The full width of a lane', 'Half a lane', 'Ride on the shoulder', 'Share a lane with any car'], a: 0, why: 'Never share a lane with a motorcycle.' },
    { q: 'When following a motorcycle, you should:', c: ['Allow more following distance than for a car', 'Follow closer so the rider knows you are there', 'Use the same distance as for trucks', 'Ride alongside it in the lane'], a: 0, why: 'Motorcycles can stop quickly. Give extra space.' },
    { q: 'Mopeds in Nevada:', c: ['Must be registered and ridden in the right lane with a helmet', 'May use freeways', 'Don\'t need to follow traffic laws', 'May carry two passengers'], a: 0, why: 'Mopeds must be registered, stay right, and riders must wear helmets.' },
    { q: 'Compared to a car, a fully loaded truck needs how much distance to stop?', c: ['About twice as much', 'About the same', 'Less', 'Ten times as much'], a: 0, why: 'Trucks need roughly <b>twice</b> the stopping distance.' },
    { q: 'Most crashes between cars and large trucks are caused by:', c: ['Car drivers', 'Truck drivers', 'Mechanical failure', 'Weather'], a: 0, why: 'Most are caused by <b>car drivers</b>, often by lingering in no-zones or cutting in.' },
    { q: 'A truck is backing into a loading dock across the street you\'re on. You should:', c: ['Wait; never pass behind a backing truck', 'Pass quickly behind it', 'Honk and pass', 'Drive onto the sidewalk to get around it'], a: 0, why: 'The driver can\'t see behind the trailer. Wait.' }
  ]
});

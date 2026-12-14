/* Extra Nevada test questions beyond lesson quizzes. Each item needs a unique id and a topic (lesson id).
   Write the correct answer FIRST (a: 0 is set automatically); choices are shuffled on screen.
   Append new items; never reuse an id for a different question. */
(function () {
  var items = [];
  // Q(topic, n, question, [correct, wrong, wrong, wrong], why, fig?)
  function Q(topic, n, q, c, why, fig) {
    var item = { id: 'b-' + topic + '-' + n, topic: topic, q: q, c: c, a: 0, why: why };
    if (fig) item.fig = fig;
    items.push(item);
  }

  /* --- Licensing --- */
  Q('nv-license', 1, 'A new Nevada resident must get a Nevada driver license within:', ['30 days', '60 days', '90 days', '1 year'], 'New residents have <b>30 days</b>.');
  Q('nv-license', 2, 'For drivers under 65, a Nevada driver license is generally valid for:', ['8 years', '4 years', '2 years', '10 years'], 'Licenses for drivers under 65 are valid <b>8 years</b>; 65+ get 4 years.');
  Q('nv-license', 3, 'A restriction code "B" on a license means the driver must:', ['Wear corrective lenses', 'Drive only in daylight', 'Use extra mirrors', 'Drive only automatic cars'], 'Restriction B = glasses or contacts.');
  Q('nv-license', 4, 'A restriction code "G" on a license means:', ['Daylight driving only', 'Glasses required', 'No freeway driving', 'Automatic transmission only'], 'G = <b>daylight only</b>.');
  Q('nv-license', 5, 'A Nevada teen driver may drive between 10 p.m. and 5 a.m. only when:', ['Going to or from a scheduled event', 'An adult passenger is in the car', 'They have had their license 6 months', 'Driving on the freeway'], 'The curfew exception is travel to or from a <b>scheduled event</b>.');
  Q('nv-license', 6, 'Can you hold driver licenses from Nevada and another state at the same time?', ['No; you may have only one valid license', 'Yes, if you live in both states', 'Yes, for up to one year', 'Yes, if one is a commercial license'], 'You may hold only <b>one</b> license.');
  Q('nv-license', 7, 'If no driver education school is within 30 miles and online driver ed isn\'t available, a teen must log:', ['100 hours of supervised driving', '50 hours', '25 hours', '200 hours'], 'Without driver ed: <b>100 hours</b>, 10 at night.');
  Q('nv-license', 8, 'A parent who signs a teen\'s license application:', ['Shares liability for damage the teen causes while driving', 'Has no legal responsibility', 'Must ride along at all times', 'Must take the knowledge test too'], 'The signer shares <b>liability</b>.');
  Q('nv-license', 9, 'A Class C license holder who wants to tow more than 10,000 lbs needs:', ['A J endorsement', 'Nothing extra', 'A motorcycle license', 'A Class M license'], 'The <b>J endorsement</b> covers heavier towing.');

  /* --- Seat belts --- */
  Q('nv-belts', 1, 'Who is responsible for making sure a 4-year-old passenger is in a proper child seat?', ['The driver', 'The child', 'The front-seat passenger', 'No one'], 'The <b>driver</b> is responsible for restraining children.');
  Q('nv-belts', 2, 'Airbags inflate at speeds of up to about:', ['200 mph', '20 mph', '60 mph', '1,000 mph'], 'About <b>200 mph</b>. Sit at least 10 inches away.');
  Q('nv-belts', 3, 'The shoulder belt should be worn:', ['Across the chest and collarbone', 'Behind your back', 'Under your arm', 'Across your neck'], 'Never put it behind you or under your arm.');

  /* --- Signs --- */
  Q('nv-signs', 1, 'What shape is used for the railroad advance warning sign?', ['Round', 'Octagon', 'Pentagon', 'Pennant'], 'The <b>round</b> yellow sign warns of a railroad crossing ahead.', 'sign:rr-advance');
  Q('nv-signs', 2, 'Orange signs are used for:', ['Construction and maintenance work zones', 'Schools', 'Recreation areas', 'Motorist services'], '<b>Orange</b> = work zones.');
  Q('nv-signs', 3, 'Brown signs point to:', ['Parks and recreation areas', 'Hospitals', 'Gas stations', 'School zones'], '<b>Brown</b> = recreation and cultural sites.');
  Q('nv-signs', 4, 'Blue signs give information about:', ['Motorist services such as gas, food and hospitals', 'Warnings', 'Speed limits', 'Detours'], '<b>Blue</b> = services.');
  Q('nv-signs', 5, 'Fluorescent yellow-green signs are used for:', ['School, pedestrian and bicycle crossings', 'Work zones', 'Freeway exits', 'Parking'], 'Yellow-green marks school, pedestrian and bike warnings.');
  Q('nv-signs', 6, 'What does a pentagon (five-sided) sign mean?', ['School zone or school crossing', 'Stop', 'Railroad crossing', 'No passing'], '<b>Pentagon</b> = school.', 'sign:school');
  Q('nv-signs', 7, 'The only sign shaped like an octagon is:', ['STOP', 'YIELD', 'DO NOT ENTER', 'NO PASSING'], '8 sides = <b>STOP</b>.');
  Q('nv-signs', 8, 'A green sign usually gives:', ['Directions and distances', 'Warnings', 'Speed limits', 'Parking rules'], '<b>Green</b> = guide signs.');

  /* --- Signals --- */
  Q('nv-signals', 1, 'You are stopped at a red light with a green arrow pointing right. You may:', ['Turn right, yielding to pedestrians and vehicles in the intersection', 'Go straight', 'Turn left', 'Not move until the light is green'], 'A green arrow allows that movement only.');
  Q('nv-signals', 2, 'A pedestrian signal shows a steady raised hand. Pedestrians:', ['Must not start crossing', 'May start crossing', 'Have the right-of-way over turning cars', 'Must run across'], 'Steady hand = <b>don\'t walk</b>.');
  Q('nv-signals', 3, 'You are turning right on a green light and a pedestrian is crossing the street you\'re turning into. You must:', ['Wait for the pedestrian to cross', 'Turn quickly before they reach your lane', 'Honk', 'Go around them'], 'Turning drivers yield to pedestrians.');

  /* --- Markings --- */
  Q('nv-markings', 1, 'Double solid white lines between lanes mean:', ['Lane changes across them are prohibited', 'Passing is allowed', 'The lanes go opposite directions', 'A bike lane'], 'Never cross <b>double solid white</b> lines.');
  Q('nv-markings', 2, 'A wide white line painted across your lane at an intersection is a:', ['Stop line', 'Crosswalk', 'Lane divider', 'Yield line'], 'Stop behind the <b>stop line</b>.');
  Q('nv-markings', 3, 'A row of white triangles across your lane means:', ['Yield here', 'Speed bumps', 'Stop for school', 'Lane ends'], 'The "shark teeth" mark a <b>yield line</b>.');

  /* --- Right-of-way --- */
  Q('nv-row', 1, 'Two vehicles arrive at a four-way stop at the same time, facing each other. One goes straight, the other turns left. Who goes first?', ['The vehicle going straight', 'The vehicle turning left', 'Whoever honks', 'The larger vehicle'], 'Left turns yield to oncoming straight traffic.');
  Q('nv-row', 2, 'A funeral procession is passing through an intersection. You should:', ['Yield and let the procession pass', 'Join the line', 'Cut through between cars', 'Honk to get through'], 'Yield to <b>funeral processions</b>.');
  Q('nv-row', 3, 'You are entering a road from an alley. You must:', ['Stop before the sidewalk and yield to pedestrians and traffic', 'Honk and enter', 'Enter slowly without stopping', 'Yield only to cars'], 'Stop before the sidewalk, then yield to everyone.');
  Q('nv-row', 4, 'Where should you NOT stop for an approaching emergency vehicle?', ['In an intersection', 'At the right curb', 'On the right shoulder', 'In a parking lane'], 'Never stop <b>in an intersection</b>.');
  Q('nv-row', 5, 'A blind pedestrian at the curb steps back and pulls in their cane. This usually means:', ['They are letting you know you can go', 'They are about to cross', 'They need help', 'They are lost'], 'Wait 3–4 seconds; pulling back the cane signals you may proceed.');

  /* --- Speed --- */
  Q('nv-speed', 1, 'About how many feet does a car travel per second at 60 mph?', ['88 feet', '30 feet', '60 feet', '150 feet'], '60 mph ≈ <b>88 ft/s</b> (multiply mph by about 1.47).');
  Q('nv-speed', 2, 'At 65 mph, the total stopping distance on dry pavement is about:', ['494 feet', '150 feet', '250 feet', '1,000 feet'], 'About <b>494 ft</b>: 238 reaction + 256 braking.');
  Q('nv-speed', 3, 'Driving much slower than the flow of traffic:', ['Can be dangerous and is illegal if it impedes traffic', 'Is always the safest choice', 'Is required on freeways', 'Is never a problem'], 'Impeding traffic is illegal (2 demerit points).');
  Q('nv-speed', 4, 'On ice at 30 mph, stopping distance can be about:', ['373 feet', '50 feet', '100 feet', '150 feet'], 'About <b>373 feet</b>, longer than a football field.');

  /* --- Turns --- */
  Q('nv-turns', 1, 'The hand signal for a left turn is:', ['Left arm extended straight out', 'Left arm bent up', 'Left arm bent down', 'Right arm out'], 'Left turn = arm <b>straight out</b>.');
  Q('nv-turns', 2, 'In a business district, U-turns are allowed:', ['Only at an intersection or where openings are provided, unless a sign prohibits it', 'Anywhere with a clear view', 'Never', 'Only at night'], 'Turn only at intersections or openings.');
  Q('nv-turns', 3, 'Is a U-turn allowed on a one-way street?', ['No', 'Yes, if no one is coming', 'Yes, at intersections', 'Only with a green arrow'], 'Never on a one-way street.');
  Q('nv-turns', 4, 'May you use a fire station driveway to turn around?', ['No, never', 'Yes, if the doors are closed', 'Yes, at night', 'Yes, if you signal'], 'Never use a fire station driveway to turn around.');

  /* --- Passing --- */
  Q('nv-passing', 1, 'You want to pass a car on a two-lane road, but a hill crest is ahead. You should:', ['Wait until you can see far enough ahead', 'Pass quickly before the crest', 'Honk and pass', 'Pass on the shoulder'], 'Never pass where you can\'t see oncoming traffic.');
  Q('nv-passing', 2, 'On rural Nevada highways, staying in the left lane while impeding traffic behind you is:', ['Illegal, except when passing, turning left or when conditions require it', 'Legal at any time', 'Required for safety', 'Only illegal for trucks'], 'Keep right except to pass.');

  /* --- Special --- */
  Q('nv-special', 1, 'Pedestrians at a roundabout should:', ['Cross only at the crosswalks, never to the center island', 'Cross to the center island to rest', 'Walk around the circle in the road', 'Follow no special rules'], 'Pedestrians never go to the center island.');
  Q('nv-special', 2, 'A crossbuck sign at a railroad crossing means:', ['Yield to trains', 'Stop always', 'The tracks are abandoned', 'Train horns are not used'], 'Crossbuck = <b>yield</b> to trains.', 'sign:crossbuck');
  Q('nv-special', 3, 'You stopped for a train at a crossing with two tracks. The train passes. Before crossing, you should:', ['Wait until you can see clearly in both directions', 'Go immediately', 'Honk', 'Go when the first gate rises'], 'A second train may be coming on the other track.');
  Q('nv-special', 4, 'A large truck is ahead of you in a two-lane roundabout. You should:', ['Stay behind it rather than driving beside it', 'Pass it inside the circle', 'Honk', 'Drive on the truck apron'], 'Trucks may need both lanes.');
  Q('nv-special', 5, 'Ignoring a school crossing guard in Nevada is:', ['A misdemeanor', 'Only a warning', 'Legal if no children are present', 'A parking offense'], 'It is a <b>misdemeanor</b>.');

  /* --- Freeway --- */
  Q('nv-freeway', 1, 'A yellow X over a freeway lane means:', ['Move out of that lane safely; it is closing', 'The lane is open', 'The lane is for carpools', 'Speed up'], 'Yellow X = prepare to leave the lane.');
  Q('nv-freeway', 2, 'A green arrow over a freeway lane means:', ['The lane is open', 'The lane is for exiting only', 'The lane is closed', 'Prepare to merge'], 'Green arrow = <b>open</b>.');
  Q('nv-freeway', 3, 'Do pets in your car count toward the HOV lane occupancy requirement?', ['No', 'Yes', 'Only dogs', 'Only service animals'], 'Pets don\'t count.');

  /* --- Parking --- */
  Q('nv-parking', 1, 'You may not park within how many feet of a fire station driveway entrance (on the same side)?', ['20 feet', '5 feet', '10 feet', '15 feet'], '<b>20 feet</b> on the same side, and 75 feet on the opposite side of the street.');
  Q('nv-parking', 2, 'Where angle parking is permitted, you must park at least how far from a fire hydrant?', ['20 feet', '15 feet', '5 feet', '50 feet'], 'Angle parking: <b>20 feet</b>; parallel: 15 feet.');
  Q('nv-parking', 3, 'A blue curb or blue-striped space is for:', ['Vehicles with disabled parking plates or placards', 'Emergency vehicles', 'Loading', 'Taxis'], '<b>Blue</b> = disabled parking.');
  Q('nv-parking', 4, 'Before leaving your parked car, you should:', ['Turn off the engine, set the parking brake, take the key and lock it', 'Leave it running if you\'ll be quick', 'Leave the key in the ignition', 'Leave it in neutral'], 'Secure the vehicle every time.');
  Q('nv-parking', 5, 'Parking next to or opposite a highway construction zone is:', ['Prohibited', 'Allowed for up to 1 hour', 'Allowed at night', 'Allowed if you leave flashers on'], 'You may not park next to or opposite highway construction.');

  /* --- Conditions --- */
  Q('nv-conditions', 1, 'In fog, you should use:', ['Low-beam headlights', 'High-beam headlights', 'Parking lights only', 'No lights'], 'High beams reflect off fog back into your eyes.');
  Q('nv-conditions', 2, 'A black-and-white speed limit sign in a work zone is:', ['A legal (regulatory) limit', 'Only a suggestion', 'For trucks only', 'Ignored when no workers are present'], 'Black-on-white = <b>regulatory</b>.');
  Q('nv-conditions', 3, '"Overdriving your headlights" means:', ['Driving too fast to stop within the distance your lights show', 'Using high beams in town', 'Driving with lights off', 'Flashing your lights at others'], 'Slow enough to stop within your sight distance.');
  Q('nv-conditions', 4, 'Approaching a stopped tow truck or NDOT vehicle with flashing lights, you must:', ['Slow to below the posted limit and use a non-adjacent lane if safe', 'Maintain your speed', 'Stop behind it', 'Honk'], 'The <b>move-over law</b> covers service vehicles too.');
  Q('nv-conditions', 5, 'The most important thing to do when driving in bad weather is:', ['Slow down', 'Use high beams', 'Follow closely to see taillights', 'Use cruise control'], 'The handbook\'s #1 rule for bad weather: <b>slow down</b>.');

  /* --- Emergencies --- */
  Q('nv-emergencies', 1, 'Your headlights suddenly go out at night. First try:', ['The dimmer switch, parking lights or hazards, then pull off the road', 'Driving faster to get home', 'Following another car closely', 'Turning off the engine'], 'Try other lights, then get off the road.');
  Q('nv-emergencies', 2, 'Your car breaks down on the freeway. You should:', ['Get as far off the road as possible and turn on hazard lights', 'Stop in your lane and wait', 'Walk across the freeway for help', 'Leave the doors open'], 'Get off the road and make the car visible.');
  Q('nv-emergencies', 3, 'If police don\'t investigate a crash with an injury, the driver must file an SR-1 report with the DMV within:', ['10 days', '30 days', '24 hours', '60 days'], '<b>10 days</b>.');
  Q('nv-emergencies', 4, 'Light trucks with rear-wheel-only ABS can still:', ['Lock the front wheels and lose steering', 'Never skid', 'Stop in half the distance', 'Steer while all wheels are locked'], 'Only the rear wheels are protected.');

  /* --- Sharing --- */
  Q('nv-sharing', 1, 'A bicyclist may use the full lane when:', ['The lane is too narrow to share safely or they are turning left', 'Never', 'Only on freeways', 'Only at night'], 'Cyclists ride to the right, except when the lane is too narrow or they\'re turning.');
  Q('nv-sharing', 2, 'A moped\'s top speed is limited to:', ['30 mph', '15 mph', '45 mph', '55 mph'], 'Mopeds: <b>30 mph</b> max, 2 bhp or less.');
  Q('nv-sharing', 3, 'Two motorcycles may ride side by side in one lane:', ['If both riders agree', 'Never', 'Only on freeways', 'Only with a passenger'], 'Two abreast is allowed by mutual consent.');
  Q('nv-sharing', 4, 'You collide with a pedestrian or bicyclist because you weren\'t paying attention. You may face:', ['A reckless driving charge and license suspension', 'Only a warning', 'A parking ticket', 'No penalty if it was an accident'], 'Careless collisions with peds or cyclists can mean <b>reckless driving</b>.');

  /* --- DUI --- */
  Q('nv-dui', 1, 'Nevada\'s per se limit for THC (marijuana) in the blood is:', ['2 nanograms per milliliter', '10 nanograms per milliliter', '0.08%', 'There is no limit'], '<b>2 ng/mL</b> of THC (5 ng/mL for marijuana metabolite).');
  Q('nv-dui', 2, 'A second DUI within 7 years brings a license revocation of:', ['1 year', '185 days', '3 years', '90 days'], '2nd offense: <b>1 year</b>.');
  Q('nv-dui', 3, 'A third DUI within 7 years is:', ['A felony with 1–6 years in prison', 'A misdemeanor', 'A traffic ticket', 'A warning'], '3rd DUI = <b>felony</b>.');
  Q('nv-dui', 4, 'A breath-testing device that must be passed before a car will start is called:', ['An ignition interlock device', 'A breathalyzer badge', 'A cruise limiter', 'A black box'], 'The <b>ignition interlock</b>.');
  Q('nv-dui', 5, 'A licensed driver under 18 found by juvenile court to have driven under the influence will have their license suspended for:', ['185 days', '30 days', '1 week', 'Nothing until age 18'], '<b>185 days</b>, plus evaluation and possibly treatment.');

  /* --- Record --- */
  Q('nv-record', 1, 'Careless driving carries how many demerit points?', ['6', '2', '4', '8'], 'Careless driving = <b>6 points</b>.');
  Q('nv-record', 2, 'Failing to dim your headlights carries how many points?', ['2', '4', '6', '1'], '<b>2 points</b>.');
  Q('nv-record', 3, 'Speeding 21–30 mph over the limit carries how many points?', ['3', '1', '5', '8'], '<b>3 points</b>.');
  Q('nv-record', 4, 'Driving too fast for conditions carries how many points?', ['2', '1', '4', '6'], '<b>2 points</b>.');
  Q('nv-record', 5, 'An SR-22 is:', ['Proof of future financial responsibility (insurance) required after certain violations', 'A crash report form', 'A type of license plate', 'A driver education certificate'], 'SR-22 = proof of insurance filed for high-risk drivers.');
  Q('nv-record', 6, 'If your vehicle insurance lapses, the DMV may:', ['Fine you and suspend your registration', 'Ignore it if you don\'t drive', 'Only send a reminder', 'Cancel your license permanently'], 'Lapse penalties include fines of $250–$1,750 and suspension.');

  /* --- Tech --- */
  Q('nv-tech', 1, 'Which is a "cognitive" distraction?', ['Being absorbed in a stressful conversation, even hands-free', 'Eating a burger', 'Looking at a billboard', 'Adjusting the radio'], 'Cognitive = mind off driving.');
  Q('nv-tech', 2, 'A lane departure warning chimes. This means:', ['Your car is drifting out of its lane', 'Your tire is flat', 'A car is behind you', 'You are speeding'], 'Steer back to center and check your attention.');

  DT.bank(items);
})();

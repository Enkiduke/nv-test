/* NV Track: Turns, signals and U-turns */
DT.lesson({
  id: 'nv-turns', track: 'nv', title: 'Turns, Signals & U-Turns',
  summary: 'Most crashes happen at intersections, and many of those involve a turning vehicle. Signal early, choose the right lane, turn into the correct lane, and know where U-turns are against the law.',
  goals: ['Signal at the right distance, by turn signal or hand', 'Make right and left turns from and into the correct lanes', 'Know where U-turns are legal and illegal in Nevada'],
  sections: [
    { title: 'Signal your intentions', html: `
<div class="bignum"><div><b>100 ft</b><span>signal before turning in town</span></div><div><b>300 ft</b><span>signal on highways</span></div></div>
<p>Signal before every turn, lane change, or pull away from the curb, and turn your signal off afterward. If your signals don't work or the sun makes them hard to see, use hand signals from the driver's window:</p>
{{widget:handSignals}}
<div class="tip">A signal doesn't give you the right to move. It only tells others what you <i>plan</i> to do. Check mirrors and your blind spot first.</div>
{{check:0}}
` },
    { title: 'Making turns', html: `
<p>Put the steps of a lane change in order:</p>
{{widget:order:lane}}
<ul>
  <li><b>Right turns:</b> start from the right lane, close to the curb (watch for bikes and pedestrians). Turn into the <b>right lane</b> of the new road.</li>
  <li><b>Left turns:</b> start from the left-most lane for your direction (or the center turn lane). Keep your wheels pointed <b>straight</b> while waiting, so a rear-end hit won't push you into oncoming traffic. Turn into the <b>left lane</b> of the new road.</li>
  <li><b>Multiple turn lanes:</b> stay in your lane through the turn. If you start in the second turn lane, finish in the second lane.</li>
  <li>Don't change lanes in the middle of an intersection.</li>
</ul>
${DT.art.fig(DT.art.intersection({control:'signal', cars:[{from:'S', at:'wait', turn:'left', label:'You', color:'#2563eb'},{from:'N', at:'wait', label:'', color:'#9ca3af'}]}), 'Left turn on a green light: yield to oncoming traffic, then turn into the left lane of the new street.')}
{{check:1}}
` },
    { title: 'U-turns', html: `
{{signs:no-u-turn}}
<p>A U-turn is legal in Nevada where it can be made safely and isn't prohibited. U-turns are <b>illegal</b>:</p>
<ul>
  <li>Where a <b>NO U-TURN</b> sign is posted.</li>
  <li>Where you can't see <b>200 feet</b> in each direction (500 feet near a curve or hill crest, called a grade).</li>
  <li>In <b>business districts</b>, except at intersections or where openings are provided.</li>
  <li>In front of a <b>fire station</b>.</li>
  <li>On a <b>one-way street</b>, or across a divided highway's median except at a marked opening.</li>
  <li>On a <b>railroad crossing</b>, and on freeways.</li>
</ul>
<p>A <b>three-point turn</b> lets you turn around on a narrow street when a U-turn won't fit. See the Maneuvers lesson in the Driving Skills track to practice it.</p>
{{check:2}}
` }
  ],
  checks: [
    { q: 'In a business district, how far before a turn must you signal?', c: ['At least 100 feet', 'At least 300 feet', 'At least 50 feet', 'Just as you begin turning'], a: 0, why: 'Signal at least <b>100 feet</b> before turning in town (300 feet on highways).' },
    { q: 'While waiting to turn left at an intersection, how should your wheels be pointed?', c: ['Straight ahead', 'Turned left', 'Turned right', 'It doesn\'t matter'], a: 0, why: 'Keep wheels <b>straight</b> so a rear-end hit won\'t push you into oncoming traffic.' },
    { q: 'You may NOT make a U-turn:', c: ['Where you can\'t see 200 feet in each direction', 'At an intersection with no sign prohibiting it', 'On a two-way residential street with clear view', 'At a signal with a green arrow allowing U-turns'], a: 0, why: 'You need at least <b>200 feet</b> of clear view each way.' }
  ],
  quiz: [
    { q: 'How far in advance should you signal before turning on a highway?', c: ['300 feet', '100 feet', '50 feet', '500 feet'], a: 0, why: 'On highways, signal at least <b>300 feet</b> ahead.' },
    { q: 'The hand signal for a right turn is:', c: ['Left arm bent upward at the elbow', 'Left arm straight out', 'Left arm pointing down', 'Right arm out the passenger window'], a: 0, why: 'Right turn = left arm bent <b>up</b>. Left turn = arm straight out. Stop/slow = arm bent <b>down</b>.' },
    { q: 'The hand signal for stopping or slowing is:', c: ['Left arm bent downward', 'Left arm straight out', 'Left arm bent upward', 'Waving your arm'], a: 0, why: 'Arm bent <b>down</b> means stop or slow.' },
    { q: 'When turning right, you should:', c: ['Turn from the right lane into the right lane of the new street', 'Swing wide into the left lane first', 'Turn into any lane', 'Turn from the center lane'], a: 0, why: 'Start and finish in the <b>right</b> lane.' },
    { q: 'When turning left from a two-way street onto a two-way street, you should end in:', c: ['The lane just right of the center line', 'The far right lane', 'Any open lane', 'The center turn lane'], a: 0, why: 'Turn into the <b>left lane</b> of your direction, just right of the center line.' },
    { q: 'Where are U-turns illegal?', c: ['In front of a fire station', 'At most intersections with clear visibility', 'On rural roads with 500 feet of visibility', 'In residential areas with no signs'], a: 0, why: 'U-turns are illegal in front of a <b>fire station</b>, among other places.' },
    { q: 'Near a curve or hill (grade), you need how much visibility to make a U-turn?', c: ['500 feet', '200 feet', '100 feet', '1,000 feet'], a: 0, why: 'Near a grade or curve: <b>500 feet</b>.' },
    { q: 'Using your turn signal:', c: ['Tells others your plan but doesn\'t give you the right to move', 'Gives you the right-of-way', 'Is only needed when cars are around', 'Is optional for lane changes'], a: 0, why: 'Signal every time, and still check that it\'s safe.' }
  ]
});

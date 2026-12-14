/* Skills Track: Distraction, fatigue, emotions */
DT.lesson({
  id: 'sk-mind', track: 'skills', title: 'Distraction, Fatigue & Emotions',
  summary: 'The most dangerous part of the car is often the driver\'s state of mind. Phones, drowsiness and anger cause crashes that skill alone can\'t prevent. Managing yourself is a driving skill.',
  goals: ['Eliminate distractions before you drive', 'Recognize drowsiness and know what really helps', 'Handle road rage and strong emotions safely'],
  sections: [
    { title: 'Eyes off the road', html: `
<p>Choose a speed and a glance time to see how far you travel "blind":</p>
{{widget:blindDistance}}
<ul>
  <li>Put your phone away or on Do Not Disturb before you start. Set navigation and music before you move.</li>
  <li>Passengers can distract too, which is why Nevada limits teen drivers' passengers for the first 6 months.</li>
  <li>Eating, grooming, reaching for dropped items: all wait until you're stopped safely.</li>
</ul>
{{check:0}}
` },
    { title: 'Drowsy driving', html: `
<p>Being awake for 18 hours impairs you about as much as a blood alcohol level of 0.05%; 24 hours is like 0.10%. Warning signs:</p>
<ul>
  <li>Yawning, heavy eyelids, nodding.</li>
  <li>Drifting out of your lane or hitting rumble strips.</li>
  <li>Not remembering the last few miles. Missing your exit.</li>
</ul>
<div class="warnbox">Opening the window and turning up the radio <b>don't work</b>. The only cure is <b>sleep</b>. Pull off at a safe place and take a 15–20 minute nap, or switch drivers. Caffeine helps a little, but only for a short time.</div>
<p>On long Nevada drives, stop every 2 hours or 100 miles. Avoid driving during the hours you'd normally be asleep.</p>
` },
    { title: 'Emotions and road rage', html: `
<ul>
  <li>Strong emotions (anger, grief, excitement) narrow your attention. If you're upset, wait before driving, or let someone else drive.</li>
  <li>If another driver is aggressive: don't make eye contact, don't gesture, and don't challenge them. Let them pass. Their behavior isn't personal.</li>
  <li>If someone follows you, don't drive home. Go to a police station or a busy, well-lit public place, and call 911.</li>
  <li>Plan ahead and leave early. Most aggressive driving comes from feeling rushed.</li>
</ul>
{{check:1}}
` }
  ],
  checks: [
    { q: 'At 45 mph, a 3-second glance at a text means you travel about:', c: ['200 feet', '20 feet', '50 feet', '1,000 feet'], a: 0, why: '45 mph ≈ 66 ft/s × 3 s ≈ <b>200 ft</b> with no eyes on the road.' },
    { q: 'An angry driver tailgates you and flashes their lights. You should:', c: ['Move over when safe and let them pass; don\'t engage', 'Brake suddenly to teach them a lesson', 'Make eye contact and gesture', 'Speed up to get away'], a: 0, why: 'Don\'t engage. Let them go.' }
  ],
  quiz: [
    { q: 'What is the only real cure for drowsy driving?', c: ['Sleep', 'Loud music', 'Cold air', 'Chewing gum'], a: 0, why: 'Only <b>sleep</b> fixes fatigue.' },
    { q: 'Which is a warning sign of drowsiness?', c: ['Drifting out of your lane or hitting rumble strips', 'Feeling hungry', 'Checking your mirrors', 'Driving at the speed limit'], a: 0, why: 'Drifting and rumble strips are classic signs.' },
    { q: 'On a long trip, you should take a break about every:', c: ['2 hours or 100 miles', '6 hours', '30 minutes', 'Only when you need gas'], a: 0, why: 'Regular breaks fight fatigue.' },
    { q: 'You think another driver is following you. You should:', c: ['Drive to a police station or busy public place and call 911', 'Drive home quickly', 'Stop and confront them', 'Pull onto a quiet side road'], a: 0, why: 'Never lead them to your home.' },
    { q: 'Being awake for 24 hours impairs you about as much as a BAC of:', c: ['0.10%', '0.01%', '0.02%', '0.30%'], a: 0, why: 'Roughly <b>0.10%</b>, over the legal limit.' }
  ]
});

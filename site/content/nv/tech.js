/* NV Track: Distractions, phones and vehicle technology */
DT.lesson({
  id: 'nv-tech', track: 'nv', title: 'Phones, Distractions & Car Tech',
  summary: 'Nevada bans handheld phone use while driving. Modern cars also add driver-assist features that can help, or lull you into paying less attention. You are always the driver.',
  goals: ['Know Nevada\'s cell phone law', 'Understand the three types of distraction', 'Know what driver-assist systems can and can\'t do'],
  sections: [
    { title: 'Nevada\'s phone law', html: `
{{sign:phone}}
<div class="law">It is illegal to use a <b>handheld</b> phone or other wireless device while driving: no talking with the phone in your hand, texting, emailing, browsing or using apps. <b>Hands-free</b> use (with a hands-free accessory, such as a headset or your car's voice controls) is allowed.</div>
<p>Exceptions: reporting an emergency or crime, and emergency responders on duty. Being stopped at a red light still counts as driving.</p>
<p>On the <b>road test</b>, using a cell phone is an <b>automatic failure</b>.</p>
{{check:0}}
` },
    { title: 'Three kinds of distraction', html: `
<div class="grid g3">
  <div class="card" style="margin:0"><h3>Visual</h3><p style="margin:0">Eyes off the road: a screen, a map, a crash on the shoulder.</p></div>
  <div class="card" style="margin:0"><h3>Manual</h3><p style="margin:0">Hands off the wheel: eating, reaching for something, adjusting controls.</p></div>
  <div class="card" style="margin:0"><h3>Cognitive</h3><p style="margin:0">Mind off driving: an intense conversation, daydreaming, stress.</p></div>
</div>
<p style="margin-top:12px">Texting is the worst, because it combines all three. Here's how far you travel blind during one glance at your phone:</p>
{{widget:blindDistance}}
<div class="tip">Before you drive: set your GPS and music, put the phone in Do Not Disturb, and stow anything that could roll around. If something needs your attention, pull over.</div>
` },
    { title: 'Driver-assist technology', html: `
<p>Many cars now have <b>Advanced Driver Assistance Systems (ADAS)</b>:</p>
<ul>
  <li><b>Warnings:</b> forward collision warning, blind-spot monitoring, lane departure warning, rear cross-traffic alert.</li>
  <li><b>Automatic emergency braking (AEB):</b> brakes for you if a crash seems likely.</li>
  <li><b>Lane keeping assist</b> and <b>adaptive cruise control</b> (ACC), which keeps a set gap to the car ahead. Don't use cruise control or ACC on wet, icy or snowy roads.</li>
  <li><b>Backup cameras</b> and parking sensors.</li>
</ul>
<div class="warnbox">These systems <b>assist</b>; they don't drive. Cameras and sensors can be blocked by dirt, snow or glare. Today's cars sold to the public are not self-driving. Only <b>SAE Levels 3–5</b> are considered automated driving. Keep your eyes on the road and hands on the wheel.</div>
<p>On the Nevada road test, you may not use cruise control, parking assist or similar convenience features. The examiner needs to see <i>you</i> drive.</p>
{{check:1}}
` }
  ],
  checks: [
    { q: 'Under Nevada law, which is legal while driving?', c: ['Answering a call hands-free with a mounted phone', 'Texting at a red light', 'Holding your phone to talk', 'Checking email in stop-and-go traffic'], a: 0, why: 'Only <b>hands-free</b> use is allowed.' },
    { q: 'Your car has adaptive cruise control and lane keeping. This means:', c: ['You must still watch the road and be ready to take control', 'You can read while it drives', 'You don\'t need to brake', 'It works best in snow'], a: 0, why: 'Driver-assist systems <b>assist</b>; you are still the driver.' }
  ],
  quiz: [
    { q: 'Which is allowed under Nevada\'s cell phone law?', c: ['Calling 911 to report a crash', 'Texting while stopped at a light', 'Browsing social media in slow traffic', 'Holding the phone to your ear'], a: 0, why: 'Reporting an <b>emergency</b> is an exception.' },
    { q: 'Using a cell phone during the Nevada road test results in:', c: ['Automatic failure', 'A point deduction', 'A warning', 'Nothing if it\'s hands-free'], a: 0, why: 'Phone use = <b>automatic failure</b> on the road test.' },
    { q: 'Texting is especially dangerous because it is:', c: ['A visual, manual and cognitive distraction', 'Only a visual distraction', 'Only a manual distraction', 'Only distracting for new drivers'], a: 0, why: 'It takes your <b>eyes, hands and mind</b> off driving.' },
    { q: 'Adaptive cruise control should not be used:', c: ['On wet, icy or snowy roads', 'On freeways', 'During daylight', 'In light traffic'], a: 0, why: 'Don\'t use cruise systems in <b>slippery conditions</b>.' },
    { q: 'Automatic emergency braking:', c: ['Can help, but you should never rely on it instead of paying attention', 'Means you never need to brake', 'Works perfectly in all weather', 'Is required on the road test'], a: 0, why: 'Sensors can fail or be blocked. Stay alert.' },
    { q: 'You need to read a text that just arrived. The safest choice is:', c: ['Pull over safely first, or wait until you arrive', 'Read it quickly at the next red light', 'Hold the phone at the top of the steering wheel', 'Ask a passenger to hold it so you can glance'], a: 0, why: 'Don\'t read while driving; pull over or wait.' },
    { q: 'At 55 mph, a 5-second glance at your phone means you travel about:', c: ['The length of a football field', '20 feet', 'One car length', 'A mile'], a: 0, why: '55 mph ≈ 80 ft/s, so 5 s ≈ <b>400 ft</b>, more than a football field.' }
  ]
});

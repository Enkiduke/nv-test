/* NV Track: Insurance, points and your driving record */
DT.lesson({
  id: 'nv-record', track: 'nv', title: 'Insurance, Points & Your Record',
  summary: 'Your license can be taken away. Nevada uses a <b>demerit point</b> system, requires <b>liability insurance</b> on every registered vehicle, and keeps your violations on record for years. Here\'s how it works, and how police stops work too.',
  goals: ['Know Nevada\'s minimum insurance and how it\'s verified', 'Understand demerit points, suspension and traffic school', 'Handle a traffic stop safely'],
  sections: [
    { title: 'Insurance', html: `
<div class="bignum"><div><b>$25,000</b><span>bodily injury, one person</span></div><div><b>$50,000</b><span>bodily injury, one crash</span></div><div><b>$20,000</b><span>property damage</span></div></div>
<p>This is called <b>25/50/20</b> liability coverage, and it's the minimum for every registered vehicle in Nevada. It must be from a company licensed in Nevada.</p>
<ul>
  <li>Carry proof of insurance (paper or <b>electronic</b> on your phone) in the vehicle.</li>
  <li>Nevada verifies insurance electronically with insurers through the <b>Nevada LIVE</b> program. If your coverage lapses, you face fines from <b>$250 to $1,750</b>, registration suspension, and possibly an <b>SR-22</b> (proof of future financial responsibility) requirement.</li>
  <li>Driving without insurance can also lead to license suspension.</li>
</ul>
{{check:0}}
` },
    { title: 'Demerit points', html: `
{{widget:demerits}}
<div class="law">Collect <b>12 or more points in any 12-month period</b> and your license is suspended. Points go on your record when the DMV receives the court's conviction notice.</div>
<ul>
  <li><b>Traffic school:</b> if you have 3 to 11 points, a DMV-approved traffic safety course removes <b>3 points</b>, once every 12 months.</li>
  <li>Most violations stay on your record for <b>3 years</b>; DUIs stay for <b>7 years</b>.</li>
  <li>Major offenses, such as DUI or causing substantial bodily harm, aren't given points at all: they bring automatic <b>revocation</b>. Traffic school removes points, but the conviction stays in your history.</li>
</ul>
{{check:1}}
` },
    { title: 'If you are stopped by police', html: `
<ol>
  <li>Turn on your signal and pull to the right as soon as it is safe.</li>
  <li>Stay in your car with your seat belt on. Turn off the engine and radio; at night, turn on the interior light.</li>
  <li>Keep your hands on the steering wheel where the officer can see them. Tell passengers to keep their hands visible.</li>
  <li>Before reaching for your license, registration or insurance, tell the officer where they are and wait for permission.</li>
  <li>Be calm and polite. If you disagree with a ticket, you can contest it in court; signing it isn't an admission of guilt.</li>
</ol>
` }
  ],
  checks: [
    { q: 'Nevada\'s minimum liability insurance is:', c: ['25/50/20', '15/30/5', '50/100/50', '10/20/10'], a: 0, why: '$25,000 / $50,000 / $20,000.' },
    { q: 'How many demerit points in 12 months bring a license suspension?', c: ['12', '6', '8', '24'], a: 0, why: '<b>12 points</b> in 12 months.' }
  ],
  quiz: [
    { q: 'How many demerit points does a traffic safety school remove?', c: ['3', '1', '5', 'All of them'], a: 0, why: '<b>3 points</b>, once every 12 months, if you have 3–11 points.' },
    { q: 'Reckless driving carries how many demerit points?', c: ['8', '4', '2', '12'], a: 0, why: 'Reckless driving = <b>8 points</b>.' },
    { q: 'Speeding 1–10 mph over the limit carries how many points?', c: ['1', '2', '3', '4'], a: 0, why: '<b>1 point</b>. 11–20 over: 2; 21–30: 3; 31–40: 4; 41+: 5.' },
    { q: 'Following too closely carries how many demerit points?', c: ['4', '1', '2', '6'], a: 0, why: 'Following too closely = <b>4 points</b>.' },
    { q: 'Most traffic violations stay on your Nevada record for:', c: ['3 years', '1 year', '7 years', '10 years'], a: 0, why: '<b>3 years</b> (DUI: 7 years).' },
    { q: 'What is the Nevada LIVE program?', c: ['Electronic insurance verification', 'A teen driver course', 'A license renewal website', 'A road-condition hotline'], a: 0, why: 'Nevada LIVE verifies insurance electronically.' },
    { q: 'You are pulled over by police. You should:', c: ['Stay in the car with hands visible on the wheel', 'Get out and walk to the officer', 'Search for your documents right away', 'Keep driving to a gas station several miles away'], a: 0, why: 'Stay inside, hands on the wheel, and follow instructions.' },
    { q: 'Proof of insurance in your vehicle may be:', c: ['A paper card or electronic proof on your phone', 'Only an original paper card', 'Only a copy kept at home', 'Not required'], a: 0, why: 'Electronic proof is accepted.' },
    { q: 'Failing to yield the right-of-way carries how many points?', c: ['4', '1', '8', '2'], a: 0, why: 'Failure to yield = <b>4 points</b>.' }
  ]
});

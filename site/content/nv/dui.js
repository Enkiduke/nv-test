/* NV Track: Alcohol, drugs and impaired driving */
DT.lesson({
  id: 'nv-dui', track: 'nv', title: 'Alcohol, Drugs & DUI',
  summary: 'Impaired driving kills well over a hundred people on Nevada roads in a typical year. Alcohol and drugs slow your reactions, blur your judgment, and make you <i>feel</i> more capable than you are. Nevada\'s penalties are severe, and the test asks about them.',
  goals: ['Know Nevada\'s BAC limits for adults, drivers under 21 and commercial drivers', 'Understand implied consent and the penalties for DUI', 'Recognize and respond to an impaired driver'],
  sections: [
    { title: 'How alcohol affects driving', html: `
<p>Alcohol reaches the brain within minutes. The first things to go are <b>judgment and self-control</b>, which is why impaired drivers think they're fine. Then reaction time, vision, coordination and the ability to track several things at once all decline.</p>
<ul>
  <li>Only <b>time</b> sobers you up. Coffee, cold showers or exercise don't. Your body clears roughly one standard drink per hour.</li>
  <li>A 12-oz beer, a 5-oz glass of wine, and a 1½-oz shot of liquor contain about the same amount of alcohol.</li>
  <li>Many legal medicines (cold and allergy pills, sleep aids, pain relievers) cause drowsiness. Read the labels. Combining them with alcohol multiplies the effect.</li>
  <li>Marijuana is legal for adults in Nevada, but <b>driving impaired by it is a DUI</b>.</li>
</ul>
{{check:0}}
` },
    { title: 'The legal limits', html: `
{{widget:bacLimits}}
<table><tr><th>Driver</th><th>Illegal at or above</th></tr>
<tr><td>Age 21 and over</td><td><b>0.08%</b> BAC</td></tr>
<tr><td>Under 21</td><td><b>0.02%</b> BAC</td></tr>
<tr><td>Commercial vehicle (CDL)</td><td><b>0.04%</b> BAC</td></tr>
<tr><td>Marijuana (THC in blood)</td><td><b>2 ng/mL</b> (5 ng/mL for marijuana metabolite)</td></tr></table>
<p>You can be arrested for DUI <b>below</b> these limits if you are impaired by alcohol or any drug, prescription or not.</p>
` },
    { title: 'Implied consent', html: `
<div class="law">By driving in Nevada, you have already agreed to a breath, blood or other test if an officer has reason to believe you are impaired. This is <b>implied consent</b>.</div>
<ul>
  <li><b>Refusing</b> a test means your license is revoked for <b>1 year</b> (3 years if you had another refusal within 7 years), and officers can get a warrant to take a blood sample anyway.</li>
  <li>Failing a test (at or above the limit) brings an immediate administrative revocation of <b>185 days</b>, separate from any court penalties.</li>
</ul>
{{check:1}}
` },
    { title: 'DUI penalties', html: `
<table>
<tr><th>Offense (within 7 years)</th><th>License revoked</th><th>Jail / prison</th><th>Fine</th></tr>
<tr><td>1st</td><td>185 days</td><td>2 days – 6 months (or 48–96 hrs community service)</td><td>$400 – $1,000</td></tr>
<tr><td>2nd</td><td>1 year</td><td>10 days – 6 months</td><td>$750 – $1,000</td></tr>
<tr><td>3rd (felony)</td><td>3 years</td><td>1 – 6 years prison</td><td>$2,000 – $5,000</td></tr>
<tr><td>Causing death or serious injury (felony)</td><td>3 years</td><td>2 – 20 years prison</td><td>$2,000 – $5,000</td></tr>
</table>
<p>Also expect DUI school or treatment, an <b>ignition interlock device</b> to get driving privileges back, higher insurance (an SR-22 filing), and a DUI that stays on your driving record for <b>7 years</b>. Having a child under 15 in the car makes it worse.</p>
<div class="law"><b>Open container law:</b> no open alcohol in the passenger area of a vehicle on a highway, whether the vehicle is moving or not. Exceptions: the living quarters of a motor home, and passengers in buses, limousines and taxis.</div>
{{check:2}}
` },
    { title: 'Spotting an impaired driver', html: `
<p>Warning signs: weaving or straddling lanes, very wide turns, driving far below the limit, stopping for no reason, braking erratically, driving at night without headlights, and responding slowly to signals.</p>
<div class="tip">Keep your distance and don't try to pass or stop them. When safe, call <b>911</b> or Nevada Highway Patrol at <b>*NHP (*647)</b> with the location, direction, and a description of the vehicle.</div>
` }
  ],
  checks: [
    { q: 'What is the only thing that sobers up a person who has been drinking?', c: ['Time', 'Black coffee', 'A cold shower', 'Eating a big meal'], a: 0, why: 'Only <b>time</b> lets your body remove alcohol.' },
    { q: 'You are stopped on suspicion of DUI and refuse a breath test (first refusal). What happens to your license?', c: ['Revoked for 1 year', 'Nothing, since refusing is your right', 'Suspended for 30 days', 'Revoked for 185 days'], a: 0, why: 'Refusal = <b>1-year</b> revocation under implied consent.' },
    { q: 'A first DUI conviction in Nevada brings a license revocation of:', c: ['185 days', '30 days', '1 year', '3 years'], a: 0, why: 'First offense: <b>185 days</b>.' }
  ],
  quiz: [
    { q: 'In Nevada, a driver 21 or older is legally DUI at a blood alcohol concentration of:', c: ['0.08% or more', '0.10% or more', '0.05% or more', '0.02% or more'], a: 0, why: '<b>0.08%</b> for adults.' },
    { q: 'For a driver under 21, the BAC limit is:', c: ['0.02%', '0.08%', '0.00% only', '0.05%'], a: 0, why: 'Under 21: <b>0.02%</b>.' },
    { q: 'For a driver operating a commercial vehicle, the BAC limit is:', c: ['0.04%', '0.08%', '0.02%', '0.10%'], a: 0, why: 'CDL drivers: <b>0.04%</b>.' },
    { q: 'Nevada\'s implied consent law means:', c: ['By driving, you have agreed to be tested for alcohol or drugs if lawfully asked', 'You can choose whether to take a test with no consequences', 'Police need your written permission for any test', 'Only commercial drivers can be tested'], a: 0, why: 'Driving = consent to testing. Refusing brings revocation.' },
    { q: 'Which statement about drinking is true?', c: ['Alcohol affects judgment before you notice other effects', 'Coffee will sober you up', 'Beer is less intoxicating than liquor, drink for drink', 'Experienced drinkers can drive safely after several drinks'], a: 0, why: '<b>Judgment</b> is the first thing to go.' },
    { q: 'A 12-ounce beer has about the same alcohol as:', c: ['A 5-ounce glass of wine or a 1½-ounce shot', 'Half a glass of wine', 'Three shots of liquor', 'A full bottle of wine'], a: 0, why: 'These are all one "standard drink."' },
    { q: 'How long does a DUI conviction stay on your Nevada driving record?', c: ['7 years', '3 years', '1 year', '10 years'], a: 0, why: 'DUIs stay on your record for <b>7 years</b>.' },
    { q: 'Which of these may legally have an open alcohol container?', c: ['A passenger in a taxi', 'The driver, if the car is parked on the highway', 'A front-seat passenger', 'Anyone, if the container is in a cup holder'], a: 0, why: 'Exceptions include passengers in <b>buses, limos and taxis</b>, and motor-home living quarters.' },
    { q: 'You see a car weaving across lanes late at night. You should:', c: ['Keep your distance and call 911 or *NHP when safe', 'Pass it quickly', 'Pull in front and brake to stop it', 'Follow it closely with high beams on'], a: 0, why: 'Stay back and report it.' },
    { q: 'Over-the-counter cold medicine:', c: ['Can impair your driving, especially combined with alcohol', 'Never affects driving', 'Is safe because it\'s not a prescription', 'Cancels out the effects of alcohol'], a: 0, why: 'Many OTC drugs cause drowsiness. Read the label.' }
  ]
});

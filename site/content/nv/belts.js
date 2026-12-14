/* NV Track: Seat belts and child safety */
DT.lesson({
  id: 'nv-belts', track: 'nv', title: 'Seat Belts & Child Safety',
  summary: 'Seat belts are your best protection in a crash. Between 2016 and 2020, <b>345 unbelted people died</b> on Nevada roads. In Nevada, buckling up is not just smart, it\'s the law.',
  goals: ['Know who must wear a seat belt and who needs a child seat', 'Choose the right seat for a child\'s age and size', 'Know the rules for children and pets left in vehicles'],
  sections: [
    { title: 'Who must buckle up', html: `
<div class="figrow"><div>{{sign:seatbelt}}</div></div>
<div class="law">The <b>driver and every passenger age 6 and older</b> must wear a seat belt if the vehicle has them.</div>
<ul>
  <li>Children <b>under 6 who are also under 57 inches tall</b> must ride in an <b>approved child restraint</b> (car seat or booster). Breaking this rule can bring fines, community service or license suspension.</li>
  <li>Children <b>under 2</b> must ride in a <b>rear-facing</b> seat in the <b>back seat</b>.</li>
  <li>Never hold a child on your lap or buckle two people into one belt. In a crash at 30 mph, a child in your arms has the force of hundreds of pounds; you cannot hold on.</li>
  <li>Never put a rear-facing infant seat in front of an active airbag. Airbags inflate at about <b>200 mph</b>.</li>
</ul>
{{check:0}}
` },
    { title: 'Car seats by stage', html: `
{{widget:childSeats}}
<p>Before you use a seat, ask: Is it approved under federal safety standards? Is it the right size for the child? Is it installed exactly as the manufacturer's instructions say? The back seat is generally the safest place for all kids under 13.</p>
<div class="tip">Wear the lap belt low across the hips and the shoulder belt across the chest, never behind your back or under your arm. Sit at least 10 inches from the steering wheel airbag.</div>
` },
    { title: 'Never leave kids or pets in a hot car', html: `
{{widget:desertTemp}}
<div class="law">It is illegal to leave a child <b>7 or younger</b> unattended in a vehicle when conditions risk their health or safety, unless they are supervised by someone at least <b>12</b> years old. It is also illegal to leave a <b>dog or cat</b> in a vehicle during extreme heat or cold; officers and firefighters may break in to rescue it.</div>
<p>Also note: no one <b>under 18</b> may ride in the bed of a pickup or flatbed on a paved highway (except in an authorized parade or for farm and ranch work).</p>
{{check:1}}
` }
  ],
  checks: [
    { q: 'Which passenger may legally ride without a child seat, using only the seat belt?', c: ['A 6-year-old', 'A 5-year-old who is 50 inches tall', 'A 1-year-old in the back seat', 'A 4-year-old on an adult\'s lap'], a: 0, why: 'The child-restraint rule applies to kids <b>under 6 and under 57 inches</b>. A 6-year-old may use the belt (though a booster is still safest until the belt fits).' },
    { q: 'You want to run into a store for "just a minute" on a hot afternoon. What should you do with your 4-year-old?', c: ['Take the child with you', 'Leave the engine and AC running', 'Crack the windows', 'Leave them if you\'ll be under 5 minutes'], a: 0, why: 'Cars heat up dangerously in minutes, and leaving a child 7 or younger unattended in risky conditions is illegal. <b>Take them with you.</b>' }
  ],
  quiz: [
    { q: 'In Nevada, who must wear a seat belt?', c: ['The driver and all passengers 6 and older', 'Only the driver', 'Only front-seat occupants', 'Only passengers under 18'], a: 0, why: 'The driver and every passenger <b>6 and older</b>.' },
    { q: 'Children under what age must ride rear-facing in the back seat?', c: ['2', '1', '4', '6'], a: 0, why: 'Children <b>under 2</b> must ride in a rear-facing seat in the back.' },
    { q: 'A child who is under 6 years old and under 57 inches tall must:', c: ['Ride in an approved child restraint system', 'Ride in the front seat', 'Wear only a lap belt', 'Sit on an adult\'s lap'], a: 0, why: 'They must use an <b>approved child restraint</b>.' },
    { q: 'Why should a rear-facing infant seat never be placed in front of a passenger airbag?', c: ['The airbag inflates at about 200 mph and can strike the baby\'s head', 'It\'s only a suggestion; it is safe', 'The seat won\'t fit', 'The airbag won\'t deploy with a seat there'], a: 0, why: 'A deploying airbag hits the back of the seat with tremendous force, near the baby\'s head.' },
    { q: 'Nevada law forbids leaving a child unattended in a vehicle in risky conditions if the child is:', c: ['7 or younger, without someone at least 12 watching', '3 or younger', '12 or younger, always', 'Any age, at any time'], a: 0, why: 'The law covers children <b>7 or younger</b>, unless supervised by someone <b>at least 12</b>.' },
    { q: 'Who may ride in the bed of a pickup on a paved highway?', c: ['No one under 18 (except in an authorized parade or farm/ranch work)', 'Anyone wearing a helmet', 'Children with an adult beside them', 'Anyone, if the tailgate is closed'], a: 0, why: 'Riders <b>under 18</b> are not allowed in a truck bed on paved highways, with narrow exceptions.' },
    { q: 'Where is generally the safest place for children to ride?', c: ['The back seat, properly buckled', 'The front seat so you can watch them', 'On a parent\'s lap', 'In the cargo area'], a: 0, why: 'The <b>back seat</b> is generally safest for children.' }
  ]
});

/* NV Track: Getting your Nevada license */
DT.lesson({
  id: 'nv-license', track: 'nv', title: 'Getting Your Nevada License',
  summary: 'Before you drive, you need to know the path: <b>instruction permit → supervised practice → driver license</b>. This lesson covers the steps, the rules for teen drivers, license classes, and what happens at the DMV.',
  goals: ['Describe the steps from permit to license', 'Know the special rules for drivers under 18', 'Understand license classes, restrictions and your duties after you\'re licensed'],
  sections: [
    { title: 'The road to your license', html: `
<div class="figrow" style="align-items:flex-start">
  <div><svg viewBox="0 0 120 90" width="120" aria-hidden="true"><rect x="10" y="10" width="100" height="70" rx="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/><text x="60" y="44" text-anchor="middle" font-size="16" font-weight="800" fill="#1d4ed8" font-family="Arial">PERMIT</text><text x="60" y="64" text-anchor="middle" font-size="12" fill="#1d4ed8" font-family="Arial">age 15½+</text></svg><br><b>1. Instruction permit</b><br>Vision test + knowledge test. Valid 1 year.</div>
  <div><svg viewBox="0 0 120 90" width="120" aria-hidden="true"><rect x="10" y="10" width="100" height="70" rx="10" fill="#fef3c7" stroke="#b45309" stroke-width="3"/><text x="60" y="44" text-anchor="middle" font-size="16" font-weight="800" fill="#b45309" font-family="Arial">50 HRS</text><text x="60" y="64" text-anchor="middle" font-size="12" fill="#b45309" font-family="Arial">10 at night</text></svg><br><b>2. Practice</b><br>Supervised driving + driver education.</div>
  <div><svg viewBox="0 0 120 90" width="120" aria-hidden="true"><rect x="10" y="10" width="100" height="70" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="3"/><text x="60" y="44" text-anchor="middle" font-size="16" font-weight="800" fill="#15803d" font-family="Arial">LICENSE</text><text x="60" y="64" text-anchor="middle" font-size="12" fill="#15803d" font-family="Arial">age 16+</text></svg><br><b>3. Driver license</b><br>Road (skills) test.</div>
</div>
<p>You need a Nevada license if you live or work in Nevada and drive here. To apply you must be at least <b>16</b> and prove your <b>full legal name, date of birth, Social Security Number</b> (if one was issued to you) and <b>Nevada residency</b> (two documents, such as a lease and a utility bill).</p>
<ul>
  <li><b>Vision test:</b> if you need glasses or contacts to pass, your license gets <b>restriction B</b> (corrective lenses).</li>
  <li><b>Knowledge test:</b> signs, traffic laws and safe driving, on a computer or on paper. You may ask for an <b>oral test</b>, and the Class C test is offered in <b>Spanish</b>.</li>
  <li><b>Skills (road) test:</b> the examiner first checks your car's registration, insurance card, lights, turn signals, horn, seat belts, tires and wipers.</li>
</ul>
<div class="bignum"><div><b>$25</b><span>initial knowledge/skills tests</span></div><div><b>$10</b><span>each retest</span></div><div><b>8 yrs</b><span>first license, under 65</span></div><div><b>4 yrs</b><span>license, age 65+</span></div></div>
{{check:0}}
` },
    { title: 'Instruction permits', html: `
<p>To get a Class C (car) <b>instruction permit</b>, you must be at least <b>15½</b>, pass the vision and knowledge tests, and have a parent or guardian authorize it if you're under 18. The permit is valid for <b>one year</b>, and you must carry it whenever you drive.</p>
<div class="law">With a permit you may drive only with a licensed driver who is <b>at least 21</b>, has <b>at least one year</b> of licensed driving experience, and is <b>seated beside you</b>.</div>
<p>Applicants under 18 also need the <b>DMV-301 school attendance</b> form, signed by a school official within the last 60 days.</p>
{{check:1}}
` },
    { title: 'Rules for drivers under 18', html: `
<p>Nevada uses a <b>graduated licensing</b> system. Before a teen can get a license:</p>
<ul>
  <li>Hold the instruction permit for at least <b>6 months</b>.</li>
  <li>Complete <b>driver education</b> (classroom or online) and log <b>50 hours</b> of supervised driving, <b>10 of them at night</b>, on the DMV log form. If no driver-ed school is within 30 miles and online isn't possible, the requirement is <b>100 hours</b> (10 at night).</li>
  <li>Stay free of at-fault crashes, moving violations and alcohol/drug convictions for <b>6 months</b> before applying.</li>
  <li>A parent or guardian co-signs and <b>shares liability</b> for damage the teen causes.</li>
</ul>
<div class="grid g2">
  <div class="card" style="margin:0"><h3>Passenger limit</h3><p style="margin:0">For the first <b>6 months</b> with a license, 16- and 17-year-olds may not carry passengers <b>under 18</b>, except immediate family.</p></div>
  <div class="card" style="margin:0"><h3>Curfew</h3><p style="margin:0">Until age 18, no driving between <b>10 p.m. and 5 a.m.</b> unless going to or from a scheduled event.</p></div>
</div>
<p style="margin-top:14px">Teens can lose or have their license delayed for alcohol (a breath or blood test of <b>0.02%</b> or more means a <b>185-day</b> revocation), drugs, graffiti, firearms offenses, habitual truancy, and street racing or trick driving.</p>
{{check:2}}
` },
    { title: 'License classes and restrictions', html: `
<table><tr><th>Class</th><th>What you may drive</th></tr>
<tr><td><b>C</b></td><td>Cars, vans and pickups. May tow up to <b>10,000 lbs</b>; whole combination no longer than <b>70 feet</b>.</td></tr>
<tr><td><b>M</b></td><td>Motorcycles (requires extra knowledge and skills tests). Any license class may drive a moped.</td></tr>
<tr><td><b>B</b></td><td>Single vehicles over 26,000 lbs (commercial).</td></tr>
<tr><td><b>A</b></td><td>Combination vehicles over 26,000 lbs, towing over 10,000 lbs (commercial).</td></tr></table>
<p>Common restrictions: <b>B</b> = glasses or contacts, <b>F</b> = extra mirrors, <b>G</b> = daylight driving only. A <b>J endorsement</b> lets a Class C driver tow more than 10,000 lbs.</p>
` },
    { title: 'Your responsibilities after you\'re licensed', html: `
<ul>
  <li><b>New to Nevada?</b> Get a Nevada license within <b>30 days</b> of becoming a resident, and register your vehicles within 30 days too. You must surrender your old license: you may hold only one.</li>
  <li><b>Moved?</b> Tell the DMV about an address or name change within <b>30 days</b>.</li>
  <li><b>Renew</b> on time. A renewal notice is mailed, but renewing is your responsibility.</li>
  <li><b>Real ID:</b> licenses marked with a gold Nevada outline and star meet federal ID rules for flying. Standard cards say "NOT FOR REAL ID PURPOSES."</li>
  <li>Never lend your license, alter it, or give false information on an application. All are illegal.</li>
</ul>
<div class="nvnote">The "30 days" rule shows up often: new residents (license and registration) and change of address are all 30 days.</div>
` }
  ],
  checks: [
    { q: 'If you need glasses to pass the vision test, what happens?', c: ['A corrective-lens restriction is put on your license', 'You can\'t get a license', 'You must retake the test every year', 'Nothing'], a: 0, why: 'Your license will carry a <b>restriction</b> requiring glasses or contacts while driving.' },
    { q: 'Who may supervise a driver with a Class C instruction permit?', c: ['A licensed driver 21 or older with at least 1 year of experience, seated beside the permit holder', 'Any licensed driver 18 or older', 'Any passenger 21 or older', 'A licensed driver in the back seat'], a: 0, why: 'The supervisor must be <b>21+</b>, have <b>1+ year</b> of licensed experience, and sit <b>beside</b> you.' },
    { q: 'A 16-year-old got a license 3 months ago. Can they drive two school friends (ages 16 and 17) to the mall?', c: ['No. For the first 6 months, no passengers under 18 except immediate family', 'Yes, as long as it\'s daytime', 'Yes, with a note from a parent', 'Yes, if everyone wears seat belts'], a: 0, why: 'New 16- and 17-year-old drivers may not carry passengers under 18 (other than immediate family) for <b>6 months</b>.' }
  ],
  quiz: [
    { q: 'What is the minimum age for a Nevada instruction permit?', c: ['15½', '15', '16', '14'], a: 0, why: 'You must be at least <b>15½</b> years old.' },
    { q: 'How long must a driver under 18 hold an instruction permit before applying for a license?', c: ['6 months', '3 months', '1 year', '30 days'], a: 0, why: 'At least <b>6 months</b>.' },
    { q: 'How many hours of supervised driving must a teen log (when a driver-ed school is nearby)?', c: ['50 hours, including 10 at night', '30 hours, including 5 at night', '100 hours, including 10 at night', '20 hours'], a: 0, why: '<b>50 hours</b>, with <b>10 at night</b>. It is 100 hours only if no driver-ed school is within 30 miles and online isn\'t possible.' },
    { q: 'Until age 18, a Nevada driver may not drive during which hours (unless going to or from a scheduled event)?', c: ['10 p.m. to 5 a.m.', 'Midnight to 6 a.m.', '9 p.m. to 6 a.m.', '11 p.m. to 4 a.m.'], a: 0, why: 'The teen curfew is <b>10 p.m. to 5 a.m.</b>' },
    { q: 'You just moved to Nevada. How long do you have to get a Nevada driver license?', c: ['30 days', '10 days', '60 days', '90 days'], a: 0, why: 'New residents must apply within <b>30 days</b>.' },
    { q: 'You moved across town. When must you notify the DMV?', c: ['Within 30 days', 'Within 10 days', 'At your next renewal', 'Only if you also change your name'], a: 0, why: 'Report a change of <b>address or name within 30 days</b>.' },
    { q: 'A Class C license lets you tow a vehicle weighing up to:', c: ['10,000 lbs', '5,000 lbs', '26,000 lbs', 'Any weight'], a: 0, why: 'Class C may tow <b>10,000 lbs or less</b>, with the combination no longer than 70 feet.' },
    { q: 'How long is a Nevada instruction permit valid?', c: ['1 year', '6 months', '2 years', '4 years'], a: 0, why: 'A permit is valid for <b>one year</b>.' },
    { q: 'A driver under 21 has a blood alcohol level of 0.03%. What happens to their license?', c: ['Revoked for 185 days', 'Nothing; the limit is 0.08%', 'A warning letter', 'Suspended for 30 days'], a: 0, why: 'For drivers under 21, <b>0.02%</b> or more means a <b>185-day</b> revocation.' }
  ]
});

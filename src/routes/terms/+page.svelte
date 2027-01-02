<script lang='ts'>
  import Head from '$lib/components/head.svelte'
</script>

<Head page={{ path: '/terms', title: 'Terms' }} />

<div class='mx-auto flex w-full max-w-screen-md flex-col gap-6 px-4 py-8'>
  <div><h1 class='text-3xl font-bold'>Terms of Use</h1><p class='text-sm text-base-content/70'>Last updated: January 2, 2027</p></div>
  <section><h2 class='text-xl font-bold'>1. Acceptance of Terms</h2><p>By playing in PastaCTF, you are consenting to be bound by these Terms of Use, which govern your participation and use of the platform.</p></section>
  <section><h2 class='text-xl font-bold'>2. Eligibility</h2><p>Participants must be at least 13 years old, as US law (COPPA) restricts collecting personal information from children under 13. Participants are responsible to ensure their participation complies with their local laws.</p></section>
  <section class='flex flex-col gap-2'>
    <h2 class='text-xl font-bold'>3. Code of Conduct</h2>
    <p>Participants may not:</p>
    <ol class='list-[lower-alpha] pl-6'>
      <li>Attack or interfere with PastaCTF infrastructure, other than the challenge services that are meant to be attacked.</li>
      <li>Share flags, solutions, hints, or any other information that could give an unfair advantage to anyone outside their team before the event ends.</li>
      <li>Bypass or manipulate the scoring or flag submission systems.</li>
      <li>Reverse engineer or tamper with the competition software or infrastructure, unless a challenge makes it the target.</li>
      <li>Attack or interfere with other participants, their accounts, or their challenge instances.</li>
      <li>Play on more than one team, collude with other teams, harass anyone, or use offensive team names. Any vulnerabilities found in our infrastructure should be reported to us rather than exploited; good-faith reports will not be penalized.</li>
      <li>Violate the AI policy, which prohibits the use of AI unless a challenge specifically allows it; challenges which permit AI may not count for any points. More details are in the <a href='/rules'>Rules</a>.</li>
    </ol>
  </section>
  <section class='flex flex-col gap-2'>
    <h2 class='text-xl font-bold'>4. Fair Play</h2>
    <ol class='list-[lower-alpha] pl-6'>
      <li>Participants must follow the <a href='/rules'>Rules</a>.</li>
      <li>Participants must follow the AI policy outlined in the <a href='/rules'>Rules</a>.</li>
      <li>Challenges must be solved by members of your own team. Scripting and automation are allowed for solving challenges, but flags must be submitted manually.</li>
    </ol>
  </section>
  <section><h2 class='text-xl font-bold'>5. Account</h2><p>Your team's login link gives full access to your team's account, and should not be shared with anyone outside your team. Teams are responsible for all activity on their account, and should contact us if their login link is ever exposed.</p></section>
  <section><h2 class='text-xl font-bold'>6. Privacy</h2><p>How your data is collected and used is described in the <a href='/privacy'>Privacy Notice</a>.</p></section>
  <section><h2 class='text-xl font-bold'>7. Modifications</h2><p>PastaCTF reserves the right to modify these terms at any time; continued participation will constitute acceptance of those changes. Participants will be notified of all changes.</p></section>
  <section><h2 class='text-xl font-bold'>8. Prizes and Awards</h2><p>PastaCTF reserves the right to change or modify prizes at its discretion. If prizes are offered, they will be detailed in the <a href='/rules'>Rules</a>; participants are responsible for any tax implications of prizes they receive.</p></section>
  <section><h2 class='text-xl font-bold'>9. Dispute Resolution</h2><p>We will attempt to resolve all disputes through negotiation first, and all organizer decisions on scoring, violations, and prizes are final. Otherwise, these Terms are governed by the laws of the State of New York in the United States of America, and any unresolved disputes will be brought exclusively in the state or federal courts of New York County, New York.</p></section>
  <section><h2 class='text-xl font-bold'>10. Termination</h2><p>PastaCTF reserves the right to suspend or terminate any account or team, with or without notice, for violating these Terms or the Rules.</p></section>
  <section><h2 class='text-xl font-bold'>11. Force Majeure</h2><p>PastaCTF is not responsible for any delays or failures caused by events outside of our reasonable control, including service outages, attacks, and natural disasters. In these cases, we may postpone, pause, shorten, extend, or cancel the event.</p></section>
  <section><h2 class='text-xl font-bold'>12. Data Retention</h2><p>How long your data is kept is described in the <a href='/privacy'>Privacy Notice</a>.</p></section>
  <section><h2 class='text-xl font-bold'>13. Liability</h2><p>The event and platform are provided "as is", without any warranties. Challenges may contain vulnerable or malicious code, and participants are responsible for running them in an isolated environment at their own risk. To the maximum extent permitted by law, PastaCTF, its organizers, sponsors, and affiliated institutions are not liable for any damages arising from participation in the event.</p></section>
  <section><h2 class='text-xl font-bold'>14. Rules</h2><p>The <a href='/rules'>Rules</a> are part of these Terms; if the two ever conflict, these Terms take precedence.</p></section>
  <section><h2 class='text-xl font-bold'>15. Writeups</h2><p>Writeups may not be published until after the event has concluded. All challenges remain the property of their authors.</p></section>
  <section><h2 class='text-xl font-bold'>16. Sponsors</h2><p>Sponsors support the event but are not involved in running it, are not responsible for it, and do not endorse any participant.</p></section>
  <section><h2 class='text-xl font-bold'>17. General</h2><p>If any part of these Terms is found to be unenforceable, the rest of these Terms will remain in effect. These Terms, together with the Rules and the Privacy Notice, make up the entire agreement regarding the event.</p></section>
  <section><h2 class='text-xl font-bold'>18. Contact</h2><p>Please contact us with inquiries at <a href='mailto:jeffery.tian@cs.columbia.edu'>jeffery.tian@cs.columbia.edu</a></p></section>
</div>

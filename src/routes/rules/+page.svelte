<script lang='ts'>
  import Head from '$lib/components/head.svelte'
</script>

<Head page={{ path: '/rules', title: 'Rules' }} />

<div class='mx-auto flex w-full max-w-screen-md flex-col gap-6 px-4 py-8'>
  <div><h1 class='text-3xl font-bold'>Rules</h1><p class='text-sm text-base-content/70'>Last updated: January 2, 2027</p></div>
  <section><h2 class='text-xl font-bold'>1. Introduction</h2><p>PastaCTF 2027 is an online jeopardy CTF run by PastaCTF, an independent organization formed by members of the PASTA Lab at Columbia University, Tufts University, and the University of California Los Angeles. The event runs from March 5, 2027 at 22:00 UTC to March 7, 2027 at 22:00 UTC.</p></section>
  <section><h2 class='text-xl font-bold'>2. Eligibility &amp; Registration</h2><p>Registration is not open yet, but will open at <a href='https://ctf.pastactf.org'>ctf.pastactf.org</a> ahead of the event. All participants must join the <a href='https://discord.gg/4RKWKymjTZ' rel='noopener noreferrer' target='_blank'>PastaCTF Discord</a>, where announcements and support will be provided. Participants must be at least 13 years old, and each participant may only be on one team. Organizers, challenge authors, and anyone with early access to the challenges are welcome to play, but will not be eligible for prizes.</p></section>
  <section><h2 class='text-xl font-bold'>3. Team Formation</h2><p>Each team registers a single account on the platform; members are added to the team by email and sign in using the team's login link. There is no limit on team size, and all rankings and prizes will be awarded per team.</p></section>
  <section><h2 class='text-xl font-bold'>4. Challenges &amp; Scoring</h2><p>The event uses dynamic scoring with rCTF's default logistic decay curve, meaning a challenge is worth fewer points the more teams solve it, and every team that solved it receives its current value. Teams are ranked by total points; ties will be broken by whichever team made its last solve first.</p></section>
  <section><h2 class='text-xl font-bold'>5. Submission of Flags</h2><p>Flags follow the format <code>PastaCTF&lbrace;...&rbrace;</code> unless a challenge says otherwise, and only one correct submission per team is counted for each challenge. Submissions are rate limited and must be made manually; automated flag submission and brute-forcing flags are not allowed. Some challenges issue a unique flag to each team, so submitting another team's flag will be recorded as flag sharing.</p></section>
  <section><h2 class='text-xl font-bold'>6. Code of Conduct</h2><p>Participants are expected to follow the Code of Conduct and Fair Play sections of the <a href='/terms'>Terms of Use</a>.</p></section>
  <section class='flex flex-col gap-2'>
    <h2 class='text-xl font-bold'>7. Use of Generative AI</h2>
    <p>The use of generative AI is not allowed during the event, except on challenges which specifically permit it.</p>
    <ol class='list-decimal pl-6'>
      <li>Generative AI covers chatbots and large language models, AI coding assistants, AI agents, and AI features built into other tools, including decompiler plugins and AI-generated answers in search engines.</li>
      <li>Generative AI may not be used to read, analyze, or explain challenges, write or debug solve scripts, or write writeups; challenge files, descriptions, and hints also may not be given to any generative AI service.</li>
      <li>Tools that do not generate content, such as decompilers, debuggers, solvers, fuzzers, and regular web search, are allowed.</li>
      <li>Challenges which permit AI may not count for any points, or may be scored separately; each of these challenges will state so.</li>
      <li>PastaCTF reserves the right to ask any team to explain its solutions or provide its working files. Teams who cannot show that they followed this policy may be removed from the scoreboard and disqualified from prizes.</li>
    </ol>
  </section>
  <section><h2 class='text-xl font-bold'>8. Disqualification</h2><p>PastaCTF reserves the right to disqualify any participant or team, remove them from the scoreboard, and withhold prizes, during or after the event, for violating these Rules or the <a href='/terms'>Terms of Use</a>. Teams are responsible for the conduct of all of their members.</p></section>
  <section class='flex flex-col gap-2'>
    <h2 class='text-xl font-bold'>9. Prizes</h2>
    <p>Prizes are TBD and will be announced on this website. We plan for prizes to be primarily writeup-based, including a prize that flies the winning team out to give a talk at the Columbia Cyber Challenges. The following conditions apply to all prizes:</p>
    <ol class='list-decimal pl-6'>
      <li>Writeups must be written by the team, follow the AI policy, and be submitted by the announced deadline.</li>
      <li>For travel prizes, each traveling team member must be able to legally enter the United States on the required dates, and is responsible for securing any visa needed. PastaCTF cannot guarantee visa approval, and may substitute an alternative prize such as a remote talk. Travel prizes have no cash value.</li>
      <li>Winners under 18 will need the consent of a parent or guardian.</li>
      <li>Prizes will not be awarded where prohibited by law, including under US sanctions.</li>
      <li>Winners may be asked to provide identity and tax documents, and are responsible for any taxes on their prizes. Prizes paid by a sponsor are subject to that sponsor's own requirements.</li>
    </ol>
  </section>
  <section><h2 class='text-xl font-bold'>10. Privacy</h2><p>How your data is collected and retained is described in the <a href='/privacy'>Privacy Notice</a>.</p></section>
  <section><h2 class='text-xl font-bold'>11. Terms of Use</h2><p>These Rules are part of the <a href='/terms'>Terms of Use</a>; if the two ever conflict, the Terms of Use take precedence.</p></section>
  <section><h2 class='text-xl font-bold'>12. Organizer Rights</h2><p>PastaCTF reserves the right to change the schedule, challenges, scoring, prizes, and these Rules at any time, including pausing, extending, or shortening the event and adjusting scores. Participants will be notified of any changes, and all organizer decisions are final.</p></section>
  <section><h2 class='text-xl font-bold'>13. Sponsors</h2><p>Sponsors support the event but are not involved in running it. Sponsors will not receive any participant data, except for prize winners' details when a sponsor is paying out that prize.</p></section>
  <section><h2 class='text-xl font-bold'>14. Contact Us</h2><p>Please contact us with any questions at <a href='mailto:jeffery.tian@cs.columbia.edu'>jeffery.tian@cs.columbia.edu</a></p></section>
</div>

<script lang='ts'>
  import AsciiPasta from '$lib/components/ascii_pasta.svelte'
  import Countdown from '$lib/components/countdown.svelte'
  import Head from '$lib/components/head.svelte'
  import Sponsors from '$lib/components/sponsors.svelte'
</script>

<Head />

<div class='mx-auto flex w-full max-w-site flex-col gap-8 py-8'>
  <AsciiPasta />
  <Countdown />
  <p class='text-center text-lg font-semibold'>Registration opens soon at <a href='https://ctf.pastactf.org'>ctf.pastactf.org</a></p>
  <Sponsors />
  <div class='mx-auto flex w-full max-w-screen-md flex-col gap-8'>
    <p>Online jeopardy CTF held by <a href='https://pasta-lab.github.io' rel='noopener noreferrer' target='_blank'>the PASTA Lab researchers</a> and <a href='https://cucyber.cs.columbia.edu/' rel='noopener noreferrer' target='_blank'>CuCyber</a> at Columbia University, Tufts University, and UCLA.</p>
    <p>Featuring challenges of all skill levels, from easy to hard topics that touch on research ideas!</p>
    <div>
      <h2 class='text-xl font-bold'>Format</h2>
      <ul class='list-disc pl-6'>
        <li>Online jeopardy, 48 hours: March 5, 2027 22:00 UTC to March 7, 2027 22:00 UTC</li>
        <li>Teams of any size, ranked with dynamic scoring</li>
        <li>Flag format: <code>PastaCTF&lbrace;...&rbrace;</code></li>
        <li>No generative AI unless a challenge allows it; see the <a href='/rules'>Rules</a></li>
        <li>Announcements and support on our <a href='https://discord.gg/4RKWKymjTZ' rel='noopener noreferrer' target='_blank'>Discord</a></li>
      </ul>
    </div>
    <div><h2 class='text-xl font-bold'>Prizes</h2><p>TBD</p></div>
    <div><h2 class='text-xl font-bold'>Contact</h2><p>Please contact us with any questions at <a href='mailto:jeffery.tian@cs.columbia.edu'>jeffery.tian@cs.columbia.edu</a></p></div>
  </div>
</div>

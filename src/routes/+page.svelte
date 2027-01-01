<script lang='ts'>
  import AsciiPasta from '$lib/components/ascii_pasta.svelte'
  import Countdown from '$lib/components/countdown.svelte'
  import Head from '$lib/components/head.svelte'
</script>

<Head />

<div class='mx-auto flex w-full max-w-site flex-col gap-8 py-8'>
  <AsciiPasta />
  <Countdown />
  <div class='mx-auto flex w-full max-w-screen-md flex-col gap-8'>
    <p>CTF held by the PASTA lab researchers and CuCyber at Columbia University, Tufts University, and UCLA.</p>
    <p>Featuring challenges of all skill levels, from easy to hard topics that touch on research ideas!</p>
    <div class='grid gap-8 sm:grid-cols-2'>
      <div><h2 class='text-xl font-bold'>Format</h2><p>TBD</p></div>
      <div><h2 class='text-xl font-bold'>Prizes</h2><p>TBD</p></div>
    </div>
    <p>PastaCTF 2027 is March 5–7, 2027. This website is VERY much still indev, will be functional by Jan 7 or something I promise (we just registered it on New Year's Eve). 
    
    Challenge progress: 18</p>
  </div>
</div>

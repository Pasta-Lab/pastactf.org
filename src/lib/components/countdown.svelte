<script lang='ts'>
  import { onMount } from 'svelte'
  const START = Date.UTC(2027, 2, 5, 22), END = Date.UTC(2027, 2, 7, 22)
  let now = Date.now()
  let local = ''
  $: left = Math.max(0, (now < START ? START : END) - now)
  $: units = [['days', Math.floor(left / 864e5)], ['hours', Math.floor(left / 36e5) % 24], ['minutes', Math.floor(left / 6e4) % 60], ['seconds', Math.floor(left /1e3) % 60]] as const
  $: label = now < START ? 'starts in' : now < END ? 'ends in' : 'is over'
  onMount(() => {
    local = new Date(START).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
    now = Date.now()
    const id = setInterval(() => now = Date.now(), 1000)
    return () => clearInterval(id)
  })
</script>

<div class='flex flex-col items-center gap-4 text-center'>
  <p class='text-xl sm:text-2xl'>PastaCTF 2027 {label}</p>
  {#if now < END}
    <div class='flex gap-4 font-mono sm:gap-8'>
      {#each units as [name, value]}
        <div class='flex flex-col items-center'><span class='text-5xl font-bold tabular-nums sm:text-7xl'>{String(value).padStart(2, '0')}</span><span class='text-sm text-base-content/70'>{name}</span></div>
      {/each}
    </div>
  {/if}
  <p class='text-base-content/80'>March 5–7, 2027 · starts 22:00 UTC{#if local}{` (${local} your time)`}{/if}</p>
</div>

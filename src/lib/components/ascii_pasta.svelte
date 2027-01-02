<script lang='ts'>
  import { FRAMES } from '$lib/ascii/frames.js'
  import { onMount } from 'svelte'
  let html = FRAMES[0]
  onMount(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let i = 0
    const id = setInterval(() => html = FRAMES[i = (i + 1) % FRAMES.length], 1000 / 15)
    return () => clearInterval(id)
  })
</script>

<div class='flex justify-center'>
  <pre aria-hidden='true' class='select-none font-mono text-[7px] leading-[1.2] sm:text-[10px] md:text-[13px]'>{@html html}</pre>
</div>

<style>
  pre :global(.y) { color: #FFD56D }
  pre :global(.g) { color: #88A077 }
  pre :global(.o) { color: #E58051 }
  @media (prefers-color-scheme: light) { :global(html:not([data-theme='dark'])) pre :global(.y) { color: #8A5E00 } :global(html:not([data-theme='dark'])) pre :global(.g) { color: #3D5635 } :global(html:not([data-theme='dark'])) pre :global(.o) { color: #9A3F14 } }
  :global(html[data-theme='light']) pre :global(.y) { color: #8A5E00 }
  :global(html[data-theme='light']) pre :global(.g) { color: #3D5635 }
  :global(html[data-theme='light']) pre :global(.o) { color: #9A3F14 }
</style>
